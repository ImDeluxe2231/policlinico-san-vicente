import LabShowcase from './LabShowcase';
import {visual,categoryTone} from './visuals';
import EnterpriseOverview from './EnterpriseOverview';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, CalendarDays, Check, ChevronRight, FileText, FlaskConical, LoaderCircle, MapPin, Phone, Search, ShieldCheck, Stethoscope } from 'lucide-react';

export type ServiceSummary={id:number;name:string;slug:string;category:string;description:string;heading:string;image:string;image_alt:string;image_override?:string;detail_ready:boolean;url:string};
type Professional={name:string;role:string;credentials:string;image:string};
type ServiceDetail=ServiceSummary&{body:string;highlights:string[];faqs:{question:string;answer:string}[];lab_tests:{category:string;name:string;public_note?:string}[];source_sections:{heading:string;body:string}[];professionals:Professional[];seo_description:string};
type Props={group:string;slug?:string;services:ServiceSummary[];catalogError:boolean;catalogLoading:boolean;request:(service:ServiceSummary,company?:boolean)=>void;results:()=>void};
const categories:Record<string,string>={asistencial:'Salud asistencial',laboratorio:'Laboratorio',diagnostico:'Diagnóstico por imágenes',empresas:'Empresas',odontologia:'Odontología',domicilio:'A domicilio',examen:'Otros exámenes',especialidad:'Especialidades'};
const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

