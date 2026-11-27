import io
from django.core.management import call_command
from django.test import TestCase
from .models import Service, InstitutionBlock, ImportedPage


class EditorialRevisionTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command('prepare_content', stdout=io.StringIO())
        call_command('import_legacy', stdout=io.StringIO())

    def apply_revision(self, **kwargs):
        call_command('refine_public_content', apply=True, no_backup=True, stdout=io.StringIO(), **kwargs)

    def test_dry_run_does_not_change_public_content(self):
        before = list(Service.objects.values_list('slug', 'description', 'body'))
        call_command('refine_public_content', stdout=io.StringIO())
        self.assertEqual(before, list(Service.objects.values_list('slug', 'description', 'body')))

    def test_all_descriptions_are_distinct_and_archive_is_unchanged(self):
        archive = list(ImportedPage.objects.values_list('sha256', 'text'))
        self.apply_revision()
        descriptions = list(Service.objects.values_list('description', flat=True))
        self.assertEqual(len(descriptions), 21)
        self.assertEqual(len(set(descriptions)), 21)
        self.assertEqual(archive, list(ImportedPage.objects.values_list('sha256', 'text')))
        self.assertNotIn('sitio', Service.objects.get(slug='ecografias').body)

    def test_editor_changes_and_deleted_faqs_are_preserved(self):
        service = Service.objects.get(slug='cardiologia')
        service.body = 'Contenido aprobado por dirección médica.'
        service.heading = 'Encabezado personalizado'
        service.save()
        service.faqs.all().delete()
        self.apply_revision()
        service.refresh_from_db()
        self.assertEqual(service.body, 'Contenido aprobado por dirección médica.')
        self.assertEqual(service.heading, 'Encabezado personalizado')
        self.assertEqual(service.faqs.count(), 0)

    def test_idempotency_and_confirmed_attention_hours_are_preserved(self):
        self.apply_revision()
        before = list(Service.objects.values_list('slug', 'heading', 'body'))
        self.apply_revision()
        self.assertEqual(before, list(Service.objects.values_list('slug', 'heading', 'body')))
        hours = InstitutionBlock.objects.get(page__slug='contacto', key='horarios')
        self.assertIn('Lunes a viernes de 7:00 a. m. a 8:00 p. m.', hours.body)
        self.assertIn('Sábados de 7:00 a. m. a 7:00 p. m.', hours.body)
        self.assertNotIn('Lunes a domingo', hours.body)
        self.assertIn('Coordina la disponibilidad', hours.body)

    def test_custom_institutional_text_survives(self):
        block = InstitutionBlock.objects.get(page__slug='nosotros', key='presentacion')
        block.body = 'Presentación revisada por el policlínico.'
        block.save()
        self.apply_revision()
        block.refresh_from_db()
        self.assertEqual(block.body, 'Presentación revisada por el policlínico.')
