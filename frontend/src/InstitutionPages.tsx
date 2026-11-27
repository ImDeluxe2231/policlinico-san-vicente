import AboutExperience from './AboutExperience';
import SocialMark from './SocialMark';
import MotionFrame from './MotionFrame';
import { useEffect,useRef,useState } from 'react';
import { ArrowRight,ArrowUpRight,Building2,CalendarDays,ChevronLeft,ChevronRight,Download,FileText,HeartPulse,Image as ImageIcon,LoaderCircle,Mail,MapPin,Monitor,Phone,Search,ShieldCheck,Stethoscope,X } from 'lucide-react';

type Asset={sha256:string;title:string;kind:string;group:string;file:string;preview:string;gallery:boolean};
type Page={slug:string;title:string;intro:string;blocks:{heading:string;body:string;source_url:string}[]};
type Snapshot={slug:string;title:string;source_url:string;destination:string;sha256:string;text?:string;links?:{text:string;url:string}[];assets?:Asset[]};
type Props={slug:string;archiveSlug?:string;contact:()=>void;appointment:(slug?:string)=>void};
type Person={name:string;role:string;credentials:string;image:string;service_slug:string|null};
function useData<T>(url:string){
  const [data,setData]=useState<T|null>(null),[error,setError]=useState(false);
  useEffect(()=>{const abort=new AbortController();setData(null);setError(false);fetch(url,{signal:abort.signal}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(setData).catch(e=>{if(e.name!=='AbortError')setError(true);});return()=>abort.abort();},[url]);
  return {data,error};
}
const safe=(url:string)=>/^(https?:\/\/|mailto:|tel:)/i.test(url);
const local=(url:string)=>url.startsWith('/')&&!url.startsWith('//');
const normalize=(text:string)=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function Waiting({error=false}:{error?:boolean}){return <div className="page-loading" role={error?'alert':'status'}>{error?<FileText size={30}/>:<LoaderCircle size={25} className="spin"/>}<p>{error?'No pudimos cargar esta información. Puedes volver a intentarlo o comunicarte con el policlínico.':'Cargando información…'}</p>{error&&<button className="button" onClick={()=>location.reload()}>Volver a intentar</button>}</div>;}
const pageVisuals:Record<string,string>={nosotros:'fachada','equipo-medico':'medico-consultorio',galeria:'recepcion',documentos:'equipo-clinico',contacto:'enfermeria',resultados:'portal-profesional',novedades:'ginecologia-consulta',recursos:'personal-laboratorio',archivo:'procedimiento'};
function Heading({title,intro}:{title:string;intro:string}){
 const group=location.pathname.split('/')[1];
 return <section className="container institution-heading"><nav className="breadcrumbs" aria-label="Ruta de navegación"><a href="/">Inicio</a><ChevronRight size={14}/><span aria-current="page">{title}</span></nav><div className="institution-hero-grid"><div><span className="eyebrow">CONOCE EL POLICLÍNICO · CAÑETE</span><h1>{title}</h1><p>{intro}</p></div><div className="institution-hero-photo"><img src={`/images/rediseno/${pageVisuals[group]||'consulta-especializada'}.webp`} alt="" fetchPriority="high"/><span><HeartPulse size={21}/> Salud cerca de ti</span></div></div><nav className="institution-nav" aria-label="Explora el policlínico">{[['nosotros','Nosotros'],['equipo-medico','Equipo médico'],['galeria','Galería'],['documentos','Documentos'],['contacto','Contacto']].map(([path,label])=><a key={path} href={`/${path}/`} aria-current={group===path?'page':undefined}>{label}<ArrowUpRight size={14}/></a>)}</nav></section>;
}

export default function InstitutionPages(props:Props){
  if(props.slug==='archivo')return <Archive slug={props.archiveSlug}/>;
  if(props.slug==='recursos')return <><Heading title="Biblioteca de recursos" intro="Imágenes, variantes y recursos gráficos conservados de los dos sitios del policlínico."/><div className="container section institution-content"><AssetGallery all/></div></>;
  return <InstitutionContent {...props}/>;
}
function InstitutionContent({slug,contact,appointment}:Props){
  const {data:page,error}=useData<Page>(`/api/institucional/${slug}/`);
  useEffect(()=>{if(page)document.title=`${page.title} · Policlínico San Vicente`;},[page]);
  if(!page)return <div className="container section"><Waiting error={error}/></div>;
  if(slug==='nosotros')return <><AboutExperience blocks={page.blocks}/><MotionFrame><div className="container about-supplemental">{page.blocks.filter(b=>!['Quiénes somos','Nuestra misión','Nuestra visión','Nuestra historia','Trayectoria publicada'].includes(b.heading)).map(b=><TextBlock key={b.heading} block={b}/>)}<ClientsSection/></div></MotionFrame></>;
  return <MotionFrame key={slug}><Heading title={page.title} intro={page.intro}/><div className="container section institution-content">
    {slug==='equipo-medico'&&<><MedicalTeam appointment={appointment}/><p className="professional-data-note"><ShieldCheck size={18}/> Datos profesionales presentados por el policlínico. Confirma el profesional y su disponibilidad al coordinar tu atención.</p></>}
    {slug==='galeria'&&<AssetGallery/>}
    {slug==='documentos'&&<><DocumentLibrary/>{page.blocks.map(b=><details className="institution-disclosure" key={b.heading}><summary>{b.heading}<span>+</span></summary><p className="preserve-lines">{b.body}</p></details>)}<DocumentLinks/></>}
    {slug==='contacto'&&<><ContactChannels contact={contact} appointment={()=>appointment()}/>{page.blocks.map(b=><TextBlock key={b.heading} block={b}/>)}<SocialLinks/></>}
    {slug==='resultados'&&<><div className="renew-results-access"><img src="/images/rediseno/resultados-digitales.webp" alt="" loading="lazy"/><div><span className="eyebrow">PACIENTES · MÉDICOS · EMPRESAS</span><h2>Un acceso para continuar tu atención.</h2><p>Ingresa con las credenciales y el perfil indicados por el equipo del policlínico.</p><a className="button" href="https://www.saludocupacionalpsv.com/login.php" target="_blank" rel="noopener noreferrer">Ingresar al portal <ArrowUpRight size={18}/></a></div></div><details className="other-portals"><summary>Otros accesos del policlínico <span>+</span></summary><p>Utiliza el acceso indicado por el equipo para tu atención. Si necesitas identificar el portal correcto, consulta antes de ingresar tus credenciales.</p><a href="https://www.saludocupacionalpsv.com/consulta-online-psv.php" target="_blank" rel="noopener noreferrer">Consulta en línea <ArrowUpRight size={18}/></a><a href="https://demo.saludocupacionalpsv.com/resultados.php" target="_blank" rel="noopener noreferrer">Acceso alternativo publicado <ArrowUpRight size={18}/></a></details>{page.blocks.map(b=><TextBlock key={b.heading} block={b}/>)}</>}
    {slug==='novedades'&&<article className="news-card"><img src="/images/atencion.jpg" alt="Atención médica del policlínico"/><div><span className="eyebrow">27 DE MARZO DE 2023 · PUBLICACIÓN ORIGINAL</span><h2>Ginecología y obstetricia</h2><p>Conoce la información de esta especialidad publicada por el policlínico.</p><a className="text-link" href="/novedades/ginecologia/">Leer publicación <ArrowRight size={18}/></a></div></article>}
    {slug==='ginecologia-informacion'&&<><div className="article-body">{page.blocks.map(b=><TextBlock key={b.heading} block={b}/>)}<a className="button" href="/especialidades/ginecologia/">Conocer la atención de ginecología <ArrowUpRight size={18}/></a></div></>}

  </div></MotionFrame>;
}
function TextBlock({block}:{block:Page['blocks'][number]}){
  if(block.heading==='Trayectoria publicada')return <details className="institution-disclosure"><summary>Referencias de trayectoria publicadas<span>+</span></summary><p>{block.body}</p></details>;
  if(block.heading==='Gestión digital'){
    const lines=block.body.split('\n').filter(Boolean);
    const metrics=lines.map(line=>line.match(/^(.*?)(\d+)%/)).filter((match):match is RegExpMatchArray=>!!match);
    return <section className="institution-text"><span className="eyebrow">INFORMACIÓN INSTITUCIONAL</span><h2>{block.heading}</h2><p>{lines[0]}</p><div className="published-metrics">{metrics.map(match=><article key={match[1]}><strong>{match[2]}<span>%</span></strong><p>{match[1].replace(/([a-záéíóú])([A-ZÁÉÍÓÚ])/g,'$1 $2').trim()}</p></article>)}</div><p className="section-footnote">Indicadores publicados por el policlínico en su información institucional.</p></section>;
  }
  return <section className="institution-text"><h2>{block.heading}</h2>{block.body.split('\n').filter(Boolean).map((line,i)=><p key={i}>{line.replace('un sta de profesionales','un equipo de profesionales')}</p>)}</section>;
}

export function ClientsSection(){
  const {data}=useData<{assets:Asset[]}>('/api/recursos/');
  const list=(data?.assets||[]).filter(a=>a.group==='Clientes y referencias');
  const unique=list.filter((a,i)=>list.findIndex(b=>b.title===a.title)===i);
  if(!unique.length)return null;
  return <section className="clients-section client-carousel" aria-label="Nuestros clientes"><div className="section-heading"><div><span className="eyebrow">NUESTROS CLIENTES</span><h2>Organizaciones que forman<br/>parte de nuestra historia.</h2></div><a className="text-link" href="/recursos/">Ver referencias publicadas <ArrowUpRight size={17}/></a></div><div className="client-scroll" tabIndex={0} role="region" aria-label="Carrusel de logos de clientes; se pausa al pasar el cursor o al enfocar"><div className="client-track" style={{animationDuration:`${Math.max(24,unique.length*3.5)}s`}}>{[0,1].map(copy=><div className="client-group" key={copy} aria-hidden={copy===1?true:undefined}>{unique.map(asset=><div className="client-logo" key={asset.sha256}><img src={asset.preview||asset.file} alt={copy===0?asset.title:''} loading="eager"/></div>)}</div>)}</div></div></section>;
}
function MedicalTeam({appointment}:{appointment:Props['appointment']}){
  const {data,error}=useData<{professionals:Person[]}>('/api/equipo/');
  if(!data)return <Waiting error={error}/>;
  return <div className="institution-team-grid">{data.professionals.map(p=><article key={p.name}><img src={`/images/${p.image}`} alt={p.name} loading="lazy"/><div><span className="eyebrow">{p.role}</span><h2>{p.name}</h2><p className="professional-credentials">{p.credentials}</p><p>Consulta la disponibilidad del profesional al coordinar tu atención.</p><button className="text-link" onClick={()=>appointment(p.service_slug||undefined)}>Consultar disponibilidad <ArrowUpRight size={17}/></button></div></article>)}</div>;
}
function ContactChannels({contact,appointment}:{contact:()=>void;appointment:()=>void}){return <div className="contact-full"><div><span className="eyebrow">CONVERSEMOS</span><h2>Elige cómo comunicarte con nosotros.</h2><p>Para citas y consultas personales, utiliza el canal de servicio médico. Si representas a una organización, comunícate con el área de empresas.</p><div className="actions"><button className="button" onClick={appointment}>Solicitar atención <CalendarDays size={18}/></button><button className="text-link" onClick={contact}>Enviar una consulta <Mail size={18}/></button></div><a className="location-card" href="https://www.google.com/maps/search/?api=1&query=Av.+Mariscal+Benavides+138+San+Vicente+de+Ca%C3%B1ete" target="_blank" rel="noopener noreferrer"><MapPin size={30}/><strong>Av. Mariscal Benavides N°138</strong><span>San Vicente de Cañete · Lima, Perú</span><em>Cómo llegar <ArrowUpRight size={17}/></em></a></div><div className="channel-list">{[
 ['Asistencial · Atenciones por especialidades','922 713 812','tel:+51922713812',Stethoscope],['Salud ocupacional · Administración','972 806 213','tel:+51972806213',Building2],['Salud ocupacional · Área Comercial','922 713 507','tel:+51922713507',Phone],['Correo electrónico','policlinicosanvicente@hotmail.com','mailto:policlinicosanvicente@hotmail.com',Mail],
].map(([name,value,url,Icon])=>{const Symbol=Icon as typeof Phone;return <a key={String(url)} href={String(url)}><Symbol size={23}/><span><small>{String(name)}</small><strong>{String(value)}</strong></span><ArrowUpRight size={18}/></a>;})}<a href="https://api.whatsapp.com/send?phone=51972806213" target="_blank" rel="noopener noreferrer"><Phone size={23}/><span><small>WhatsApp · Empresas</small><strong>Conversemos por WhatsApp</strong></span><ArrowUpRight size={18}/></a></div></div>;}
function SocialLinks(){return <section className="institution-text social-section"><span className="eyebrow">CONECTA CON EL POLICLÍNICO</span><h2>Nuestras redes sociales</h2><div className="social-brand-links">{[
 {name:'Facebook',brand:'facebook' as const,url:'https://www.facebook.com/SANVICENTEPOLICLINICO',text:'Encuéntranos en Facebook'},
 {name:'Instagram',brand:'instagram' as const,url:'https://www.instagram.com/sanvicentecanete/?hl=es-la',text:'Conoce nuestras publicaciones'},
 {name:'YouTube',brand:'youtube' as const,url:'https://www.youtube.com/channel/UCQIV_53UPK0oj60tCZ-Q7yw',text:'Visita nuestro canal'},
].map(item=><a className={`social-brand social-${item.brand}`} href={item.url} target="_blank" rel="noopener noreferrer" key={item.brand}><span className="social-brand-symbol"><SocialMark name={item.brand}/></span><span><strong>{item.name}</strong><small>{item.text}</small></span><ArrowUpRight size={18}/></a>)}</div></section>;}


function DocumentLibrary(){
  const {data,error}=useData<{assets:Asset[]}>('/api/recursos/');
  if(!data)return <Waiting error={error}/>;
  const docs=data.assets.filter(a=>a.kind==='documento'||a.group==='Documentos gráficos');
  return <><div className="document-library">{docs.map(a=><article key={a.sha256}>{a.preview?<img src={a.preview} alt={a.title} loading="lazy"/>:<span className="document-symbol"><FileText size={40}/></span>}<div><span className="eyebrow">{a.kind==='documento'?'DOCUMENTO PDF':'DOCUMENTO EN IMAGEN'}</span><h2>{documentTitle(a.title)}</h2><a className="text-link" href={a.file} target="_blank" rel="noopener noreferrer">Consultar documento <ArrowUpRight size={17}/></a></div></article>)}</div><p className="section-footnote">Se conserva el periodo de cada documento original. La disponibilidad del archivo no acredita por sí sola una autorización vigente.</p></>;
}
function documentTitle(title:string){if(title.includes('RD-878'))return 'Acreditación · Resolución RD 878';if(title.includes('2022-12-Jun'))return 'Acreditación 2022–2023';if(title.includes('2019-2020'))return 'Acreditación 2019–2020';if(title.includes('RM-078'))return 'Resolución 078-2018';if(title.includes('Constancia'))return 'Constancia de registro';if(title.includes('holdepe-2019'))return 'Homologación HOLDEPE · 2019';if(title.includes('WhatsApp-Image-Acreditacion'))return 'Homologación publicada · 2018';return title;}
function DocumentLinks(){
  const {data}=useData<{links:{text:string;target:string;source:string}[]}>('/api/enlaces-originales/');
  const candidates=(data?.links||[]).filter(x=>/gob\.pe|sunafil|susalud|digesa|diresa|renipress/i.test(x.target)&&safe(x.target));
  const unique=candidates.filter((x,i)=>candidates.findIndex(y=>x.target===y.target)===i);
  return !unique.length?null:<section className="institution-text" id="referencias-institucionales"><h2>Enlaces institucionales publicados</h2><div className="reference-links">{unique.map(x=><a href={x.target} key={x.target} target="_blank" rel="noopener noreferrer"><span>{x.text||new URL(x.target).hostname}</span><ArrowUpRight size={17}/></a>)}</div></section>;
}

function AssetGallery({all=false}:{all?:boolean}){
  const {data,error}=useData<{assets:Asset[]}>('/api/recursos/');
  const [query,setQuery]=useState(''),[group,setGroup]=useState('Todas'),[limit,setLimit]=useState(12),[active,setActive]=useState<Asset|null>(null);
  if(!data)return <Waiting error={error}/>;
  const available=data.assets.filter(a=>a.kind==='imagen'&&(all||a.gallery));
  const filtered=available.filter(a=>(group==='Todas'||a.group===group)&&normalize(a.title+' '+a.group).includes(normalize(query)));
  return <><div className="directory-tools"><label className="search"><Search size={18}/><input value={query} onChange={e=>{setQuery(e.target.value);setLimit(12);}} aria-label="Buscar imágenes del policlínico" placeholder="Buscar imagen o colección"/></label>{all&&<label className="directory-select">Colección<select value={group} onChange={e=>{setGroup(e.target.value);setLimit(12);}}><option>Todas</option>{[...new Set(available.map(a=>a.group))].map(g=><option key={g}>{g}</option>)}</select></label>}<span className="directory-count" role="status">{filtered.length} recursos</span></div><div className={`asset-grid ${all?'asset-library':''}`}>{filtered.slice(0,limit).map(a=><article key={a.sha256}><button onClick={()=>setActive(a)} aria-label={`Ampliar recurso: ${a.title}`}>{a.preview?<img src={a.preview} alt={a.title} loading="lazy"/>:<span className="asset-placeholder"><ImageIcon size={35}/><small>Recurso gráfico original</small></span>}</button><div><small>{a.group}</small><h2>{a.title}</h2><a href={a.file} target="_blank" rel="noopener noreferrer" download={a.file.endsWith('.svg')}>Ver original <ArrowUpRight size={15}/></a></div></article>)}</div>{!filtered.length&&<div className="empty-results"><p>No encontramos imágenes con ese criterio.</p><button className="text-link" onClick={()=>{setQuery('');setGroup('Todas');}}>Mostrar todas</button></div>}{filtered.length>limit&&<button className="button load-assets" onClick={()=>setLimit(limit+12)}>Mostrar más imágenes <ArrowRight size={18}/></button>}{!all&&<a className="text-link all-assets-link" href="/recursos/">Explorar la biblioteca completa de recursos <ArrowRight size={18}/></a>}{active&&<AssetDialog asset={active} close={()=>setActive(null)} move={direction=>{const i=filtered.indexOf(active);setActive(filtered[(i+direction+filtered.length)%filtered.length]);}}/>}</>;
}
function AssetDialog({asset,close,move}:{asset:Asset;close:()=>void;move:(direction:number)=>void}){
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{const focus=document.activeElement as HTMLElement;const previous=document.body.style.overflow;ref.current?.showModal();document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous;focus?.focus();};},[]);
  return <dialog ref={ref} className="gallery-dialog migrated-lightbox" aria-label={asset.title} onCancel={e=>{e.preventDefault();close();}} onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);}} onClick={e=>{if(e.target===ref.current)close();}}><button className="icon-button dialog-close" onClick={close} aria-label="Cerrar recurso"><X/></button>{asset.preview?<img src={asset.preview} alt={asset.title}/>:<div className="page-loading"><ImageIcon size={45}/><p>Recurso de interfaz conservado en su formato original.</p></div>}<div className="gallery-dialog-bottom"><button className="icon-button" onClick={()=>move(-1)} aria-label="Recurso anterior"><ChevronLeft/></button><span>{asset.title}</span><button className="icon-button" onClick={()=>move(1)} aria-label="Recurso siguiente"><ChevronRight/></button></div><a className="text-link" href={asset.file} target="_blank" rel="noopener noreferrer">Abrir archivo original <Download size={17}/></a></dialog>;
}

