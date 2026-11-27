import json
from pathlib import Path
from django.core.management.base import BaseCommand,CommandError
from django.db import transaction
from website.models import InstitutionPage,InstitutionBlock,ImportedAsset,ImportedPage,ServiceSourceSection,Service,Professional,LabTest,ServiceFAQ

class Command(BaseCommand):
    help='Integrar el paquete completo recuperado y conservar los textos originales.'
    @transaction.atomic
    def handle(self,*args,**kwargs):
        file=Path(__file__).resolve().parents[2]/'data/full_migration.json'
        if not file.exists():raise CommandError('Falta el paquete de migración full_migration.json.')
        payload=json.loads(file.read_text(encoding='utf-8'))
        assets={}
        for entry in payload['assets']:
            item,_=ImportedAsset.objects.get_or_create(sha256=entry['sha256'],defaults={k:v for k,v in entry.items() if k!='sha256'})
            assets[item.sha256]=item
        for entry in payload['pages']:
            data={k:v for k,v in entry.items() if k not in ['slug','assets']}
            item,created=ImportedPage.objects.get_or_create(slug=entry['slug'],defaults=data)
            if item.sha256!=entry['sha256']:raise CommandError('La huella de una página ya importada no coincide. No se sobrescribió el original.')
            if created:item.assets.set([assets[x] for x in entry['assets']])
        for entry in payload['institution']:
            page,created=InstitutionPage.objects.get_or_create(slug=entry['slug'],defaults={'title':entry['title'],'intro':entry['intro']})
            if created:
                for i,(key,heading,body,source) in enumerate(entry['blocks']):
                    InstitutionBlock.objects.create(page=page,key=key,heading=heading,body=body,source_url=source,position=i)
        marker,first_import=InstitutionPage.objects.get_or_create(slug='control-migracion-20261015',defaults={'title':'Control de importación inicial','active':False})
        if not first_import:
            self.stdout.write('Archivo íntegro comprobado. Se conservaron los contenidos y ediciones existentes.');return
        source='https://www.policlinicosanvicente.com/'
        sections={
            'ginecologia':('ginecologia-original','Ginecología y obstetricia',next(p['blocks'][0][2] for p in payload['institution'] if p['slug']=='ginecologia-informacion'),source+'ginecologia/'),
            'ecografias':('modalidades-originales','Ecografías y pruebas','El sitio del policlínico también publica las modalidades de ecografía pélvica, vascular e intervencionista, además de ecografía de partes blandas. Consulta por el estudio indicado para coordinar su disponibilidad.',source),
            'radiografias':('modalidad-domicilio','Radiografía digital a domicilio','El sitio principal publica «Radiografía digital, toma a domicilio». Consulta con el equipo las condiciones y cobertura de esta modalidad antes de coordinarla.',source),
            'atencion-a-domicilio':('modalidades-origen','Servicios en casa','Las publicaciones originales incluyen «Servicio in house», análisis clínicos a domicilio y la mención de radiografía digital con toma a domicilio. Cada modalidad requiere coordinación de cobertura, horario y disponibilidad con el policlínico.',source),
            'salud-asistencial':('oferta-asistencial','Servicios de salud asistencial','Consultas médicas generales.\nManejo de enfermedades agudas y crónicas.\nVacunaciones y programas de inmunización.\nAtención ginecológica y planificación familiar.\nControl y seguimiento de diabetes, hipertensión y enfermedades cardiovasculares.\nEcografías 5D y 6D.','https://saludocupacionalpsv.com/'),
        }
        for slug,(key,heading,body,url) in sections.items():
            service=Service.objects.filter(slug=slug).first()
            if service:ServiceSourceSection.objects.get_or_create(service=service,key=key,defaults={'heading':heading,'body':body,'source_url':url})
        covid,created=Service.objects.get_or_create(slug='descarte-covid-19',defaults={'name':'Descarte de COVID-19','category':'examen','description':'Consulta las opciones y disponibilidad de descarte de COVID-19 publicadas por el policlínico.','heading':'Información sobre descarte de COVID-19.','body':'El descarte de COVID-19 está incluido en los exámenes médicos publicados por el policlínico. Comunícate con el equipo para confirmar la modalidad, disponibilidad, indicaciones y condiciones de atención.','highlights':'Consulta de modalidades de prueba\nCoordinación de disponibilidad\nOrientación sobre requisitos y resultados','image':'laboratorio.jpg','image_alt':'Laboratorio clínico del policlínico','source_url':source+'servicios/examenes-medicos/','detail_ready':True,'initial_content_loaded':True,'position':100})
        if created:ServiceFAQ.objects.create(service=covid,question='¿Cómo consulto la disponibilidad?',answer='Contacta al equipo del policlínico para confirmar la prueba disponible y coordinar las indicaciones específicas.')
        credentials={'Dr. Rolando Perez Vicente':'CMP 65045 · RMN M01661 · RNA A08710 · CTMP 6453','Dr. Josué Serva Quisuroco':'CMP 098806','Dr. Diego Gallegos':'CMP 55698','Dra. Mary Borjas García':'CMP 041514 · RNE 27028'}
        for name,value in credentials.items():Professional.objects.filter(name=name,credentials='').update(credentials=value)
        lab=Service.objects.filter(slug='laboratorio-clinico').first()
        if lab:
            for name in ['Proteina Na. K. Ica','Liquidos']:
                LabTest.objects.get_or_create(service=lab,category='Bioquímica',name=name,defaults={'position':1000,'public_note':'Denominación conservada de la publicación original. Confirma el nombre exacto del examen con el laboratorio.'})
        self.stdout.write(f'Integrados {len(payload["pages"])} textos completos y {len(assets)} recursos únicos; se conservaron las ediciones existentes.')
