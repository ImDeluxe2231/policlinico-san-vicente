import hashlib, json, time, re
from datetime import timedelta
from django.conf import settings
from django.contrib.auth.decorators import login_required, permission_required
from django.core.exceptions import RequestDataTooBig, ValidationError
from django.db import transaction, IntegrityError, connection
from django.http import JsonResponse, FileResponse, HttpResponse
from django.middleware.csrf import get_token
from django.shortcuts import render,get_object_or_404
from django.core.paginator import Paginator
from django.db.models import Q,CharField,Value
from django.db.models.functions import Cast,Replace
from django.utils.html import escape
from django.http import Http404
from django.utils import timezone
from django.views.decorators.http import require_GET, require_POST
from django.views.decorators.cache import never_cache
from .models import Service,Submission,RateBucket,Professional
from .forms import SubmissionForm
from .notifications import notify_submission
from .seo import apply_metadata

@require_GET
def health(request):return JsonResponse({'status':'ok'})

@require_GET
@never_cache
def readiness(request):
    try:
        with connection.cursor() as cursor:
            cursor.execute('SELECT 1')
            cursor.fetchone()
        if not (settings.BASE_DIR.parent/'frontend/dist/index.html').is_file():
            raise RuntimeError('build missing')
    except Exception:
        return JsonResponse({'status':'unavailable'},status=503)
    return JsonResponse({'status':'ready'})
@require_GET
def csrf_token(request):return JsonResponse({'csrfToken':get_token(request)})
def csrf_failure(request,reason=''):
    return JsonResponse({'message':'Actualiza la página e intenta enviar de nuevo.'},status=403)
@require_GET
def catalog(request):
    services=[]
    for service in Service.objects.filter(active=True):
        services.append({field:getattr(service,field) for field in ['id','name','slug','category','description','heading','image','image_alt','detail_ready','image_override'] } | {'url':service.get_absolute_url()})
    return JsonResponse({'services':services})

def professional_data(person):
    service=next((s for s in person.services.all() if s.active),None)
    return {'name':person.name,'role':person.role,'image':person.image_override or person.image,'credentials':person.credentials,'service_slug':service.slug if service else None}

@require_GET
def team(request):
    return JsonResponse({'professionals':[professional_data(p) for p in Professional.objects.filter(active=True).prefetch_related('services')]})

@require_GET
def service_detail(request,slug):
    service=get_object_or_404(Service.objects.prefetch_related('faqs','lab_tests','professionals','source_sections'),slug=slug,active=True,detail_ready=True)
    data={field:getattr(service,field) for field in ['id','name','slug','category','description','heading','body','image','image_alt','seo_description','image_override']}
    data.update(url=service.get_absolute_url(),highlights=service.highlights.splitlines(),faqs=list(service.faqs.values('question','answer')),lab_tests=list(service.lab_tests.values('category','name','public_note')),source_sections=list(service.source_sections.values('heading','body')),professionals=[professional_data(p) for p in service.professionals.all() if p.active])
    return JsonResponse(data)

@require_GET
def service_page(request,group,slug=None):
    title='Especialidades médicas' if group=='especialidades' else 'Nuestros servicios'
    description='Conoce la atención del Policlínico San Vicente en Cañete.'
    if slug:
        service=get_object_or_404(Service,slug=slug,active=True,detail_ready=True)
        if ('especialidades' if service.category=='especialidad' else 'servicios')!=group:raise Http404()
        title=service.name;description=service.seo_description or service.description
    file=settings.BASE_DIR.parent/'frontend/dist/index.html'
    if not file.exists():return HttpResponse('Compila el frontend con npm run build.',status=503)
    html=file.read_text(encoding='utf-8')
    import re
    html=re.sub(r'<title>.*?</title>',lambda m:'<title>'+escape(title)+' · Policlínico San Vicente</title>',html)
    html=re.sub(r'<meta name="description" content="[^"]*"\s*/?>',lambda m:'<meta name="description" content="'+escape(description)+'"/>',html)
    return HttpResponse(apply_metadata(html,request.path,description))

