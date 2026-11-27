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
  const cache=new Map();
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
    const key=req.method()+url.pathname+url.search; if(req.method()==='GET'&&cache.has(key)){await route.fulfill(cache.get(key));return;}
    const response=JSON.parse(execFileSync(path.resolve(__dirname,'../backend/.venv/Scripts/python.exe'),[path.resolve(__dirname,'browser_bridge.py')],{input:JSON.stringify({method:req.method(),path:url.pathname+url.search,headers:req.headers(),body:req.postData()}),encoding:'utf8',maxBuffer:30*1024*1024,windowsHide:true}));
    if(response.status>=300 && response.status<400 && response.headers.Location){
      const destination=response.headers.Location;
      delete response.headers.Location;delete response.headers['Content-Length'];
      response.headers['Content-Type']='text/html; charset=utf-8';response.status=200;
      response.body=Buffer.from('<script>location.replace('+JSON.stringify(destination)+')</script>').toString('base64');
    }
    const payload={status:response.status,headers:response.headers,body:Buffer.from(response.body,'base64')};if(req.method()==='GET'&&url.pathname.startsWith('/api/')&&!url.pathname.includes('csrf'))cache.set(key,payload);await route.fulfill(payload);
  });



await page.route('https://**/*',r=>r.abort());await page.addInitScript(()=>localStorage.setItem('psv-cookie-notice',JSON.stringify({version:1,acknowledgedAt:Date.now()})));await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});await page.locator('#psv-brand-splash').waitFor({state:'detached'});
await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();const chat=page.locator('.vicente-chat');
const done=async()=>page.waitForFunction(()=>document.querySelector('.vicente-chat .vc-header p')?.textContent!=='Escribiendo…');
await chat.locator('.vc-question-list button').first().click();assert.equal(await chat.locator('.vc-typing-indicator').count(),1);assert.equal(await chat.locator('.vc-question-list button').count(),0);assert.equal(await chat.getByRole('button',{name:'Enviar consulta',exact:true}).isDisabled(),true);assert.equal(await chat.locator('.vc-message-user').count(),1);assert.equal(await chat.locator('.vc-message-bot').count(),1);
await chat.locator('.vc-panel').screenshot({path:path.join(output,'vicente-escribiendo-light.png')});await chat.locator('.vc-type-cursor').waitFor();await page.waitForTimeout(150);const partial=await chat.locator('.vc-message-bot').last().locator('p').innerText();assert.ok(partial.length>0);await done();const full=await chat.locator('.vc-message-bot').last().locator('p').innerText();assert.ok(full.length>partial.length);assert.equal(await chat.locator('.vc-question-list button').count(),10);assert.equal(await chat.locator('.vc-followup').count(),1);assert.equal(await chat.locator('.vc-type-cursor,.vc-typing-indicator').count(),0);
await page.evaluate(()=>document.documentElement.dataset.theme='dark');await chat.getByRole('textbox').fill('consulta XYZ');await chat.getByRole('button',{name:'Enviar consulta',exact:true}).click();await chat.locator('.vc-panel').screenshot({path:path.join(output,'vicente-escribiendo-dark.png')});await done();assert.equal(await chat.locator('.vc-whatsapp-action').count(),1);assert.ok((await chat.locator('.vc-whatsapp-action').getAttribute('href')).startsWith('https://wa.me/51922713812?text='));
await chat.getByRole('textbox').fill('hola');await chat.getByRole('button',{name:'Enviar consulta',exact:true}).click();await chat.locator('.vc-panel').getByRole('button',{name:'Cerrar asistente virtual',exact:true}).click();await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();assert.equal(await chat.locator('.vc-typing-indicator,.vc-type-cursor').count(),0);assert.ok((await chat.locator('.vc-message-bot').last().innerText()).includes('Qué gusto saludarte'));const count=await chat.locator('.vc-message-bot').count();await page.waitForTimeout(1400);assert.equal(await chat.locator('.vc-message-bot').count(),count);
await chat.getByRole('textbox').fill('hasta luego');await chat.getByRole('button',{name:'Enviar consulta',exact:true}).click();assert.equal(await chat.locator('.vc-ended').count(),0);await done();assert.equal(await chat.locator('.vc-ended').count(),1);await chat.getByRole('button',{name:'Iniciar nueva conversación',exact:false}).click();assert.equal(await chat.locator('.vc-greeting').count(),1);assert.equal(await chat.locator('.vc-question-list button').count(),10);
await page.emulateMedia({reducedMotion:'reduce'});await chat.getByRole('textbox').fill('gracias');await chat.getByRole('button',{name:'Enviar consulta',exact:true}).click();await chat.locator('.vc-type-cursor').waitFor();await done();assert.ok((await chat.locator('.vc-message-bot').last().innerText()).includes('¡Con gusto!'));
assert.equal(await page.evaluate(()=>Object.entries(localStorage).some(([k,v])=>k.includes('conversation')||v.includes('consulta XYZ'))),false);
await browser.close();console.log('OK: espera visible, texto progresivo, FAQ al finalizar, WhatsApp, cierre sin temporizadores pendientes, despedida, reinicio y sin persistencia.');
})().catch(e=>{console.error(e);process.exit(1)});