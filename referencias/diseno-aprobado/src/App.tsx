import { FormEvent, ReactNode, useEffect, useState } from "react"
import { serviceMenuGroups } from "./app/serviceCatalog"
import SiteFooter from "./app/SiteFooter"
import { useTheme } from "./app/useTheme"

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

function Icon({ name, size = 22 }: { name: IconName size?: number }) {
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
      text: "Medicina general, ginecología, cardiología, neurología, psiquiatría, traumatología, medicina interna y psicología.",
    },
    {
      icon: "lab" as IconName,
      title: "Laboratorio clínico",
      text: "Hematología, bioquímica, inmunología, microbiología, hormonas, perfiles, marcadores tumorales y más.",
    },
    {
      icon: "radiology" as IconName,
      title: "Diagnóstico por imágenes",
      text: "Ecografía color 6D, radiografía digital, electrocardiograma y estudios con equipamiento moderno.",
    },
    {
      icon: "dental" as IconName,
      title: "Odontología",
      text: "Extracciones, restauraciones, puentes fijos de porcelana y prótesis removibles o completas.",
    },
  ],
  Empresas: [
    {
      icon: "briefcase" as IconName,
      title: "Exámenes ocupacionales",
      text: "Evaluaciones de ingreso, periódicas y de retiro adaptadas al perfil de riesgo de cada empresa.",
    },
    {
      icon: "pulse" as IconName,
      title: "Pruebas funcionales",
      text: "Audiometría, espirometría, evaluación visual, psicosensometría y salud cardiovascular.",
    },
    {
      icon: "microscope" as IconName,
      title: "Control de riesgos",
      text: "Detección de drogas y alcohol, análisis clínicos, aptitud física y mental para el trabajo.",
    },
    {
      icon: "shield" as IconName,
      title: "Gestión digital",
      text: "Certificados digitalizados, estadísticas, seguimiento del paciente y resultados personalizados.",
    },
  ],
  "En casa": [
    {
      icon: "video" as IconName,
      title: "Consulta en línea",
      text: "Atención médica accesible y confidencial, desde tu hogar u oficina y adaptada a tu horario.",
    },
    {
      icon: "lab" as IconName,
      title: "Toma de muestras",
      text: "Servicio de laboratorio a domicilio para mayor comodidad de pacientes y familias.",
    },
    {
      icon: "radiology" as IconName,
      title: "Radiografía móvil",
      text: "Toma de radiografía digital a domicilio con resultados óptimos y seguros.",
    },
    {
      icon: "calendar" as IconName,
      title: "Reserva coordinada",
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

const faqs = [
  [
    "¿Cuál es el horario de atención?",
    "La sede atiende de lunes a domingo. Los sitios originales informan atención desde las 7:00 a. m.; recomendamos confirmar el cierre y la disponibilidad de la especialidad por teléfono antes de acudir.",
  ],
  [
    "¿Cómo puedo consultar mis resultados?",
    "Puedes acceder al módulo de resultados en línea o solicitar orientación al teléfono central. El policlínico cuenta con historia médica y certificados digitalizados.",
  ],
  [
    "¿Atienden a empresas fuera del policlínico?",
    "Sí. El servicio de salud ocupacional se adapta a las necesidades de cada empresa e incluye evaluaciones, pruebas funcionales, laboratorio y entrega digital de resultados.",
  ],
  [
    "¿Qué necesito para reservar una cita?",
    "Indica tu nombre, DNI, teléfono y el servicio requerido. El equipo confirmará profesional, fecha, hora y cualquier preparación previa.",
  ],
]

const homeCarouselSlides = [
  {
    image: "/images/clinic-hero.jpg",
    title: "Salud Ocupacional",
    text: "Más de 21 años al servicio de la salud cañetana",
    action: "Conócenos",
    href: "/salud-ocupacional",
  },
  {
    image: "/images/home-carousel-laboratory.jpg",
    title: "Laboratorio Clínico",
    text: "Análisis confiables para tu bienestar",
    action: "Más información",
    href: "/servicios/laboratorio-clinico",
  },
  {
    image: "/images/occupational.jpg",
    title: "Ecografía 5D 6D",
    text: "Imágenes precisas para un diagnóstico certero",
    action: "Más información",
    href: "/servicios/examenes-medicos/ecografia-6d",
  },
  {
    image: "/images/home-carousel-assistance.jpg",
    title: "Salud Asistencial",
    text: "Cuidado integral para tu salud",
    action: "Descubre más",
    href: "/servicios/especialidades",
  },
]

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeGroup, setActiveGroup] =
    useState<keyof typeof serviceGroups>("Para ti")
  const [openFaq, setOpenFaq] = useState(0)
  const [sent, setSent] = useState(false)
  const [selectedService, setSelectedService] =
    useState<ServiceSelection | null>(null)
  const [infoSent, setInfoSent] = useState(false)
  const [activeCarouselSlide, setActiveCarouselSlide] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add("visible"),
        ),
      { threshold: 0.12 },
    )
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [activeGroup])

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

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    if (prefersReducedMotion) return

    const interval = window.setInterval(() => {
      setActiveCarouselSlide(
        (current) => (current + 1) % homeCarouselSlides.length,
      )
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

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
    <main className="home-page">
      <header>
        <div className="container nav">
          <a
            className="brand"
            href="/"
            aria-label="Policlínico San Vicente, inicio"
          >
            <img src="/images/brand-mark.png" alt="" aria-hidden="true" />
            <span>
              Policlínico <strong>San Vicente</strong> Cañete
            </span>
          </a>
          <nav
            className={menuOpen ? "open" : ""}
            aria-label="Navegación principal"
          >
            <a href="/" onClick={() => setMenuOpen(false)}>
              Inicio
            </a>
            <a href="/nosotros" onClick={() => setMenuOpen(false)}>
              Nosotros
            </a>
            <div className="nav-dropdown">
              <button type="button">
                Servicios <span>⌄</span>
              </button>
              <div className="mega-menu mega-menu-categories">
                {serviceMenuGroups.map((group) => (
                  <a
                    className="mega-category-trigger"
                    href={group.landingPath}
                    key={group.category}
                  >
                    <strong>{group.title}</strong>
                    <span>→</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="nav-dropdown compact">
              <button type="button">
                Empresas <span>⌄</span>
              </button>
              <div className="mega-menu">
                <div>
                  <small>Salud ocupacional</small>
                  <a href="/salud-ocupacional">
                    <strong>Soluciones para empresas</strong>
                    <span>Evaluaciones, pruebas y resultados</span>
                  </a>
                  <a href="/documentos">
                    <strong>Acreditaciones</strong>
                    <span>Documentos de gestión</span>
                  </a>
                </div>
              </div>
            </div>
            <a href="/galeria" onClick={() => setMenuOpen(false)}>
              Instalaciones
            </a>
            <a href="/contacto" onClick={() => setMenuOpen(false)}>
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
              <Icon name="shield" size={17} /> Más de 23 años cuidando Cañete
            </div>
            <h1>
              Tu salud, en manos de un equipo que <em>sí te conoce.</em>
            </h1>
            <p>
              Atención médica integral, salud ocupacional y diagnóstico
              confiable en un solo lugar. Cercanía humana con el respaldo de
              tecnología moderna.
            </p>
            <div className="hero-actions">
              <LinkButton href="#citas" icon="calendar">
                Agenda tu cita
              </LinkButton>
              <LinkButton href="#servicios" variant="secondary">
                Explorar servicios
              </LinkButton>
            </div>
            <div className="hero-proof">
              <div className="avatars">
                {["doctor-1.jpg", "doctor-2.jpeg", "doctor-4.png"].map(
                  (image) => (
                    <img src={`/images/${image}`} alt="" key={image} />
                  ),
                )}
              </div>
              <p>
                <strong>Profesionales certificados</strong>
                <span>Atención para ti, tu familia y tu empresa</span>
              </p>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-image">
              <img
                src="/images/clinic-hero.jpg"
                alt="Médico del Policlínico San Vicente atendiendo a una paciente"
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
            <div className="experience-card">
              <strong>23+</strong>
              <span>Años al servicio de la salud cañetana</span>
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

      <section
        className="home-carousel-section"
        aria-label="Servicios destacados del Policlínico San Vicente"
      >
        <div className="container home-carousel">
          <div className="home-carousel-slides" aria-live="polite">
            {homeCarouselSlides.map((slide, index) => (
              <article
                className={`home-carousel-slide${
                  index === activeCarouselSlide ? " active" : ""
                }`}
                aria-hidden={index !== activeCarouselSlide}
                key={slide.title}
              >
                <img src={slide.image} alt="" />
                <div className="home-carousel-content">
                  <span>Policlínico San Vicente</span>
                  <h2>{slide.title}</h2>
                  <p>{slide.text}</p>
                  <a
                    className="btn btn-light"
                    href={slide.href}
                    tabIndex={index === activeCarouselSlide ? 0 : -1}
                  >
                    {slide.action}
                    <Icon name="arrow" size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="home-carousel-controls">
            <button
              type="button"
              onClick={() =>
                setActiveCarouselSlide(
                  (current) =>
                    (current - 1 + homeCarouselSlides.length) %
                    homeCarouselSlides.length,
                )
              }
              aria-label="Ver diapositiva anterior"
            >
              ←
            </button>
            <div>
              {homeCarouselSlides.map((slide, index) => (
                <button
                  type="button"
                  className={index === activeCarouselSlide ? "active" : ""}
                  onClick={() => setActiveCarouselSlide(index)}
                  aria-label={`Ver ${slide.title}`}
                  aria-current={
                    index === activeCarouselSlide ? "true" : undefined
                  }
                  key={slide.title}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setActiveCarouselSlide(
                  (current) => (current + 1) % homeCarouselSlides.length,
                )
              }
              aria-label="Ver diapositiva siguiente"
            >
              →
            </button>
          </div>
        </div>
      </section>

      <section className="about section" id="nosotros">
        <div className="container split">
          <div className="about-collage reveal">
            <img
              className="about-main"
              src="/images/gallery-2.jpg"
              alt="Equipo asistencial del Policlínico San Vicente"
            />
            <img
              className="about-small"
              src="/images/gallery-3.jpg"
              alt="Instalaciones del Policlínico San Vicente"
            />
            <div className="quality-stamp">
              <Icon name="shield" />
              <strong>10 años</strong>
              <span>consecutivos acreditados</span>
            </div>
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
            <LinkButton href="#equipo" variant="ghost">
              Conoce nuestro equipo
            </LinkButton>
          </div>
        </div>
        <section
          className="home-info-bar"
          aria-label="Información de atención y redes sociales"
        >
          <div className="container home-info-grid">
            <div className="home-info-item">
              <span>
                <Icon name="clock" size={21} />
              </span>
              <p>
                <small>Horario de atención</small>
                <strong>Lunes a domingo</strong>
                Desde las 7:00 a. m.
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
                <Icon name="phone" size={21} />
              </span>
              <p>
                <small>Contacto directo</small>
                <a href="tel:+5115892018">
                  <strong>Teléfono: (01) 589 2018</strong>
                </a>
                <a href="mailto:policlinicosanvicente@hotmail.com">
                  policlinicosanvicente@hotmail.com
                </a>
              </p>
            </div>
            <div className="home-socials">
              <small>Síguenos en nuestras redes</small>
              <div>
                {[
                  [
                    "twitter",
                    "X",
                    "https://x.com/search?q=Policl%C3%ADnico%20San%20Vicente%20Ca%C3%B1ete&src=typed_query",
                  ],
                  [
                    "facebook",
                    "Facebook",
                    "https://www.facebook.com/policlinico.sanvicentecaneteeirl",
                  ],
                  [
                    "instagram",
                    "Instagram",
                    "https://www.instagram.com/policlinicosanvicente/?hl=es",
                  ],
                  [
                    "linkedin",
                    "LinkedIn",
                    "https://www.linkedin.com/search/results/all/?keywords=Policl%C3%ADnico%20San%20Vicente%20Ca%C3%B1ete",
                  ],
                  [
                    "youtube",
                    "YouTube",
                    "https://www.youtube.com/channel/UCQIV_53UPK0oj60tCZ-Q7yw",
                  ],
                  ["whatsapp", "WhatsApp", "https://wa.me/51922713812"],
                ].map(([icon, label, href]) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                    key={label}
                  >
                    <Icon name={icon as IconName} size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="medical-directory">
        <div className="medical-directory-banner">
          <div className="container">
            <span className="eyebrow">Atención integral</span>
            <h2>Servicios Médicos por Especialidad</h2>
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
              text: "Atención médica integral con profesionales comprometidos y diferentes áreas de cuidado.",
              action: "Ver especialidades",
              href: "/servicios/especialidades",
            },
            {
              icon: "lab" as IconName,
              title: "Análisis Clínicos",
              text: "Amplia variedad de pruebas, resultados confiables y servicio de toma a domicilio.",
              action: "Ver análisis",
              href: "/servicios/laboratorio-clinico",
            },
            {
              icon: "radiology" as IconName,
              title: "Exámenes Médicos",
              text: "Equipamiento moderno para ecografía, radiografía y evaluaciones funcionales.",
              action: "Ver exámenes",
              href: "/servicios/diagnostico",
            },
            {
              icon: "dental" as IconName,
              title: "Consultorio Dental",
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

      <section className="services section" id="servicios">
        <div className="container">
          <SectionTitle
            eyebrow="Cuidado integral"
            title="Todo lo que necesitas, en un solo lugar."
            text="Un ecosistema de salud diseñado para acompañarte en cada etapa, desde la prevención hasta el diagnóstico y tratamiento."
          />
          <div className="service-tabs reveal" role="tablist">
            {(Object.keys(serviceGroups) as keyof typeof serviceGroups[]).map(
              (group) => (
                <button
                  key={group}
                  role="tab"
                  aria-selected={activeGroup === group}
                  className={activeGroup === group ? "active" : ""}
                  onClick={() => setActiveGroup(group)}
                >
                  {group}
                </button>
              ),
            )}
          </div>
          <div className="service-grid">
            {serviceGroups[activeGroup].map((service, index) => (
              <article
                className="service-card reveal"
                key={service.title}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <span className="service-icon">
                  <Icon name={service.icon} />
                </span>
                <span className="service-num">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedService({ ...service, group: activeGroup })
                  }
                >
                  Solicitar información <Icon name="arrow" size={17} />
                </button>
              </article>
            ))}
          </div>
          <div className="specialties reveal">
            <span>También atendemos:</span>
            {[
              "Ginecología",
              "Cardiología",
              "Neurología",
              "Psiquiatría",
              "Traumatología",
              "Psicología",
            ].map((item) => (
              <em key={item}>{item}</em>
            ))}
          </div>
        </div>
      </section>

      <section className="offers section">
        <div className="container">
          <div className="offers-heading">
            <SectionTitle
              eyebrow="Ofrecemos"
              title="Tres áreas integradas, una sola atención."
              text="Nuestro Policlínico ofrece servicios integrados de Salud Ocupacional, Salud Asistencial y Laboratorio Clínico. Desde evaluaciones laborales hasta atención médica general y análisis clínicos, proporcionamos una atención integral para promover la salud y el bienestar de nuestros pacientes y clientes."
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
                  "Consultas médicas generales.",
                  "Manejo de enfermedades agudas y crónicas.",
                  "Vacunaciones y programas de inmunización.",
                  "Atención ginecológica y servicios de planificación familiar.",
                  "Control y seguimiento de diabetes, hipertensión y enfermedades cardiovasculares.",
                  "Ecografías 5D y 6D.",
                ],
                href: "/servicios/especialidades",
                image: "/images/clinic-hero.jpg",
                whatsapp:
                  "https://wa.me/51922713812?text=Hola,%20deseo%20información%20sobre%20Salud%20Asistencial",
              },
              {
                icon: "briefcase" as IconName,
                number: "02",
                title: "Salud Ocupacional",
                tag: "Para empresas",
                details: [
                  "Exámenes médicos periódicos.",
                  "Evaluación de la capacidad auditiva y visual.",
                  "Evaluación de aptitud física y mental para el trabajo.",
                  "Pruebas de función pulmonar (espirometría).",
                  "Evaluación de la salud cardiovascular.",
                  "Pruebas de detección de drogas y alcohol.",
                ],
                href: "/salud-ocupacional",
                image: "/images/occupational.jpg",
                whatsapp:
                  "https://wa.me/51972806213?text=Hola,%20deseo%20información%20sobre%20Salud%20Ocupacional%20para%20empresas",
              },
              {
                icon: "lab" as IconName,
                number: "03",
                title: "Laboratorio Clínico",
                tag: "General",
                details: [
                  "Análisis de orina para detectar infecciones del tracto urinario, problemas renales y otras afecciones.",
                  "Pruebas de función renal para evaluar la salud de los riñones.",
                  "Análisis de sangre como hemograma completo, perfil lipídico y glucosa.",
                  "Pruebas de función hepática para evaluar la salud del hígado.",
                  "Pruebas de coagulación para evaluar la capacidad de coagulación de la sangre.",
                ],
                href: "/servicios/laboratorio-clinico",
                image: "/images/lab.jpg",
                whatsapp:
                  "https://wa.me/51922713812?text=Hola,%20deseo%20información%20sobre%20Laboratorio%20Clínico",
              },
            ].map((offer) => (
              <article className="offer-card reveal" key={offer.title}>
                <div className="offer-image">
                  <img src={offer.image} alt={offer.title} />
                  <span>
                    <Icon name={offer.icon} />
                  </span>
                </div>
                <div className="offer-content">
                  <small>{offer.number}</small>
                  <span className="offer-tag">{offer.tag}</span>
                  <h3>{offer.title}</h3>
                  <ul>
                    {offer.details.map((detail) => (
                      <li key={detail}>
                        <Icon name="check" size={14} />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <div className="offer-links">
                    <a href={offer.href}>
                      Ver área completa <Icon name="arrow" size={16} />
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
                href="https://wa.me/51972806213?text=Hola,%20deseo%20cotizar%20salud%20ocupacional"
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
              src="/images/occupational.jpg"
              alt="Evaluación de salud ocupacional en el Policlínico San Vicente"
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
          <div className="results-carousel reveal">
            <img
              className="results-system-image"
              src="/images/results-prueba2.gif"
              alt="Demostración animada del software de Salud Ocupacional"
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
            <div className="results-progress reveal">
              {[
                ["Certificados Digitalizados", "100%", "progress-100"],
                ["Estadísticas de resultados", "90%", "progress-90"],
                ["Seguimiento de atención del paciente", "75%", "progress-75"],
                ["Entrega de resultados personalizado", "55%", "progress-55"],
              ].map(([label, value, progress]) => (
                <div className="result-progress-item" key={label}>
                  <div>
                    <strong>{label}</strong>
                    <span>{value}</span>
                  </div>
                  <div className="result-progress-bar">
                    <span className={progress} />
                  </div>
                </div>
              ))}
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
          <div className="digital-image reveal">
            <img
              src="https://images.unsplash.com/photo-1758691462743-f9fc9e430d39?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200"
              alt="Médico realizando una consulta remota por videollamada"
            />
            <a
              className="play-button"
              href="https://www.saludocupacionalpsv.com/consulta-online-psv.php"
              target="_blank"
              rel="noreferrer"
              aria-label="Ingresar a la consulta en línea"
            >
              <Icon name="play" size={26} />
            </a>
          </div>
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
        </div>
      </section>

      <section className="management section">
        <div className="container management-shell reveal">
          <div className="management-visual">
            <img
              src="/images/gallery-3.jpg"
              alt="Gestión institucional del Policlínico San Vicente"
            />
            <div>
              <Icon name="shield" size={28} />
              <span>
                <strong>Gestión transparente</strong>
                Organización y mejora continua
              </span>
            </div>
          </div>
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
        </div>
      </section>

      <section className="numbers">
        <div className="container number-grid reveal">
          {[
            ["23+", "Años cuidando Cañete"],
            ["10", "Años acreditados"],
            ["3", "Áreas integradas"],
            ["7/7", "Atención semanal"],
          ].map(([number, label]) => (
            <div key={label}>
              <strong>{number}</strong>
              <span>{label}</span>
            </div>
          ))}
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
        <div className="client-marquee">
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
                      src={`/images/client-${client}.png`}
                      alt={duplicate ? "" : name}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq section">
        <div className="container faq-grid">
          <div>
            <SectionTitle
              eyebrow="Información útil"
              title="Resolvemos tus dudas."
              text="Encuentra respuestas rápidas antes de tu próxima atención."
            />
            <div className="faq-contact reveal">
              <span>
                <Icon name="phone" />
              </span>
              <p>
                <small>¿Necesitas ayuda?</small>
                <strong>(01) 589 2018</strong>
              </p>
            </div>
          </div>
          <div className="faq-list reveal">
            {faqs.map(([question, answer], index) => (
              <div
                className={`faq-item ${openFaq === index ? "active" : ""}`}
                key={question}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {question}
                  <Icon name="chevron" />
                </button>
                <div>
                  <p>{answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="appointment section" id="citas">
        <div className="container appointment-shell">
          <div className="appointment-copy">
            <div className="appointment-copy-content">
              <span className="appointment-status">
                <span />
                Coordinación rápida y personalizada
              </span>
              <span className="eyebrow">Da el primer paso</span>
              <h2>Reserva tu cita con total confianza.</h2>
              <p>
                Cuéntanos qué atención necesitas. Nuestro equipo te contactará
                para confirmar la especialidad, disponibilidad y horario.
              </p>
              <div className="appointment-benefits">
                <div>
                  <span className="appointment-benefit-icon">
                    <Icon name="clock" />
                  </span>
                  <span>
                    <strong>Atención todos los días</strong>
                    Desde las 7:00 a. m.
                  </span>
                </div>
                <div>
                  <span className="appointment-benefit-icon">
                    <Icon name="location" />
                  </span>
                  <span>
                    <strong>Sede San Vicente</strong>
                    Av. Mariscal Benavides N.° 138
                  </span>
                </div>
                <div>
                  <span className="appointment-benefit-icon">
                    <Icon name="shield" />
                  </span>
                  <span>
                    <strong>Información protegida</strong>
                    Tus datos se gestionan de forma confidencial
                  </span>
                </div>
              </div>
              <div className="appointment-process">
                <span>
                  <strong>1</strong> Envía tus datos
                </span>
                <i />
                <span>
                  <strong>2</strong> Te contactamos
                </span>
                <i />
                <span>
                  <strong>3</strong> Confirmamos tu cita
                </span>
              </div>
            </div>
          </div>
          <form className="appointment-form" onSubmit={submit}>
            {sent ? (
              <div className="form-success">
                <span className="form-success-icon">
                  <Icon name="check" size={32} />
                </span>
                <small>Solicitud enviada correctamente</small>
                <h3>¡Solicitud registrada!</h3>
                <p>
                  Gracias por confiar en nosotros. Para atención inmediata,
                  comunícate al 922 713 812.
                </p>
                <button
                  className="form-success-reset"
                  type="button"
                  onClick={() => setSent(false)}
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <>
                <div className="form-heading">
                  <span className="form-step">
                    <Icon name="calendar" size={16} />
                    Solicitud de atención
                  </span>
                  <h3>¿Cómo podemos cuidarte?</h3>
                  <p>
                    Completa los datos y te ayudaremos a coordinar tu visita.
                  </p>
                </div>
                <label className="appointment-field">
                  <span>Nombre y apellidos</span>
                  <div className="appointment-input">
                    <Icon name="heart" size={18} />
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      placeholder="Escribe tu nombre completo"
                    />
                  </div>
                </label>
                <div className="form-row">
                  <label className="appointment-field">
                    <span>Teléfono</span>
                    <div className="appointment-input">
                      <Icon name="phone" size={18} />
                      <input
                        required
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="999 999 999"
                      />
                    </div>
                  </label>
                  <label className="appointment-field">
                    <span>Correo electrónico</span>
                    <div className="appointment-input">
                      <Icon name="mail" size={18} />
                      <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="correo@ejemplo.com"
                      />
                    </div>
                  </label>
                </div>
                <div className="form-row">
                  <label className="appointment-field">
                    <span>Servicio que necesitas</span>
                    <div className="appointment-input appointment-select">
                      <Icon name="stethoscope" size={18} />
                      <select required name="service" defaultValue="">
                        <option value="" disabled>
                          Selecciona un servicio
                        </option>
                        <option>Consulta médica</option>
                        <option>Laboratorio</option>
                        <option>Ecografía / radiografía</option>
                        <option>Salud ocupacional</option>
                        <option>Odontología</option>
                        <option>Consulta online</option>
                      </select>
                    </div>
                  </label>
                  <label className="appointment-field">
                    <span>Fecha preferida</span>
                    <div className="appointment-input">
                      <Icon name="calendar" size={18} />
                      <input name="preferred-date" type="date" />
                    </div>
                  </label>
                </div>
                <fieldset className="contact-preference">
                  <legend>¿Cómo prefieres que te contactemos?</legend>
                  <div>
                    <label>
                      <input
                        type="radio"
                        name="contact-method"
                        value="whatsapp"
                        defaultChecked
                      />
                      <span>
                        <Icon name="whatsapp" size={18} />
                        WhatsApp
                      </span>
                    </label>
                    <label>
                      <input type="radio" name="contact-method" value="phone" />
                      <span>
                        <Icon name="phone" size={18} />
                        Llamada
                      </span>
                    </label>
                    <label>
                      <input type="radio" name="contact-method" value="email" />
                      <span>
                        <Icon name="mail" size={18} />
                        Correo
                      </span>
                    </label>
                  </div>
                </fieldset>
                <label className="appointment-field">
                  <span>Cuéntanos un poco más</span>
                  <div className="appointment-input appointment-textarea">
                    <Icon name="pulse" size={18} />
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Describe brevemente cómo podemos ayudarte"
                    />
                  </div>
                </label>
                <button
                  className="submit-button appointment-submit"
                  type="submit"
                >
                  <span>
                    <Icon name="calendar" size={18} />
                    Solicitar mi cita
                  </span>
                  <Icon name="arrow" size={19} />
                </button>
                <small className="appointment-privacy">
                  <Icon name="shield" size={15} />
                  Tus datos serán tratados de forma segura y confidencial.
                </small>
              </>
            )}
          </form>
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
              aria-label="Cerrar formulario"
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
                <form
                  onSubmit={(event) => {
                    event.preventDefault()
                    setInfoSent(true)
                  }}
                >
                  <div className="service-modal-heading">
                    <span className="eyebrow">Solicitud personalizada</span>
                    <h3>Recibe más información</h3>
                    <p>
                      Completa tus datos y te orientaremos sobre disponibilidad,
                      preparación y proceso de atención.
                    </p>
                  </div>
                  <input
                    type="hidden"
                    name="service"
                    value={selectedService.title}
                  />
                  <label>
                    Nombre y apellidos
                    <input
                      required
                      autoFocus
                      name="name"
                      placeholder="Escribe tu nombre completo"
                    />
                  </label>
                  <div className="form-row">
                    <label>
                      Teléfono
                      <input
                        required
                        name="phone"
                        type="tel"
                        placeholder="999 999 999"
                      />
                    </label>
                    <label>
                      Correo electrónico
                      <input
                        name="email"
                        type="email"
                        placeholder="correo@ejemplo.com"
                      />
                    </label>
                  </div>
                  <label>
                    Medio de contacto preferido
                    <select name="contactMethod" defaultValue="WhatsApp">
                      <option>WhatsApp</option>
                      <option>Llamada telefónica</option>
                      <option>Correo electrónico</option>
                    </select>
                  </label>
                  <label>
                    ¿Qué información necesitas?
                    <textarea
                      name="message"
                      rows={3}
                      placeholder={`Escribe tu consulta sobre ${selectedService.title}`}
                    />
                  </label>
                  <button className="submit-button" type="submit">
                    Enviar solicitud <Icon name="arrow" size={18} />
                  </button>
                  <small className="service-modal-privacy">
                    <Icon name="shield" size={15} />
                    Tus datos se utilizarán únicamente para responder esta
                    solicitud.
                  </small>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      <SiteFooter />

      <a
        className="floating-whatsapp"
        href="https://wa.me/51922713812"
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <Icon name="whatsapp" />
      </a>
    </main>
  )
}
