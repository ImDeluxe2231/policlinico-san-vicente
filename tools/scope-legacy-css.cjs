const fs=require('node:fs'),path=require('node:path');
const postcss=require(require.resolve('postcss',{paths:[path.join(__dirname,'../frontend')]}));
const names=['styles','version-two','service-pages','institution','corporate-design','client-carousel','detail-experience','site-polish','homepage-vivid','interaction-refinement','lab-screen','renewal','reference-home','about-experience','brand-system','visual-corrections'];
const text=names.map(name=>fs.readFileSync(path.join(__dirname,'../frontend/src',name+'.css'),'utf8').replace(/^@import[^\n]+/gm,'')).join('\n');
const root=postcss.parse(text);
root.walkRules(rule=>{
 let parent=rule.parent;while(parent){if(parent.type==='atrule'&&/keyframes/.test(parent.name))return;parent=parent.parent;}
 rule.selectors=rule.selectors.map(selector=>{
  if(selector.includes(':root[data-theme'))return selector.replace(/:root(\[data-theme[^\]]+\])/g,':root$1 #legacy-design');
  if(selector===':root'||selector==='body'||selector==='html')return '#legacy-design';
  return '#legacy-design '+selector;
 });
});
fs.writeFileSync(path.join(__dirname,'../frontend/src/legacy.css'),root.toString());
console.log('Estilos anteriores aislados para formularios, archivo y páginas conservadas.');
