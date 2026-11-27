"""Empaquetar todo el archivo recuperado, sin descartar variantes ni recursos técnicos."""
import csv,hashlib,json,re,shutil
from pathlib import Path
from urllib.parse import urlsplit,unquote
from PIL import Image
root=Path(__file__).resolve().parents[1];archive=root.parent/'extraccion-publica-2026-10-15'
resources=json.loads((archive/'auditoria/recursos.json').read_text(encoding='utf-8'))
pages=json.loads((archive/'auditoria/paginas.json').read_text(encoding='utf-8'))
links=list(csv.DictReader((archive/'auditoria/enlaces.csv').open(encoding='utf-8-sig')))
media={};missing=[]
client_labels={46:'Sodexo',47:'Avivel',48:'Perú LNG',49:'Los Viñedos',50:'China Civil',51:'Cynara',52:'Porta',53:'Tottus',54:'Cáritas del Perú',55:'Cerro Verde S.R.L.',56:'Referencia empresarial publicada',57:'Sodimac',58:'Brisas del Mar',59:'Ministerio Público',60:'Referencia institucional publicada',65:'Cynara',66:'Sodexo',67:'Perú LNG',68:'InkaFarma',69:'Tottus',70:'Sodimac'}
gallery_labels={28:'Equipo del policlínico en Cañete',38:'Encuentro del equipo',39:'Actividades del equipo',40:'Nuestro equipo de atención',41:'Encuentro institucional',61:'Consulta médica',62:'Laboratorio clínico',63:'Servicio de ecografía',64:'Equipo del policlínico',72:'Atención en el policlínico',73:'Equipo en recepción',74:'Personal del laboratorio',76:'Toma de muestras',77:'Recepción del policlínico',79:'Consulta de medicina general',80:'Atención al paciente',117:'Instalaciones del policlínico'}
for index,entry in enumerate(resources):
    if not entry.get('file'):
        missing.append({'url':entry['url'],'reason':'No recuperado en la fuente original'});continue
    original=archive/entry['file'];digest=hashlib.sha256(original.read_bytes()).hexdigest()
    if digest!=entry['sha256']:raise ValueError(f'No coincide la huella: {original}')
    if digest in media:
        media[digest]['sources'].append(entry['url']);continue
    filename=unquote(urlsplit(entry['url']).path.split('/')[-1]);kind=entry['kind'];extension=original.suffix.lower()
    folder='documents' if kind=='documento' else 'images'
    relative=f'{folder}/originales/{digest}{extension}';destination=root/'frontend/public'/relative;destination.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(original,destination)
    title=gallery_labels.get(index) or client_labels.get(index) or filename
    group='Documentos' if kind=='documento' else 'Recursos gráficos'
    if index in client_labels:group='Clientes y referencias'
    elif index in gallery_labels:group='Fotografías del policlínico'
    elif '/team/' in entry['url']:group='Equipo médico'
    elif any(s in entry['url'] for s in ['favicon','apple-touch','cropped-s-1','Diseno-sin-titulo-4.png','Diseno-sin-titulo-5.png']):group='Identidad'
    elif '/themes/' in entry['url'] or extension=='.svg':group='Recursos de interfaz'
    elif re.search(r'-\d+x\d+\.',filename):group='Variantes adaptables'
    elif index in [89,90]:group='Documentos gráficos'
    preview=''
    if extension not in ['.svg','.pdf']:
        try:
            im=Image.open(original);im.seek(0);im=im.convert('RGBA' if 'A' in im.getbands() else 'RGB');im.thumbnail((800,600))
            preview=f'images/vistas/{digest}.webp';target=root/'frontend/public'/preview;target.parent.mkdir(parents=True,exist_ok=True);im.save(target,'WEBP',quality=85)
        except OSError:pass
    media[digest]={'sha256':digest,'title':title,'kind':kind,'group':group,'file':'/'+relative,'preview':'/'+preview if preview else '', 'sources':[entry['url']],'gallery':index in gallery_labels,'position':index}

def destination(url):
    p=urlsplit(url).path.strip('/')
    mapped={'':'/nosotros/','index.html':'/nosotros/','servicios':'/servicios/','servicios/especialidades':'/especialidades/','servicios/analisis-clinicos':'/servicios/laboratorio-clinico/','servicios/examenes-medicos':'/servicios/diagnostico-por-imagenes/','servicios/consultorio-dental':'/servicios/consultorio-dental/','ginecologia':'/novedades/ginecologia/','documentos-de-gestion':'/documentos/','resultados-online':'/resultados/','www-saludocupacionalpsv-com':'/resultados/','znpb_template_mngr/formulario-citas-especialidades':'/contacto/','znpb_template_mngr/footer-medical':'/contacto/','hospital-management-patient-registration-page':'/contacto/'}
    return mapped.get(p,'/novedades/')
page_data=[]
for p in pages:
    text=(archive/p['text_file']).read_text(encoding='utf-8')
    page_data.append({'slug':hashlib.sha256(p['url'].encode()).hexdigest()[:16],'source_url':p['url'],'title':p['title'],'text':text,'sha256':hashlib.sha256(text.encode()).hexdigest(),'destination':destination(p['url']),'links':[{'text':x['text'],'url':x['target'],'classification':x['classification']} for x in links if x['source']==p['url']],'assets':list(dict.fromkeys(x['sha256'] for x in resources if x.get('file') and any(ref.get('page')==p['url'] for ref in x.get('references',[]))))})

