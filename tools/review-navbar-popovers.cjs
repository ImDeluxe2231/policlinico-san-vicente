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



await page.route('https://**/*',r=>r.abort());await page.addInitScript(()=>localStorage.setItem('psv-cookie-notice',JSON.stringify({version:1,acknowledgedAt:Date.now()})));
for(const route of ['/','/nosotros/']){await page.setViewportSize({width:1365,height:900});await page.goto('http://127.0.0.1:8002'+route,{waitUntil:'networkidle'});await page.locator('#psv-brand-splash').waitFor({state:'detached'});const groups=page.locator('header .nav-dropdown');
 for(const theme of ['light','dark']){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);let previousTop;
 for(let i=0;i<2;i++){const group=groups.nth(i),panel=group.locator('.sv-nav-popover');await group.hover();await panel.waitFor({state:'visible'});const box=await panel.boundingBox(),button=await group.locator(':scope > button').boundingBox();assert.ok(Math.abs(box.x+box.width/2-button.x-button.width/2)<2,JSON.stringify({route,theme,i,box,button,style:await panel.evaluate(e=>({left:getComputedStyle(e).left,right:getComputedStyle(e).right,transform:getComputedStyle(e).transform}))}));if(previousTop!==undefined)assert.ok(Math.abs(box.y-previousTop)<2);previousTop=box.y;assert.equal(await panel.locator('a').count(),i===0?4:2);assert.equal(await panel.locator('.sv-menu-icon svg').count(),i===0?4:2);assert.equal(await panel.locator('.sv-menu-arrow').count(),i===0?4:2);const lefts=await panel.locator('.sv-menu-copy').evaluateAll(es=>es.map(e=>e.getBoundingClientRect().left));assert.ok(lefts.every(x=>Math.abs(x-lefts[0])<1));await panel.screenshot({path:path.join(output,'navbar-'+(route==='/'?'inicio':'nosotros')+'-'+i+'-'+theme+'.png')});await group.locator(':scope > button').focus();await page.keyboard.press('Escape');assert.equal(await group.locator(':scope > button').getAttribute('aria-expanded'),'false');assert.equal(await panel.isVisible(),false);await page.mouse.move(0,0);}
 }
 await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Abrir menú',exact:true}).click();for(let i=0;i<2;i++){const group=groups.nth(i);await group.locator(':scope > button').click();const panel=group.locator('.sv-nav-popover');await panel.waitFor({state:'visible',timeout:4000}).catch(async e=>{console.log('Menú móvil',route,i,await group.getAttribute('class'),await group.locator('button').getAttribute('aria-expanded'));await page.screenshot({path:path.join(output,'navbar-mobile-debug.png')});throw e});const box=await panel.boundingBox();assert.ok(box.x>=0&&box.x+box.width<=390);assert.equal(await panel.evaluate(e=>e.scrollWidth>e.clientWidth),false);await panel.screenshot({path:path.join(output,'navbar-'+(route==='/'?'inicio':'nosotros')+'-'+i+'-mobile.png')});}
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
}
await page.locator('header .sv-menu-item[href="/documentos"]').click();await page.waitForURL('**/documentos/');await page.locator('#psv-brand-splash').waitFor({state:'detached'});await browser.close();console.log('OK: Servicios y Empresas alineados, iconos y columnas uniformes, enlaces funcionales, Escape, dos páginas, ambos temas y móvil.');
})().catch(e=>{console.error(e);process.exit(1)});