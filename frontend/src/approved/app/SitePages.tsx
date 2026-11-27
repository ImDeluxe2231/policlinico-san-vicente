import {ServiceDropdownItems, CompanyDropdownItems} from "./NavDropdownItems"
import AboutCounters from "./AboutCounters"
import { legalContent, legalIdentity } from "./legalContent"
import './legal-pages.css'
import { whatsappUrl, ATTENTION_HOURS } from "../contactConfig"
import ServicePreview from "../ServicePreview"
import ConnectedForm from "../ConnectedForm"
import { FormEvent, ReactNode, useEffect, useState } from "react"
import { Link, NavLink, useParams } from "../router"
import {
  findCatalogItem,
  serviceMenuGroups,
  type CatalogItem,
} from "./serviceCatalog"
import SiteFooter from "./SiteFooter"
import { useTheme } from "./useTheme"
import { useDetailContent } from "../useContent"
import ConnectedLabCatalog from "../ConnectedLabCatalog"
import useNavigationDismiss from '../useNavigationDismiss'

type ServiceData = {
  slug: string
  eyebrow: string
  title: string
  intro: string
  image: string
  accent: string
  groups: { title: string; description: string; items: string[] }[]
  highlights: { value: string; label: string }[]
}

const specialties = [
  {
    title: "Medicina general",
    description:
      "Evaluación integral, prevención, diagnóstico y seguimiento de enfermedades agudas y crónicas.",
    items: [
      "Chequeo preventivo",
      "Control de enfermedades crónicas",
      "Orientación y derivación",
    ],
  },
  {
    title: "Ginecología y obstetricia",
    description:
      "Atención de la salud femenina, planificación familiar y acompañamiento durante el embarazo.",
    items: [
      "Control ginecológico",
      "Control prenatal",
      "Ecografía obstétrica 6D",
    ],
  },
  {
    title: "Cardiología",
    description:
      "Prevención y evaluación de factores de riesgo cardiovascular con apoyo diagnóstico.",
    items: [
      "Consulta cardiológica",
      "Electrocardiograma",
      "Control de hipertensión",
    ],
  },
  {
    title: "Neurología",
    description:
      "Evaluación especializada de síntomas y trastornos relacionados con el sistema nervioso.",
    items: [
      "Evaluación neurológica",
      "Cefaleas y mareos",
      "Seguimiento especializado",
    ],
  },
  {
    title: "Psiquiatría",
    description:
      "Atención médica confidencial para el bienestar emocional y la salud mental.",
    items: ["Evaluación clínica", "Plan terapéutico", "Seguimiento médico"],
  },
  {
    title: "Psicología",
    description:
      "Acompañamiento profesional para fortalecer la salud emocional y las herramientas personales.",
    items: [
      "Evaluación psicológica",
      "Orientación individual",
      "Psicología ocupacional",
    ],
  },
  {
    title: "Traumatología",
    description:
      "Diagnóstico y tratamiento de lesiones y afecciones del sistema musculoesquelético.",
    items: [
      "Lesiones y dolor articular",
      "Evaluación funcional",
      "Control postraumático",
    ],
  },
  {
    title: "Medicina interna",
    description:
      "Abordaje integral del adulto y coordinación del tratamiento de cuadros complejos.",
    items: [
      "Evaluación integral",
      "Riesgo metabólico",
      "Seguimiento de patologías",
    ],
  },
]

const serviceData: Record<string, ServiceData> = {
  especialidades: {
    slug: "especialidades",
    eyebrow: "Atención médica",
    title: "Especialidades para cuidar cada dimensión de tu salud.",
    intro:
      "Un equipo multidisciplinario que evalúa, orienta y acompaña a cada paciente con una mirada integral y humana.",
    image: "/images/approved/clinic-hero.webp",
    accent: "Consulta por especialidad",
    groups: specialties,
    highlights: [
      { value: "8", label: "Especialidades" },
      { value: "6 días", label: "Lunes a sábado" },
      { value: "Cañete", label: "Salud cerca de ti" },
    ],
  },
  "laboratorio-clinico": {
    slug: "laboratorio-clinico",
    eyebrow: "Análisis clínicos",
    title: "Resultados confiables para decisiones médicas oportunas.",
    intro:
      "Procesamos una amplia variedad de pruebas clínicas y ofrecemos toma de muestras a domicilio para pacientes y empresas.",
    image: "/images/approved/lab.webp",
    accent: "Servicio a domicilio",
    groups: [
      {
        title: "Hematología y coagulación",
        description:
          "Evaluación de células sanguíneas, anemia y procesos de coagulación.",
        items: [
          "Hemograma completo",
          "Hemoglobina y hematocrito",
          "Plaquetas y reticulocitos",
          "Hierro sérico y ferritina",
          "Tiempo de protrombina",
          "Fibrinógeno y VSG",
        ],
      },
      {
        title: "Bioquímica",
        description:
          "Pruebas para el control metabólico, renal, hepático y cardiovascular.",
        items: [
          "Glucosa y hemoglobina glicosilada",
          "Perfil lipídico",
          "Urea y creatinina",
          "TGO, TGP y fosfatasa alcalina",
          "Ácido úrico y amilasa",
          "Troponina y CPK-MB",
        ],
      },
      {
        title: "Inmunología y serología",
        description:
          "Apoyo diagnóstico para infecciones y respuestas inmunológicas.",
        items: [
          "Hepatitis A, B y C",
          "HIV 1-2",
          "VDRL / RPR",
          "Factor reumatoideo",
          "Antiestreptolisina",
          "Aglutinaciones",
        ],
      },
      {
        title: "Microbiología",
        description:
          "Cultivos y pruebas especializadas para identificar agentes infecciosos.",
        items: [
          "Urocultivo y antibiograma",
          "Coprocultivo y antibiograma",
          "Cultivo de hongos",
          "Cultivo de secreciones",
          "Hemocultivo",
          "Esputo seriado",
        ],
      },
      {
        title: "Hormonas",
        description:
          "Evaluación hormonal, tiroidea, reproductiva y metabólica.",
        items: [
          "T3, T4, T4 libre y TSH",
          "FSH y LH",
          "Prolactina y estradiol",
          "Insulina basal",
          "Cortisol AM",
          "HCG cualitativa y cuantitativa",
        ],
      },
      {
        title: "Marcadores y perfiles",
        description:
          "Perfiles clínicos y marcadores que complementan la evaluación médica.",
        items: [
          "PSA total y libre",
          "CA-125 y CA-15-3",
          "CA-19-9 y CEA",
          "Perfil hepático",
          "Perfil tiroideo",
          "Perfil prenatal y TORCH",
        ],
      },
    ],
    highlights: [
      { value: "103", label: "Análisis del catálogo" },
      { value: "In house", label: "Toma a domicilio" },
      { value: "Online", label: "Entrega de resultados" },
    ],
  },
  diagnostico: {
    slug: "diagnostico",
    eyebrow: "Diagnóstico y exámenes",
    title: "Tecnología moderna para diagnósticos más precisos.",
    intro:
      "Estudios de imágenes y pruebas funcionales realizados por personal capacitado y con equipamiento moderno.",
    image: "/images/approved/facilities.webp",
    accent: "Equipamiento moderno",
    groups: [
      {
        title: "Ecografía color 6D",
        description:
          "Imágenes de apoyo diagnóstico con atención personalizada.",
        items: [
          "Ecografía obstétrica",
          "Ecografía abdominal",
          "Ecografía renal y prostática",
          "Ecografía pélvica",
          "Partes blandas",
          "Ecografía vascular",
        ],
      },
      {
        title: "Radiografía digital",
        description:
          "Estudios digitales seguros, ágiles y disponibles también a domicilio.",
        items: [
          "Radiografía digital",
          "Toma a domicilio",
          "Apoyo para evaluación traumatológica",
          "Resultados digitales",
        ],
      },
      {
        title: "Evaluación cardiopulmonar",
        description:
          "Pruebas funcionales para pacientes y evaluaciones ocupacionales.",
        items: [
          "Electrocardiograma",
          "Espirometría",
          "Evaluación cardiovascular",
          "Prueba de función pulmonar",
        ],
      },
      {
        title: "Evaluaciones complementarias",
        description:
          "Pruebas de capacidad sensorial y respuesta para perfiles laborales.",
        items: [
          "Audiometría",
          "Evaluación visual",
          "Psicosensometría",
          "Evaluación física y mental",
        ],
      },
    ],
    highlights: [
      { value: "6D", label: "Ecografía color" },
      { value: "Digital", label: "Radiografía" },
      { value: "Domicilio", label: "Servicio disponible" },
    ],
  },
  odontologia: {
    slug: "odontologia",
    eyebrow: "Consultorio dental",
    title: "Una sonrisa saludable en cada etapa de la vida.",
    intro:
      "Prevención, restauración y tratamientos dentales para recuperar la salud, función y confianza de tu sonrisa.",
    image: "/images/approved/dental-ortodoncia.webp",
    accent: "Salud bucal integral",
    groups: [
      {
        title: "Extracciones dentales",
        description:
          "Evaluación y extracción de piezas cuando el tratamiento lo requiere.",
        items: ["Evaluación previa", "Extracción dental", "Control posterior"],
      },
      {
        title: "Restauraciones",
        description:
          "Obturaciones con luz halógena para recuperar piezas afectadas.",
        items: [
          "Diagnóstico de caries",
          "Obturación dental",
          "Control de oclusión",
        ],
      },
      {
        title: "Prótesis y puentes",
        description:
          "Soluciones para recuperar estética, función masticatoria y comodidad.",
        items: [
          "Puentes fijos de porcelana",
          "Prótesis removibles",
          "Prótesis parciales o completas",
        ],
      },
      {
        title: "Ortodoncia y endodoncia",
        description:
          "Tratamientos especializados para alineación y conservación dental.",
        items: ["Brackets", "Tratamiento de conductos", "Seguimiento clínico"],
      },
      {
        title: "Estética y prevención",
        description:
          "Cuidados para mantener dientes limpios, saludables y luminosos.",
        items: [
          "Blanqueamiento dental",
          "Profilaxis dental",
          "Orientación preventiva",
        ],
      },
    ],
    highlights: [
      { value: "8", label: "Tratamientos" },
      { value: "Integral", label: "Cuidado familiar" },
      { value: "Preventivo", label: "Enfoque clínico" },
    ],
  },
  "salud-ocupacional": {
    slug: "salud-ocupacional",
    eyebrow: "Soluciones para empresas",
    title: "Salud ocupacional que protege a las personas y al negocio.",
    intro:
      "Evaluaciones completas y personalizadas para identificar riesgos, asegurar la aptitud laboral y facilitar una gestión preventiva basada en resultados.",
    image: "/images/approved/occupational.webp",
    accent: "Acreditación DIGESA · DIRESA",
    groups: [
      {
        title: "Exámenes médicos ocupacionales",
        description: "Evaluaciones según momento laboral y perfil de riesgo.",
        items: [
          "Ingreso o preocupacional",
          "Evaluación periódica",
          "Retiro",
          "Aptitud física y mental",
        ],
      },
      {
        title: "Pruebas funcionales",
        description: "Evaluación de capacidades relevantes para cada puesto.",
        items: [
          "Audiometría",
          "Espirometría",
          "Evaluación visual",
          "Psicosensometría",
          "Electrocardiograma",
        ],
      },
      {
        title: "Laboratorio ocupacional",
        description:
          "Pruebas clínicas y de detección como parte del protocolo empresarial.",
        items: [
          "Hemograma y perfiles",
          "Examen de orina",
          "Función renal y hepática",
          "Drogas y alcohol",
        ],
      },
      {
        title: "Gestión de resultados",
        description:
          "Información organizada para una respuesta empresarial rápida.",
        items: [
          "Certificados digitalizados",
          "Estadísticas de resultados",
          "Seguimiento del paciente",
          "Entrega personalizada",
        ],
      },
    ],
    highlights: [
      { value: "Documentos", label: "Consulta el respaldo institucional" },
      { value: "Digital", label: "Certificados digitales" },
      { value: "B2B", label: "Atención personalizada" },
    ],
  },
  "atencion-domicilio": {
    slug: "atencion-domicilio",
    eyebrow: "Servicio in house",
    title: "Atención y pruebas sin salir de casa.",
    intro:
      "Coordina servicios seleccionados en la comodidad de tu hogar, con orientación previa y atención personalizada.",
    image: "/images/approved/facilities.webp",
    accent: "Comodidad y coordinación",
    groups: [
      {
        title: "Laboratorio a domicilio",
        description:
          "Toma de muestras coordinada para pacientes que requieren mayor comodidad.",
        items: [
          "Coordinación previa",
          "Toma de muestras",
          "Procesamiento clínico",
          "Resultados digitales",
        ],
      },
      {
        title: "Radiografía a domicilio",
        description:
          "Servicio móvil sujeto a disponibilidad y características del estudio.",
        items: [
          "Evaluación de solicitud",
          "Coordinación de visita",
          "Toma digital",
          "Entrega de resultados",
        ],
      },
      {
        title: "Consulta en línea",
        description:
          "Orientación médica desde tu hogar u oficina mediante canales digitales.",
        items: [
          "Atención remota",
          "Confidencialidad",
          "Horarios coordinados",
          "Orientación profesional",
        ],
      },
    ],
    highlights: [
      { value: "In house", label: "Atención coordinada" },
      { value: "Online", label: "Resultados disponibles" },
      { value: "Lun–sáb", label: "Horario de atención" },
    ],
  },
}

