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



await page.route('https://**/*',r=>r.abort());
await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
const section=page.locator('.clients'),track=section.locator('.client-track'),viewport=section.locator('.client-marquee');
await section.scrollIntoViewIfNeeded();await section.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>{i.loading="eager";return i.decode()})));await page.mouse.move(0,0);
for(const motion of ['no-preference','reduce']){await page.emulateMedia({reducedMotion:motion});await viewport.evaluate(e=>e.blur());await page.mouse.move(0,0);const before=await track.evaluate(e=>getComputedStyle(e).transform);await page.waitForTimeout(700);const after=await track.evaluate(e=>getComputedStyle(e).transform);assert.notEqual(before,after,motion);await viewport.hover();assert.equal(await track.evaluate(e=>getComputedStyle(e).animationPlayState),'paused');await page.mouse.move(0,0);assert.equal(await track.evaluate(e=>getComputedStyle(e).animationPlayState),'running');}
for(const width of [1365,390]){await page.setViewportSize({width,height:900});for(const theme of ['light','dark']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await section.scrollIntoViewIfNeeded();await page.mouse.move(0,0);await viewport.screenshot({path:path.join(output,'clientes-limpios-'+width+'-'+theme+'.png')});assert.equal(await section.locator('.client-logo').first().evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)');assert.equal(await section.locator('.client-logo').first().evaluate(e=>getComputedStyle(e).borderTopWidth),'0px');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}}
await browser.close();console.log('OK: carrusel automático, pausa al pasar cursor, logos ampliados sin tarjeta, ambos temas y móvil.');
})().catch(e=>{console.error(e);process.exit(1)});
