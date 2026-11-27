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



const thirdParty=[];await page.route('https://**/*',r=>{thirdParty.push(r.request().url());return r.abort()});
for(const id of ['privacidad','terminos-condiciones','cookies','proteccion-datos']){
 await page.setViewportSize({width:1365,height:900});await page.goto('http://127.0.0.1:8002/legal/'+id,{waitUntil:'networkidle'});
 assert.equal(await page.locator('.legal-page').count(),1,id);assert.equal(await page.locator('.integration-review-note').count(),0);
 assert.equal((await page.locator('body').innerText()).includes('Documento de diseño pendiente'),false);
 assert.ok(await page.locator('.legal-grid article').count()>=9);
 assert.equal(await page.locator('.legal-pages-nav a').count(),4);assert.equal(await page.locator('.legal-pages-nav [aria-current=page]').count(),1);
 assert.ok(await page.locator('.legal-sources a').count()>=2);
 for(const href of await page.locator('.legal-index a').evaluateAll(es=>es.map(e=>e.getAttribute('href'))))assert.equal(await page.locator(href).count(),1);
 assert.equal(await page.locator('form').count(),0);assert.ok((await page.locator('.legal-contact').innerText()).includes('20552415621'));
 for(const theme of ['light','dark']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await page.locator('.legal-grid article').first().screenshot({path:path.join(output,'legal-'+id+'-'+theme+'.png')});const colors=await page.locator('.legal-grid article').first().evaluate(e=>({bg:getComputedStyle(e).backgroundColor,text:getComputedStyle(e.querySelector('p')||e.querySelector('li')).color}));assert.notEqual(colors.bg,colors.text);}
 await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,id);await page.locator('.legal-hero').screenshot({path:path.join(output,'legal-'+id+'-mobile.png')});
}
await page.goto('http://127.0.0.1:8002/contacto/',{waitUntil:'networkidle'});assert.equal(await page.locator('.contact-location-map iframe').count(),1);assert.equal(await page.locator('.contact-map-choice,.contact-social-panel').count(),0);assert.ok(thirdParty.some(u=>u.includes('google.com/maps')));assert.ok(await page.locator('footer a[href*=facebook]').count()>0);
await browser.close();console.log('OK: cuatro páginas legales, fuentes oficiales, índices, contactos, temas claro/oscuro, móvil y mapa automático y bloque social de Contacto retirado.');
})().catch(e=>{console.error(e);process.exit(1)});