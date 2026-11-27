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

 const out=path.resolve(__dirname,'../revision/auditoria-visual-2026-11-11');const verified=[];
 const tasks=[['/',1365,'light'],['/',1365,'dark'],['/nosotros',1365,'dark'],['/servicios/laboratorio-clinico',1365,'light'],['/servicios/laboratorio-clinico',1365,'dark'],['/servicios/diagnostico',1365,'light'],['/servicios/odontologia',1365,'light'],['/salud-ocupacional',1365,'dark'],['/documentos',1365,'dark'],['/contacto',1365,'dark'],['/servicios/especialidades/ginecologia',1365,'light'],['/servicios/analisis-clinicos/hematologia',1365,'light'],['/legal/privacidad',1365,'light'],['/',390,'light'],['/contacto',390,'light'],['/servicios/laboratorio-clinico',390,'light'],['/',390,'dark']];
 for(const [route,width,theme] of tasks){
  const page=await context.newPage();await page.setViewportSize({width,height:width===390?844:900});
  await page.goto('http://127.0.0.1:8002'+route+(route==='/'?'':'/'),{waitUntil:'networkidle'});await page.locator('#psv-brand-splash').waitFor({state:'detached'});
  const current=await page.evaluate(()=>document.documentElement.dataset.theme);
  if(current!==theme) await page.getByRole('button',{name:theme==='dark'?'Activar modo oscuro':'Activar modo claro',exact:true}).first().click();
  await page.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';document.body.style.scrollBehavior='auto'});
  await page.waitForTimeout(500);
  const stem='verified-'+(route==='/'?'inicio':route.slice(1).replaceAll('/','_'))+'-'+width+'-'+theme;
  const screenshots=[];
  await page.screenshot({path:path.join(out,stem+'-top.png')});screenshots.push('top');
  const total=await page.evaluate(()=>document.documentElement.scrollHeight);
  for(const [name,y] of [['middle',Math.round(total/2)],['bottom',total]]){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(650);await page.screenshot({path:path.join(out,stem+'-'+name+'.png')});screenshots.push(name)}
  const metrics=await page.evaluate(()=>({theme:document.documentElement.dataset.theme,scrollY,viewport:innerHeight,height:document.documentElement.scrollHeight,h1size:getComputedStyle(document.querySelector('h1')).fontSize,bodyFont:getComputedStyle(document.body).fontFamily,footerSizes:[...document.querySelectorAll('footer a,footer p,footer h3')].map(e=>({text:e.textContent.trim().slice(0,32),size:getComputedStyle(e).fontSize})).slice(0,45),overflow:document.documentElement.scrollWidth>innerWidth}));
  verified.push({route,width,theme,stem,metrics});await page.close();console.log(route,width,theme,'verificado');
 }
 // Estados del asistente y del aviso de cookies; no se envía ningún mensaje externo.
 for(const width of [1365,390,320]){
  const page=await context.newPage();await page.setViewportSize({width,height:width===320?568:844});await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});await page.locator('#psv-brand-splash').waitFor({state:'detached'});
  await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();await page.screenshot({path:path.join(out,'chatbot-'+width+'.png')});
  const chat=await page.locator('.vc-panel').evaluate(e=>{const r=e.getBoundingClientRect();return {box:{x:r.x,y:r.y,width:r.width,height:r.height},font:getComputedStyle(e.querySelector('.vc-greeting p')||e).fontSize}});
  await page.locator('.cookie-notice-reopen').click();await page.screenshot({path:path.join(out,'chatbot-cookies-'+width+'.png')});
  verified.push({route:'chatbot',width,chat});await page.close();
 }
 await browser.close();fs.writeFileSync(path.join(out,'estados-verificados.json'),JSON.stringify(verified,null,2));console.log('Estados y temas revisados.');
})().catch(e=>{console.error(e);process.exit(1)});