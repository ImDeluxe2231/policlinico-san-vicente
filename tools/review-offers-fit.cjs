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
 const report=[];
 for(const viewport of [{width:1365,height:600},{width:1365,height:768},{width:1280,height:650},{width:1024,height:768},{width:390,height:844}]){
  await page.setViewportSize(viewport);await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});await page.locator('.offers').evaluate(e=>{e.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));e.scrollIntoView({block:'start',behavior:'instant'})});
  const measured=await page.locator('.offers').evaluate(e=>({height:e.getBoundingClientRect().height,header:document.querySelector('.home-page>header').getBoundingClientRect().height,overflow:document.documentElement.scrollWidth>innerWidth,links:[...e.querySelectorAll('.offer-links')].map(el=>el.getBoundingClientRect().bottom)}));
  report.push({viewport,...measured});assert.equal(measured.overflow,false);assert.equal(await page.locator('.offer-card').count(),3);
  await page.screenshot({path:path.join(output,`offers-fit-${viewport.width}-${viewport.height}.png`)});
  if(viewport.width>=1001)assert.ok(measured.height<=viewport.height-measured.header,JSON.stringify(report));
  await page.screenshot({path:path.join(output,`offers-fit-${viewport.width}-${viewport.height}.png`)});
 }
 await page.setViewportSize({width:1365,height:768});await page.evaluate(()=>{document.documentElement.dataset.theme='dark';window.dispatchEvent(new Event('psv-theme-change'))});await page.waitForTimeout(450);await page.locator('.offers').evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await page.screenshot({path:path.join(output,'offers-premium-dark.png')});
 fs.writeFileSync(path.join(output,'offers-fit-check.json'),JSON.stringify(report,null,2));await browser.close();console.log(JSON.stringify(report));
})().catch(e=>{console.error(e);process.exit(1)});
