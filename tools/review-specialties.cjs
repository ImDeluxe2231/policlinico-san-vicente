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
      const mime={'.css':'text/css','.js':'application/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.pdf':'application/pdf'};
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
  for(const width of [390,768,1440]){
    await page.setViewportSize({width,height:1000});
    await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
    await page.locator('.specialty-tile').first().waitFor();
    assert.equal(await page.locator('.specialty-tile').count(),8);
    await page.locator('#especialidades').scrollIntoViewIfNeeded();
    for(const theme of ['light','dark']){
      await page.evaluate(value=>document.documentElement.dataset.theme=value,theme);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width} ${theme}`);
      await page.locator('#especialidades').screenshot({path:path.join(output,`especialidades-${width}-${theme}.png`)});
    }
    const search=page.getByRole('textbox',{name:'Buscar especialidad médica'});
    await search.fill('cardio');assert.equal(await page.locator('.specialty-tile').count(),1);
    assert.ok((await page.locator('.specialty-tile').innerText()).includes('Cardiología'));
    await search.fill('sincoincidencias');assert.equal(await page.locator('.specialty-tile').count(),0);
    await page.getByRole('button',{name:'Limpiar búsqueda'}).click();assert.equal(await page.locator('.specialty-tile').count(),8);
  }
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.reload({waitUntil:'networkidle'});await page.locator('#especialidades').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector('#especialidades')?.classList.contains('specialties-entered'));
  assert.equal(await page.locator('.specialty-tile').first().evaluate(el=>getComputedStyle(el).animationName),'specialty-enter');
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await page.locator('.specialty-tile').first().evaluate(el=>getComputedStyle(el).animationName),'none');
  assert.deepEqual(errors,[]);await browser.close();console.log('Especialidades: ocho tarjetas, búsqueda, limpieza, 390/768/1440, ambos temas y movimiento reducido verificados.');
})().catch(e=>{console.error(e);process.exit(1)});
