import {type FormHTMLAttributes} from 'react';
export async function postJson(url:string,data:unknown){
 const token=await fetch('/api/csrf/',{credentials:'same-origin'});
 if(!token.ok)throw Error('No pudimos iniciar el envío. Recarga la página.');
 const {csrfToken}=await token.json();
 const response=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-CSRFToken':csrfToken},body:JSON.stringify(data)});
 const result=await response.json();
 if(!response.ok)throw Error(Object.values(result.errors||{}).flat().join(' ')||result.message||'No se pudo guardar. Intenta nuevamente.');
 return result;
}
function ContactIcon({phone=false}:{phone?:boolean}){
 return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{phone?<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>:<><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.1-4.7A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8 7.5c0 4 3 7 7 7l1-2-2-1-1 1c-1.5-.5-2.5-1.5-3-3l1-1-1-2z"/></>}</svg>;
}
export function DirectContact({className=''}:{className?:string}){
 const company=/corporate/.test(className)||location.pathname.includes('ocupacional');
 const number=company?'972 806 213':'922 713 812';
 const digits=company?'51972806213':'51922713812';
 return <aside className="direct-contact-panel" aria-label="Contacta con el policlínico">
  <div className="direct-contact-heading"><span className="direct-contact-symbol"><ContactIcon/></span><span><small>CONSULTAS Y CITAS</small><strong>Comunícate con nosotros</strong></span></div>
  
  
  <div className="direct-contact-actions">
   <a className="direct-contact-channel direct-whatsapp" href={`https://wa.me/${digits}?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20una%20consulta%20o%20cita.`} target="_blank" rel="noopener noreferrer"><span className="direct-channel-icon"><ContactIcon/></span><span><small>WhatsApp</small><strong>{number}</strong></span><span aria-hidden="true">↗</span></a>
   <a className="direct-contact-channel direct-phone" href={`tel:+${digits}`}><span className="direct-channel-icon"><ContactIcon phone/></span><span><small>Llamada directa</small><strong>{number}</strong></span><span aria-hidden="true">↗</span></a>
  </div>
  
 </aside>;
}
export default function ConnectedForm(props:FormHTMLAttributes<HTMLFormElement>){
 return <DirectContact className={props.className}/>;
}
