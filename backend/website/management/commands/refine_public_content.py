import json
from pathlib import Path
from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone
from website.models import Service, ServiceFAQ, InstitutionBlock, ServiceSourceSection


class Command(BaseCommand):
    help = 'Revisar o aplicar la redacción pública conservando los campos editados por el equipo.'

    def add_arguments(self, parser):
        parser.add_argument('--apply', action='store_true')
        parser.add_argument('--no-backup', action='store_true')

    @transaction.atomic
    def handle(self, *args, **options):
        payload = json.loads((Path(__file__).resolve().parents[2] / 'data/editorial_revision.json').read_text(encoding='utf-8'))
        backups, changed, protected = [], 0, 0
        models = {'service': (Service, {'heading', 'description', 'body', 'highlights', 'seo_description'}), 'institution': (InstitutionBlock, {'heading', 'body'}), 'source_section': (ServiceSourceSection, {'heading', 'body'})}
        for item in payload['records']:
            model, allowed = models[item['model']]
            record = model.objects.select_for_update().filter(**item['lookup']).first()
            if record is None:
                continue
            updates = {}
            previous = {}
            for field, revision in item['fields'].items():
                if field not in allowed:
                    raise ValueError('Campo fuera del alcance editorial.')
                current = getattr(record, field)
                if current == revision['after']:
                    continue
                if current not in revision['before']:
                    protected += 1
                    continue
                previous[field] = current
                updates[field] = revision['after']
            if updates:
                backups.append({'model': item['model'], 'lookup': item['lookup'], 'fields': previous})
                changed += len(updates)
                if options['apply']:
                    for field, value in updates.items():
                        setattr(record, field, value)
                    record.save(update_fields=list(updates))
            if item['model'] == 'service' and 'faq' in item:
                actual = list(record.faqs.values('question', 'answer', 'position'))
                if actual == item['faq']['after']:
                    continue
                if actual != item['faq']['before']:
                    protected += 1
                    continue
                backups.append({'model': 'faq', 'lookup': item['lookup'], 'rows': actual})
                changed += 1
                if options['apply']:
                    record.faqs.all().delete()
                    ServiceFAQ.objects.bulk_create([ServiceFAQ(service=record, **row) for row in item['faq']['after']])
        if options['apply'] and backups and not options['no_backup']:
            directory = settings.BASE_DIR / '.editorial-backups'
            directory.mkdir(exist_ok=True)
            filename = timezone.now().strftime('public-content-%Y%m%dT%H%M%S%f.json')
            (directory / filename).write_text(json.dumps(backups, ensure_ascii=False, indent=2), encoding='utf-8')
        mode = 'Aplicados' if options['apply'] else 'Preparados (sin aplicar)'
        self.stdout.write(f'{mode}: {changed} cambios. Campos personalizados conservados: {protected}.')
