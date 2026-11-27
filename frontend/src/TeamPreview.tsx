import {useEffect,useState} from 'react';
import {ArrowRight,ArrowUpRight,Stethoscope} from 'lucide-react';
type Person={name:string;role:string;credentials:string;image:string};
export default function TeamPreview(){
 const [people,setPeople]=useState<Person[]>([]),[status,setStatus]=useState<'loading'|'ready'|'error'>('loading');
 useEffect(()=>{const abort=new AbortController();fetch('/api/equipo/',{signal:abort.signal}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{setPeople(data.professionals);setStatus('ready');}).catch(e=>{if(e.name!=='AbortError')setStatus('error');});return()=>abort.abort();},[]);
 return <section className="container section brand-team" id="equipo"><div className="section-heading"><div><span className="eyebrow">NUESTRO EQUIPO</span><h2>Personas que cuidan.<br/><i>Profesionales que acompañan.</i></h2></div><div><p>Conoce al equipo presentado por el policlínico y consulta su disponibilidad al coordinar tu atención.</p><a className="text-link" href="/equipo-medico/">Conoce al equipo médico <ArrowRight size={18}/></a></div></div>
  {status==='loading'?<p role="status">Cargando equipo médico…</p>:status==='error'?<p role="alert">No pudimos cargar el equipo. <a href="/equipo-medico/">Volver a consultar</a></p>:<div className="brand-team-grid">{people.slice(0,4).map(person=><a className="brand-person" key={person.name} href="/equipo-medico/"><div className="brand-person-photo"><img src={`/images/${person.image}`} alt={person.name} loading="lazy"/><span><Stethoscope size={20}/></span></div><div className="brand-person-copy"><span className="eyebrow">{person.role}</span><h3>{person.name}</h3><p>{person.credentials}</p><span className="brand-person-action">Conocer perfil <ArrowUpRight size={17}/></span></div></a>)}</div>}
 </section>;
}
