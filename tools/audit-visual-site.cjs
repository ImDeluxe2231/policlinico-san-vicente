// Revisa la publicación sin ejecutar Django ni leer su base de datos.
const {chromium} = require('C:/Users/brayh_w3ufdao/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../frontend/dist');
const rules = fs.readFileSync(path.join(root, '_redirects'), 'utf8').split(/\r?\n/)
  .filter(line => line && !line.startsWith('#')).map(line => line.split(/\s+/));
const mime = {'.html':'text/html', '.css':'text/css', '.js':'application/javascript', '.json':'application/json', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.pdf':'application/pdf', '.woff2':'font/woff2', '.woff':'font/woff'};
const failures = new Set();
function resolve(requestPath) {
  const physical = path.resolve(root, '.' + decodeURIComponent(requestPath));
  assert.ok(physical.startsWith(root + path.sep) || physical === root);
  if (fs.existsSync(physical) && fs.statSync(physical).isFile()) return {file:physical, status:200};
  for (const [from, to, status] of rules) {
    if (from === requestPath || (from.endsWith('*') && requestPath.startsWith(from.slice(0, -1)))) {
      return {file:path.join(root, to.slice(1)), status:Number(status)};
    }
  }
  return {file:path.join(root, 'index.html'), status:404};
}

(async()=>{
  // Todas las respuestas de contenido tienen que existir como JSON real.
  for (const [from] of rules.filter(([from])=>from.startsWith('/api/')&&!from.includes('*'))) {
    const response=resolve(from);
    assert.equal(response.status,200);
    JSON.parse(fs.readFileSync(response.file,'utf8'));
  }
  assert.equal(resolve('/api/solicitudes/').status,404);
  const browser=await chromium.launch({channel:'chrome',headless:true});
  const context=await browser.newContext({viewport:{width:1365,height:900},reducedMotion:'no-preference'});
  await context.addInitScript(()=>{try{localStorage.setItem('psv-cookie-notice',JSON.stringify({version:1,acknowledgedAt:Date.now()}))}catch{}});
  await context.route('https://**/*',r=>r.abort());
  await context.route('http://127.0.0.1:8002/**', async route=>{
    const requestPath=new URL(route.request().url()).pathname;
    const {file,status}=resolve(requestPath);
    if (status>=400) failures.add(requestPath);
    if (/^\/(?:images|documents|assets)\//.test(requestPath) && path.extname(file)==='.html') failures.add(requestPath);
    await route.fulfill({status,contentType:mime[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});
  });

  const output=path.resolve(__dirname,'../revision/auditoria-visual-2026-11-11');fs.mkdirSync(output,{recursive:true});
  const routes=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../backend/website/data/approved_routes.json'),'utf8'));
  const core=['/','/nosotros','/servicios','/documentos','/galeria','/contacto','/equipo-medico','/resultados','/archivo','/recursos','/novedades'];
  const targets=[...new Set([...core,...Object.keys(routes)])];
  const principal=new Set([...core,'/salud-ocupacional','/servicios/especialidades','/servicios/laboratorio-clinico','/servicios/diagnostico','/servicios/odontologia','/servicios/atencion-domicilio','/legal/privacidad','/servicios/especialidades/ginecologia','/servicios/analisis-clinicos/hematologia']);
  const tasks=targets.flatMap(route=>[{route,theme:'light',width:1365},{route,theme:'light',width:390},...(principal.has(route)?[{route,theme:'dark',width:1365}]:[])]);
  const report=[];
  for(let start=0;start<tasks.length;start+=4){
    await Promise.all(tasks.slice(start,start+4).map(async task=>{
      const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
      try {
        await page.setViewportSize({width:task.width,height:task.width===390?844:900});
        await page.addInitScript(theme=>{try{localStorage.setItem('psv-theme',theme)}catch{}},task.theme);
        await page.goto('http://127.0.0.1:8002'+task.route+'/',{waitUntil:'networkidle'});
        await page.locator('#psv-brand-splash').waitFor({state:'detached'});
        await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=650){scrollTo(0,y);await new Promise(r=>requestAnimationFrame(r));}scrollTo(0,0)});
        await page.waitForTimeout(650);
        const metrics=await page.evaluate(()=>{
          const texts=[...document.querySelectorAll('p,small,h1,h2,h3,a,button,dt,dd,li')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&+s.opacity>0&&e.innerText?.trim()});
          const small=texts.filter(e=>parseFloat(getComputedStyle(e).fontSize)<12).map(e=>({text:e.innerText.trim().slice(0,75),size:getComputedStyle(e).fontSize,tag:e.tagName}));
          const fonts=[...new Set(texts.map(e=>getComputedStyle(e).fontFamily))];
          const sections=[...document.querySelectorAll('main > section,.home-page > section')].map(e=>({id:e.id,cls:e.className,height:Math.round(e.getBoundingClientRect().height),padding:getComputedStyle(e).paddingBlock,text:e.innerText?.slice(0,100),opacity:getComputedStyle(e).opacity}));
          const controls=[...document.querySelectorAll('a,button,input,select,summary')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&+s.opacity>0}).map(e=>{const r=e.getBoundingClientRect();return {text:(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,60),width:Math.round(r.width),height:Math.round(r.height),href:e.getAttribute('href')}});
          const imageCounts={};for(const i of document.images){const src=i.getAttribute('src');imageCounts[src]=(imageCounts[src]||0)+1;}
          return {height:document.documentElement.scrollHeight,width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,h1:[...document.querySelectorAll('h1')].map(e=>({text:e.textContent,size:getComputedStyle(e).fontSize,font:getComputedStyle(e).fontFamily})),small:small.slice(0,70),smallCount:small.length,fonts,sections,smallControls:controls.filter(e=>e.height<24||e.width<24).slice(0,40),brokenImages:[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.src).map(i=>i.getAttribute('src')),repeatedImages:Object.entries(imageCounts).filter(([s,n])=>n>2),footerHeight:Math.round(document.querySelector('footer')?.getBoundingClientRect().height||0)};
        });
        const stem=(task.route==='/'?'inicio':task.route.slice(1).replaceAll('/','_'))+'-'+task.width+'-'+task.theme;
        await page.screenshot({path:path.join(output,stem+'.png'),fullPage:principal.has(task.route)});
        report.push({...task,stem,metrics,errors});
      }catch(error){report.push({...task,error:String(error)})}finally{await page.close()}
    }));
    console.log('Vistas auditadas:',Math.min(start+4,tasks.length),'/',tasks.length);
  }
  await browser.close();fs.writeFileSync(path.join(output,'mediciones.json'),JSON.stringify({routes:targets.length,views:report,missingResources:[...failures]},null,2));
  console.log(JSON.stringify({routes:targets.length,views:report.length,errors:report.filter(r=>r.error||r.errors?.length),overflow:report.filter(r=>r.metrics?.overflow).map(r=>({route:r.route,width:r.width,theme:r.theme})),output}));
})().catch(e=>{console.error(e);process.exit(1)});
