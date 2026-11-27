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


 await page.emulateMedia({reducedMotion:'no-preference'});await page.route('https://**/*',r=>r.abort());await page.setViewportSize({width:1365,height:768});await page.goto('http://127.0.0.1:8002/nosotros/',{waitUntil:'networkidle'});await page.locator('.ab-count-grid').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
 const track=page.locator('.ab-digit-track').first();await page.waitForTimeout(150);const first=await track.evaluate(e=>getComputedStyle(e).transform);await page.waitForTimeout(450);const second=await track.evaluate(e=>getComputedStyle(e).transform);assert.notEqual(first,second);
 await page.waitForTimeout(2800);assert.equal(await page.locator('.ab-count-stat.count-complete').count(),4);
 for(const digit of await page.locator('.ab-digit-window').all()) {const result=await digit.evaluate(e=>{const track=e.firstElementChild;const matrix=new DOMMatrix(getComputedStyle(track).transform);const size=parseFloat(getComputedStyle(e).fontSize);return {offset:-matrix.m42/size,height:e.getBoundingClientRect().height,size};});assert.ok(result.size>=35);assert.ok(Math.abs(result.offset-Math.round(result.offset))<.01,JSON.stringify(result));}
 assert.deepEqual(await page.locator('.ab-odometer').evaluateAll(es=>es.map(e=>e.dataset.value)),['8','3','103','4']);await page.locator('.ab-count-grid').screenshot({path:path.join(output,'counter-odometer-desktop.png')});
 await page.locator('.ab-count-stat').first().hover();await page.waitForTimeout(200);assert.notEqual(await track.evaluate(e=>getComputedStyle(e).transform),second);await page.waitForTimeout(2800);
 await page.setViewportSize({width:390,height:844});await page.locator('.ab-count-grid').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await page.waitForTimeout(3300);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.locator('.ab-count-grid').screenshot({path:path.join(output,'counter-odometer-mobile.png')});
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(100);assert.equal(await track.evaluate(e=>parseFloat(getComputedStyle(e).transitionDuration)),0);
 await browser.close();console.log('OK: movimiento vertical real, valores finales, repetición al pasar el cursor, móvil y movimiento reducido.');
})().catch(e=>{console.error(e);process.exit(1)});
