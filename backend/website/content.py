"""Contenido inicial consolidado de las páginas públicas archivadas el 15/10/2026.

Los textos no sustituyen la confirmación de oferta y disponibilidad del policlínico.
El iniciador solo completa campos vacíos; las ediciones del administrador prevalecen.
"""
SPECIALTIES = {
    'Cardiología': ('Tu atención en cardiología, en Cañete.', 'Consulta por la atención en Cardiología y coordina con nuestro equipo la disponibilidad del especialista. El directorio del policlínico reúne esta especialidad como parte de su atención médica.', ['Consulta de cardiología','Coordinación de disponibilidad del especialista','Información sobre electrocardiograma'], 'electrocardiograma'),
    'Neurología': ('Un espacio para tu consulta de neurología.', 'Encuentra la especialidad de Neurología dentro del directorio médico del policlínico. Nuestro equipo de atención puede ayudarte a coordinar una consulta y confirmar los detalles de tu visita.', ['Consulta de neurología','Disponibilidad de atención especializada','Coordinación de tu visita'], None),
    'Psiquiatría': ('Coordina tu atención en psiquiatría.', 'La especialidad de Psiquiatría forma parte del directorio del Policlínico San Vicente. Puedes solicitar información sobre disponibilidad y coordinación de citas a través de los canales de atención.', ['Consulta de psiquiatría','Coordinación de cita con el equipo de atención','Información para tu visita'], None),
    'Medicina General': ('El primer paso para cuidar de tu salud.', 'El policlínico ofrece consultas médicas generales como parte de sus servicios de salud asistencial. Coordina tu visita con nuestro equipo para conocer la disponibilidad de atención.', ['Consultas médicas generales','Atención de salud asistencial','Coordinación con los servicios del policlínico'], 'salud-asistencial'),
    'Medicina Interna': ('Consulta médica con una mirada integral.', 'Medicina Interna está incluida en las especialidades publicadas por el policlínico. Solicita información para coordinar la disponibilidad del profesional y los detalles de tu consulta.', ['Consulta de medicina interna','Disponibilidad de atención especializada','Coordinación de tu consulta'], None),
    'Ginecología': ('Atención para tu consulta ginecológica.', 'Conoce la atención de Ginecología del Policlínico San Vicente y consulta por la disponibilidad de la especialidad. El equipo publicado por la institución incluye Ginecología y Obstetricia.', ['Consulta de ginecología','Atención ginecológica y planificación familiar','Información sobre ecografías'], 'ecografias'),
    'Psicología': ('Un espacio para coordinar tu atención psicológica.', 'Psicología forma parte del directorio de especialidades del policlínico. Comunícate con nuestro equipo para conocer las opciones de atención y la disponibilidad del profesional.', ['Consulta de psicología','Coordinación de atención con el profesional','Información sobre disponibilidad'], None),
    'Traumatología': ('Conoce nuestra atención en traumatología.', 'Encuentra la especialidad de Traumatología en el Policlínico San Vicente. Solicita información para coordinar tu consulta y conocer la disponibilidad de atención.', ['Consulta de traumatología','Coordinación de atención especializada','Información sobre radiografía digital'], 'radiografias'),
}
SERVICES = {
 'laboratorio-clinico': {
  'name':'Laboratorio clínico','category':'laboratorio','heading':'Cada análisis, un paso en el cuidado de tu salud.','image':'laboratorio.jpg',
  'description':'Consulta el catálogo de análisis clínicos y coordina tu atención en el laboratorio del policlínico.',
  'body':'El laboratorio clínico reúne análisis de diferentes áreas para acompañar la atención médica. Puedes explorar el catálogo por nombre o categoría y consultar con nuestro equipo sobre el examen indicado.\n\nTambién se publica el servicio de análisis clínicos a domicilio. La cobertura, disponibilidad y coordinación de la toma de muestra deben confirmarse antes de solicitar la atención.',
  'highlights':['Hematología y bioquímica','Uroanálisis, microbiología y parasitología','Inmunología y hormonas','Patología, marcadores tumorales y perfiles','Consulta de análisis clínicos a domicilio'],
  'faq':[('¿Cómo encuentro un análisis?','Utiliza el buscador de esta página o filtra por área. Si no identificas el nombre exacto de tu examen, consulta con el equipo del laboratorio.'),('¿Debo acudir en ayunas?','La preparación depende del análisis. Confirma las indicaciones específicas con el laboratorio antes de acudir; esta página no establece una preparación general para todos los exámenes.'),('¿Se realiza toma de muestras a domicilio?','El sitio del policlínico incluye análisis clínicos a domicilio. Consulta la cobertura y disponibilidad antes de coordinar la atención.')],
 },
 'salud-ocupacional': {
  'name':'Salud ocupacional','category':'empresas','heading':'La salud de tu equipo también es parte de tu empresa.','image':'instalaciones.jpg',
  'description':'Coordinación de evaluaciones ocupacionales y atención para empresas en San Vicente de Cañete.',
  'body':'El Policlínico San Vicente ofrece servicios de salud ocupacional para empresas. La atención se coordina según las necesidades de la organización y los servicios requeridos.\n\nEl sitio institucional describe evaluaciones médicas periódicas, evaluación auditiva y visual, aptitud física y mental, función pulmonar y salud cardiovascular. Comunícate con el equipo empresarial para precisar el alcance de la atención y solicitar una propuesta.',
  'highlights':['Exámenes médicos periódicos','Evaluación de capacidad auditiva y visual','Evaluación de aptitud física y mental para el trabajo','Pruebas de función pulmonar (espirometría)','Evaluación de salud cardiovascular','Consulta sobre pruebas de detección de drogas y alcohol'],
  'faq':[('¿Cómo solicito información para mi empresa?','Completa el formulario empresarial con tu nombre, teléfono y razón social. Nuestro equipo revisará la consulta para coordinar los servicios requeridos.'),('¿Puedo coordinar la atención de varios trabajadores?','Comunícate con el área empresarial e indica el número de personas y los servicios de interés para consultar disponibilidad y organización de la atención.'),('¿Dónde se consultan los resultados?','El policlínico mantiene sistemas externos de consulta. El equipo de atención te indicará el acceso correspondiente y las credenciales que debas utilizar.')],
 },
 'diagnostico-por-imagenes': {
  'name':'Diagnóstico por imágenes','category':'diagnostico','heading':'Conoce nuestros servicios de diagnóstico por imágenes.','image':'ecografia.jpg',
  'description':'Información sobre ecografías y radiografía digital en el Policlínico San Vicente.',
  'body':'Los sitios del policlínico presentan servicios de ecografía y radiografía digital. Consulta con nuestro equipo el estudio solicitado y coordina la disponibilidad.\n\nLa preparación, los requisitos y la entrega de resultados se confirman para cada atención. Esta página reúne la información del servicio sin reemplazar las indicaciones del profesional de salud.',
  'highlights':['Ecografías','Ecografías obstétricas, abdominales, renales, prostáticas y de partes blandas','Consulta sobre modalidades de ecografía 5D y 6D','Radiografía digital'],
 },
 'ecografias': {
  'name':'Ecografías','category':'diagnostico','heading':'Coordina tu estudio de ecografía.','image':'ecografia.jpg',
  'description':'Consulta por las ecografías y las modalidades publicadas por el policlínico.',
  'body':'El policlínico publica estudios de ecografía obstétrica, abdominal, renal, prostática y de partes blandas, además de modalidades de ecografía 5D y 6D.\n\nConsulta por el estudio específico que necesitas. Nuestro equipo te orientará sobre disponibilidad, preparación y coordinación de la atención.',
  'highlights':['Ecografía obstétrica','Ecografía abdominal','Ecografía renal y prostática','Ecografía de partes blandas','Consulta sobre modalidades 5D y 6D'],
 },
 'radiografias': {
  'name':'Radiografías','category':'diagnostico','heading':'Información para coordinar tu radiografía.','image':'instalaciones.jpg',
  'description':'Solicita información sobre radiografía digital y disponibilidad de atención.',
  'body':'La radiografía digital forma parte de los exámenes publicados por el Policlínico San Vicente. Comunícate con nuestro equipo para confirmar el estudio solicitado y su disponibilidad.\n\nLos requisitos, indicaciones y detalles de la entrega de resultados se coordinan antes de la atención.',
  'highlights':['Consulta sobre radiografía digital','Coordinación del estudio solicitado','Información sobre requisitos y entrega de resultados'],
 },
 'consultorio-dental': {
  'name':'Consultorio dental','category':'odontologia','heading':'Conoce las opciones para cuidar de tu sonrisa.','image':'instalaciones.jpg',
  'description':'Información sobre los servicios odontológicos publicados por el Policlínico San Vicente.',
  'body':'El consultorio dental del policlínico presenta servicios de atención odontológica, desde profilaxis hasta tratamientos de ortodoncia y endodoncia.\n\nConsulta con el equipo para confirmar la disponibilidad de cada servicio. El profesional determina el tratamiento y sus condiciones después de la evaluación correspondiente.',
  'highlights':['Extracciones dentales','Obturaciones con luz halógena','Puentes fijos de porcelana o cuocron','Prótesis removibles, parciales o completas','Ortodoncia (brackets)','Endodoncia','Blanqueamiento dental','Profilaxis dental'],
 },
 'atencion-a-domicilio': {
  'name':'Atención a domicilio','category':'domicilio','heading':'Consulta por análisis clínicos a domicilio.','image':'laboratorio.jpg',
  'description':'Coordina información sobre cobertura y disponibilidad de análisis clínicos a domicilio.',
  'body':'El servicio a domicilio publicado por el policlínico corresponde a análisis clínicos. Consulta si el examen que necesitas puede coordinarse bajo esta modalidad.\n\nLa cobertura, la fecha y las indicaciones se confirman con el equipo antes de realizar la atención. Al enviar el formulario, evita incluir resultados médicos u otra información clínica sensible.',
  'highlights':['Consulta de disponibilidad por zona','Coordinación de análisis clínicos a domicilio','Confirmación de fecha e indicaciones con el equipo'],
  'faq':[('¿La atención a domicilio incluye cualquier servicio médico?','La información recuperada corresponde a análisis clínicos a domicilio. Consulta directamente si necesitas una modalidad diferente.'),('¿Mi solicitud reserva la visita?','No. Primero se registra tu consulta y el equipo debe confirmar cobertura, disponibilidad y condiciones de atención.')],
 },
 'salud-asistencial': {
  'name':'Salud asistencial','category':'asistencial','heading':'Atención médica para ti y tu familia.','image':'atencion.jpg',
  'description':'Consulta médica general y atención por especialidades en el Policlínico San Vicente.',
  'body':'La salud asistencial reúne los servicios médicos dirigidos a las personas y sus familias. El policlínico publica consultas médicas generales, atención ginecológica y seguimiento de enfermedades como parte de esta área.\n\nExplora el directorio de especialidades y consulta disponibilidad antes de coordinar tu atención. Las decisiones sobre estudios y tratamientos corresponden al profesional de salud.',
  'highlights':['Consultas médicas generales','Directorio de especialidades médicas','Atención ginecológica y planificación familiar','Consulta sobre control y seguimiento de enfermedades'],
 },
}
for slug,name,heading in [
 ('electrocardiograma','Electrocardiograma','Consulta por tu electrocardiograma.'),
 ('espirometria','Espirometría','Coordina tu evaluación de función pulmonar.'),
 ('audiometria','Audiometría','Conoce el servicio de audiometría.'),
 ('psicosensometria','Psicosensometría','Consulta por la evaluación psicosensométrica.'),
]:
    SERVICES[slug]={'name':name,'category':'examen','heading':heading,'image':'instalaciones.jpg','description':f'Información y coordinación de {name.lower()} en el policlínico.','body':f'{name} está incluido en los exámenes publicados por el Policlínico San Vicente. Consulta con nuestro equipo la disponibilidad del servicio y los requisitos para coordinar tu atención.\n\nSi tu consulta corresponde a una evaluación ocupacional, indica el nombre de tu empresa al contactar al equipo. Las indicaciones específicas se confirman antes de la atención.','highlights':[f'Consulta sobre {name.lower()}','Confirmación de disponibilidad e indicaciones','Coordinación de atención individual o empresarial']}

