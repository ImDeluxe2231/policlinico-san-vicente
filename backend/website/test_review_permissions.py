import uuid
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.test import TestCase
from .models import Service,Submission

class ReviewPermissionsTests(TestCase):
    def setUp(self):
        self.user=get_user_model().objects.create_user('recepcion_revision',password='only-local-tests',is_staff=True)
        self.service=Service.objects.create(name='Servicio de revisión',slug='revision',category='especialidad')
        self.record=Submission.objects.create(request_id=uuid.uuid4(),kind='appointment',full_name='Registro de revisión',phone='+51922713812',service=self.service,consent=True)
        self.client.force_login(self.user)

    def grant(self,*names):
        self.user.user_permissions.add(*Permission.objects.filter(content_type__app_label='website',codename__in=names))

    def test_staff_without_submission_permission_cannot_access_reception(self):
        self.assertEqual(self.client.get('/gestion/').status_code,403)

    def test_editor_cannot_read_requests(self):
        self.grant('view_service','change_service')
        self.assertEqual(self.client.get('/admin/website/service/').status_code,200)
        self.assertEqual(self.client.get('/gestion/').status_code,403)
        self.assertEqual(self.client.get('/admin/website/submission/').status_code,403)

    def test_reception_can_update_followup_but_not_original_contact(self):
        self.grant('view_submission','change_submission')
        self.assertEqual(self.client.get('/gestion/').status_code,200)
        url=f'/admin/website/submission/{self.record.pk}/change/'
        response=self.client.post(url,{'status':'contacted','notes':'Se coordinó la devolución de llamada.','assigned_to':self.user.pk,'full_name':'Nombre alterado','_save':'Guardar'})
        self.assertEqual(response.status_code,302)
        self.record.refresh_from_db()
        self.assertEqual(self.record.status,'contacted')
        self.assertEqual(self.record.assigned_to,self.user)
        self.assertEqual(self.record.full_name,'Registro de revisión')
        self.assertEqual(self.client.get('/admin/website/submission/add/').status_code,403)

    def test_reception_can_find_the_code_given_to_the_visitor(self):
        self.grant('view_submission')
        response=self.client.get('/gestion/',{'q':self.record.code.lower()})
        self.assertEqual(response.status_code,200)
        self.assertEqual(response.context['filtered_count'],1)
        self.assertContains(response,self.record.code)
        self.assertEqual(self.client.get('/gestion/',{'q':'PSV-000000000000'}).context['filtered_count'],0)
