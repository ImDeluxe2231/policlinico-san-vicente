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


  await page.addInitScript(()=>{try{sessionStorage.setItem('psv-intro','1')}catch{}});await page.route('https://**/*',route=>route.abort());
  const routes=['/','/nosotros/','/servicios/','/servicios/laboratorio-clinico/','/servicios/diagnostico/','/servicios/odontologia/','/salud-ocupacional/','/documentos/','/galeria/','/contacto/','/servicios/especialidades/cardiologia/','/legal/privacidad/','/resultados/','/equipo-medico/','/archivo/','/recursos/','/novedades/','/servicios/salud-asistencial/'];
  const results=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
  async function measure(){return page.evaluate(()=>({height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,signature:JSON.stringify({headings:[...document.querySelectorAll('main h1,main h2,main h3')].map(el=>{const s=getComputedStyle(el);return [el.textContent,s.color,s.fontFamily,s.fontSize,s.fontWeight]}),images:[...document.querySelectorAll('main img')].map(el=>el.getAttribute('src')),forms:document.querySelectorAll('main form').length}),sections:[...document.querySelectorAll('main>section,main>div>section')].map(el=>({class:el.className.replace(/visible|is-visible/g,''),height:Math.round(el.getBoundingClientRect().height)}))}));}
  for(const url of routes){
    await page.goto('http://127.0.0.1:8002'+url,{waitUntil:'networkidle'});await page.locator('main h1').first().waitFor();
    await page.evaluate(()=>{document.querySelectorAll('[class*=reveal]').forEach(el=>el.classList.add('visible','is-visible'));let found;for(let s=0;s<document.styleSheets.length;s++){const sheet=document.styleSheets[s];for(let i=0;i<sheet.cssRules.length;i++){const rule=sheet.cssRules[i];if(rule.type===CSSRule.SUPPORTS_RULE&&rule.conditionText.replace(/\s/g,'').includes('padding-block:1px'))found={sheet:s,index:i,css:rule.cssText}}}if(!found)throw Error('No se encontró la capa de espaciado');window.__spacingRule=found;});
    for(const width of [390,768,1365])for(const theme of ['light','dark']){
      await page.setViewportSize({width,height:900});await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await page.waitForTimeout(120);
      await page.evaluate(()=>{const r=window.__spacingRule;document.styleSheets[r.sheet].deleteRule(r.index)});await page.waitForTimeout(80);const before=await measure();
      await page.evaluate(()=>{const r=window.__spacingRule;document.styleSheets[r.sheet].insertRule(r.css,r.index)});await page.waitForTimeout(80);const after=await measure();
      assert.equal(after.signature,before.signature,'Cambió identidad/contenido: '+url+' '+width+' '+theme);assert.equal(after.overflow,false,url+' '+width+' '+theme);
      assert.equal(after.sections.length,before.sections.length);results.push({url,width,theme,before:before.height,after:after.height,delta:before.height-after.height,sections:after.sections});
      if(['/','/nosotros/','/contacto/'].includes(url)&&width!==768){await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:path.join(output,`ritmo-final-${url.replaceAll('/','')||'inicio'}-${width}-${theme}.png`)});}
    }
    console.log('OK '+url);
  }
  assert.deepEqual(errors,[]);fs.writeFileSync(path.join(output,'espaciado-verificado.json'),JSON.stringify(results,null,2));await browser.close();console.log('PASS: 18 templates, 3 widths, both themes; unchanged headings/fonts/colors/images/form count, no horizontal overflow. Same-page before/after measurements.');
})().catch(e=>{console.error(e);process.exit(1)});
