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


  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{sessionStorage.setItem('psv-intro','1');localStorage.setItem('psv-theme','light');});
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.locator('.specialty-tile').first().waitFor();
  assert.equal(await page.locator('.renew-service').count(),8);
  assert.equal(await page.locator('.specialty-tile').count(),8);
  const services=await page.evaluate(()=>fetch('/api/catalogo/').then(r=>r.json()));
  console.log('CATALOG',services.services.map(s=>s.slug).join(','));
  for(const routePath of [...new Set(['/','/servicios/','/especialidades/','/nosotros/','/contacto/','/resultados/','/equipo-medico/','/documentos/','/galeria/','/novedades/','/recursos/','/archivo/',...services.services.filter(s=>s.detail_ready).map(s=>s.url)])]){
    await page.goto('http://127.0.0.1:8002'+routePath,{waitUntil:'networkidle'});
    await page.locator('main h1').first().waitFor();
    for(const width of [390,768,1365]){
      await page.setViewportSize({width,height:900});
      for(const theme of ['light','dark']){
        await page.evaluate(t=>{document.documentElement.dataset.theme=t;document.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-visible'));},theme);
        await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
        const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,nodes:[...document.querySelectorAll('main *')].filter(el=>el.getBoundingClientRect().right>innerWidth+1).slice(0,5).map(el=>el.className)}));
        assert.ok(overflow.scroll<=width,`${routePath} ${width} ${theme} ${JSON.stringify(overflow)}`);
        await page.locator('main img').evaluateAll(imgs=>Promise.all(imgs.map(async img=>{img.loading='eager';await img.decode();if(!img.naturalWidth)throw Error(img.src)})));
        if(width!==768&&['/','/nosotros/','/servicios/','/especialidades/cardiologia/','/contacto/'].includes(routePath))await page.screenshot({path:path.join(output,`renovacion-${routePath.replaceAll('/','')||'inicio'}-${width}-${theme}.png`),fullPage:routePath==='/'});
      }
    }
  }
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.locator('#navigation .button.small').click();
  await page.locator('dialog[open] input[name=full_name]').waitFor();
  for(const width of [390,1365]){
    await page.setViewportSize({width,height:900});
    assert.equal(await page.locator('dialog').evaluate(el=>el.scrollWidth>el.clientWidth),false);
    await page.screenshot({path:path.join(output,`renovacion-formulario-${width}.png`)});
  }
  await page.getByRole('button',{name:'Cerrar ventana',exact:true}).click();
  assert.deepEqual(errors,[]);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.mouse.move(1,1);
  const sceneBefore=await page.locator('.renew-dots button[aria-pressed=true]').getAttribute('aria-label');
  await page.waitForTimeout(6500);
  assert.notEqual(await page.locator('.renew-dots button[aria-pressed=true]').getAttribute('aria-label'),sceneBefore);
  await page.locator('.renew-hero-art').hover();
  const held=await page.locator('.renew-dots button[aria-pressed=true]').getAttribute('aria-label');
  await page.waitForTimeout(6500);
  assert.equal(await page.locator('.renew-dots button[aria-pressed=true]').getAttribute('aria-label'),held);
  const clients=page.locator('.client-track');await clients.waitFor();
  await page.mouse.move(1,1);
  const x=await clients.evaluate(el=>getComputedStyle(el).transform);
  await page.waitForTimeout(500);
  assert.notEqual(await clients.evaluate(el=>getComputedStyle(el).transform),x);
  console.log('PASS: all 21 detail pages and 12 directory/institutional pages, 3 widths and 2 themes; images, forms, automatic motion and hover pause.');
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
