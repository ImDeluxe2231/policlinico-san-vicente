import { FormEvent, ReactNode, useEffect, useState } from "react"
import { Link } from "react-router"
import MedicalChatbot from "./MedicalChatbot"

type SocialIconName = "facebook" | "instagram" | "linkedin" | "twitter" | "whatsapp" | "youtube"

const socialPaths: Record<SocialIconName, ReactNode> = {
  twitter: <path d="M5 4l14 16M19 4 5 20" />,
  facebook: (
    <path d="M14 8h3V4.2c-.5-.1-2.2-.2-4.1-.2C9 4 6.3 6.3 6.3 10.6V14H2v4.2h4.3V24h5.2v-5.8h4.1L16.3 14h-4.8v-3c0-1.2.3-2 2.5-2Z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.7" r=".7" fill="currentColor" stroke="none" />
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
  youtube: (
    <>
      <path
        d="M21 8.2s-.2-1.5-.8-2.2c-.8-.8-1.7-.8-2.1-.9C15.2 4.9 12 4.9 12 4.9s-3.2 0-6.1.2c-.4.1-1.3.1-2.1.9C3.2 6.7 3 8.2 3 8.2S2.8 10 2.8 11.7v1.6c0 1.8.2 3.5.2 3.5s.2 1.5.8 2.2c.8.8 1.9.8 2.4.9 1.7.2 5.8.2 5.8.2s3.2 0 6.1-.2c.4-.1 1.3-.1 2.1-.9.6-.7.8-2.2.8-2.2s.2-1.8.2-3.5v-1.6c0-1.7-.2-3.5-.2-3.5Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="m10 15 5-3-5-3v6Z" fill="#0b133e" stroke="none" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 21l1.7-4.7a8.5 8.5 0 1 1 15.8-4.6Z" />
      <path d="M8.3 7.8c.4 4 3.3 7 7.4 7.7l1.2-1.8-2.4-1.2-1.1 1c-1.7-.7-2.9-1.9-3.6-3.5l.9-1.1-1.1-2.4-1.3 1.3Z" />
    </>
  ),
}

function SocialIcon({ name }: { name: SocialIconName }) {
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
      {socialPaths[name]}
    </svg>
  )
}

function ContactIcon({ type }: { type: "location" | "mail" | "phone" }) {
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
      {type === "location" && (
        <>
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}
      {type === "phone" && (
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L9 10.8a16 16 0 0 0 4.2 4.2l1.2-1.2a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
      )}
      {type === "mail" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}
    </svg>
  )
}

