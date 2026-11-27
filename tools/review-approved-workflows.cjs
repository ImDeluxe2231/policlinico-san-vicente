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
  await page.route('https://**/*',route=>route.abort());
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  const form=page.locator('#approved-design .appointment-form');
  await form.locator('[name=name]').fill('Revisión aislada de integración');
  await form.locator('[name=phone]').fill('922713812');
  await form.locator('[name=service]').selectOption({label:'Laboratorio'});
  await form.locator('button[type=submit]').click();
  await page.locator('dialog[open]').waitFor();
  await page.waitForFunction(()=>document.querySelector('dialog input[name=full_name]')?.value==='Revisión aislada de integración');
  assert.ok(await page.locator('dialog select[name=service]').inputValue());
  await page.locator('dialog [name=consent]').check();
  await page.locator('dialog button[type=submit]').click();
  await page.locator('dialog .reference').waitFor();
  const first=await page.locator('dialog .reference').innerText();assert.match(first,/^PSV-/);
  assert.equal(await page.locator('#approved-design .form-success').count(),0);
  await page.getByRole('button',{name:'Entendido',exact:true}).click();
  await page.goto('http://127.0.0.1:8002/salud-ocupacional/',{waitUntil:'networkidle'});
  const corporate=page.locator('.corporate-form');
  await corporate.locator('[name=company]').fill('Empresa de revisión');
  await corporate.locator('[name=contact]').fill('Contacto de revisión');
  await corporate.locator('[name=phone]').fill('922713812');
  await corporate.locator('[name=email]').fill('prueba@example.com');
  await corporate.locator('[name=service]').selectOption({value:'integral'});
  await corporate.locator('[name=employees]').selectOption('1-20');
  await corporate.locator('button[type=submit]').click();
  await page.locator('dialog[open]').waitFor();
  await page.waitForFunction(()=>document.querySelector('dialog input[name=organization]')?.value==='Empresa de revisión');
  assert.equal(await page.locator('dialog [name=full_name]').inputValue(),'Contacto de revisión');
  await page.locator('dialog [name=consent]').check();await page.locator('dialog button[type=submit]').click();
  await page.locator('dialog .reference').waitFor();
  const second=await page.locator('dialog .reference').innerText();assert.notEqual(first,second);
  await page.getByRole('button',{name:'Entendido',exact:true}).click();
  const credentials=fs.readFileSync(path.resolve(__dirname,'../backend/.local-access.txt'),'utf8');
  await page.goto('http://127.0.0.1:8002/gestion/');
  await page.locator('#id_username').fill(credentials.match(/Usuario: (.+)/)[1].trim());
  await page.locator('#id_password').fill(credentials.match(/Contraseña: (.+)/)[1].trim());
  await page.locator('input[type=submit]').click();
  for(const code of [first,second])await page.getByRole('cell',{name:code,exact:true}).waitFor();
  await browser.close();if(fs.existsSync(reviewDatabase))fs.unlinkSync(reviewDatabase);
  console.log('PASS: exported home and corporate forms transfer fields to real Django submission flow; consent, distinct saved PSV references, reception visibility; isolated database only.');
})().catch(e=>{console.error(e);process.exit(1)});
