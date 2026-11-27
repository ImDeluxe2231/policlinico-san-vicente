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


  await page.addInitScript(()=>sessionStorage.setItem('psv-intro','1'));
  await page.route('https://**/*',route=>route.abort());
  const phase=process.argv[2]||'before';
  const routes=['/','/nosotros/','/servicios/','/servicios/laboratorio-clinico/','/servicios/diagnostico/','/servicios/odontologia/','/salud-ocupacional/','/documentos/','/galeria/','/contacto/','/servicios/especialidades/cardiologia/','/legal/privacidad/','/resultados/','/equipo-medico/','/archivo/','/recursos/','/novedades/','/servicios/salud-asistencial/'];
  const records=[];
  for(const url of routes){
    await page.goto('http://127.0.0.1:8002'+url,{waitUntil:'networkidle'});await page.locator('main h1').first().waitFor();
    for(const width of [390,768,1365]){
      await page.setViewportSize({width,height:900});
      if(phase==='after')await page.addStyleTag({content:fs.readFileSync(path.join(__dirname,'../frontend/src/spacing-refinement.css'),'utf8')});
      await page.evaluate(()=>{document.querySelectorAll('[class*=reveal]').forEach(el=>el.classList.add('visible','is-visible'));});
      await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      const report=await page.evaluate(()=>({height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,sections:[...document.querySelectorAll('main>section,main>div>section,main>footer')].filter(el=>el.getBoundingClientRect().height>0).map(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();const content=[...el.querySelectorAll('h1,h2,h3,p,article,form,img,button,details')].filter(n=>{const c=getComputedStyle(n);return n.getBoundingClientRect().height>0&&c.visibility!=='hidden'&&!(n.tagName==='IMG'&&c.position==='absolute')&&!n.closest('[aria-hidden=true]')});const boxes=content.map(n=>n.getBoundingClientRect());return {class:el.className,height:Math.round(r.height),paddingTop:s.paddingTop,paddingBottom:s.paddingBottom,emptyTop:boxes.length?Math.round(Math.min(...boxes.map(b=>b.top))-r.top):null,emptyBottom:boxes.length?Math.round(r.bottom-Math.max(...boxes.map(b=>b.bottom))):null};})}));
      records.push({url,width,...report});
      if(['/','/nosotros/','/contacto/'].includes(url)&&width!==768)await page.screenshot({path:path.join(output,`espacios-${phase}-${url.replaceAll('/','')||'inicio'}-${width}.png`),fullPage:true});
    }
    console.log('OK '+url);
  }
  fs.writeFileSync(path.join(output,`espacios-${phase}.json`),JSON.stringify(records,null,2));
  await browser.close();console.log('DONE '+phase+' '+records.length+' layouts');
})().catch(e=>{console.error(e);process.exit(1)});
