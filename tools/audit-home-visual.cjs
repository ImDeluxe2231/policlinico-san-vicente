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
 for(const width of [1365,390]){
  await page.setViewportSize({width,height:900});await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.evaluate(async()=>{document.querySelectorAll('.reveal').forEach(e=>e.classList.add('visible'));await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode().catch(()=>{})}))});
  for(const theme of ['light','dark']){
   await page.evaluate(theme=>{document.documentElement.dataset.theme=theme;window.dispatchEvent(new Event('psv-theme-change'))},theme);await page.waitForTimeout(400);
   report.push(await page.evaluate(()=>({width:innerWidth,theme:document.documentElement.dataset.theme,overflow:document.documentElement.scrollWidth>innerWidth,sections:[...document.querySelectorAll('.home-page>section')].map(e=>({class:e.className,height:Math.round(e.getBoundingClientRect().height),heading:e.querySelector('h1,h2')?.textContent})),progress:[...document.querySelectorAll('.result-progress-bar span')].map(e=>({class:e.className,width:getComputedStyle(e).width})),animations:[...document.querySelectorAll('.home-page *')].filter(e=>getComputedStyle(e).animationName!=='none').map(e=>({class:e.className,name:getComputedStyle(e).animationName}))})));
   await page.screenshot({path:path.join(output,`audit-home-${width}-${theme}.png`),fullPage:true});
   if(width===1365)for(const section of ['hero','about','medical-directory','results-delivery','digital','management','faq']){
    const el=page.locator('section.'+section).first();await el.evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await page.screenshot({path:path.join(output,`audit-${section}-${theme}.png`)});
   }
  }
 }
 fs.writeFileSync(path.join(output,'audit-home-visual.json'),JSON.stringify(report,null,2));await browser.close();console.log(JSON.stringify(report.map(r=>({width:r.width,theme:r.theme,overflow:r.overflow,sections:r.sections}))));
})().catch(e=>{console.error(e);process.exit(1)});
