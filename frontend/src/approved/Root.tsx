import {lazy,Suspense,useEffect,useState} from 'react';
import LegacyApp from '../App';
import Home from './Home';
import {designPath} from './router';
import {useCatalogContent} from './useContent';
import CookieNotice from './app/CookieNotice';
import BrandSplash from './app/BrandSplash';
const pages=()=>import('./app/SitePages');
const About=lazy(()=>pages().then(m=>({default:m.AboutPage})));
const Services=lazy(()=>pages().then(m=>({default:m.ServicesPage})));
const Service=lazy(()=>pages().then(m=>({default:m.ServicePage})));
const Individual=lazy(()=>pages().then(m=>({default:m.IndividualServicePage})));
const Documents=lazy(()=>pages().then(m=>({default:m.DocumentsPage})));
const Gallery=lazy(()=>pages().then(m=>({default:m.GalleryPage})));
const Contact=lazy(()=>pages().then(m=>({default:m.ContactPage})));
const Legal=lazy(()=>pages().then(m=>({default:m.LegalPage})));
const NotFound=lazy(()=>pages().then(m=>({default:m.NotFoundPage})));

export default function ApprovedRoot(){
 useCatalogContent();
 const path=designPath();

 const legacy=/^\/(archivo|recursos|resultados|equipo-medico|novedades)(\/|$)/.test(path)||path==='/servicios/salud-asistencial';
 useEffect(()=>{document.body.classList.toggle('approved-active',!legacy);return()=>document.body.classList.remove('approved-active');},[legacy]);
 if(legacy)return <><div id="legacy-design"><LegacyApp suppressIntro/></div><CookieNotice/><BrandSplash/></>;
 let content;
 if(path==='/')content=<Home/>;
 else if(path==='/nosotros')content=<About/>;
 else if(path==='/servicios')content=<Services/>;
 else if(path.startsWith('/servicios/'))content=path.split('/').length>3?<Individual/>:<Service/>;
 else if(path==='/salud-ocupacional')content=<Service/>;
 else if(path==='/documentos')content=<Documents/>;
 else if(path==='/galeria')content=<Gallery/>;
 else if(path==='/contacto')content=<Contact/>;
 else if(path.startsWith('/legal/'))content=<Legal/>;
 else content=<NotFound/>;
 return <><div id="approved-design">
   <div id="approved-content" tabIndex={-1}><Suspense fallback={<div className="integration-loading" role="status">Cargando página del policlínico…</div>}>{content}</Suspense></div>
 </div><div id="legacy-design"><LegacyApp dialogsOnly/></div><CookieNotice/><BrandSplash/></>;
}
