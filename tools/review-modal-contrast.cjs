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
  await page.route('https://**/*',r=>r.abort());
  const images=new Set();
  for(const route of ['/servicios/especialidades/']){
    await page.goto('http://127.0.0.1:8002'+route,{waitUntil:'networkidle'});await page.locator('main h1').first().waitFor();
    await page.evaluate(()=>document.querySelectorAll('[class*=reveal]').forEach(e=>e.classList.add('visible','is-visible')));
    const cards=page.locator('button.sp-card');assert.ok(await cards.count()>0);
    for(const i of [0,1]){
      await cards.nth(i).click();await page.locator('.detail-dialog').waitFor();await page.waitForTimeout(300);
      assert.equal(await page.locator('.detail-dialog form').count(),0);assert.ok(await page.locator('.detail-checks li').count()>0);
      const img=await page.locator('.detail-heading img').getAttribute('src');if(route.includes('especialidades'))assert.ok(!images.has(img));images.add(img);
      assert.ok(await page.locator('.detail-whatsapp').getAttribute('href'));
      if(i===0){await page.screenshot({path:path.join(output,'detail-'+route.split('/').filter(Boolean).pop()+'-desktop.png')});}
      await page.keyboard.press('Escape');await page.locator('.detail-dialog').waitFor({state:'detached'});
    }
    console.log('OK detalles '+route);
  }
  await page.setViewportSize({width:390,height:844});await page.locator('button.sp-card').first().click();await page.locator('.detail-dialog').waitFor();
  assert.ok(await page.locator('.detail-dialog').evaluate(e=>e.scrollWidth<=e.clientWidth));await page.screenshot({path:path.join(output,'detail-mobile.png')});
  await page.evaluate(()=>{document.documentElement.dataset.theme='dark';window.dispatchEvent(new CustomEvent('psv-theme-change',{detail:'dark'}))});await page.waitForTimeout(400);const color=await page.locator('.detail-sidebar h4').evaluate(e=>getComputedStyle(e).color);assert.equal(color,'rgb(237, 243, 255)');await page.screenshot({path:path.join(output,'detail-mobile-dark.png')});
  await browser.close();console.log('OK modal móvil y modo oscuro');
})().catch(e=>{console.error(e);process.exit(1)});
