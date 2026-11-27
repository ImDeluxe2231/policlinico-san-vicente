import { OFFICIAL_WHATSAPP, whatsappUrl } from "./approved/contactConfig";
import {DirectContact} from "./approved/ConnectedForm";
import CorporateHome from './CorporateHome';
import RequestIntroPanel from './RequestIntroPanel';
import WhatsAppMark from './WhatsAppMark';
import { useEffect, useRef, useState, lazy, Suspense, type FormEvent } from 'react';
import { ArrowUpRight, ArrowRight, Menu, X, CalendarDays, Check, FileText, LoaderCircle, Sun, Moon } from 'lucide-react';

import InstitutionPages from './InstitutionPages';
import type { ServiceSummary } from './ServicePages';
const ServicePages = lazy(() => import('./ServicePages'));

type Service = ServiceSummary;
type Modal = 'appointment' | 'results' | 'service' | null;
const phone = OFFICIAL_WHATSAPP;
const wa = whatsappUrl();

function Brand({ light = false }: { light?: boolean }) {
  return <a href="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Policlínico San Vicente, inicio"><img src="/images/optimized/logo.webp" alt="" width="54" height="54" /><span><small>POLICLÍNICO</small><strong>San Vicente</strong><em>Salud cerca de ti · Cañete</em></span></a>;
}

