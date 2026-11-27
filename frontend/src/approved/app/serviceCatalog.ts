export type ServiceCategory = "especialidades" | "analisis-clinicos" | "examenes-medicos" | "consultorio-dental"

export type CatalogItem = {
  slug: string
  title: string
  description: string
  details: string[]
}

export type ServiceMenuGroup = {
  category: ServiceCategory
  title: string
  landingPath: string
  items: CatalogItem[]
}

export const serviceMenuGroups: ServiceMenuGroup[] = [
  {
    category: "especialidades",
    title: "Especialidades",
    landingPath: "/servicios/especialidades",
    items: [
      {
        slug: "ginecologia",
        title: "Ginecología",
        description:
          "Atención integral para la salud femenina, prevención, planificación familiar y seguimiento ginecológico.",
        details: [
          "Consulta ginecológica",
          "Control preventivo",
          "Planificación familiar",
          "Orientación y seguimiento",
        ],
      },
      {
        slug: "medicina-general",
        title: "Medicina General",
        description:
          "Primera evaluación médica para prevenir, diagnosticar y tratar afecciones frecuentes en pacientes de todas las edades.",
        details: [
          "Chequeo preventivo",
          "Enfermedades agudas",
          "Control de enfermedades crónicas",
          "Derivación especializada",
        ],
      },
      {
        slug: "cardiologia",
        title: "Cardiología",
        description:
          "Evaluación especializada del corazón y los factores de riesgo cardiovascular con apoyo diagnóstico.",
        details: [
          "Consulta cardiológica",
          "Electrocardiograma",
          "Control de hipertensión",
          "Evaluación cardiovascular",
        ],
      },
      {
        slug: "neurologia",
        title: "Neurología",
        description:
          "Evaluación de síntomas y alteraciones relacionadas con el cerebro, los nervios y el sistema nervioso.",
        details: [
          "Evaluación neurológica",
          "Cefaleas y mareos",
          "Alteraciones sensitivas",
          "Seguimiento clínico",
        ],
      },
      {
        slug: "psiquiatria",
        title: "Psiquiatría",
        description:
          "Atención médica confidencial para la evaluación, tratamiento y seguimiento de la salud mental.",
        details: [
          "Evaluación clínica",
          "Diagnóstico especializado",
          "Plan terapéutico",
          "Seguimiento médico",
        ],
      },
      {
        slug: "traumatologia",
        title: "Traumatología",
        description:
          "Diagnóstico y tratamiento de lesiones, dolor y afecciones del sistema musculoesquelético.",
        details: [
          "Lesiones articulares",
          "Dolor musculoesquelético",
          "Evaluación funcional",
          "Control postraumático",
        ],
      },
      {
        slug: "medicina-interna",
        title: "Medicina Interna",
        description:
          "Abordaje integral de enfermedades del adulto y coordinación de cuadros que requieren evaluación clínica compleja.",
        details: [
          "Evaluación integral",
          "Riesgo metabólico",
          "Patologías crónicas",
          "Coordinación de tratamiento",
        ],
      },
      {
        slug: "psicologia",
        title: "Psicología",
        description:
          "Acompañamiento profesional para fortalecer el bienestar emocional y desarrollar herramientas personales.",
        details: [
          "Evaluación psicológica",
          "Orientación individual",
          "Bienestar emocional",
          "Psicología ocupacional",
        ],
      },
    ],
  },
  {
    category: "analisis-clinicos",
    title: "Análisis Clínicos",
    landingPath: "/servicios/laboratorio-clinico",
    items: [
      {
        slug: "hematologia",
        title: "Hematología",
        description:
          "Pruebas para evaluar células sanguíneas, anemia, coagulación y otros indicadores hematológicos.",
        details: [
          "Hemograma completo",
          "Hemoglobina y hematocrito",
          "Plaquetas y reticulocitos",
          "Hierro y ferritina",
        ],
      },
      {
        slug: "bioquimica",
        title: "Bioquímica",
        description:
          "Análisis para conocer el funcionamiento metabólico, renal, hepático y cardiovascular.",
        details: [
          "Glucosa",
          "Perfil lipídico",
          "Función renal",
          "Función hepática",
        ],
      },
      {
        slug: "parasitologia",
        title: "Parasitología",
        description:
          "Estudios de muestras para la detección de parásitos y apoyo al diagnóstico de infecciones intestinales.",
        details: [
          "Parásitos seriados",
          "Reacción inflamatoria",
          "Sangre oculta",
          "Test de Graham",
        ],
      },
      {
        slug: "uroanalisis",
        title: "Uroanálisis",
        description:
          "Evaluación de orina para detectar infecciones, alteraciones renales y otros indicadores clínicos.",
        details: [
          "Orina completa",
          "Sedimento urinario",
          "Proteinuria",
          "Depuración de creatinina",
        ],
      },
      {
        slug: "inmunologia",
        title: "Inmunología",
        description:
          "Pruebas inmunológicas y serológicas como apoyo para detectar infecciones y respuestas del organismo.",
        details: [
          "Hepatitis A, B y C",
          "HIV 1-2",
          "VDRL / RPR",
          "Factor reumatoideo",
        ],
      },
      {
        slug: "microbiologia",
        title: "Microbiología",
        description:
          "Cultivos y pruebas para identificar microorganismos y orientar decisiones terapéuticas.",
        details: [
          "Urocultivo",
          "Coprocultivo",
          "Cultivo de secreciones",
          "Antibiograma",
        ],
      },
      {
        slug: "diagnostico-de-embarazo",
        title: "Diagnóstico de embarazo",
        description: "Consulta las pruebas de HCG publicadas y coordina el análisis indicado por tu profesional.",
        details: ["HCG cualitativa", "HCG cuantitativa", "Preparación y disponibilidad por confirmar"],
      },
      {
        slug: "hormonas",
        title: "Hormonas",
        description:
          "Evaluaciones hormonales para estudios tiroideos, reproductivos y metabólicos.",
        details: [
          "T3, T4 y TSH",
          "FSH y LH",
          "Prolactina y estradiol",
          "Insulina y cortisol",
        ],
      },
      {
        slug: "marcadores-tumorales",
        title: "Marcadores Tumorales",
        description:
          "Pruebas complementarias solicitadas por el médico para apoyar el seguimiento y la evaluación clínica.",
        details: ["PSA total y libre", "CA-125", "CA-15-3", "CA-19-9 y CEA"],
      },
      {
        slug: "patologia",
        title: "Patología",
        description:
          "Estudios de células y tejidos que apoyan el diagnóstico médico especializado.",
        details: [
          "Biopsias",
          "Papanicolaou",
          "Evaluación de muestras",
          "Informe de resultados",
        ],
      },
      {
        slug: "perfiles",
        title: "Perfiles",
        description:
          "Conjuntos de pruebas organizadas para una evaluación clínica más completa y eficiente.",
        details: [
          "Perfil hepático",
          "Perfil lipídico",
          "Perfil tiroideo",
          "Perfil prenatal y TORCH",
        ],
      },
    ],
  },
  {
    category: "examenes-medicos",
    title: "Exámenes Médicos",
    landingPath: "/servicios/diagnostico",
    items: [
      {
        slug: "ecografia-6d",
        title: "Ecografía 6D",
        description:
          "Estudios ecográficos con imágenes de apoyo para evaluaciones obstétricas y diagnósticas.",
        details: [
          "Ecografía obstétrica",
          "Ecografía abdominal",
          "Renal y prostática",
          "Partes blandas",
        ],
      },
      {
        slug: "radiografia-digital",
        title: "Radiografía Digital",
        description:
          "Imágenes digitales para apoyar diagnósticos médicos con servicio disponible también a domicilio.",
        details: [
          "Radiografía digital",
          "Toma a domicilio",
          "Apoyo traumatológico",
          "Resultados digitales",
        ],
      },
      {
        slug: "electrocardiograma",
        title: "Electrocardiograma",
        description:
          "Registro de la actividad eléctrica del corazón como apoyo para la evaluación cardiovascular.",
        details: [
          "Registro cardíaco",
          "Evaluación preventiva",
          "Apoyo cardiológico",
          "Resultado oportuno",
        ],
      },
      {
        slug: "descarte-covid-19",
        title: "Descarte Covid-19",
        description:
          "Servicio de evaluación y descarte de acuerdo con la disponibilidad y protocolos vigentes.",
        details: [
          "Orientación previa",
          "Toma de muestra",
          "Procesamiento",
          "Entrega de resultado",
        ],
      },
      {
        slug: "salud-ocupacional-empresas",
        title: "Salud Ocupacional para Empresas",
        description:
          "Evaluaciones y programas para prevenir riesgos y proteger la salud de los colaboradores.",
        details: [
          "Exámenes ocupacionales",
          "Pruebas funcionales",
          "Laboratorio",
          "Certificados digitales",
        ],
      },
      {
        slug: "audiometria",
        title: "Audiometría",
        description:
          "Evaluación de la capacidad auditiva para pacientes y protocolos de salud ocupacional.",
        details: [
          "Umbral auditivo",
          "Evaluación ocupacional",
          "Detección preventiva",
          "Registro de resultados",
        ],
      },
      {
        slug: "espirometria",
        title: "Espirometría",
        description:
          "Prueba funcional para medir la capacidad pulmonar y apoyar la evaluación respiratoria.",
        details: [
          "Función pulmonar",
          "Capacidad respiratoria",
          "Evaluación ocupacional",
          "Seguimiento clínico",
        ],
      },
      {
        slug: "psicosensometria",
        title: "Psicosensometría",
        description:
          "Evaluación de coordinación, atención y respuesta psicomotora para determinados perfiles laborales.",
        details: [
          "Coordinación",
          "Tiempo de reacción",
          "Atención y concentración",
          "Aptitud ocupacional",
        ],
      },
    ],
  },
  {
    category: "consultorio-dental",
    title: "Consultorio Dental",
    landingPath: "/servicios/odontologia",
    items: [
      {
        slug: "extracciones-dentales",
        title: "Extracciones dentales",
        description:
          "Evaluación y extracción de piezas dentales cuando el diagnóstico clínico lo requiere.",
        details: [
          "Evaluación previa",
          "Extracción dental",
          "Indicaciones de cuidado",
          "Control posterior",
        ],
      },
      {
        slug: "obturaciones-luz-halogena",
        title: "Obturación con luz halógena",
        description:
          "Restauraciones dentales para recuperar piezas afectadas por caries o deterioro.",
        details: [
          "Diagnóstico de caries",
          "Preparación dental",
          "Obturación",
          "Control de oclusión",
        ],
      },
      {
        slug: "puentes-fijos",
        title: "Puentes fijos de porcelana o cuocron",
        description:
          "Alternativas fijas para reemplazar piezas y recuperar función masticatoria y estética.",
        details: [
          "Evaluación protésica",
          "Planificación",
          "Puente fijo",
          "Controles de adaptación",
        ],
      },
      {
        slug: "protesis-removible",
        title: "Prótesis removible",
        description:
          "Soluciones removibles diseñadas para recuperar piezas perdidas y mejorar la comodidad.",
        details: [
          "Evaluación",
          "Toma de medidas",
          "Prueba y adaptación",
          "Control protésico",
        ],
      },
      {
        slug: "protesis-parciales-completas",
        title: "Prótesis removible, parcial o completa",
        description:
          "Prótesis adaptadas a las necesidades de cada paciente para recuperar función y confianza.",
        details: [
          "Prótesis parcial",
          "Prótesis completa",
          "Ajuste personalizado",
          "Seguimiento",
        ],
      },
    ],
  },
]

export const quickServiceLinks = [
  {
    title: "Citas médicas",
    text: "Reserva tu atención",
    href: "/contacto#cita",
  },
  {
    title: "Servicio in house",
    text: "Atención a domicilio",
    href: "/servicios/atencion-domicilio",
  },
  {
    title: "Resultados online",
    text: "Consulta tus resultados",
    href: "https://demo.saludocupacionalpsv.com/resultados.php",
  },
  {
    title: "Salud ocupacional",
    text: "Soluciones para empresas",
    href: "/salud-ocupacional",
  },
]

export function findCatalogItem(category?: string, slug?: string) {
  const group = serviceMenuGroups.find((item) => item.category === category)
  const item = group?.items.find((service) => service.slug === slug)
  return group && item ? { group, item } : undefined
}
