from django.core.management.base import BaseCommand
from django.utils.text import slugify
from website.models import Service,ServiceFAQ,LabTest,Professional
from website.content import SPECIALTIES,SERVICES,DEFAULT_FAQ,LAB_CATALOG

class Command(BaseCommand):
    help='Completar el contenido inicial sin reemplazar las ediciones del equipo.'
    def handle(self,*args,**kwargs):
        source='https://www.policlinicosanvicente.com/servicios/'
        definitions=dict(SERVICES)
        for name,(heading,body,highlights,related) in SPECIALTIES.items():
            definitions[slugify(name)]={'name':name,'category':'especialidad','heading':heading,'body':body+'\n\nLa disponibilidad del profesional y las condiciones de atención se confirman con nuestro equipo antes de acudir.','highlights':highlights,'description':f'Información y coordinación de atención en {name.lower()} en el Policlínico San Vicente.','image':'atencion.jpg'}
        load_catalog=False
        for position,(slug,data) in enumerate(definitions.items()):
            reference='https://saludocupacionalpsv.com/' if data['category'] in ['empresas','asistencial'] else source+('especialidades/' if data['category']=='especialidad' else 'analisis-clinicos/' if data['category'] in ['laboratorio','domicilio'] else 'consultorio-dental/' if data['category']=='odontologia' else 'examenes-medicos/')
            service,created=Service.objects.get_or_create(slug=slug,defaults={'name':data['name'],'category':data['category'],'description':data['description'],'position':position+20,'source_url':reference})
            first_load=not service.initial_content_loaded
            if slug=='laboratorio-clinico' and first_load:load_catalog=True
            if first_load and not service.body:
                service.heading=data['heading'];service.body=data['body'];service.highlights='\n'.join(data['highlights']);service.image=data['image']
                service.image_alt={'atencion.jpg':'Atención médica en el Policlínico San Vicente','laboratorio.jpg':'Laboratorio clínico del policlínico','ecografia.jpg':'Servicio de ecografía del policlínico','instalaciones.jpg':'Equipo del Policlínico San Vicente'}[data['image']]
                service.seo_description=data['description'];service.detail_ready=True
                service.save()
                for i,(question,answer) in enumerate(data.get('faq',DEFAULT_FAQ)):
                    ServiceFAQ.objects.get_or_create(service=service,question=question,defaults={'answer':answer,'position':i})
            if first_load:
                service.initial_content_loaded=True;service.save(update_fields=['initial_content_loaded'])
        lab=Service.objects.get(slug='laboratorio-clinico')
        # La primera carga se realiza solo si aún no existe un catálogo editado.
        if load_catalog and not lab.lab_tests.exists():
            i=0
            for category,names in LAB_CATALOG.items():
                for name in names:
                    LabTest.objects.create(service=lab,category=category,name=name,position=i);i+=1
        staff=[('Dr. Rolando Perez Vicente','Director médico','equipo-rolando.jpg',None),('Dr. Josué Serva Quisuroco','Médico cirujano','equipo-josue.jpeg',None),('Dr. Diego Gallegos','Médico ocupacional','equipo-diego.jpg','salud-ocupacional'),('Dra. Mary Borjas García','Ginecología y Obstetricia','equipo-mary.png','ginecologia')]
        if load_catalog:
            for i,(name,role,image,slug) in enumerate(staff):
                person,created=Professional.objects.get_or_create(name=name,defaults={'role':role,'image':image,'position':i})
                if created and slug:person.services.add(Service.objects.get(slug=slug))
        self.stdout.write('Páginas de servicios, especialidades y catálogo preparadas. Se conservaron las ediciones existentes.')
