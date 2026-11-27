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
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:1000});
    const offsets=await page.locator('.specialty-icon').evaluateAll(items=>items.map(el=>{const a=el.getBoundingClientRect(),b=el.querySelector('svg').getBoundingClientRect();return {x:Math.abs(a.x+a.width/2-b.x-b.width/2),y:Math.abs(a.y+a.height/2-b.y-b.height/2)};}));
    assert.ok(offsets.every(value=>value.x<1&&value.y<1),JSON.stringify(offsets));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  }
  await page.getByRole('button',{name:'Hormonas',exact:true}).press('Enter');
  await page.locator('.lab-area-detail li').first().waitFor();assert.ok((await page.locator('.lab-area-detail').innerText()).includes('Análisis hormonales'));
  await page.getByRole('button',{name:'Microbiología',exact:true}).press('Enter');
  assert.equal(await page.locator('.lab-slide').count(),4);
  assert.ok((await page.locator('.lab-area-detail').innerText()).includes('Cultivos'));
  await page.locator('.lab-showcase img').evaluateAll(imgs=>Promise.all(imgs.map(img=>{img.loading='eager';return img.decode();})));
  await page.locator('#laboratorio').scrollIntoViewIfNeeded();
  await page.screenshot({path:path.join(output,'laboratorio-areas-renovado.png')});
  await page.getByRole('button',{name:'Solicitar una cita',exact:true}).first().click();
  for(const width of [390,768,1440]){
    await page.setViewportSize({width,height:1000});
    for(const theme of ['light','dark']){
      await page.evaluate(value=>document.documentElement.dataset.theme=value,theme);
      assert.equal(await page.locator('dialog').evaluate(el=>el.scrollWidth>el.clientWidth),false,`Formulario ${width} ${theme}`);
      await page.screenshot({path:path.join(output,`formulario-renovado-${width}-${theme}.png`)});
    }
  }
  await page.getByRole('button',{name:'Cerrar ventana'}).click();
  await page.goto('http://127.0.0.1:8002/contacto/',{waitUntil:'networkidle'});
  await page.locator('.social-brand').first().waitFor();assert.equal(await page.locator('.social-brand-symbol svg').count(),3);
  await page.setViewportSize({width:390,height:1000});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.locator('.social-section').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(output,'redes-sociales-renovadas-movil.png')});
  await page.getByRole('button',{name:'Enviar una consulta',exact:true}).click();await page.getByRole('heading',{name:'Escríbenos tu consulta.',exact:true}).waitFor();
  assert.equal(await page.locator('input[name=email]').getAttribute('required'),'');
  assert.deepEqual(errors,[]);await browser.close();console.log('Redes, centrado de iconos, contenido e imágenes de laboratorio y formularios 390/768/1440 en ambos temas verificados.');
})().catch(e=>{console.error(e);process.exit(1)});
