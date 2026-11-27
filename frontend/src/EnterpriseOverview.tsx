import { ArrowUpRight,ClipboardList,FileText,HeartPulse,Phone } from 'lucide-react';

export default function EnterpriseOverview({request}:{request:()=>void}){
  return <section className="enterprise-overview container" aria-label="Opciones para empresas">
    <div className="enterprise-shortcuts">{[
      {Icon:HeartPulse,title:'Evaluaciones ocupacionales',text:'Consulta los servicios publicados y sus alcances.',url:'#opciones-de-atencion',action:'Explorar servicios'},
      {Icon:ClipboardList,title:'Coordinación empresarial',text:'Comparte tu requerimiento y acuerda los detalles de atención.',url:'#coordina-tu-visita',action:'Conocer el proceso'},
      {Icon:FileText,title:'Documentación institucional',text:'Consulta los documentos y los periodos que figuran en cada archivo.',url:'/documentos/',action:'Consultar documentos'},
    ].map(({Icon,title,text,url,action})=><a key={title} href={url}><span><Icon size={24}/><ArrowUpRight size={18}/></span><h3>{title}</h3><p>{text}</p><strong>{action}<ArrowUpRight size={16}/></strong></a>)}</div>
    <div className="enterprise-contact"><span><Phone size={20}/><span>ATENCIÓN A EMPRESAS<a href="tel:+51972806213">972 806 213</a></span></span><button className="button" onClick={request}>Cuéntanos qué necesita tu equipo <ArrowUpRight size={17}/></button></div>
  </section>;
}