def text_for(url):return next(p['text'] for p in page_data if p['source_url']==url)
def extract(text,start,end):
    try:return text.split(start,1)[1].split(end,1)[0].strip()
    except IndexError:raise ValueError(f'No se encontró el bloque {start}')
first='https://www.policlinicosanvicente.com/';second='https://saludocupacionalpsv.com/'
home=text_for(first);backup=text_for(second)
institution=[
 {'slug':'nosotros','title':'Conoce el Policlínico San Vicente','intro':'Salud ocupacional, salud asistencial y laboratorio clínico en San Vicente de Cañete.','blocks':[
  ('presentacion','Quiénes somos',extract(home,'Somos una empresa especializada','Misión').join(['Somos una empresa especializada','']),first),
  ('mision','Nuestra misión',extract(home,'Misión\n','Visión\n'),first),
  ('vision','Nuestra visión',extract(home,'Visión\n','NUESTROS CLIENTES'),first),
  ('historia','Nuestra historia','Policlínico San Vicente fue fundado en 2007 y se encuentra ubicado en Av. Mariscal Benavides N°138, San Vicente de Cañete. Sus principales áreas de atención son salud ocupacional, salud asistencial y laboratorio clínico.',second),
  ('gestion-digital','Gestión digital',extract(backup,'Entrega de resultados de Salud Ocupacional\n','Consulta en linea\n'),second),
  ('trayectoria-publicada','Trayectoria publicada','El sitio principal presenta «Más de 23 años al servicio de la salud cañetana» y menciona «Más de 18 años comprometidos con la salud de tus colaboradores». El segundo sitio presenta «Más de 21 años al servicio de la salud cañetana». Estas menciones se conservan como referencias de sus respectivas publicaciones; no se suman ni se recalculan como una cifra nueva.',first),
 ]},
 {'slug':'equipo-medico','title':'Nuestro equipo médico','intro':'Conoce a los profesionales presentados por el policlínico y sus registros publicados.','blocks':[]},
 {'slug':'galeria','title':'Conoce nuestros espacios','intro':'Fotografías del policlínico, sus ambientes, profesionales y actividades institucionales.','blocks':[]},
 {'slug':'documentos','title':'Documentos de gestión','intro':'Consulta los documentos y referencias institucionales publicados por el policlínico.','blocks':[
  ('documentos-publicados','Referencias institucionales',extract(text_for(first+'documentos-de-gestion/'),'Documento de gestión\n','TELÉFONO CENTRAL'),first+'documentos-de-gestion/'),
 ]},
 {'slug':'contacto','title':'Estamos para atenderte','intro':'Encuentra los canales del policlínico para personas, familias y empresas.','blocks':[
  ('horarios','Horarios publicados','Atención in house: lunes a domingo, 7:00 a. m. a 7:00 p. m.\nConsultas médicas: lunes a domingo, 7:00 a. m. a 8:00 p. m.\nAnálisis clínicos a domicilio: lunes a domingo, 8:00 a. m. a 8:00 p. m.\nConfirma con el equipo el horario que corresponde al servicio que necesitas.',first),
 ]},
 {'slug':'resultados','title':'Resultados y accesos en línea','intro':'Accede a los sistemas existentes del policlínico según el tipo de atención que recibiste.','blocks':[
  ('orientacion','Encuentra tu acceso','Los portales mantienen sus propios mecanismos de identificación. Si necesitas credenciales o no sabes qué acceso corresponde a tu atención, comunícate con el equipo del policlínico. No envíes contraseñas ni resultados médicos por el formulario de contacto.',second),
  ('consulta-online','Consulta en línea',extract(backup,'Consulta en linea\n"Accede','Policlínico San Vicente\n"Policlínico').join(['«Accede','']),second),
 ]},
 {'slug':'novedades','title':'Información y publicaciones','intro':'Consulta las publicaciones del policlínico y la información de sus especialidades.','blocks':[]},
 {'slug':'ginecologia-informacion','title':'Ginecología y obstetricia','intro':'Publicación del policlínico · 27 de marzo de 2023','blocks':[
  ('articulo','¿De qué trata la ginecología?',extract(text_for(first+'ginecologia/'),'La ginecología,','TELÉFONO CENTRAL').join(['La ginecología,','']),first+'ginecologia/'),
 ]},
]
safe_links=[]
seen=set()
for row in links:
    target=row['target'];scheme=urlsplit(target).scheme
    if scheme not in ['https','http','mailto','tel']:continue
    if (row['source'],target) in seen:continue
    seen.add((row['source'],target));safe_links.append(row)
payload={'date':'2026-10-15','assets':list(media.values()),'pages':page_data,'institution':institution,'links':safe_links,'missing':missing}
data=root/'backend/website/data';data.mkdir(exist_ok=True)
(data/'full_migration.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2),encoding='utf-8')
(root/'MIGRACION-COMPLETA.json').write_text(json.dumps({'source_pages':len(pages),'unique_images':sum(a['kind']=='imagen' for a in media.values()),'unique_documents':sum(a['kind']=='documento' for a in media.values()),'unavailable':missing,'pages':[{'source':p['source_url'],'destination':p['destination'],'archive':'/archivo/'+p['slug']+'/','sha256':p['sha256']} for p in page_data],'assets':[{'source':a['sources'],'file':a['file'],'sha256':a['sha256'],'group':a['group']} for a in media.values()]},ensure_ascii=False,indent=2),encoding='utf-8')
print('Paquete preparado:',len(page_data),'páginas,',len(media),'recursos únicos. No recuperados:',len(missing))
