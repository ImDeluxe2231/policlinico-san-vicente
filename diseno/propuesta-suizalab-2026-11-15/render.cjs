const {chromium}=require('C:/Users/brayh_w3ufdao/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const report=[];
 try{
  const entries=[['inicio','01-inicio.png',1440,1100],['nosotros','02-nosotros.png',1440,1350],['servicios','03-servicios.png',1440,1140],['empresas','04-empresas.png',1440,1240],['contacto','05-contacto-y-footer.png',1440,1330],['movil','06-movil-y-vicente.png',1440,1110],['inicio&theme=dark','07-inicio-oscuro.png',1440,1000]];
  for(const [view,file,width,height] of entries){
   const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1.5,reducedMotion:'reduce'});const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href+'?view='+view,{waitUntil:'load'});
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})))});
   await page.waitForTimeout(250);
   const metrics=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,failedImages:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)}));
   assert.equal(metrics.width,metrics.scrollWidth,view+' horizontal overflow');assert.equal(metrics.failedImages.length,0,JSON.stringify(metrics.failedImages));assert.equal(errors.length,0,errors.join(';'));
   await page.screenshot({path:path.join(__dirname,file)});
   if(view==='inicio')await page.screenshot({path:path.join(__dirname,'inicio-completo.png'),fullPage:true});
   if(view==='servicios'){await page.locator('#specialty-search').fill('cardio');assert.equal(await page.locator('.specialty:visible').count(),1);}
   report.push({view,...metrics,errors});await page.close();console.log('OK '+file);
  }
  for(const width of [320,390,768]){const p=await browser.newPage({viewport:{width,height:844}});await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href+'?view=contacto&chat=1');const m=await p.evaluate(()=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,chat:document.querySelector('.chat').getBoundingClientRect().toJSON()}));assert.equal(m.viewport,m.scrollWidth);assert.ok(m.chat.x>=0&&m.chat.right<=width);report.push(m);await p.close();}
  fs.writeFileSync(path.join(__dirname,'verificacion.json'),JSON.stringify(report,null,2));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
