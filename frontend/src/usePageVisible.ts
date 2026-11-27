import {useEffect,useState} from 'react';

/** Evita avanzar fotografías mientras la pestaña está en segundo plano. */
export default function usePageVisible(){
  const [visible,setVisible]=useState(()=>!document.hidden);
  useEffect(()=>{
    const update=()=>setVisible(!document.hidden);
    document.addEventListener('visibilitychange',update);
    return()=>document.removeEventListener('visibilitychange',update);
  },[]);
  return visible;
}
