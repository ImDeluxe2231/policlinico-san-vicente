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
  await page.setViewportSize({width:390,height:900});
  await page.goto('http://127.0.0.1:8002/',{waitUntil:'networkidle'});
  const toggle=page.locator('.mobile-toggle');
  await toggle.click();await page.keyboard.press('Escape');
  assert.equal(await toggle.getAttribute('aria-expanded'),'false');await toggle.evaluate(el=>{if(el!==document.activeElement)throw Error('Focus not returned')});
  await toggle.click();await page.mouse.click(5,880);assert.equal(await toggle.getAttribute('aria-expanded'),'false');
  await toggle.click();await page.setViewportSize({width:1365,height:900});await page.waitForTimeout(100);
  assert.equal(await toggle.getAttribute('aria-expanded'),'false');
  await page.setViewportSize({width:390,height:900});await toggle.click();await page.locator('#navigation .button.small').click();
  await page.locator('dialog[open]').waitFor();await page.keyboard.press('Escape');
  await toggle.evaluate(el=>{if(el!==document.activeElement)throw Error('Hidden dialog trigger focus')});
  await toggle.click();await page.locator('#navigation .button.small').click();
  // Respuesta controlada: verifica errores sin registrar solicitudes reales.
  await page.route('**/api/solicitudes/',route=>route.fulfill({status:422,contentType:'application/json',body:JSON.stringify({message:'Revisa los campos.',errors:{full_name:['Indica tu nombre completo.'],message:['Revisa el mensaje.'],consent:['Se requiere autorización.']}})}));
  await page.locator('dialog form').evaluate(form=>form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
  await page.locator('#error-full_name').waitFor();
  assert.equal(await page.locator('[name=full_name]').getAttribute('aria-describedby'),'error-full_name');
  await page.locator('[name=full_name]').evaluate(el=>{if(el!==document.activeElement)throw Error('Invalid field not focused')});
  assert.equal(await page.locator('[name=message]').getAttribute('aria-describedby'),'error-message');
  assert.equal(await page.locator('[name=consent]').getAttribute('aria-describedby'),'error-consent');
  await page.keyboard.press('Escape');
  await page.locator('.skip').focus();await page.keyboard.press('Enter');
  assert.equal(await page.locator('main').evaluate(el=>el===document.activeElement),true);
  await browser.close();console.log('PASS: mobile Escape/outside/resize, visible focus restoration, linked validation messages, invalid-field focus, skip to content; no submissions written.');
})().catch(e=>{console.error(e);process.exit(1)});