const servicePreviewImages = {
  especialidades:
    "/images/rediseno/consulta-general.webp",
  "analisis-clinicos":
    "/images/apoyo/microscopia.webp",
  "examenes-medicos":
    "/images/rediseno/ecografia-estudio.webp",
  "consultorio-dental":
    "/images/rediseno/odontologia-atencion.webp",
} as const

function MarkIcon({ children }: { children?: ReactNode }) {
  return (
    <span className="page-mark" aria-hidden="true">
      {children ?? (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="m6 12 4 4 8-9" />
        </svg>
      )}
    </span>
  )
}

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [dropdown,setDropdown] = useState<"servicios"|"empresas"|null>(null)
  useNavigationDismiss(open,()=>setOpen(false))
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <header>
        <div className="container nav">
          <Link
            className="brand"
            to="/"
            aria-label="Policlínico San Vicente, inicio"
          >
            <img src="/images/approved/brand-mark.webp" alt="" aria-hidden="true" />
            <span>
              Policlínico <strong>San Vicente</strong> Cañete
            </span>
          </Link>
          <nav id="approved-navigation" className={open ? "open" : ""} aria-label="Navegación principal">
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/nosotros">Nosotros</NavLink>
            <div className={`nav-dropdown ${dropdown==='servicios'?'is-expanded':''}`} onMouseEnter={()=>{if(window.innerWidth>1000)setDropdown('servicios')}} onMouseLeave={()=>{if(window.innerWidth>1000)setDropdown(null)}} onFocus={()=>setDropdown('servicios')} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setDropdown(null)}} onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();setDropdown(null);event.currentTarget.querySelector('button')?.focus()}}}>
              <button type="button" aria-expanded={dropdown==='servicios'} aria-controls="page-menu-servicios" onClick={()=>setDropdown('servicios')}>
                Servicios <span>⌄</span>
              </button>
              <div className="mega-menu mega-menu-categories sv-nav-popover" id="page-menu-servicios">
                <ServiceDropdownItems/>
              </div>
            </div>
            <div className={`nav-dropdown compact ${dropdown==='empresas'?'is-expanded':''}`} onMouseEnter={()=>{if(window.innerWidth>1000)setDropdown('empresas')}} onMouseLeave={()=>{if(window.innerWidth>1000)setDropdown(null)}} onFocus={()=>setDropdown('empresas')} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setDropdown(null)}} onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();setDropdown(null);event.currentTarget.querySelector('button')?.focus()}}}>
              <button type="button" aria-expanded={dropdown==='empresas'} aria-controls="page-menu-empresas" onClick={()=>setDropdown('empresas')}>
                Empresas <span>⌄</span>
              </button>
              <div className="mega-menu sv-nav-popover" id="page-menu-empresas">
                <CompanyDropdownItems/>
              </div>
            </div>
            <NavLink to="/galeria">Instalaciones</NavLink>
            <NavLink to="/contacto">Contacto</NavLink>
            <Link className="btn btn-primary" to="/contacto#cita">
              Reservar cita →
            </Link>
            <a
              className="btn btn-occupational"
              href="https://www.saludocupacionalpsv.com/login.php"
              target="_blank"
              rel="noreferrer"
            >
              Salud Ocupacional
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
              </svg>
            </a>
            <button
              className={`theme-toggle-placeholder ${
                theme === "dark" ? "is-dark" : ""
              }`}
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Activar modo claro" : "Activar modo oscuro"
              }
              aria-pressed={theme === "dark"}
              title={
                theme === "dark"
                  ? "Cambiar a modo claro"
                  : "Cambiar a modo oscuro"
              }
            >
              <svg
                className="theme-toggle-icon theme-toggle-icon-sun"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
              <svg
                className="theme-toggle-icon theme-toggle-icon-moon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M20.5 15.3A8.5 8.5 0 0 1 8.7 3.5 8.5 8.5 0 1 0 20.5 15.3Z" />
              </svg>
            </button>
          </nav>
          <button
            className="menu-button"
            aria-expanded={open}
            aria-controls="approved-navigation"
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {open ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </header>
    </>
  )
}

function PageShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <main className={className}>
      <SiteHeader />
      {children}
      <SiteFooter />
      <a
        className="floating-whatsapp"
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 21l1.7-4.7a8.5 8.5 0 1 1 15.8-4.6Z" />
          <path d="M8.3 7.8c.4 4 3.3 7 7.4 7.7l1.2-1.8-2.4-1.2-1.1 1c-1.7-.7-2.9-1.9-3.6-3.5l.9-1.1-1.1-2.4-1.3 1.3Z" />
        </svg>
      </a>
    </main>
  )
}

