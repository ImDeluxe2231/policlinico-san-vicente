from django.conf import settings
from django.contrib import admin
from django.urls import path, re_path
from django.views.static import serve
from website import views
from website import institution_views as iv
from website import seo
from website.approved_views import approved_page
from website.claim_views import register_claim
import json,re
from pathlib import Path
from urllib.parse import urlsplit,unquote

urlpatterns = [path('api/catalogo/',views.catalog),path('api/csrf/',views.csrf_token),path('api/solicitudes/',views.submit),path('api/salud/',views.health),path('gestion/',views.dashboard),path('admin/',admin.site.urls)]
urlpatterns += [path('',views.index),path('robots.txt',seo.robots),path('sitemap.xml',seo.sitemap)]
urlpatterns += [path('api/listo/',views.readiness)]
urlpatterns += [path('api/reclamos/',register_claim)]
urlpatterns += [path('salud-ocupacional/',approved_page),path('servicios/diagnostico/',approved_page),path('servicios/odontologia/',approved_page),path('servicios/atencion-domicilio/',approved_page),path('servicios/<slug:category>/<slug:item>/',approved_page),path('legal/<slug:legal>/',approved_page)]
urlpatterns += [path('api/servicios/<slug:slug>/',views.service_detail),path('api/equipo/',views.team),path('api/institucional/<slug:slug>/',iv.institution_api),path('api/recursos/',iv.media_api),path('api/archivo/',iv.archive_api),path('api/archivo/<slug:slug>/',iv.archive_api),path('api/enlaces-originales/',iv.links_api)]
for slug in ['nosotros','equipo-medico','galeria','documentos','contacto','resultados','novedades','recursos','archivo']:
    urlpatterns.append(path(slug+'/',iv.institution_page,{'slug':slug}))
urlpatterns += [path('novedades/ginecologia/',iv.institution_page,{'slug':'ginecologia-informacion'}),path('archivo/<slug:slug>/',iv.archive_page)]
legacy={'/index.html':'/','/ginecologia/':'/novedades/ginecologia/','/documentos-de-gestion/':'/documentos/','/resultados-online/':'/resultados/','/www-saludocupacionalpsv-com/':'/resultados/','/servicios/especialidades/':'/especialidades/','/servicios/analisis-clinicos/':'/servicios/laboratorio-clinico/','/servicios/examenes-medicos/':'/servicios/diagnostico-por-imagenes/','/znpb_template_mngr/formulario-citas-especialidades/':'/contacto/?solicitar=1','/znpb_template_mngr/footer-medical/':'/contacto/','/hospital-management-patient-registration-page/':'/contacto/?solicitar=1','/category/sin-categoria/':'/novedades/','/author/san-vicente/':'/novedades/','/2023/03/':'/novedades/','/2023/':'/novedades/'}
package=Path(__file__).resolve().parent.parent/'website/data/full_migration.json'
if package.exists():
    for asset in json.loads(package.read_text(encoding='utf-8'))['assets']:
        for url in asset['sources']:legacy[unquote(urlsplit(url).path)]=asset['file']
for old,new in legacy.items():urlpatterns.append(re_path('^'+re.escape(old.lstrip('/'))+'$',iv.legacy_redirect,{'destination':new}))
urlpatterns += [re_path(r'^(?P<group>servicios|especialidades)/(?:(?P<slug>[-a-zA-Z0-9_]+)/)?$',views.service_page)]
if settings.DEBUG:
    dist = settings.BASE_DIR.parent/'frontend'/'dist'
    urlpatterns += [re_path(r'^assets/(?P<path>.*)$',serve,{'document_root':dist/'assets'}),re_path(r'^images/(?P<path>.*)$',serve,{'document_root':dist/'images'}),re_path(r'^documents/(?P<path>.*)$',serve,{'document_root':dist/'documents'}),path('',views.index)]
