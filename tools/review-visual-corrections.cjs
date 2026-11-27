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
  const samples=[['/','.specialty-tile',390],['/','.brand-person',390],['/nosotros/','.about-information-card',1365],['/servicios/laboratorio-clinico/','.lab-stage',1365],['/contacto/','.contact-full',390]];
  for(const [url,selector,width] of samples){
    await page.setViewportSize({width,height:900});
    await page.goto('http://127.0.0.1:8002'+url,{waitUntil:'networkidle'});
    await page.locator(selector).first().waitFor();
    if(selector==='.specialty-tile'){
      assert.equal(await page.locator('.specialty-cards').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),1);
      assert.equal(await page.locator('.specialty-photo').first().evaluate(el=>getComputedStyle(el).zIndex),'0');
    }
    if(url==='/contacto/')assert.equal(await page.locator('.institution-nav').evaluate(el=>getComputedStyle(el).position),'static');
    await page.evaluate(async()=>{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-visible'));await Promise.all([...document.querySelectorAll('main img')].map(img=>{img.loading='eager';return img.decode()}));});
    for(const theme of ['light','dark']){
      await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
      await page.locator(selector).first().scrollIntoViewIfNeeded();
      await page.screenshot({path:path.join(output,`visual-${selector.replaceAll('.','')}-${width}-${theme}.png`)});
    }
  }
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.locator('.mobile-toggle').click();
  await page.locator('#navigation .button.small').click();
  await page.locator('dialog[open] input[name=full_name]').waitFor();
  for(const theme of ['light','dark']){
    await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
    assert.equal(await page.locator('input[name=full_name]').evaluate(el=>getComputedStyle(el).fontSize),'16px');
    await page.screenshot({path:path.join(output,`visual-form-${theme}.png`)});
  }
  await browser.close();console.log('PASS: focused visual captures and readable form fields.');
})().catch(e=>{console.error(e);process.exit(1)});

