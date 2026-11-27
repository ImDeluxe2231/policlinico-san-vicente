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
      const mime={'.css':'text/css','.js':'application/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.pdf':'application/pdf'};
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


  await page.addInitScript(()=>sessionStorage.setItem('psv-intro','1'));
  const requested=[];page.on('request',req=>requested.push(req.url()));
  await page.setViewportSize({width:390,height:900});
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.locator('.renew-hero-images img').first().evaluate(img=>img.decode());
  assert.ok((await page.locator('.renew-hero-images img').first().getAttribute('src')).includes('optimized/'));
  assert.equal(requested.some(url=>/ServicePages-.*\.js/.test(url)),false);
  await page.goto('http://127.0.0.1:8002/nosotros/',{waitUntil:'networkidle'});
  await page.locator('.about-photo').first().evaluate(img=>img.decode());
  assert.ok(await page.locator('.about-photo').first().evaluate(img=>img.currentSrc.includes('-640.webp')));
  assert.equal(requested.some(url=>/referencia\.png/.test(url)),false);
  await page.screenshot({path:path.join(output,'rendimiento-nosotros-390.png')});
  await page.goto('http://127.0.0.1:8002/servicios/laboratorio-clinico/',{waitUntil:'networkidle'});
  await page.locator('.lab-slide-active').waitFor();
  assert.ok(requested.some(url=>/ServicePages-.*\.js/.test(url)));
  await page.clock.install();
  const initial=await page.locator('.lab-slide-active').getAttribute('src');
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});
  await page.clock.runFor(12000);
  assert.equal(await page.locator('.lab-slide-active').getAttribute('src'),initial);
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'));});
  await page.clock.runFor(6000);
  assert.notEqual(await page.locator('.lab-slide-active').getAttribute('src'),initial);
  await browser.close();console.log('PASS: optimized hero, responsive 640w About image, no original illustration PNG requests, deferred services chunk, hidden-tab slideshow pause/resume.');
})().catch(e=>{console.error(e);process.exit(1)});
