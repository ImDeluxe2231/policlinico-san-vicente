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
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const report=[];
 for(const viewport of [{width:1365,height:768},{width:1024,height:768},{width:768,height:1024},{width:390,height:844},{width:360,height:640}]){
  await page.setViewportSize(viewport);await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.locator('h1').waitFor();await page.evaluate(()=>document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible')));
  for(const theme of ['light','dark']){
   await page.evaluate(theme=>{document.documentElement.dataset.theme=theme;window.dispatchEvent(new Event('psv-theme-change'))},theme);await page.waitForTimeout(450);
   const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,sections:[...document.querySelectorAll('.home-organized>section')].map(el=>({name:el.className,y:el.getBoundingClientRect().top+scrollY,height:el.getBoundingClientRect().height})),headings:[...document.querySelectorAll('.home-organized>section h2')].map(el=>el.textContent)}));
   assert.equal(layout.overflow,false,JSON.stringify({viewport,theme,layout}));
   assert.equal(await page.locator('.medical-directory-card').count(),4);assert.equal(await page.locator('.home-digital-card').count(),2);assert.equal(await page.locator('.home-pillar').count(),3);
   assert.equal(await page.locator('.results-progress,.home-carousel-section,.home-page .services.section,.management.section').count(),0);
   assert.equal(await page.locator('.home-organized h1').count(),1);
   assert.equal(await page.locator('#servicios').count(),1);assert.equal(await page.locator('#empresas').count(),1);assert.equal(await page.locator('#citas').count(),1);
   const brokenAnchors=await page.evaluate(()=>[...document.querySelectorAll('.home-organized a[href^="#"]')].map(a=>a.getAttribute('href')).filter(href=>href.length>1&&!document.getElementById(href.slice(1))));assert.deepEqual(brokenAnchors,[]);
   const images=await page.locator('.home-organized>section img').evaluateAll(async imgs=>{await Promise.all(imgs.map(img=>{img.loading='eager';return img.decode().catch(()=>{})}));return imgs.filter(img=>!img.naturalWidth).map(img=>img.src)});assert.deepEqual(images,[]);
   report.push({viewport,theme,...layout});
   if([1365,390].includes(viewport.width)){
    await page.screenshot({path:path.join(output,`home-organized-${viewport.width}-${theme}.png`),fullPage:true});
    await page.locator('.home-digital').screenshot({path:path.join(output,`home-digital-${viewport.width}-${theme}.png`)});
   }
  }
 }
 await page.setViewportSize({width:1365,height:768});
 const client=page.locator('.client-marquee');await client.focus();assert.equal(await page.locator('.client-track').evaluate(e=>getComputedStyle(e).animationName),'none');
 await page.emulateMedia({reducedMotion:'no-preference'});await client.hover();assert.equal(await page.locator('.client-track').evaluate(e=>getComputedStyle(e).animationPlayState),'paused');
 await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();assert.equal(await page.locator('.chatbot-options button').count(),10);await page.keyboard.press('Escape');
 await page.locator('.faq-category-tabs button').nth(2).click();assert.equal(await page.locator('.faq-item').count(),5);
 await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Abrir menú',exact:true}).click();assert.ok(await page.locator('#approved-navigation.open').isVisible());
 fs.writeFileSync(path.join(output,'home-organization-check.json'),JSON.stringify(report,null,2));assert.deepEqual(errors,[]);await browser.close();console.log('OK: estructura única, imágenes, anclas, 5 resoluciones × 2 temas, FAQ, menú móvil, chatbot y carrusel accesible.');
})().catch(e=>{console.error(e);process.exit(1)});