export default function ServicePages(props:Props){
  return props.slug?<Detail {...props}/>:<Directory {...props}/>;
}
function Directory({group,services,catalogError,catalogLoading}:Props){
  const specialty=group==='especialidades';
  const available=services.filter(s=>s.detail_ready&&(specialty?s.category==='especialidad':s.category!=='especialidad'));
  useEffect(()=>{document.title=`${specialty?'Especialidades médicas':'Nuestros servicios'} · Policlínico San Vicente`;},[specialty]);
  return <>
    <section className="directory-intro container service-directory-intro">
      <Breadcrumb group={group}/>
      <div className="service-directory-hero">
        <div className="directory-intro-copy">
          <span className="eyebrow">POLICLÍNICO SAN VICENTE · CAÑETE</span>
          <h1>{specialty?<>Encuentra tu<br/><i>especialidad.</i></>:<>Un lugar para<br/><i>cuidar de ti.</i></>}</h1>
          <p>{specialty?'Explora el directorio de especialidades médicas y conoce cómo coordinar tu consulta.':'Atención médica, laboratorio, diagnóstico y salud ocupacional. Conoce cada servicio y encuentra el siguiente paso para tu atención.'}</p>
        </div>
        <div className="service-directory-photo">
          <img src={specialty?'/images/rediseno/consulta-especializada.webp':'/images/rediseno/consulta-familiar.webp'} alt={specialty?'Atención médica en el Policlínico San Vicente':'Imagen ilustrativa de una consulta médica'} fetchPriority="high"/>
          <div className="service-directory-caption"><Stethoscope size={25}/><span>{specialty?'Especialidades médicas':'Servicios para tu bienestar'}<strong>{specialty?'Atención cercana para tu salud.':'Tu salud, en buenas manos.'}</strong></span></div>
        </div>
      </div>
    </section>
    <section className="container section directory-list" aria-label={specialty?'Directorio de especialidades':'Directorio de servicios'}>
      {catalogError?<ErrorState title="No pudimos cargar el directorio."/>:catalogLoading?<Loading/>:<div className="page-cards">{available.map(s=><ServiceCard key={s.id} service={s}/>)}</div>}
      <div className="page-help"><ShieldCheck/><p>La disponibilidad, los horarios y las condiciones de atención se confirman con el policlínico antes de tu visita.</p><a href="tel:+51922713812">922 713 812 <ArrowUpRight size={17}/></a></div>
    </section>
  </>;
}
function Breadcrumb({group,name}:{group:string;name?:string}){
  return <nav className="breadcrumbs" aria-label="Ruta de navegación"><a href="/">Inicio</a><ChevronRight size={14}/>{name?<><a href={`/${group}/`}>{group==='especialidades'?'Especialidades':'Servicios'}</a><ChevronRight size={14}/><span aria-current="page">{name}</span></>:<span aria-current="page">{group==='especialidades'?'Especialidades':'Servicios'}</span>}</nav>;
}
function ServiceCard({service}:{service:ServiceSummary}){
  return <article className={`page-card tone-${categoryTone(service.category)}`}><a href={service.url} tabIndex={-1} aria-hidden="true"><img src={visual(service.slug,undefined,service.image_override)} alt="" loading="lazy"/></a><div><span className="eyebrow">{categories[service.category]||'Atención médica'}</span><h2><a href={service.url}>{service.name}</a></h2><p>{service.description}</p><a className="text-link" href={service.url}>Conocer {service.name.toLocaleLowerCase('es')} <ArrowUpRight size={18}/></a></div></article>;
}
function Loading(){return <div className="page-loading" role="status"><LoaderCircle className="spin" size={24}/><p>Cargando información del policlínico…</p></div>;}
function ErrorState({title,notFound=false}:{title:string;notFound?:boolean}){return <div className="page-loading error-state"><FileText size={35}/><h1>{title}</h1><p>{notFound?'El servicio puede no estar publicado o la dirección puede haber cambiado.':'Puedes volver a intentarlo o comunicarte con el equipo de atención.'}</p><div className="actions">{!notFound&&<button className="button" onClick={()=>location.reload()}>Volver a intentar</button>}<a className="text-link" href="/servicios/">Ver servicios <ArrowRight size={18}/></a></div></div>;}
function Detail({slug,group,services,request,results}:Props){
  const [service,setService]=useState<ServiceDetail|null>(null),[error,setError]=useState(0);
  useEffect(()=>{
    const abort=new AbortController();setService(null);setError(0);
    fetch(`/api/servicios/${encodeURIComponent(slug!)}/`,{signal:abort.signal}).then(async r=>{if(!r.ok){setError(r.status);return;}const data:ServiceDetail=await r.json();setService(data);document.title=`${data.name} · Policlínico San Vicente`;document.querySelector('meta[name="description"]')?.setAttribute('content',data.seo_description||data.description);}).catch(e=>{if(e.name!=='AbortError')setError(503);});
    return()=>abort.abort();
  },[slug]);
  if(error)return <div className="container section"><ErrorState title={error===404?'No encontramos este servicio.':'No pudimos cargar la información.'} notFound={error===404}/></div>;
  if(!service)return <div className="container section"><Loading/></div>;
  const company=service.category==='empresas';
  const connections:Record<string,string[]>={cardiologia:['electrocardiograma','medicina-interna'],ginecologia:['ecografias','salud-asistencial'],traumatologia:['radiografias','diagnostico-por-imagenes'],'laboratorio-clinico':['atencion-a-domicilio','salud-asistencial'],'salud-ocupacional':['audiometria','espirometria','electrocardiograma'],'atencion-a-domicilio':['laboratorio-clinico','radiografias'],ecografias:['ginecologia','diagnostico-por-imagenes'],radiografias:['traumatologia','diagnostico-por-imagenes']};
  const related=services.filter(s=>s.slug!==service.slug&&s.detail_ready).sort((a,b)=>{const weight=(s:ServiceSummary)=>connections[service.slug]?.includes(s.slug)?0:s.category===service.category?1:2;return weight(a)-weight(b);}).slice(0,3);
  const complementary=(service.source_sections||[]).filter((s,i,list)=>normalize(s.body.trim())!==normalize(service.body.trim())&&list.findIndex(other=>normalize(other.body.trim())===normalize(s.body.trim()))===i);
  return <>
    <section className={`container detail-intro tone-${categoryTone(service.category)}`}><Breadcrumb group={group} name={service.name}/><div className="detail-hero"><div><span className="eyebrow">{categories[service.category]||'SERVICIOS DEL POLICLÍNICO'}</span><span className="detail-service-name">{service.name}</span><h1>{service.heading||service.name}</h1><p>{service.description}</p><div className="actions"><button className="button" onClick={()=>request(service,company)}>{company?'Solicitar información empresarial':'Solicitar información o cita'}<ArrowUpRight size={18}/></button><a className="text-link" href={company?'tel:+51972806213':'tel:+51922713812'}><Phone size={17}/>{company?'972 806 213':'922 713 812'}</a></div><div className="detail-location"><MapPin size={17}/><span>San Vicente de Cañete · Atención previa coordinación</span></div></div><div className="detail-photo"><img src={visual(service.slug,undefined,service.image_override)} alt={`Imagen de referencia para ${service.name.toLocaleLowerCase('es')}`} fetchPriority="high"/><span>{company?<Building2 size={20}/>:<Stethoscope size={20}/>}<strong>{service.name}</strong></span></div></div></section>
    {company&&<EnterpriseOverview request={()=>request(service,true)}/>}
    <div className="container detail-navigation"><nav aria-label="Contenido del servicio"><a href="#sobre-el-servicio">Información general</a>{service.highlights.length>0&&<a href="#opciones-de-atencion">Opciones de atención</a>}{service.lab_tests.length>0&&<a href="#catalogo-de-analisis">Catálogo de análisis</a>}{service.professionals.length>0&&<a href="#profesionales-del-servicio">Equipo médico</a>}<a href="#coordina-tu-visita">Cómo solicitar atención</a>{service.faqs.length>0&&<a href="#preguntas-del-servicio">Preguntas frecuentes</a>}</nav></div>
    {service.slug==='laboratorio-clinico'&&<LabShowcase request={()=>request(service)}/>}
    <div className="container detail-layout"><div className="detail-content"><section id="sobre-el-servicio" className="detail-block"><span className="eyebrow">CONOCE LA ATENCIÓN</span><h2>{service.category==='especialidad'?'Sobre esta especialidad':'Acerca del servicio'}</h2>{service.body.split(/\n\s*\n/).map((paragraph,i)=><p key={i}>{paragraph}</p>)}</section>
      {complementary.length>0&&<section className="detail-block service-complements"><span className="eyebrow">DETALLES DE LA ATENCIÓN</span><h2>Información complementaria</h2>{complementary.map(section=><details key={section.heading}><summary>{section.heading}<span>+</span></summary>{section.body.split('\n').filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</details>)}</section>}

      {service.highlights.length>0&&<section className="detail-block" id="opciones-de-atencion"><span className="eyebrow">INFORMACIÓN PARA TU VISITA</span><h2>¿Qué puedes consultar?</h2><ul className="detail-offerings">{service.highlights.filter(Boolean).map(item=><li key={item}><Check size={18}/><span>{item}</span></li>)}</ul></section>}
      {service.lab_tests.length>0&&<LabDirectory tests={service.lab_tests} request={()=>request(service)}/>}
      {service.professionals.length>0&&<section className="detail-block" id="profesionales-del-servicio"><span className="eyebrow">EQUIPO MÉDICO</span><h2>Conoce al profesional</h2><div className="detail-professionals">{service.professionals.map(person=><article key={person.name}><img src={`/images/${person.image}`} alt={person.name} loading="lazy"/><div><h3>{person.name}</h3><p>{person.role}</p><small className="professional-credentials">{person.credentials}</small><button className="text-link" onClick={()=>request(service,company)}>Consultar disponibilidad <ArrowUpRight size={17}/></button></div></article>)}</div><p className="section-footnote">La asignación y disponibilidad del profesional se confirman al coordinar tu atención.</p></section>}
      <section className="detail-block visit-guide" id="coordina-tu-visita"><span className="eyebrow">TE ORIENTAMOS PASO A PASO</span><h2>{company?'Coordina la atención de tu equipo':'Prepara tu próxima visita'}</h2><p>{company?'Cuéntanos qué servicios necesita tu organización. Nuestro equipo coordinará contigo las condiciones de atención.':'Solicita información del servicio y confirma los detalles con nuestro equipo antes de acudir.'}</p><ol className="visit-steps"><li><span>01</span><div><h3>{company?'Comparte tu requerimiento':'Envíanos tu solicitud'}</h3><p>{company?'Indica tu empresa, el servicio de interés y un medio de contacto.':'Selecciona el servicio y completa tus datos de contacto en el formulario.'}</p></div></li><li><span>02</span><div><h3>Confirma los detalles</h3><p>Coordina disponibilidad, fecha, costo e indicaciones con el policlínico.</p></div></li><li><span>03</span><div><h3>{company?'Coordina con tu equipo':'Acude con la información confirmada'}</h3><p>{company?'Comparte con tu organización las indicaciones y condiciones acordadas.':'Consulta si necesitas documentos, una orden médica o preparación para tu atención.'}</p></div></li></ol><div className="visit-guide-note"><ShieldCheck size={20}/><p>La solicitud inicia la coordinación. La cita y sus condiciones se confirman directamente con el equipo de atención.</p></div></section>
      {service.faqs.length>0&&<section className="detail-block detail-faq" id="preguntas-del-servicio"><span className="eyebrow">RESOLVEMOS TUS DUDAS</span><h2>Antes de tu atención</h2>{service.faqs.map(item=><details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</section>}
    </div><aside className="detail-sidebar" aria-label="Coordinar atención"><div className="detail-booking"><span className="booking-icon">{company?<Building2 size={28}/>:<CalendarDays size={28}/>}</span><h2>{company?'Conversemos sobre tu empresa.':'Demos el siguiente paso.'}</h2><p>Envía tus datos y el equipo podrá contactarte para coordinar los detalles.</p><button className="button" onClick={()=>request(service,company)}>{company?'Consultar para mi empresa':'Solicitar atención'}<ArrowUpRight size={17}/></button><small>El envío no confirma una cita ni realiza un cobro.</small><a className="booking-location" href="/contacto/"><MapPin size={16}/><span>Av. Mariscal Benavides N°138<br/>San Vicente de Cañete</span></a><div><Phone size={17}/><a href={company?'tel:+51972806213':'tel:+51922713812'}>{company?'972 806 213':'922 713 812'}</a></div></div><button className="detail-results" onClick={results}><FileText size={23}/><span>¿Ya te atendiste?<strong>Consulta los accesos a resultados</strong></span><ArrowUpRight size={18}/></button><a className="detail-back text-link" href={`/${group}/`}>Ver {group==='especialidades'?'otras especialidades':'todos los servicios'} <ArrowRight size={18}/></a></aside></div>
    {related.length>0&&<section className="related-section"><div className="container section"><div className="section-heading"><div><span className="eyebrow">SIGUE EXPLORANDO</span><h2>{service.category==='especialidad'?'Otras especialidades':'Más servicios del policlínico'}</h2></div><a className="text-link" href={`/${group}/`}>Ver directorio <ArrowRight size={18}/></a></div><div className="page-cards">{related.map(s=><ServiceCard key={s.id} service={s}/>)}</div></div></section>}
  </>;
}
function LabDirectory({tests,request}:{tests:ServiceDetail['lab_tests'];request:()=>void}){
  const [query,setQuery]=useState(''),[category,setCategory]=useState('Todas');
  const filtered=tests.filter(t=>(category==='Todas'||t.category===category)&&normalize(t.name+' '+t.category).includes(normalize(query)));
  const groups=[...new Set(filtered.map(t=>t.category))];
  return <section id="catalogo-de-analisis" className="detail-block lab-directory"><span className="eyebrow">EXPLORA EL CATÁLOGO</span><h2>Encuentra tu análisis</h2><p>Busca por nombre o área. Confirma con el laboratorio el nombre exacto, la disponibilidad y la preparación para el examen indicado.</p><div className="lab-directory-tools"><label className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ej. hemograma, glucosa…" aria-label="Buscar análisis de laboratorio"/></label><label className="directory-select">Área<select value={category} onChange={e=>setCategory(e.target.value)}><option>Todas</option>{[...new Set(tests.map(t=>t.category))].map(c=><option key={c}>{c}</option>)}</select></label></div><p className="lab-result-count" role="status">{filtered.length} análisis encontrados</p>{groups.map(group=><div className="lab-result-group" key={group}><h3><FlaskConical size={19}/>{group}</h3><ul>{filtered.filter(t=>t.category===group).map(t=><li key={t.name}>{t.name}{t.public_note&&<small className="lab-test-note">{t.public_note}</small>}</li>)}</ul></div>)}{!filtered.length&&<div className="empty-results"><p>No encontramos coincidencias. Puedes consultar con nuestro equipo.</p><button className="text-link" onClick={()=>{setQuery('');setCategory('Todas');}}>Limpiar búsqueda</button></div>}<button className="text-link" onClick={request}>Consultar por un análisis <ArrowUpRight size={18}/></button></section>;
}
