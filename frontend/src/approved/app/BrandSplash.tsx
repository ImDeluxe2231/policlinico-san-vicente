import {useEffect, useRef, useState, type CSSProperties} from 'react'
import {aliases} from '../router'
import './brand-splash.css'

type Phase = 'intro' | 'navigation' | 'arrival' | 'idle'
const HANDOFF = 'psv-splash-handoff'
const normalize = (url: URL) => {
  const path = url.pathname.replace(/\/$/, '') || '/'
  const canonical = aliases[path] || (path.startsWith('/especialidades/') ? `/servicios/especialidades/${path.split('/')[2]}` : path)
  return `${url.origin}${canonical}${url.search}${url.hash}`
}

function initialPhase(): Phase {
  // A document navigation continues the same transition instead of replaying the welcome.
  try {
    const handoff = JSON.parse(sessionStorage.getItem(HANDOFF) || 'null')
    sessionStorage.removeItem(HANDOFF)
    if (handoff && Date.now() - handoff.at >= 0 && Date.now() - handoff.at < 15000
      && normalize(new URL(handoff.href)) === normalize(new URL(location.href))) return 'arrival'
  } catch { /* La animación funciona también sin almacenamiento. */ }
  return 'intro'
}

// Read once per document: React StrictMode must not consume the handoff twice.
const documentPhase = initialPhase()

