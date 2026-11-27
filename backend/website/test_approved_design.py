import json
from pathlib import Path
from django.test import TestCase
from django.conf import settings
from .models import Service

class ApprovedDesignRoutesTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        paths=json.loads((Path(__file__).parent/'data/approved_routes.json').read_text(encoding='utf-8'))
        for path,title in paths.items():
            if path.startswith('/servicios/especialidades/'):
                Service.objects.create(slug=path.split('/')[-1],name=title,category='especialidad',detail_ready=True)
    def test_exported_detail_routes_resolve(self):
        paths=json.loads((Path(__file__).parent/'data/approved_routes.json').read_text(encoding='utf-8'))
        # Rutas que pertenecen a servicios reales existentes se prueban en test_content.
        for path in paths:
            if path in ['/servicios/especialidades','/servicios/laboratorio-clinico']:continue
            with self.subTest(path=path):
                response=self.client.get(path+'/')
                self.assertEqual(response.status_code,200)
                self.assertContains(response,'noindex,nofollow')

    def test_unknown_exported_detail_is_not_published(self):
        self.assertEqual(self.client.get('/servicios/especialidades/no-existe/').status_code,404)
        self.assertEqual(self.client.get('/legal/no-existe/').status_code,404)

    def test_unpublished_specialty_cannot_be_opened_at_new_address(self):
        Service.objects.filter(slug='cardiologia').update(active=False)
        self.assertEqual(self.client.get('/servicios/especialidades/cardiologia/').status_code,404)
