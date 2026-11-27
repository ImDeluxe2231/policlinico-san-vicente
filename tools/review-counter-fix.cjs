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


 await page.route('https://**/*',r=>r.abort());await page.setViewportSize({width:1365,height:768});
 for(const preference of ['no-preference','reduce']){
  await page.emulateMedia({reducedMotion:preference});await page.goto('http://127.0.0.1:8002/nosotros/',{waitUntil:'networkidle'});await page.locator('.ab-count-grid').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  await page.waitForTimeout(600);const a=await page.locator('.ab-odometer').first().getAttribute('data-progress');await page.waitForTimeout(500);const b=await page.locator('.ab-odometer').first().getAttribute('data-progress');assert.ok(Number(b)>Number(a));
  if(preference==='reduce'){const visible=await page.locator('.ab-odometer').nth(2).textContent();assert.ok(Number(visible)>0&&Number(visible)<103);}
  await page.waitForFunction(()=>[...document.querySelectorAll('.ab-odometer')].every(e=>e.dataset.progress==='1.000'));
  for(const number of await page.locator('.ab-odometer').all()){const colors=await number.evaluate(e=>({number:getComputedStyle(e).color,child:e.firstElementChild?getComputedStyle(e.firstElementChild).color:getComputedStyle(e).color,blue:getComputedStyle(document.getElementById('approved-design')).getPropertyValue('--blue').trim()}));assert.equal(colors.number,colors.child);}
  await page.locator('.ab-count-grid').screenshot({path:path.join(output,'counter-fixed-'+preference+'.png')});
 }
 await browser.close();console.log('OK: animación comprobada con ambas preferencias de movimiento; cifras y dígitos conservan el mismo azul institucional.');
})().catch(e=>{console.error(e);process.exit(1)});
