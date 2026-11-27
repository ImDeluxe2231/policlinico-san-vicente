import io
import uuid
from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.test import TestCase
from .models import Service,ServiceFAQ,LabTest,Professional,Submission

class ContentTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command('prepare_content',stdout=io.StringIO())

    def test_directories_contain_real_grouped_urls(self):
        rows=self.client.get('/api/catalogo/').json()['services']
        self.assertEqual(sum(s['category']=='especialidad' for s in rows),8)
        lab=next(s for s in rows if s['slug']=='laboratorio-clinico')
        self.assertEqual(lab['url'],'/servicios/laboratorio-clinico/')
        specialty=next(s for s in rows if s['slug']=='ginecologia')
        self.assertEqual(specialty['url'],'/especialidades/ginecologia/')

    def test_lab_details_and_catalog(self):
        data=self.client.get('/api/servicios/laboratorio-clinico/').json()
        self.assertGreater(len(data['lab_tests']),90)
        self.assertEqual(len(set(t['category'] for t in data['lab_tests'])),11)
        self.assertIn('Hemograma completo',[t['name'] for t in data['lab_tests']])
        self.assertGreater(len(data['faqs']),1)

    def test_draft_or_unpublished_service_cannot_leak_detail(self):
        service=Service.objects.get(slug='ginecologia')
        service.detail_ready=False;service.save()
        self.assertEqual(self.client.get('/api/servicios/ginecologia/').status_code,404)
        self.assertEqual(self.client.get('/especialidades/ginecologia/').status_code,404)
        service.active=False;service.save()
        self.assertNotIn(service.slug,[x['slug'] for x in self.client.get('/api/catalogo/').json()['services']])

    def test_unknown_and_wrong_group_return_404(self):
        for url in ['/servicios/no-existe/','/servicios/ginecologia/','/especialidades/laboratorio-clinico/','/api/servicios/no-existe/']:
            self.assertEqual(self.client.get(url).status_code,404,url)

    def test_service_page_can_be_opened_directly_with_metadata(self):
        response=self.client.get('/servicios/laboratorio-clinico/')
        self.assertContains(response,'<title>Laboratorio clínico · Policlínico San Vicente</title>',html=False)
        self.assertContains(response,'noindex,nofollow')

    def test_professionals_respect_publication(self):
        person=Professional.objects.get(name='Dra. Mary Borjas García')
        self.assertEqual(self.client.get('/api/servicios/ginecologia/').json()['professionals'][0]['name'],person.name)
        person.active=False;person.save()
        self.assertEqual(self.client.get('/api/servicios/ginecologia/').json()['professionals'],[])
        self.assertNotIn(person.name,[p['name'] for p in self.client.get('/api/equipo/').json()['professionals']])

    def test_initial_content_does_not_replace_editor_changes(self):
        service=Service.objects.get(slug='laboratorio-clinico');service.body='Contenido revisado por el equipo';service.save()
        faq=service.faqs.first();faq.answer='Respuesta revisada';faq.save()
        test=service.lab_tests.first();test.name='Nombre revisado';test.save()
        before=LabTest.objects.count()
        call_command('prepare_content',stdout=io.StringIO())
        service.refresh_from_db();faq.refresh_from_db();test.refresh_from_db()
        self.assertEqual(service.body,'Contenido revisado por el equipo')
        self.assertEqual(faq.answer,'Respuesta revisada')
        self.assertEqual(test.name,'Nombre revisado')
        self.assertEqual(LabTest.objects.count(),before)

    def test_initial_content_respects_editor_deletions_and_drafts(self):
        lab=Service.objects.get(slug='laboratorio-clinico')
        lab.lab_tests.all().delete();lab.faqs.all().delete()
        lab.body='';lab.detail_ready=False;lab.save()
        Professional.objects.all().delete()
        call_command('prepare_content',stdout=io.StringIO())
        lab.refresh_from_db()
        self.assertEqual(lab.body,'')
        self.assertFalse(lab.detail_ready)
        self.assertEqual(LabTest.objects.count(),0)
        self.assertEqual(Professional.objects.count(),0)

    def test_all_published_detail_routes_render(self):
        for service in Service.objects.filter(active=True,detail_ready=True):
            self.assertEqual(self.client.get(service.get_absolute_url()).status_code,200,service.slug)

class ReceptionTests(TestCase):
    def setUp(self):
        self.user=get_user_model().objects.create_user('recepcion',password='test-only-password',is_staff=True)
        self.user.user_permissions.add(Permission.objects.get(codename='view_submission'))
        self.client.force_login(self.user)
        self.service=Service.objects.create(name='Servicio de prueba',slug='servicio-de-prueba',description='Prueba',category='examen')
        for i in range(23):
            Submission.objects.create(request_id=uuid.uuid4(),kind='appointment',full_name=f'Contacto {i}',phone='+51922713812',service=self.service,consent=True,status='new' if i<21 else 'closed',assigned_to=self.user if i==0 else None)

    def test_pagination_and_status_filter(self):
        response=self.client.get('/gestion/')
        self.assertEqual(len(response.context['records']),20)
        self.assertEqual(response.context['filtered_count'],23)
        response=self.client.get('/gestion/?status=closed')
        self.assertEqual(response.context['filtered_count'],2)
        self.assertEqual(self.client.get('/gestion/?page=2').context['page'].number,2)

    def test_responsible_and_search_filters(self):
        response=self.client.get('/gestion/?responsible=me')
        self.assertEqual(response.context['filtered_count'],1)
        self.assertContains(response,'Contacto 0')
        self.assertEqual(self.client.get('/gestion/?q=no-coincide').context['filtered_count'],0)

    def test_filters_escape_search_text(self):
        response=self.client.get('/gestion/',{'q':'"><script>alert(1)</script>'})
        self.assertNotContains(response,'<script>alert(1)</script>')
        self.assertEqual(response.status_code,200)
