import {useEffect,useState} from 'react';
type Test={category:string;name:string;public_note?:string};
export default function ConnectedLabCatalog(){
 const [tests,setTests]=useState<Test[]>([]),[query,setQuery]=useState(''),[category,setCategory]=useState(''),[failed,setFailed]=useState(false);
 useEffect(()=>{const abort=new AbortController();fetch('/api/servicios/laboratorio-clinico/',{signal:abort.signal}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>setTests(data.lab_tests)).catch(e=>{if(e.name!=='AbortError')setFailed(true);});return()=>abort.abort();},[]);
 const clean=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
 const filtered=tests.filter(test=>(!category||test.category===category)&&clean(test.name+' '+test.category).includes(clean(query)));
 return <section className="section connected-catalog" id="catalogo-de-analisis"><div className="container">
  <span className="eyebrow">CATÁLOGO DEL POLICLÍNICO</span><h2>Encuentra el análisis que necesitas.</h2><p>Consulta las pruebas conservadas del catálogo institucional. Confirma disponibilidad y preparación antes de acudir.</p>
  <div className="connected-catalog-filters"><label>Buscar análisis<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nombre del análisis"/></label><label>Área<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">Todas las áreas</option>{[...new Set(tests.map(t=>t.category))].map(area=><option key={area}>{area}</option>)}</select></label></div>
  <p role="status">{failed?'No pudimos cargar el catálogo. Intenta recargar o comunícate con el policlínico.':tests.length?`${filtered.length} análisis encontrados`:'Cargando catálogo…'}</p>
  <div className="connected-test-grid">{filtered.map(test=><article key={test.category+test.name}><small>{test.category}</small><h3>{test.name}</h3>{test.public_note&&<p>{test.public_note}</p>}</article>)}</div>
 </div></section>;
}
