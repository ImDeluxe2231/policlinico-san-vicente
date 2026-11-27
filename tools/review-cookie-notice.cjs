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



await page.route('https://**/*',r=>r.abort());await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
const notice=page.locator('#psv-cookie-notice');assert.equal(await notice.count(),1);assert.equal(await notice.getByRole('button').count(),1);assert.equal(await notice.locator('a').count(),2);
for(const width of [1365,390,320]){await page.setViewportSize({width,height:844});for(const theme of ['light','dark']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await page.waitForTimeout(280);const box=await notice.boundingBox();assert.ok(box.x>=0&&box.x+box.width<=width);assert.ok(box.y>0&&box.y+box.height<=845);assert.equal(await notice.evaluate(e=>e.scrollWidth>e.clientWidth),false);const mascot=await page.locator('.vc-launcher').boundingBox(),wa=await page.locator('.floating-whatsapp').boundingBox();assert.ok(mascot.y+mascot.height<=box.y,'Mascota no tapa aviso');assert.ok(wa.y+wa.height<=box.y,'WhatsApp no tapa aviso');await notice.screenshot({path:path.join(output,'aviso-cookies-'+width+'-'+theme+'.png')});}}
await notice.getByRole('button',{name:'Entendido',exact:false}).click();assert.equal(await notice.count(),0);assert.equal(await page.getByRole('link',{name:'Ir al contenido',exact:true}).count(),0);assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('psv-cookie-notice')).acknowledgedAt>0));assert.equal(await page.evaluate(()=>document.body.hasAttribute('data-cookie-notice')),false);
await page.reload({waitUntil:'networkidle'});assert.equal(await notice.count(),0);assert.equal(await page.getByRole('link',{name:'Ir al contenido',exact:true}).count(),0);await page.goto('http://127.0.0.1:8002/legal/cookies/',{waitUntil:'networkidle'});assert.equal(await notice.count(),0);assert.equal(await page.getByRole('link',{name:'Ir al contenido',exact:true}).count(),0);assert.ok((await page.locator('.legal-grid').innerText()).includes('psv-cookie-notice'));
await page.getByRole('button',{name:'Aviso de cookies',exact:true}).click();assert.equal(await notice.count(),1);await notice.getByRole('button',{name:'Entendido',exact:false}).click();await page.locator('.cookie-notice-reopen').evaluate(e=>{if(document.activeElement!==e)throw Error('Foco no restaurado')});
await page.evaluate(()=>localStorage.setItem('psv-cookie-notice',JSON.stringify({version:1,acknowledgedAt:Date.now()-181*86400000})));await page.reload({waitUntil:'networkidle'});assert.equal(await notice.count(),1);
await page.evaluate(()=>localStorage.setItem('psv-cookie-notice','invalid'));await page.reload({waitUntil:'networkidle'});assert.equal(await notice.count(),1);
await page.addInitScript(()=>Storage.prototype.setItem=()=>{throw Error('Almacenamiento bloqueado')});await page.reload({waitUntil:'networkidle'});await notice.getByRole('button',{name:'Entendido',exact:false}).click();assert.equal(await notice.count(),0);assert.equal(await page.getByRole('link',{name:'Ir al contenido',exact:true}).count(),0);
await browser.close();console.log('OK: aviso inicial, cierre persistente, reapertura y foco, caducidad, almacenamiento bloqueado, móvil 320/390 y ambos temas.');
})().catch(e=>{console.error(e);process.exit(1)});