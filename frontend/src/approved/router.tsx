import type {AnchorHTMLAttributes,ReactNode} from 'react';
import {serviceMenuGroups} from './app/serviceCatalog';

export const aliases:Record<string,string>={
 '/especialidades':'/servicios/especialidades',
 '/servicios/analisis-clinicos':'/servicios/laboratorio-clinico',
 '/servicios/diagnostico-por-imagenes':'/servicios/diagnostico',
 '/servicios/consultorio-dental':'/servicios/odontologia',
 '/servicios/atencion-a-domicilio':'/servicios/atencion-domicilio',
 '/servicios/ecografias':'/servicios/examenes-medicos/ecografia-6d',
 '/servicios/radiografias':'/servicios/examenes-medicos/radiografia-digital',
};
export function designPath(){
 const path=location.pathname.replace(/\/$/,'')||'/';
 if(aliases[path])return aliases[path];
 if(path.startsWith('/especialidades/'))return '/servicios/especialidades/'+path.split('/')[2];
 const slug=path.split('/')[2];
 if(path.startsWith('/servicios/')&&path.split('/').length===3){
   const group=serviceMenuGroups.find(g=>g.items.some(item=>item.slug===slug));
   if(group&&!serviceMenuGroups.some(g=>g.landingPath===path))return `/servicios/${group.category}/${slug}`;
 }
 return path;
}
type LinkProps=Omit<AnchorHTMLAttributes<HTMLAnchorElement>,'href'> & {to:string};
export function Link({to,...props}:LinkProps){return <a href={to} {...props}/>;}
export function NavLink({to,className,children,end,...props}:Omit<LinkProps,'className'|'children'> & {end?:boolean;className?:string|((state:{isActive:boolean})=>string);children?:ReactNode}){
 const path=designPath(),isActive=end?path===to:path===to||path.startsWith(to+'/');
 return <a href={to} className={typeof className==='function'?className({isActive}):className} aria-current={isActive?'page':undefined} {...props}>{children}</a>;
}
export function useParams(){
 const parts=designPath().split('/');
 return {serviceId:parts[1]==='salud-ocupacional'?'salud-ocupacional':parts[2],category:parts[2],itemId:parts[3],legalId:parts[2]};
}
