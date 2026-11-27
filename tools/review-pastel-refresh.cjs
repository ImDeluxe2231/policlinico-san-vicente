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
  await page.route('https://**/*',route=>route.abort());
  const reports=[],errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  for(const url of ['/','/nosotros/','/servicios/','/servicios/especialidades/','/servicios/laboratorio-clinico/','/salud-ocupacional/','/galeria/','/contacto/']){
    for(const width of [1365,768,390]){
      await page.setViewportSize({width,height:950});
      await page.goto('http://127.0.0.1:8002'+url,{waitUntil:'networkidle'});await page.locator('main h1').first().waitFor();
      for(const theme of ['light','dark']){
        await page.evaluate(t=>{document.documentElement.dataset.theme=t;document.querySelectorAll('[class*=reveal]').forEach(el=>el.classList.add('visible','is-visible'))},theme);
        await page.waitForTimeout(140);
        const r=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,header:document.querySelector('header')?.getBoundingClientRect().height,forms:document.querySelectorAll('main form').length,h1:document.querySelector('main h1')?.textContent,panels:document.querySelectorAll('.appointment-shell,.sp-appointment-shell,.facility-appointment-shell').length,specialties:document.querySelectorAll('.sv-specialty-card').length}));
        assert.equal(r.overflow,false,url+' '+width+' '+theme);assert.equal(r.forms,0,'Sin formularios '+url);assert.equal(r.panels,0,'Sin paneles grandes '+url);
        if(url==='/'&&width===1365){assert.equal(r.header,83);assert.equal(r.specialties,8)}
        reports.push({url,width,theme,...r});
        if(width!==768&&['/','/servicios/laboratorio-clinico/','/nosotros/'].includes(url)){
          await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:path.join(output,`pastel-${url.replaceAll('/','')||'inicio'}-${width}-${theme}.png`)});
          if(url==='/'){await page.locator('#especialidades').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(output,`pastel-especialidades-${width}-${theme}.png`)});}
        }
      }
    }
    console.log('OK '+url);
  }
  fs.writeFileSync(path.join(output,'pastel-review.json'),JSON.stringify({reports,errors},null,2));assert.equal(errors.length,0,errors.join(' | '));
  console.log('Validaciones: '+reports.length);await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
