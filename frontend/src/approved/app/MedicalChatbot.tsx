import { FormEvent, ReactNode, useEffect, useRef, useState } from "react"
import { whatsappUrl } from "../contactConfig"
import { chatbotFaq, fallbackReply, findFaq, type FaqEntry } from "./chatbotFaq"
import "./chatbot.css"
type Expression = "welcome" | "wink" | "calm" | "attentive" | "unsure" | "happy"
type Message = { expression?: Expression; id: number; sender: "bot" | "user"; text: string; time: string; faq?: FaqEntry; fallback?: boolean }
type ChatIconName = "arrow" | "briefcase" | "calendar" | "close" | "location" | "mail" | "phone" | "robot" | "send" | "stethoscope"

const chatIconPaths: Record<ChatIconName, ReactNode> = {
  arrow: <path d="m9 18 6-6-6-6" />,
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  location: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L9 10.8a16 16 0 0 0 4.2 4.2l1.2-1.2a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  ),
  robot: (
    <>
      <rect x="4" y="7" width="16" height="13" rx="4" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2M8 13h.01M16 13h.01M9 17h6M2 12h2M20 12h2" />
      <path d="M12 2v2" />
    </>
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M6 3v6a4 4 0 0 0 8 0V3M4 3h4M12 3h4M10 13v2a5 5 0 0 0 10 0v-1" />
      <circle cx="20" cy="12" r="2" />
    </>
  ),
}

function ChatIcon({ name, size = 20 }: { name: ChatIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {chatIconPaths[name]}
    </svg>
  )
}


