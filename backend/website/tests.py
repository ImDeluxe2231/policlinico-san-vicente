import json
import uuid
from datetime import timedelta
from django.test import TestCase, Client
from django.contrib.auth import get_user_model
from django.utils import timezone
from .models import Service, Submission


class PublicRequestsTests(TestCase):
    def setUp(self):
        self.service = Service.objects.create(name='Medicina General', slug='medicina-general', category='especialidad')
        self.data = dict(request_id=str(uuid.uuid4()), kind='appointment', full_name='Persona de prueba', phone='922 713 812', email='prueba@example.com', service=self.service.pk, consent=True)

    def send(self, data=None):
        return self.client.post('/api/solicitudes/', json.dumps(data or self.data), content_type='application/json')

    def test_contact_saved_and_repeat_does_not_duplicate(self):
        response = self.send()
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.json()['reference'].startswith('PSV-'))
        self.assertEqual(Submission.objects.get().phone, '+51922713812')
        repeated = self.send()
        self.assertEqual(repeated.status_code, 200)
        self.assertEqual(repeated.json()['reference'], response.json()['reference'])
        self.assertEqual(Submission.objects.count(), 1)

    def test_invalid_contact_rejected_by_server(self):
        self.data.update(phone='cualquier palabra', email='no-es-correo')
        response = self.send()
        self.assertEqual(response.status_code, 400)
        self.assertIn('phone', response.json()['errors'])
        self.assertIn('email', response.json()['errors'])
        self.assertFalse(Submission.objects.exists())

    def test_invalid_uuid_returns_400(self):
        self.data['request_id'] = 'incorrecto'
        self.assertEqual(self.send().status_code, 400)

    def test_past_date_and_missing_consent(self):
        self.data.update(preferred_date=str(timezone.localdate()-timedelta(days=1)), consent=False)
        response = self.send()
        self.assertEqual(response.status_code, 400)
        self.assertIn('preferred_date', response.json()['errors'])
        self.assertIn('consent', response.json()['errors'])

    def test_company_requires_organization(self):
        self.data['kind'] = 'company'
        self.assertIn('organization', self.send().json()['errors'])

    def test_inactive_service_cannot_be_requested(self):
        self.service.active = False
        self.service.save()
        self.assertEqual(self.client.get('/api/catalogo/').json()['services'], [])
        self.assertIn('service', self.send().json()['errors'])

    def test_csrf_required(self):
        browser = Client(enforce_csrf_checks=True)
        self.assertEqual(browser.post('/api/solicitudes/', json.dumps(self.data), content_type='application/json').status_code, 403)
        token = browser.get('/api/csrf/').json()['csrfToken']
        self.assertEqual(browser.post('/api/solicitudes/', json.dumps(self.data), content_type='application/json', HTTP_X_CSRFTOKEN=token).status_code, 201)

    def test_rate_limit(self):
        for _ in range(10):
            self.send()
        self.assertEqual(self.send().status_code, 429)

    def test_portal_private(self):
        self.assertEqual(self.client.get('/gestion/').status_code, 302)
        user = get_user_model().objects.create_user('sin-permisos', password='test-only-password')
        self.client.force_login(user)
        self.assertEqual(self.client.get('/gestion/').status_code, 403)

    def test_text_is_stored_as_text_not_executed(self):
        self.data['message'] = "<script>alert(1)</script>'; DROP TABLE website_submission; --"
        self.assertEqual(self.send().status_code, 201)
        self.assertEqual(Submission.objects.get().message, self.data['message'])
