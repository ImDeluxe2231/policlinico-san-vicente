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


  await page.addInitScript(()=>sessionStorage.setItem('psv-intro','1'));
  await page.goto('http://127.0.0.1:8002/nosotros/',{waitUntil:'networkidle'});
  await page.locator('.about-director').waitFor();
  await page.locator('.about-photo').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  for(const width of [390,1365,1672]){
    await page.setViewportSize({width,height:1060});
    for(const theme of ['light','dark']){
      await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
      for(const name of ['Quiénes somos','Misión','Visión','Transparencia']){
        await page.getByRole('tab',{name,exact:true}).click();
        await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
        if(width>850){const heights=await page.locator('.about-topic-cards>button').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().height));assert.ok(Math.max(...heights)<270,JSON.stringify(heights));}
        await page.screenshot({path:path.join(output,`nosotros-ajuste-final-${width}-${theme}-${await page.getByRole('tab',{selected:true}).getAttribute('aria-controls')}.png`)});
      }
    }
  }
  assert.deepEqual(await page.locator('#navigation>a').allTextContents(),['Servicios','Especialidades','Empresas','Nosotros','Contacto']);
  await browser.close();console.log('PASS: final reference proportions, compact cards, all tabs, images, both themes, 3 widths, original navigation.');
})().catch(e=>{console.error(e);process.exit(1)});
