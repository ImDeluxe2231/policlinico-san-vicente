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
  assert.equal(await page.locator('#servicios .service-card').count(),8);
  assert.equal(await page.locator('.specialty-photo').count(),8);
  await page.locator('.specialty-photo,#servicios .service-image img,.digital-support-photo,.home-care-photo').evaluateAll(imgs=>Promise.all(imgs.map(async img=>{img.loading='eager';await img.decode();if(!img.naturalWidth)throw Error(img.src);}))); 
  const whatsapp=page.getByRole('link',{name:'Contactar al policlínico por WhatsApp',exact:true});
  assert.equal(await whatsapp.locator('svg path').count(),1);assert.equal(await whatsapp.getAttribute('href'),'https://wa.me/51922713812');
  assert.equal(await whatsapp.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(32, 197, 101)');
  for(const width of [390,768,1440]){
    await page.setViewportSize({width,height:1000});
    for(const theme of ['light','dark']){
      await page.evaluate(value=>{document.documentElement.dataset.theme=value;document.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-visible'));},theme);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width} ${theme}`);
      for(const id of ['inicio','especialidades','tu-atencion']){
        await page.evaluate(id=>window.scrollTo({top:Math.max(0,document.getElementById(id).getBoundingClientRect().top+scrollY-100),behavior:'instant'}),id);
        await page.screenshot({path:path.join(output,`inicio-vivo-${id}-${width}-${theme}.png`)});
      }
    }
  }
  await page.getByRole('textbox',{name:'Buscar especialidad médica'}).fill('cardio');assert.equal(await page.locator('.specialty-tile').count(),1);
  await page.getByRole('button',{name:'Limpiar búsqueda'}).click();assert.equal(await page.locator('.specialty-tile').count(),8);
  await page.emulateMedia({reducedMotion:'no-preference'});
  assert.equal(await page.locator('.hero-floating-note').evaluate(el=>getComputedStyle(el).animationName),'vivid-float');
  await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.hero-floating-note').evaluate(el=>getComputedStyle(el).animationName),'none');
  assert.deepEqual(errors,[]);await browser.close();console.log('Inicio renovado verificado: imágenes, ocho servicios y especialidades, WhatsApp, buscador, 390/768/1440, temas y movimiento.');
})().catch(e=>{console.error(e);process.exit(1)});
