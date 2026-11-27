const fs=require('node:fs');
const path=require('node:path');
const postcss=require(require.resolve('postcss',{paths:[path.join(__dirname,'../frontend')]}));
const file=path.join(__dirname,'../frontend/src/approved/design.css');
const source=fs.readFileSync(file,'utf8').replace(/@import[^;]+;/g,'');
const root=postcss.parse(source);
root.walkRules(rule=>{
 let parent=rule.parent;
 while(parent){if(parent.type==='atrule'&&/keyframes/.test(parent.name))return;parent=parent.parent;}
 rule.selectors=rule.selectors.map(selector=>{
  if(selector.includes('#approved-design'))return selector;
  if(selector.includes(':root[data-theme'))return selector.replace(/:root(\[data-theme[^\]]+\])/g,':root$1 #approved-design');
  if(selector.includes('[data-theme="dark"]'))return selector.replace('[data-theme="dark"]','[data-theme="dark"] #approved-design');
  if(selector===':root'||selector==='body'||selector==='html')return '#approved-design';
  if(selector.startsWith('body.'))return selector;
  return '#approved-design '+selector;
 });
});
fs.writeFileSync(file,root.toString());
console.log('CSS del diseño aislado de administración y formularios existentes.');
