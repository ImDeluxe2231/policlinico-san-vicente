"""Copiar recursos públicos recuperados; los originales quedan intactos."""
import json,shutil
from pathlib import Path
root=Path(__file__).resolve().parents[1]
archive=root.parent/'extraccion-publica-2026-10-15'
dest=root/'frontend/public/images';dest.mkdir(parents=True,exist_ok=True)
resources=json.loads((archive/'auditoria/recursos.json').read_text(encoding='utf-8'))
mapping={
 'logo-oficial.png':'assets/img/favicon.png',
 'atencion.jpg':'assets/img/DSC_0221.jpg',
 'laboratorio.jpg':'assets/img/DSC_0183.jpg',
 'ecografia.jpg':'assets/img/_BAU0255.jpg',
 'instalaciones.jpg':'assets/img/portfolio/portfolio-2.jpg',
 'equipo-rolando.jpg':'assets/img/team/team-1.jpg',
 'equipo-josue.jpeg':'assets/img/team/team-2.jpeg',
 'equipo-mary.png':'assets/img/team/team-4.png',
 'equipo-diego.jpg':'assets/img/team/team-3.jpg',
}
manifest=[]
for name,tail in mapping.items():
    entry=next(x for x in resources if x['url'].endswith(tail) and x.get('file'))
    shutil.copyfile(archive/entry['file'],dest/name)
    manifest.append({'file':name,'source':entry['url'],'sha256':entry['sha256']})
(root/'FUENTES-IMAGENES.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
docs=root/'frontend/public/documents';docs.mkdir(exist_ok=True)
for entry in resources:
    if entry['kind']=='documento' and entry.get('file'):
        path=archive/entry['file'];shutil.copyfile(path,docs/path.name)
print('Recursos originales copiados y fuentes registradas.')
