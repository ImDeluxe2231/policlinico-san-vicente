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



await page.route('https://**/*',r=>r.abort());
await page.addInitScript(()=>localStorage.setItem('psv-cookie-notice',JSON.stringify({version:1,acknowledgedAt:Date.now()})));
for(const route of ['/','/nosotros/','/contacto/']) {
 await page.goto('http://127.0.0.1:8002'+route,{waitUntil:'networkidle'});
 await page.locator('#psv-brand-splash').waitFor({state:'detached'});
 const groups=page.locator('.home-socials > div,.footer-socials');
 assert.equal(await groups.count(),route==='/'?2:1);
 for(const group of await groups.all()) {
  assert.equal(await group.locator('.sv-social-link').count(),6);
  assert.equal(await group.locator('svg').count(),6);
  assert.equal(await group.locator('[data-social="tiktok"]').getAttribute('href'),'https://www.tiktok.com/@policlinicosv');
  assert.deepEqual(await group.locator('.sv-social-link').evaluateAll(es=>es.map(e=>e.dataset.social)),['facebook','instagram','whatsapp','tiktok','linkedin','youtube']);
  assert.equal(await group.locator('a').count(),6);
  assert.equal(await group.locator('a[href*="youtube"]').count(),1);
  assert.equal(await group.locator('[data-social="twitter"]').count(),0);
  assert.equal(await group.locator('[data-social="facebook"]').getAttribute('href'),'https://www.facebook.com/SANVICENTEPOLICLINICO');
 }
 assert.equal(await page.locator('.quality-stamp').count(),0);
}
await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
await page.locator('#psv-brand-splash').waitFor({state:'detached'});
for(const theme of ['light','dark']) {
 await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
 await page.locator('.home-socials').screenshot({path:path.join(output,'socials-'+theme+'.png')});
 await page.locator('.footer-socials').screenshot({path:path.join(output,'footer-socials-'+theme+'.png')});
}
await page.setViewportSize({width:390,height:844});
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
await browser.close();console.log('OK: badge removed; six SVG brands, official social links in requested order, Home and shared footers; both themes; mobile without overflow.');
})().catch(e=>{console.error(e);process.exit(1)});