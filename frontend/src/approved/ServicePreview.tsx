import {useEffect,useRef} from 'react'
import {Phone,MessageCircle,MapPin,ArrowUpRight,Check,ClipboardList,X} from 'lucide-react'
import type {CatalogItem,ServiceMenuGroup} from './app/serviceCatalog'
import {useDetailContent} from './useContent'

type Props={item:CatalogItem;group:ServiceMenuGroup;image:string;onClose:()=>void}
const normalize=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
export default function ServicePreview({item,group,image,onClose}:Props){
 const record=useDetailContent(group.category,item.slug)
 const dialog=useRef<HTMLElement>(null)
 const company=/ocupacional/.test(item.slug)
 const number=company?'972 806 213':'922 713 812',phone=company?'51972806213':'51922713812'
 const wa=`https://wa.me/${phone}?text=${encodeURIComponent(`Hola, quisiera consultar disponibilidad e información sobre ${item.title}.`)}`
 const highlights=group.category==='especialidades'&&record?.highlights?.length?record.highlights:item.details
 const tests=group.category==='analisis-clinicos'?record?.lab_tests?.filter(t=>normalize(t.category)===normalize(item.title))||[]:[]
 const paragraphs=group.category==='especialidades'&&record?.body?record.body.split(/\n\s*\n/).filter(Boolean):[item.description]
 useEffect(()=>{
  const previous=document.activeElement as HTMLElement|null
  dialog.current?.querySelector<HTMLButtonElement>('button')?.focus()
  const key=(e:KeyboardEvent)=>{
   if(e.key==='Escape'){onClose();return}
   if(e.key!=='Tab')return
   const list=Array.from(dialog.current?.querySelectorAll<HTMLElement>('a[href],button,summary,[tabindex="0"]')||[]).filter(el=>el.getClientRects().length)
   const first=list[0],last=list[list.length-1]
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
  }
  document.addEventListener('keydown',key)
  return()=>{document.removeEventListener('keydown',key);previous?.focus()}
 },[item.slug])
 return <div className="detail-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
  <section className="detail-dialog" ref={dialog} role="dialog" aria-modal="true" aria-labelledby="detail-title">
   <button className="detail-close" onClick={onClose} aria-label="Cerrar información del servicio"><X size={20}/></button>
   <div className="detail-heading">
    <figure><img src={image} alt={`Imagen referencial del área de ${item.title}`} /><figcaption>Policlínico San Vicente · Cañete</figcaption></figure>
    <header className="detail-intro"><span className="detail-category">{group.title}</span><h2 id="detail-title">{item.title}</h2><p>{item.description}</p><a href={`/servicios/${group.category}/${item.slug}/`}>Ver página de esta área <ArrowUpRight size={16}/></a></header>
   </div>
   <div className="detail-body">
    <div className="detail-main">
     <section><h3>Sobre esta área</h3>{paragraphs.map((text,i)=><p key={i}>{text}</p>)}</section>
     <section><h3>{group.category==='analisis-clinicos'?'Pruebas y estudios publicados':'Atención y servicios disponibles'}</h3><ul className="detail-checks">{(tests.length?tests.map(t=>t.name):highlights).map(text=><li key={text}><Check size={17}/><span>{text}</span></li>)}</ul></section>
     {record?.faqs?.length? <section className="detail-faq"><h3>Preguntas frecuentes</h3>{record.faqs.map(f=><details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</section>:null}
    </div>
    <aside className="detail-sidebar">
     <h3><ClipboardList size={20}/> Coordina tu atención</h3>
     <p>Consulta con nuestro equipo la disponibilidad de {item.title.toLocaleLowerCase('es')} y el horario que necesitas.</p>
     <h4>Antes de tu visita</h4>
     <p>{group.category==='analisis-clinicos'?'Indica el nombre de tus análisis y consulta las instrucciones de preparación y toma de muestra correspondientes a cada prueba.':group.category==='examenes-medicos'?'Indica el examen que necesitas y consulta su preparación, disponibilidad y las indicaciones para acudir.':'Coméntanos el motivo de tu consulta y confirma el profesional, la fecha y el horario antes de acudir.'}</p>
     <p className="detail-address"><MapPin size={19}/><span><strong>Nuestra sede</strong>Av. Mariscal Benavides N.° 138<br/>San Vicente de Cañete</span></p>
     <a href={`tel:+${phone}`} className="detail-sidebar-phone"><Phone size={18}/>{number}</a>
    </aside>
   </div>
   <footer className="detail-footer"><span>Consulta disponibilidad y coordina directamente con nosotros.</span><div><a className="detail-call" href={`tel:+${phone}`}><Phone size={17}/> Llamar</a><a className="detail-whatsapp" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Consultar por WhatsApp <ArrowUpRight size={16}/></a></div></footer>
  </section>
 </div>
}