const chatTime = () => new Intl.DateTimeFormat('es-PE',{hour:'numeric',minute:'2-digit'}).format(new Date())
const initialConversation = ():Message[] => [{id:0,sender:'bot',time:chatTime(),text:'¡Hola! Soy Vicente, tu asistente virtual del Policlínico San Vicente.\n\nPuedo orientarte sobre nuestros servicios, citas médicas, especialidades, resultados y más. ¿Cómo podemos ayudarte hoy?'}]
function AssistantAvatar({small=false,expression='welcome'}:{small?:boolean;expression?:Expression}) {
 return <span className={`vc-mascot-face vc-expression-${expression} ${small?'vc-mascot-small':''}`} data-expression={expression} aria-hidden="true"/>
}
function WhatsAppIcon() {
 return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z"/><path d="M8 7.5c-.8 1.6.6 3.8 2.3 5.4 1.7 1.6 4 2.5 5.2 1.3l.5-1-2.5-1.2-.8 1c-1.4-.5-2.8-1.8-3.3-3.1l.9-.9-1.1-2.2Z"/></svg>
}
export default function MedicalChatbot() {
 const [open,setOpen] = useState(false)
 const [messages,setMessages] = useState<Message[]>(initialConversation)
 const [ended,setEnded] = useState(false)
 const [writing,setWriting] = useState(false)
 const [responsePhase,setResponsePhase] = useState<'idle'|'waiting'|'typing'>('idle')
 const replyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
 const pendingReply = useRef<{message:Message;ended:boolean}|null>(null)
 const bodyRef = useRef<HTMLDivElement>(null)
 const lastReplyRef = useRef<HTMLDivElement>(null)
 const closeRef = useRef<HTMLButtonElement>(null)
 const launcherRef = useRef<HTMLButtonElement>(null)
 const sequence = useRef(1)
 const completeReply = () => {
  clearTimeout(replyTimer.current)
  const pending=pendingReply.current
  pendingReply.current=null
  if(pending){
   setMessages(current=>current.some(message=>message.id===pending.message.id)?current.map(message=>message.id===pending.message.id?pending.message:message):[...current,pending.message])
   if(pending.ended)setEnded(true)
  }
  setResponsePhase('idle')
 }
 const close = () => {completeReply();setOpen(false);launcherRef.current?.focus()}
 const restart = () => {clearTimeout(replyTimer.current);pendingReply.current=null;setResponsePhase('idle');setMessages(initialConversation());setEnded(false);setWriting(false);if(bodyRef.current)bodyRef.current.scrollTop=0}
 const reply = (question:string,faq?:FaqEntry) => {
  if(ended||pendingReply.current)return false
  const normalized=question.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[¡!¿?,.]/g,'').trim()
  const farewell=/^(adios|hasta luego|chau|chao|nos vemos|gracias eso es todo|eso es todo|finalizar|terminar)(\s|$)/.test(normalized)
  const greeting=/^(hola|buenos dias|buenas tardes|buenas noches|buenas|hey|que tal)$/.test(normalized)
  const thanks=/^(gracias|muchas gracias|ok gracias|perfecto gracias)$/.test(normalized)
  setWriting(false)
  const expressions:Expression[]=['welcome','wink','calm','happy']
  const expression:Expression=farewell||thanks?'happy':greeting?'wink':!faq?'unsure':faq.id==='precios'||faq.id==='acreditaciones'?'attentive':expressions[Math.floor(sequence.current/2)%expressions.length]
  const text=farewell?'Gracias por tu visita. Ha sido un gusto orientarte. Puedes volver cuando lo necesites. ¡Cuídate mucho!':greeting?'¡Hola! Qué gusto saludarte. Soy Vicente, el asistente informativo del Policlínico San Vicente. ¿Quieres consultar por citas, especialidades, resultados, ubicación u horarios?':thanks?'¡Con gusto! ¿Hay algo más en lo que pueda orientarte? Puedes escribir otra pregunta o finalizar la conversación.':faq?.answer ?? fallbackReply
  const user:Message={id:sequence.current++,sender:'user',text:question,time:chatTime()}
  const message:Message={id:sequence.current++,sender:'bot',text,time:chatTime(),expression,faq:greeting||farewell||thanks?undefined:faq,fallback:!faq&&!greeting&&!farewell&&!thanks}
  const pending={message,ended:farewell}
  pendingReply.current=pending
  setMessages(current=>[...current,user])
  setResponsePhase('waiting')
  replyTimer.current=setTimeout(()=>{
   if(pendingReply.current!==pending)return
   setResponsePhase('typing')
   setMessages(current=>[...current,{...message,text:''}])
   // Fragmentos de palabras: conserva tildes, emojis y saltos de línea.
   const words=text.match(/\S+\s*|\s+/gu)??[text]
   let position=0
   const write=()=>{
    if(pendingReply.current!==pending)return
    position=Math.min(words.length,position+2)
    const partial=words.slice(0,position).join('')
    setMessages(current=>current.map(item=>item.id===message.id?{...message,text:partial}:item))
    if(position===words.length){completeReply();return}
    replyTimer.current=setTimeout(write,45+(/[.!?]\s*$/.test(partial)?100:0))
   }
   replyTimer.current=setTimeout(write,60)
  },550+Math.min(450,text.length*.7))
  return true
 }
 const submit = (event:FormEvent<HTMLFormElement>) => {
  event.preventDefault()
  const form=event.currentTarget
  const question=String(new FormData(form).get('question')??'').trim()
  if(!question)return
  if(reply(question,findFaq(question)))form.reset()
 }
 const choose = (id:string) => {
  const faq=chatbotFaq.find(entry=>entry.id===id)!
  if(id==='ubicacion')reply('Ubicación y horarios',{...faq,answer:faq.answer+'\n\n'+chatbotFaq.find(entry=>entry.id==='horarios')!.answer})
  else reply(faq.label,faq)
 }
 useEffect(()=>{
  return()=>{clearTimeout(replyTimer.current);pendingReply.current=null}
 },[])
 useEffect(()=>{
  if(!open)return
  closeRef.current?.focus()
  const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')close()}
  window.addEventListener('keydown',escape)
  return()=>window.removeEventListener('keydown',escape)
 },[open])
 useEffect(()=>{
  const body=bodyRef.current
  if(!body)return
  if(messages.length===1){body.scrollTop=0;return}
  const latest=lastReplyRef.current
  if(latest)body.scrollTo({top:Math.max(0,body.scrollTop+latest.getBoundingClientRect().top-body.getBoundingClientRect().top-12),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 },[messages.at(-1)?.id,open,responsePhase==='waiting'])
 const currentMessage=messages.at(-1)
 const responding=responsePhase!=='idle'
 return <div className={`medical-chatbot vicente-chat ${open?'is-open':''}`}>
  {open && <section id="vicente-chat" className="vc-panel" role="dialog" aria-modal="false" aria-labelledby="vicente-title">
   <header className="vc-header"><AssistantAvatar key={responding?'responding':writing?'writing':currentMessage?.id} expression={responding||writing?'attentive':currentMessage?.expression??'welcome'}/><div><h2 id="vicente-title">Vicente</h2><p>{responding?'Escribiendo…':'Asistente del Policlínico San Vicente'}</p></div><button ref={closeRef} type="button" onClick={close} aria-label="Cerrar asistente virtual"><ChatIcon name="close" size={19}/></button></header>
   <div className="vc-body" ref={bodyRef}>
    {messages.length===1&&!ended?<>
     <div className="vc-greeting"><AssistantAvatar small/><div><p>¡Hola! Soy Vicente, tu asistente virtual del Policlínico San Vicente.<br/><br/>Estoy aquí para orientarte sobre servicios, citas, resultados y horarios. Selecciona una pregunta o escríbeme directamente.</p></div></div>


    </>:<>
     <div className="vc-log" role="log" aria-label="Conversación con Vicente" aria-live="off">{messages.map(message=><div ref={message.id===currentMessage?.id?lastReplyRef:undefined} key={message.id} className={`vc-message vc-message-${message.sender}`}>
      <div className="vc-message-byline">{message.sender==='bot'&&<AssistantAvatar small expression={message.expression??'welcome'}/>}<strong>{message.sender==='bot'?'Vicente':'Tú'}</strong><time>{message.time}</time></div><p>{message.text}{responsePhase==='typing'&&message.id===currentMessage?.id&&<span className="vc-type-cursor" aria-hidden="true"/>}</p>
     </div>)}</div>
     {responsePhase==='waiting'&&<div className="vc-typing-indicator" ref={lastReplyRef} aria-hidden="true"><AssistantAvatar small expression="attentive"/><div><span className="vc-typing-dots"><i/><i/><i/></span><small>Vicente está escribiendo…</small></div></div>}
     {!responding&&!ended&&currentMessage?.sender==='bot'&&(currentMessage.faq||currentMessage.fallback)&&<div className="vc-next-step"><span className="vc-next-step-label">CONTINÚA TU CONSULTA</span>{currentMessage.faq&&<a className="vc-section-link" href={currentMessage.faq.link}>{currentMessage.faq.linkLabel}<span aria-hidden="true">↗</span></a>}<a className="vc-whatsapp-action" href={whatsappUrl(currentMessage.faq?.message)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/>Hablar por WhatsApp <span aria-hidden="true">↗</span></a><p>Se abrirá el canal oficial. Tú revisas y envías el mensaje.</p></div>}
     {ended&&<div className="vc-ended"><span>Gracias por visitarnos</span><button type="button" onClick={restart}>Iniciar nueva conversación <span aria-hidden="true">↻</span></button></div>}
    </>}
    {!ended&&!responding&&<div className="vc-recurring-questions" key={currentMessage?.id}>
      {messages.length>1&&<p className="vc-followup">¿Deseas hacer otra pregunta? Puedes elegir una opción o escribir tu consulta.</p>}
     <div className="vc-faq-title">Preguntas frecuentes</div>
     <div className="vc-question-list">{chatbotFaq.map(faq=><button type="button" key={faq.id} onClick={()=>choose(faq.id)}><i aria-hidden="true"/><span>{({citas:'¿Cómo solicito una cita?',especialidades:'¿Qué especialidades ofrecen?',resultados:'¿Cómo consulto mis resultados?',ubicacion:'¿Dónde están y en qué horario atienden?',horarios:'¿Cuál es el horario de atención?',ocupacional:'¿Qué ofrecen para las empresas?',precios:'¿Cómo consulto precios y formas de pago?',acreditaciones:'¿Dónde veo sus acreditaciones?',servicios:'¿Qué servicios y análisis realizan?',personalizada:'Quiero hablar con el equipo por WhatsApp'} as Record<string,string>)[faq.id]}</span></button>)}</div>
    </div>}
   </div>
   <span className="vc-announcement" role="status" aria-live="polite" aria-atomic="true">{responding?'Vicente está escribiendo…':messages.length>1&&currentMessage?.sender==='bot'?currentMessage.text:''}</span>
   <footer className="vc-footer">{!ended&&<form className="vc-composer" onSubmit={submit}><input name="question" onChange={event=>setWriting(event.currentTarget.value.trim().length>0)} autoComplete="off" maxLength={500} placeholder="Escribe aquí tu pregunta…" aria-label="Escribe tu consulta"/><button type="submit" disabled={responding} aria-label="Enviar consulta"><ChatIcon name="send" size={20}/></button></form>}<div className="vc-privacy-note"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/></svg><span>No compartas datos personales ni información médica.</span></div></footer>
  </section>}
  <button ref={launcherRef} className="vc-launcher" type="button" onClick={()=>open?close():setOpen(true)} aria-controls="vicente-chat" aria-label={open?'Cerrar asistente virtual':'Abrir asistente virtual'} aria-expanded={open}><img className="vc-launcher-mascot" src="/images/mascota/vicente-saludo-transparente.png" alt="" width="1254" height="1254"/><span className="vc-mascot-badge" aria-hidden="true"><ChatIcon name={open?'close':'robot'} size={15}/></span></button>
 </div>
}
