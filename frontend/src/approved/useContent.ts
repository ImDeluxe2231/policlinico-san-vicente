import {useEffect,useState} from 'react';
import {serviceMenuGroups} from './app/serviceCatalog';
type Summary={slug:string;name:string;description:string;image_override?:string;active?:boolean};
type Detail=Summary&{body:string;highlights:string[];lab_tests:{category:string;name:string}[];faqs:{question:string;answer:string}[];source_sections:{heading:string;body:string}[]};
export function useCatalogContent(){
 const [,refresh]=useState(0);
 useEffect(()=>{
  const abort=new AbortController();
  fetch('/api/catalogo/',{signal:abort.signal}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{
   for(const group of serviceMenuGroups){
    if(group.category==='especialidades')group.items=group.items.filter(item=>data.services.some((s:Summary)=>s.slug===item.slug));
    for(const item of group.items){
    const record=data.services.find((s:Summary)=>s.slug===item.slug);
    if(record){item.title=record.name;item.description=record.description;}
    }
   }
   refresh(n=>n+1);
  }).catch(()=>{});
  return()=>abort.abort();
 },[]);
}
export function useDetailContent(category:string|undefined,slug:string|undefined){
 const [detail,setDetail]=useState<Detail|null>(null);
 useEffect(()=>{
  const abort=new AbortController();
  const service=category==='especialidades'?slug:category==='analisis-clinicos'?'laboratorio-clinico':undefined;
  if(!service)return;
  fetch('/api/servicios/'+service+'/',{signal:abort.signal}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(setDetail).catch(()=>{});
  return()=>abort.abort();
 },[category,slug]);
 return detail;
}
