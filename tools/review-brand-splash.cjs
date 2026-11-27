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



await page.route('https://**/*',r=>r.abort());await page.emulateMedia({reducedMotion:'no-preference'});
await page.addInitScript(()=>{localStorage.setItem('psv-cookie-notice',JSON.stringify({version:1,acknowledgedAt:Date.now()}));window.splashPhases=[];new MutationObserver(()=>{const el=document.getElementById('psv-brand-splash');if(el&&!window.splashPhases.includes(el.className))window.splashPhases.push(el.className)}).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});});
await page.setViewportSize({width:1365,height:900});await page.goto('http://127.0.0.1:8002/',{waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.splashPhases.includes('psv-splash-intro'));if(await page.locator('#psv-brand-splash').count())await page.screenshot({path:path.join(output,'splash-entrada-light.png')});await page.locator('#psv-brand-splash').waitFor({state:'detached'});assert.ok((await page.evaluate(()=>window.splashPhases)).includes('psv-splash-intro'));assert.equal(await page.locator('#approved-design').evaluate(e=>e.inert),false);const logoSize=await page.evaluate(async()=>{const i=new Image();i.src='/images/logo-oficial.png';await i.decode();return i.naturalWidth});assert.ok(logoSize>=1000);
await page.locator('header nav a[href="/nosotros"]').click();await page.locator('.psv-splash-navigation').waitFor();assert.ok((await page.locator('#psv-brand-splash').innerText()).includes('Nosotros'));assert.equal(await page.locator('#psv-brand-splash button').count(),0);assert.equal(await page.locator('.psv-logo-original').getAttribute('href'),'/images/logo-oficial.png');assert.equal(await page.locator('.psv-logo-stroke').count(),5);const outlineBefore=await page.locator('.psv-logo-letter-s').evaluate(e=>getComputedStyle(e).strokeDashoffset);const pulseBefore=await page.locator('.psv-pulse-scan').evaluate(e=>getComputedStyle(e).strokeDashoffset);await page.waitForTimeout(120);assert.notEqual(await page.locator('.psv-pulse-scan').evaluate(e=>getComputedStyle(e).strokeDashoffset),pulseBefore);assert.notEqual(await page.locator('.psv-logo-letter-s').evaluate(e=>getComputedStyle(e).strokeDashoffset),outlineBefore);assert.equal(await page.locator('#approved-design').evaluate(e=>e.inert),true);await page.waitForTimeout(450);await page.screenshot({path:path.join(output,'splash-navbar-light.png')});await page.waitForURL('**/nosotros/');await page.locator('#psv-brand-splash').waitFor({state:'detached'});assert.ok((await page.evaluate(()=>window.splashPhases)).includes('psv-splash-arrival'));assert.ok(!(await page.evaluate(()=>window.splashPhases)).includes('psv-splash-intro'),'No repetir bienvenida tras navbar');
await page.locator('header nav a[href="/contacto"]').click();await page.locator('.psv-splash-navigation').waitFor();await page.keyboard.press('Escape');assert.equal(await page.locator('#psv-brand-splash').count(),0);assert.ok(page.url().includes('/nosotros'));assert.equal(await page.locator('#approved-design').evaluate(e=>e.inert),false);
await page.locator('header .brand').click();await page.waitForURL('http://127.0.0.1:8002/');await page.locator('#psv-brand-splash').waitFor({state:'detached'});await page.locator('header nav a[href="#citas"]').click();await page.locator('.psv-splash-navigation').waitFor();await page.locator('#psv-brand-splash').waitFor({state:'detached'});await page.waitForURL('**/#citas');assert.equal(await page.locator('#psv-brand-splash').count(),0);await page.waitForFunction(()=>document.activeElement===document.getElementById('citas'));
await page.locator('header nav .nav-dropdown').first().hover();assert.equal(await page.locator('#psv-brand-splash').count(),0);await page.locator('header .mega-category-trigger').first().click();await page.locator('.psv-splash-navigation').waitFor();await page.locator('#psv-brand-splash').waitFor({state:'detached'});await page.waitForURL(/\/(?:servicios\/)?especialidades\/$/);await page.locator('#psv-brand-splash').waitFor({state:'detached'});
await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Abrir menú',exact:true}).click();await page.locator('header nav a[href="/nosotros"]').click();await page.locator('.psv-splash-navigation').waitFor();await page.evaluate(()=>document.documentElement.dataset.theme='dark');await page.waitForTimeout(560);await page.screenshot({path:path.join(output,'splash-navbar-mobile-dark.png')});await page.waitForURL('**/nosotros/');await page.locator('#psv-brand-splash').waitFor({state:'detached'});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
await page.emulateMedia({reducedMotion:'reduce'});await page.getByRole('button',{name:'Abrir menú',exact:true}).click();await page.locator('header nav a[href="/contacto"]').click();await page.locator('.psv-splash-navigation').waitFor();assert.notEqual(await page.locator('.psv-logo-letter-s').evaluate(e=>getComputedStyle(e).animationName),'none');assert.notEqual(await page.locator('.psv-pulse-scan').evaluate(e=>getComputedStyle(e).animationName),'none');const reducedBefore=await page.locator('.psv-logo-letter-s').evaluate(e=>getComputedStyle(e).strokeDashoffset);await page.waitForTimeout(180);assert.notEqual(await page.locator('.psv-logo-letter-s').evaluate(e=>getComputedStyle(e).strokeDashoffset),reducedBefore);await page.screenshot({path:path.join(output,'splash-formacion-movimiento-reducido.png')});await page.waitForURL('**/contacto/');await page.locator('#psv-brand-splash').waitFor({state:'detached'});assert.equal(await page.evaluate(()=>document.body.hasAttribute('data-brand-splash')),false);
await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));assert.equal(await page.locator('#psv-brand-splash').count(),0);
await browser.close();console.log('OK: bienvenida, transición navbar sin doble splash, submenús, anclas, pulso animado y Escape, móvil, modo oscuro, movimiento reducido y restauración de navegación.');
})().catch(e=>{console.error(e);process.exit(1)});