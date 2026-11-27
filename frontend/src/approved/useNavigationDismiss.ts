import {useEffect} from 'react';
export default function useNavigationDismiss(open:boolean,close:()=>void){
 useEffect(()=>{
  if(!open)return;
  const button=document.querySelector<HTMLButtonElement>('#approved-design .menu-button');
  const key=(event:KeyboardEvent)=>{if(event.key==='Escape'){close();button?.focus();}};
  const outside=(event:PointerEvent)=>{if(event.target instanceof Node&&!button?.closest('header')?.contains(event.target))close();};
  document.addEventListener('keydown',key);document.addEventListener('pointerdown',outside);
  return()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',outside);};
 },[open,close]);
}
