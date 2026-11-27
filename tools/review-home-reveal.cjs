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
  const context=await browser.newContext({viewport:{width:1365,height:900},reducedMotion:'reduce'});
  await context.addInitScript(()=>{try{localStorage.setItem('psv-cookie-notice',JSON.stringify({version:1,acknowledgedAt:Date.now()}))}catch{}});
  await context.route('https://**/*',r=>r.abort());
  await context.route('http://127.0.0.1:8002/**', async route=>{
    const requestPath=new URL(route.request().url()).pathname;
    const {file,status}=resolve(requestPath);
    if (status>=400) failures.add(requestPath);
    if (/^\/(?:images|documents|assets)\//.test(requestPath) && path.extname(file)==='.html') failures.add(requestPath);
    await route.fulfill({status,contentType:mime[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});
  });

  await context.addInitScript(()=>{
    const mode=new URL(location.href).searchParams.get('reveal-test');
    if(mode==='stalled'){
      const Actual=window.IntersectionObserver;
      window.IntersectionObserver=class extends Actual {constructor(callback,options){super(options?.threshold===0.08?()=>{}:callback,options)}};
    }
  });
  const checks=[];
  for(const [width,height,mode,motion] of [[1600,738,'normal','no-preference'],[1365,768,'normal','no-preference'],[390,844,'normal','no-preference'],[1600,738,'stalled','no-preference'],[390,844,'stalled','no-preference'],[1365,768,'normal','reduce']]){
    const page=await context.newPage();await page.setViewportSize({width,height});await page.emulateMedia({reducedMotion:motion});
    await page.goto('http://127.0.0.1:8002/?reveal-test='+mode,{waitUntil:'networkidle'});
    await page.locator('#psv-brand-splash').waitFor({state:'detached'});
    const about=page.locator('#nosotros');await about.scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    assert.equal(await page.locator('.home-page > section.reveal').count(),0,'El componente antiguo no debe alterar las secciones de Inicio');
    const hidden=await page.locator('.home-page .reveal').evaluateAll(es=>es.filter(e=>getComputedStyle(e).opacity==='0'||getComputedStyle(e).visibility==='hidden').map(e=>e.className));
    assert.deepEqual(hidden,[],JSON.stringify({width,height,mode,hidden}));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    assert.ok(await about.locator('.about-main').evaluate(e=>e.complete&&e.naturalWidth>0));
    await about.screenshot({path:path.resolve(__dirname,'../revision/home-visible-'+width+'-'+mode+'-'+motion+'.png')});
    checks.push({width,height,mode,motion,hidden:0});await page.close();
  }
  await browser.close();fs.writeFileSync(path.resolve(__dirname,'../revision/home-reveal-review.json'),JSON.stringify(checks,null,2));
  console.log('OK: Inicio visible en seis escenarios: escritorio, móvil, movimiento normal/reducido y detector sin responder.');
})().catch(e=>{console.error(e);process.exit(1)});
