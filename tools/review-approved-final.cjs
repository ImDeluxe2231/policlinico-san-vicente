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


  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://**/*',route=>route.abort());
  for(const url of ['/','/nosotros/','/servicios/especialidades/cardiologia/','/servicios/laboratorio-clinico/','/servicios/analisis-clinicos/diagnostico-de-embarazo/','/contacto/','/archivo/']){
    await page.goto('http://127.0.0.1:8002'+url,{waitUntil:'networkidle'});
    await page.locator('main h1').first().waitFor();
    if(url.includes('cardiologia'))await page.locator('.connected-service-information details').first().waitFor();
    if(url.includes('laboratorio-clinico')){await page.locator('.connected-test-grid article').first().waitFor();assert.equal(await page.locator('.connected-test-grid article').count(),103);assert.equal(await page.locator('.lab-card').count(),11);}
    for(const width of [390,1365])for(const theme of ['light','dark']){
      await page.setViewportSize({width,height:900});
      await page.evaluate(t=>{document.documentElement.dataset.theme=t;document.querySelectorAll('[class*=reveal]').forEach(el=>el.classList.add('visible','is-visible'));},theme);
      await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,url+' '+width+' '+theme);
      await page.screenshot({path:path.join(output,`final-aprobado-${url.replaceAll('/','')||'inicio'}-${width}-${theme}.png`)});
    }
  }
  await page.setViewportSize({width:390,height:900});await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  const menu=page.locator('#approved-design .menu-button');await menu.click();assert.equal(await menu.getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');
  const whatsapp=await page.locator('.floating-whatsapp').boundingBox();assert.ok(whatsapp.x>300);
  const assistant=await page.locator('.chatbot-launcher').boundingBox();assert.ok(assistant.x<80);assert.ok(assistant.x+assistant.width<whatsapp.x);
  await page.getByRole('button',{name:'Libro de Reclamaciones',exact:true}).click();assert.equal(await page.locator('.claims-submit').isDisabled(),true);assert.equal(await page.locator('.claims-success').count(),0);
  assert.deepEqual(errors,[]);
  await browser.close();console.log('PASS: final CMS text/FAQs, 11 lab areas and 103 tests, menu Escape, WhatsApp at right, retained archive; 7 affected routes, two widths/themes.');
})().catch(e=>{console.error(e);process.exit(1)});
