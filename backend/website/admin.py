from django.contrib import admin
from .models import Service,Submission,ServiceFAQ,LabTest,Professional,InstitutionPage,InstitutionBlock,ImportedAsset,ImportedPage,ServiceSourceSection
from .notifications import notify_submission
from .admin_forms import ServiceEditorForm,ProfessionalEditorForm
from .models import Claim

admin.site.site_header='Policlínico San Vicente · Administración'
admin.site.site_title='San Vicente'
admin.site.index_title='Servicios y solicitudes'

@admin.register(Claim)
class ClaimAdmin(admin.ModelAdmin):
    list_display=['code','type','status','created_at']
    list_filter=['status','type','created_at']
    search_fields=['name','email','document']
    readonly_fields=['reference','request_id','name','document','email','phone','service','type','amount','detail','request','consent','created_at']
    def has_add_permission(self,request):return False
class FAQInline(admin.TabularInline):
    model=ServiceFAQ
    extra=0
class SourceSectionInline(admin.StackedInline):
    model=ServiceSourceSection
    extra=0
@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    form=ServiceEditorForm
    list_display=['name','category','position','active']
    list_filter=['category','active']
    search_fields=['name','description','heading']
    list_per_page=25
    save_on_top=True
    prepopulated_fields={'slug':['name']}
    inlines=[FAQInline,SourceSectionInline]
    fieldsets=[('Publicación',{'fields':['name','slug','category','active','detail_ready','position'],'description':'Publicado controla la visibilidad. La página detallada debe estar habilitada para abrir su enlace. Evita cambiar una URL ya compartida.'}),('Contenido de la página',{'fields':['heading','description','body','highlights','image_override','image_alt']}),('Referencia y buscadores',{'fields':['source_url','seo_description','image'],'classes':['collapse'],'description':'Fotografía original conservada para compatibilidad. Para cambiar la imagen visible utiliza la biblioteca del bloque anterior.'})]
    def view_on_site(self,obj):return obj.get_absolute_url()

@admin.register(LabTest)
class LabTestAdmin(admin.ModelAdmin):
    list_display=['name','category','service','position']
    list_filter=['category','service']
    search_fields=['name','category']
    autocomplete_fields=['service']

@admin.register(Professional)
class ProfessionalAdmin(admin.ModelAdmin):
    form=ProfessionalEditorForm
    list_display=['name','role','active','position']
    search_fields=['name','role']
    list_filter=['active']
    filter_horizontal=['services']
    fieldsets=[('Perfil público',{'fields':['name','role','credentials','active','position'],'description':'Publicar únicamente datos y vinculación confirmados por el policlínico.'}),('Fotografía y atención',{'fields':['image_override','image','services']})]
@admin.register(Submission)
class SubmissionAdmin(admin.ModelAdmin):
    list_display=['code','kind','service','status','assigned_to','notification_status','created_at']
    list_filter=['status','kind','service','assigned_to','notification_status']
    list_select_related=['service','assigned_to']
    date_hierarchy='created_at'
    list_per_page=25
    save_on_top=True
    fieldsets=[('Seguimiento de recepción',{'fields':['status','assigned_to','notes'],'description':'Asignar una persona responsable y registrar el resultado del contacto. Confirmar solo después de coordinar la atención.'}),('Solicitud recibida',{'fields':['reference','kind','full_name','phone','email','organization','service','subject','message','preferred_date','preferred_time','address','district','location_reference']}),('Avisos y trazabilidad',{'fields':['notification_status','notification_at','notification_error','request_id','consent','consent_version','created_at','updated_at'],'classes':['collapse']})]
    actions=['retry_notification']
    search_fields=['reference','full_name','phone','email','organization']
    readonly_fields=['request_id','reference','kind','full_name','phone','email','organization','service','preferred_date','preferred_time','address','district','location_reference','subject','message','consent','consent_version','created_at','updated_at']
    def has_add_permission(self,request):return False
    def get_readonly_fields(self,request,obj=None):
        return [*self.readonly_fields,'notification_status','notification_at','notification_error']
    @admin.action(description='Reintentar los avisos pendientes o fallidos',permissions=['change'])
    def retry_notification(self,request,queryset):
        count=sum(notify_submission(item) for item in queryset.exclude(notification_status='sent'))
        self.message_user(request,f'{count} avisos entregados al servidor de correo. Revisa el estado de los demás registros.')

class BlockInline(admin.StackedInline):
    model=InstitutionBlock
    extra=0
@admin.register(InstitutionPage)
class InstitutionPageAdmin(admin.ModelAdmin):
    list_display=['title','slug','active']
    search_fields=['title','intro']
    list_filter=['active']
    inlines=[BlockInline]

@admin.register(ImportedAsset)
class ImportedAssetAdmin(admin.ModelAdmin):
    list_display=['title','group','kind','gallery','active']
    list_filter=['group','kind','gallery','active']
    search_fields=['title','sha256']
    readonly_fields=['sha256','kind','file','preview','sources']
    def has_add_permission(self,request):return False

@admin.register(ImportedPage)
class ImportedPageAdmin(admin.ModelAdmin):
    list_display=['title','source_url','destination']
    search_fields=['title','source_url','text']
    readonly_fields=['slug','source_url','title','text','sha256','links','assets']
    def has_add_permission(self,request):return False
    def has_delete_permission(self,request,obj=None):return False
