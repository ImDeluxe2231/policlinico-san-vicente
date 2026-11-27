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


  await page.addInitScript(()=>{try{sessionStorage.setItem('psv-intro','1');localStorage.setItem('psv-theme','light')}catch{}});
  await page.route('https://**/*',r=>r.abort());
  const reports=[];
  for(const url of ['/','/nosotros/','/servicios/','/servicios/especialidades/','/servicios/laboratorio-clinico/','/servicios/diagnostico/','/servicios/odontologia/','/salud-ocupacional/','/documentos/','/galeria/','/contacto/','/servicios/especialidades/ginecologia/','/resultados/','/equipo-medico/','/recursos/','/archivo/','/legal/privacidad/','/servicios/atencion-domicilio/']){
   await page.goto('http://127.0.0.1:8002'+url,{waitUntil:'networkidle'});await page.locator('main h1').first().waitFor();
   for(const theme of ['light','dark']){
    await page.evaluate(t=>{document.documentElement.dataset.theme=t;window.dispatchEvent(new CustomEvent('psv-theme-change',{detail:t}));document.querySelectorAll('[class*=reveal]').forEach(e=>e.classList.add('visible','is-visible'))},theme);
    await page.waitForTimeout(450);
    const findings=await page.evaluate(()=>{
     const parse=s=>{const m=s.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0]};
     const composite=(top,base)=>{const a=top[3]??1;return top.slice(0,3).map((v,i)=>v*a+base[i]*(1-a))};
     const luminance=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
     const ratio=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
     const found=[];
     for(const e of document.querySelectorAll('main h1,main h2,main h3,main h4,main p,main a,main span,main small,main strong,main b,main button,main li,main dd,main dt,main summary,main label')){
      const text=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();if(text.length<3||!e.getClientRects().length||e.closest('.ab-mvv-card,.ab-service-card'))continue;
      let chain=[],skip=false;for(let p=e;p;p=p.parentElement){const c=getComputedStyle(p);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.85){skip=true;break}if(c.backgroundImage.includes('url(')){skip=true;break}chain.unshift(c)}if(skip)continue;
      let bg=[255,255,255];for(const c of chain){bg=composite(parse(c.backgroundColor),bg);if(c.backgroundImage!=='none'){const stops=[...c.backgroundImage.matchAll(/rgba?\([^)]+\)/g)].map(x=>parse(x[0]));if(stops.length){const avg=stops.reduce((a,x)=>a.map((v,i)=>v+(x[i]??1)),[0,0,0,0]).map(x=>x/stops.length);bg=composite(avg,bg)}}}
      const cs=getComputedStyle(e),fg=composite(parse(cs.color),bg),r=ratio(fg,bg),large=parseFloat(cs.fontSize)>=24||(parseFloat(cs.fontSize)>=18.66&&+cs.fontWeight>=700);
      if(r<(large?3:4.5))found.push({text:text.slice(0,85),selector:e.tagName.toLowerCase()+'.'+e.className,parent:e.parentElement?.className,grand:e.parentElement?.parentElement?.className,color:cs.color,bg:bg.map(Math.round),ratio:+r.toFixed(2),size:cs.fontSize});
     }return found;
    });
    reports.push({url,theme,findings}); if(url==='/'){await page.locator('.occupational').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await page.screenshot({path:path.join(output,'contrast-ocupacional-'+theme+'.png')});}
   }
   console.log('REVISADO '+url);
  }
  fs.writeFileSync(path.join(output,'contrast-'+(process.argv[2]||'before')+'.json'),JSON.stringify(reports,null,2));
  const unique=new Map();for(const r of reports)for(const f of r.findings){const k=r.theme+'|'+f.selector+'|'+f.parent+'|'+f.color;if(!unique.has(k))unique.set(k,{url:r.url,theme:r.theme,...f})}
  console.log('Hallazgos únicos orientativos: '+unique.size);fs.writeFileSync(path.join(output,'contrast-summary-'+(process.argv[2]||'before')+'.json'),JSON.stringify([...unique.values()].sort((a,b)=>a.ratio-b.ratio),null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
