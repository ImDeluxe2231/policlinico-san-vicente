import secrets
from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand,CommandError
from django.utils import timezone
from website.models import Service,RateBucket

SPECIALTIES=['Cardiología','Neurología','Psiquiatría','Medicina General','Medicina Interna','Ginecología','Psicología','Traumatología']
class Command(BaseCommand):
    help='Preparar catálogo y acceso para revisión local.'
    def handle(self,*args,**kwargs):
        if not settings.DEBUG:raise CommandError('Solo se permite en desarrollo local.')
        from django.utils.text import slugify
        source='https://www.policlinicosanvicente.com/servicios/especialidades/'
        rows=[(name,'especialidad','Conoce esta especialidad y consulta con nuestro equipo para coordinar tu atención.',source) for name in SPECIALTIES]
        rows += [
            ('Laboratorio clínico','laboratorio','Análisis clínicos y orientación para coordinar tu examen.','https://www.policlinicosanvicente.com/servicios/analisis-clinicos/'),
            ('Ecografías','diagnostico','Consulta sobre los estudios de ecografía disponibles en el policlínico.','https://www.policlinicosanvicente.com/servicios/examenes-medicos/'),
            ('Radiografías','diagnostico','Solicita información para coordinar tu estudio de radiografía.','https://www.policlinicosanvicente.com/servicios/examenes-medicos/'),
            ('Consultorio dental','odontologia','Información sobre nuestros servicios de atención odontológica.','https://www.policlinicosanvicente.com/servicios/consultorio-dental/'),
            ('Salud ocupacional','empresas','Coordinación de evaluaciones y atención ocupacional para empresas.','https://saludocupacionalpsv.com/'),
            ('Atención a domicilio','domicilio','Consulta los servicios, la cobertura y la disponibilidad de atención a domicilio.','https://www.policlinicosanvicente.com/servicios/analisis-clinicos/'),
        ]
        for i,(name,category,description,url) in enumerate(rows):
            Service.objects.get_or_create(slug=slugify(name),defaults={'name':name,'category':category,'description':description,'source_url':url,'position':i})
        User=get_user_model()
        if not User.objects.filter(username='sanvicente_local').exists():
            password=secrets.token_urlsafe(24)
            User.objects.create_superuser('sanvicente_local','',password)
            (settings.BASE_DIR/'.local-access.txt').write_text('ACCESO LOCAL DE REVISIÓN\nURL: http://127.0.0.1:8002/gestion/\nUsuario: sanvicente_local\nContraseña: '+password+'\n',encoding='utf-8')
        RateBucket.objects.filter(expires_at__lt=timezone.now()).delete()
        self.stdout.write('Catálogo preparado. Acceso local en backend/.local-access.txt.')
