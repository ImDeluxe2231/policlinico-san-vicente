import tempfile,uuid
from pathlib import Path
from unittest.mock import patch
from django.contrib.auth.models import User,Permission
from django.db import OperationalError
from django.test import TestCase,override_settings
from .admin_forms import ServiceEditorForm
from .models import Service,Professional,Submission

class OperationsTests(TestCase):
    def setUp(self):
        self.service=Service.objects.create(name='Atención',slug='atencion-prueba',category='especialidad',detail_ready=True,image_override='rediseno/consulta-general.webp')

    def test_library_choice_reaches_public_catalog_and_detail(self):
        for url in ['/api/catalogo/','/api/servicios/atencion-prueba/']:
            data=self.client.get(url).json()
            entry=data['services'][0] if 'services' in data else data
            self.assertEqual(entry['image_override'],self.service.image_override)
        person=Professional.objects.create(name='Perfil de prueba',role='Consulta',image='equipo-rolando.jpg',image_override='rediseno/medico-consultorio.webp')
        self.assertEqual(self.client.get('/api/equipo/').json()['professionals'][0]['image'],person.image_override)

    def test_editor_cannot_select_path_outside_library(self):
        form=ServiceEditorForm(data={'image_override':'../../private.png'},instance=self.service)
        self.assertFalse(form.is_valid())
        self.assertIn('image_override',form.errors)

    def test_service_editor_saves_library_choice_and_admin_opens(self):
        user=User.objects.create_superuser('editor-prueba','editor@example.com','local-test-password')
        self.client.force_login(user)
        self.assertEqual(self.client.get(f'/admin/website/service/{self.service.pk}/change/').status_code,200)
        form=ServiceEditorForm(data={'name':self.service.name,'slug':self.service.slug,'category':'especialidad','description':'Descripción revisada','source_url':'https://example.com/','position':0,'active':True,'detail_ready':True,'image':'atencion.jpg','image_override':'rediseno/laboratorio-muestras.webp'},instance=self.service)
        self.assertTrue(form.is_valid(),form.errors)
        form.save()
        self.assertEqual(self.client.get('/api/servicios/atencion-prueba/').json()['image_override'],'rediseno/laboratorio-muestras.webp')

    def test_reception_filters_pending_notifications_and_unassigned(self):
        user=User.objects.create_user('recepcion-prueba',is_staff=True)
        user.user_permissions.add(Permission.objects.get(codename='view_submission'))
        self.client.force_login(user)
        failed=Submission.objects.create(request_id=uuid.uuid4(),full_name='Prueba',kind='contact',consent=True,notification_status='failed')
        Submission.objects.create(request_id=uuid.uuid4(),full_name='Otra prueba',kind='contact',consent=True,notification_status='sent',assigned_to=user)
        response=self.client.get('/gestion/?notification=failed&responsible=unassigned')
        self.assertEqual(response.context['filtered_count'],1)
        self.assertContains(response,failed.code)
        self.assertContains(response,'Aviso por correo')

    def test_readiness_checks_build_and_database_without_exposing_errors(self):
        with tempfile.TemporaryDirectory() as folder:
            root=Path(folder)
            backend=root/'backend';backend.mkdir()
            with override_settings(BASE_DIR=backend):
                self.assertEqual(self.client.get('/api/listo/').status_code,503)
                dist=root/'frontend/dist';dist.mkdir(parents=True)
                (dist/'index.html').write_text('build',encoding='utf-8')
                self.assertEqual(self.client.get('/api/listo/').json(),{'status':'ready'})
                with patch('website.views.connection.cursor',side_effect=OperationalError('private-host-password')):
                    response=self.client.get('/api/listo/')
                self.assertEqual(response.status_code,503)
                self.assertNotContains(response,'private-host-password',status_code=503)
