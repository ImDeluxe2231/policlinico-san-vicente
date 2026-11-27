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
    const response=JSON.parse(execFileSync(path.resolve(__dirname,'../backend/.venv/Scripts/python.exe'),[path.resolve(__dirname,'browser_bridge.py')],{input:JSON.stringify({method:req.method(),path:url.pathname+url.search,headers:req.headers(),body:req.postData()}),encoding:'utf8',maxBuffer:30*1024*1024,windowsHide:true}));
    if(response.status>=300 && response.status<400 && response.headers.Location){
      const destination=response.headers.Location;
      delete response.headers.Location;delete response.headers['Content-Length'];
      response.headers['Content-Type']='text/html; charset=utf-8';response.status=200;
      response.body=Buffer.from('<script>location.replace('+JSON.stringify(destination)+')</script>').toString('base64');
    }
    await route.fulfill({status:response.status,headers:response.headers,body:Buffer.from(response.body,'base64')});
  });



  await page.addInitScript(()=>{sessionStorage.setItem('psv-intro','1');localStorage.setItem('psv-theme','light');});
  await page.goto('http://127.0.0.1:8002/servicios/laboratorio-clinico/',{waitUntil:'networkidle'});
  await page.locator('.lab-area-detail li').first().waitFor();
  for(const size of [{width:1365,height:600},{width:1440,height:900},{width:390,height:844}]){
    await page.setViewportSize(size);
    await page.locator('#laboratorio').evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY-90,behavior:'instant'}));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    const geometry=await page.locator('.lab-area-group').first().locator('button').evaluateAll(items=>items.map(el=>el.getBoundingClientRect().top));
    assert.ok(geometry.every(top=>Math.abs(top-geometry[0])<1),'Una sola fila');
    if(size.width>1000){const height=await page.locator('#laboratorio').evaluate(el=>el.getBoundingClientRect().height);console.log(`Sección ${size.width}x${size.height}: ${height}px`);assert.ok(height<=size.height-85,'La sección debe encajar bajo la navegación');}
    await page.screenshot({path:path.join(output,`laboratorio-pantalla-${size.width}.png`)});
  }
  await page.setViewportSize({width:1365,height:600});
  const track=page.locator('.lab-area-track');await page.mouse.move(0,0);
  const before=await track.evaluate(el=>getComputedStyle(el).transform);
  await page.waitForFunction(prev=>getComputedStyle(document.querySelector('.lab-area-track')).transform!==prev,before);
  await page.locator('.lab-area-carousel').hover();assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  await page.mouse.move(0,0);assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'running');
  await page.locator('.lab-area-carousel').hover();
  const visibleIndex=await page.locator('.lab-area-group button').evaluateAll(items=>{const viewport=document.querySelector('.lab-area-carousel').getBoundingClientRect();return items.findIndex(el=>{const r=el.getBoundingClientRect();return r.left>=viewport.left+10&&r.right<=viewport.right-10&&!el.getAttribute('aria-pressed').includes('true');});});
  assert.ok(visibleIndex>=0);
  const target=page.locator('.lab-area-group button').nth(visibleIndex),label=await target.innerText();
  await target.click();
  assert.equal(await page.locator('.lab-area-title>span').innerText(),label);
  await page.mouse.move(0,0);assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'running');
  await browser.close();console.log('Carrusel de áreas: fila única, movimiento automático, pausa hover, selección y ajuste de pantalla verificados.');
})().catch(e=>{console.error(e);process.exit(1)});
