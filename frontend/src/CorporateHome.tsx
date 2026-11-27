import usePageVisible from './usePageVisible';
import {useEffect,useState} from 'react';
import {ArrowRight,ArrowUpRight,FileText,Phone,ShieldCheck,HeartPulse,Building2,Stethoscope,Users,Target,TrendingUp} from 'lucide-react';
import type {ServiceSummary} from './ServicePages';
import SpecialtyShowcase from './SpecialtyShowcase';
import {ClientsSection} from './InstitutionPages';
import TeamPreview from './TeamPreview';

type Props={services:ServiceSummary[];loading:boolean;error:boolean;request:(slug?:string,company?:boolean)=>void;results:()=>void};
const scenes=[
 {image:'optimized/instalaciones.webp',label:'Personas que cuidan de personas',text:'Conoce el Policlínico San Vicente'},
 {image:'rediseno/procedimiento.webp',label:'Cuidado en cada detalle',text:'Atención y apoyo al diagnóstico'},
 {image:'rediseno/fachada.webp',label:'Cerca de ti, en Cañete',text:'Encuentra tu próxima atención'},
];
const serviceTiles=[
 {name:'Consultas médicas',text:'Encuentra la especialidad que necesitas.',image:'acceso-digital',url:'/especialidades/',tone:'blue'},
 {name:'Análisis clínicos',text:'Explora el catálogo de estudios del laboratorio.',image:'laboratorio-muestras',url:'/servicios/laboratorio-clinico/',tone:'teal'},
 {name:'Ecografías',text:'Conoce los estudios de diagnóstico por imágenes.',image:'ecografia-estudio',url:'/servicios/ecografias/',tone:'blue'},
 {name:'Salud ocupacional',text:'Coordinación y atención para tu organización.',image:'ocupacional-equipo',url:'/servicios/salud-ocupacional/',tone:'amber'},
 {name:'Radiografía digital',text:'Consulta las opciones para tu estudio.',image:'/images/apoyo/radiografia.webp',url:'/servicios/radiografias/',tone:'blue'},
 {name:'Odontología',text:'Conoce nuestro consultorio dental.',image:'odontologia-atencion',url:'/servicios/consultorio-dental/',tone:'teal'},
 {name:'Atención a domicilio',text:'Coordina cobertura y disponibilidad.',image:'domicilio-atencion',url:'/servicios/atencion-a-domicilio/',tone:'teal'},
 {name:'Resultados en línea',text:'Ingresa al acceso indicado para tu atención.',image:'resultados-digitales',url:'/resultados/',tone:'blue'},
];
export default function CorporateHome({services,loading,error,request}:Props){
 const pageVisible=usePageVisible();
 const [scene,setScene]=useState(0),[hover,setHover]=useState(false),[query,setQuery]=useState('');
 useEffect(()=>{if(!pageVisible||hover||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const id=setInterval(()=>setScene(s=>(s+1)%scenes.length),6000);return()=>clearInterval(id);},[hover,pageVisible]);
 const specialties=services.filter(s=>s.category==='especialidad'&&s.detail_ready&&s.name.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es')));
 return <>
  <section className="renew-hero reference-hero" id="inicio"><div className="medical-cross cross-one" aria-hidden="true">+</div><div className="medical-cross cross-two" aria-hidden="true">+</div><div className="medical-cross cross-three" aria-hidden="true">+</div><div className="container renew-hero-grid">
   <div className="renew-hero-copy"><span className="eyebrow welcome-pill"><HeartPulse size={20}/> BIENVENIDOS A</span><h1>Policlínico<br/><em>San Vicente</em></h1><p>Atención médica para ti y tu familia. Especialidades, diagnóstico y salud ocupacional, con un equipo que te acompaña en cada paso.</p><div className="actions"><a className="button hero-about-button" href="/nosotros/">Conócenos <span><ArrowRight size={20}/></span></a><a className="hero-outline-button" href="#servicios">Nuestros servicios <ArrowRight size={20}/></a></div><div className="hero-institution-links"><a href="/nosotros/"><Users/><strong>Quiénes somos</strong><ArrowRight/></a><a href="/nosotros/#mision"><Target/><strong>Misión</strong><ArrowRight/></a><a href="/nosotros/#vision"><TrendingUp/><strong>Visión</strong><ArrowRight/></a></div></div>
   <div className="renew-hero-art" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocusCapture={()=>setHover(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setHover(false);}} aria-roledescription="carrusel" aria-label="Conoce el policlínico">
    <div className="renew-hero-images">{scenes.map((s,i)=><img key={s.image} src={`/images/${s.image}`} alt={s.label} className={i===scene?'active':''} aria-hidden={i!==scene} decoding="async" width={1280} height={853} fetchPriority={i===0?'high':'auto'}/>)}</div>
    <div className="renew-photo-caption"><span>{scenes[scene].text}</span><strong>{scenes[scene].label}</strong><div className="renew-dots">{scenes.map((s,i)=><button key={s.image} aria-label={`Mostrar ${s.label}`} aria-pressed={scene===i} onClick={()=>setScene(i)}/>)}</div></div>

   </div>
  </div></section>
  <div className="container reference-benefits">{[
   {Icon:Stethoscope,title:'Amplia gama de servicios',text:'Consultas, análisis y diagnóstico en un mismo lugar.',href:'/servicios/'},
   {Icon:Users,title:'Atención para tu familia',text:'Encuentra la especialidad para tu próxima atención.',href:'/especialidades/'},
   {Icon:ShieldCheck,title:'Conoce a nuestro equipo',text:'Personas que acompañan el cuidado de tu salud.',href:'/equipo-medico/'},
   {Icon:FileText,title:'Resultados en línea',text:'Consulta los accesos digitales del policlínico.',href:'/resultados/'},
  ].map(item=><a href={item.href} key={item.title}><span><item.Icon/></span><div><strong>{item.title}</strong><p>{item.text}</p></div></a>)}</div>
  <section className="container section renew-services" id="servicios"><div className="section-heading"><div><span className="eyebrow">CUIDADO QUE CONECTA CONTIGO</span><h2>¿Cómo podemos<br/><i>ayudarte hoy?</i></h2></div><div><p>Encuentra el servicio y conoce los detalles antes de coordinar tu atención.</p><a className="text-link" href="/servicios/">Todos los servicios <ArrowRight size={18}/></a></div></div><div className="renew-service-grid">{serviceTiles.map((s,i)=><a className={`renew-service tone-${s.tone}`} href={s.url} key={s.name}><div className="renew-service-image"><img src={s.image.startsWith('/')?s.image:`/images/rediseno/${s.image}.webp`} alt="" loading="lazy"/><span>{String(i+1).padStart(2,'0')}</span></div><div className="renew-service-copy"><h3>{s.name}</h3><p>{s.text}</p><span>Conocer más <ArrowUpRight size={18}/></span></div></a>)}</div>{error&&<p role="alert">No pudimos cargar el catálogo actualizado. Comunícate al 922 713 812.</p>}</section>
  <SpecialtyShowcase services={specialties} query={query} onQuery={setQuery} loading={loading} error={error}/>
  <section className="container section renew-enterprise" id="empresas"><div className="renew-enterprise-photo"><img src="/images/rediseno/equipo-clinico.webp" alt="Equipo del policlínico" loading="lazy"/><span><Building2/> SALUD OCUPACIONAL</span></div><div><span className="eyebrow">BIENESTAR PARA TU ORGANIZACIÓN</span><h2>Tu equipo avanza.<br/><i>Su salud también.</i></h2><p>Conoce los servicios de salud ocupacional y coordina las evaluaciones que necesita tu empresa.</p><div className="renew-enterprise-tags"><span>Evaluaciones ocupacionales</span><span>Coordinación empresarial</span><span>Acceso a resultados</span></div><div className="actions"><button className="button" onClick={()=>request('salud-ocupacional',true)}>Solicitar información <ArrowUpRight size={18}/></button><a className="text-link" href="/servicios/salud-ocupacional/">Explorar atención a empresas <ArrowRight size={18}/></a></div></div></section>
  <section className="brand-about" id="nosotros"><div className="container section brand-about-grid"><div className="brand-about-visual"><img src="/images/rediseno/medico-consultorio.webp" alt="Profesional del policlínico en su consultorio" loading="lazy"/><span><ShieldCheck/><span>POLICLÍNICO SAN VICENTE<strong>Salud cerca de ti.</strong></span></span></div><div className="brand-about-copy"><span className="eyebrow">QUIÉNES SOMOS</span><h2>El cuidado empieza<br/>con la <i>confianza.</i></h2><p>Somos el Policlínico San Vicente. Reunimos salud asistencial, salud ocupacional y laboratorio clínico en San Vicente de Cañete.</p><p>Conoce nuestra historia, los principios que orientan nuestra atención y la información institucional del policlínico.</p><div className="brand-about-values"><a href="/nosotros/#mision"><Target/>Nuestra misión<ArrowUpRight size={15}/></a><a href="/nosotros/#vision"><TrendingUp/>Nuestra visión<ArrowUpRight size={15}/></a></div><div className="actions"><a className="button" href="/nosotros/">Conoce el policlínico <ArrowRight size={18}/></a><a className="text-link" href="/galeria/">Nuestros espacios <ArrowUpRight size={18}/></a></div><div className="brand-about-resources"><a href="/documentos/">Documentos institucionales</a><span aria-hidden="true">·</span><a href="/novedades/">Publicaciones</a></div></div></div></section>
  <TeamPreview/>
  <div className="container renew-client-band"><ClientsSection/></div>
  <section className="renew-contact" id="contacto"><div className="container"><div><span className="eyebrow">ESTAMOS CERCA</span><h2>Hablemos de tu<br/>próxima atención.</h2><p>Av. Mariscal Benavides N°138 · San Vicente de Cañete</p><div className="actions"><a className="button" href="/contacto/">Ubicación y canales de contacto <ArrowUpRight size={18}/></a><a className="renew-contact-phone" href="tel:+51922713812"><Phone size={20}/> 922 713 812</a></div></div><img src="/images/rediseno/enfermeria.webp" alt="Personal del policlínico" loading="lazy"/></div></section>
 </>;
}
