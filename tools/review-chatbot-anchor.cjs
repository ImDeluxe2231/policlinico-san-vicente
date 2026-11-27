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



await page.route('https://**/*',r=>r.abort());await page.addInitScript(()=>localStorage.setItem('psv-cookie-notice',JSON.stringify({version:1,acknowledgedAt:Date.now()})));await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});await page.locator('#psv-brand-splash').waitFor({state:'detached'});await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();
for(const size of [{width:1365,height:768},{width:1365,height:600},{width:768,height:1024},{width:390,height:844},{width:360,height:640},{width:320,height:568}]){await page.setViewportSize(size);const panel=await page.locator('.vc-panel').boundingBox(),mascot=await page.locator('.vc-launcher').boundingBox();assert.ok(panel.x>=8&&panel.y>=8&&panel.x+panel.width<=size.width-8&&panel.y+panel.height<=size.height-8,JSON.stringify({size,panel}));assert.ok(panel.y+panel.height>mascot.y,'El panel debe bajar hasta el costado de la mascota');if(size.width>520)assert.ok(panel.x+panel.width<mascot.x+mascot.width-70);assert.equal(await page.locator('.vc-panel').evaluate(e=>e.scrollWidth>e.clientWidth),false);if([1365,390].includes(size.width))await page.screenshot({path:path.join(output,'chat-puno-'+size.width+'-'+size.height+'.png')});}
await page.locator('.vc-panel').getByRole('button',{name:'Cerrar asistente virtual',exact:true}).click();await page.getByRole('button',{name:'Aviso de cookies',exact:true}).click();await page.getByRole('button',{name:'Abrir asistente virtual',exact:true}).click();const panel=await page.locator('.vc-panel').boundingBox(),banner=await page.locator('#psv-cookie-notice').boundingBox();assert.ok(panel.y>=0&&panel.y+panel.height<=banner.y);await browser.close();console.log('OK: ventana más baja y a la izquierda, anclada al costado de la mascota; seis resoluciones y aviso de cookies sin solapamiento.');
})().catch(e=>{console.error(e);process.exit(1)});