export default function BrandSplash() {
  const [phase, setPhase] = useState<Phase>(documentPhase)
  const [sequence, setSequence] = useState(0)
  const [label, setLabel] = useState('Salud cerca de ti, en Cañete')
  const pending = useRef<URL | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const recovery = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const phaseRef = useRef(phase)
  const previousFocus = useRef<HTMLElement | null>(null)
  const finishRef = useRef<() => void>(() => {})
  phaseRef.current = phase
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const duration = phase === 'navigation' ? 1400 : phase === 'arrival' ? 320 : 2600

  function finish() {
    clearTimeout(timer.current)
    const destination = pending.current
    pending.current = null
    if (!destination) { setPhase('idle'); return }
    const current = new URL(location.href)
    if (destination.pathname.replace(/\/$/, '') === current.pathname.replace(/\/$/, '') && destination.search === current.search) {
      setPhase('idle')
      if (destination.hash !== current.hash) history.pushState(null, '', destination.href)
      requestAnimationFrame(() => requestAnimationFrame(() => {
        let target: HTMLElement | null = null
        try { target = destination.hash ? document.getElementById(decodeURIComponent(destination.hash.slice(1))) : null } catch { /* Un fragmento mal formado no bloquea la página. */ }
        if (target) {
          target.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})
          const hadTabIndex = target.hasAttribute('tabindex')
          if (!hadTabIndex) target.setAttribute('tabindex', '-1')
          target.focus({preventScroll:true})
          if (!hadTabIndex) target.addEventListener('blur',()=>target?.removeAttribute('tabindex'),{once:true})
        } else window.scrollTo({top:0,behavior:reduced?'instant':'smooth'})
      }))
      return
    }
    try { sessionStorage.setItem(HANDOFF, JSON.stringify({href:destination.href, at:Date.now()})) } catch { /* El enlace sigue funcionando sin sessionStorage. */ }
    // Recover if navigation is cancelled by the browser or cannot start.
    recovery.current = setTimeout(()=>setPhase('idle'), 3500)
    location.assign(destination.href)
  }
  finishRef.current = finish

  useEffect(() => {
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('header .nav a') : null
      if (!anchor || anchor.download || (anchor.target && anchor.target !== '_self')) return
      const destination = new URL(anchor.href, location.href)
      if (destination.origin !== location.origin || !/^https?:$/.test(destination.protocol)) return
      if (anchor.getAttribute('href') === '#') return
      if (phaseRef.current !== 'idle') { event.preventDefault(); return }
      event.preventDefault()
      previousFocus.current = anchor
      pending.current = destination
      setLabel((anchor.querySelector('strong')?.textContent || anchor.textContent || 'Tu siguiente sección').trim().replace(/\s+/g,' ').slice(0,60))
      setSequence(value=>value+1)
      setPhase('navigation')
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || phaseRef.current === 'idle') return
      event.preventDefault()
      clearTimeout(timer.current)
      clearTimeout(recovery.current)
      pending.current = null
      setPhase('idle')
      requestAnimationFrame(()=>previousFocus.current?.focus({preventScroll:true}))
    }
    const restore = (event: PageTransitionEvent) => {
      if (event.persisted) { clearTimeout(timer.current);clearTimeout(recovery.current);pending.current=null;setPhase('idle') }
    }
    document.addEventListener('click', click)
    document.addEventListener('keydown', escape)
    window.addEventListener('pageshow', restore)
    return () => {
      document.removeEventListener('click', click)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('pageshow', restore)
      clearTimeout(timer.current)
      clearTimeout(recovery.current)
    }
  }, [])

  useEffect(() => {
    if (phase === 'idle') return
    timer.current = setTimeout(()=>finishRef.current(), duration)
    const regions = Array.from(document.querySelectorAll<HTMLElement>('#approved-design, #legacy-design, #psv-cookie-notice'))
    const states = regions.map(element=>element.inert)
    regions.forEach(element=>element.inert=true)
    document.body.dataset.brandSplash = 'active'
    return () => {
      clearTimeout(timer.current)
      regions.forEach((element,index)=>element.inert=states[index])
      delete document.body.dataset.brandSplash
    }
  }, [phase, sequence, duration])

  if (phase === 'idle') return null

  return <div key={sequence} id="psv-brand-splash" className={`psv-splash-${phase}`} style={{'--psv-splash-time':`${duration}ms`} as CSSProperties}>
    <div className="psv-splash-ambient" aria-hidden="true"><i/><i/></div>
    <div className="psv-splash-brand" role="status" aria-live="polite" aria-label={phase==='navigation'?`Abriendo ${label}`:'Bienvenido al Policlínico San Vicente'}>
      <div className="psv-splash-mark" aria-hidden="true">
        <svg className="psv-splash-rings" viewBox="0 0 240 240" fill="none"><defs><linearGradient id="psv-trace" x1="20" y1="20" x2="220" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#1176bd"/><stop offset=".5" stopColor="#1bd6d0"/><stop offset="1" stopColor="#bf9643"/></linearGradient></defs><circle className="psv-ring-guide" cx="120" cy="120" r="108"/><circle className="psv-ring-light" cx="120" cy="120" r="108" pathLength="100"/><path className="psv-ring-gold" d="M120 22a98 98 0 0 1 98 98M120 218a98 98 0 0 1-98-98" pathLength="100"/></svg>
        <div className="psv-splash-mark-core"><svg className="psv-splash-official" viewBox="0 0 240 240" aria-hidden="true"><defs><mask id="psv-official-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="240" style={{maskType:'luminance'}}><rect width="240" height="240" fill="black"/><g fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round"><path className="psv-logo-stroke psv-logo-arc" pathLength="100" strokeWidth="14" d="M204 45C167 1 91 0 49 36S-1 134 21 192"/><path className="psv-logo-stroke psv-logo-letter-s" pathLength="100" strokeWidth="48" d="M101 53C77 25 44 48 63 75S120 97 94 124S48 134 49 117"/><path className="psv-logo-stroke psv-logo-symbol" pathLength="100" strokeWidth="53" d="M147 47L147 131"/><path className="psv-logo-stroke psv-logo-letter-v" pathLength="100" strokeWidth="38" d="M105 119L143 180L178 118"/><path className="psv-logo-stroke psv-logo-hand" pathLength="100" strokeWidth="53" d="M39 211L97 208L143 207L177 192L190 201L168 224L93 218L39 220"/></g><rect className="psv-logo-complete" width="240" height="240" fill="white"/></mask></defs><image className="psv-logo-guide" href="/images/logo-oficial.png" width="240" height="240" preserveAspectRatio="xMidYMid meet"/><image className="psv-logo-original" href="/images/logo-oficial.png" width="240" height="240" preserveAspectRatio="xMidYMid meet" mask="url(#psv-official-reveal)"/></svg></div>
        <div className="psv-splash-orbit"><i/></div>
        <span className="psv-splash-shadow"/>
      </div>
      <div className="psv-splash-name"><span>Policlínico</span><strong>San Vicente</strong><div className="psv-splash-city"><i/>CAÑETE<i/></div></div>
      {phase==='navigation' && <p className="psv-splash-caption">{label}</p>}
      <svg className="psv-splash-pulse" aria-hidden="true" viewBox="0 0 280 40" fill="none"><defs><linearGradient id="psv-pulse-gradient"><stop stopColor="#0c6693"/><stop offset=".5" stopColor="#10c9c8"/><stop offset="1" stopColor="#0c6693"/></linearGradient></defs><path className="psv-pulse-base" d="M2 22h61l8-5 9 10 12-22 13 32 12-25 10 10h40l8-5 9 10 12-22 13 32 12-25 10 10h47" pathLength="100"/><path className="psv-pulse-scan" d="M2 22h61l8-5 9 10 12-22 13 32 12-25 10 10h40l8-5 9 10 12-22 13 32 12-25 10 10h47" pathLength="100"/></svg>
    </div>
  </div>
}
