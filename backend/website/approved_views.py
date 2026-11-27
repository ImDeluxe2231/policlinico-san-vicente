import json
from pathlib import Path
from django.http import Http404
from django.views.decorators.http import require_GET
from .institution_views import render_page
from .models import Service

@require_GET
def approved_page(request,**kwargs):
    paths=json.loads((Path(__file__).parent/'data/approved_routes.json').read_text(encoding='utf-8'))
    title=paths.get(request.path.rstrip('/'))
    if title is None:raise Http404()
    path=request.path.rstrip('/')
    if path.startswith('/servicios/especialidades/') and not Service.objects.filter(slug=path.split('/')[-1],active=True,detail_ready=True).exists():
        raise Http404()
    return render_page(title,request.path,'Información y coordinación de atención del Policlínico San Vicente en Cañete.')
