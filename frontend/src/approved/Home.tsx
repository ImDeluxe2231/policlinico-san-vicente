import SocialNetworkLink, {OFFICIAL_SOCIAL_LINKS} from "./app/SocialNetworkLink"
import {ServiceDropdownItems, CompanyDropdownItems} from "./app/NavDropdownItems"
import { whatsappUrl, ATTENTION_HOURS } from "./contactConfig"
import ConnectedForm from "./ConnectedForm"
import { FormEvent, ReactNode, useEffect, useState } from "react"
import { serviceMenuGroups } from "./app/serviceCatalog"
import SiteFooter from "./app/SiteFooter"
import { useTheme } from "./app/useTheme"
import useNavigationDismiss from './useNavigationDismiss'

type IconName = "arrow" | "briefcase" | "calendar" | "check" | "chevron" | "clock" | "dental" | "facebook" | "heart" | "instagram" | "lab" | "linkedin" | "location" | "mail" | "menu" | "microscope" | "phone" | "play" | "pulse" | "radiology" | "shield" | "stethoscope" | "twitter" | "video" | "whatsapp" | "x" | "youtube"

const paths: Record<IconName, ReactNode> = {
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m8 10 4 4 4-4" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  dental: (
    <path d="M12 4c-3.5-3-8-1.3-8 3.2 0 2.8 1.4 4.7 2.1 7.8.5 2.2.9 5 2.7 5 1.5 0 1.4-4 3.2-4s1.7 4 3.2 4c1.8 0 2.2-2.8 2.7-5 .7-3.1 2.1-5 2.1-7.8C20 2.7 15.5 1 12 4Z" />
  ),
  facebook: (
    <path
      d="M14 8h3V4.2c-.5-.1-2.2-.2-4.1-.2C9 4 6.3 6.3 6.3 10.6V14H2v4.2h4.3V24h5.2v-5.8h4.1L16.3 14h-4.8v-3c0-1.2.3-2 2.5-2Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.7" r=".7" fill="currentColor" stroke="none" />
    </>
  ),
  lab: (
    <>
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
      <path d="M8 15h8" />
    </>
  ),
  linkedin: (
    <>
      <rect
        x="3"
        y="9"
        width="4"
        height="12"
        fill="currentColor"
        stroke="none"
      />
      <circle cx="5" cy="5" r="2" fill="currentColor" stroke="none" />
      <path
        d="M10 9h4v1.8c1-1.4 2.3-2.3 4.3-2.3 3 0 4.7 1.9 4.7 5.7V21h-4v-6.1c0-1.8-.7-3-2.3-3-1.8 0-2.7 1.2-2.7 3.4V21h-4V9Z"
        fill="currentColor"
        stroke="none"
      />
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
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  microscope: (
    <>
      <path d="m9 3 5 5M10 7l-3 3M14 4l-3 3M7 10a6 6 0 0 0 8 8M5 21h14M14 12a3 3 0 1 0 0 6M17 4l-2-2" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L9 10.8a16 16 0 0 0 4.2 4.2l1.2-1.2a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  ),
  play: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m10 8 6 4-6 4Z" />
    </>
  ),
  pulse: (
    <>
      <path d="M3 12h4l2-5 4 10 2-5h6" />
    </>
  ),
  radiology: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </>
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
  twitter: (
    <path
      d="M18.7 3H22l-7.2 8.2L23.3 21h-6.7l-5.2-6.8L5.5 21H2.2l7.7-8.8L1.7 3h6.9l4.7 6.2L18.7 3Zm-1.2 16h1.8L7.6 4.9h-2L17.5 19Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  video: (
    <>
      <rect x="3" y="5" width="13" height="14" rx="2" />
      <path d="m16 10 5-3v10l-5-3Z" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 21l1.7-4.7a8.5 8.5 0 1 1 15.8-4.6Z" />
      <path d="M8.3 7.8c.4 4 3.3 7 7.4 7.7l1.2-1.8-2.4-1.2-1.1 1c-1.7-.7-2.9-1.9-3.6-3.5l.9-1.1-1.1-2.4-1.3 1.3Z" />
    </>
  ),
  x: <path d="m6 6 12 12M18 6 6 18" />,
  youtube: (
    <>
      <path
        d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.6 4.6 12 4.6 12 4.6s-5.6 0-7.5.5a3 3 0 0 0-2.1 2.1C2 9.1 2 12 2 12s0 2.9.4 4.8a3 3 0 0 0 2.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.1c.4-1.9.4-4.8.4-4.8s0-2.9-.4-4.8Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="m10 15 5-3-5-3v6Z" fill="white" stroke="none" />
    </>
  ),
}

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function LinkButton({
  href,
  children,
  variant = "primary",
  icon = "arrow",
  external = false,
}: {
  href: string
  children: ReactNode
  variant?: "primary" | "secondary" | "light" | "ghost"
  icon?: IconName
  external?: boolean
}) {
  return (
    <a
      className={`btn btn-${variant}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
      <Icon name={icon} size={18} />
    </a>
  )
}

function SectionTitle({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string
  title: string
  text?: string
  light?: boolean
}) {
  return (
    <div className={`section-title reveal ${light ? "light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

const serviceGroups = {
  "Para ti": [
    {
      icon: "stethoscope" as IconName,
      title: "Consultas por especialidad",
      image: "/images/rediseno/consulta-general.webp",
      text: "Medicina general, ginecología, cardiología, neurología, psiquiatría, traumatología, medicina interna y psicología.",
    },
    {
      icon: "lab" as IconName,
      title: "Laboratorio clínico",
      image: "/images/rediseno/personal-laboratorio.webp",
      text: "Hematología, bioquímica, inmunología, microbiología, hormonas, perfiles, marcadores tumorales y más.",
    },
    {
      icon: "radiology" as IconName,
      title: "Diagnóstico por imágenes",
      image: "/images/rediseno/ecografia-consulta.webp",
      text: "Ecografía color 6D, radiografía digital, electrocardiograma y estudios con equipamiento moderno.",
    },
    {
      icon: "dental" as IconName,
      title: "Odontología",
      image: "/images/rediseno/dental-tratamiento.webp",
      text: "Extracciones, restauraciones, puentes fijos de porcelana y prótesis removibles o completas.",
    },
  ],
  Empresas: [
    {
      icon: "briefcase" as IconName,
      title: "Exámenes ocupacionales",
      image: "/images/rediseno/ocupacional-equipo.webp",
      text: "Evaluaciones de ingreso, periódicas y de retiro adaptadas al perfil de riesgo de cada empresa.",
    },
    {
      icon: "pulse" as IconName,
      title: "Pruebas funcionales",
      image: "/images/rediseno/evaluacion-pulmonar.webp",
      text: "Audiometría, espirometría, evaluación visual, psicosensometría y salud cardiovascular.",
    },
    {
      icon: "microscope" as IconName,
      title: "Control de riesgos",
      image: "/images/rediseno/laboratorio-muestras.webp",
      text: "Detección de drogas y alcohol, análisis clínicos, aptitud física y mental para el trabajo.",
    },
    {
      icon: "shield" as IconName,
      title: "Gestión digital",
      image: "/images/rediseno/resultados-digitales.webp",
      text: "Certificados digitalizados, estadísticas, seguimiento del paciente y resultados personalizados.",
    },
  ],
  "En casa": [
    {
      icon: "video" as IconName,
      title: "Consulta en línea",
      image: "/images/rediseno/acceso-digital.webp",
      text: "Atención médica accesible y confidencial, desde tu hogar u oficina y adaptada a tu horario.",
    },
    {
      icon: "lab" as IconName,
      title: "Toma de muestras",
      image: "/images/apoyo/muestras.webp",
      text: "Servicio de laboratorio a domicilio para mayor comodidad de pacientes y familias.",
    },
    {
      icon: "radiology" as IconName,
      title: "Radiografía móvil",
      image: "/images/approved/facilities.webp",
      text: "Toma de radiografía digital a domicilio con resultados óptimos y seguros.",
    },
    {
      icon: "calendar" as IconName,
      title: "Reserva coordinada",
      image: "/images/rediseno/domicilio-atencion.webp",
      text: "Cotiza y separa tu atención por nuestros canales sin desplazamientos innecesarios.",
    },
  ],
}

type ServiceSelection = {
  icon: IconName
  title: string
  text: string
  group: keyof typeof serviceGroups
}

const faqCategories = [
  {title:"Citas y atención",icon:"calendar" as IconName,items:[
    ["¿Cómo puedo coordinar una cita?","Escríbenos al WhatsApp asistencial 922 713 812 para consultas por especialidades o al WhatsApp de contacto 972 806 213 para recibir orientación. Indica qué servicio necesitas y el horario que prefieres; nuestro equipo confirmará la disponibilidad y los detalles de tu atención."],
    ["¿Cuál es el horario de atención?",`${ATTENTION_HOURS.summary} Confirma la disponibilidad del servicio al coordinar tu visita.`],
    ["¿Dónde se encuentra el policlínico?","Nos encontramos en Av. Mariscal Benavides N.° 138, San Vicente de Cañete, Lima. En la página de Contacto puedes consultar el mapa y abrir la ruta desde tu ubicación."],
    ["¿Puedo solicitar mi cita desde la página?","La coordinación se realiza directamente por WhatsApp o llamada. Los botones de contacto abren el canal de atención; el equipo del policlínico confirma contigo la fecha, el horario y el servicio. No necesitas completar formularios en la web."],
    ["¿Cómo consulto el costo o cambio mi horario?","Comunícate por el mismo canal con el que coordinaste tu atención e indica el servicio y la fecha prevista. El equipo te orientará sobre costos, disponibilidad y cambios de horario."]
  ]},
  {title:"Servicios médicos",icon:"stethoscope" as IconName,items:[
    ["¿Qué especialidades médicas ofrecen?","Contamos con Ginecología, Medicina General, Cardiología, Neurología, Psiquiatría, Traumatología, Medicina Interna y Psicología. Puedes revisar el directorio y consultar la disponibilidad del especialista por nuestros contactos."],
    ["¿Qué áreas de laboratorio puedo consultar?","El catálogo incluye Hematología, Bioquímica, Inmunología, Uroanálisis, Microbiología, Patología, Parasitología, Hormonas, Marcadores Tumorales y Perfiles, además de pruebas de diagnóstico de embarazo. Consulta el estudio específico con nuestro equipo."],
    ["¿Qué exámenes de diagnóstico realizan?","Puedes consultar por ecografía color 6D, radiografía digital, electrocardiograma, audiometría, espirometría y psicosensometría. La disponibilidad y las indicaciones se coordinan según el examen solicitado."],
    ["¿Ofrecen atención odontológica?","Sí. El consultorio dental ofrece extracciones, restauraciones con luz halógena, puentes fijos y prótesis removibles, parciales o completas. Consulta con el área dental la evaluación y el tratamiento que necesitas."],
    ["¿Hay atención a domicilio o consulta en línea?","Se publican servicios in house, toma de muestras y radiografía a domicilio, además de consulta en línea. Escríbenos para confirmar la cobertura, modalidad y disponibilidad de la atención que requieres."]
  ]},
  {title:"Para empresas",icon:"briefcase" as IconName,items:[
    ["¿Cómo solicito una cotización para mi empresa?","Contacta al Área Comercial de Salud Ocupacional al 922 713 507. Para coordinación administrativa, comunícate al 972 806 213. Indica el rubro de tu empresa, los puestos y la cantidad de colaboradores que necesitan atención; el equipo coordinará contigo los servicios y la propuesta."],
    ["¿Qué evaluaciones ocupacionales ofrecen?","Se ofrecen evaluaciones de ingreso, periódicas y de retiro, junto con pruebas funcionales y análisis según las necesidades de la empresa. El equipo define contigo la atención correspondiente a los puestos y riesgos indicados."],
    ["¿Puedo coordinar la atención de varios trabajadores?","Sí. El canal empresarial permite consultar la programación de grupos y coordinar fechas, cantidad de colaboradores y servicios requeridos. Confirma los detalles antes de enviar a tu equipo al policlínico."],
    ["¿Qué pruebas complementan la evaluación ocupacional?","La oferta publicada incluye audiometría, espirometría, evaluación visual, psicosensometría, evaluación cardiovascular, laboratorio y detección de drogas y alcohol. El contenido de cada evaluación se coordina con el equipo ocupacional."],
    ["¿Dónde reviso la documentación institucional?","En Documentos y Acreditaciones puedes consultar los archivos institucionales publicados. Para solicitar información o documentación relacionada con una contratación, comunícate con el área empresarial."]
  ]},
  {title:"Resultados y exámenes",icon:"lab" as IconName,items:[
    ["¿Cómo accedo a mis resultados?","Utiliza el acceso a Resultados online disponible en la web. Si necesitas orientación sobre el portal o tu acceso, comunícate con el equipo que coordinó tu atención al 922 713 812."],
    ["¿Las empresas pueden consultar resultados digitales?","El policlínico cuenta con gestión ocupacional digital, certificados y entrega de resultados para empresas. Coordina con el área de Salud Ocupacional el acceso y la modalidad de entrega correspondiente."],
    ["¿Cómo sé qué preparación requiere mi examen?","Al comunicarte, indica el nombre exacto del análisis o estudio. El equipo confirmará las instrucciones de preparación y toma de muestra correspondientes; no todas las pruebas requieren la misma preparación."],
    ["¿Cuándo estarán disponibles mis resultados?","El tiempo de entrega depende del análisis o examen. Confirma el plazo y el canal de entrega con el equipo al coordinar tu atención o realizar tu prueba."],
    ["¿Qué hago si no puedo ingresar al portal?","Comunícate con el servicio asistencial al 922 713 812 o por WhatsApp al 972 806 213 para recibir orientación. Por seguridad, no publiques tus claves ni resultados en redes sociales."]
  ]}
]

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  useNavigationDismiss(menuOpen,()=>setMenuOpen(false))
  const [openFaq, setOpenFaq] = useState(0)
  const [faqCategory, setFaqCategory] = useState(0)
  const [sent, setSent] = useState(false)
  const [selectedService, setSelectedService] =
    useState<ServiceSelection | null>(null)
  const [infoSent, setInfoSent] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = document.querySelectorAll('.home-page .reveal')
    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('visible'))
      return
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
    }), {threshold: 0.08})
    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('.home-page > section')]
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 20)
      const current = sections.filter(section => section.getBoundingClientRect().top <= 160).at(-1)
      const area = current?.classList.contains('about') ? 'nosotros' : current?.classList.contains('hero') ? 'inicio' : current?.classList.contains('unified-faq') ? 'contacto' : current?.classList.contains('occupational') ? 'empresas' : 'servicios'
      setActiveSection(area)
    }
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll',scroll,{passive:true}); update()
    return () => { window.removeEventListener('scroll',scroll); if(frame) cancelAnimationFrame(frame) }
  }, [])

  useEffect(() => {
    if (!selectedService) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedService(null)
        setInfoSent(false)
      }
    }

    document.body.classList.add("modal-open")
    window.addEventListener("keydown", closeOnEscape)

    return () => {
      document.body.classList.remove("modal-open")
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [selectedService])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
  }

  const closeServiceModal = () => {
    setSelectedService(null)
    setInfoSent(false)
  }

  const modalBenefits =
    selectedService?.group === "Empresas"
      ? [
          "Asesoría adaptada al perfil de tu empresa",
          "Coordinación de evaluaciones y pruebas",
          "Entrega organizada de resultados",
        ]
      : selectedService?.group === "En casa"
        ? [
            "Coordinación sin desplazamientos innecesarios",
            "Atención confidencial y personalizada",
            "Orientación previa sobre el servicio",
          ]
        : [
            "Orientación para elegir la atención adecuada",
            "Coordinación con profesionales calificados",
            "Información previa y seguimiento",
          ]

  return (
    <main className="home-page home-polished">
      <header className={scrolled ? "home-header is-scrolled" : "home-header"}>
        <div className="container nav">
          <a
            className="brand"
            href="/"
            aria-label="Policlínico San Vicente, inicio"
          >
            <img src="/images/approved/brand-mark.webp" alt="" aria-hidden="true" />
            <span>
              Policlínico <strong>San Vicente</strong> Cañete
            </span>
          </a>
          <nav
            id="approved-navigation"
            className={menuOpen ? "open" : ""}
            aria-label="Navegación principal"
          >
            <a href="/" aria-current={activeSection==='inicio'?'location':undefined} onClick={() => setMenuOpen(false)}>
              Inicio
            </a>
            <a href="/nosotros" aria-current={activeSection==='nosotros'?'location':undefined} onClick={() => setMenuOpen(false)}>
              Nosotros
            </a>
            <div className={`nav-dropdown ${openDropdown==='servicios'?'is-expanded':''}`} onMouseEnter={()=>{if(window.innerWidth>1000)setOpenDropdown('servicios')}} onMouseLeave={()=>{if(window.innerWidth>1000)setOpenDropdown(null)}} onFocus={()=>setOpenDropdown('servicios')} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setOpenDropdown(null)}} onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();setOpenDropdown(null);event.currentTarget.querySelector('button')?.focus()}}}>
              <button type="button" aria-expanded={openDropdown==='servicios'} aria-controls="home-menu-servicios" data-active={activeSection==='servicios'} onClick={()=>setOpenDropdown('servicios')}>
                Servicios <span>⌄</span>
              </button>
              <div className="mega-menu mega-menu-categories sv-nav-popover" id="home-menu-servicios">
                <ServiceDropdownItems/>
              </div>
            </div>
            <div className={`nav-dropdown compact ${openDropdown==='empresas'?'is-expanded':''}`} onMouseEnter={()=>{if(window.innerWidth>1000)setOpenDropdown('empresas')}} onMouseLeave={()=>{if(window.innerWidth>1000)setOpenDropdown(null)}} onFocus={()=>setOpenDropdown('empresas')} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setOpenDropdown(null)}} onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();setOpenDropdown(null);event.currentTarget.querySelector('button')?.focus()}}}>
              <button type="button" aria-expanded={openDropdown==='empresas'} aria-controls="home-menu-empresas" data-active={activeSection==='empresas'} onClick={()=>setOpenDropdown('empresas')}>
                Empresas <span>⌄</span>
              </button>
              <div className="mega-menu sv-nav-popover" id="home-menu-empresas">
                <CompanyDropdownItems/>
              </div>
            </div>
            <a href="/galeria" onClick={() => setMenuOpen(false)}>
              Instalaciones
            </a>
            <a href="/contacto" aria-current={activeSection==='contacto'?'location':undefined} onClick={() => setMenuOpen(false)}>
              Contacto
            </a>
            <LinkButton href="#citas" icon="calendar">
              Reservar cita
            </LinkButton>
            <a
              className="btn btn-occupational"
              href="https://www.saludocupacionalpsv.com/login.php"
              target="_blank"
              rel="noreferrer"
            >
              Salud Ocupacional
              <Icon name="briefcase" size={17} />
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
            aria-expanded={menuOpen}
            aria-controls="approved-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <div className="trust-pill">
              <Icon name="shield" size={17} /> Cerca de ti, cuidando tu salud
            </div>
            <h1>
              La atención que necesitas.<br/><em>Más cerca de ti.</em>
            </h1>
            <p>
              Especialidades médicas, laboratorio, diagnóstico y salud ocupacional en San Vicente de Cañete. Encuentra tu servicio y conversa directamente con nuestro equipo.
            </p>
            <div className="hero-actions">
              <LinkButton href="https://wa.me/51922713812" icon="whatsapp" external>
                Consultar por WhatsApp
              </LinkButton>
              <LinkButton href="#servicios" variant="secondary">
                Explorar servicios
              </LinkButton>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-image">
              <img
                src="/images/approved/clinic-hero.webp"
                alt="Médico del Policlínico San Vicente atendiendo a una paciente" width="800" height="650" fetchPriority="high"
              />
              <div className="image-label">
                <span>
                  <Icon name="heart" />
                </span>
                <p>
                  <strong>Atención cercana</strong>De persona a persona
                </p>
              </div>
            </div>
            <div className="dot-pattern" />
          </div>
        </div>
        <div className="container quick-actions reveal">
          {[
            ["calendar", "Citas médicas", "Reserva tu atención", "#citas"],
            [
              "lab",
              "Resultados online",
              "Consulta sin esperas",
              "https://demo.saludocupacionalpsv.com/resultados.php",
            ],
            [
              "briefcase",
              "Atención a empresas",
              "Solicita una cotización",
              "#empresas",
            ],
            [
              "whatsapp",
              "WhatsApp",
              "Respuesta rápida",
              "https://wa.me/51922713812",
            ],
          ].map(([icon, title, text, href]) => (
            <a
              href={href}
              key={title}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              <span>
                <Icon name={icon as IconName} />
              </span>
              <p>
                <strong>{title}</strong>
                {text}
              </p>
              <Icon name="arrow" size={18} />
            </a>
          ))}
        </div>
      </section>

      <section className="about section" id="nosotros">
        <div className="container split">
          <div className="about-collage reveal">
            <img
              className="about-main"
              src="/images/approved/gallery-2.webp"
              alt="Equipo asistencial del Policlínico San Vicente" loading="lazy" width="600" height="640"
            />
            <img
              className="about-small"
              src="/images/approved/gallery-3.webp"
              alt="Personal del Policlínico San Vicente" loading="lazy" width="360" height="300"
            />
          </div>
          <div className="about-copy">
            <SectionTitle
              eyebrow="Quiénes somos"
              title="Medicina con propósito, experiencia con resultados."
            />
            <p className="lead reveal">
              Desde nuestros inicios perseguimos un fin claro: servir a la
              comunidad, valorar la vida y acercar servicios de salud de calidad
              a precios accesibles.
            </p>
            <p className="reveal">
              Contamos con profesionales experimentados, equipamiento
              certificado y procesos digitales que nos permiten brindar una
              atención especializada, eficiente y oportuna.
            </p>
            <div className="mission-grid reveal">
              <div>
                <span>
                  <Icon name="heart" />
                </span>
                <h3>Misión</h3>
                <p>
                  Brindar atención eficaz y ética, acompañando al paciente y su
                  familia.
                </p>
              </div>
              <div>
                <span>
                  <Icon name="pulse" />
                </span>
                <h3>Visión</h3>
                <p>
                  Ser el centro privado de referencia, centrado en el paciente,
                  de Cañete.
                </p>
              </div>
            </div>

          </div>
        </div>
        <section
          className="home-info-bar"
          aria-label="Información de atención y redes sociales"
        >
          <div className="container home-info-grid">
            <div className="home-info-item home-info-hours">
              <span>
                <Icon name="clock" size={21} />
              </span>
              <p>
                <small>Horario de atención</small>
                <strong className="home-hours-line">Lunes a viernes: 7 a. m. – 8 p. m.</strong>
                <span className="home-hours-line">Sábados: 7 a. m. – 7 p. m.</span>
              </p>
            </div>
            <a
              className="home-info-item home-info-location"
              href="https://www.google.com/maps/search/?api=1&query=Av.+Mariscal+Benavides+138,+San+Vicente+de+Cañete,+Perú"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <Icon name="location" size={21} />
              </span>
              <p>
                <small>Encuéntranos en Google Maps</small>
                <strong>Av. Mariscal Benavides N.° 138</strong>
                San Vicente de Cañete
              </p>
            </a>
            <div className="home-info-item home-info-contact">
              <span>
                <Icon name="whatsapp" size={21} />
              </span>
              <p>
                <small>Contacto directo</small>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <strong>WhatsApp: 972 806 213</strong>
                </a>
                <a href="mailto:policlinicosanvicente@hotmail.com">
                  policlinicosanvicente@hotmail.com
                </a>
              </p>
            </div>
            <div className="home-socials">
              <small>Síguenos en nuestras redes</small>
              <div>
                {OFFICIAL_SOCIAL_LINKS.map(([icon, label, href]) => (
                  <SocialNetworkLink key={label} name={icon} label={label} href={href} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="medical-directory" id="servicios">
        <div className="medical-directory-banner">
          <div className="container">
            <span className="eyebrow">Atención integral</span>
            <h2>¿Qué atención necesitas?</h2>
            <p>
              Encuentra rápidamente el área que necesitas y conoce todos los
              servicios disponibles.
            </p>
          </div>
        </div>
        <div className="container medical-directory-grid">
          {[
            {
              icon: "stethoscope" as IconName,
              title: "Especialidades",
              image: "/images/rediseno/consulta-especializada.webp",
              text: "Atención médica integral con profesionales comprometidos y diferentes áreas de cuidado.",
              action: "Ver especialidades",
              href: "/servicios/especialidades",
            },
            {
              icon: "lab" as IconName,
              title: "Análisis Clínicos",
              image: "/images/apoyo/microscopia.webp",
              text: "Amplia variedad de pruebas, resultados confiables y servicio de toma a domicilio.",
              action: "Ver análisis",
              href: "/servicios/laboratorio-clinico",
            },
            {
              icon: "radiology" as IconName,
              title: "Exámenes Médicos",
              image: "/images/rediseno/ecografia-estudio.webp",
              text: "Equipamiento moderno para ecografía, radiografía y evaluaciones funcionales.",
              action: "Ver exámenes",
              href: "/servicios/diagnostico",
            },
            {
              icon: "dental" as IconName,
              title: "Consultorio Dental",
              image: "/images/rediseno/odontologia-atencion.webp",
              text: "Prevención y tratamientos para recuperar la salud, función y confianza de tu sonrisa.",
              action: "Ver odontología",
              href: "/servicios/odontologia",
            },
          ].map((service, index) => (
            <article
              className="medical-directory-card reveal"
              key={service.title}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <img className="medical-directory-photo" src={service.image} alt="" loading="lazy" aria-hidden="true" />
              <span className="medical-directory-shade" aria-hidden="true" />
              <span className="medical-directory-icon">
                <Icon name={service.icon} size={30} />
              </span>
              <small>0{index + 1}</small>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href={service.href}>
                {service.action}
                <Icon name="arrow" size={17} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="offers section">
        <div className="container">
          <div className="offers-heading">
            <SectionTitle
              eyebrow="Ofrecemos"
              title="Tres áreas integradas, una sola atención."
              text="Salud asistencial, salud ocupacional y laboratorio clínico, integrados para cuidar a personas, familias y empresas."
            />
            <a href="/servicios">
              Conoce todos los servicios <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="offers-grid">
            {[
              {
                icon: "stethoscope" as IconName,
                number: "01",
                title: "Salud Asistencial",
                tag: "General",
                details: [
                  { label: 'Consultas médicas generales.', description: 'Consultas médicas generales.' },
                  { label: 'Enfermedades agudas y crónicas.', description: 'Manejo de enfermedades agudas y crónicas.' },
                  { label: 'Vacunación e inmunización.', description: 'Vacunaciones y programas de inmunización.' },
                  { label: 'Ginecología y planificación familiar.', description: 'Atención ginecológica y servicios de planificación familiar.' },
                  { label: 'Control de diabetes, hipertensión y salud cardiovascular.', description: 'Control y seguimiento de diabetes, hipertensión y enfermedades cardiovasculares.' },
                  { label: 'Ecografías 5D y 6D.', description: 'Ecografías 5D y 6D.' },
                ],
                href: "/servicios/especialidades",
                image: "/images/approved/clinic-hero.webp",
                whatsapp:
                  "https://wa.me/51922713812?text=Hola,%20deseo%20información%20sobre%20Salud%20Asistencial",
              },
              {
                icon: "briefcase" as IconName,
                number: "02",
                title: "Salud Ocupacional",
                tag: "Para empresas",
                details: [
                  { label: 'Exámenes médicos periódicos.', description: 'Exámenes médicos periódicos.' },
                  { label: 'Evaluación auditiva y visual.', description: 'Evaluación de la capacidad auditiva y visual.' },
                  { label: 'Aptitud física y mental para el trabajo.', description: 'Evaluación de aptitud física y mental para el trabajo.' },
                  { label: 'Espirometría y función pulmonar.', description: 'Pruebas de función pulmonar (espirometría).' },
                  { label: 'Evaluación cardiovascular.', description: 'Evaluación de la salud cardiovascular.' },
                  { label: 'Detección de drogas y alcohol.', description: 'Pruebas de detección de drogas y alcohol.' },
                ],
                href: "/salud-ocupacional",
                image: "/images/approved/occupational.webp",
                whatsapp:
                  "https://wa.me/51972806213?text=Hola,%20deseo%20información%20sobre%20Salud%20Ocupacional%20para%20empresas",
              },
              {
                icon: "lab" as IconName,
                number: "03",
                title: "Laboratorio Clínico",
                tag: "General",
                details: [
                  { label: 'Análisis de orina y evaluación urinaria.', description: 'Análisis de orina para detectar infecciones del tracto urinario, problemas renales y otras afecciones.' },
                  { label: 'Pruebas de función renal.', description: 'Pruebas de función renal para evaluar la salud de los riñones.' },
                  { label: 'Hemograma, perfil lipídico y glucosa.', description: 'Análisis de sangre como hemograma completo, perfil lipídico y glucosa.' },
                  { label: 'Pruebas de función hepática.', description: 'Pruebas de función hepática para evaluar la salud del hígado.' },
                  { label: 'Pruebas de coagulación sanguínea.', description: 'Pruebas de coagulación para evaluar la capacidad de coagulación de la sangre.' },
                ],
                href: "/servicios/laboratorio-clinico",
                image: "/images/approved/lab.webp",
                whatsapp:
                  "https://wa.me/51922713812?text=Hola,%20deseo%20información%20sobre%20Laboratorio%20Clínico",
              },
            ].map((offer) => (
              <article className="offer-card reveal" key={offer.title}>
                <div className="offer-image">
                  <img src={offer.image} alt={offer.title} loading="lazy" width="640" height="360"/>
                  <div className="offer-photo-shade" aria-hidden="true"/>
                  <span className="offer-photo-icon"><Icon name={offer.icon} /></span>
                  <small className="offer-photo-number">{offer.number}</small>
                  <div className="offer-photo-heading"><span className="offer-tag">{offer.tag}</span><h3>{offer.title}</h3></div>
                </div>
                <div className="offer-content">
                  <ul>
                    {offer.details.map((detail) => (
                      <li key={detail.label} title={detail.description}>
                        <Icon name="check" size={14} />
                        {detail.label}
                      </li>
                    ))}
                  </ul>
                  <div className="offer-links">
                    <a href={offer.href}>
                      Explorar área <Icon name="arrow" size={16} />
                    </a>
                    <a
                      className="offer-whatsapp"
                      href={offer.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Icon name="whatsapp" size={16} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="occupational section" id="empresas">
        <div className="container occupational-grid">
          <div className="occupational-copy">
            <SectionTitle
              light
              eyebrow="Salud ocupacional"
              title="Equipos sanos hacen empresas más fuertes."
              text="Programas integrales para prevenir riesgos, cumplir la normativa y proteger a tus colaboradores."
            />
            <div className="occupational-list reveal">
              {[
                "Exámenes médicos ocupacionales",
                "Audiometría y espirometría",
                "Evaluación física y mental",
                "Pruebas de drogas y alcohol",
                "Resultados y certificados digitales",
                "Atención personalizada por empresa",
              ].map((item) => (
                <span key={item}>
                  <Icon name="check" size={17} />
                  {item}
                </span>
              ))}
            </div>
            <div className="hero-actions reveal">
              <LinkButton
                href="https://wa.me/51922713507?text=Hola,%20deseo%20cotizar%20salud%20ocupacional"
                variant="light"
                icon="whatsapp"
                external
              >
                Cotizar para mi empresa
              </LinkButton>
              <a className="phone-link" href="tel:+51972806213">
                <Icon name="phone" /> 972 806 213
              </a>
            </div>
          </div>
          <div className="occupational-visual reveal">
            <img
              src="/images/approved/occupational.webp"
              alt="Evaluación de salud ocupacional en el Policlínico San Vicente" loading="lazy" width="720" height="600"
            />
            <div className="accredit-card">
              <span>
                <Icon name="shield" />
              </span>
              <p>
                <small>Acreditación</small>
                <strong>DIGESA · DIRESA</strong>
                <em>Trayectoria documentada</em>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="results-delivery section">
        <div className="container results-delivery-grid">
          <div className="results-browser reveal">
            <div className="results-browser-toolbar" aria-hidden="true"><span>● ● ●</span><small>Policlínico San Vicente · Portal ocupacional</small><Icon name="shield" size={15}/></div>
            <img
              className="results-system-image"
              src="/images/approved/results-system-static.png"
              alt="Demostración del software de Salud Ocupacional" loading="lazy" width="960" height="540"
            />
            <div className="results-carousel-badge">
              <Icon name="shield" size={19} />
              <span>
                <small>Sistema digital</small>
                Resultados ágiles y organizados
              </span>
            </div>
          </div>
          <div className="results-delivery-copy">
            <span className="eyebrow">Gestión ocupacional digital</span>
            <h2>Entrega de resultados de Salud Ocupacional</h2>
            <p>
              Contamos con Software Ocupacional Digitalizado que nos ayuda a
              entregar los resultados a las Empresas de manera rápida y eficaz.
            </p>
            <div className="results-benefits reveal">
              {[
                ['shield','Certificados digitalizados','Documentación organizada para empresas.'],
                ['pulse','Estadísticas de resultados','Información de las evaluaciones realizadas.'],
                ['stethoscope','Seguimiento de atención','Continuidad en la gestión ocupacional.'],
                ['lab','Entrega personalizada','Resultados por el canal correspondiente.'],
              ].map(([icon,title,text])=><div className="results-benefit" key={title}><span><Icon name={icon as IconName}/></span><p><strong>{title}</strong>{text}</p></div>)}
            </div>
            <div className="results-actions reveal">
              <LinkButton
                href="https://demo.saludocupacionalpsv.com/resultados.php"
                external
              >
                Consultar resultados online
              </LinkButton>
              <a href="/salud-ocupacional">
                Conocer salud ocupacional <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="digital section">
        <div className="container digital-grid">
          <div className="digital-copy">
            <SectionTitle
              eyebrow="Consulta en línea"
              title="Atención médica desde tu hogar u oficina."
              text="Accede a la atención médica desde la comodidad de tu hogar u oficina con nuestras consultas en línea. Nuestro servicio te ofrece conveniencia y accesibilidad, permitiéndote programar citas flexibles que se adapten a tu horario."
            />
            <div className="benefit-grid reveal">
              {[
                [
                  "video",
                  "Accesibilidad",
                  "Consulta a profesionales calificados de manera rápida y sencilla, sin importar tu ubicación.",
                ],
                [
                  "clock",
                  "Conveniencia",
                  "Accede desde tu hogar u oficina, eliminando desplazamientos innecesarios.",
                ],
                [
                  "shield",
                  "Confidencialidad",
                  "Consultas privadas que protegen tu información médica y tus datos.",
                ],
                [
                  "check",
                  "Seguridad",
                  "Plataformas seguras para una experiencia de consulta en línea sin riesgos.",
                ],
              ].map(([icon, title, text]) => (
                <div key={title}>
                  <span>
                    <Icon name={icon as IconName} />
                  </span>
                  <p>
                    <strong>{title}</strong>
                    {text}
                  </p>
                </div>
              ))}
            </div>
            <div className="digital-access reveal">
              <div>
                <span>
                  <Icon name="shield" size={20} />
                </span>
                <p>
                  <small>Acceso personal</small>
                  <strong>Consulta en línea con tu DNI</strong>
                </p>
              </div>
              <LinkButton
                href="https://www.saludocupacionalpsv.com/consulta-online-psv.php"
                icon="arrow"
                external
              >
                Ingresar a consulta online
              </LinkButton>
            </div>
          </div>
          <div className="digital-image reveal">
            <img
              src="/images/rediseno/consulta-general.webp"
              alt="Atención médica y acceso a consulta en línea" loading="lazy" width="640" height="520"
            />
            <a
              className="play-button"
              href="https://www.saludocupacionalpsv.com/consulta-online-psv.php"
              target="_blank"
              rel="noreferrer"
              aria-label="Ingresar a la consulta en línea"
            >
              <Icon name="video" size={26} />
            </a>
          </div>
        </div>
      </section>

      <section className="management section">
        <div className="container management-shell reveal">
          <div className="management-copy">
            <span className="eyebrow">Documentos de Gestión</span>
            <h2>Procesos claros que respaldan cada atención.</h2>
            <p>
              En nuestra empresa, los documentos de gestión son esenciales para
              mantener altos estándares de organización y eficiencia. Desde
              políticas y procedimientos claros hasta planes estratégicos y
              reportes de desempeño, estos documentos nos guían en cada paso de
              nuestras operaciones, asegurando consistencia y transparencia en
              todas nuestras prácticas.
            </p>
            <div className="management-points">
              {[
                "Políticas y procedimientos",
                "Planes estratégicos",
                "Reportes de desempeño",
                "Acreditaciones institucionales",
              ].map((item) => (
                <span key={item}>
                  <Icon name="check" size={16} />
                  {item}
                </span>
              ))}
            </div>
            <LinkButton href="/documentos" variant="ghost">
              Revisar documentos y acreditaciones
            </LinkButton>
          </div>
          <div className="management-visual">
            <img
              src="/images/approved/gallery-3.webp"
              alt="Personal del Policlínico San Vicente" loading="lazy" width="640" height="600"
            />
            <div className="management-document-previews" aria-label="Documentos institucionales publicados">
              {[['constancia-registro','Constancia de registro'],['acreditacion-2023-2024','Acreditación 2023–2024']].map(([file,title])=><a key={file} href={`/documents/${file}.pdf`} target="_blank" rel="noopener noreferrer"><img src={`/images/documentos/${file}.png`} alt={`Primera página: ${title}`} width="280" height="396" loading="lazy"/><span><strong>{title}</strong><small>Abrir PDF <Icon name="arrow" size={13}/></small></span></a>)}
            </div>
          </div>
        </div>
      </section>

      

      <section className="clients section">
        <div className="container clients-heading">
          <SectionTitle
            eyebrow="Nuestros clientes"
            title="Empresas que confían en nuestro cuidado."
            text="Acompañamos a organizaciones de distintos sectores con soluciones de salud ocupacional, atención personalizada y resultados oportunos."
          />
        </div>
        <div className="client-marquee" tabIndex={0} role="region" aria-label="Logotipos de clientes; pausa al pasar el cursor o enfocar. Usa las flechas para desplazarte." onKeyDown={event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();event.currentTarget.scrollBy({left:event.key==='ArrowRight'?220:-220,behavior:'smooth'})}}}>
          <div className="client-track">
            {[false, true].map((duplicate) => (
              <div
                className="client-set"
                key={duplicate ? "duplicate" : "original"}
                aria-hidden={duplicate || undefined}
              >
                {[
                  ["sodexo", "Sodexo"],
                  ["avivel", "Avivel"],
                  ["peru-lng", "Perú LNG"],
                  ["los-vinedos", "Vivero Los Viñedos"],
                  ["china-civil", "China Civil"],
                  ["cynara", "Cynara"],
                  ["porta", "Porta"],
                  ["tottus", "Tottus"],
                  ["caritas", "Cáritas del Perú"],
                  ["cerro-verde", "Cerro Verde"],
                  ["falabella", "Falabella"],
                  ["sodimac", "Sodimac"],
                  ["brisas-del-mar", "Brisas del Mar"],
                  ["ministerio-publico", "Ministerio Público"],
                  [
                    "cooperativa-santa-maria",
                    "Cooperativa Santa María Magdalena",
                  ],
                ].map(([client, name]) => (
                  <div className="client-logo" key={client}>
                    <img
                      src={`/images/approved/client-${client}.webp`}
                      alt={duplicate ? "" : name} loading="lazy" width="220" height="110"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq section unified-faq" id="citas">
        <div className="container faq-grid">
          <div className="faq-help-column">
            <SectionTitle eyebrow="Información y contacto" title="Resolvemos tus dudas." text="Encuentra la información que necesitas y comunícate directamente con nuestro equipo."/>
            <div className="faq-direct-help">
              <span className="faq-help-label">¿Prefieres hablar con nosotros?</span>
              <a href="https://wa.me/51922713812" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={21}/><span><small>Asistencial · Atenciones por especialidades</small><strong>922 713 812</strong></span><Icon name="arrow" size={16}/></a>
              <a href="https://wa.me/51972806213" target="_blank" rel="noopener noreferrer"><Icon name="briefcase" size={21}/><span><small>Salud ocupacional · Administración</small><strong>972 806 213</strong></span><Icon name="arrow" size={16}/></a>
              <a href="https://wa.me/51922713507" target="_blank" rel="noopener noreferrer"><Icon name="briefcase" size={21}/><span><small>Salud ocupacional · Área Comercial</small><strong>922 713 507</strong></span><Icon name="arrow" size={16}/></a>
            </div>
          </div>
          <div className="faq-questions-column">
            <div className="faq-category-tabs" role="tablist" aria-label="Categorías de preguntas frecuentes">
              {faqCategories.map((category,index)=><button type="button" role="tab" key={category.title} id={`faq-tab-${index}`} aria-controls="faq-questions" aria-selected={faqCategory===index} tabIndex={faqCategory===index?0:-1} onClick={()=>{setFaqCategory(index);setOpenFaq(0)}} onKeyDown={event=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?3:(index+(event.key==='ArrowRight'?1:3))%4;setFaqCategory(next);setOpenFaq(0);document.getElementById(`faq-tab-${next}`)?.focus()}}><Icon name={category.icon} size={17}/>{category.title}</button>)}
            </div>
            <div className="faq-list" key={faqCategory} id="faq-questions" role="tabpanel" aria-labelledby={`faq-tab-${faqCategory}`}>
              {faqCategories[faqCategory].items.map(([question,answer],index)=><div className={`faq-item ${openFaq===index?'active':''}`} key={question}>
                <button type="button" id={`faq-question-${faqCategory}-${index}`} onClick={()=>setOpenFaq(openFaq===index?-1:index)} aria-expanded={openFaq===index} aria-controls={`faq-answer-${faqCategory}-${index}`}><span>{String(index+1).padStart(2,'0')}</span>{question}<Icon name="chevron"/></button>
                <div id={`faq-answer-${faqCategory}-${index}`} role="region" aria-labelledby={`faq-question-${faqCategory}-${index}`} aria-hidden={openFaq!==index} inert={openFaq!==index}><div className="faq-answer-inner"><p>{answer}</p></div></div>
              </div>)}
            </div>
          </div>
        </div>
      </section>

      {selectedService && (
        <div
          className="service-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeServiceModal()
          }}
        >
          <div
            className="service-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <button
              className="service-modal-close"
              type="button"
              onClick={closeServiceModal}
              aria-label="Cerrar contacto"
            >
              <Icon name="x" size={20} />
            </button>
            <div className="service-modal-info">
              <span className="service-modal-icon">
                <Icon name={selectedService.icon} size={30} />
              </span>
              <small>{selectedService.group}</small>
              <h2 id="service-modal-title">{selectedService.title}</h2>
              <p>{selectedService.text}</p>
              <div className="service-modal-benefits">
                <h3>¿Qué puedes esperar?</h3>
                {modalBenefits.map((benefit) => (
                  <span key={benefit}>
                    <Icon name="check" size={16} />
                    {benefit}
                  </span>
                ))}
              </div>
              <div className="service-modal-contact">
                <Icon name="phone" size={19} />
                <p>
                  <small>Atención directa</small>
                  <strong>922 713 812</strong>
                </p>
              </div>
            </div>
            <div className="service-modal-form">
              {infoSent ? (
                <div className="service-modal-success">
                  <span>
                    <Icon name="check" size={30} />
                  </span>
                  <small>Solicitud registrada</small>
                  <h3>Gracias por comunicarte con nosotros.</h3>
                  <p>
                    Recibimos tu consulta sobre{" "}
                    <strong>{selectedService.title}</strong>. Nuestro equipo se
                    pondrá en contacto para brindarte información y coordinar
                    los siguientes pasos.
                  </p>
                  <button type="button" onClick={closeServiceModal}>
                    Finalizar
                  </button>
                  <a
                    href={`https://wa.me/51922713812?text=${encodeURIComponent(
                      `Hola, deseo información sobre ${selectedService.title}`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Consultar ahora por WhatsApp
                  </a>
                </div>
              ) : (
                <ConnectedForm
                  />
              )}
            </div>
          </div>
        </div>
      )}

      <SiteFooter />

      <a
        className="floating-whatsapp"
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <Icon name="whatsapp" />
      </a>
    </main>
  )
}
