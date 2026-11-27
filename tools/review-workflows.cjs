// Revisión local de presentación y del recorrido de solicitud.
const { chromium } = require('C:/Users/brayh_w3ufdao/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
(async () => {

  const reviewDatabase=path.resolve(__dirname,'../revision/qa-workflows.sqlite3');
  fs.mkdirSync(path.dirname(reviewDatabase),{recursive:true});
  execFileSync(path.resolve(__dirname,'../backend/.venv/Scripts/python.exe'),['-c','import sqlite3,sys; source=sqlite3.connect(sys.argv[1]); target=sqlite3.connect(sys.argv[2]); source.backup(target); target.execute("DELETE FROM website_ratebucket"); target.commit(); source.close(); target.close()',path.resolve(__dirname,'../backend/db.sqlite3'),reviewDatabase],{windowsHide:true});
  process.env.PSV_REVIEW_DATABASE=reviewDatabase;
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
  const codes=[];
  for(const slug of ['salud-ocupacional','atencion-a-domicilio']){
    await page.goto('http://127.0.0.1:8002/servicios/'+slug+'/',{waitUntil:'networkidle'});
    await page.locator('.detail-hero .button').click();
    await page.locator('input[name=full_name]').fill('Revisión funcional aislada');
    await page.locator('input[name=phone]').fill('922713812');
    if(slug==='salud-ocupacional')await page.locator('input[name=organization]').fill('Empresa de prueba local');
    else{
      await page.locator('input[name=address]').fill('Dirección de prueba');
      await page.locator('input[name=district]').fill('Distrito de prueba');
    }
    await page.locator('input[name=consent]').check();
    await page.getByRole('button',{name:'Enviar solicitud',exact:true}).click();
    await page.getByRole('heading',{name:'Gracias por escribirnos.',exact:true}).waitFor();
    codes.push(await page.locator('.reference').innerText());
    await page.getByRole('button',{name:'Entendido'}).click();
  }
  await page.goto('http://127.0.0.1:8002/hospital-management-patient-registration-page/',{waitUntil:'networkidle'});
  await page.getByRole('heading',{name:'Solicita tu próxima cita.',exact:true}).waitFor();
  await page.getByRole('button',{name:'Cerrar ventana'}).click();
  assert.ok(!page.url().includes('solicitar='));
  const credentials=fs.readFileSync(path.resolve(__dirname,'../backend/.local-access.txt'),'utf8');
  await page.goto('http://127.0.0.1:8002/gestion/');
  await page.locator('#id_username').fill(credentials.match(/Usuario: (.+)/)[1].trim());
  await page.locator('#id_password').fill(credentials.match(/Contraseña: (.+)/)[1].trim());
  await page.locator('input[type=submit]').click();
  for(const code of codes)await page.getByRole('cell',{name:code,exact:true}).waitFor();
  await page.getByRole('row').filter({has:page.getByRole('cell',{name:codes[0],exact:true})}).getByRole('link',{name:'Revisar solicitud →'}).click();
  await page.locator('#id_status').selectOption('contacted');
  await page.locator('#id_notes').fill('Seguimiento de revisión aislada.');
  await page.locator('input[name=_save]').first().click();
  await page.goto('http://127.0.0.1:8002/gestion/?q='+encodeURIComponent(codes[0]));
  // El buscador actual admite datos del contacto; filtrar por código también debe funcionar.
  await page.getByRole('cell',{name:codes[0],exact:true}).waitFor();
  await page.getByRole('cell',{name:'Contactada',exact:true}).waitFor();
  await browser.close();
  if(fs.existsSync(reviewDatabase))fs.unlinkSync(reviewDatabase);
  console.log('Flujos completos de empresa y domicilio, enlace antiguo de cita y actualización por recepción comprobados en una copia aislada.');
})().catch(e=>{console.error(e);process.exit(1)});
