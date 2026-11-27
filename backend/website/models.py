import uuid
from django.conf import settings
from django.db import models

class Service(models.Model):
    name = models.CharField('Nombre',max_length=120)
    slug = models.SlugField(unique=True)
    category = models.CharField('Categoría',max_length=30)
    description = models.TextField('Descripción',max_length=1000)
    source_url = models.URLField('Fuente pública')
    position = models.PositiveIntegerField('Orden',default=0)
    active = models.BooleanField('Publicado',default=True)
    heading = models.CharField('Titular de la página',max_length=180,blank=True)
    body = models.TextField('Presentación completa',max_length=6000,blank=True,help_text='Separa los párrafos con una línea en blanco.')
    highlights = models.TextField('Servicios o temas de consulta',max_length=4000,blank=True,help_text='Escribe un elemento por línea.')
    image = models.CharField('Fotografía',max_length=80,default='atencion.jpg',choices=[(x,x) for x in ['atencion.jpg','laboratorio.jpg','ecografia.jpg','instalaciones.jpg']])
    image_alt = models.CharField('Descripción de la fotografía',max_length=200,blank=True)
    image_override = models.CharField('Imagen seleccionada para la web',max_length=250,blank=True,help_text='Selecciona un recurso de la biblioteca local. Vacío conserva la imagen del diseño.')
    detail_ready = models.BooleanField('Página detallada publicada',default=False)
    seo_description = models.CharField('Resumen para buscadores',max_length=180,blank=True)
    initial_content_loaded = models.BooleanField(default=False,editable=False)
    class Meta:
        ordering = ['position','name']
        verbose_name = 'Servicio'
        verbose_name_plural = 'Servicios'
    def __str__(self):return self.name
    def get_absolute_url(self):
        group='especialidades' if self.category=='especialidad' else 'servicios'
        return f'/{group}/{self.slug}/'

class ServiceFAQ(models.Model):
    service = models.ForeignKey(Service,on_delete=models.CASCADE,related_name='faqs')
    question = models.CharField('Pregunta',max_length=250)
    answer = models.TextField('Respuesta',max_length=2000)
    position = models.PositiveIntegerField('Orden',default=0)
    class Meta:
        ordering=['position','pk']
        verbose_name='Pregunta frecuente'
        verbose_name_plural='Preguntas frecuentes'
    def __str__(self):return self.question

class LabTest(models.Model):
    service = models.ForeignKey(Service,on_delete=models.CASCADE,related_name='lab_tests')
    category = models.CharField('Área',max_length=100)
    name = models.CharField('Análisis',max_length=200)
    public_note = models.CharField('Aclaración pública',max_length=300,blank=True)
    position = models.PositiveIntegerField('Orden',default=0)
    class Meta:
        ordering=['position','pk']
        constraints=[models.UniqueConstraint(fields=['service','category','name'],name='unique_lab_test')]
        verbose_name='Análisis de laboratorio'
        verbose_name_plural='Catálogo de análisis'
    def __str__(self):return self.name

class Professional(models.Model):
    name = models.CharField('Nombre publicado',max_length=160)
    role = models.CharField('Función o especialidad',max_length=160)
    credentials = models.CharField('Registros publicados',max_length=250,blank=True)
    image_override = models.CharField('Imagen seleccionada para la web',max_length=250,blank=True,help_text='Vacío conserva la fotografía original del perfil.')
    image = models.CharField('Fotografía',max_length=80,choices=[(x,x) for x in ['equipo-rolando.jpg','equipo-josue.jpeg','equipo-diego.jpg','equipo-mary.png']])
    services = models.ManyToManyField(Service,blank=True,related_name='professionals',verbose_name='Servicios confirmados')
    active = models.BooleanField('Publicado',default=True)
    position = models.PositiveIntegerField('Orden',default=0)
    class Meta:
        ordering=['position','pk']
        verbose_name='Profesional'
        verbose_name_plural='Equipo médico'
    def __str__(self):return self.name

class InstitutionPage(models.Model):
    slug = models.SlugField(unique=True)
    title = models.CharField('Título',max_length=200)
    intro = models.TextField('Introducción',blank=True)
    active = models.BooleanField('Publicado',default=True)
    class Meta:
        verbose_name='Página institucional'
        verbose_name_plural='Páginas institucionales'
    def __str__(self):return self.title

class InstitutionBlock(models.Model):
    page = models.ForeignKey(InstitutionPage,on_delete=models.CASCADE,related_name='blocks')
    key = models.SlugField()
    heading = models.CharField('Encabezado',max_length=200)
    body = models.TextField('Contenido')
    position = models.PositiveIntegerField('Orden',default=0)
    source_url = models.URLField('Fuente',blank=True)
    class Meta:
        ordering=['position','pk']
        constraints=[models.UniqueConstraint(fields=['page','key'],name='unique_institution_block')]
        verbose_name='Bloque de contenido'
        verbose_name_plural='Bloques de contenido'

class ImportedAsset(models.Model):
    sha256 = models.CharField(max_length=64,unique=True,editable=False)
    title = models.CharField('Título',max_length=250)
    kind = models.CharField('Tipo',max_length=20)
    group = models.CharField('Colección',max_length=80)
    file = models.CharField('Archivo original',max_length=250)
    preview = models.CharField('Vista previa',max_length=250,blank=True)
    sources = models.JSONField('Procedencia',default=list)
    gallery = models.BooleanField('Mostrar en galería principal',default=False)
    active = models.BooleanField('Publicado',default=True)
    position = models.PositiveIntegerField('Orden',default=0)
    class Meta:
        ordering=['position','pk']
        verbose_name='Recurso recuperado'
        verbose_name_plural='Biblioteca de imágenes y documentos'
    def __str__(self):return self.title

