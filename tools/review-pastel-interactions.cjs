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


  await page.addInitScript(()=>{try{sessionStorage.setItem('psv-intro','1');localStorage.setItem('psv-theme','light')}catch{}});
  await page.route('https://**/*',route=>route.abort());
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.locator('main h1').first().waitFor();
  const headerBefore=await page.locator('header').evaluate(e=>({height:e.getBoundingClientRect().height,text:e.textContent}));
  const themeButton=page.locator('header button.theme-toggle-placeholder');
  await themeButton.click();await page.waitForTimeout(300);assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  const label=await page.locator('.image-label strong').evaluate(e=>({text:e.textContent,color:getComputedStyle(e).color}));assert.equal(label.color,'rgb(240, 245, 255)');
  await page.screenshot({path:path.join(output,'pastel-final-dark.png')});
  await themeButton.click();assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
  const headerAfter=await page.locator('header').evaluate(e=>({height:e.getBoundingClientRect().height,text:e.textContent}));assert.deepEqual(headerAfter,headerBefore);
  const tabs=page.locator('.service-tabs button');assert.ok(await tabs.count()>1);
  await tabs.last().click();assert.equal(await tabs.last().getAttribute('aria-selected'),'true');await tabs.first().click();
  await page.locator('.service-card button').first().click();await page.locator('.service-modal').waitFor();assert.equal(await page.locator('.service-modal form').count(),0);assert.ok(await page.locator('.service-modal a[href^="https://wa.me/"]').count()>0);await page.locator('.service-modal-close').click();
  const specialtyUrls=await page.locator('.sv-specialty-card').evaluateAll(es=>es.map(e=>e.getAttribute('href')));assert.equal(specialtyUrls.length,8);
  for(const u of specialtyUrls){await page.goto('http://127.0.0.1:8002'+u,{waitUntil:'networkidle'});await page.locator('main h1').first().waitFor();assert.ok(!/no est|404/i.test(await page.locator('main h1').first().innerText()),u);assert.equal(await page.locator('main form').count(),0)}
  await page.goto('http://127.0.0.1:8002/salud-ocupacional/',{waitUntil:'networkidle'});await page.locator('.facility-contact-strip').waitFor();assert.ok(await page.locator('.facility-contact-strip a[href="tel:+51972806213"]').count()>0);
  await page.goto('http://127.0.0.1:8002/contacto/',{waitUntil:'networkidle'});await page.locator('main h1').first().waitFor();for(const phone of ['+5115892018','+51922713812','+51922713507'])assert.ok(await page.locator('a[href="tel:'+phone+'"]').count()>0);
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});await page.emulateMedia({reducedMotion:'no-preference'});await page.locator('.client-marquee').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await page.mouse.move(2,2);const before=await page.locator('.client-track').evaluate(e=>getComputedStyle(e).transform);await page.waitForTimeout(500);const after=await page.locator('.client-track').evaluate(e=>getComputedStyle(e).transform);assert.notEqual(before,after,'Carrusel de clientes automático');
  const box=await page.locator('.client-marquee').boundingBox();await page.mouse.move(box.x+100,box.y+20);assert.equal(await page.locator('.client-track').evaluate(e=>getComputedStyle(e).animationPlayState),'paused');
  await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});await page.locator('header .menu-button').click();assert.equal(await page.locator('header .menu-button').getAttribute('aria-label'),'Cerrar menú');
  console.log('OK: navbar y tema, menú móvil, pestañas, modal sin formulario, 8 especialidades, contactos, carrusel automático y pausa al pasar el cursor.');
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
