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
  await page.setViewportSize({width,height:width===1365?768:844});await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.evaluate(async()=>{document.querySelectorAll('.reveal').forEach(e=>e.classList.add('visible'));await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode().catch(()=>{})}))});
  for(const theme of ['light','dark']){
   await page.evaluate(theme=>{document.documentElement.dataset.theme=theme;window.dispatchEvent(new Event('psv-theme-change'))},theme);await page.waitForTimeout(300);
   const data=await page.evaluate(()=>({width:innerWidth,theme:document.documentElement.dataset.theme,overflow:document.documentElement.scrollWidth>innerWidth,sections:[...document.querySelectorAll('.home-page>section')].map(e=>e.className),footerPosition:getComputedStyle(document.querySelector('.footer-legal>nav')).position,badImages:[...document.querySelectorAll('.home-page img')].filter(e=>!e.naturalWidth).map(e=>e.src),cards:[...document.querySelectorAll('.medical-directory-card')].map(e=>({width:e.getBoundingClientRect().width,textWidth:e.querySelector('h3').scrollWidth,available:e.querySelector('h3').clientWidth})),footerLegalInside:(()=>{const n=document.querySelector('.footer-legal>nav').getBoundingClientRect(),f=document.querySelector('.home-page>footer').getBoundingClientRect();return n.top>=f.top&&n.bottom<=f.bottom})()}));
   if(width<=760){const contact=await page.locator('.footer-contact').boundingBox();const grid=await page.locator('.footer-grid').boundingBox();assert.ok(contact.width>grid.width*.85);}
   assert.equal(data.overflow,false,JSON.stringify(data));assert.equal(data.footerPosition,'static');assert.equal(data.footerLegalInside,true);assert.deepEqual(data.badImages,[]);assert.equal(data.sections.length,10);
   if(width<=760)for(const card of data.cards){assert.ok(card.width>300);assert.ok(card.textWidth<=card.available+1,JSON.stringify(card));}
   assert.equal(await page.locator('.results-benefit').count(),4);assert.equal(await page.locator('.result-progress-bar').count(),0);assert.equal(await page.locator('.management-document-previews a').count(),2);
   if([1365,390].includes(width)){
    await page.evaluate(()=>document.activeElement?.blur());await page.screenshot({path:path.join(output,`polish-home-${width}-${theme}.png`),fullPage:true});
    for(const cls of ['about','medical-directory','results-delivery','management']){await page.locator('section.'+cls).first().screenshot({path:path.join(output,`polish-${cls}-${width}-${theme}.png`)});}
    await page.locator('.home-page>footer').screenshot({path:path.join(output,`polish-footer-${width}-${theme}.png`)});
   }report.push(data);
  }
 }
 await page.setViewportSize({width:1365,height:768});await page.emulateMedia({reducedMotion:'no-preference'});
 await page.locator('#inicio').evaluate(e=>e.scrollIntoView({behavior:'instant'}));await page.waitForTimeout(250);
 const services=page.locator('.home-header .nav-dropdown').first();await services.locator('button').focus();await page.waitForTimeout(250);const menuBox=await services.locator('.mega-menu').boundingBox();assert.ok(menuBox.x>=0&&menuBox.x+menuBox.width<=1365);assert.equal(await services.locator('button').getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await services.locator('button').getAttribute('aria-expanded'),'false');
 await page.locator('#nosotros').evaluate(e=>e.scrollIntoView({behavior:'instant'}));await page.waitForTimeout(250);assert.equal(await page.locator('.home-header a[href="/nosotros"]').getAttribute('aria-current'),'location');
 for(let i=0;i<4;i++){await page.locator('.faq-category-tabs button').nth(i).click();await page.locator('.faq-item button').last().click();await page.waitForTimeout(300);assert.equal(await page.locator('.faq-item').last().locator('[role=region]').getAttribute('aria-hidden'),'false');assert.ok(await page.locator('.faq-item').last().locator('p').isVisible());}
 const marquee=page.locator('.client-marquee');await marquee.focus();assert.equal(await page.locator('.client-track').evaluate(e=>getComputedStyle(e).animationPlayState),'paused');await page.mouse.move(500,30);await marquee.evaluate(e=>e.blur());await page.waitForTimeout(180);assert.equal(await page.locator('.client-track').evaluate(e=>getComputedStyle(e).animationPlayState),'running');
 await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.client-track').evaluate(e=>getComputedStyle(e).animationName),'none');assert.equal(await page.locator('.hero-image>img').evaluate(e=>getComputedStyle(e).animationName),'none');
 await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();assert.equal(await page.locator('.chatbot-options button').count(),10);await page.keyboard.press('Escape');
 await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Abrir menú',exact:true}).click();assert.ok(await page.locator('#approved-navigation.open').isVisible());
 fs.writeFileSync(path.join(output,'home-polish-review.json'),JSON.stringify(report,null,2));assert.deepEqual(errors,[]);await browser.close();console.log('OK: 5 resoluciones × 2 temas, 10 secciones conservadas, imágenes, footer, acordeones, menús, estado activo, clientes, movimiento reducido y chatbot.');
})().catch(e=>{console.error(e);process.exit(1)});
