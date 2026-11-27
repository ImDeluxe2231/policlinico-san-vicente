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


  await page.addInitScript(()=>{try{sessionStorage.setItem('psv-intro','1');localStorage.setItem('psv-theme','light')}catch{}});
  await page.route('https://**/*',r=>r.abort());
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  const chatRequests=[];page.on('request',request=>{if(request.url().includes('/api/'))chatRequests.push(request.url())});
  const storage=await page.evaluate(()=>({local:{...localStorage},session:{...sessionStorage}}));
  await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();
  const chat=page.locator('.healthtech-chat');
  assert.equal(await chat.locator('.chatbot-options button').count(),10);
  await page.screenshot({path:path.join(output,'chatbot-inicio.png')});
  for(const label of ['Citas médicas','Especialidades','Horarios de atención','Ubicación','Salud ocupacional','Precios y pagos','Acreditaciones','Resultados médicos','Servicios y análisis','Necesito atención personalizada']){
   await chat.getByRole('button',{name:label,exact:true}).click();
   const href=await chat.locator('.chat-whatsapp-action').last().getAttribute('href');const url=new URL(href);
   assert.equal(url.origin+url.pathname,'https://wa.me/51922713812');assert.ok(url.searchParams.get('text').startsWith('Hola,'));
   await chat.getByRole('button',{name:'Ver preguntas frecuentes',exact:true}).click();
  }
  for(const question of ['Quiero conocer precios de citas','salud ocupacional para mi empresa','¿a qué hora abren?','¿Dónde queda?','Tengo una pregunta totalmente desconocida XYZ-PRIVADO']){
   await chat.getByRole('textbox').fill(question);await chat.getByRole('button',{name:'Enviar consulta',exact:true}).click();
   assert.ok(!(await chat.locator('.chat-whatsapp-action').last().getAttribute('href')).includes('PRIVADO'));
  }
  assert.ok((await chat.locator('.chatbot-message.bot').last().innerText()).includes('información más precisa'));
  assert.equal(await chat.locator('input').count(),1);assert.equal(await chat.locator('input[type=email],input[type=tel]').count(),0);
  assert.deepEqual(await page.evaluate(()=>({local:{...localStorage},session:{...sessionStorage}})),storage);
  const wa=await page.locator('a.floating-whatsapp').getAttribute('href');assert.equal(new URL(wa).pathname,'/51922713812');
  for(const theme of ['light','dark']){
   await page.evaluate(theme=>{document.documentElement.dataset.theme=theme;window.dispatchEvent(new Event('psv-theme-change'))},theme);
   await page.setViewportSize({width:1365,height:768});await page.screenshot({path:path.join(output,'chatbot-'+theme+'.png')});
   await page.setViewportSize({width:390,height:844});const box=await chat.locator('.chatbot-panel').boundingBox();assert.ok(box.x>=0&&box.x+box.width<=390&&box.y>=0&&box.y+box.height<=844);
   await page.screenshot({path:path.join(output,'chatbot-mobile-'+theme+'.png')});
  }
  await chat.getByRole('button',{name:'Reiniciar chat',exact:true}).click();assert.equal(await chat.locator('.chatbot-message').count(),1);
  await page.keyboard.press('Escape');assert.equal(await page.locator('.chatbot-panel').count(),0);assert.equal(await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).evaluate(e=>e===document.activeElement),true);
  assert.deepEqual(chatRequests,[]);
  await page.reload({waitUntil:'networkidle'});await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();assert.equal(await chat.locator('.chatbot-message').count(),1);
  assert.deepEqual(errors,[]);await browser.close();console.log('OK: 10 categorías, intención, fallback, WhatsApp sin datos del chat, almacenamiento intacto, reinicio, teclado, temas y móvil.');
})().catch(e=>{console.error(e);process.exit(1)});
