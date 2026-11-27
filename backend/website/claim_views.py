import hashlib,json,time
from datetime import timedelta
from django import forms
from django.conf import settings
from django.core.exceptions import RequestDataTooBig,ValidationError
from django.db import transaction,IntegrityError
from django.http import JsonResponse
from django.utils import timezone
from django.views.decorators.http import require_POST
from .models import Claim,RateBucket

class ClaimForm(forms.ModelForm):
    consent=forms.BooleanField(required=True)
    class Meta:
        model=Claim
        fields=['request_id','name','document','email','phone','service','type','amount','detail','request','consent']
    def clean_name(self):
        name=' '.join(self.cleaned_data['name'].split())
        if len(name)<3:raise forms.ValidationError('Escribe tu nombre completo.')
        return name
    def clean_amount(self):
        value=self.cleaned_data.get('amount')
        if value is not None and value<0:raise forms.ValidationError('El monto no puede ser negativo.')
        return value

@require_POST
def register_claim(request):
    if request.content_type!='application/json':return JsonResponse({'message':'Formato no admitido.'},status=415)
    try:
        data=json.loads(request.body)
        if not isinstance(data,dict):raise ValueError()
    except (ValueError,UnicodeDecodeError,RequestDataTooBig):return JsonResponse({'message':'Solicitud no válida.'},status=400)
    digest=hashlib.sha256(('claims'+settings.SECRET_KEY+request.META.get('REMOTE_ADDR','')+str(int(time.time()//600))).encode()).hexdigest()
    with transaction.atomic():
        bucket,_=RateBucket.objects.get_or_create(key=digest,defaults={'expires_at':timezone.now()+timedelta(minutes=20)})
        bucket=RateBucket.objects.select_for_update().get(pk=bucket.pk)
        if bucket.count>=5:return JsonResponse({'message':'Espera unos minutos antes de volver a intentar.'},status=429)
        bucket.count+=1;bucket.save(update_fields=['count'])
    form=ClaimForm(data)
    if not form.is_valid():
        if set(form.errors)=={'request_id'}:
            try:
                record=Claim.objects.get(request_id=data.get('request_id'))
                return JsonResponse({'reference':record.code})
            except (Claim.DoesNotExist,ValueError,TypeError,ValidationError):pass
        return JsonResponse({'message':'Revisa los campos indicados.','errors':form.errors},status=400)
    try:
        with transaction.atomic():record=form.save()
    except IntegrityError:record=Claim.objects.get(request_id=form.cleaned_data['request_id'])
    return JsonResponse({'reference':record.code},status=201)
