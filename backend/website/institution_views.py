import json,re
from pathlib import Path
from django.conf import settings
from django.http import JsonResponse,HttpResponse,HttpResponseRedirect,HttpResponsePermanentRedirect,Http404
from django.shortcuts import get_object_or_404
from django.utils.html import escape
from django.views.decorators.http import require_GET
from .models import InstitutionPage,ImportedPage,ImportedAsset
from .seo import apply_metadata

def asset_data(asset):
    return {k:getattr(asset,k) for k in ['sha256','title','kind','group','file','preview','gallery']}

@require_GET
def institution_api(request,slug):
    page=get_object_or_404(InstitutionPage,slug=slug,active=True)
    return JsonResponse({'slug':page.slug,'title':page.title,'intro':page.intro,'blocks':list(page.blocks.values('heading','body','source_url'))})

@require_GET
def media_api(request):
    return JsonResponse({'assets':[asset_data(a) for a in ImportedAsset.objects.filter(active=True)]})

@require_GET
def archive_api(request,slug=None):
    if slug:
        page=get_object_or_404(ImportedPage,slug=slug)
        return JsonResponse({'slug':page.slug,'title':page.title,'source_url':page.source_url,'destination':page.destination,'text':page.text,'sha256':page.sha256,'links':page.links,'assets':[asset_data(a) for a in page.assets.filter(active=True)]})
    return JsonResponse({'pages':list(ImportedPage.objects.values('slug','title','source_url','destination','sha256'))})

@require_GET
def links_api(request):
    data=json.loads((Path(__file__).parent/'data/full_migration.json').read_text(encoding='utf-8'))
    return JsonResponse({'links':data['links']})

def render_page(title,path='/',description=''):
    file=settings.BASE_DIR.parent/'frontend/dist/index.html'
    if not file.exists():return HttpResponse('Compila el frontend con npm run build.',status=503)
    html=file.read_text(encoding='utf-8')
    html=re.sub(r'<title>.*?</title>',lambda m:'<title>'+escape(title)+' · Policlínico San Vicente</title>',html)
    return HttpResponse(apply_metadata(html,path,description))

@require_GET
def institution_page(request,slug):
    if slug in ['archivo','recursos']:return render_page('Archivo institucional' if slug=='archivo' else 'Biblioteca de recursos',request.path)
    page=get_object_or_404(InstitutionPage,slug=slug,active=True)
    return render_page(page.title,request.path,page.intro)

@require_GET
def archive_page(request,slug):
    page=get_object_or_404(ImportedPage,slug=slug)
    return render_page(page.title,request.path)

@require_GET
def legacy_redirect(request,destination):
    if not destination.startswith('/') or destination.startswith('//'):raise Http404()
    return HttpResponsePermanentRedirect(destination)
