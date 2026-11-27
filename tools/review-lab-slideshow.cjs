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



  await page.clock.install({time:new Date('2026-10-15T12:00:00Z')});
  await page.clock.pauseAt(new Date('2026-10-15T12:00:01Z'));
  await page.addInitScript(()=>{sessionStorage.setItem('psv-intro','1');localStorage.setItem('psv-theme','light');});
  await page.goto('http://127.0.0.1:8002/servicios/laboratorio-clinico/',{waitUntil:'networkidle'});
  await page.locator('.lab-area-detail li').first().waitFor();
  assert.equal(await page.locator('.lab-thumbnails').count(),0);
  assert.equal(await page.locator('.lab-slide').count(),4);
  const first=await page.locator('.lab-slide-active').getAttribute('src');
  await page.clock.runFor(5999);assert.equal(await page.locator('.lab-slide-active').getAttribute('src'),first);
  await page.clock.runFor(1);const second=await page.locator('.lab-slide-active').getAttribute('src');assert.notEqual(second,first);
  await page.clock.runFor(18000);assert.equal(await page.locator('.lab-slide-active').getAttribute('src'),first);
  await page.locator('.lab-slide').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  for(const size of [{width:1365,height:600},{width:390,height:844}]){
    await page.setViewportSize(size);
    await page.locator('#laboratorio').evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY-90,behavior:'instant'}));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    if(size.width>1000)assert.ok(await page.locator('#laboratorio').evaluate(el=>el.getBoundingClientRect().height)<=510);
    await page.screenshot({path:path.join(output,`laboratorio-imagen-automatica-${size.width}.png`)});
  }
  await browser.close();console.log('Fotos grandes verificadas: sin miniaturas, cambio a los 6000ms, ciclo de cuatro imágenes y ajuste móvil/escritorio.');
})().catch(e=>{console.error(e);process.exit(1)});
