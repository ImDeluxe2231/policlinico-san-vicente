import json,re
from pathlib import Path
root=Path(__file__).resolve().parents[1]
text=(root/'frontend/src/approved/app/serviceCatalog.ts').read_text(encoding='utf-8-sig')
paths={'/servicios/especialidades':'Especialidades médicas','/servicios/laboratorio-clinico':'Laboratorio clínico','/servicios/diagnostico':'Exámenes médicos','/servicios/odontologia':'Odontología','/servicios/atencion-domicilio':'Atención a domicilio','/salud-ocupacional':'Salud ocupacional','/legal/privacidad':'Privacidad: documento en revisión','/legal/terminos-condiciones':'Condiciones: documento en revisión','/legal/cookies':'Cookies: documento en revisión'}
groups=list(re.finditer(r'category: "([^"]+)"',text))
for index,group in enumerate(groups):
    section=text[group.end():groups[index+1].start() if index+1<len(groups) else len(text)]
    for slug,title in re.findall(r'slug: "([^"]+)",\s+title: "([^"]+)"',section):
        paths['/servicios/'+group.group(1)+'/'+slug]=title
(root/'backend/website/data/approved_routes.json').write_text(json.dumps(paths,ensure_ascii=False,indent=2),encoding='utf-8')
print(len(paths),'rutas de diseño inventariadas')
