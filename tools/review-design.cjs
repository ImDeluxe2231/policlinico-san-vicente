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

  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  for(const width of (process.env.REVIEW_FLOW_ONLY ? [] : [390,768,1440])){
    await page.setViewportSize({width,height:950});
    for(const theme of ['light','dark']){
      await page.addInitScript(value=>{localStorage.setItem('psv-theme',value);sessionStorage.setItem('psv-intro','1');},theme);
      for(const route of ['/','/servicios/consultorio-dental/']){
        await page.goto('http://127.0.0.1:8002'+route,{waitUntil:'networkidle'});
        await page.locator(route==='/'?'.hero h1':'.detail-hero h1').waitFor();
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${route} ${width} ${theme}`);
        await page.screenshot({path:path.join(output,`corporativo-${route==='/'?'inicio':'servicio'}-${width}-${theme}.png`)});
      }
    }
  }
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  await page.getByRole('button',{name:'Solicitar una cita',exact:true}).first().click();
  assert.equal(await page.locator('dialog').evaluate(el=>el.scrollWidth>el.clientWidth),false);
  await page.screenshot({path:path.join(output,'corporativo-solicitud.png')});
  await page.getByRole('button',{name:'Cerrar ventana'}).click();
  const credentials=fs.readFileSync(path.resolve(__dirname,'../backend/.local-access.txt'),'utf8');
  await page.goto('http://127.0.0.1:8002/gestion/');
  await page.locator('#id_username').fill(credentials.match(/Usuario: (.+)/)[1].trim());
  await page.locator('#id_password').fill(credentials.match(/Contraseña: (.+)/)[1].trim());
  await page.locator('input[type=submit]').click();
  await page.getByRole('heading',{name:'Cada solicitud, en un solo lugar.'}).waitFor();
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:950});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'Recepción '+width);
    await page.screenshot({path:path.join(output,`corporativo-recepcion-${width}.png`)});
  }
  assert.deepEqual(errors,[]);
  console.log(process.env.REVIEW_FLOW_ONLY ? 'Solicitud y recepción verificadas sin desbordamiento ni errores JavaScript.' : 'Diseño verificado: inicio y servicio en 390/768/1440, ambos temas; solicitud y recepción sin desbordamiento; sin errores JavaScript.');
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
