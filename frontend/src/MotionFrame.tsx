import { useEffect,useRef,type ReactNode } from 'react';

export default function MotionFrame({children}:{children:ReactNode}){
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const element=root.current;
    if(!element||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const observed=new WeakSet<Element>();
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.remove('motion-pending');entry.target.classList.add('motion-visible');observer.unobserve(entry.target);}
    }),{threshold:.08});
    function discover(){element?.querySelectorAll('.institution-heading,.institution-overview,.mission-grid article,.institution-team-grid article,.document-library article,.location-card,.channel-list,.institution-text,.portal-grid>a,.asset-grid article').forEach(target=>{
      if(!observed.has(target)){observed.add(target);target.classList.add('motion-pending');observer.observe(target);}
    });}
    discover();const changes=new MutationObserver(discover);changes.observe(element,{childList:true,subtree:true});
    return()=>{observer.disconnect();changes.disconnect();element.querySelectorAll('.motion-pending').forEach(target=>target.classList.remove('motion-pending'));};
  },[]);
  return <div className="institution-experience" ref={root}>{children}</div>;
}