function Archive({slug}:{slug?:string}){
  const {data,error}=useData<{pages:Snapshot[]}|Snapshot>(slug?`/api/archivo/${slug}/`:'/api/archivo/');
  const [query,setQuery]=useState('');
  if(!data)return <div className="container section"><Waiting error={error}/></div>;
  if('pages' in data){const filtered=data.pages.filter(p=>normalize(p.title+' '+p.source_url).includes(normalize(query)));return <><Heading title="Archivo institucional" intro="Textos íntegros de las páginas recuperadas de ambos sitios, con su procedencia y el destino de sus contenidos en la nueva web."/><section className="container section institution-content"><p className="archive-notice">Este archivo conserva las publicaciones originales, sus fechas, menciones y elementos de interfaz. Para coordinar una atención utiliza las páginas actuales de servicios y contacto.</p><label className="search archive-search"><Search size={18}/><input aria-label="Buscar páginas originales" placeholder="Buscar por título o sitio" value={query} onChange={e=>setQuery(e.target.value)}/></label><div className="archive-grid">{filtered.map(p=><article key={p.slug}><span className="eyebrow">{new URL(p.source_url).hostname}</span><h2>{p.title}</h2><a className="text-link" href={`/archivo/${p.slug}/`}>Consultar publicación conservada <ArrowUpRight size={17}/></a>{local(p.destination)&&<a className="text-link" href={p.destination}>Ir a la sección actual <ArrowRight size={17}/></a>}</article>)}</div></section></>;}
  const snapshot=data;
  return <><Heading title={snapshot.title} intro="Publicación original conservada · Extracción del 15 de octubre de 2026"/><section className="container section institution-content"><p className="archive-notice">Contenido histórico de <a href={snapshot.source_url} target="_blank" rel="noopener noreferrer">{new URL(snapshot.source_url).hostname}</a>. Los textos se mantienen íntegros; no representan una confirmación de disponibilidad ni de vigencia de documentos.</p>{local(snapshot.destination)&&<a href={snapshot.destination} className="button">Ir a la sección actual <ArrowRight size={17}/></a>}<div className="original-text">{snapshot.text}</div><details className="institution-disclosure"><summary>Enlaces conservados de esta publicación<span>+</span></summary><div className="reference-links">{(snapshot.links||[]).filter(l=>safe(l.url)).filter((x,i,list)=>list.findIndex(y=>y.url===x.url)===i).map((l,i)=><a key={i} href={l.url} target="_blank" rel="noopener noreferrer"><span>{l.text||l.url}</span><ArrowUpRight size={16}/></a>)}</div></details><p className="section-footnote">Huella de integridad del texto: <code className="hash-text">{snapshot.sha256}</code></p><a className="text-link" href="/archivo/">Volver al archivo <ArrowRight size={17}/></a></section></>;
}
