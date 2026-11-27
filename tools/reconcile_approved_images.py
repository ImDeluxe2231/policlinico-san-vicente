"""Asignar fotografías locales por área sin depender de imágenes remotas."""
import re
from pathlib import Path
root=Path(__file__).resolve().parents[1]
file=root/'frontend/src/approved/app/SitePages.tsx'
text=file.read_text(encoding='utf-8-sig')
groups={
 'specialtyVisuals':{'ginecologia':'rediseno/ginecologia-consulta.webp','medicina-general':'optimized/atencion.webp','cardiologia':'rediseno/consulta-general.webp','neurologia':'rediseno/consulta-especializada.webp','psiquiatria':'rediseno/consulta-familiar.webp','traumatologia':'rediseno/evaluacion.webp','medicina-interna':'rediseno/evaluacion-pulmonar.webp','psicologia':'rediseno/cuidado-paciente.webp'},
 'laboratoryVisuals':{'hematologia':'apoyo/microscopia.webp','bioquimica':'approved/laboratory-samples.webp','parasitologia':'rediseno/personal-laboratorio.webp','uroanalisis':'apoyo/muestras.webp','inmunologia':'apoyo/diagnostico.webp','microbiologia':'apoyo/microscopia.webp','hormonas':'rediseno/laboratorio-muestras.webp','marcadores-tumorales':'apoyo/muestras.webp','patologia':'rediseno/personal-laboratorio.webp','perfiles':'approved/home-carousel-laboratory.webp'},
 'examVisuals':{'ecografia-6d':'rediseno/ecografia-estudio.webp','radiografia-digital':'apoyo/radiografia.webp','electrocardiograma':'approved/gallery-1.webp','descarte-covid-19':'rediseno/personal-laboratorio.webp','salud-ocupacional-empresas':'rediseno/ocupacional-equipo.webp','audiometria':'rediseno/enfermeria.webp','espirometria':'approved/spirometry.webp','psicosensometria':'rediseno/evaluacion-clinica.webp'}
}
for name,images in groups.items():
    start=text.index('const '+name+':')
    end=text.index('\n}',start)+2
    section=text[start:end]
    for slug,image in images.items():
        assert (root/'frontend/public/images'/image).is_file(),image
        pattern=r'((?:"'+re.escape(slug)+r'"|'+re.escape(slug)+r'):\s*\{\s*image:\s*)"[^"]+"'
        section=re.sub(pattern,lambda m:m.group(1)+'"/images/'+image+'"',section)
    text=text[:start]+section+text[end:]
file.write_text(text,encoding='utf-8')
print('Fotografías reconciliadas por especialidad, área de laboratorio y examen.')
