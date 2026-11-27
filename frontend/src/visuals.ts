// Fotografías conservadas de las publicaciones del policlínico.
const pictures:Record<string,string>={
 cardiologia:'consulta-general',neurologia:'consulta-especializada',psiquiatria:'consulta-familiar',
 'medicina-general':'/images/optimized/atencion.webp','medicina-interna':'evaluacion-pulmonar',ginecologia:'ginecologia-consulta',psicologia:'cuidado-paciente',traumatologia:'evaluacion',
 'laboratorio-clinico':'laboratorio-muestras',ecografias:'ecografia-estudio',radiografias:'/images/apoyo/radiografia.webp',
 'consultorio-dental':'odontologia-atencion','atencion-a-domicilio':'domicilio-atencion','salud-ocupacional':'ocupacional-equipo',
 'citas-medicas':'acceso-digital','resultados-online':'resultados-digitales',
 'diagnostico-por-imagenes':'ecografia-consulta','salud-asistencial':'equipo-clinico',
 electrocardiograma:'/images/apoyo/consulta.webp',espirometria:'/images/apoyo/bienestar.webp',
 audiometria:'enfermeria',psicosensometria:'portal-profesional','descarte-covid-19':'personal-laboratorio',
};
export const visual=(slug:string,fallback='consulta-especializada',override?:string)=>{
 if(override && !override.includes('..') && /^[a-zA-Z0-9_/-]+\.(webp|png|jpe?g)$/i.test(override))return '/images/'+override;
 const picture=pictures[slug]||fallback;
 return picture.startsWith('/')?picture:`/images/rediseno/${picture}.webp`;
};
export const categoryTone=(category:string)=>({especialidad:'blue',laboratorio:'teal',diagnostico:'blue',empresas:'amber',odontologia:'teal',domicilio:'teal'}[category]||'blue');
