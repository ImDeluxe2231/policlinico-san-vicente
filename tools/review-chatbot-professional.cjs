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
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:1365,height:900});await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
 const storage=await page.evaluate(()=>({local:{...localStorage},session:{...sessionStorage}}));const requests=[];page.on('request',r=>{if(r.url().includes('/api/'))requests.push(r.url())});
 await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();const chat=page.locator('.vicente-chat');assert.equal(await chat.locator('.vc-quick').count(),4);
 for(const width of [1365,390,360]){await page.setViewportSize({width,height:width===360?640:900});for(const theme of ['light','dark']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await page.waitForTimeout(250);const box=await chat.locator('.vc-panel').boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=width);assert.equal(await chat.locator('.vc-panel').evaluate(e=>e.scrollWidth>e.clientWidth),false);await chat.locator('.vc-panel').screenshot({path:path.join(output,`vicente-professional-${width}-${theme}.png`)});}}
 await chat.getByRole('button',{name:'Citas médicas',exact:false}).click();assert.ok((await chat.locator('.vc-message-bot').last().innerText()).includes('no registra ni confirma reservas'));assert.equal(await chat.locator('.vc-quick').count(),0);
 await chat.getByRole('button',{name:'Consultar otro tema',exact:true}).click();await chat.getByRole('button',{name:'Ubicación y horarios',exact:false}).click();assert.ok((await chat.locator('.vc-message-bot').last().innerText()).includes('Mariscal Benavides'));
 const send=async text=>{await chat.getByRole('textbox').fill(text);await chat.getByRole('button',{name:'Enviar consulta',exact:true}).click()};
 await send('hola');assert.ok((await chat.locator('.vc-message-bot').last().innerText()).includes('Qué gusto'));
 await send('horarios');assert.ok((await chat.locator('.vc-message-bot').last().innerText()).includes('8:00'));
 await send('consulta PRIVADA-XYZ');const href=await chat.locator('.vc-whatsapp-action').getAttribute('href');assert.equal(new URL(href).pathname,'/51922713812');assert.ok(!href.includes('PRIVADA'));assert.equal(await chat.locator('.vc-next-step').count(),1);
 await chat.locator('.vc-panel').screenshot({path:path.join(output,'vicente-professional-conversation.png')});
 await send('hasta luego');assert.equal(await chat.getByRole('textbox').count(),0);assert.ok(await chat.getByRole('button',{name:'Iniciar nueva conversación',exact:false}).isVisible());await chat.getByRole('button',{name:'Iniciar nueva conversación',exact:false}).click();assert.equal(await chat.locator('.vc-quick').count(),4);
 await chat.getByRole('button',{name:'Otros temas de consulta',exact:false}).click();assert.equal(await chat.locator('.vc-more-topics button').count(),6);await chat.getByRole('button',{name:'Necesito atención personalizada',exact:true}).click();assert.ok(await chat.locator('.vc-whatsapp-action').isVisible());
 await chat.getByRole('button',{name:'Finalizar conversación',exact:true}).click();await chat.getByRole('button',{name:'Iniciar nueva conversación',exact:false}).click();
 assert.deepEqual(await page.evaluate(()=>({local:{...localStorage},session:{...sessionStorage}})),storage);assert.deepEqual(requests,[]);await page.keyboard.press('Escape');assert.equal(await page.locator('.vc-panel').count(),0);
 await page.reload({waitUntil:'networkidle'});await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();assert.equal(await chat.locator('.vc-quick').count(),4);
 assert.deepEqual(errors,[]);await browser.close();console.log('OK: bienvenida y conversación separadas, 4 tarjetas, temas, saludos/despedida, WhatsApp, reinicio, privacidad, 3 resoluciones × 2 temas.');
})().catch(e=>{console.error(e);process.exit(1)});
