import {visual} from './visuals';
import { useEffect, useRef, type CSSProperties } from 'react';
import { Activity, ArrowRight, ArrowUpRight, Brain, HeartPulse, Search, ShieldCheck, Stethoscope, Bone, Flower2, MessageCircle, Sparkles } from 'lucide-react';
import type { ServiceSummary } from './ServicePages';
import './specialty-showcase.css';

const details = [
  { match:'cardiolog', icon:HeartPulse, text:'Consulta de cardiología y orientación sobre la disponibilidad del especialista y los estudios publicados.', color:'blue' },
  { match:'neurolog', icon:Brain, text:'Conoce la consulta de neurología y coordina con nuestro equipo la atención del especialista.', color:'blue' },
  { match:'psiquiatr', icon:Sparkles, text:'Información sobre la consulta de psiquiatría y coordinación de una cita con el equipo de atención.', color:'blue' },
  { match:'medicina general', icon:Stethoscope, text:'Consultas médicas generales y coordinación con los servicios de salud asistencial del policlínico.', color:'teal' },
  { match:'medicina interna', icon:Activity, text:'Conoce la consulta de medicina interna y confirma los detalles para tu visita con el profesional.', color:'blue' },
  { match:'ginecolog', icon:Flower2, text:'Consulta ginecológica, planificación familiar e información sobre los servicios publicados de la especialidad.', color:'blue' },
  { match:'psicolog', icon:MessageCircle, text:'Explora las opciones de consulta psicológica y solicita información sobre disponibilidad del profesional.', color:'teal' },
  { match:'traumatolog', icon:Bone, text:'Consulta de traumatología e información para coordinar la atención especializada y los estudios publicados.', color:'amber' },
];
const normalize=(text:string)=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

export default function SpecialtyShowcase({services,query,onQuery,loading,error}:{services:ServiceSummary[];query:string;onQuery:(value:string)=>void;loading:boolean;error:boolean}){
  const section=useRef<HTMLElement>(null);
  useEffect(()=>{
    const root=section.current;
    if(!root)return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.add('specialties-entered');return;}
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){root.classList.add('specialties-entered');observer.disconnect();}
    },{threshold:.1});
    observer.observe(root);return()=>observer.disconnect();
  },[]);
  return <section ref={section} className="specialties-section specialty-showcase" id="especialidades" aria-labelledby="specialty-heading">
    <div className="specialty-ambient" aria-hidden="true"/>
    <div className="container section">
      <div className="specialty-introduction">
        <div><span className="eyebrow">ESPECIALIDADES MÉDICAS</span><h2 id="specialty-heading">Encuentra a quién<br/>confiar tu <i>salud.</i></h2><p>Conoce nuestras especialidades y encuentra la atención que necesitas para tu próxima visita.</p></div>

      </div>
      <div className="specialty-toolbar"><span><span className="specialty-status-dot"/> Explora nuestras especialidades</span><label className="search"><Search size={19}/><input value={query} onChange={e=>onQuery(e.target.value)} placeholder="¿Qué especialidad buscas?" aria-label="Buscar especialidad médica"/>{query&&<button type="button" className="specialty-clear" onClick={()=>onQuery('')} aria-label="Limpiar búsqueda">×</button>}</label></div>
      <div className="specialties specialty-cards">{services.map(s=>{
        const info=details.find(item=>normalize(s.name).includes(item.match));
        const Icon=info?.icon||Stethoscope;
        const index=info?details.indexOf(info):0;
        return <a key={s.id} href={s.url} className={`specialty-tile specialty-${info?.color||'blue'}`} style={{'--tile-delay':`${index*65}ms`} as CSSProperties}>
          <img className="specialty-photo" src={visual(s.slug,undefined,s.image_override)} alt="" loading="lazy"/><span className="specialty-photo-shade" aria-hidden="true"/><span className="specialty-tile-top"><span className="specialty-icon"><Icon size={27} strokeWidth={1.7}/></span><span className="specialty-index">{String(index+1).padStart(2,'0')}</span></span>
          <h3>{s.name}</h3><p>{s.description||info?.text||'Conoce la atención de esta especialidad.'}</p><span className="specialty-tile-footer">Conocer especialidad <span><ArrowUpRight size={18}/></span></span>
        </a>;
      })}</div>
      <p className="specialty-feedback" role="status">{loading?'Cargando especialidades…':error?'No pudimos cargar las especialidades. Intenta recargar la página o comunícate con el policlínico.':!services.length?'No encontramos esa especialidad. Prueba otro nombre o consulta con nuestro equipo.':query?`${services.length} ${services.length===1?'especialidad encontrada':'especialidades encontradas'}.`:''}</p>
      <div className="specialty-bottom"><p><ShieldCheck size={19}/> Consulta los horarios y la disponibilidad antes de tu visita.</p><a className="text-link directory-home-link" href="/especialidades/">Ver el directorio completo <ArrowRight size={18}/></a></div>
    </div>
  </section>;
}
