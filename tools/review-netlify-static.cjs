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
  const targets=['/','/nosotros/','/servicios/','/especialidades/','/servicios/laboratorio-clinico/','/salud-ocupacional/','/servicios/odontologia/','/servicios/diagnostico/','/documentos/','/galeria/','/contacto/','/equipo-medico/','/resultados/','/archivo/','/recursos/','/legal/privacidad/','/servicios/especialidades/ginecologia/'];
  const results=[];
  for(let start=0;start<targets.length;start+=3){
    await Promise.all(targets.slice(start,start+3).map(async target=>{
      const page=await context.newPage();
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:8002'+target,{waitUntil:'networkidle'});
      await page.locator('#psv-brand-splash').waitFor({state:'detached'});
      await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=innerHeight){scrollTo(0,y);await new Promise(r=>requestAnimationFrame(r));}scrollTo(0,0);});
      assert.equal(errors.length,0,target+': '+errors.join(', '));
      const text=await page.locator('body').innerText();
      assert.ok(!text.includes('No pudimos cargar esta información'),target);
      assert.ok(!text.includes('No encontramos esta página'),target);
      if(target==='/servicios/laboratorio-clinico/') assert.ok(text.includes('Hematología'));
      if(target==='/contacto/') assert.ok(text.includes('972 806 213'));
      const float=page.locator('.floating-whatsapp');
      if(await float.count()) assert.equal(new URL(await float.first().getAttribute('href')).pathname,'/51972806213');
      results.push(target);await page.close();
    }));
    console.log('Páginas revisadas:',results.length,'/',targets.length);
  }
  await browser.close();
  const report={pages:results,missingLocalResources:[...failures]};
  fs.writeFileSync(path.resolve(__dirname,'../revision/netlify-static-review.json'),JSON.stringify(report,null,2));
  assert.equal(failures.size,0,'Recursos ausentes: '+[...failures].join(', '));
  console.log('OK: publicación estática sin Django; contenido, rutas internas y recursos locales correctos.');
})().catch(e=>{console.error(e);process.exit(1)});
