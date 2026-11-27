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
  await page.route('http://127.0.0.1:8002/**',async route=>{
    const req=route.request(),url=new URL(req.url());
    if(['/assets/','/images/','/documents/'].some(prefix=>url.pathname.startsWith(prefix))){
      const root=path.resolve(__dirname,'../frontend/dist');
      const file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
      assert.ok(file.startsWith(root+path.sep));
      const mime={'.css':'text/css','.js':'application/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.pdf':'application/pdf'};
      await route.fulfill({status:200,contentType:mime[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});return;
    }
    if(url.pathname.startsWith('/static/')){await route.fulfill({status:200,body:''});return;}
    const response=JSON.parse(execFileSync(path.resolve(__dirname,'../backend/.venv/Scripts/python.exe'),[path.resolve(__dirname,'browser_bridge.py')],{input:JSON.stringify({method:req.method(),path:url.pathname+url.search,headers:req.headers(),body:req.postData()}),encoding:'utf8',maxBuffer:30*1024*1024,windowsHide:true}));
    if(response.status>=300 && response.status<400 && response.headers.Location){
      const destination=response.headers.Location;
      delete response.headers.Location;delete response.headers['Content-Length'];
      response.headers['Content-Type']='text/html; charset=utf-8';response.status=200;
      response.body=Buffer.from('<script>location.replace('+JSON.stringify(destination)+')</script>').toString('base64');
    }
    await route.fulfill({status:response.status,headers:response.headers,body:Buffer.from(response.body,'base64')});
  });


  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.addInitScript(()=>sessionStorage.setItem('psv-intro','1'));
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  const carousel=page.locator('.client-carousel').first(),track=carousel.locator('.client-track'),viewport=carousel.locator('.client-scroll');
  await track.waitFor();await carousel.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
  const before=await track.evaluate(el=>getComputedStyle(el).transform);
  await page.waitForFunction(prev=>getComputedStyle(document.querySelector('.client-track')).transform!==prev,before);
  await viewport.hover();assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  const paused=await track.evaluate(el=>getComputedStyle(el).transform);
  await page.waitForTimeout(200);assert.equal(await track.evaluate(el=>getComputedStyle(el).transform),paused);
  await page.mouse.move(0,0);assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'running');
  await viewport.focus();assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  await viewport.evaluate(el=>el.blur());
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:950});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await carousel.screenshot({path:path.join(output,`clientes-carrusel-${width}.png`)});
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.mouse.move(0,0);
  await page.evaluate(()=>document.activeElement?.blur());
  assert.equal(await track.evaluate(el=>getComputedStyle(el).animationName),'clients-travel');
  assert.equal(await track.evaluate(el=>getComputedStyle(el).animationDuration),'60s');
  assert.equal(await carousel.getByRole('button').count(),0);
  const reducedBefore=await track.evaluate(el=>getComputedStyle(el).transform);
  await page.waitForFunction(prev=>getComputedStyle(document.querySelector('.client-track')).transform!==prev,reducedBefore);
  await viewport.click();await page.mouse.move(0,0);
  assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'running','Un clic no debe dejar el carrusel detenido');
  await viewport.hover();assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  await page.mouse.move(0,0);assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'running');
  await browser.close();console.log('Carrusel verificado: movimiento, pausa hover/foco sin botones, reanudación, móvil y movimiento reducido.');
})().catch(e=>{console.error(e);process.exit(1)});
