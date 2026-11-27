import json,uuid
from django.test import TestCase,Client
from django.contrib.auth.models import User
from .models import Claim

class ClaimTests(TestCase):
    def payload(self):return {'request_id':str(uuid.uuid4()),'name':'Persona de prueba','document':'12345678','email':'prueba@example.com','phone':'922713812','service':'Atención','type':'Reclamo','amount':'12.50','detail':'Detalle de prueba','request':'Respuesta solicitada','consent':True}
    def send(self,data):return self.client.post('/api/reclamos/',json.dumps(data),content_type='application/json')
    def test_register_and_retry_keep_one_saved_record(self):
        data=self.payload();first=self.send(data);second=self.send(data)
        self.assertEqual(first.status_code,201)
        self.assertEqual(second.json()['reference'],first.json()['reference'])
        self.assertEqual(Claim.objects.count(),1)
        self.assertEqual(first.json()['reference'],Claim.objects.get().code)
    def test_invalid_data_is_not_registered(self):
        data=self.payload();data.update(consent=False,amount='-2',email='incorrecto')
        self.assertEqual(self.send(data).status_code,400)
        self.assertFalse(Claim.objects.exists())
        data['request_id']='invalid'
        self.assertEqual(self.send(data).status_code,400)
    def test_csrf_and_staff_protection(self):
        client=Client(enforce_csrf_checks=True)
        self.assertEqual(client.post('/api/reclamos/',json.dumps(self.payload()),content_type='application/json').status_code,403)
        user=User.objects.create_user('sin-permiso',is_staff=True)
        self.client.force_login(user)
        self.assertEqual(self.client.get('/admin/website/claim/').status_code,403)
    def test_rate_limit(self):
        for _ in range(5):self.send(self.payload())
        self.assertEqual(self.send(self.payload()).status_code,429)
