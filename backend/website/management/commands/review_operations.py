from pathlib import Path
from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import connection
from django.db.migrations.executor import MigrationExecutor

class Command(BaseCommand):
    help='Revisar preparación operativa sin enviar correos ni mostrar credenciales.'
    def handle(self,*args,**kwargs):
        root=settings.BASE_DIR.parent
        checks=[('Frontend compilado',(root/'frontend/dist/index.html').is_file()),
                ('Logo optimizado',(root/'frontend/dist/images/optimized/logo.webp').is_file()),
                ('Migraciones aplicadas',not MigrationExecutor(connection).migration_plan(MigrationExecutor(connection).loader.graph.leaf_nodes())),
                ('Respaldo SQLite local disponible',any((settings.BASE_DIR/'local-backups').glob('*.sqlite3'))),
                ('Dominio público configurado',bool(settings.PUBLIC_SITE_URL)),
                ('Avisos habilitados',settings.SUBMISSION_NOTIFICATIONS_ENABLED),
                ('Destinatario interno configurado',bool(settings.SUBMISSION_NOTIFICATION_TO)),
                ('Remitente configurado',bool(settings.DEFAULT_FROM_EMAIL)),
                ('Proveedor SMTP configurado',bool(settings.EMAIL_HOST)),
                ('Modo de publicación sin DEBUG',not settings.DEBUG)]
        for name,ok in checks:
            self.stdout.write(('OK: ' if ok else 'PENDIENTE: ')+name)
        self.stdout.write('Revisión de configuración solamente: no verifica credenciales, entrega de correo, TLS, DNS ni vigencia del contenido.')
