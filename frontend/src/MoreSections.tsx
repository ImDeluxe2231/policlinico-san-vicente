import LabShowcase from './LabShowcase';
import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowRight, FlaskConical, CalendarDays, Check, FileText, HeartPulse, ShieldCheck, Stethoscope, Monitor, Home, X, ChevronLeft, ChevronRight } from 'lucide-react';

type Props = { request: (slug: string, company?: boolean) => void; results: () => void };
type Person={name:string;role:string;credentials:string;image:string;service_slug?:string};
const gallery = [
  {image:'instalaciones.jpg',name:'Nuestro equipo en el policlínico',area:'Equipo'},
  {image:'atencion.jpg',name:'Consulta médica',area:'Atención'},
  {image:'laboratorio.jpg',name:'Laboratorio clínico',area:'Diagnóstico'},
  {image:'ecografia.jpg',name:'Servicio de ecografía',area:'Diagnóstico'},
];

export function LabSection({request}:Props){return <LabShowcase request={()=>request('laboratorio-clinico')}/>;}

export function CareSection({request,results}:Props) {
  return <section className="container section care-section" id="tu-atencion"><div className="section-heading"><div><span className="eyebrow">UNA EXPERIENCIA MÁS SENCILLA</span><h2>Te acompañamos.<br /><i>Paso a paso.</i></h2></div><p>Desde que nos escribes hasta que coordinas tu visita, encuentra el siguiente paso con claridad.</p></div><div className="care-steps">{[
    {icon:CalendarDays,title:'Cuéntanos qué necesitas',text:'Elige el servicio y envía tus datos de contacto.',step:'01'},
    {icon:Stethoscope,title:'Coordinamos tu atención',text:'Nuestro equipo confirma contigo disponibilidad e indicaciones.',step:'02'},
    {icon:HeartPulse,title:'Acude a tu cita',text:'Visítanos en San Vicente de Cañete en la fecha coordinada.',step:'03'},
    {icon:FileText,title:'Consulta tus resultados',text:'Te orientamos hacia el acceso correspondiente a tu atención.',step:'04'},
  ].map(item=><article key={item.step}><div className="step-top"><span><item.icon size={25}/></span><small>{item.step}</small></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><div className="digital-banner"><img className="digital-support-photo" src="/images/apoyo/diagnostico.webp" alt="" loading="lazy"/><div className="digital-symbol" aria-hidden="true"><Monitor size={35}/><span/><span/></div><div><span className="eyebrow">ACCESOS DIGITALES</span><h3>Más cerca, también desde tu pantalla.</h3><p>Encuentra los portales existentes del policlínico para consultar tus resultados.</p></div><button className="button" onClick={results}>Ver accesos <ArrowUpRight size={18}/></button></div><div className="home-care"><img className="home-care-photo" src="/images/apoyo/bienestar.webp" alt="" loading="lazy"/><Home size={25}/><div><h3>¿Necesitas atención a domicilio?</h3><p>Consulta los servicios, la cobertura y la disponibilidad antes de coordinar tu atención.</p></div><button className="text-link" onClick={()=>request('atencion-a-domicilio')}>Solicitar información <ArrowRight size={18}/></button></div></section>;
}

export function TeamSection({request}:Props) {
  const [team,setTeam]=useState<Person[]>([]),[error,setError]=useState(false);
  useEffect(()=>{const abort=new AbortController();fetch('/api/equipo/',{signal:abort.signal}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>setTeam(data.professionals)).catch(e=>{if(e.name!=='AbortError')setError(true);});return()=>abort.abort();},[]);
  return <section className="team-section" id="equipo"><div className="container section"><div className="section-heading"><div><span className="eyebrow">NUESTRO EQUIPO MÉDICO</span><h2>Detrás de cada atención,<br /><i>hay personas.</i></h2></div><p>Conoce al equipo presentado por el policlínico. Consulta la disponibilidad del profesional al coordinar tu cita.</p></div><div className="team-grid">{team.map(person=><article className="team-card" key={person.name}><div className="team-photo"><img src={`/images/${person.image}`} alt={person.name} loading="lazy"/><span><Stethoscope size={18}/></span></div><span className="team-role">{person.role}</span><h3>{person.name}</h3><small className="credentials-home">{person.credentials}</small><button className="text-link" onClick={()=>request(person.service_slug||'medicina-general')}>Consultar disponibilidad <ArrowUpRight size={16}/></button></article>)}</div><a className="text-link directory-home-link" href="/equipo-medico/">Conocer al equipo médico <ArrowUpRight size={17}/></a>{error&&<p className="error" role="alert">No pudimos cargar el equipo médico. Consulta con el policlínico para conocer la disponibilidad.</p>}</div></section>;
}

export function GallerySection() {
  const [filter,setFilter]=useState('Todos');
  const [active,setActive]=useState<number|null>(null);
  const visible=gallery.filter(x=>filter==='Todos'||x.area===filter);
  return <section className="container section" id="instalaciones"><div className="section-heading"><div><span className="eyebrow">CONOCE NUESTROS ESPACIOS</span><h2>Un vistazo a tu<br /><i>próxima visita.</i></h2></div><p>Fotografías del policlínico, sus ambientes y su equipo de atención.</p></div><div className="gallery-filters" role="group" aria-label="Filtrar fotografías">{['Todos','Equipo','Atención','Diagnóstico'].map(name=><button key={name} aria-pressed={filter===name} onClick={()=>setFilter(name)}>{name}</button>)}</div><div className="gallery-grid">{visible.map(item=><button className="gallery-item" key={item.image} onClick={()=>setActive(gallery.indexOf(item))} aria-label={`Ampliar fotografía: ${item.name}`}><img src={`/images/${item.image}`} alt={item.name} loading="lazy"/><span><small>{item.area}</small><strong>{item.name}</strong><ArrowUpRight size={22}/></span></button>)}</div><a className="text-link directory-home-link" href="/galeria/">Ver toda la galería <ArrowRight size={17}/></a>{active!==null&&<GalleryDialog item={gallery[active]} close={()=>setActive(null)} prev={()=>setActive((active+gallery.length-1)%gallery.length)} next={()=>setActive((active+1)%gallery.length)}/>}</section>;
}

function GalleryDialog({item,close,prev,next}:{item:typeof gallery[number];close:()=>void;prev:()=>void;next:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{const focus=document.activeElement as HTMLElement;ref.current?.showModal();const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous;focus?.focus();};},[]);
  return <dialog className="gallery-dialog" ref={ref} aria-label={item.name} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===ref.current)close();}} onKeyDown={e=>{if(e.key==='ArrowLeft')prev();if(e.key==='ArrowRight')next();}}><button className="dialog-close icon-button" onClick={close} aria-label="Cerrar fotografía"><X/></button><img src={`/images/${item.image}`} alt={item.name}/><div className="gallery-dialog-bottom"><button className="icon-button" aria-label="Fotografía anterior" onClick={prev}><ChevronLeft/></button><span>{item.name}</span><button className="icon-button" aria-label="Fotografía siguiente" onClick={next}><ChevronRight/></button></div></dialog>;
}

