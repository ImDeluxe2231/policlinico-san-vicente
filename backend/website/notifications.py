"""Avisos internos sin datos clínicos ni datos de contacto en el correo."""
from django.conf import settings
from django.core.mail import send_mail
from django.utils import timezone
from .models import Submission

def notify_submission(record):
    # Puede recibirse una instancia creada antes de un intento de envío anterior.
    record.refresh_from_db(fields=['notification_status'])
    if record.notification_status=='sent':
        return False
    if not (settings.SUBMISSION_NOTIFICATIONS_ENABLED and settings.SUBMISSION_NOTIFICATION_TO and settings.DEFAULT_FROM_EMAIL):
        Submission.objects.filter(pk=record.pk).update(notification_status='unconfigured')
        return False
    try:
        delivered=send_mail(
            'Nueva solicitud del sitio · '+record.code,
            'Se registró una solicitud con código '+record.code+'.\n'
            'Ingresa al portal de recepción del sitio del policlínico para revisarla.\n'
            'Este aviso no confirma una cita. Los datos de contacto se consultan únicamente en el portal autorizado.',
            settings.DEFAULT_FROM_EMAIL,settings.SUBMISSION_NOTIFICATION_TO,fail_silently=False,
        )
        status='sent' if delivered else 'failed'
        diagnostic='' if delivered else 'El proveedor no confirmó el envío.'
    except Exception as error:
        # No guardar mensajes del proveedor: pueden contener credenciales o datos sensibles.
        status='failed';diagnostic=type(error).__name__[:120]
    Submission.objects.filter(pk=record.pk).update(notification_status=status,notification_at=timezone.now(),notification_error=diagnostic)
    return status=='sent'
