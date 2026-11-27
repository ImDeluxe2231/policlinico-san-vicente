"""Exporta únicamente las respuestas GET públicas usadas por la web de Netlify."""
import json
import os
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'backend'))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
import django
django.setup()
from django.test import Client
from website.models import Service, InstitutionPage, ImportedPage


def main():
    endpoints = ['/api/catalogo/', '/api/equipo/', '/api/recursos/',
                 '/api/archivo/', '/api/enlaces-originales/']
    endpoints += [f'/api/servicios/{slug}/' for slug in Service.objects.filter(
        active=True, detail_ready=True).values_list('slug', flat=True)]
    endpoints += [f'/api/institucional/{slug}/' for slug in InstitutionPage.objects.filter(
        active=True).values_list('slug', flat=True)]
    endpoints += [f'/api/archivo/{slug}/' for slug in ImportedPage.objects.values_list('slug', flat=True)]
    client = Client(HTTP_HOST='127.0.0.1')
    responses = {}
    for endpoint in sorted(set(endpoints)):
        response = client.get(endpoint)
        if response.status_code != 200 or not response.headers.get('Content-Type', '').startswith('application/json'):
            raise RuntimeError(f'No se pudo exportar {endpoint}: {response.status_code}')
        responses[endpoint] = response.json()
    if not responses['/api/catalogo/']['services']:
        raise RuntimeError('El catálogo está vacío; no se generará una publicación incompleta.')
    target = ROOT / 'frontend' / 'netlify-data' / 'public-content.json'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps({'version': 1, 'responses': responses}, ensure_ascii=False,
                                 separators=(',', ':')) + '\n', encoding='utf-8')
    print(f'Contenido público exportado: {len(responses)} rutas GET. No incluye usuarios, solicitudes ni conversaciones.')


if __name__ == '__main__':
    main()