export function DocumentsSection() {
  return <section className="documents-section" id="documentos"><div className="container section"><div className="section-heading"><div><span className="eyebrow">INFORMACIÓN INSTITUCIONAL</span><h2>Conoce nuestros<br /><i>documentos.</i></h2></div><p>Consulta los documentos publicados en los sitios anteriores del policlínico. Se conserva el periodo que identifica a cada archivo.</p></div><div className="documents-grid">{[
    ['Acreditación en salud ocupacional','Periodo 2023–2024','acreditacion-2023-2024.pdf'],
    ['Acreditación en salud ocupacional','Documento publicado en 2023','acreditacion-2022-2023.pdf'],
    ['Resolución de salud ocupacional','Resolución 078-2018','resolucion-078-2018.pdf'],
    ['Constancia de registro','Documento institucional','constancia-registro.pdf'],
    ['Acreditación en salud ocupacional','Periodo 2019–2020','acreditacion-2019-2020.pdf'],
  ].map(([name,date,file])=><a href={`/documents/${file}`} target="_blank" rel="noopener noreferrer" key={file}><span className="document-icon"><FileText size={25}/></span><div><small>{date}</small><h3>{name}</h3><span>Consultar PDF <ArrowUpRight size={15}/></span></div></a>)}</div><a className="text-link directory-home-link" href="/documentos/">Ver biblioteca y referencias institucionales <ArrowRight size={17}/></a><p className="section-footnote"><ShieldCheck size={16}/> Archivo documental: estos documentos históricos no acreditan por sí solos una autorización vigente.</p></div></section>;
}

export function ValuesSection() {
  return <div className="values-grid">{[
    [HeartPulse,'Atención centrada en ti','Personas y familias en el centro de cada consulta.'],
    [ShieldCheck,'Información clara','Orientación para coordinar los detalles de tu atención.'],
    [Monitor,'Conexión digital','Acceso a los sistemas que utiliza el policlínico.'],
  ].map(([Icon,title,text])=>{const Symbol=Icon as typeof HeartPulse;return <article key={String(title)}><Symbol size={24}/><h3>{String(title)}</h3><p>{String(text)}</p><Check size={16}/></article>;})}</div>;
}
