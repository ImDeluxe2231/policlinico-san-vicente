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


 await page.addInitScript(()=>{try{sessionStorage.setItem('psv-intro','1');localStorage.setItem('psv-theme','light')}catch{}});await page.route('https://**/*',r=>r.abort());
 const errors=[];page.on('pageerror',e=>errors.push(e.message));const report=[];
 for(const width of [1365,1024,768,390,360]){
  await page.setViewportSize({width,height:844});await page.goto('http://127.0.0.1:8002/nosotros/',{waitUntil:'networkidle'});
  await page.evaluate(async()=>{document.querySelectorAll('.ab-reveal').forEach(e=>e.classList.add('visible'));await Promise.all([...document.querySelectorAll('.about-polished img')].map(img=>{img.loading='eager';return img.decode().catch(()=>{})}))});
  for(const theme of ['light','dark']){
   await page.evaluate(theme=>{document.documentElement.dataset.theme=theme;window.dispatchEvent(new Event('psv-theme-change'))},theme);await page.waitForTimeout(300);
   const data=await page.evaluate(()=>({width:innerWidth,theme:document.documentElement.dataset.theme,overflow:document.documentElement.scrollWidth>innerWidth,sections:[...document.querySelectorAll('.about-polished>section')].map(e=>({class:e.className,height:Math.round(e.getBoundingClientRect().height)})),numbers:[...document.querySelectorAll('.ab-count-stat strong')].map(e=>e.textContent),badImages:[...document.querySelectorAll('.about-polished img')].filter(e=>!e.naturalWidth).map(e=>e.src),anchors:[...document.querySelectorAll('.ab-chapter-nav a')].map(e=>!!document.querySelector(e.getAttribute('href'))),legal:getComputedStyle(document.querySelector('.footer-legal>nav')).position}));
   assert.equal(data.overflow,false,JSON.stringify(data));assert.deepEqual(data.badImages,[]);assert.deepEqual(data.numbers,['8','3','103','4']);assert.ok(data.anchors.every(Boolean));assert.equal(data.sections.length,5);assert.equal(data.legal,'static');
   assert.equal(await page.locator('.ab-mvv-card').count(),3);assert.equal(await page.locator('.ab-service-action').count(),3);assert.equal(await page.locator('h1').count(),1);
   if([1365,390].includes(width)){
    await page.screenshot({path:path.join(output,`about-polished-${width}-${theme}.png`),fullPage:true});
    await page.locator('.ab-hero').screenshot({path:path.join(output,`about-hero-${width}-${theme}.png`)});
    await page.locator('.ab-mvv').screenshot({path:path.join(output,`about-values-${width}-${theme}.png`)});
   }report.push(data);
  }
 }
 await page.setViewportSize({width:1365,height:768});await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('http://127.0.0.1:8002/nosotros/',{waitUntil:'networkidle'});
 await page.locator('.ab-count-grid').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
 await page.waitForFunction(()=>document.querySelector('.ab-count-stat:nth-child(3) strong')?.textContent==='103');
 assert.deepEqual(await page.locator('.ab-count-stat strong').allTextContents(),['8','3','103','4']);
 await page.locator('#direccion').evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await page.waitForTimeout(200);assert.equal(await page.locator('.ab-chapter-nav a[href="#direccion"]').getAttribute('aria-current'),'location');
 await page.locator('.ab-count-grid').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));assert.deepEqual(await page.locator('.ab-count-stat strong').allTextContents(),['8','3','103','4']);
 await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.ab-hero-photo img').evaluate(e=>getComputedStyle(e).animationName),'none');
 await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Abrir menú',exact:true}).click();assert.ok(await page.locator('#approved-navigation.open').isVisible());await page.getByRole('button',{name:'Cerrar menú',exact:true}).click();
 await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();assert.equal(await page.locator('.chatbot-options button').count(),10);await page.keyboard.press('Escape');
 fs.writeFileSync(path.join(output,'about-polish-review.json'),JSON.stringify(report,null,2));assert.deepEqual(errors,[]);await browser.close();console.log('OK: Nosotros, 5 resoluciones × 2 temas, imágenes, enlaces, contadores, navegación interna, movimiento reducido, menú móvil y chatbot.');
})().catch(e=>{console.error(e);process.exit(1)});
