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
  const form=page.locator('.appointment-form');
  await form.locator('[name=name]').fill('Prueba local de cierre');await form.locator('[name=phone]').fill('922713812');await form.locator('[name=service]').selectOption({label:'Laboratorio'});await form.locator('[name=consent]').check();await form.locator('button[type=submit]').click();
  await form.locator('.connected-receipt').waitFor();assert.match(await form.locator('.connected-receipt').innerText(),/PSV-/);assert.equal(await page.locator('dialog[open]').count(),0);
  await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();
  const chat=page.locator('.chatbot-composer form');await chat.locator('[name=question]').fill('horario');await chat.locator('button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelectorAll('.chatbot-message.bot').length>=3);
  await page.locator('.chatbot-launcher').click();
  await page.getByRole('button',{name:'Libro de Reclamaciones',exact:true}).click();const claim=page.locator('.claims-modal form');
  for(const [name,value] of Object.entries({name:'Prueba local',document:'12345678',email:'prueba@example.com',phone:'922713812',service:'Atención de prueba',detail:'Detalle de revisión',request:'Respuesta solicitada'}))await claim.locator(`[name=${name}]`).fill(value);
  await claim.locator('[name=consent]').check();await claim.locator('button[type=submit]').click();await page.locator('.claims-success strong').waitFor();assert.match(await page.locator('.claims-success strong').innerText(),/^LR-/);
  const counts=JSON.parse(execFileSync(path.resolve(__dirname,'../backend/.venv/Scripts/python.exe'),['-c','import sqlite3,json,sys; c=sqlite3.connect(sys.argv[1]); print(json.dumps([c.execute("select count(*) from website_submission").fetchone()[0],c.execute("select count(*) from website_claim").fetchone()[0]]))',reviewDatabase],{encoding:'utf8',windowsHide:true}));assert.ok(counts[0]>0&&counts[1]>0);
  await browser.close();if(fs.existsSync(reviewDatabase))fs.unlinkSync(reviewDatabase);console.log('PASS: inline form saved PSV without popup; chatbot answers typed question; claim saved LR. Isolated database only.');
})().catch(e=>{console.error(e);process.exit(1)});