export default function SiteFooter() {
  const [claimOpen, setClaimOpen] = useState(false)
  const [claimCode, setClaimCode] = useState("")

  const closeClaim = () => {
    setClaimOpen(false)
    setClaimCode("")
  }

  useEffect(() => {
    if (!claimOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeClaim()
    }

    document.body.classList.add("modal-open")
    window.addEventListener("keydown", closeOnEscape)
    return () => {
      document.body.classList.remove("modal-open")
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [claimOpen])

  const submitClaim = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setClaimCode(`LR-${Date.now().toString().slice(-8)}`)
  }

  const socialLinks: [SocialIconName, string, string][] = [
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
  ]

  return (
    <>
      <footer id="contacto">
        <div className="footer-accent" />
        <div className="container footer-grid">
          <div className="footer-brand">
            <img src="/images/brand-2.png" alt="Policlínico San Vicente" />
            <p>
              Atención médica integral, cercana y confiable para las familias y
              empresas de Cañete.
            </p>
            <p className="footer-ruc">RUC: 20552415621 · Cañete, Lima, Perú</p>
            <small>Síguenos en nuestras redes</small>
            <div className="footer-socials">
              {socialLinks.map(([icon, label, href]) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  key={label}
                >
                  <SocialIcon name={icon} />
                </a>
              ))}
            </div>
          </div>
          <div className="footer-column">
            <h3>Servicios</h3>
            <Link to="/servicios/especialidades">Especialidades</Link>
            <Link to="/servicios/laboratorio-clinico">Laboratorio clínico</Link>
            <Link to="/servicios/diagnostico">Diagnóstico por imágenes</Link>
            <Link to="/servicios/odontologia">Odontología</Link>
            <Link to="/salud-ocupacional">Salud ocupacional</Link>
          </div>
          <div className="footer-column">
            <h3>Institucional</h3>
            <Link to="/nosotros">Nosotros</Link>
            <Link to="/galeria">Instalaciones</Link>
            <Link to="/documentos">Acreditaciones</Link>
            <Link to="/contacto#cita">Reservar una cita</Link>
            <button
              className="footer-claims-button"
              type="button"
              onClick={() => setClaimOpen(true)}
            >
              Libro de Reclamaciones
            </button>
          </div>
          <div className="footer-column">
            <h3>Soporte</h3>
            <Link to="/contacto">Centro de Ayuda</Link>
            <a href="mailto:policlinicosanvicente@hotmail.com?subject=Solicitud%20de%20documentaci%C3%B3n%20API">
              Documentación API
            </a>
            <a
              href="https://demo.saludocupacionalpsv.com/resultados.php"
              target="_blank"
              rel="noreferrer"
            >
              Estado del Sistema
            </a>
            <Link to="/legal/privacidad">Política de Privacidad</Link>
            <Link to="/legal/terminos-condiciones">Términos de Servicio</Link>
          </div>
          <div className="footer-column footer-contact">
            <h3>Contacto</h3>
            <p>
              <ContactIcon type="location" />
              <span>
                Av. Mariscal Benavides N.° 138
                <br />
                San Vicente de Cañete, Lima
              </span>
            </p>
            <a href="tel:+51922713812">
              <ContactIcon type="phone" />
              922 713 812
            </a>
            <a href="mailto:policlinicosanvicente@hotmail.com">
              <ContactIcon type="mail" />
              <span>policlinicosanvicente@hotmail.com</span>
            </a>
          </div>
        </div>
        <div className="container footer-legal">
          <nav aria-label="Información legal">
            <Link to="/legal/privacidad">Privacidad</Link>
            <Link to="/legal/terminos-condiciones">Términos y condiciones</Link>
            <Link to="/legal/cookies">Cookies</Link>
            <Link to="/legal/proteccion-datos">Protección de datos</Link>
          </nav>
          <div className="footer-copyright">
            <span>
              © 2026 Policlínico San Vicente E.I.RL. Todos los derechos
              reservados.
            </span>
            <span>Desarrollado por Medyxia - Tecnología en Salud E.I.R.L.</span>
          </div>
        </div>
      </footer>
      <MedicalChatbot />

      {claimOpen && (
        <div
          className="claims-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="claims-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeClaim()
          }}
        >
          <div className="claims-modal">
            <button
              className="claims-close"
              type="button"
              onClick={closeClaim}
              aria-label="Cerrar Libro de Reclamaciones"
            >
              ×
            </button>
            {claimCode ? (
              <div className="claims-success">
                <span aria-hidden="true">✓</span>
                <small>Registro completado</small>
                <h2>Tu comunicación fue registrada.</h2>
                <p>
                  Conserva este código para el seguimiento de tu reclamo o
                  queja.
                </p>
                <strong>{claimCode}</strong>
                <button type="button" onClick={closeClaim}>
                  Finalizar
                </button>
              </div>
            ) : (
              <form onSubmit={submitClaim}>
                <div className="claims-heading">
                  <span>Atención al usuario</span>
                  <h2 id="claims-title">Libro de Reclamaciones</h2>
                  <p>
                    Completa la información para registrar formalmente tu
                    reclamo o queja.
                  </p>
                </div>
                <div className="claims-form-grid">
                  <label>
                    Nombre y apellidos
                    <input required autoFocus name="name" />
                  </label>
                  <label>
                    DNI o CE
                    <input required name="document" inputMode="numeric" />
                  </label>
                  <label>
                    Correo electrónico
                    <input required name="email" type="email" />
                  </label>
                  <label>
                    Teléfono
                    <input required name="phone" type="tel" />
                  </label>
                  <label className="claims-full">
                    Servicio o atención relacionada
                    <input required name="service" />
                  </label>
                  <label>
                    Tipo de comunicación
                    <select required name="type" defaultValue="Reclamo">
                      <option>Reclamo</option>
                      <option>Queja</option>
                    </select>
                  </label>
                  <label>
                    Monto reclamado
                    <input name="amount" placeholder="S/ 0.00" />
                  </label>
                  <label className="claims-full">
                    Detalle de lo ocurrido
                    <textarea required name="detail" rows={4} />
                  </label>
                  <label className="claims-full">
                    Pedido o solución esperada
                    <textarea required name="request" rows={3} />
                  </label>
                </div>
                <label className="claims-consent">
                  <input required type="checkbox" name="consent" />
                  Declaro que la información proporcionada es verdadera y
                  autorizo su tratamiento para atender esta comunicación.
                </label>
                <button className="claims-submit" type="submit">
                  Registrar reclamo o queja
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
