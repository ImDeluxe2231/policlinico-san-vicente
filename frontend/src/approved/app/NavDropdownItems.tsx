import type {ReactNode} from 'react'
import {serviceMenuGroups} from './serviceCatalog'
import './nav-dropdowns.css'

const symbols:Record<string,ReactNode>={
 especialidades:<><path d="M5 3v6a4 4 0 0 0 8 0V3M3 3h4M11 3h4M9 13v2a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="10" r="3"/></>,
 'analisis-clinicos':<><path d="M9 3h6M10 3v6L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3M8 15h8"/></>,
 'examenes-medicos':<><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3M21 16v3a2 2 0 0 1-2 2h-3M5 12h4l2-4 3 8 2-4h3"/></>,
 'consultorio-dental':<path d="M12 4c-2-2-5-1-6 1-2 4 1 6 1 10 0 3 1 6 2 6s1-7 3-7 2 7 3 7 2-3 2-6c0-4 3-6 1-10-1-2-4-3-6-1Zm0 0 3 2"/>,
 empresas:<><rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v3h4v-3"/></>,
 documentos:<><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="m8 12 3 3 5-6"/></>,
}

function MenuIcon({kind}:{kind:string}){
 return <span className={`sv-menu-icon sv-menu-icon-${kind}`} aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{symbols[kind]}</svg></span>
}
function MenuArrow(){return <svg className="sv-menu-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>}

export function ServiceDropdownItems(){
 return <>{serviceMenuGroups.map(group=><a className="mega-category-trigger sv-menu-item" href={group.landingPath} key={group.category}><MenuIcon kind={group.category}/><span className="sv-menu-copy"><strong>{group.title}</strong></span><MenuArrow/></a>)}</>
}

export function CompanyDropdownItems(){
 return <><div className="sv-menu-label">Salud ocupacional</div><a className="sv-menu-item" href="/salud-ocupacional"><MenuIcon kind="empresas"/><span className="sv-menu-copy"><strong>Soluciones para empresas</strong><small>Evaluaciones, pruebas y resultados</small></span><MenuArrow/></a><a className="sv-menu-item" href="/documentos"><MenuIcon kind="documentos"/><span className="sv-menu-copy"><strong>Acreditaciones</strong><small>Documentos de gestión</small></span><MenuArrow/></a></>
}
