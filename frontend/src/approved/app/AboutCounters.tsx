import {useEffect,useRef,useState} from 'react'

// Cifras del inventario institucional existente: audit-review.py y serviceCatalog.
// Son conteos de contenido publicado, no cifras de pacientes o actividad clínica.
export const aboutFigures = [
 {value:8,label:'Especialidades publicadas'},
 {value:3,label:'Áreas de atención'},
 {value:103,label:'Análisis en el catálogo'},
 {value:4,label:'Profesionales en el directorio'},
]
function AnimatedFigure({value,label,index}:{value:number;label:string;index:number}) {
 const element=useRef<HTMLDivElement>(null)
 const playRef=useRef<()=>void>(()=>{})
 const [progress,setProgress]=useState(1)
 const [complete,setComplete]=useState(true)
 const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0,running=false,disposed=false
  const play=()=>{
   if(running)return
   running=true;setComplete(false);setProgress(0)
   const begin=performance.now()+350+index*120
   const step=(now:number)=>{
    if(disposed)return
    const time=Math.max(0,Math.min(1,(now-begin)/3000))
    setProgress(1-Math.pow(1-time,2))
    if(time<1)frame=requestAnimationFrame(step)
    else{running=false;setComplete(true)}
   }
   frame=requestAnimationFrame(step)
  }
  playRef.current=play
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(entry.isIntersecting&&entry.intersectionRatio>=.5)play()
    else if(!entry.isIntersecting){cancelAnimationFrame(frame);running=false;setProgress(1);setComplete(true)}
   }
  },{threshold:[0,.5]})
  if(element.current)observer.observe(element.current)
  const preference=()=>setReduced(media.matches)
  media.addEventListener('change',preference)
  return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();media.removeEventListener('change',preference);playRef.current=()=>{}}
 },[index])
 return <div ref={element} className={`ab-stat ab-count-stat ${complete?'count-complete':'digits-rolling'}`} role="group" aria-label={`${value} ${label}`} onMouseEnter={()=>playRef.current()}>
  <strong className="ab-odometer" aria-hidden="true" data-value={value} data-progress={progress.toFixed(3)}>{reduced?Math.round(value*progress):String(value).split('').map((digit,position)=><span className="ab-digit-window" key={position}><span className="ab-digit-track" style={{transform:`translateY(-${(20+Number(digit))*progress}em)`}}>{Array.from({length:30},(_,n)=><span key={n}>{n%10}</span>)}</span></span>)}</strong>
  <span aria-hidden="true">{label}</span>
 </div>
}
export default function AboutCounters(){
 return <div className="ab-hero-stats ab-count-grid" aria-label="El policlínico en cifras">{aboutFigures.map((figure,index)=><AnimatedFigure key={figure.label} {...figure} index={index}/>)}</div>
}