@require_POST
def submit(request):
    if request.content_type!='application/json':return JsonResponse({'message':'Formato no admitido.'},status=415)
    try:
        data=json.loads(request.body)
        if not isinstance(data,dict):raise ValueError()
    except (ValueError,UnicodeDecodeError,RequestDataTooBig):return JsonResponse({'message':'Solicitud no válida.'},status=400)
    if data.get('website'):return JsonResponse({'message':'No se pudo procesar la solicitud.'},status=400)
    digest=hashlib.sha256((settings.SECRET_KEY+request.META.get('REMOTE_ADDR','')+str(int(time.time()//600))).encode()).hexdigest()
    with transaction.atomic():
        bucket,_=RateBucket.objects.get_or_create(key=digest,defaults={'expires_at':timezone.now()+timedelta(minutes=20)})
        bucket=RateBucket.objects.select_for_update().get(pk=bucket.pk)
        if bucket.count>=10:return JsonResponse({'message':'Has realizado varios intentos. Espera unos minutos para volver a enviar.'},status=429)
        bucket.count+=1;bucket.save(update_fields=['count'])
    # La validación del contenido no depende de controles del navegador.
    form=SubmissionForm(data)
    if not form.is_valid():
        if set(form.errors)=={'request_id'}:
            try:
                existing=Submission.objects.get(request_id=data.get('request_id'))
                return JsonResponse({'reference':existing.code,'message':'La solicitud ya estaba registrada.'})
            except (Submission.DoesNotExist,ValueError,ValidationError):pass
        return JsonResponse({'message':'Revisa los campos indicados.','errors':form.errors},status=400)
    try:
        with transaction.atomic():
            record=form.save()
            transaction.on_commit(lambda:notify_submission(record))
    except IntegrityError:
        record=Submission.objects.get(request_id=form.cleaned_data['request_id'])
    return JsonResponse({'reference':record.code,'message':'Consulta recibida.' if record.kind=='contact' else 'Solicitud recibida. La fecha preferida queda pendiente de confirmación.'},status=201)

@login_required
@permission_required('website.view_submission',raise_exception=True)
def dashboard(request):
    records=Submission.objects.select_related('service','assigned_to')
    total=records.count();pending=records.filter(status='new').count()
    failed_notifications=records.filter(notification_status='failed').count()
    query=request.GET.get('q','').strip()[:120];status=request.GET.get('status','');service=request.GET.get('service','');responsible=request.GET.get('responsible','')
    if query:
        match=Q(full_name__icontains=query)|Q(phone__icontains=query)|Q(email__icontains=query)|Q(organization__icontains=query)
        if re.fullmatch(r'PSV-[0-9A-F]{1,32}',query.upper()):
            records=records.annotate(reference_search=Replace(Cast('reference',output_field=CharField()),Value('-'),Value('')))
            match|=Q(reference_search__istartswith=query[4:])
        records=records.filter(match)
    if status in Submission.Status.values:records=records.filter(status=status)
    if service.isdigit():records=records.filter(service_id=service)
    if responsible=='me':records=records.filter(assigned_to=request.user)
    notification=request.GET.get('notification','')
    if notification in ['failed','unconfigured','sent']:
        records=records.filter(notification_status=notification)
    if responsible=='unassigned':records=records.filter(assigned_to__isnull=True)
    page=Paginator(records,20).get_page(request.GET.get('page'))
    params=request.GET.copy();params.pop('page',None)
    return render(request,'website/dashboard.html',{'total':total,'pending':pending,'failed_notifications':failed_notifications,'records':page,'page':page,'filtered_count':page.paginator.count,'query':query,'selected_status':status,'selected_service':service,'responsible':responsible,'notification':notification,'statuses':Submission.Status.choices,'services':Service.objects.all(),'pagination_query':params.urlencode()})

def index(request):
    file=settings.BASE_DIR.parent/'frontend/dist/index.html'
    if not file.exists():return HttpResponse('Compila el frontend con npm run build.',status=503)
    return HttpResponse(apply_metadata(file.read_text(encoding='utf-8'),request.path))
