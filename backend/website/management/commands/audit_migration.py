import csv,hashlib,json
from pathlib import Path
from django.conf import settings
from django.core.management.base import BaseCommand,CommandError
from website.models import ImportedAsset,ImportedPage

class Command(BaseCommand):
    help='Comprobar cobertura e integridad y exportar la matriz real de migración.'
    def handle(self,*args,**kwargs):
        root=settings.BASE_DIR.parent
        data=json.loads((Path(__file__).resolve().parents[2]/'data/full_migration.json').read_text(encoding='utf-8'))
        output=root.parent/'planificacion';output.mkdir(exist_ok=True)
        errors=[];page_rows=[];asset_rows=[]
        for p in data['pages']:
            stored=ImportedPage.objects.filter(slug=p['slug']).first()
            ok=bool(stored and stored.text==p['text'] and hashlib.sha256(stored.text.encode()).hexdigest()==p['sha256'])
            if not ok:errors.append(p['source_url'])
            page_rows.append([p['source_url'],p['title'],p['destination'],'/archivo/'+p['slug']+'/',p['sha256'],'Íntegro' if ok else 'No coincide','Texto original completo conservado; integración editorial sujeta a cotejo'])
        for a in data['assets']:
            stored=ImportedAsset.objects.filter(sha256=a['sha256']).first();file=root/'frontend/public'/a['file'].lstrip('/')
            ok=bool(stored and file.is_file() and hashlib.sha256(file.read_bytes()).hexdigest()==a['sha256'])
            if not ok:errors.append(a['file'])
            for source in a['sources']:asset_rows.append([source,a['kind'],a['sha256'],a['file'],a['group'],'/recursos/' if a['kind']=='imagen' else '/documentos/','Íntegro y accesible' if ok else 'No coincide'])
        for missing in data['missing']:asset_rows.append([missing['url'],'imagen','','','','','No recuperado en la extracción; sin sustitución inventada'])
        for filename,header,rows in [('MATRIZ-PAGINAS.csv',['URL original','Título','Destino funcional','Texto completo','SHA256 texto','Integridad','Tratamiento'],page_rows),('MATRIZ-RECURSOS.csv',['URL original','Tipo','SHA256','Archivo nuevo','Colección','Acceso público','Estado'],asset_rows)]:
            with (output/filename).open('w',encoding='utf-8-sig',newline='') as f:
                writer=csv.writer(f);writer.writerow(header);writer.writerows(rows)
        result={'source_pages':len(page_rows),'images':sum(a['kind']=='imagen' for a in data['assets']),'documents':sum(a['kind']=='documento' for a in data['assets']),'integrity_errors':errors,'unrecovered_resources':data['missing'],'unrecovered_pages':[{'url':'https://www.policlinicosanvicente.com/?page_id=2792','status_in_archive':404}],'scope':'Contenido público recuperado. No incluye bases clínicas, credenciales ni funciones privadas de los portales externos.'}
        (root/'AUDITORIA-MIGRACION.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
        if errors:raise CommandError('Se encontraron diferencias de integridad. Revisa AUDITORIA-MIGRACION.json.')
        self.stdout.write(f'Integridad correcta: {len(page_rows)} textos completos, {result["images"]} recursos gráficos y {result["documents"]} documentos. Referencias no recuperadas registradas aparte.')
