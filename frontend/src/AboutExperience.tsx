import usePageVisible from './usePageVisible';
import {useEffect,useRef,useState,type KeyboardEvent} from 'react';
import {ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,FileText,HeartPulse,ShieldCheck,Target,TrendingUp,Users,Building2,Scale,Stethoscope} from 'lucide-react';

type Block={heading:string;body:string;source_url:string};
type Person={name:string;role:string;credentials:string;image:string};
const tabs=[{id:'quienes-somos',label:'Quiénes somos',Icon:Users},{id:'mision',label:'Misión',Icon:Target},{id:'vision',label:'Visión',Icon:TrendingUp},{id:'transparencia',label:'Transparencia',Icon:FileText}];
const photos=[
 {src:'/images/optimized/recepcion-referencia.webp',title:'Conoce nuestra institución',text:'Nuestra identidad y compromiso con el cuidado de tu salud.',alt:'Imagen referencial de una recepción médica'},
 {src:'/images/rediseno/equipo-institucional.webp',title:'Personas que cuidan de personas',text:'Nuestro equipo, cerca de la comunidad de Cañete.',alt:'Equipo del Policlínico San Vicente'},
 {src:'/images/optimized/vision-referencia.webp',title:'La atención comienza por escucharte',text:'Un espacio para coordinar el cuidado de tu salud.',alt:'Imagen ilustrativa de una consulta médica'},
 {src:'/images/optimized/documentos-referencia.webp',title:'Información a tu alcance',text:'Conoce los documentos y referencias institucionales.',alt:'Imagen de referencia de la gestión digital de información médica'},
];
const initialTab=()=>{const hash=location.hash.slice(1);return tabs.some(t=>t.id===hash)?hash:hash==='historia'?'quienes-somos':'quienes-somos';};
export default function AboutExperience({blocks}:{blocks:Block[]}){
 const pageVisible=usePageVisible();
 const [active,setActive]=useState(initialTab),[slide,setSlide]=useState(()=>Math.max(0,tabs.findIndex(t=>t.id===initialTab()))),[paused,setPaused]=useState(false),[director,setDirector]=useState<Person|null>(null);
 const buttons=useRef<(HTMLButtonElement|null)[]>([]);
 useEffect(()=>{const controller=new AbortController();fetch('/api/equipo/',{signal:controller.signal}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>setDirector(data.professionals.find((p:Person)=>/director/i.test(p.role))||null)).catch(()=>{});return()=>controller.abort();},[]);
 useEffect(()=>{if(!pageVisible||paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=setInterval(()=>setSlide(s=>(s+1)%photos.length),6000);return()=>clearInterval(timer);},[paused,pageVisible]);
 useEffect(()=>{const change=()=>{const tab=initialTab();setActive(tab);setSlide(Math.max(0,tabs.findIndex(t=>t.id===tab)));};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change);},[]);
 const select=(id:string)=>{setActive(id);setSlide(Math.max(0,tabs.findIndex(t=>t.id===id)));window.history.replaceState(null,'',`${location.pathname}${location.search}#${id}`);};
 function onTabKey(event:KeyboardEvent<HTMLButtonElement>,index:number){let next=index;if(event.key==='ArrowRight')next=(index+1)%tabs.length;else if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();select(tabs[next].id);buttons.current[next]?.focus();}
 const clean=(body:string)=>body.replace(/especializadaen/g,'especializada en').replace(/un sta de profesionales/g,'un equipo de profesionales');
 const who=blocks.find(b=>b.heading==='Quiénes somos');
 const history=blocks.find(b=>b.heading==='Nuestra historia');
 return <section className="about-reference" aria-labelledby="about-title">
  <div className="about-reference-ring" aria-hidden="true"/><span className="about-reference-cross" aria-hidden="true">+</span>
  <div className="container">

   <div className="about-reference-title"><span className="eyebrow">POLICLÍNICO SAN VICENTE · CAÑETE</span><h1 id="about-title">¿Quiénes somos?</h1><span className="about-title-line"/><p>Conoce más sobre nuestra institución, nuestros principios y el respaldo que nos impulsa a brindar un servicio de salud para la comunidad de Cañete.</p></div>
   <div className="about-reference-grid">
    <div className="about-media-column">
     <div className="about-photo-stage" role="region" aria-roledescription="carrusel" aria-label="Fotografías del policlínico" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setPaused(false);}}>
      {photos.map((photo,i)=><img key={photo.src} src={photo.src} srcSet={i!==1 ? `${photo.src.replace('.webp','-640.webp')} 640w, ${photo.src} 1280w` : undefined} sizes="(max-width: 850px) 100vw, 52vw" width={1280} height={720} decoding="async" alt={photo.alt} className={i===slide?'about-photo active':'about-photo'} aria-hidden={i!==slide} fetchPriority={i===0?'high':'auto'}/>)}
      <button className="about-photo-arrow previous" aria-label="Fotografía institucional anterior" onClick={()=>setSlide(s=>(s+photos.length-1)%photos.length)}><ChevronLeft/></button><button className="about-photo-arrow next" aria-label="Fotografía institucional siguiente" onClick={()=>setSlide(s=>(s+1)%photos.length)}><ChevronRight/></button>
      {slide!==1&&<span className="about-photo-reference-label">Imagen referencial</span>}<div className="about-photo-caption"><span/><strong>{photos[slide].title}</strong><p>{photos[slide].text}</p><div className="about-photo-dots">{photos.map((p,i)=><button key={p.src} aria-label={`Mostrar fotografía: ${p.title}`} aria-pressed={slide===i} onClick={()=>setSlide(i)}/>)}</div></div>
     </div>
     <div className="about-topic-cards">{[
      {tab:'quienes-somos',src:photos[0].src,Icon:Users,title:'Quiénes somos',text:'Nuestra historia y compromiso con tu salud.'},
      {tab:'mision',src:photos[1].src,Icon:Target,title:'Misión y Visión',text:'Nuestro propósito y hacia dónde vamos.'},
      {tab:'transparencia',src:photos[3].src,Icon:FileText,title:'Transparencia',text:'Documentos e información institucional.'},
     ].map(item=><button className={active===item.tab||(item.tab==='mision'&&active==='vision')?'selected':''} key={item.tab} onClick={()=>select(item.tab)} aria-pressed={active===item.tab||(item.tab==='mision'&&active==='vision')}><img src={item.src} alt="" loading="lazy"/><span className="about-topic-copy"><span><item.Icon/></span><span><strong>{item.title}</strong><small>{item.text}</small></span></span></button>)}</div>
    </div>
    <div className="about-information-card">
     <div className="about-tabs" role="tablist" aria-label="Información del policlínico">{tabs.map((tab,i)=><button key={tab.id} id={`about-tab-${tab.id}`} ref={el=>{buttons.current[i]=el;}} role="tab" aria-selected={active===tab.id} aria-controls={tab.id} tabIndex={active===tab.id?0:-1} onClick={()=>select(tab.id)} onKeyDown={e=>onTabKey(e,i)}><tab.Icon/><span>{tab.label}</span></button>)}</div>
     {tabs.map(tab=><div key={tab.id} id={tab.id} role="tabpanel" aria-labelledby={`about-tab-${tab.id}`} tabIndex={0} hidden={active!==tab.id} className={`about-tab-panel about-panel-${tab.id}`}>
      {tab.id==='quienes-somos'?<>
       {director&&<a className="about-director" href="/equipo-medico/"><span className="about-director-symbol"><Stethoscope strokeWidth={1.7}/></span><span><strong>{director.name}</strong><span>{director.role}</span><small>{director.credentials}</small></span><ArrowUpRight/></a>}
       <div className="about-who-copy">{who&&clean(who.body).split('\n').filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</div>
       <div className="about-promises">{[{Icon:HeartPulse,title:'Atención integral',text:'Servicios para personas y empresas.'},{Icon:Users,title:'Equipo profesional',text:'Conoce a quienes te acompañan.'},{Icon:ShieldCheck,title:'Información clara',text:'Coordina los detalles de tu atención.'}].map(p=><a href={p.title==='Equipo profesional'?'/equipo-medico/':'/servicios/'} key={p.title}><span><p.Icon/></span><strong>{p.title}</strong><small>{p.text}</small></a>)}</div>
      </>:tab.id==='transparencia'?<>
       <div className="about-panel-heading"><span><FileText/></span><h2>Transparencia y respaldo institucional</h2></div><p>Consulta los documentos institucionales, las acreditaciones publicadas, las homologaciones y las referencias de gestión del policlínico.</p>
       <div className="about-transparency-links">{[{Icon:ShieldCheck,label:'Acreditaciones',href:'/documentos/'},{Icon:Users,label:'SUSALUD',href:'/documentos/#referencias-institucionales'},{Icon:FileText,label:'Homologación HOLDEPE',href:'/documentos/'},{Icon:Stethoscope,label:'IPRESS y RENIPRESS',href:'/documentos/#referencias-institucionales'},{Icon:Building2,label:'Documentos de gestión',href:'/documentos/'},{Icon:Scale,label:'Referencias normativas',href:'/documentos/#referencias-institucionales'}].map(link=><a href={link.href} key={link.label}><link.Icon/><span>{link.label}</span><ChevronRight size={16}/></a>)}</div>
       <a className="button about-documents-button" href="/documentos/"><FileText size={19}/> Ver documentos institucionales <ArrowRight size={19}/></a><small className="about-documents-note">Cada documento conserva su periodo original. Consulta su vigencia con el policlínico.</small>
      </>:<>
       <div className="about-panel-heading"><span><tab.Icon/></span><h2>{tab.label}</h2></div>
       <div className="about-principle-text">{blocks.filter(b=>b.heading===(tab.id==='mision'?'Nuestra misión':'Nuestra visión')).map(b=><p key={b.heading}>{b.body}</p>)}</div>
       <a className="button about-principle-link" href="/equipo-medico/">Conoce a nuestro equipo <ArrowRight size={20}/></a><span className="about-panel-cross" aria-hidden="true">+</span>
      </>}
     </div>)}
    </div>
   </div>
   {history&&<details className="about-history" id="historia"><summary>Nuestra historia <span>+</span></summary><p>{clean(history.body)}</p></details>}
  </div>
 </section>;
}