function PageHero({ data }: { data: ServiceData }) {
  return (
    <section className="inner-hero">
      <div className="container inner-hero-grid">
        <div>
          <div className="breadcrumbs">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <Link to="/servicios">Servicios</Link>
            <span>/</span>
            <strong>{data.eyebrow}</strong>
          </div>
          <span className="eyebrow">{data.eyebrow}</span>
          <h1>{data.title}</h1>
          <p>{data.intro}</p>
          <div className="inner-actions">
            <Link className="btn btn-primary" to="/contacto#cita">
              Solicitar una cita →
            </Link>
            <a className="btn btn-secondary" href="tel:+51922713812">
              Llamar al 922 713 812
            </a>
          </div>
        </div>
        <div className="inner-hero-image">
          <img src={data.image} alt={data.eyebrow} />
          <span>{data.accent}</span>
        </div>
      </div>
      <div className="container inner-stats">
        {data.highlights.map((highlight) => (
          <div key={highlight.label}>
            <strong>{highlight.value}</strong>
            <span>{highlight.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

const specialtyVisuals: Record<
  string,
  { image: string; tone: string; label: string }
> = {
  ginecologia: {
    image:
      "/images/rediseno/ginecologia-consulta.webp",
    tone: "cyan",
    label: "Salud femenina",
  },
  "medicina-general": {
    image:
      "/images/optimized/atencion.webp",
    tone: "blue",
    label: "Atención integral",
  },
  cardiologia: {
    image: "/images/rediseno/consulta-general.webp",
    tone: "gold",
    label: "Salud cardiovascular",
  },
  neurologia: {
    image:
      "/images/rediseno/consulta-especializada.webp",
    tone: "violet",
    label: "Sistema nervioso",
  },
  psiquiatria: {
    image:
      "/images/rediseno/consulta-familiar.webp",
    tone: "cyan",
    label: "Salud mental",
  },
  traumatologia: {
    image: "/images/rediseno/evaluacion.webp",
    tone: "blue",
    label: "Movimiento y recuperación",
  },
  "medicina-interna": {
    image: "/images/rediseno/evaluacion-pulmonar.webp",
    tone: "gold",
    label: "Salud del adulto",
  },
  psicologia: {
    image:
      "/images/rediseno/cuidado-paciente.webp",
    tone: "violet",
    label: "Bienestar emocional",
  },
}

function SpecialtyIcon({ slug }: { slug: string }) {
  const paths: Record<string, ReactNode> = {
    ginecologia: (
      <>
        <circle cx="12" cy="8" r="5" />
        <path d="M12 13v9M8.5 18h7" />
      </>
    ),
    "medicina-general": (
      <>
        <path d="M12 21s-7-4.4-7-11a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 6.6-7 11-7 11Z" />
        <path d="M8 12h2l1-2 2 4 1-2h2" />
      </>
    ),
    cardiologia: (
      <>
        <path d="M3 12h4l2-5 4 10 2-5h6" />
        <path d="M19 5a5 5 0 0 0-7 1 5 5 0 0 0-8 6c1 4 8 9 8 9s7-5 8-9c.6-2.6-.4-5.3-1-7Z" />
      </>
    ),
    neurologia: (
      <>
        <path d="M9 4a3 3 0 0 0-5 2.2A3.5 3.5 0 0 0 5 13a4 4 0 0 0 4 5" />
        <path d="M15 4a3 3 0 0 1 5 2.2 3.5 3.5 0 0 1-1 6.8 4 4 0 0 1-4 5M12 3v18M8 9h4M12 14h4" />
      </>
    ),
    psiquiatria: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 10h.01M16 10h.01M8.5 15c2 1.8 5 1.8 7 0" />
      </>
    ),
    traumatologia: (
      <>
        <path d="M7 3c2 2 2 5 0 7l-2 2c-2 2-2 5 0 7M17 3c-2 2-2 5 0 7l2 2c2 2 2 5 0 7" />
        <path d="M8 9h8M8 15h8" />
      </>
    ),
    "medicina-interna": (
      <>
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
    psicologia: (
      <>
        <path d="M12 21a9 9 0 1 0-9-9c0 2.2.8 4.2 2.1 5.7L4 21l3.5-1.1A9 9 0 0 0 12 21Z" />
        <path d="M8 11c1-2 3-2 4 0 1-2 3-2 4 0 0 2-4 4-4 4s-4-2-4-4Z" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {paths[slug] ?? paths["medicina-general"]}
    </svg>
  )
}

const laboratoryVisuals: Record<
  string,
  { image: string; tone: string; label: string }
> = {
  hematologia: {
    image: "/images/apoyo/microscopia.webp",
    tone: "cyan",
    label: "Sangre y coagulación",
  },
  bioquimica: {
    image: "/images/approved/laboratory-samples.webp",
    tone: "blue",
    label: "Metabolismo y órganos",
  },
  parasitologia: {
    image: "/images/rediseno/personal-laboratorio.webp",
    tone: "violet",
    label: "Diagnóstico microscópico",
  },
  uroanalisis: {
    image: "/images/apoyo/muestras.webp",
    tone: "gold",
    label: "Función renal",
  },
  inmunologia: {
    image: "/images/apoyo/diagnostico.webp",
    tone: "cyan",
    label: "Respuesta inmunológica",
  },
  microbiologia: {
    image: "/images/approved/lab.webp",
    tone: "blue",
    label: "Cultivos y antibiograma",
  },
  hormonas: {
    image: "/images/rediseno/laboratorio-muestras.webp",
    tone: "violet",
    label: "Equilibrio hormonal",
  },
  "marcadores-tumorales": {
    image: "/images/rediseno/procedimiento.webp",
    tone: "gold",
    label: "Seguimiento clínico",
  },
  patologia: {
    image: "/images/approved/home-carousel-laboratory.webp",
    tone: "cyan",
    label: "Células y tejidos",
  },
  perfiles: {
    image: "/images/rediseno/evaluacion-clinica.webp",
    tone: "blue",
    label: "Evaluación integral",
  },
}

function LaboratoryIcon({ slug }: { slug: string }) {
  const paths: Record<string, ReactNode> = {
    hematologia: (
      <>
        <path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12Z" />
        <path d="M9 15c.8 1.5 2 2 3.5 2" />
      </>
    ),
    bioquimica: (
      <>
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />
        <path d="M8 15h8" />
      </>
    ),
    parasitologia: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" />
      </>
    ),
    uroanalisis: (
      <>
        <path d="M8 2h8v5l3 5a7 7 0 1 1-14 0l3-5V2Z" />
        <path d="M8 7h8M7 14h10" />
      </>
    ),
    inmunologia: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="M9 12h6M12 9v6" />
      </>
    ),
    microbiologia: (
      <>
        <circle cx="8" cy="9" r="3" />
        <circle cx="16" cy="15" r="4" />
        <path d="m4 18 3-3M16 5l2-2M14 11l-2-2" />
      </>
    ),
    hormonas: (
      <>
        <circle cx="12" cy="8" r="5" />
        <path d="M12 13v9M8 18h8M6 5 3 2M18 5l3-3" />
      </>
    ),
    "marcadores-tumorales": (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2M22 12h-2M12 22v-2M2 12h2" />
      </>
    ),
    patologia: (
      <>
        <path d="m7 3 10 10M14 3l-3 3 7 7 3-3-7-7ZM6 14l4 4M5 21h13" />
        <path d="M10 18a5 5 0 0 0 7-5" />
      </>
    ),
    perfiles: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {paths[slug] ?? paths.bioquimica}
    </svg>
  )
}

function ClinicalLabPage({
  data,
  catalogGroup,
  onSelect,
}: {
  data: ServiceData
  catalogGroup: (typeof serviceMenuGroups)[number]
  onSelect: (item: CatalogItem) => void
}) {
  const [sent, setSent] = useState(false)

  return (
    <>
      <section className="sp-hero lab-hero">
        <img
          className="sp-hero-image"
          src="/images/approved/home-carousel-laboratory.webp"
          alt="Laboratorio clínico del Policlínico San Vicente"
        />
        <div className="sp-hero-overlay" />
        <div className="lab-scan-line" aria-hidden="true" />
        <div className="lab-molecule lab-molecule-one" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="lab-molecule lab-molecule-two" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="container sp-hero-content">
          <div className="breadcrumbs sp-breadcrumbs sp-reveal">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <Link to="/servicios">Servicios</Link>
            <span>/</span>
            <strong>Análisis Clínicos</strong>
          </div>
          <span className="sp-live sp-reveal">
            <i />
            Consulta los servicios del laboratorio
          </span>
          <h1 className="sp-reveal">
            Precisión que transforma una muestra en{" "}
            <em>decisiones oportunas.</em>
          </h1>
          <p className="sp-reveal">
            Tecnología, protocolos rigurosos y personal especializado para
            entregar resultados confiables con rapidez y total confidencialidad.
          </p>
          <div className="sp-hero-actions sp-reveal">
            <a className="btn sp-primary-button" href="#solicitar-analisis">
              Solicitar una prueba
              <span>→</span>
            </a>
            <a
              className="sp-phone-link"
              href="https://wa.me/51922713812?text=Hola,%20deseo%20información%20sobre%20un%20análisis%20clínico"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 21l1.7-4.7a8.5 8.5 0 1 1 15.8-4.6Z" />
                  <path d="M8.3 7.8c.4 4 3.3 7 7.4 7.7l1.2-1.8-2.4-1.2-1.1 1c-1.7-.7-2.9-1.9-3.6-3.5l.9-1.1-1.1-2.4-1.3 1.3Z" />
                </svg>
              </span>
              <small>
                Consulta inmediata
                <strong>WhatsApp 922 713 812</strong>
              </small>
            </a>
          </div>
          <div className="sp-metrics sp-reveal">
            {data.highlights.map((highlight) => (
              <div key={highlight.label}>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </div>
            ))}
            <div>
              <strong>Seguro</strong>
              <span>Datos confidenciales</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-directory lab-directory">
        <div className="container">
          <div className="sp-heading sp-reveal">
            <div>
              <span className="eyebrow">Catálogo de pruebas</span>
              <h2>Un laboratorio preparado para responder.</h2>
            </div>
            <p>
              Selecciona un área para conocer sus pruebas principales,
              preparación y alcance. Nuestro equipo puede orientarte si todavía
              no sabes qué análisis necesitas.
            </p>
          </div>
          <div className="sp-grid lab-grid">
            {catalogGroup.items.map((item, index) => {
              const visual = laboratoryVisuals[item.slug] || {image:'/images/apoyo/muestras.webp',tone:'cyan',label:'Análisis clínicos'}
              return (
                <button
                  className={`sp-card lab-card sp-card-${visual.tone} sp-reveal`}
                  type="button"
                  onClick={() => onSelect(item)}
                  style={{ transitionDelay: `${(index % 5) * 60}ms` }}
                  key={item.slug}
                >
                  <img src={visual.image} alt="" aria-hidden="true" />
                  <span className="sp-card-overlay" />
                  <span className="sp-card-shine" aria-hidden="true" />
                  <span className="sp-card-top">
                    <span className="sp-card-icon">
                      <LaboratoryIcon slug={item.slug} />
                    </span>
                    <span className="sp-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="sp-card-content">
                    <small>{visual.label}</small>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                    <span className="sp-card-details">
                      {item.details.slice(0, 2).map((detail) => (
                        <i key={detail}>{detail}</i>
                      ))}
                    </span>
                    <b>
                      Ver pruebas disponibles <span>→</span>
                    </b>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="facility-contact-strip" id="solicitar-analisis" aria-label="Contactos para consultas y citas"><div className="container"><ConnectedForm /></div></section>
      <ConnectedLabCatalog/>
    </>
  )
}

const examVisuals: Record<
  string,
  { image: string; tone: string; label: string }
> = {
  "ecografia-6d": {
    image:
      "/images/rediseno/ecografia-estudio.webp",
    tone: "cyan",
    label: "Imágenes diagnósticas",
  },
  "radiografia-digital": {
    image:
      "/images/apoyo/radiografia.webp",
    tone: "blue",
    label: "Radiología digital",
  },
  electrocardiograma: {
    image: "/images/approved/gallery-1.webp",
    tone: "gold",
    label: "Evaluación cardíaca",
  },
  "descarte-covid-19": {
    image:
      "/images/rediseno/personal-laboratorio.webp",
    tone: "violet",
    label: "Pruebas de descarte",
  },
  "salud-ocupacional-empresas": {
    image: "/images/rediseno/ocupacional-equipo.webp",
    tone: "cyan",
    label: "Soluciones corporativas",
  },
  audiometria: {
    image:
      "/images/rediseno/enfermeria.webp",
    tone: "blue",
    label: "Capacidad auditiva",
  },
  espirometria: {
    image: "/images/approved/spirometry.webp",
    tone: "gold",
    label: "Función pulmonar",
  },
  psicosensometria: {
    image:
      "/images/rediseno/evaluacion-clinica.webp",
    tone: "violet",
    label: "Respuesta psicomotora",
  },
}

function ExamIcon({ slug }: { slug: string }) {
  const paths: Record<string, ReactNode> = {
    "ecografia-6d": (
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 18v3M7 11c2-4 8-4 10 0-2 4-8 4-10 0Z" />
      </>
    ),
    "radiografia-digital": (
      <>
        <path d="M7 3c2 2 2 5 0 7l-2 2c-2 2-2 5 0 7M17 3c-2 2-2 5 0 7l2 2c2 2 2 5 0 7" />
        <path d="M8 9h8M8 15h8" />
      </>
    ),
    electrocardiograma: (
      <>
        <path d="M3 12h4l2-5 4 10 2-5h6" />
        <path d="M19 5a5 5 0 0 0-7 1 5 5 0 0 0-8 6c1 4 8 9 8 9s7-5 8-9c.6-2.6-.4-5.3-1-7Z" />
      </>
    ),
    "descarte-covid-19": (
      <>
        <circle cx="12" cy="12" r="5" />
        <path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5 19 19M19 5l-3.5 3.5M8.5 15.5 5 19" />
      </>
    ),
    "salud-ocupacional-empresas": (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M9 12v3h6v-3" />
      </>
    ),
    audiometria: (
      <>
        <path d="M17 16c0 3-2 5-5 5-2 0-3-1-3-3v-5a4 4 0 1 1 8 0" />
        <path d="M13 13a2 2 0 1 0-4 0M5 9a7 7 0 0 1 14 0" />
      </>
    ),
    espirometria: (
      <>
        <path d="M12 4v8M12 12c-2-4-7-5-8-1-1 5 3 9 8 9M12 12c2-4 7-5 8-1 1 5-3 9-8 9" />
        <path d="M9 4h6" />
      </>
    ),
    psicosensometria: (
      <>
        <path d="M9 4a3 3 0 0 0-5 2.2A3.5 3.5 0 0 0 5 13a4 4 0 0 0 4 5M15 4a3 3 0 0 1 5 2.2 3.5 3.5 0 0 1-1 6.8 4 4 0 0 1-4 5" />
        <path d="M12 3v18M8 9h4M12 14h4" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {paths[slug] ?? paths["ecografia-6d"]}
    </svg>
  )
}

function MedicalExamsPage({
  data,
  catalogGroup,
  onSelect,
}: {
  data: ServiceData
  catalogGroup: (typeof serviceMenuGroups)[number]
  onSelect: (item: CatalogItem) => void
}) {
  const [sent, setSent] = useState(false)

  return (
    <>
      <section className="sp-hero exam-hero">
        <img
          className="sp-hero-image"
          src="/images/approved/facilities.webp"
          alt="Equipamiento diagnóstico del Policlínico San Vicente"
        />
        <div className="sp-hero-overlay" />
        <div className="exam-grid-overlay" aria-hidden="true" />
        <div className="exam-focus-ring" aria-hidden="true">
          <i />
        </div>
        <div className="container sp-hero-content">
          <div className="breadcrumbs sp-breadcrumbs sp-reveal">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <Link to="/servicios">Servicios</Link>
            <span>/</span>
            <strong>Exámenes Médicos</strong>
          </div>
          <span className="sp-live sp-reveal">
            <i />
            Diagnóstico moderno y oportuno
          </span>
          <h1 className="sp-reveal">
            Tecnología que permite ver más y{" "}
            <em>decidir mejor.</em>
          </h1>
          <p className="sp-reveal">
            Exámenes médicos y pruebas funcionales realizados con equipamiento
            moderno, protocolos seguros y acompañamiento profesional.
          </p>
          <div className="sp-hero-actions sp-reveal">
            <a className="btn sp-primary-button" href="#reservar-examen">
              Programar un examen
              <span>→</span>
            </a>
            <a className="sp-phone-link" href="tel:+51922713812">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
                </svg>
              </span>
              <small>
                Coordina tu atención
                <strong>922 713 812</strong>
              </small>
            </a>
          </div>
          <div className="sp-metrics sp-reveal">
            {data.highlights.map((highlight) => (
              <div key={highlight.label}>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </div>
            ))}
            <div>
              <strong>8</strong>
              <span>Áreas diagnósticas</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-directory exam-directory">
        <div className="container">
          <div className="sp-heading sp-reveal">
            <div>
              <span className="eyebrow">Diagnóstico y prevención</span>
              <h2>El examen indicado, en el momento adecuado.</h2>
            </div>
            <p>
              Conoce cada evaluación, sus principales aplicaciones y
              preparación. Selecciona una tarjeta para revisar la información
              antes de coordinar tu visita.
            </p>
          </div>
          <div className="sp-grid exam-grid">
            {catalogGroup.items.map((item, index) => {
              const visual = examVisuals[item.slug]
              return (
                <button
                  className={`sp-card exam-card sp-card-${visual.tone} sp-reveal`}
                  type="button"
                  onClick={() => onSelect(item)}
                  style={{ transitionDelay: `${(index % 4) * 70}ms` }}
                  key={item.slug}
                >
                  <img src={visual.image} alt="" aria-hidden="true" />
                  <span className="sp-card-overlay" />
                  <span className="sp-card-shine" aria-hidden="true" />
                  <span className="sp-card-top">
                    <span className="sp-card-icon">
                      <ExamIcon slug={item.slug} />
                    </span>
                    <span className="sp-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="sp-card-content">
                    <small>{visual.label}</small>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                    <span className="sp-card-details">
                      {item.details.slice(0, 2).map((detail) => (
                        <i key={detail}>{detail}</i>
                      ))}
                    </span>
                    <b>
                      Conocer el examen <span>→</span>
                    </b>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="facility-contact-strip" id="reservar-examen" aria-label="Contactos para consultas y citas"><div className="container"><ConnectedForm /></div></section>
    </>
  )
}

const dentalVisuals: Record<
  string,
  { image: string; tone: string; label: string }
> = {
  "extracciones-dentales": {
    image: "/images/rediseno/odontologia-atencion.webp",
    tone: "blue",
    label: "Cirugía y recuperación",
  },
  "obturaciones-luz-halogena": {
    image: "/images/rediseno/dental-tratamiento.webp",
    tone: "cyan",
    label: "Restauración dental",
  },
  "puentes-fijos": {
    image: "/images/approved/dental-ortodoncia.webp",
    tone: "gold",
    label: "Rehabilitación fija",
  },
  "protesis-removible": {
    image: "/images/approved/dental-profilaxis.webp",
    tone: "violet",
    label: "Comodidad y función",
  },
  "protesis-parciales-completas": {
    image: "/images/apoyo/odontologia.webp",
    tone: "cyan",
    label: "Solución personalizada",
  },
}

function DentalIcon({ slug }: { slug: string }) {
  const paths: Record<string, ReactNode> = {
    "extracciones-dentales": (
      <>
        <path d="M7 3c-3 1-4 5-2 9l2 7c.4 1.4 2.3 1.4 2.7 0l1-4c.3-1.3 2.3-1.3 2.6 0l1 4c.4 1.4 2.3 1.4 2.7 0l2-7c2-4 1-8-2-9-2-1-3 1-5 1S9 2 7 3Z" />
        <path d="m9 8 6 6M15 8l-6 6" />
      </>
    ),
    "obturaciones-luz-halogena": (
      <>
        <path d="M7 3c-3 1-4 5-2 9l2 7c.4 1.4 2.3 1.4 2.7 0l1-4c.3-1.3 2.3-1.3 2.6 0l1 4c.4 1.4 2.3 1.4 2.7 0l2-7c2-4 1-8-2-9-2-1-3 1-5 1S9 2 7 3Z" />
        <path d="M9 8h6M12 5v6" />
      </>
    ),
    "puentes-fijos": (
      <>
        <path d="M4 8c1-4 4-5 6-2l2 2 2-2c2-3 5-2 6 2l-1 10H5L4 8Z" />
        <path d="M8 10v8M12 8v10M16 10v8" />
      </>
    ),
    "protesis-removible": (
      <>
        <path d="M4 8c2 3 5 4 8 4s6-1 8-4" />
        <path d="M5 9v5c1 4 4 6 7 6s6-2 7-6V9M8 11v6M12 12v7M16 11v6" />
      </>
    ),
    "protesis-parciales-completas": (
      <>
        <path d="M5 8c2-4 5-5 7-2 2-3 5-2 7 2l-1 8c-2 3-4 4-6 4s-4-1-6-4L5 8Z" />
        <path d="M8 10h8M9 14h6" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {paths[slug] ?? paths["obturaciones-luz-halogena"]}
    </svg>
  )
}

function DentalOfficePage({
  data,
  catalogGroup,
  onSelect,
}: {
  data: ServiceData
  catalogGroup: (typeof serviceMenuGroups)[number]
  onSelect: (item: CatalogItem) => void
}) {
  const [sent, setSent] = useState(false)

  return (
    <>
      <section className="sp-hero dental-hero">
        <img
          className="sp-hero-image"
          src="/images/rediseno/cuidado-paciente.webp"
          alt="Consultorio dental moderno"
        />
        <div className="sp-hero-overlay" />
        <div className="dental-wave dental-wave-one" aria-hidden="true" />
        <div className="dental-wave dental-wave-two" aria-hidden="true" />
        <div className="dental-sparkles" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="container sp-hero-content">
          <div className="breadcrumbs sp-breadcrumbs sp-reveal">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <Link to="/servicios">Servicios</Link>
            <span>/</span>
            <strong>Consultorio Dental</strong>
          </div>
          <span className="sp-live sp-reveal">
            <i />
            Sonrisas saludables con atención cercana
          </span>
          <h1 className="sp-reveal">
            Recupera tu salud, función y{" "}
            <em>confianza al sonreír.</em>
          </h1>
          <p className="sp-reveal">
            Prevención, restauración y rehabilitación dental con atención
            personalizada, tecnología moderna y un trato que inspira confianza.
          </p>
          <div className="sp-hero-actions sp-reveal">
            <a className="btn sp-primary-button" href="#reservar-dental">
              Reservar evaluación
              <span>→</span>
            </a>
            <a
              className="sp-phone-link"
              href="https://wa.me/51922713812?text=Hola,%20deseo%20reservar%20una%20evaluación%20dental"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 21l1.7-4.7a8.5 8.5 0 1 1 15.8-4.6Z" />
                  <path d="M8.3 7.8c.4 4 3.3 7 7.4 7.7l1.2-1.8-2.4-1.2-1.1 1c-1.7-.7-2.9-1.9-3.6-3.5l.9-1.1-1.1-2.4-1.3 1.3Z" />
                </svg>
              </span>
              <small>
                Atención y orientación
                <strong>WhatsApp 922 713 812</strong>
              </small>
            </a>
          </div>
          <div className="sp-metrics sp-reveal">
            {data.highlights.map((highlight) => (
              <div key={highlight.label}>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </div>
            ))}
            <div>
              <strong>5</strong>
              <span>Tratamientos integrales</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-directory dental-directory">
        <div className="container">
          <div className="sp-heading sp-reveal">
            <div>
              <span className="eyebrow">Tratamientos dentales</span>
              <h2>Soluciones que devuelven bienestar a tu sonrisa.</h2>
            </div>
            <p>
              Conoce nuestras alternativas de restauración y rehabilitación.
              Selecciona un tratamiento para revisar sus alcances y coordinar
              una evaluación personalizada.
            </p>
          </div>
          <div className="sp-grid dental-grid">
            {catalogGroup.items.map((item, index) => {
              const visual = dentalVisuals[item.slug]
              return (
                <button
                  className={`sp-card dental-card dental-card-${index + 1} sp-card-${visual.tone} sp-reveal`}
                  type="button"
                  onClick={() => onSelect(item)}
                  style={{ transitionDelay: `${index * 65}ms` }}
                  key={item.slug}
                >
                  <img src={visual.image} alt="" aria-hidden="true" />
                  <span className="sp-card-overlay" />
                  <span className="sp-card-shine" aria-hidden="true" />
                  <span className="sp-card-top">
                    <span className="sp-card-icon">
                      <DentalIcon slug={item.slug} />
                    </span>
                    <span className="sp-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="sp-card-content">
                    <small>{visual.label}</small>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                    <span className="sp-card-details">
                      {item.details.slice(0, 2).map((detail) => (
                        <i key={detail}>{detail}</i>
                      ))}
                    </span>
                    <b>
                      Conocer tratamiento <span>→</span>
                    </b>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="facility-contact-strip" id="reservar-dental" aria-label="Contactos para consultas y citas"><div className="container"><ConnectedForm /></div></section>
    </>
  )
}

const corporateVisuals = [
  {
    image:
      "/images/rediseno/ocupacional-equipo.webp",
    tone: "blue",
    label: "Evaluación integral",
  },
  {
    image: "/images/approved/spirometry.webp",
    tone: "cyan",
    label: "Capacidad y aptitud",
  },
  {
    image: "/images/approved/laboratory-samples.webp",
    tone: "gold",
    label: "Protocolos clínicos",
  },
  {
    image:
      "/images/rediseno/consulta-general.webp",
    tone: "violet",
    label: "Información estratégica",
  },
] as const

function CorporateIcon({ index }: { index: number }) {
  const paths: ReactNode[] = [
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M9 12v3h6v-3" />
    </>,
    <>
      <path d="M12 3v9M12 12c-2-4-7-5-8-1-1 5 3 9 8 9M12 12c2-4 7-5 8-1 1 5-3 9-8 9" />
      <path d="M8 4h8" />
    </>,
    <>
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />
      <path d="M8 15h8" />
    </>,
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      <path d="m4 7 6-5 6 8 5-5" />
    </>,
  ]

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {paths[index] ?? paths[0]}
    </svg>
  )
}

function CorporateSolutionsPage({ data }: { data: ServiceData }) {
  const [sent, setSent] = useState(false)

  return (
    <>
      <section className="sp-hero corporate-hero">
        <img
          className="sp-hero-image"
          src="/images/approved/occupational.webp"
          alt="Evaluación de salud ocupacional para empresas"
        />
        <div className="sp-hero-overlay" />
        <div className="corporate-grid-lines" aria-hidden="true" />
        <div className="corporate-orbit" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="container sp-hero-content">
          <div className="breadcrumbs sp-breadcrumbs sp-reveal">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <strong>Empresas</strong>
            <span>/</span>
            <strong>Soluciones para empresas</strong>
          </div>
          <span className="sp-live sp-reveal">
            <i />
            Socio estratégico en salud ocupacional
          </span>
          <h1 className="sp-reveal">
            Protegemos a tu equipo. Fortalecemos{" "}
            <em>tu empresa.</em>
          </h1>
          <p className="sp-reveal">
            Evaluaciones ocupacionales, pruebas funcionales y gestión digital
            para prevenir riesgos, asegurar la aptitud laboral y tomar mejores
            decisiones.
          </p>
          <div className="sp-hero-actions sp-reveal">
            <a className="btn sp-primary-button" href="#cotizacion-empresa">
              Solicitar una cotización
              <span>→</span>
            </a>
            <a
              className="sp-phone-link"
              href="https://wa.me/51922713812?text=Hola,%20deseo%20información%20sobre%20salud%20ocupacional%20para%20mi%20empresa"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 21l1.7-4.7a8.5 8.5 0 1 1 15.8-4.6Z" />
                  <path d="M8.3 7.8c.4 4 3.3 7 7.4 7.7l1.2-1.8-2.4-1.2-1.1 1c-1.7-.7-2.9-1.9-3.6-3.5l.9-1.1-1.1-2.4-1.3 1.3Z" />
                </svg>
              </span>
              <small>
                Atención corporativa
                <strong>WhatsApp 922 713 812</strong>
              </small>
            </a>
          </div>
          <div className="sp-metrics corporate-metrics sp-reveal">
            {data.highlights.map((highlight) => (
              <div key={highlight.label}>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </div>
            ))}
            <div>
              <strong>DIGESA</strong>
              <span>Acreditación vigente</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-directory corporate-directory">
        <div className="container">
          <div className="sp-heading sp-reveal">
            <div>
              <span className="eyebrow">Solución ocupacional 360°</span>
              <h2>Todo lo que tu empresa necesita para cuidar a su equipo.</h2>
            </div>
            <p>
              Diseñamos protocolos según el puesto, el perfil de riesgo y la
              cantidad de colaboradores, con resultados organizados para una
              gestión empresarial eficiente.
            </p>
          </div>
          <div className="corporate-services-grid">
            {data.groups.map((group, index) => {
              const visual = corporateVisuals[index]
              return (
                <article
                  className={`corporate-service-card corporate-service-${visual.tone} sp-reveal`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                  key={group.title}
                >
                  <img src={visual.image} alt="" aria-hidden="true" />
                  <span className="corporate-service-overlay" />
                  <span className="corporate-service-shine" aria-hidden="true" />
                  <div className="corporate-service-top">
                    <span className="corporate-service-icon">
                      <CorporateIcon index={index} />
                    </span>
                    <span className="corporate-service-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="corporate-service-content">
                    <small>{visual.label}</small>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>
                          <span>✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a href="#cotizacion-empresa">
                      Cotizar esta solución <span>→</span>
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="facility-contact-strip" id="cotizacion-empresa" aria-label="Contactos para consultas y citas"><div className="container"><ConnectedForm className="corporate-contact" /></div></section>
    </>
  )
}

export function ServicePage() {
  const { serviceId } = useParams()
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null)
  const [appointmentSent, setAppointmentSent] = useState(false)
  const slug =
    window.location.pathname === "/salud-ocupacional"
      ? "salud-ocupacional"
      : serviceId
  const data = slug ? serviceData[slug] : undefined
  const catalogGroup = serviceMenuGroups.find(
    (group) => group.landingPath === `/servicios/${slug}`,
  )

  useEffect(() => {
    if (!selectedItem) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedItem(null)
    }

    document.body.classList.add("modal-open")
    window.addEventListener("keydown", closeOnEscape)
    return () => {
      document.body.classList.remove("modal-open")
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [selectedItem])

  useEffect(() => {
    if (
      slug !== "especialidades" &&
      slug !== "laboratorio-clinico" &&
      slug !== "diagnostico" &&
      slug !== "odontologia" &&
      slug !== "salud-ocupacional"
    )
      return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible")
        }),
      { threshold: 0.1 },
    )
    document
      .querySelectorAll(".sp-reveal")
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [slug])

  if (!data) return <NotFoundPage />

  return (
    <PageShell>
      {slug === "especialidades" && catalogGroup ? (
        <>
          <section className="sp-hero">
            <img
              className="sp-hero-image"
              src="/images/approved/home-carousel-assistance.webp"
              alt="Equipo médico del Policlínico San Vicente"
            />
            <div className="sp-hero-overlay" />
            <div className="sp-orbit sp-orbit-one" aria-hidden="true" />
            <div className="sp-orbit sp-orbit-two" aria-hidden="true" />
            <div className="container sp-hero-content">
              <div className="breadcrumbs sp-breadcrumbs sp-reveal">
                <Link to="/">Inicio</Link>
                <span>/</span>
                <Link to="/servicios">Servicios</Link>
                <span>/</span>
                <strong>Especialidades</strong>
              </div>
              <span className="sp-live sp-reveal">
                <i />
                Atención médica de lunes a sábado
              </span>
              <h1 className="sp-reveal">
                Especialistas que cuidan cada dimensión de{" "}
                <em>tu salud.</em>
              </h1>
              <p className="sp-reveal">
                Un equipo multidisciplinario que combina experiencia clínica,
                tecnología y calidad humana para acompañarte en cada etapa.
              </p>
              <div className="sp-hero-actions sp-reveal">
                <a
                  className="btn sp-primary-button"
                  href="#reservar-especialidad"
                >
                  Solicitar una cita
                  <span>→</span>
                </a>
                <a className="sp-phone-link" href="tel:+51922713812">
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
                    </svg>
                  </span>
                  <small>
                    Atención directa
                    <strong>922 713 812</strong>
                  </small>
                </a>
              </div>
              <div className="sp-metrics sp-reveal">
                {data.highlights.map((highlight) => (
                  <div key={highlight.label}>
                    <strong>{highlight.value}</strong>
                    <span>{highlight.label}</span>
                  </div>
                ))}
                <div>
                  <strong>Accesos</strong>
                  <span>Atención humana</span>
                </div>
              </div>
            </div>
          </section>

          <section className="sp-directory">
            <div className="container">
              <div className="sp-heading sp-reveal">
                <div>
                  <span className="eyebrow">Directorio médico</span>
                  <h2>Encuentra al especialista que necesitas.</h2>
                </div>
                <p>
                  Explora cada área, conoce qué incluye la atención y coordina
                  tu cita en pocos pasos. Selecciona una tarjeta para ver más
                  información.
                </p>
              </div>
              <div className="sp-grid">
                {catalogGroup.items.map((item, index) => {
                  const visual = specialtyVisuals[item.slug]
                  return (
                    <button
                      className={`sp-card sp-card-${visual.tone} sp-reveal`}
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
                      key={item.slug}
                    >
                      <img src={visual.image} alt="" aria-hidden="true" />
                      <span className="sp-card-overlay" />
                      <span className="sp-card-shine" aria-hidden="true" />
                      <span className="sp-card-top">
                        <span className="sp-card-icon">
                          <SpecialtyIcon slug={item.slug} />
                        </span>
                        <span className="sp-card-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </span>
                      <span className="sp-card-content">
                        <small>{visual.label}</small>
                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                        <span className="sp-card-details">
                          {item.details.slice(0, 2).map((detail) => (
                            <i key={detail}>{detail}</i>
                          ))}
                        </span>
                        <b>
                          Conocer especialidad <span>→</span>
                        </b>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          <section className="facility-contact-strip" id="reservar-especialidad" aria-label="Contactos para consultas y citas"><div className="container"><ConnectedForm /></div></section>
        </>
      ) : slug === "laboratorio-clinico" && catalogGroup ? (
        <ClinicalLabPage
          data={data}
          catalogGroup={catalogGroup}
          onSelect={setSelectedItem}
        />
      ) : slug === "diagnostico" && catalogGroup ? (
        <MedicalExamsPage
          data={data}
          catalogGroup={catalogGroup}
          onSelect={setSelectedItem}
        />
      ) : slug === "odontologia" && catalogGroup ? (
        <DentalOfficePage
          data={data}
          catalogGroup={catalogGroup}
          onSelect={setSelectedItem}
        />
      ) : slug === "salud-ocupacional" ? (
        <CorporateSolutionsPage data={data} />
      ) : (
        <>
          <PageHero data={data} />
          <section className="section detail-section">
            <div className="container">
              <div className="detail-heading">
                <span className="eyebrow">Conoce el servicio</span>
                <h2>Atención completa, organizada y fácil de entender.</h2>
                <p>
                  Reunimos la información disponible en los canales oficiales
                  para que puedas identificar rápidamente el servicio que
                  necesitas.
                </p>
              </div>
              <div className="detail-grid">
                {catalogGroup
                  ? catalogGroup.items.map((item, index) => (
                      <button
                        className="detail-card detail-card-link"
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        key={item.slug}
                      >
                        <span className="detail-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <MarkIcon />
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                        <ul>
                          {item.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                        <strong className="detail-card-action">
                          Ver información completa <span>→</span>
                        </strong>
                      </button>
                    ))
                  : data.groups.map((group, index) => (
                      <article className="detail-card" key={group.title}>
                        <span className="detail-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <MarkIcon />
                        <h3>{group.title}</h3>
                        <p>{group.description}</p>
                        <ul>
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
              </div>
            </div>
          </section>
        </>
      )}
      {selectedItem && catalogGroup && <ServicePreview item={selectedItem} group={catalogGroup} image={(catalogGroup.category==='especialidades'?specialtyVisuals[selectedItem.slug]?.image:catalogGroup.category==='analisis-clinicos'?laboratoryVisuals[selectedItem.slug]?.image:catalogGroup.category==='examenes-medicos'?examVisuals[selectedItem.slug]?.image:dentalVisuals[selectedItem.slug]?.image)||servicePreviewImages[catalogGroup.category]} onClose={()=>setSelectedItem(null)}/>}
      {slug !== "especialidades" &&
        slug !== "laboratorio-clinico" &&
        slug !== "diagnostico" &&
        slug !== "odontologia" &&
        slug !== "salud-ocupacional" && <Callout />}
    </PageShell>
  )
}

export function IndividualServicePage() {
  const { category, itemId } = useParams()
  const record = useDetailContent(category,itemId)
  const result = findCatalogItem(category, itemId)

  if (!result) return <NotFoundPage />

  const { group } = result
  const item = category==='especialidades' && record ? {...result.item,title:record.name,description:record.description,details:record.highlights} : result.item
  const imageByCategory = {
    especialidades: "/images/approved/clinic-hero.webp",
    "analisis-clinicos": "/images/approved/lab.webp",
    "examenes-medicos": "/images/approved/facilities.webp",
    "consultorio-dental": "/images/approved/dental-ortodoncia.webp",
  }

  return (
    <PageShell>
      <section className="individual-hero">
        <div className="container individual-hero-grid">
          <div>
            <div className="breadcrumbs">
              <Link to="/">Inicio</Link>
              <span>/</span>
              <Link to="/servicios">Servicios</Link>
              <span>/</span>
              <Link to={group.landingPath}>{group.title}</Link>
              <span>/</span>
              <strong>{item.title}</strong>
            </div>
            <span className="eyebrow">{group.title}</span>
            <h1>{item.title}</h1>
            <p>{item.description}</p>
            <div className="inner-actions">
              <Link className="btn btn-primary" to="/contacto#cita">
                Reservar una cita →
              </Link>
              <a className="btn btn-secondary" href="tel:+51922713812">
                Consultar disponibilidad
              </a>
            </div>
          </div>
          <div className="individual-visual">
            <img
              src={record?.image_override ? '/images/'+record.image_override : (group.category==='especialidades'?specialtyVisuals[item.slug]?.image:group.category==='analisis-clinicos'?laboratoryVisuals[item.slug]?.image:group.category==='examenes-medicos'?examVisuals[item.slug]?.image:undefined)||imageByCategory[group.category]}
              alt={`${item.title} en Policlínico San Vicente`}
            />
            <div>
              <span>Atención por coordinación</span>
              <strong>Consulta la disponibilidad</strong>
              <small>Confirma el horario antes de acudir</small>
            </div>
          </div>
        </div>
      </section>
      <section className="section individual-detail">
        <div className="container individual-detail-grid">
          <div>
            <span className="eyebrow">Información del servicio</span>
            <h2>Atención profesional y cercana en Cañete.</h2>
            {category==='especialidades'&&record ? record.body.split(/\n\s*\n/).map((paragraph,index)=><p key={index}>{paragraph}</p>) : <p>
              Nuestro equipo coordina cada atención de acuerdo con la necesidad
              del paciente. Antes de tu visita te indicaremos disponibilidad,
              profesional a cargo y cualquier preparación necesaria.
            </p>}
            <div className="individual-list">
              {item.details.map((detail) => (
                <span key={detail}>
                  <MarkIcon />
                  {detail}
                </span>
              ))}
            </div>
            {category==='especialidades'&&record&&<div className="connected-service-information">
              {record.faqs?.length>0&&<><h3>Preguntas frecuentes</h3>{record.faqs.map(faq=><details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</>}
              {record.source_sections?.length>0&&<><h3>Información complementaria</h3>{record.source_sections.map(section=><details key={section.heading}><summary>{section.heading}</summary><p>{section.body}</p></details>)}</>}
            </div>}
          </div>
          <aside>
            <h3>¿Cómo solicitar este servicio?</h3>
            <ol>
              <li>
                <span>01</span>
                <p>
                  <strong>Contáctanos</strong>
                  Indica el servicio que necesitas.
                </p>
              </li>
              <li>
                <span>02</span>
                <p>
                  <strong>Coordina tu horario</strong>
                  Confirmaremos fecha y preparación.
                </p>
              </li>
              <li>
                <span>03</span>
                <p>
                  <strong>Visita nuestra sede</strong>
                  Te esperamos en San Vicente de Cañete.
                </p>
              </li>
            </ol>
            <a href="https://wa.me/51922713812">Consultar por WhatsApp →</a>
          </aside>
        </div>
      </section>
      <section className="related-services">
        <div className="container">
          <span className="eyebrow">También puede interesarte</span>
          <div>
            {group.items
              .filter((service) => service.slug !== item.slug)
              .slice(0, 4)
              .map((service) => (
                <Link
                  key={service.slug}
                  to={`/servicios/${group.category}/${service.slug}`}
                >
                  <span>{group.title}</span>
                  <strong>{service.title}</strong>
                  <small>Conocer servicio →</small>
                </Link>
              ))}
          </div>
        </div>
      </section>
      <Callout />
    </PageShell>
  )
}

export function ServicesPage() {
  const services = [
    [
      "especialidades",
      "Especialidades médicas",
      "Medicina general, ginecología, cardiología, neurología, psiquiatría, traumatología, medicina interna y psicología.",
      "/images/approved/clinic-hero.webp",
    ],
    [
      "laboratorio-clinico",
      "Laboratorio clínico",
      "Hematología, bioquímica, inmunología, microbiología, hormonas, marcadores, perfiles y servicio a domicilio.",
      "/images/approved/lab.webp",
    ],
    [
      "diagnostico",
      "Diagnóstico y exámenes",
      "Ecografía color 6D, radiografía digital, electrocardiograma, audiometría y espirometría.",
      "/images/approved/facilities.webp",
    ],
    [
      "odontologia",
      "Odontología",
      "Extracciones, restauraciones, prótesis, puentes, ortodoncia, endodoncia y cuidado preventivo.",
      "/images/approved/dental-profilaxis.webp",
    ],
  ]

  return (
    <PageShell>
      <section className="directory-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <strong>Servicios</strong>
          </div>
          <span className="eyebrow">Directorio médico</span>
          <h1>Un policlínico, todas las soluciones para cuidarte.</h1>
          <p>
            Explora nuestras áreas de atención y encuentra información detallada
            sobre especialidades, pruebas, exámenes y tratamientos.
          </p>
        </div>
      </section>
      <section className="section service-directory">
        <div className="container directory-grid">
          {services.map(([slug, title, text, image], index) => (
            <Link
              to={`/servicios/${slug}`}
              className="directory-card"
              key={slug}
            >
              <div>
                <img src={image} alt={title} />
                <span>0{index + 1}</span>
              </div>
              <h2>{title}</h2>
              <p>{text}</p>
              <strong>Ver información completa →</strong>
            </Link>
          ))}
          <Link
            to="/salud-ocupacional"
            className="directory-card corporate-card"
          >
            <div>
              <img src="/images/approved/occupational.webp" alt="Salud ocupacional" />
              <span>05</span>
            </div>
            <h2>Salud ocupacional</h2>
            <p>
              Evaluaciones laborales, pruebas funcionales, laboratorio,
              certificados y gestión digital para empresas.
            </p>
            <strong>Conocer soluciones corporativas →</strong>
          </Link>
        </div>
      </section>
      <Callout />
    </PageShell>
  )
}

export function AboutPage() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("visible"),
        ),
      { threshold: 0.1 },
    )
    document.querySelectorAll(".ab-reveal").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <PageShell>
      {/* ── HERO ───────────────────────────────────── */}
      <section className="ab-hero">
        <img
          className="ab-hero-bg"
          src="/images/approved/clinic-hero.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="ab-hero-overlay" />
        <div className="ab-hero-dots" aria-hidden="true" />
        <div className="ab-hero-ring" aria-hidden="true" />
        <div className="container ab-hero-body">
          <div className="breadcrumbs ab-breadcrumbs ab-reveal">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <strong>Nosotros</strong>
          </div>
          <div className="ab-hero-text ab-reveal" style={{ transitionDelay: "0.1s" }}>
            <span className="eyebrow ab-eyebrow-glow">¿Quiénes somos?</span>
            <h1>
              Especialistas en salud al servicio de{" "}
              <em className="ab-em-gold">Cañete</em>.
            </h1>
            <p>
              Desde nuestros inicios perseguimos un objetivo altruista: valorar
              la vida y brindar los mejores servicios de salud a precios
              accesibles. Hoy somos el centro médico privado de referencia en
              la provincia de Cañete.
            </p>
          </div>
          <AboutCounters />
        </div>
      </section>

      {/* ── MISIÓN / VISIÓN / COMPROMISO ──────────── */}
      <section className="ab-mvv ab-mvv-refined">
        <div className="container">
          <div className="ab-section-label ab-reveal">
            <span className="eyebrow">Nuestra esencia</span>
            <h2>Ciencia, ética y calidad humana.</h2>
            <p>
              Tres pilares que guían cada decisión clínica y cada interacción
              con nuestros pacientes y empresas aliadas.
            </p>
          </div>
          <div className="ab-mvv-grid">
            {(
              [
                {
                  accent: "navy",
                  img: "/images/approved/gallery-1.webp",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                    </svg>
                  ),
                  title: "Misión",
                  text: "Brindar atención médica eficaz y eficiente, basada en evidencia científica y ética, acompañando al paciente y su familia en cada etapa de su salud.",
                },
                {
                  accent: "cyan",
                  img: "/images/approved/gallery-2.webp",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ),
                  title: "Visión",
                  text: "Ser líderes en salud con atención centrada en el paciente y consolidarnos como el centro privado de referencia en la provincia de Cañete.",
                },
                {
                  accent: "gold",
                  img: "/images/approved/gallery-3.webp",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                    </svg>
                  ),
                  title: "Compromiso",
                  text: "Ofrecer atención integral, oportuna y accesible mediante procesos modernos, equipamiento calibrado y profesionales experimentados.",
                },
              ] as { accent: string; img: string; icon: ReactNode; title: string; text: string }[]
            ).map(({ accent, img, icon, title, text }, i) => (
              <div
                className={`ab-mvv-card ab-mvv-${accent} ab-reveal`}
                style={{ transitionDelay: `${i * 0.14}s` }}
                key={title}
              >
                <div className="ab-mvv-img-wrap">
                  <img src={img} alt="" aria-hidden="true" />
                  <div className="ab-mvv-grad" />
                </div>
                <div className="ab-mvv-body">
                  <div className="ab-mvv-icon">{icon}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="ab-mvv-line" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAPACIDADES ───────────────────────────── */}
      <section className="ab-capabilities">
        <div className="container ab-capabilities-grid">
          <div className="ab-cap-visual ab-reveal">
            <div className="ab-cap-img-wrap">
              <img src="/images/approved/occupational.webp" alt="Tecnología médica en uso" />
            </div>
            <div className="ab-cap-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
              <span>
                Resultados<br />
                <strong>Accesos digitales</strong>
              </span>
            </div>
            <div className="ab-cap-img-deco" aria-hidden="true" />
          </div>
          <div className="ab-cap-copy">
            <div className="ab-reveal">
              <span className="eyebrow">Experiencia y tecnología</span>
              <h2>Una atención eficiente, integral y oportuna.</h2>
              <p>
                La experiencia acumulada nos permite adaptar nuestros
                conocimientos a las necesidades de cada cliente. Las entregas
                de resultados son rápidas y eficaces gracias a nuestro
                software de gestión digital.
              </p>
            </div>
            <div className="ab-cap-features">
              {(
                [
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                      </svg>
                    ),
                    title: "Software optimizado",
                    text: "Procesos digitales que agilizan la gestión y entrega de resultados médicos en tiempo récord.",
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    ),
                    title: "Historia médica digital",
                    text: "Información clínica organizada para el seguimiento personalizado de cada paciente.",
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    ),
                    title: "Historial médico online",
                    text: "Acceso seguro y práctico a su información clínica desde cualquier dispositivo, en cualquier momento.",
                  },
                ] as { icon: ReactNode; title: string; text: string }[]
              ).map(({ icon, title, text }, i) => (
                <div
                  className="ab-cap-feature ab-reveal"
                  style={{ transitionDelay: `${0.1 + i * 0.12}s` }}
                  key={title}
                >
                  <div className="ab-cap-feature-icon">{icon}</div>
                  <div>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICIOS ─────────────────────────────── */}
      <section className="ab-services">
        <div className="ab-services-bg-pattern" aria-hidden="true" />
        <div className="container">
          <div className="ab-services-header ab-reveal">
            <span className="eyebrow">Atención integral</span>
            <h2>Todo lo que necesitas bajo un mismo techo.</h2>
            <p>
              Tres líneas de servicio que cubren la salud laboral, clínica y
              diagnóstica con la más alta calidad.
            </p>
          </div>
          <div className="ab-services-grid">
            {(
              [
                {
                  num: "01",
                  title: "Salud Ocupacional",
                  text: "Exámenes pre-empleo, periódicos y de retiro. Evaluación de aptitud y seguimiento normativo con resultados digitales en tiempo récord.",
                  img: "/images/approved/spirometry.webp",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 7V5a2 2 0 0 0-4 0v2M8 7V5a2 2 0 0 0-4 0v2M2 13h20" />
                    </svg>
                  ),
                  tags: ["Pre-empleo", "Periódicos", "Retiro"],
                },
                {
                  num: "02",
                  title: "Salud Asistencial",
                  text: "Consultas especializadas, diagnóstico y tratamiento integral para pacientes de todas las edades con tecnología de vanguardia.",
                  img: "/images/approved/surgeon-office.webp",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                  ),
                  tags: ["Especialidades médicas", "Ecografía", "Cardiología"],
                },
                {
                  num: "03",
                  title: "Laboratorio Clínico",
                  text: "Análisis bioquímicos, hematológicos y microbiológicos con resultados precisos que respaldan las decisiones médicas.",
                  img: "/images/approved/home-carousel-laboratory.webp",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <path d="M9 3l-1 8.5C7.5 14 9.5 17 12 17s4.5-3 3.5-5.5L14 3" />
                      <path d="M9 3h6M7 10.5h10" />
                    </svg>
                  ),
                  tags: ["Bioquímica", "Hematología", "Microbiología"],
                },
              ] as {
                num: string
                title: string
                text: string
                img: string
                icon: ReactNode
                tags: string[]
              }[]
            ).map(({ num, title, text, img, icon, tags }, i) => (
              <div
                className="ab-service-card ab-reveal"
                style={{ transitionDelay: `${i * 0.14}s` }}
                key={num}
              >
                <div className="ab-service-bg">
                  <img src={img} alt="" aria-hidden="true" />
                  <div className="ab-service-overlay" />
                </div>
                <div className="ab-service-body">
                  <div className="ab-service-top">
                    <span className="ab-service-num">{num}</span>
                    <div className="ab-service-icon">{icon}</div>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="ab-service-tags">
                    {tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIRECCIÓN MÉDICA ──────────────────────── */}
      <section className="ab-leadership">
        <div className="container ab-leadership-grid">
          <div className="ab-leadership-visual ab-reveal">
            <img src="/images/approved/doctor-1.webp" alt="Dr. Rolando Pérez Vicente" />
            <div className="ab-leadership-img-grad" aria-hidden="true" />
            <div className="ab-leadership-badge ab-badge-pulse">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
              </svg>
              <span>
                Director<br />
                <strong>Médico</strong>
              </span>
            </div>
          </div>
          <div className="ab-leadership-copy ab-reveal" style={{ transitionDelay: "0.18s" }}>
            <span className="eyebrow">Dirección médica</span>
            <h2>Dr. Rolando Pérez Vicente</h2>
            <div className="ab-leadership-creds">
              {["CMP 65045", "RNA A08710", "CTMP 6453"].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <p>
              Su liderazgo acompaña un modelo de atención que combina
              experiencia clínica, accesibilidad, innovación tecnológica y una
              relación cercana con la comunidad de Cañete.
            </p>
            <p>
              Bajo su dirección el Policlínico San Vicente se consolida como
              el referente médico privado de la provincia, ofreciendo atención
              de calidad con valores humanos.
            </p>
            <div className="ab-leadership-features">
              {[
                "Experiencia al servicio de tu salud",
                "Especialista en salud ocupacional",
                "Compromiso con la comunidad de Cañete",
              ].map((f) => (
                <div className="ab-leadership-feat" key={f}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <Link className="btn btn-primary" to="/contacto">
              Contactar al policlínico →
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export function LegalPage() {
  const { legalId } = useParams()
  const content = legalId
    ? legalContent[(legalId as keyof typeof legalContent)]
    : undefined

  if (!content) return <NotFoundPage />

  return (
    <PageShell className="legal-page">
      <section className="directory-hero legal-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <strong>{content.title}</strong>
          </div>
          <span className="eyebrow">{content.eyebrow}</span>
          <h1>{content.title}</h1>
          <p>{content.intro}</p>
          <p className="legal-updated">Última actualización: <time dateTime="2026-10-29">{legalIdentity.updated}</time></p>
          <nav className="legal-pages-nav" aria-label="Páginas legales">
            {Object.entries(legalContent).map(([id, document])=><Link key={id} to={`/legal/${id}`} aria-current={id===legalId?'page':undefined}>{document.title}</Link>)}
          </nav>
        </div>
      </section>
      <section className="section legal-section">
        <div className="container legal-grid">
          <nav className="legal-index" aria-label="Contenido de esta página">
            <h2>En esta página</h2>
            <ol>{content.sections.map((section,index)=><li key={section.title}><a href={`#legal-${index+1}`}>{section.title}</a></li>)}</ol>
          </nav>
          {content.sections.map(({title,paragraphs,items}, index) => (
            <article key={title} id={`legal-${index+1}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{title}</h2>
              {items && <ul>{items.map(text=><li key={text}>{text}</li>)}</ul>}
              {paragraphs?.map(text=><p key={text}>{text}</p>)}
            </article>
          ))}
          <aside className="legal-sources" aria-labelledby="legal-sources-title">
            <h2 id="legal-sources-title">Base legal y fuentes oficiales</h2>
            <ul>{content.sources.map(source=><li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.title}<span className="legal-external"> ↗</span></a></li>)}</ul>
          </aside>
          <aside className="legal-contact" aria-label="Contacto sobre información legal">
            <h2>Contacto institucional</h2>
            <p>{legalIdentity.name} · RUC {legalIdentity.ruc}</p>
            <p>{legalIdentity.address}</p>
            <a href={`mailto:${legalIdentity.email}`}>{legalIdentity.email}</a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp: {legalIdentity.whatsapp}</a>
          </aside>
        </div>
      </section>
    </PageShell>
  )
}

const documentGroups = [
  {
    title: "Acreditación en Cañete",
    sections: [
      {
        title: "Salud Ocupacional 2024",
        items: [
          {
            label: "DIRESA en Salud Ocupacional — Vig. 2023–2024",
            href: "http://www.digesa.minsa.gob.pe/DSO/Relacion-de-Acreditacion-en-Servicios-de-SSO.asp",
          },
          {
            label: "DIRESA en Salud Ocupacional — Vig. 2023–2024",
            href: "/documents/acreditacion-2023-2024.pdf",
          },
          {
            label: "DIRESA en Salud Ocupacional — Vig. 2023–2024",
            href: "https://drive.google.com/file/d/1cG_bNa0DxPgUtECe2tL_aVoPcXydINJx/view?usp=sharing",
          },
        ],
      },
      {
        title: "Salud Ocupacional en Cañete hasta 2023",
        items: [
          {
            label: "DIGESA en Salud Ocupacional — Vig. 2022–2023",
            href: "/documents/acreditacion-2022-2023.pdf",
          },
          {
            label: "DIGESA en Salud Ocupacional — Vig. 2020–2021",
            href: "http://www.digesa.minsa.gob.pe/Expedientes/BusquedaSSO.aspx",
          },
          {
            label: "DIRESA en Salud Ocupacional — Vig. 2019 · RE-792-2019",
            href: "/documents/acreditacion-2019-2020.pdf",
          },
          {
            label: "DIGESA en Salud Ocupacional — Vig. 2018 · RE-078-2018",
            href: "/documents/resolucion-078-2018.pdf",
          },
          {
            label:
              "Listado de acreditación DIGESA–DIRESA · Resolución 792-2019",
            href: "http://www.digesa.minsa.gob.pe/DSO/Relacion-de-Acreditacion-en-Servicios-de-SSO.asp",
          },
          {
            label: "Listado de acreditación DIGESA · Resolución 078-2018",
            href: "http://www.digesa.minsa.gob.pe/Expedientes/BusquedaSSO.aspx",
          },
        ],
      },
    ],
  },
  {
    title: "Homologación Corporación Holdepe",
    sections: [
      {
        title: "Homologación Corporación Holdepe",
        items: [
          {
            label: "Acreditación 2019",
            href: "/images/originales/7eec5a783d1f4dd1b19362240128353716fc7fd4a1c91ffd4e49cb3c45785348.jpeg",
          },
          {
            label: "Acreditación 2018",
            href: "/images/originales/5ee62ba6254a36ff43a518543ef97baea6a25669684a9258f0cbe3cbbaced49e.jpeg",
          },
        ],
      },
    ],
  },
  {
    title: "Municipales",
    sections: [
      {
        title: "Documentos municipales",
        items: [
          {
            label: "Defensa Civil",
            href: "https://drive.google.com/file/d/1aBMPHymwakgE89pv9HB8BHUeCX8EYPUE/view?usp=sharing",
          },
          {
            label: "Permiso de Funcionamiento",
            href: "https://drive.google.com/file/d/1sA8zoUjTnogXOYQ1x25S68tzajzPiOQ5/view?usp=sharing",
          },
        ],
      },
    ],
  },
  {
    title: "SUSALUD",
    sections: [
      {
        title: "Registro de servicios acreditados",
        items: [
          {
            label:
              "Listado de Servicios de Salud Ocupacional acreditados por DIGESAs/GERESAs — Vigentes",
            href: "/documents/constancia-registro.pdf",
          },
        ],
      },
    ],
  },
  {
    title: "IPRESS",
    sections: [
      {
        title: "Registro RENIPRESS",
        items: [
          {
            label: "RENIPRESS Policlínico San Vicente Cañete E.I.R.L.",
            href: "http://app20.susalud.gob.pe:8080/registro-renipress-webapp/ipress.htm?action=mostrarVer&idipress=00012325#no-back-button",
          },
        ],
      },
    ],
  },
  {
    title: "Normativa legal SUNAFIL",
    sections: [
      {
        title: "Normativa de cumplimiento",
        items: [
          {
            label: "Seguridad y Salud en el Trabajo",
            href: "https://www.gob.pe/sunafil",
          },
        ],
      },
    ],
  },
]

const accreditationVisuals = [
  {
    image:
      "/images/apoyo/microscopia.webp",
    tone: "cyan",
    label: "Registro sanitario",
  },
  {
    image:
      "/images/rediseno/ecografia-estudio.webp",
    tone: "blue",
    label: "Homologación empresarial",
  },
  {
    image: "/images/approved/facilities.webp",
    tone: "gold",
    label: "Seguridad de instalaciones",
  },
  {
    image:
      "/images/rediseno/odontologia-atencion.webp",
    tone: "violet",
    label: "Supervisión en salud",
  },
  {
    image:
      "/images/rediseno/cuidado-paciente.webp",
    tone: "cyan",
    label: "Registro institucional",
  },
  {
    image:
      "/images/rediseno/ocupacional-equipo.webp",
    tone: "blue",
    label: "Cumplimiento laboral",
  },
] as const

function AccreditationIcon({ index }: { index: number }) {
  const paths: ReactNode[] = [
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>,
    <>
      <circle cx="12" cy="8" r="5" />
      <path d="m9 13-2 9 5-3 5 3-2-9" />
    </>,
    <>
      <path d="M3 11 12 3l9 8M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </>,
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>,
    <>
      <rect x="3" y="5" width="18" height="15" rx="2" />
      <path d="M7 9h4M7 13h10M7 17h7M16 8l2 2" />
    </>,
    <>
      <path d="M4 21V10M10 21V4M16 21v-7M22 21H2" />
      <path d="m4 7 6-5 6 8 5-5" />
    </>,
  ]

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {paths[index] ?? paths[0]}
    </svg>
  )
}

export function DocumentsPage() {
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible")
        }),
      { threshold: 0.1 },
    )
    document
      .querySelectorAll(".accred-reveal")
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <PageShell>
      <section className="accred-hero">
        <img
          className="accred-hero-image"
          src="/images/rediseno/consulta-general.webp"
          alt="Gestión documental y acreditaciones médicas"
        />
        <div className="accred-hero-overlay" />
        <div className="accred-grid-lines" aria-hidden="true" />
        <div className="accred-seal" aria-hidden="true">
          <span>
            <AccreditationIcon index={0} />
          </span>
        </div>
        <div className="container accred-hero-content">
          <div className="breadcrumbs accred-breadcrumbs accred-reveal">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <strong>Empresas</strong>
            <span>/</span>
            <strong>Acreditaciones</strong>
          </div>
          <span className="accred-status accred-reveal">
            <i />
            Centro documental verificable
          </span>
          <h1 className="accred-reveal">
            Cumplimiento que respalda cada{" "}
            <em>decisión empresarial.</em>
          </h1>
          <p className="accred-reveal">
            Consulta acreditaciones, registros, homologaciones y normativa
            vinculada a nuestros servicios de salud ocupacional, organizada
            para procesos de contratación y auditoría.
          </p>
          <div className="accred-actions accred-reveal">
            <a className="btn accred-primary-button" href="#documentos-oficiales">
              Explorar documentos
              <span>↓</span>
            </a>
          </div>
          <div className="accred-metrics accred-reveal">
            {[
              ["06", "Categorías documentales"],
              ["16", "Enlaces verificables"],
              ["10+", "Años acreditados"],
              ["B2B", "Soporte para auditorías"],
            ].map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="accred-documents" id="documentos-oficiales">
        <div className="container">
          <div className="accred-heading accred-reveal">
            <div>
              <span className="eyebrow">Documentación oficial</span>
              <h2>Transparencia organizada para tu empresa.</h2>
            </div>
            <p>
              Abre cada categoría para acceder a sus fuentes institucionales.
              Los enlaces se muestran según la información pública disponible.
            </p>
          </div>
          <div className="accred-card-grid">
            {documentGroups.map((group, index) => {
              const visual = accreditationVisuals[index]
              const totalDocuments = group.sections.reduce(
                (total, section) => total + section.items.length,
                0,
              )
              return (
                <details
                  className={`accred-card accred-card-${visual.tone} accred-reveal`}
                  style={{ transitionDelay: `${(index % 3) * 75}ms` }}
                  key={group.title}
                  open={index === 0}
                >
                  <summary>
                    <span className="accred-card-visual">
                      <img src={visual.image} alt="" aria-hidden="true" />
                      <span className="accred-card-overlay" />
                      <span className="accred-card-icon">
                        <AccreditationIcon index={index} />
                      </span>
                      <span className="accred-card-count">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span className="accred-card-title">
                      <small>{visual.label}</small>
                      <strong>{group.title}</strong>
                      <span>
                        {totalDocuments}{" "}
                        {totalDocuments === 1 ? "documento" : "documentos"}
                      </span>
                    </span>
                    <span className="accred-card-toggle">
                      <i />
                      Ver documentos
                      <b>+</b>
                    </span>
                  </summary>
                  <div className="accred-card-detail">
                    {group.sections.map((section) => (
                      <div className="accred-subgroup" key={section.title}>
                        <h3>{section.title}</h3>
                        <div>
                          {section.items.map((item) => (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noreferrer"
                              key={`${item.label}-${item.href}`}
                            >
                              <span className="accred-link-icon">
                                <svg
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                >
                                  <path d="M14 3h7v7M10 14 21 3" />
                                  <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
                                </svg>
                              </span>
                              <span>
                                <strong>{item.label}</strong>
                                <small>Abrir documento oficial</small>
                              </span>
                              <span className="accred-link-arrow">↗</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
              )
            })}
          </div>
        </div>
      </section>

      <section className="facility-contact-strip" id="solicitar-acreditacion" aria-label="Contactos para consultas y citas"><div className="container"><ConnectedForm /></div></section>
    </PageShell>
  )
}

type FacilityIconName =
  | "heart"
  | "care"
  | "lab"
  | "imaging"
  | "sample"
  | "team"
  | "doctor"
  | "office"
  | "lungs"

const facilityIconPaths: Record<FacilityIconName, ReactNode> = {
  heart: (
    <>
      <path d="M3 12h4l2-5 4 10 2-5h6" />
      <path d="M19 5a5 5 0 0 0-7 1 5 5 0 0 0-8 6c1 4 8 9 8 9s7-5 8-9c.6-2.6-.4-5.3-1-7Z" />
    </>
  ),
  care: (
    <>
      <path d="M12 21s-7-4.4-7-11a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 6.6-7 11-7 11Z" />
      <path d="M9 11h6M12 8v6" />
    </>
  ),
  lab: (
    <>
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />
      <path d="M8 15h8" />
    </>
  ),
  imaging: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 21h8M12 18v3M7 11c2-4 8-4 10 0-2 4-8 4-10 0Z" />
    </>
  ),
  sample: (
    <>
      <path d="M8 2h8v5l3 5a7 7 0 1 1-14 0l3-5V2Z" />
      <path d="M8 7h8M7 14h10" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2" />
      <path d="M3 21a6 6 0 0 1 12 0M15 15a5 5 0 0 1 6 5" />
    </>
  ),
  doctor: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0M9 15l3 3 3-3" />
    </>
  ),
  office: (
    <>
      <path d="M3 11 12 3l9 8M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  lungs: (
    <>
      <path d="M12 3v9M12 12c-2-4-7-5-8-1-1 5 3 9 8 9M12 12c2-4 7-5 8-1 1 5-3 9-8 9" />
      <path d="M8 4h8" />
    </>
  ),
}

function FacilityIcon({ name }: { name: FacilityIconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {facilityIconPaths[name]}
    </svg>
  )
}

const facilities = [
  {
    image: "gallery-1.jpg",
    title: "Electrocardiograma",
    category: "Diagnóstico cardiovascular",
    description:
      "Ambiente equipado para registrar la actividad eléctrica del corazón con privacidad y atención profesional.",
    icon: "heart" as FacilityIconName,
  },
  {
    image: "gallery-2.jpg",
    title: "Salud asistencial",
    category: "Atención integral",
    description:
      "Espacios preparados para evaluaciones médicas cercanas, seguras y adaptadas a cada paciente.",
    icon: "care" as FacilityIconName,
  },
  {
    image: "gallery-3.jpg",
    title: "Laboratorio clínico",
    category: "Análisis y resultados",
    description:
      "Área organizada para procesar pruebas clínicas bajo protocolos de precisión y confidencialidad.",
    icon: "lab" as FacilityIconName,
  },
  {
    image: "occupational.jpg",
    title: "Ecografía",
    category: "Imágenes diagnósticas",
    description:
      "Equipamiento de apoyo diagnóstico para estudios ecográficos y evaluaciones personalizadas.",
    icon: "imaging" as FacilityIconName,
  },
  {
    image: "laboratory-samples.jpg",
    title: "Toma de muestras",
    category: "Atención de laboratorio",
    description:
      "Ambiente dedicado a la obtención segura de muestras, con procesos ágiles y personal capacitado.",
    icon: "sample" as FacilityIconName,
  },
  {
    image: "nursing-team.jpg",
    title: "Equipo de enfermería",
    category: "Calidad humana",
    description:
      "Profesionales que acompañan cada procedimiento con calidez, orientación y cuidado constante.",
    icon: "team" as FacilityIconName,
  },
  {
    image: "clinic-hero.jpg",
    title: "Medicina general",
    category: "Primera atención",
    description:
      "Consultorios funcionales para chequeos preventivos, diagnóstico inicial y seguimiento médico.",
    icon: "doctor" as FacilityIconName,
  },
  {
    image: "surgeon-office.jpg",
    title: "Consultorio médico",
    category: "Atención especializada",
    description:
      "Un entorno privado y ordenado para conversar, evaluar y definir el mejor plan de atención.",
    icon: "office" as FacilityIconName,
  },
  {
    image: "spirometry.jpg",
    title: "Espirometría",
    category: "Función respiratoria",
    description:
      "Área destinada a medir la capacidad pulmonar y complementar evaluaciones clínicas y ocupacionales.",
    icon: "lungs" as FacilityIconName,
  },
]

export function GalleryPage() {
  const [selectedFacility, setSelectedFacility] = useState<
    (typeof facilities)[number] | null
  >(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible")
        }),
      { threshold: 0.1 },
    )
    document
      .querySelectorAll(".facility-reveal")
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedFacility) return
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedFacility(null)
    }
    document.body.classList.add("modal-open")
    window.addEventListener("keydown", close)
    return () => {
      document.body.classList.remove("modal-open")
      window.removeEventListener("keydown", close)
    }
  }, [selectedFacility])

  return (
    <PageShell>
      <section className="facility-hero">
        <img
          className="facility-hero-image"
          src="/images/approved/clinic-hero.webp"
          alt="Instalaciones del Policlínico San Vicente"
        />
        <div className="facility-hero-overlay" />
        <div className="facility-orbit facility-orbit-one" aria-hidden="true" />
        <div className="facility-orbit facility-orbit-two" aria-hidden="true" />
        <div className="container facility-hero-content">
          <div className="breadcrumbs facility-breadcrumbs facility-reveal">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <strong>Instalaciones</strong>
          </div>
          <span className="facility-status facility-reveal">
            <i />
            Conoce nuestra sede en San Vicente de Cañete
          </span>
          <h1 className="facility-reveal">
            Espacios preparados para cuidarte con{" "}
            <em>confianza.</em>
          </h1>
          <p className="facility-reveal">
            Recorre nuestros ambientes médicos, áreas diagnósticas y espacios
            de atención. Cada zona está organizada para ofrecer seguridad,
            privacidad y una experiencia cercana.
          </p>
          <div className="facility-actions facility-reveal">
            <a className="btn facility-primary-button" href="#recorrido">
              Explorar instalaciones
              <span>↓</span>
            </a>
            <a href="#coordinar-visita">Coordinar una visita o cita →</a>
          </div>
          <div className="facility-metrics facility-reveal">
            {[
              ["09", "Ambientes destacados"],
              ["25+", "Especialidades"],
              ["Digital", "Equipamiento y resultados"],
              ["6 días", "Atención semanal"],
            ].map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="facility-tour" id="recorrido">
        <div className="container">
          <div className="facility-heading facility-reveal">
            <div>
              <span className="eyebrow">Recorrido por nuestra sede</span>
              <h2>Un ambiente para cada necesidad de salud.</h2>
            </div>
            <p>
              No son solo fotografías: conoce qué sucede en cada espacio y cómo
              contribuye a una atención médica integral, segura y eficiente.
            </p>
          </div>
          <div className="facility-grid">
            {facilities.map((facility, index) => (
              <button
                className={`facility-card facility-card-${index + 1} facility-reveal`}
                type="button"
                onClick={() => setSelectedFacility(facility)}
                style={{ transitionDelay: `${(index % 3) * 70}ms` }}
                key={facility.image}
              >
                <img
                  src={`/images/approved/${facility.image}`}
                  alt={facility.title}
                />
                <span className="facility-card-overlay" />
                <span className="facility-card-shine" aria-hidden="true" />
                <span className="facility-card-top">
                  <span className="facility-card-icon">
                    <FacilityIcon name={facility.icon} />
                  </span>
                  <span className="facility-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="facility-card-content">
                  <small>{facility.category}</small>
                  <strong>{facility.title}</strong>
                  <span>{facility.description}</span>
                  <b>
                    Explorar ambiente <span>↗</span>
                  </b>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="facility-contact-strip" id="coordinar-visita" aria-label="Contactos para consultas y citas">
        <div className="container"><ConnectedForm /></div>
      </section>

      {selectedFacility && (
        <div
          className="facility-lightbox-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedFacility(null)
          }}
        >
          <section
            className="facility-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="facility-lightbox-title"
          >
            <button
              className="facility-lightbox-close"
              type="button"
              onClick={() => setSelectedFacility(null)}
              aria-label="Cerrar imagen"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
            <div className="facility-lightbox-image">
              <img
                src={`/images/approved/${selectedFacility.image}`}
                alt={selectedFacility.title}
              />
              <div />
            </div>
            <div className="facility-lightbox-content">
              <span className="facility-lightbox-icon">
                <FacilityIcon name={selectedFacility.icon} />
              </span>
              <small>{selectedFacility.category}</small>
              <h2 id="facility-lightbox-title">{selectedFacility.title}</h2>
              <p>{selectedFacility.description}</p>
              <div>
                <span>
                  <b>Privacidad</b>
                  Ambientes pensados para tu comodidad
                </span>
                <span>
                  <b>Atención profesional</b>
                  Personal preparado para orientarte
                </span>
              </div>
              <a
                className="btn btn-primary"
                href="#coordinar-visita"
                onClick={() => setSelectedFacility(null)}
              >
                Coordinar atención →
              </a>
            </div>
          </section>
        </div>
      )}
    </PageShell>
  )
}

type ContactPageIconName = "briefcase" | "calendar" | "clock" | "location" | "mail" | "phone" | "shield" | "stethoscope" | "user" | "whatsapp"

const contactPageIconPaths: Record<ContactPageIconName, ReactNode> = {
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  location: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L9 10.8a16 16 0 0 0 4.2 4.2l1.2-1.2a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-5" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M6 3v6a4 4 0 0 0 8 0V3M4 3h4M12 3h4M10 13v2a5 5 0 0 0 10 0v-1" />
      <circle cx="20" cy="12" r="2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 21l1.7-4.7a8.5 8.5 0 1 1 15.8-4.6Z" />
      <path d="M8.3 7.8c.4 4 3.3 7 7.4 7.7l1.2-1.8-2.4-1.2-1.1 1c-1.7-.7-2.9-1.9-3.6-3.5l.9-1.1-1.1-2.4-1.3 1.3Z" />
    </>
  ),
}

function ContactPageIcon({ name }: { name: ContactPageIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {contactPageIconPaths[name]}
    </svg>
  )
}

export function ContactPage() {
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible")
        }),
      { threshold: 0.1 },
    )
    document
      .querySelectorAll(".contact-pro-reveal")
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <PageShell>
      <section className="contact-pro-hero">
        <img
          className="contact-pro-hero-image"
          src="/images/approved/home-carousel-assistance.webp"
          alt="Atención del Policlínico San Vicente"
        />
        <div className="contact-pro-hero-overlay" />
        <div className="contact-pro-orbit contact-pro-orbit-one" aria-hidden="true" />
        <div className="contact-pro-orbit contact-pro-orbit-two" aria-hidden="true" />
        <div className="container contact-pro-hero-content">
          <div className="breadcrumbs contact-pro-breadcrumbs contact-pro-reveal">
            <Link to="/">Inicio</Link>
            <span>/</span>
            <strong>Contacto</strong>
          </div>
          <span className="contact-pro-status contact-pro-reveal">
            <i />
            Canales oficiales de atención
          </span>
          <h1 className="contact-pro-reveal">
            Hablemos. Estamos listos para{" "}
            <em>ayudarte.</em>
          </h1>
          <p className="contact-pro-reveal">
            Coordina consultas médicas, laboratorio, exámenes o servicios para
            empresas desde el canal que prefieras. Nuestro equipo te orientará
            de forma clara y personalizada.
          </p>
          <div className="contact-pro-actions contact-pro-reveal">
            <a className="btn contact-pro-primary" href="#cita">
              Solicitar una cita
              <span>→</span>
            </a>
            <a href="#canales-contacto">Ver todos los contactos ↓</a>
          </div>
          <div className="contact-pro-metrics contact-pro-reveal">
            {[
              ["6 días", "Atención semanal"],
              ["7:00", "Inicio de atención"],
              ["04", "Líneas oficiales"],
              ["Cañete", "Sede principal"],
            ].map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section contact-page contact-pro-page" id="cita">
        <div className="container contact-page-grid">
          <div className="contact-hub contact-pro-reveal">
            <div className="contact-hub-heading">
              <h2>Policlínico San Vicente</h2>
              <p>San Vicente de Cañete, Lima, Perú.</p>
            </div>
            <dl className="contact-simple-list">
              {[
                ["location", "Dirección", "Av. Mariscal Benavides N.° 138, San Vicente de Cañete", "https://www.google.com/maps/search/?api=1&query=Av.+Mariscal+Benavides+138,+San+Vicente+de+Cañete"],
                ["whatsapp", "Asistencial — Atenciones por especialidades", "922 713 812", "https://wa.me/51922713812"],
                ["briefcase", "Salud ocupacional — Administración", "972 806 213", "https://wa.me/51972806213"],
                ["briefcase", "Salud ocupacional — Área Comercial", "922 713 507", "https://wa.me/51922713507"],
                ["mail", "Correo electrónico", "policlinicosanvicente@hotmail.com", "mailto:policlinicosanvicente@hotmail.com"],
                ["clock", "Lunes a viernes", ATTENTION_HOURS.weekdays.replace("Lunes a viernes de ", ""), ""],
                ["clock", "Sábados", ATTENTION_HOURS.saturday.replace("Sábados de ", ""), ""],
              ].map(([icon,label,value,href])=><div key={label}>
                <span className="contact-simple-icon"><ContactPageIcon name={icon as "location"|"whatsapp"|"briefcase"|"phone"|"mail"|"clock"}/></span>
                <div><dt>{label}</dt><dd>{href?<a href={href} target={href.startsWith('https:')?'_blank':undefined} rel={href.startsWith('https:')?'noopener noreferrer':undefined}>{value}</a>:value}</dd></div>
              </div>)}
            </dl>
            <div className="contact-simple-actions">
              <a className="btn btn-primary" href="https://wa.me/51922713812" target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
              <a className="btn btn-secondary" href="tel:+51922713812">Llamar ahora</a>
              <a className="btn btn-secondary" href="https://www.google.com/maps/search/?api=1&query=Av.+Mariscal+Benavides+138,+San+Vicente+de+Cañete" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
            </div>
          </div>
          <aside className="contact-location-column" aria-label="Ubicación del policlínico">
            <div className="contact-location-heading"><span className="eyebrow">NUESTRA UBICACIÓN</span><h2>Encuéntranos en Cañete.</h2><p>Av. Mariscal Benavides N.° 138</p></div>
            <div className="contact-location-map">
              <iframe title="Ubicación del Policlínico San Vicente en Google Maps" src="https://www.google.com/maps?q=Av.+Mariscal+Benavides+138,+San+Vicente+de+Cañete,+Perú&output=embed" referrerPolicy="no-referrer" allowFullScreen />
            </div>
            <a className="contact-location-directions" href="https://www.google.com/maps/search/?api=1&query=Av.+Mariscal+Benavides+138,+San+Vicente+de+Cañete,+Perú" target="_blank" rel="noopener noreferrer">Abrir ruta en Google Maps <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </section>
    </PageShell>
  )
}

function Callout() {
  return (
    <section className="page-callout">
      <div className="container">
        <div>
          <span className="eyebrow">Tu salud es lo primero</span>
          <h2>¿Listo para coordinar tu atención?</h2>
          <p>
            Nuestro equipo te ayudará a elegir el servicio y horario más
            adecuado.
          </p>
        </div>
        <div>
          <Link className="btn btn-light" to="/contacto#cita">
            Solicitar una cita →
          </Link>
          <a href="https://wa.me/51922713812">WhatsApp: 922 713 812</a>
        </div>
      </div>
    </section>
  )
}

export function NotFoundPage() {
  return (
    <PageShell>
      <section className="not-found">
        <span>404</span>
        <h1>Esta página no está disponible.</h1>
        <p>
          Puedes volver al inicio o explorar nuestro directorio completo de
          servicios.
        </p>
        <div>
          <Link className="btn btn-primary" to="/">
            Volver al inicio
          </Link>
          <Link className="btn btn-secondary" to="/servicios">
            Ver servicios
          </Link>
        </div>
      </section>
    </PageShell>
  )
}
