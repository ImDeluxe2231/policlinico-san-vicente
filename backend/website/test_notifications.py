import json,uuid
from unittest.mock import patch
from django.test import TestCase,override_settings
from django.core import mail
from .models import Submission
from .notifications import notify_submission

@override_settings(SUBMISSION_NOTIFICATIONS_ENABLED=True,SUBMISSION_NOTIFICATION_TO=['recepcion@example.com'],DEFAULT_FROM_EMAIL='web@example.com',EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend')
class NotificationTests(TestCase):
    def setUp(self):
        self.record=Submission.objects.create(request_id=uuid.uuid4(),kind='contact',full_name='Persona de prueba',email='persona@example.com',message='Información privada',consent=True)

    def test_success_sends_minimal_internal_notice(self):
        self.assertTrue(notify_submission(self.record))
        self.record.refresh_from_db()
        self.assertEqual(self.record.notification_status,'sent')
        self.assertEqual(len(mail.outbox),1)
        self.assertIn(self.record.code,mail.outbox[0].body)
        self.assertNotIn(self.record.email,mail.outbox[0].body)
        self.assertNotIn(self.record.message,mail.outbox[0].body)
        self.assertFalse(notify_submission(self.record))
        self.assertEqual(len(mail.outbox),1)

    def test_stale_instance_does_not_resend_a_successful_notice(self):
        self.assertTrue(notify_submission(self.record))
        self.record.notification_status='unconfigured'
        self.assertFalse(notify_submission(self.record))
        self.assertEqual(len(mail.outbox),1)

    @override_settings(SUBMISSION_NOTIFICATIONS_ENABLED=False)
    def test_disabled_does_not_claim_delivery(self):
        with patch('website.notifications.send_mail') as send:
            self.assertFalse(notify_submission(self.record))
            send.assert_not_called()
        self.record.refresh_from_db()
        self.assertEqual(self.record.notification_status,'unconfigured')

    def test_failure_keeps_request_and_redacts_provider_details(self):
        with patch('website.notifications.send_mail',side_effect=RuntimeError('contraseña secreta')):
            self.assertFalse(notify_submission(self.record))
        self.record.refresh_from_db()
        self.assertEqual(self.record.notification_status,'failed')
        self.assertEqual(self.record.notification_error,'RuntimeError')
        self.assertIsNotNone(self.record.notification_at)

    def test_request_still_succeeds_when_notification_fails(self):
        data={'request_id':str(uuid.uuid4()),'kind':'contact','full_name':'Prueba','email':'persona@example.com','subject':'Consulta','message':'Solicito información general.','consent':True}
        with patch('website.notifications.send_mail',side_effect=RuntimeError()),self.captureOnCommitCallbacks(execute=True):
            response=self.client.post('/api/solicitudes/',json.dumps(data),content_type='application/json')
        self.assertEqual(response.status_code,201)
        self.assertEqual(Submission.objects.get(request_id=data['request_id']).notification_status,'failed')
