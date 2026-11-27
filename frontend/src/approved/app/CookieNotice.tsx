import {useEffect, useRef, useState} from 'react'
import './cookie-notice.css'

export const COOKIE_NOTICE_EVENT = 'psv-cookie-notice-open'
const STORAGE_KEY = 'psv-cookie-notice'
const VERSION = 1
const MAX_AGE = 180 * 24 * 60 * 60 * 1000

function needsNotice() {
  try {
    const record = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    return !record || record.version !== VERSION || !Number.isFinite(record.acknowledgedAt)
      || record.acknowledgedAt > Date.now() || Date.now() - record.acknowledgedAt >= MAX_AGE
  } catch { return true }
}

export default function CookieNotice() {
  const [visible, setVisible] = useState(needsNotice)
  const noticeRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const reopen = () => {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      setVisible(true)
      requestAnimationFrame(() => buttonRef.current?.focus())
    }
    window.addEventListener(COOKIE_NOTICE_EVENT, reopen)
    return () => window.removeEventListener(COOKIE_NOTICE_EVENT, reopen)
  }, [])

  useEffect(() => {
    if (!visible || !noticeRef.current) return
    const updateHeight = () => {
      document.documentElement.style.setProperty('--psv-cookie-notice-height', `${noticeRef.current?.getBoundingClientRect().height || 0}px`)
    }
    document.body.dataset.cookieNotice = 'open'
    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    observer.observe(noticeRef.current)
    return () => {
      observer.disconnect()
      delete document.body.dataset.cookieNotice
      document.documentElement.style.removeProperty('--psv-cookie-notice-height')
    }
  }, [visible])

  function acknowledge() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({version: VERSION, acknowledgedAt: Date.now()})) } catch { /* Se puede cerrar también si el navegador bloquea el almacenamiento. */ }
    setVisible(false)
    if (returnFocus.current?.isConnected) returnFocus.current.focus({preventScroll:true})
  }

  if (!visible) return null

  return <aside id="psv-cookie-notice" ref={noticeRef} role="region" aria-labelledby="psv-cookie-title">
    <div className="psv-cookie-inner">
      <span className="psv-cookie-icon" aria-hidden="true"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="m8 12 2.5 2.5L16 9"/></svg></span>
      <div className="psv-cookie-copy">
        <h2 id="psv-cookie-title">Tu privacidad también es parte de nuestro cuidado.</h2>
        <p>Usamos almacenamiento local para recordar tu modo claro u oscuro y cookies técnicas en las funciones que las requieren. No utilizamos cookies publicitarias ni analítica propia. El mapa de Contacto se conecta con Google al cargar esa página.</p>
        <div className="psv-cookie-links"><a href="/legal/cookies">Política de cookies</a><span aria-hidden="true">·</span><a href="/legal/privacidad">Privacidad</a></div>
      </div>
      <div className="psv-cookie-actions">
        <button ref={buttonRef} type="button" onClick={acknowledge}>Entendido <span aria-hidden="true">✓</span></button>
        <small>Este aviso no solicita autorización para publicidad.</small>
      </div>
    </div>
  </aside>
}
