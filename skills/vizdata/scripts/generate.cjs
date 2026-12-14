// Render a Vizdata template on its own chart frame using the bundled Vizdata/Vega runtime.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { createRequire } = require('node:module');
const { randomUUID } = require('node:crypto');
const { captionSpacing } = require('./caption-spacing.cjs');
const assets = path.join(__dirname, '../assets');
const engine = path.join(assets, 'renderer');
const read = file => fs.readFileSync(file, 'utf8');
const configFile = path.join(assets, 'generator.json');
const config = fs.existsSync(configFile) ? JSON.parse(read(configFile)) : {};
const templates = { 'стандартный':'standard', 'гротеск':'grotesk', 'антиква':'antiqua',
  default:'standard', standard:'standard', grotesk:'grotesk', antiqua:'antiqua', golos:'Golos', 'public types':'Public Types',
  ...config.templateAliases };
const fontStylesheets = {'Playfair':'playfair','PT Sans':'pt-sans','PT Serif':'pt-serif','Golos Text':'golos-text',
  ...config.fontStylesheets };
const types = new Set(['bar','barh','barStack','barhStack','barStackNorm','barhStackNorm','lollipop','lollipopH',
  'line','lineStepBefore','lineStepAfter','area','point','heatmap']);

function playwright() {
  try { return require('playwright'); } catch (err) {
    if (err.code !== 'MODULE_NOT_FOUND') throw err;
    const runtime = path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node');
    return createRequire(path.join(runtime, 'package.json'))('playwright');
  }
}
function installedBrowser() {
  if (process.platform === 'win32') {
    const directories = [
      process.env.ProgramW6432,
      process.env.ProgramFiles,
      process.env['ProgramFiles(x86)'],
      process.env.LOCALAPPDATA,
    ];
    return directories.filter(Boolean)
      .map(folder => path.join(folder, 'Google', 'Chrome', 'Application', 'chrome.exe'))
      .find(file => fs.existsSync(file));
  }
  if (process.platform === 'linux') {
    return ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser']
      .find(file => fs.existsSync(file));
  }
}
async function launchBrowser() {
  const chrome = process.env.CHROME_PATH || (process.platform === 'darwin' && fs.existsSync('/Applications/Google Chrome.app')
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined);
  const chromium = playwright().chromium;
  try {
    return await chromium.launch({ headless: true, executablePath: chrome || undefined });
  } catch (error) {
    if (chrome || !error.message.includes("Executable doesn't exist at ")) throw error;
    const executablePath = installedBrowser();
    if (!executablePath) throw error;
    return chromium.launch({ headless: true, executablePath });
  }
}
function fontUri(file) {
  const ext = path.extname(file).slice(1).toLowerCase();
  return 'data:font/' + ext + ';base64,' + fs.readFileSync(file).toString('base64');
}
function fontRules(families, extra, root) {
  const dir = path.join(assets,'webfonts');
  const css = [];
  const system = [];
  for (const family of families) {
    const custom = extra.filter(face => face.family === family);
    if (custom.length) {
      for (const f of custom) {
        css.push('@font-face{font-family:'+JSON.stringify(family)+';font-weight:'+(f.weight ?? 400)
          +';font-style:'+(f.style || 'normal')+';src:url('+fontUri(path.resolve(root,f.file))+')}');
      }
      continue;
    }
    const filename = Object.hasOwn(fontStylesheets, family) ? fontStylesheets[family] : undefined;
    if (!filename) { system.push(family); continue; }
    const source = read(path.join(dir,filename+'.css'));
    css.push(source.replace(/url\(([^)]+)\)/g, (_,f) => 'url('+fontUri(path.join(dir,f))+')'));
  }
  return {css:css.join('\n'),system};
}
async function generate(specFile) {
  const root = path.dirname(path.resolve(specFile));
  const job = JSON.parse(read(specFile));
  const requested = job.template ?? config.defaultTemplate ?? 'standard';
  const key = String(requested).toLowerCase();
  const preset = Object.hasOwn(templates, key) ? templates[key] : undefined;
  const tpl = JSON.parse(read(preset ? path.join(assets,'templates',preset+'.json') : path.resolve(root,requested)));
  if (!tpl.style || (tpl.app && tpl.app !== 'make-your-chart-template')) throw Error('Expected a Vizdata template JSON with style.');
  if (!types.has(job.chartType)) throw Error('Unknown chartType: '+job.chartType);
  if (job.lineMissingValues != null && !['gap', 'connect'].includes(job.lineMissingValues)) {
    throw Error('lineMissingValues must be "gap" or "connect"');
  }
  const size = job.size ?? {width:640,height:640};
  const pngScale = job.exportScale ?? 4;
  const svgScale = job.exportScale ?? 1;
  const { svgEmbedFonts = true, svgSimplify = false } = job;
  if (typeof svgEmbedFonts !== 'boolean') throw Error('svgEmbedFonts must be a boolean');
  if (typeof svgSimplify !== 'boolean') throw Error('svgSimplify must be a boolean');
  const scale = job.outputs?.png != null ? pngScale : svgScale;
  if (!Number.isSafeInteger(scale) || scale < 1) throw Error('exportScale must be a positive integer');
  if (![size.width,size.height].every(v=>Number.isSafeInteger(v) && v>0)) throw Error('Invalid canvas dimensions');
  const formats=Object.keys(job.outputs || {});
  if (!formats.length || formats.some(f=>!['svg','png','project'].includes(f))) throw Error('Set outputs.svg, outputs.png or outputs.project');
  const destinations=formats.map(f=>path.resolve(root,job.outputs[f]));
  if (new Set(destinations).size!==formats.length) throw Error('Output files must have distinct paths');
  const csvText=job.csv ? read(path.resolve(root,job.csv)) : undefined;
  if (csvText===undefined && !Array.isArray(job.rows)) throw Error('Set csv or rows');
  const browser=await launchBrowser();
  const staged=[];
  try {
    const page=await browser.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:1});
    await page.route(/^https?:/, route=>route.abort());
    await page.setContent(read(path.join(engine,'frame.html')));
    await page.addStyleTag({path:path.join(engine,'editor.css')});
    for (const file of ['vega.min.js','vega-lite.min.js','vega-embed.min.js','i18n.js','csv.js','facets.js','editor.js']) {
      await page.addScriptTag({path:path.join(engine,file)});
    }
    const texts = {...tpl.texts, ...job.texts};
    for (const key of ['title', 'subtitle', 'comment', 'footerCopyright', 'footerSources']) {
      if (typeof texts[key] === 'string') texts[key] = captionSpacing(texts[key]);
    }
    const csvFileName=job.csv ? path.basename(job.csv) : '';
    const families=await page.evaluate(({job,tpl,size,csvText,csvFileName,texts})=>{
      const locale = job.dataLocale ?? job.numberLocale;
      if (locale != null && (typeof locale !== 'string' || !Intl.NumberFormat.supportedLocalesOf(locale).length)) {
        throw Error('Unsupported data locale: ' + locale);
      }
      i18nSetLang(job.lang || (locale ? new Intl.Locale(locale).language : 'ru'));
      state=defaultState();
      state.dataLocale=projectDataLocale(locale, state.dataLocale);
      state.style=normalizeStyleFonts(mergeStyle(state.style,tpl.style));
      if (job.showValueLabels != null) {
        if (typeof job.showValueLabels !== 'boolean') throw Error('showValueLabels must be a boolean');
        state.style.valueLabels.show = job.showValueLabels;
      }
      state.size=size;
      state.docGrid={...state.docGrid,...tpl.docGrid};
      state.chartType=job.chartType;
      state.lineMissingValues=job.lineMissingValues ?? state.lineMissingValues;
      state.dataset='__csv__';
      if (csvText===undefined) {
        state.csvValues=job.rows;
      } else {
        const parsed=parseCsvText(csvText,job.csvOptions);
        state.csvValues=parsed.rows;
        state.csvRawText=csvText;
        state.csvFileName=csvFileName;
        state.csv.delimiter=parsed.delimiter;
        state.csv.decimal=job.csvOptions?.decimal ?? state.csv.decimal;
      }
      if (!state.csvValues.length) throw Error('Dataset has no rows');
      state.fields={...state.fields,...autoMapFields(columns()),...job.fields};
      if (job.facets) {
        const { layout, ...facets } = job.facets;
        state.facets = { ...facetDefaults(), ...facets };
        state.style.facets = facetStyle({ ...state.style.facets, ...layout });
        if (state.facets.mode !== 'off' && !facetsEnabled()) {
          throw Error('Expected wrap with column or matrix with distinct column and row');
        }
        for (const field of facetFields()) {
          if (!columns().includes(field)) throw Error('Unknown facet field: ' + field);
        }
        if (!job.fields?.series && facetFields().includes(state.fields.series)) state.fields.series = '';
      }
      for (const key of ['x','y','series','pointLabel']) {
        if (state.fields[key] && !columns().includes(state.fields[key])) throw Error('Unknown field: '+state.fields[key]);
      }
      state.texts={title:'',subtitle:'',legendTitle:'',comment:'',footerSources:'',footerCopyright:'',
        ...texts};
      syncAxisTitlesFromFields(true);
      return [...new Set(chartFontCssFamilies().map(primaryFamily))];
    },{job,tpl,size,csvText,csvFileName,texts});
    const fonts=fontRules(families,job.fonts || [],root);
    await page.addStyleTag({content:fonts.css});
    await page.evaluate(async system=>{
      for (const family of system) {
        if (['system-ui','sans-serif','serif','monospace'].includes(family)) continue;
        const probe=new FontFace(family,'local('+JSON.stringify(family)+')');
        try { await probe.load(); } catch { throw Error('Missing template font. Supply job.fonts for '+family); }
      }
      // The font bytes are already local. Keep the original template weights and metrics.
      for (const family of chartFontCssFamilies()) LOCAL_FONT_CSS.add(family);
      await ensureSpecFonts();
      await document.fonts.ready;
    },fonts.system);
    for (const [index,format] of formats.entries()) {
      let bytes;
      if (format==='project') {
        const project=await page.evaluate(()=>buildProjectPayload());
        bytes=Buffer.from(JSON.stringify(project,null,2)+'\n');
      } else if (format==='svg') {
        bytes=Buffer.from(await page.evaluate(async ({css,scale,simplify})=>{
          const layout=await prepareExportLayout();
          let svg=await buildExportFrameSvg(layout);
          if (scale!==1) {
            // Only the outer viewport changes. The native viewBox defines all layout coordinates.
            svg=svg.replace(/^<svg[^>]+>/, root=>root.replace(/\b(width|height)="(\d+)"/g,
              (_,attr,value)=>attr+'="'+(Number(value)*scale)+'"'));
          }
          if (simplify) return simplifyExportSvg(svg);
          return injectPlotSvgFontStyles(injectSvgEmbeddedFonts(svg,css),css);
        },{css:svgEmbedFonts && !svgSimplify ? fonts.css : '',scale:svgScale,simplify:svgSimplify}));
      } else {
        bytes=Buffer.from(await page.evaluate(async scale=>{
          const {canvas}=await rasterizeChartToPng(scale);
          const png=canvas.toDataURL('image/png');
          if (!png.startsWith('data:image/png;base64,')) throw Error('Canvas is too large for PNG export');
          return png.split(',')[1];
        },pngScale),'base64');
      }
      const final=destinations[index];
      fs.mkdirSync(path.dirname(final),{recursive:true});
      const tmp=final+'.'+randomUUID()+'.tmp';
      staged.push({tmp,final});
      fs.writeFileSync(tmp,bytes);
    }
    for (const {tmp,final} of staged) fs.renameSync(tmp,final);
    // The summary describes the PNG when present. Mixed exports also report each image size.
    const scaledSize = factor => ({width:size.width*factor,height:size.height*factor});
    const result = {size,exportScale:scale,outputSize:scaledSize(scale),outputs:destinations,systemFonts:fonts.system};
    if (formats.includes('png') && formats.includes('svg')) {
      result.outputSizes = {png:scaledSize(pngScale),svg:scaledSize(svgScale)};
    }
    return result;
  } finally {
    for (const {tmp} of staged) fs.rmSync(tmp,{force:true});
    await browser.close();
  }
}
if (require.main===module) {
  if (process.argv.length!==3) { console.error('Usage: node generate.cjs job.json'); process.exitCode=2; }
  else generate(process.argv[2]).then(result=>console.log(JSON.stringify(result))).catch(err=>{console.error(err);process.exitCode=1;});
}
module.exports={generate};