class ImportedPage(models.Model):
    slug = models.SlugField(unique=True)
    source_url = models.URLField('URL original',unique=True)
    title = models.CharField('Título original',max_length=300)
    text = models.TextField('Texto íntegro conservado')
    sha256 = models.CharField(max_length=64,editable=False)
    destination = models.CharField('Destino nuevo',max_length=250)
    links = models.JSONField('Enlaces conservados',default=list)
    assets = models.ManyToManyField(ImportedAsset,blank=True,related_name='pages')
    class Meta:
        ordering=['pk']
        verbose_name='Página de origen'
        verbose_name_plural='Control de páginas de origen'
    def __str__(self):return self.title

class ServiceSourceSection(models.Model):
    service = models.ForeignKey(Service,on_delete=models.CASCADE,related_name='source_sections')
    key = models.SlugField()
    heading = models.CharField('Título',max_length=200)
    body = models.TextField('Contenido')
    source_url = models.URLField('Fuente')
    class Meta:
        constraints=[models.UniqueConstraint(fields=['service','key'],name='unique_source_service_section')]
        verbose_name='Contenido complementario de origen'
        verbose_name_plural='Contenidos complementarios de origen'

class Submission(models.Model):
    class Status(models.TextChoices):
        NEW='new','Nueva'
        CONTACTED='contacted','Contactada'
        CONFIRMED='confirmed','Confirmada por recepción'
        CLOSED='closed','Cerrada'
    request_id = models.UUIDField(unique=True)
    reference = models.UUIDField(default=uuid.uuid4,unique=True,editable=False)
    kind = models.CharField('Tipo',max_length=20,choices=[('appointment','Solicitud de cita'),('company','Consulta empresarial'),('contact','Contacto general')])
    full_name = models.CharField('Nombre',max_length=120)
    phone = models.CharField('Teléfono',max_length=20,blank=True)
    email = models.EmailField('Correo',blank=True)
    organization = models.CharField('Empresa',max_length=160,blank=True)
    service = models.ForeignKey(Service,on_delete=models.PROTECT,verbose_name='Servicio',null=True,blank=True)
    preferred_date = models.DateField('Fecha preferida',null=True,blank=True)
    preferred_time = models.TimeField('Hora preferida',null=True,blank=True)
    address = models.CharField('Dirección de atención a domicilio',max_length=250,blank=True)
    district = models.CharField('Distrito',max_length=120,blank=True)
    location_reference = models.CharField('Referencia de ubicación',max_length=250,blank=True)
    subject = models.CharField('Asunto',max_length=200,blank=True)
    message = models.TextField('Mensaje',max_length=1000,blank=True)
    consent = models.BooleanField('Autorización de contacto')
    consent_version = models.CharField(max_length=30,default='contacto-v1',editable=False)
    status = models.CharField('Estado',max_length=20,choices=Status.choices,default=Status.NEW)
    notes = models.TextField('Seguimiento interno',blank=True,max_length=4000)
    notification_status = models.CharField('Aviso por correo',max_length=20,default='unconfigured',choices=[('unconfigured','Sin configurar'),('sent','Entregado al servidor de correo'),('failed','Envío fallido')],editable=False)
    notification_at = models.DateTimeField('Último intento de aviso',null=True,blank=True,editable=False)
    notification_error = models.CharField('Diagnóstico de envío',max_length=120,blank=True,editable=False)
    assigned_to = models.ForeignKey(settings.AUTH_USER_MODEL,null=True,blank=True,on_delete=models.SET_NULL,verbose_name='Responsable',limit_choices_to={'is_staff':True,'is_active':True})
    created_at = models.DateTimeField('Recibida',auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta:
        ordering=['-created_at']
        verbose_name='Solicitud'
        verbose_name_plural='Solicitudes'
    @property
    def code(self):return 'PSV-'+self.reference.hex[:12].upper()
    def __str__(self):return self.code

class RateBucket(models.Model):
    key = models.CharField(max_length=64,unique=True)
    count = models.PositiveIntegerField(default=0)
    expires_at = models.DateTimeField(db_index=True)

class Claim(models.Model):
    request_id=models.UUIDField(unique=True)
    reference=models.UUIDField(default=uuid.uuid4,unique=True,editable=False)
    name=models.CharField('Nombre',max_length=120)
    document=models.CharField('DNI o CE',max_length=30)
    email=models.EmailField('Correo')
    phone=models.CharField('Teléfono',max_length=20)
    service=models.CharField('Servicio relacionado',max_length=200)
    type=models.CharField('Tipo',max_length=10,choices=[('Reclamo','Reclamo'),('Queja','Queja')])
    amount=models.DecimalField('Monto indicado',max_digits=12,decimal_places=2,null=True,blank=True)
    detail=models.TextField('Detalle',max_length=2000)
    request=models.TextField('Pedido',max_length=2000)
    consent=models.BooleanField('Autorización')
    status=models.CharField('Estado',max_length=20,default='new',choices=[('new','Recibido'),('review','En revisión'),('answered','Respondido')])
    notes=models.TextField('Seguimiento interno',blank=True,max_length=4000)
    created_at=models.DateTimeField('Recibido',auto_now_add=True)
    class Meta:
        ordering=['-created_at']
        verbose_name='Reclamo o queja'
        verbose_name_plural='Reclamos y quejas'
    @property
    def code(self):return 'LR-'+self.reference.hex[:12].upper()
    def __str__(self):return self.code