DEFAULT_FAQ=[('¿Cómo solicito una cita?','Completa tus datos y el servicio de interés. El envío registra una solicitud; nuestro equipo debe confirmar la disponibilidad y coordinar contigo la atención.'),('¿Dónde se realiza la atención?','El policlínico se encuentra en Av. Mariscal Benavides N°138, San Vicente de Cañete. Confirma los detalles de tu visita antes de acudir.'),('¿Puedo conocer el costo antes de atenderme?','Sí. Consulta por teléfono o mediante el formulario las condiciones y el precio del servicio. El formulario no realiza cobros ni confirma reservas automáticamente.')]

LAB_CATALOG={
 'Hematología':['Ácido fólico','Constante corpuscular','Ferritina','Gota gruesa','Tiempo de protrombina','Tiempo parcial de tromboplastina','Tiempo de coagulación / sangría','Fibrinógeno','Grupo sanguíneo y factor RH','Hemoglobina','Hemograma completo','Hematocrito','Hierro sérico','Recuento de plaquetas','Reticulocitos','Saturación de transferrina','Vitamina B12','VSG','Coombs directa','Coombs indirecta'],
 'Inmunología':['Hepatitis B','Hepatitis C','Hepatitis A','FTA','Arcos V (hidatidosis)','ANA','HIV 1-2 (ELISA)','VDRL / RPR','Aglutinaciones','Rosa de reumatoideo','Antiestreptolisina'],
 'Uroanálisis':['Examen de orina completa','Sedimento urinario','Depuración de creatinina','Proteinuria de 24 horas'],
 'Bioquímica':['Ácido úrico','Amilasa','Bilirrubina total y fraccionada','Calcio iónico','Calcio sérico','Colesterol total','HDL colesterol','LDL colesterol','Triglicéridos','VLDL colesterol','Creatinina','Urea','CPK MB','Glucosa','Glucosa postprandial','Tolerancia a la glucosa','TGO','TGP','Fosfatasa alcalina','Hemoglobina glicosilada','LDH','Troponina I'],
 'Microbiología':['Coloración Gram','Coloración Ziehl-Neelsen (BK)','Esputo seriado','Urocultivo - antibiograma','Coprocultivo - antibiograma','Cultivo de hongos','Cultivo de secreciones','Hemocultivo - antibiograma'],
 'Patología':['Biopsia','PAP (Papanicolaou)'],
 'Parasitología':['Parásitos seriados, 3 muestras','Reacción inflamatoria','Thevenon (sangre oculta)','Test de Graham'],
 'Diagnóstico de embarazo':['HCG cualitativa (beta)','HCG cuantitativa'],
 'Hormonas':['T3','T4','T4 libre','TSH','FSH','LH','Prolactina','Estradiol','Insulina basal','Péptido C','Cortisol AM','Insulina postprandial'],
 'Marcadores tumorales':['PSA (antígeno prostático específico)','PSA libre','CA-125','ANCA','CEA','CA-15-3','CA-19-9','Alfafetoproteína','CA-72-4','CA-549'],
 'Perfiles':['Coagulación','Hepático','Lipídico','Tiroides','Prenatal','TORCH'],
}
