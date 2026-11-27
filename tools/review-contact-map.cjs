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


  await page.addInitScript(()=>{try{sessionStorage.setItem('psv-intro','1')}catch{}});
  await page.route('https://**/*',route=>route.abort());
  const reports=[];
  for(const width of [1365,390]){
    await page.setViewportSize({width,height:900});
    for(const url of ['/contacto/']){
      await page.goto('http://127.0.0.1:8002'+url,{waitUntil:'networkidle'});
      await page.locator('main h1').first().waitFor();
      await page.evaluate(()=>document.querySelectorAll('[class*=reveal]').forEach(el=>el.classList.add('visible','is-visible')));
      const result=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,sections:[...document.querySelectorAll('.ab-hero-text,.ab-mvv,.ab-capabilities,footer')].map(e=>({class:e.className,paddingTop:getComputedStyle(e).paddingTop,paddingBottom:getComputedStyle(e).paddingBottom})),links:document.querySelectorAll('footer a').length}));
      assert.equal(result.overflow,false,url+' '+width);
      assert.equal(await page.locator('main form').count(),0,'No deben existir formularios de consulta'); assert.ok(await page.locator('a[href^=\"https://wa.me/\"]').count()>0); const contact=await page.locator('.contact-hub').boundingBox(),map=await page.locator('.contact-location-column').boundingBox(); if(width>980)assert.ok(map.x>=contact.x+contact.width,'Mapa en columna derecha');else assert.ok(map.y>=contact.y+contact.height,'Mapa debajo en móvil'); assert.equal(await page.locator('.contact-location-map iframe').count(),1);reports.push({url,width,...result});
      if(url==='/contacto/'){
        await page.locator('#cita').evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'})); await page.screenshot({path:path.join(output,'contact-corrected-'+width+'.png')});
        await page.locator('footer').scrollIntoViewIfNeeded();
        await page.screenshot({path:path.join(output,'compact-footer-'+width+'.png')});
      }
    }
  }
  fs.writeFileSync(path.join(output,'compact-spacing.json'),JSON.stringify(reports,null,2));
  console.log(JSON.stringify(reports));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
