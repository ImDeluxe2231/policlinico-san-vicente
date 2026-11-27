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


 await page.addInitScript(()=>{try{sessionStorage.setItem('psv-intro','1');localStorage.setItem('psv-theme','light')}catch{}});await page.route('https://**/*',r=>r.abort());
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.setViewportSize({width:1440,height:1000});await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
 const storage=await page.evaluate(()=>({local:{...localStorage},session:{...sessionStorage}}));const requests=[];page.on('request',r=>{if(r.url().includes('/api/'))requests.push(r.url())});
 await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();const chat=page.locator('.reference-chat');
 assert.equal(await chat.locator('.chatbot-options>div:nth-child(2)>button').count(),4);assert.equal(await chat.locator('.chat-suggested button').count(),4);
 for(const theme of ['light','dark']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await page.waitForTimeout(300);await chat.locator('.chatbot-panel').screenshot({path:path.join(output,'vicente-reference-'+theme+'.png')});}
 for(const viewport of [{width:1365,height:600},{width:390,height:844},{width:360,height:640}]){await page.setViewportSize(viewport);const box=await chat.locator('.chatbot-panel').boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=viewport.width&&box.y+box.height<=viewport.height,JSON.stringify(box));assert.equal(await chat.locator('.chatbot-panel').evaluate(e=>e.scrollWidth>e.clientWidth),false);await chat.locator('.chatbot-panel').screenshot({path:path.join(output,'vicente-reference-'+viewport.width+'.png')});}
 const send=async text=>{await chat.getByRole('textbox').fill(text);await chat.getByRole('button',{name:'Enviar consulta',exact:true}).click()};
 await send('Hola');assert.ok((await chat.locator('.chatbot-message.bot').last().innerText()).includes('Qué gusto'));
 await send('¿Qué especialidades tienen?');assert.ok((await chat.locator('.chatbot-message.bot').last().innerText()).includes('Cardiología'));
 await send('¿Puedo pagar con tarjeta?');assert.ok((await chat.locator('.chatbot-message.bot').last().innerText()).includes('tarifario'));
 await send('PREGUNTA-PRIVADA-XYZ');const href=await chat.locator('.chat-whatsapp-action').last().getAttribute('href');assert.equal(new URL(href).pathname,'/51922713812');assert.ok(!href.includes('PRIVADA'));assert.ok((await chat.locator('.chatbot-message.bot').last().innerText()).includes('más precisa'));
 await send('Muchas gracias');assert.ok((await chat.locator('.chatbot-message.bot').last().innerText()).includes('Con gusto'));
 await send('Hasta luego');assert.ok(await chat.getByText('Conversación finalizada',{exact:true}).isVisible());assert.equal(await chat.getByRole('textbox').count(),0);
 await chat.getByRole('button',{name:'Iniciar nueva conversación',exact:true}).click();assert.equal(await chat.locator('.chatbot-message').count(),1);
 await chat.getByRole('button',{name:'Ubicación y horarios',exact:false}).click();const answer=await chat.locator('.chatbot-message.bot').last().innerText();assert.ok(answer.includes('Mariscal Benavides')&&answer.includes('8:00'));
 await chat.getByRole('button',{name:'Finalizar conversación',exact:true}).click();await chat.getByRole('button',{name:'Iniciar nueva conversación',exact:true}).click();
 await chat.getByRole('button',{name:'Ver más temas',exact:false}).click();assert.equal(await chat.locator('.chat-extra-topics button').count(),6);
 await chat.getByRole('button',{name:'Necesito atención personalizada',exact:true}).click();assert.ok(await chat.locator('.chat-whatsapp-action').last().isVisible());
 assert.deepEqual(await page.evaluate(()=>({local:{...localStorage},session:{...sessionStorage}})),storage);assert.deepEqual(requests,[]);
 await page.keyboard.press('Escape');assert.equal(await page.locator('.chatbot-panel').count(),0);await page.reload({waitUntil:'networkidle'});await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();assert.equal(await page.locator('.chatbot-message').count(),1);
 assert.deepEqual(errors,[]);await browser.close();console.log('OK: diseño responsive y temas, saludo, FAQ, despedida, reinicio, cierre, enlaces y privacidad sin almacenamiento ni peticiones del chat.');
})().catch(e=>{console.error(e);process.exit(1)});
