// Revisión local de presentación y del recorrido de solicitud.
const { chromium } = require('C:/Users/brayh_w3ufdao/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
(async () => {
  const browser = await chromium.launch({channel:'chrome',headless:true,args:['--no-proxy-server']});
  const output = path.resolve(__dirname,'../revision'); fs.mkdirSync(output,{recursive:true});
  const page = await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  const cache=new Map();
  await page.route('http://127.0.0.1:8002/**',async route=>{
    const req=route.request(),url=new URL(req.url());
    if(['/assets/','/images/','/documents/'].some(prefix=>url.pathname.startsWith(prefix))){
      const root=path.resolve(__dirname,'../frontend/dist');
      const file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
      assert.ok(file.startsWith(root+path.sep));
      const mime={'.css':'text/css','.js':'application/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.pdf':'application/pdf'};
      await route.fulfill({status:200,contentType:mime[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});return;
    }
    if(url.pathname.startsWith('/static/')){await route.fulfill({status:200,body:''});return;}
    const key=req.method()+url.pathname+url.search; if(req.method()==='GET'&&cache.has(key)){await route.fulfill(cache.get(key));return;}
    const response=JSON.parse(execFileSync(path.resolve(__dirname,'../backend/.venv/Scripts/python.exe'),[path.resolve(__dirname,'browser_bridge.py')],{input:JSON.stringify({method:req.method(),path:url.pathname+url.search,headers:req.headers(),body:req.postData()}),encoding:'utf8',maxBuffer:30*1024*1024,windowsHide:true}));
    if(response.status>=300 && response.status<400 && response.headers.Location){
      const destination=response.headers.Location;
      delete response.headers.Location;delete response.headers['Content-Length'];
      response.headers['Content-Type']='text/html; charset=utf-8';response.status=200;
      response.body=Buffer.from('<script>location.replace('+JSON.stringify(destination)+')</script>').toString('base64');
    }
    const payload={status:response.status,headers:response.headers,body:Buffer.from(response.body,'base64')};if(req.method()==='GET'&&url.pathname.startsWith('/api/')&&!url.pathname.includes('csrf'))cache.set(key,payload);await route.fulfill(payload);
  });




await page.route('https://**/*',r=>r.abort());await page.addInitScript(()=>localStorage.setItem('psv-cookie-notice',JSON.stringify({version:1,acknowledgedAt:Date.now()})));
await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});await page.locator('#psv-brand-splash').waitFor({state:'detached'});
for(const width of [1365,1100,1024,820,390]){
 await page.setViewportSize({width,height:900});
 const lines=page.locator('.home-hours-line');assert.equal(await lines.count(),2);
 for(const line of await lines.all()) assert.ok(await line.evaluate(e=>{const r=e.getBoundingClientRect(),p=e.closest('.home-info-hours').getBoundingClientRect();return r.right<=p.right&&e.scrollWidth<=e.clientWidth}), 'Horario no cabe: '+width);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 if(width===1365||width===390)await page.locator('.home-info-grid').screenshot({path:path.join(output,'info-strip-'+width+'.png')});
}
await page.goto('http://127.0.0.1:8002/contacto/',{waitUntil:'networkidle'});await page.locator('#psv-brand-splash').waitFor({state:'detached'});const contacts=page.locator('.contact-simple-list');const text=await contacts.innerText();assert.ok(text.includes('Asistencial — Atenciones por especialidades'));assert.ok(text.includes('Salud ocupacional — Administración'));assert.ok(text.includes('Salud ocupacional — Área Comercial'));assert.equal(await contacts.locator('a[href="https://wa.me/51922713507"]').count(),1);assert.equal(await contacts.locator('a[href="tel:+5115892018"]').count(),1);
await browser.close();console.log('OK: horario en dos líneas a cinco anchos, franja sin desbordamiento, departamentos y contactos correctos.');
})().catch(e=>{console.error(e);process.exit(1)});