export default function App({dialogsOnly=false,suppressIntro=false}:{dialogsOnly?:boolean;suppressIntro?:boolean}={}) {
  const isHome=location.pathname==='/';
  const [,pageGroup,pageSlug]=location.pathname.split('/');
  const [theme, setTheme] = useState<'light'|'dark'>(() => {
    try { const saved=localStorage.getItem('psv-theme'); return saved==='dark' ? 'dark' : 'light'; } catch { return 'light'; }
  });
  useEffect(() => { document.documentElement.dataset.theme=theme; document.documentElement.style.colorScheme=theme; try {localStorage.setItem('psv-theme',theme);} catch { /* La preferencia funciona también sin almacenamiento. */ } }, [theme]);
  const [menu, setMenu] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [catalogError, setCatalogError] = useState(false);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [modal, setModal] = useState<Modal>(null);
  const [selected, setSelected] = useState<Service | null>(null);
  const [kind, setKind] = useState('appointment');
  const [formService,setFormService]=useState('');
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [notice, setNotice] = useState('');
  const [reference, setReference] = useState('');
  const [splash, setSplash] = useState(() => {
    if(dialogsOnly||suppressIntro)return false;
    try { return !sessionStorage.getItem('psv-intro') && !matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
  });
  const dialog = useRef<HTMLDialogElement>(null);
  const requestId = useRef('');
  const autoRequestOpened = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const main = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const toggle = document.querySelector<HTMLButtonElement>('.mobile-toggle');
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenu(false); toggle?.focus(); }
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest('.nav')) setMenu(false);
    };
    const desktop = matchMedia('(min-width: 951px)');
    const resize = () => { if (desktop.matches) setMenu(false); };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    desktop.addEventListener('change', resize);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', outside);
      desktop.removeEventListener('change', resize);
    };
  }, [menu]);

  useEffect(() => {
    if (busy || !modal) return;
    if (reference) {
      dialog.current?.querySelector<HTMLElement>('.success h2')?.focus();
    } else if (Object.keys(errors).length) {
      dialog.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [errors, reference, busy, modal]);

  useEffect(() => {
    if (!splash) return;
    const timer = setTimeout(() => { setSplash(false); try { sessionStorage.setItem('psv-intro', '1'); } catch { /* Storage is optional. */ } }, 2000);
    return () => clearTimeout(timer);
  }, [splash]);
  useEffect(() => { if (main.current) main.current.inert = splash; }, [splash]);
  useEffect(() => {
    const abort = new AbortController();
    fetch('/api/catalogo/', { signal: abort.signal }).then(r => { if (!r.ok) throw Error(); return r.json(); }).then(data => {setServices(data.services);setCatalogLoading(false);}).catch(e => { if (e.name !== 'AbortError') {setCatalogError(true);setCatalogLoading(false);} });
    return () => abort.abort();
  }, []);
  useEffect(() => {
    if (modal) {
      returnFocus.current = document.activeElement as HTMLElement;
      dialog.current?.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      dialog.current?.close();
      document.body.style.overflow = '';
      const trigger = returnFocus.current;
      if (trigger?.isConnected && trigger.getClientRects().length) trigger.focus();
      else if (trigger) document.querySelector<HTMLButtonElement>('.mobile-toggle')?.focus();
    }
    return () => { document.body.style.overflow = ''; };
  }, [modal]);

  useEffect(() => {
    // El montaje de diálogos no debe modificar las secciones del diseño actual.
    if (dialogsOnly || !main.current || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:0.08});
    const sections=main.current.querySelectorAll('main > section:not(.hero), .quick-wrap');
    sections.forEach(section=>{section.classList.add('reveal');observer.observe(section);});
    return()=>{observer.disconnect();sections.forEach(section=>section.classList.remove('reveal'));};
  }, [dialogsOnly]);

  function appointment(service: Service | null = null, type = 'appointment') {
    setSelected(service); setKind(type); setFormService(service?String(service.id):''); setErrors({}); setNotice(''); setReference('');
    requestId.current = crypto.randomUUID(); setModal('appointment'); setMenu(false);
  }
  useEffect(()=>{
    const url=new URL(location.href);
    if(catalogLoading||autoRequestOpened.current||url.pathname!=='/contacto/'||url.searchParams.get('solicitar')!=='1')return;
    autoRequestOpened.current=true;
    appointment();
    url.searchParams.delete('solicitar');
    history.replaceState(history.state,'',url.pathname+url.search+url.hash);
  },[catalogLoading]);
  function close() { if (!busy) setModal(null); }
  useEffect(()=>{
    if(!dialogsOnly)return;
    const open=(event:Event)=>{
      const detail=(event as CustomEvent).detail||{};
      appointment(services.find(service=>service.slug===detail.serviceSlug)||null,detail.kind||'appointment');
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        const form=dialog.current?.querySelector('form');
        for(const [name,value] of Object.entries(detail.values||{})){
          if(['service','consent','website'].includes(name))continue;
          const field=form?.elements.namedItem(name);
          if(field instanceof HTMLInputElement||field instanceof HTMLTextAreaElement){field.value=String(value);}
        }
      }));
    };
    window.addEventListener('psv:request',open);
    return()=>window.removeEventListener('psv:request',open);
  },[dialogsOnly,services]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true); setErrors({}); setNotice('');
    try {
      const csrf = await fetch('/api/csrf/', { credentials: 'same-origin' });
      if (!csrf.ok) throw Error();
      const { csrfToken } = await csrf.json();
      const response = await fetch('/api/solicitudes/', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrfToken }, body: JSON.stringify({ ...data, request_id: requestId.current, kind, consent: data.consent === 'on' }) });
      const result = await response.json();
      if (!response.ok) { setErrors(result.errors || {}); setNotice(result.message || 'No pudimos registrar tu solicitud. Revisa los campos e inténtalo de nuevo.'); }
      else setReference(result.reference);
    } catch { setNotice('No fue posible conectar. Inténtalo nuevamente o comunícate al 922 713 812.'); }
    finally { setBusy(false); }
  }
  function fieldError(name: string) { return errors[name] ? <span className="field-error" id={`error-${name}`}>{errors[name].join(' ')}</span> : null; }
  const serviceBySlug = (slug: string) => services.find(s => s.slug === slug) || null;

  return <>
    {splash && <div className="splash" role="status" aria-label="Bienvenido al Policlínico San Vicente"><div className="splash-logo"><img src="/images/optimized/logo.webp" alt="" /><img src="/images/optimized/logo.webp" alt="" /></div><span>POLICLÍNICO</span><strong>San Vicente</strong></div>}
    {!dialogsOnly && <div ref={main}>
      <header><div className="container nav"><Brand /><button className="theme-toggle icon-button" aria-label={theme==='light' ? 'Activar modo oscuro' : 'Activar modo claro'} onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?<Moon size={21}/>:<Sun size={21}/>}</button><button className="mobile-toggle icon-button" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button><nav id="navigation" className={menu ? 'open' : ''} aria-label="Navegación principal">{[['/servicios/','Servicios'],['/especialidades/','Especialidades'],['/servicios/salud-ocupacional/','Empresas'],['/nosotros/','Nosotros'],['/contacto/','Contacto']].map(([href,label]) => <a key={href} href={href} aria-current={location.pathname===href?'page':undefined} onClick={() => setMenu(false)}>{label}</a>)}<button className="button small" onClick={() => appointment()}><CalendarDays size={16} /> Solicitar cita</button><button className="nav-results" onClick={() => {setModal('results');setMenu(false);}}><FileText size={16}/> Mis resultados</button></nav></div></header>
      <main tabIndex={-1} id="contenido" className={isHome ? "corporate-home" : undefined}>{isHome ? <>
        <CorporateHome services={services} loading={catalogLoading} error={catalogError} request={(slug,company)=>appointment(slug?serviceBySlug(slug):null,company?'company':'appointment')} results={()=>setModal('results')}/>
      </> : ['nosotros','equipo-medico','galeria','documentos','contacto','resultados','novedades','recursos','archivo'].includes(pageGroup) ? <InstitutionPages slug={pageGroup==='novedades'&&pageSlug==='ginecologia'?'ginecologia-informacion':pageGroup} archiveSlug={pageSlug} contact={()=>appointment(null,'contact')} appointment={(slug)=>appointment(serviceBySlug(slug||''))} /> : <Suspense fallback={<div className="container section" role="status">Cargando página de atención…</div>}><ServicePages group={pageGroup} slug={pageSlug||undefined} services={services} catalogError={catalogError} catalogLoading={catalogLoading} request={(service,company)=>appointment(service,company?'company':'appointment')} results={()=>setModal('results')} /></Suspense>}</main>
      <footer><div className="container"><div className="footer-main"><div><Brand light /><p>Atención médica, diagnóstico y salud ocupacional en San Vicente de Cañete.</p></div><div><h3>Explora</h3><a href="/nosotros/">El policlínico</a><a href="/servicios/">Servicios</a><a href="/especialidades/">Especialidades</a><a href="/equipo-medico/">Equipo médico</a><a href="/galeria/">Galería</a></div><div><h3>Podemos ayudarte</h3><button onClick={() => appointment()}>Solicitar cita</button><button onClick={() => setModal('results')}>Acceso a resultados</button><a href="/#empresas">Atención a empresas</a><a href="/servicios/laboratorio-clinico/">Laboratorio clínico</a><a href="/documentos/">Documentos institucionales</a><a href="/novedades/">Publicaciones</a><a href="/archivo/">Archivo institucional</a><a href="/recursos/">Biblioteca de recursos</a></div><div><h3>Contacto</h3><a href="/contacto/">Todos los canales de contacto</a><a href="tel:+51922713812">922 713 812</a><a href="tel:+51972806213">Empresas: 972 806 213</a><a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={13} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Policlínico San Vicente</span><span>San Vicente de Cañete · Lima, Perú</span></div></div></footer>
      <a className="floating-contact" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Contactar al policlínico por WhatsApp"><WhatsAppMark /><span>Escríbenos por WhatsApp</span></a>
    </div>}
    <dialog ref={dialog} onCancel={e => {e.preventDefault();close();}} onClick={e => {if(e.target === dialog.current) close();}} aria-labelledby="dialog-title" className={modal==='appointment'&&!reference?'request-dialog':undefined}><div className="dialog-inner"><button className="dialog-close icon-button" aria-label="Cerrar ventana" onClick={close} disabled={busy}><X /></button>
      {modal === 'results' && <><span className="eyebrow">ACCESOS DEL POLICLÍNICO</span><h2 id="dialog-title">Consulta tus resultados.</h2><p>Selecciona el acceso indicado por el equipo de atención. Se abrirá el sistema externo del policlínico en una nueva pestaña.</p><div className="result-links"><a href="https://www.saludocupacionalpsv.com/login.php" target="_blank" rel="noopener noreferrer">Portal de acceso <ArrowUpRight /></a><a href="https://www.saludocupacionalpsv.com/consulta-online-psv.php" target="_blank" rel="noopener noreferrer">Consulta en línea <ArrowUpRight /></a></div><p className="muted">Si no tienes credenciales o necesitas identificar el acceso correcto, llama al <a href="tel:+51922713812">922 713 812</a>. No compartas tus resultados médicos por este formulario.</p><a className="text-link" href="/resultados/">Ver todos los accesos publicados <ArrowRight size={17}/></a></>}
      {modal === 'service' && <><span className="eyebrow">CONOCE NUESTROS SERVICIOS</span><h2 id="dialog-title">{selected?.name || 'Atención médica'}</h2><p>{selected?.description || 'Consulta con nuestro equipo las opciones de atención disponibles.'}</p><div className="service-advice"><CalendarDays /><p>La disponibilidad, los horarios y las indicaciones se coordinan con el equipo del policlínico antes de tu atención.</p></div><button className="button" onClick={() => appointment(selected)}>Solicitar información o cita <ArrowUpRight size={18} /></button></>}
      {modal === 'appointment' && (reference ? <div className="success"><span className="success-icon"><Check size={30} /></span><span className="eyebrow">SOLICITUD RECIBIDA</span><h2 tabIndex={-1} id="dialog-title">Gracias por escribirnos.</h2><p>Tu solicitud quedó registrada con el código:</p><strong className="reference">{reference}</strong><p>El equipo del policlínico podrá revisar tus datos y contactarte para coordinar la atención. {kind!=='contact'&&<strong>Tu cita aún está pendiente de confirmación.</strong>}</p><button className="button" onClick={close}>Entendido <Check size={18} /></button></div> : <div className="request-layout"><RequestIntroPanel kind={kind}/><div className="request-content"><span className="eyebrow">DAMOS EL PRIMER PASO CONTIGO</span><h2 id="dialog-title">{kind === 'contact'?'Escríbenos tu consulta.':kind === 'company' ? 'Conversemos sobre tu empresa.' : 'Solicita tu próxima cita.'}</h2><p className="form-intro">Comunícate por WhatsApp o teléfono para consultar disponibilidad y coordinar tu atención.</p><DirectContact /></div></div>)}
    </div></dialog>
  </>;
}
