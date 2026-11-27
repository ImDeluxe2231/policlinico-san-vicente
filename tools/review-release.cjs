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
    if(url.pathname.startsWith('/static/')){
      const staticRoot=path.resolve(__dirname,'../backend/.venv/Lib/site-packages/django/contrib/admin/static');
      const file=path.resolve(staticRoot,url.pathname.slice('/static/'.length));
      assert.ok(file.startsWith(staticRoot+path.sep));
      const mime={'.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png'};
      await route.fulfill({status:200,contentType:mime[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});return;
    }
    const response=JSON.parse(execFileSync(path.resolve(__dirname,'../backend/.venv/Scripts/python.exe'),[path.resolve(__dirname,'browser_bridge.py')],{input:JSON.stringify({method:req.method(),path:url.pathname+url.search,headers:req.headers(),body:req.postData()}),encoding:'utf8',maxBuffer:30*1024*1024,windowsHide:true}));
    if(response.status>=300 && response.status<400 && response.headers.Location){
      const destination=response.headers.Location;
      delete response.headers.Location;delete response.headers['Content-Length'];
      response.headers['Content-Type']='text/html; charset=utf-8';response.status=200;
      response.body=Buffer.from('<script>location.replace('+JSON.stringify(destination)+')</script>').toString('base64');
    }
    await route.fulfill({status:response.status,headers:response.headers,body:Buffer.from(response.body,'base64')});
  });


  await page.addInitScript(()=>{localStorage.setItem('psv-theme','dark');sessionStorage.setItem('psv-intro','1');});
  await page.goto('http://127.0.0.1:8002/servicios/salud-ocupacional/',{waitUntil:'networkidle'});
  await page.locator('.enterprise-banner').waitFor();
  assert.equal(await page.locator('.nav .brand strong').evaluate(el=>getComputedStyle(el).color),'rgb(231, 240, 255)');
  assert.equal(await page.locator('.enterprise-banner h2').evaluate(el=>getComputedStyle(el).color),'rgb(255, 255, 255)');
  const credentials=fs.readFileSync(path.resolve(__dirname,'../backend/.local-access.txt'),'utf8');
  await page.goto('http://127.0.0.1:8002/admin/');
  await page.locator('#id_username').fill(credentials.match(/Usuario: (.+)/)[1].trim());
  await page.locator('#id_password').fill(credentials.match(/Contraseña: (.+)/)[1].trim());
  await page.locator('input[type=submit]').click();await page.locator('.psv-admin-brand').waitFor();
  await page.screenshot({path:path.join(output,'administracion-tecnica-renovada.png')});
  await page.goto('http://127.0.0.1:8002/gestion/');
  await page.getByRole('columnheader',{name:'AVISO POR CORREO'}).waitFor();
  await page.screenshot({path:path.join(output,'recepcion-avisos.png')});
  await browser.close();console.log('Contraste oscuro, identidad del administrador y estados de notificación en recepción verificados.');
})().catch(e=>{console.error(e);process.exit(1)});
