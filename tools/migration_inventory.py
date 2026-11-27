"""Relacionar el archivo público completo con los destinos del nuevo sitio."""
import csv,json
import subprocess,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
package=root/'backend/website/data/full_migration.json'
if package.exists():
    python=root/'backend/.venv/Scripts/python.exe'
    result=subprocess.run([str(python),'manage.py','audit_migration'],cwd=root/'backend')
    sys.exit(result.returncode)
archive=root.parent/'extraccion-publica-2026-10-15'
out=root.parent/'planificacion';out.mkdir(exist_ok=True)
pages=json.loads((archive/'auditoria/paginas.json').read_text(encoding='utf-8'))
resources=json.loads((archive/'auditoria/recursos.json').read_text(encoding='utf-8'))
images=json.loads((root/'FUENTES-IMAGENES.json').read_text(encoding='utf-8'))
documents=json.loads((root/'FUENTES-DOCUMENTOS.json').read_text(encoding='utf-8'))
used={x['sha256']:x['file'] for x in images+documents}
def destination(url):
    path=url.split('.com',1)[-1].strip('/')
    routes={'':'/ y páginas institucionales','index.html':'/ y páginas institucionales','servicios':'/servicios/','servicios/especialidades':'/especialidades/','servicios/analisis-clinicos':'/servicios/laboratorio-clinico/','servicios/examenes-medicos':'/servicios/ y páginas de exámenes','servicios/consultorio-dental':'/servicios/consultorio-dental/','ginecologia':'/especialidades/ginecologia/','documentos-de-gestion':'Biblioteca documental','resultados-online':'Accesos a resultados','www-saludocupacionalpsv-com':'Accesos a los sistemas existentes','znpb_template_mngr/formulario-citas-especialidades':'Formulario de solicitud','znpb_template_mngr/footer-medical':'Contacto y pie de página'}
    return routes.get(path,'Revisión de contenido y destino equivalente')
with (out/'MATRIZ-PAGINAS.csv').open('w',encoding='utf-8-sig',newline='') as f:
    writer=csv.writer(f);writer.writerow(['URL original','Título','Destino','Estado de conciliación','Texto conservado'])
    for p in pages:writer.writerow([p['url'],p['title'],destination(p['url']),'Pendiente de cotejo íntegro; no equivale a migración completa',str(archive/p['text_file'])])
with (out/'MATRIZ-RECURSOS.csv').open('w',encoding='utf-8-sig',newline='') as f:
    writer=csv.writer(f);writer.writerow(['URL original','Tipo','SHA256','Archivo conservado','Archivo utilizado en nueva web','Estado'])
    for r in resources:
        active=used.get(r.get('sha256'))
        writer.writerow([r['url'],r['kind'],r.get('sha256',''),str(archive/r['file']) if r.get('file') else '',active or '', 'Vinculado en nueva web' if active else 'Conservado; pendiente de integración' if r.get('file') else 'Recurso no recuperado; requiere revisión'])
summary=f'''# Alcance confirmado de la migración integral

Confirmación recibida el 15 de octubre de 2026: toda la información de los dos sitios debe incorporarse al nuevo desarrollo, incluyendo secciones, subpáginas, imágenes, documentos, contactos y accesos.

La propuesta visual no sustituye esta migración. Las 20 páginas nuevas de servicios y especialidades no equivalen a las {len(pages)} URL archivadas: son inventarios distintos y deben conciliarse.

## Control de cobertura

- `MATRIZ-PAGINAS.csv`: cada URL original, su texto conservado y el destino propuesto.
- `MATRIZ-RECURSOS.csv`: cada recurso recuperado o pendiente, con procedencia y huella de archivo.
- Ninguna página se marca como íntegramente migrada por coincidir únicamente su nombre o tema.
- Los duplicados, plantillas de WordPress y rutas antiguas se conservan en el registro y se relacionan con su función equivalente; no requieren duplicar navegación o formularios para el visitante.
- Las discrepancias se registran con ambas fuentes, sin borrar una versión para hacerla coincidir con la otra.
- Los documentos mantienen las fechas de su archivo; su incorporación no cambia su periodo de vigencia.
- Los portales externos se conservan como accesos. No se copian credenciales ni registros clínicos privados.

## Estado de los recursos

El archivo contiene 136 imágenes únicas y 5 documentos únicos según la auditoría. El manifiesto de la web nueva relaciona actualmente {len(images)} imágenes y {len(documents)} documentos con su uso en la interfaz. Los restantes siguen conservados en el archivo original y deben integrarse según su función. No se declara completada esta transferencia.

## Orden de integración

1. Presentación institucional, historia y todos los contenidos de ambos inicios.
2. Catálogos, descripciones, especialidades y subpáginas, conservando los términos originales pendientes de aclaración.
3. Galerías, fotografías del equipo, imágenes de servicios y referencias empresariales.
4. Documentos y enlaces institucionales completos.
5. Contactos, redes sociales, formularios y accesos externos.
6. Cotejo final de cada fila y redirecciones de rutas antiguas al publicar.
'''
(out/'03-ALCANCE-MIGRACION-INTEGRAL.md').write_text(summary,encoding='utf-8')
print(f'Matrices generadas: {len(pages)} URL y {len(resources)} referencias de recursos.')
