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


  await page.route('https://**/*',r=>r.abort());await page.setViewportSize({width:1365,height:768});await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});await page.locator('.vc-launcher-mascot').evaluate(e=>e.decode());await page.locator('.vc-launcher').screenshot({path:path.join(output,'vicente-mascot-launcher.png')});
 for(const asset of ['vicente-saludo-transparente.png','vicente-expresiones-transparente.png']){const metadata=await page.evaluate(async asset=>{const img=new Image();img.src='/images/mascota/'+asset;await img.decode();const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);return {width:img.width,height:img.height,cornerAlpha:ctx.getImageData(0,0,1,1).data[3]};},asset);assert.equal(metadata.cornerAlpha,0,asset);console.log(asset,metadata);}
 for(const width of [1365,390]){await page.setViewportSize({width,height:768});const launcher=await page.locator('.vc-launcher').boundingBox();const whatsapp=await page.locator('.floating-whatsapp').boundingBox();console.log({width,launcher,whatsapp,position:await page.locator(".vicente-chat").evaluate(e=>({left:getComputedStyle(e).left,right:getComputedStyle(e).right,width:getComputedStyle(e).width}))});assert.ok(launcher.x>width/2);assert.ok(whatsapp.x<width/2);assert.equal(launcher.width,width===1365?104:84);assert.equal(await page.locator('.floating-whatsapp').evaluate(e=>getComputedStyle(e).animationName),'none');assert.equal(await page.locator('.floating-whatsapp').evaluate(e=>getComputedStyle(e,'::before').animationName),'none');}
 await page.setViewportSize({width:1365,height:768});
 await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();const chat=page.locator('.vicente-chat');assert.equal(await chat.locator('.vc-header .vc-mascot-face').getAttribute('data-expression'),'welcome');
 const send=async question=>{await chat.getByRole('textbox').fill(question);assert.equal(await chat.locator('.vc-header .vc-mascot-face').getAttribute('data-expression'),'attentive');await chat.getByRole('button',{name:'Enviar consulta',exact:true}).click()};
 for(const [question,expected] of [['hola','wink'],['consulta XYZ','unsure'],['gracias','happy'],['precios','attentive']]){await send(question);assert.equal(await chat.locator('.vc-header .vc-mascot-face').getAttribute('data-expression'),expected);assert.equal(await chat.locator('.vc-question-list button').count(),10);assert.equal(await chat.locator('.vc-message-bot').last().locator('.vc-mascot-face').getAttribute('data-expression'),expected);}
 await page.setViewportSize({width:1365,height:768});for(const theme of ['light','dark']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await chat.locator('.vc-panel').screenshot({path:path.join(output,'vicente-mascot-chat-'+theme+'.png')});}
 for(const viewport of [{width:1365,height:600},{width:390,height:844},{width:360,height:640}]){await page.setViewportSize(viewport);const box=await chat.locator('.vc-panel').boundingBox();assert.ok(box.y>=0&&box.x>=0&&box.x+box.width<=viewport.width&&box.y+box.height<=viewport.height,JSON.stringify(box));assert.equal(await chat.locator('.vc-panel').evaluate(e=>e.scrollWidth>e.clientWidth),false);}
 await send('hasta luego');assert.equal(await chat.locator('.vc-header .vc-mascot-face').getAttribute('data-expression'),'happy');assert.equal(await chat.locator('.vc-question-list button').count(),0);await chat.getByRole('button',{name:'Iniciar nueva conversación',exact:false}).click();assert.equal(await chat.locator('.vc-header .vc-mascot-face').getAttribute('data-expression'),'welcome');
 await page.emulateMedia({reducedMotion:'no-preference'});assert.equal(await chat.locator('.vc-launcher').evaluate(e=>getComputedStyle(e).animationName),'none');await page.keyboard.press('Escape');assert.equal(await chat.locator('.vc-launcher').evaluate(e=>getComputedStyle(e).animationName),'vc-mascot-float');
 await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await chat.locator('.vc-launcher').evaluate(e=>getComputedStyle(e).animationName),'none');await browser.close();console.log('OK: mascota original, expresiones por respuesta, escritura, despedida, preguntas recurrentes, dimensiones, temas y movimiento reducido.');
})().catch(e=>{console.error(e);process.exit(1)});

