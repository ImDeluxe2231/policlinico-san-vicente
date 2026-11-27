"""Comprobaciones locales de cobertura, rutas y recursos sin datos personales."""
import json,os,re,sys
from pathlib import Path
from urllib.parse import urlsplit

root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'backend'))
os.environ.setdefault('DJANGO_SETTINGS_MODULE','config.settings')
import django
django.setup()
from django.test import Client
from django.utils import timezone
from website.models import Service,InstitutionPage,ImportedPage,ImportedAsset,Professional,LabTest

client=Client(HTTP_HOST='127.0.0.1')
findings=[]
routes={}
def check_route(path):
    parsed=urlsplit(path)
    if parsed.scheme or not path.startswith('/') or path.startswith('//'):return None
    target=parsed.path+('?' + parsed.query if parsed.query else '')
    if target not in routes:
        response=client.get(target,follow=True)
        routes[target]=response.status_code
        if hasattr(response,'close'):response.close()
        if response.status_code!=200:findings.append({'type':'route','path':target,'status':routes[target]})
    return routes[target]

services=[]
for service in Service.objects.filter(active=True,detail_ready=True):
    check_route(service.get_absolute_url())
    response=client.get('/api/servicios/'+service.slug+'/')
    if response.status_code!=200:findings.append({'type':'service_api','slug':service.slug})
    if not (root/'frontend/public/images'/service.image).is_file():findings.append({'type':'service_image','slug':service.slug})
    if not service.body.strip():findings.append({'type':'empty_body','slug':service.slug})
    services.append({'name':service.name,'url':service.get_absolute_url(),'faqs':service.faqs.count(),'source_sections':service.source_sections.count(),'professionals':service.professionals.filter(active=True).count()})

pages=[]
for page in InstitutionPage.objects.filter(active=True):
    path='/novedades/ginecologia/' if page.slug=='ginecologia-informacion' else '/'+page.slug+'/'
    check_route(path)
    pages.append({'name':page.title,'url':path,'blocks':page.blocks.count()})

for path in ['/','/servicios/','/especialidades/','/archivo/','/recursos/','/robots.txt','/sitemap.xml']:check_route(path)
for page in ImportedPage.objects.all():
    check_route(page.destination)
    check_route('/archivo/'+page.slug+'/')
for asset in ImportedAsset.objects.filter(active=True):
    for name in [asset.file,asset.preview]:
        if name and not (root/'frontend/public'/name.lstrip('/')).is_file():findings.append({'type':'missing_asset','file':name})
for person in Professional.objects.filter(active=True):
    if not (root/'frontend/public/images'/person.image).is_file():findings.append({'type':'professional_image','name':person.name})

for source in (root/'frontend/src').rglob('*.tsx'):
    for path in re.findall(r'href=[\"\'](/[^\"\']*)',source.read_text(encoding='utf-8')):
        if not any(token in path for token in ['{','`','$']):check_route(path)

for file in (root/'frontend/public/images/apoyo').glob('*.webp'):
    if file.stat().st_size==0:findings.append({'type':'empty_image','file':file.name})
public=root/'frontend/public'
for path in re.findall(r'[\"\'](/images/apoyo/[^\"\'`{}$]+\.webp)', '\n'.join(p.read_text(encoding='utf-8') for p in (root/'frontend/src').rglob('*.tsx'))):
    if not (public/path.lstrip('/')).is_file():findings.append({'type':'support_image','file':path})

report={'date':str(timezone.localdate()),'scope':'Comprobación local del contenido recuperado y las rutas. No valida vigencia clínica ni sustituye la revisión editorial de las fuentes.','services':services,'institution_pages':pages,'routes':routes,'totals':{'service_pages':len(services),'institution_pages':len(pages),'archived_pages':ImportedPage.objects.count(),'original_images':ImportedAsset.objects.filter(kind='imagen').count(),'original_documents':ImportedAsset.objects.filter(kind='documento').count(),'lab_tests':LabTest.objects.count(),'professionals':Professional.objects.filter(active=True).count(),'support_webp':len(list((public/'images/apoyo').glob('*.webp'))),'checked_local_routes':len(routes)},'findings':findings}
output=root/'REVISION-INTEGRAL.json'
output.write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'totals':report['totals'],'findings':findings},ensure_ascii=True))
sys.exit(bool(findings))
