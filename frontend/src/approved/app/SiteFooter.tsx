import {whatsappUrl} from "../contactConfig"
import SocialNetworkLink, {OFFICIAL_SOCIAL_LINKS} from "./SocialNetworkLink"
import {DirectContact} from "../ConnectedForm"
import { FormEvent, useEffect, useState } from "react"
import { Link } from "../router"
import MedicalChatbot from "./MedicalChatbot"
import {COOKIE_NOTICE_EVENT} from './CookieNotice'
import {useRef} from 'react'
import {postJson} from '../ConnectedForm'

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
  const [claimBusy,setClaimBusy]=useState(false)
  const [claimError,setClaimError]=useState('')
  const claimRequest=useRef(crypto.randomUUID())

  const closeClaim = () => {
    setClaimOpen(false)
    setClaimCode("")
    setClaimError('')
    claimRequest.current=crypto.randomUUID()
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

  const submitClaim = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if(claimBusy)return
    const values=Object.fromEntries(new FormData(event.currentTarget).entries())
    setClaimBusy(true);setClaimError('')
    try{
      const result=await postJson('/api/reclamos/',{...values,request_id:claimRequest.current,consent:values.consent==='on',amount:String(values.amount||'').replace(/^S\/?\s*/i,'').replace(',','.')})
      setClaimCode(result.reference)
    }catch(error){setClaimError(error instanceof Error?error.message:'No fue posible registrar. Intenta nuevamente.')}
    finally{setClaimBusy(false)}
  }


  return (
    <>
      <footer id="contacto">
        <div className="footer-accent" />
        <div className="container footer-grid">
          <div className="footer-brand">
            <img src="/images/approved/brand-2.webp" alt="Policlínico San Vicente" />
            <p>
              Atención médica integral, cercana y confiable para las familias y
              empresas de Cañete.
            </p>
            <p className="footer-ruc">RUC: 20552415621 · Cañete, Lima, Perú</p>
            <small>Síguenos en nuestras redes</small>
            <div className="footer-socials">
              {OFFICIAL_SOCIAL_LINKS.map(([icon, label, href]) => (
                <SocialNetworkLink key={label} name={icon} label={label} href={href} />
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
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <ContactIcon type="phone" />
              WhatsApp: 972 806 213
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
            <button className="cookie-notice-reopen" type="button" onClick={()=>window.dispatchEvent(new Event(COOKIE_NOTICE_EVENT))}>Aviso de cookies</button>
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
              <DirectContact />
            )}
          </div>
        </div>
      )}
    </>
  )
}
