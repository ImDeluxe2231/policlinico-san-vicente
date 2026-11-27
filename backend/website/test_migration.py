import hashlib,io,json,uuid
from pathlib import Path
from django.conf import settings
from django.core.management import call_command
from django.test import TestCase
from .models import ImportedAsset,ImportedPage,InstitutionPage,Service,Submission

class MigrationTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command('prepare_content',stdout=io.StringIO())
        call_command('import_legacy',stdout=io.StringIO())
        cls.payload=json.loads((Path(__file__).parent/'data/full_migration.json').read_text(encoding='utf-8'))

    def test_all_original_texts_remain_exact(self):
        self.assertEqual(ImportedPage.objects.count(),20)
        for page in self.payload['pages']:
            stored=ImportedPage.objects.get(slug=page['slug'])
            self.assertEqual(stored.text,page['text'])
            self.assertEqual(hashlib.sha256(stored.text.encode()).hexdigest(),stored.sha256)
            data=self.client.get(f'/api/archivo/{page["slug"]}/').json()
            self.assertEqual(data['text'],page['text'])

    def test_all_files_are_copied_with_matching_hashes(self):
        self.assertEqual(ImportedAsset.objects.filter(kind='imagen').count(),136)
        self.assertEqual(ImportedAsset.objects.filter(kind='documento').count(),5)
        root=settings.BASE_DIR.parent/'frontend/public'
        for asset in ImportedAsset.objects.all():
            file=root/asset.file.lstrip('/')
            self.assertTrue(file.is_file(),asset.file)
            self.assertEqual(hashlib.sha256(file.read_bytes()).hexdigest(),asset.sha256)
            if asset.preview:self.assertTrue((root/asset.preview.lstrip('/')).is_file())

    def test_institution_pages_open_directly(self):
        for url in ['/nosotros/','/equipo-medico/','/galeria/','/documentos/','/contacto/','/resultados/','/novedades/','/novedades/ginecologia/','/recursos/','/archivo/']:
            self.assertEqual(self.client.get(url).status_code,200,url)

    def test_original_paths_redirect_without_loops(self):
        for old,new in [('/ginecologia/','/novedades/ginecologia/'),('/documentos-de-gestion/','/documentos/'),('/servicios/analisis-clinicos/','/servicios/laboratorio-clinico/'),('/servicios/especialidades/','/especialidades/'),('/hospital-management-patient-registration-page/','/contacto/?solicitar=1')]:
            response=self.client.get(old)
            self.assertEqual(response.status_code,301)
            self.assertEqual(response['Location'],new)
            self.assertEqual(self.client.get(new).status_code,200)

    def test_original_asset_url_has_local_destination(self):
        asset=ImportedAsset.objects.filter(kind='documento').first()
        from urllib.parse import urlsplit,unquote
        response=self.client.get(unquote(urlsplit(asset.sources[0]).path))
        self.assertEqual(response.status_code,301)
        self.assertEqual(response['Location'],asset.file)

    def test_import_preserves_editor_changes(self):
        page=InstitutionPage.objects.get(slug='nosotros');page.intro='Texto revisado por el equipo';page.save()
        block=page.blocks.first();block.body='Presentación revisada';block.save()
        asset=ImportedAsset.objects.filter(gallery=True).first();asset.gallery=False;asset.title='Fotografía revisada';asset.save()
        call_command('import_legacy',stdout=io.StringIO())
        page.refresh_from_db();block.refresh_from_db();asset.refresh_from_db()
        self.assertEqual(page.intro,'Texto revisado por el equipo')
        self.assertEqual(block.body,'Presentación revisada')
        self.assertFalse(asset.gallery)
        self.assertEqual(asset.title,'Fotografía revisada')

    def test_source_sections_and_credentials_are_public(self):
        data=self.client.get('/api/servicios/ginecologia/').json()
        self.assertTrue(data['source_sections'])
        self.assertIn('27028',data['professionals'][0]['credentials'])
        self.assertEqual(self.client.get('/api/servicios/descarte-covid-19/').status_code,200)

    def test_unpublished_institution_page_returns_404(self):
        page=InstitutionPage.objects.get(slug='nosotros');page.active=False;page.save()
        self.assertEqual(self.client.get('/nosotros/').status_code,404)
        self.assertEqual(self.client.get('/api/institucional/nosotros/').status_code,404)

    def test_general_contact_accepts_email_without_service_or_phone(self):
        data={'request_id':str(uuid.uuid4()),'kind':'contact','full_name':'Consulta de prueba','email':'prueba@example.com','subject':'Información','message':'Deseo información de contacto.','consent':True}
        response=self.client.post('/api/solicitudes/',json.dumps(data),content_type='application/json')
        self.assertEqual(response.status_code,201)
        record=Submission.objects.get()
        self.assertEqual(record.subject,'Información')
        self.assertIsNone(record.service)

    def test_contact_requires_email_subject_and_message(self):
        data={'request_id':str(uuid.uuid4()),'kind':'contact','full_name':'Consulta de prueba','consent':True}
        response=self.client.post('/api/solicitudes/',json.dumps(data),content_type='application/json')
        self.assertEqual(response.status_code,400)
        for field in ['email','subject','message']:self.assertIn(field,response.json()['errors'])

    def test_domicile_requires_location_and_saves_preferred_time(self):
        service=Service.objects.get(slug='atencion-a-domicilio')
        data={'request_id':str(uuid.uuid4()),'kind':'appointment','full_name':'Domicilio de prueba','phone':'922713812','service':service.pk,'consent':True,'preferred_time':'10:30'}
        response=self.client.post('/api/solicitudes/',json.dumps(data),content_type='application/json')
        self.assertIn('address',response.json()['errors']);self.assertIn('district',response.json()['errors'])
        data.update(address='Dirección de prueba',district='Distrito de prueba',location_reference='Referencia de prueba')
        response=self.client.post('/api/solicitudes/',json.dumps(data),content_type='application/json')
        self.assertEqual(response.status_code,201)
        self.assertEqual(str(Submission.objects.get().preferred_time),'10:30:00')

    def test_appointment_still_requires_service(self):
        data={'request_id':str(uuid.uuid4()),'kind':'appointment','full_name':'Consulta de prueba','phone':'922713812','consent':True}
        response=self.client.post('/api/solicitudes/',json.dumps(data),content_type='application/json')
        self.assertIn('service',response.json()['errors'])
