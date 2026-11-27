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
 await page.setViewportSize({width:1365,height:768});await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();const chat=page.locator('.vicente-chat');
 for(const width of [1365,390,360]){await page.setViewportSize({width,height:768});for(const theme of ['light','dark']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await page.waitForTimeout(200);const box=await chat.locator('.vc-panel').boundingBox();assert.equal(Math.round(box.width),320);assert.equal(Math.round(box.height),480);assert.equal(await chat.locator('.vc-question-list button').count(),10);assert.equal(await chat.locator('.vc-quick-grid').count(),0);assert.equal(await chat.locator('.vc-panel').evaluate(e=>e.scrollWidth>e.clientWidth),false);await chat.locator('.vc-panel').screenshot({path:path.join(output,`vicente-compact-${width}-${theme}.png`)});}}
 await chat.getByRole('button',{name:'¿Cómo solicito una cita?',exact:true}).click();assert.ok((await chat.locator('.vc-message-bot').last().innerText()).includes('WhatsApp'));assert.equal(new URL(await chat.locator('.vc-whatsapp-action').getAttribute('href')).pathname,'/51922713812');
 assert.equal(await chat.locator('.vc-question-list button').count(),10);assert.ok((await chat.locator('.vc-followup').innerText()).includes('¿Deseas hacer otra pregunta?'));await chat.getByRole('button',{name:'¿Qué especialidades ofrecen?',exact:true}).click();assert.equal(await chat.locator('.vc-message-user').count(),2);assert.ok((await chat.locator('.vc-message-bot').last().innerText()).includes('Cardiología'));assert.equal(await chat.locator('.vc-question-list button').count(),10);await chat.getByRole('textbox').fill('hasta luego');await chat.getByRole('button',{name:'Enviar consulta',exact:true}).click();assert.equal(await chat.getByRole('textbox').count(),0);assert.equal(await chat.locator('.vc-question-list button').count(),0);await chat.getByRole('button',{name:'Iniciar nueva conversación',exact:false}).click();assert.equal(await chat.locator('.vc-question-list button').count(),10);await browser.close();console.log('OK: 320×480, preguntas verticales, temas, saludo, despedida y WhatsApp; escritorio/móvil y ambos temas.');
})().catch(e=>{console.error(e);process.exit(1)});
