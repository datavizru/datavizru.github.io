const fs = require('fs'), vm=require('vm');
const src=fs.readFileSync('js/editor.js','utf8');
const from=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const ctx={L:(s,p)=>p?s.replace('{label}',p.label):s,sampleFieldName:s=>s,appFooterCopyrightLine:()=> '© Визуализируй свои данные',document:{getElementById:id=>({set innerHTML(v){html[id]=v;}})},fontOptionsHTML:()=>'<option>PT Sans</option>',faceOptionsHTML:()=>'<option>Regular</option>',fontFacesFor:()=>[],escHtml:s=>s,refreshPanelSubGroups:()=>{}};
const html={};vm.createContext(ctx);
let code=from('  const CHART_DOC_PADDING','  function colorInputHex');
// Only evaluate defaults, constants and their pure helper declarations, up to the next unrelated section.
code=src.slice(src.indexOf('  const CHART_DOC_PADDING'),src.indexOf('  let state'));
// Retain just the default-state section and default helpers, before any initialization.
const helpers=from('  function textDefault','  function '); // explicit range below
const end=src.indexOf('  // hex → rgba');
const defaultChunk=src.slice(src.indexOf('  const CHART_DOC_PADDING'),end);
try { vm.runInContext(defaultChunk,ctx); }catch(e) { throw new Error(e+'\n'+defaultChunk.slice(-500)); }
vm.runInContext(from('  function textAlignSelectHtml','  function buildTextStyles'),ctx);
vm.runInContext(from('  function axisBlock','  function buildAxes'),ctx);
vm.runInContext(from('  const emSwitch','  /* ── Свои цвета рядов'),ctx);
vm.runInContext('globalThis.defaults=defaultState();globalThis.texts=TEXTS;globalThis.textHTML=TEXTS.map(t=>textStyleRow(t.key,t.label)).join("");',ctx);
html.textStyles=ctx.textHTML;html.axisX=ctx.axisBlock('x');html.axisY=ctx.axisBlock('y');ctx.buildEndMarkers();
fs.writeFileSync(require('path').join(__dirname,'ui-source.json'),JSON.stringify({html,defaults:ctx.defaults,texts:ctx.texts}));
console.log('Extracted',Object.keys(html),ctx.texts.length,'text styles');
