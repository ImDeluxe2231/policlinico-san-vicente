"""Metadatos y descubrimiento de las páginas públicas."""
import re
from urllib.parse import urlsplit
from django.conf import settings
from django.http import HttpResponse
from django.utils.html import escape
from .models import Service,InstitutionPage

def public_origin():
    value=settings.PUBLIC_SITE_URL.rstrip('/')
    parsed=urlsplit(value)
    return value if parsed.scheme=='https' and parsed.hostname and not parsed.username and not parsed.password and parsed.path in ('','/') and not parsed.query and not parsed.fragment else ''

def indexable(path):
    return bool(settings.PUBLIC_INDEXING_ENABLED and public_origin() and not path.startswith(('/archivo/','/recursos/','/gestion/','/admin/','/api/')))

def apply_metadata(html,path,description=''):
    robots='index,follow' if indexable(path) else 'noindex,nofollow'
    html=re.sub(r'<meta name="robots" content="[^"]*"\s*/?>',lambda _:f'<meta name="robots" content="{robots}"/>',html)
    if description:
        html=re.sub(r'<meta name="description" content="[^"]*"\s*/?>',lambda _:'<meta name="description" content="'+escape(description)+'"/>',html)
    origin=public_origin()
    if origin and indexable(path):
        html=html.replace('</head>','<link rel="canonical" href="'+escape(origin+path)+'"/></head>')
    return html

def robots(request):
    origin=public_origin()
    if not indexable('/'):
        content='User-agent: *\nDisallow: /\n'
    else:
        content='User-agent: *\nDisallow: /admin/\nDisallow: /gestion/\nDisallow: /api/\nDisallow: /archivo/\nDisallow: /recursos/\nSitemap: '+origin+'/sitemap.xml\n'
    return HttpResponse(content,content_type='text/plain')

def sitemap(request):
    paths=[]
    if indexable('/'):
        paths=['/','/servicios/','/especialidades/']
        paths += [s.get_absolute_url() for s in Service.objects.filter(active=True,detail_ready=True)]
        paths += ['/'+p.slug+'/' for p in InstitutionPage.objects.filter(active=True).exclude(slug__in=['ginecologia-informacion','archivo','recursos'])]
        if InstitutionPage.objects.filter(slug='ginecologia-informacion',active=True).exists():paths.append('/novedades/ginecologia/')
    body=''.join('<url><loc>'+escape(public_origin()+path)+'</loc></url>' for path in sorted(set(paths)))
    return HttpResponse('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+body+'</urlset>',content_type='application/xml')
