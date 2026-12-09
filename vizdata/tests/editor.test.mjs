import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import vega from '../../skills/vizdata/assets/renderer/vega.min.js';

const vegaLiteRuntime = { vega, console, structuredClone };
vm.runInNewContext(
  readFileSync(new URL('../../skills/vizdata/assets/renderer/vega-lite.min.js', import.meta.url), 'utf8'),
  vegaLiteRuntime
);
const { vegaLite } = vegaLiteRuntime;

function editor({ browserRenderer = false } = {}) {
  const context = vm.createContext({
    console,
    ...(browserRenderer ? { vega } : {}),
    document: {
      getElementById: () => null,
      createElement: () => ({ getContext: () => ({}) }),
      addEventListener() {}
    }
  });
  for (const file of ['i18n.js', 'js/csv.js', 'Examples/star-wars-project.js', 'js/editor.js']) {
    vm.runInContext(readFileSync(new URL('../' + file, import.meta.url), 'utf8'), context, { filename: file });
  }
  const run = expression => JSON.parse(vm.runInContext(`JSON.stringify(${expression})`, context));
  run.async = async expression => JSON.parse(await vm.runInContext(`(async () => JSON.stringify(await (${expression})))()`, context));
  return run;
}

const sample = 'Год,Значение\n2016,12.4\n2017,15.8\n2025,30.2';
function withData(options) {
  const run = editor(options);
  run(`(() => {
    state.csvValues = parseCsvText(${JSON.stringify(sample)}).rows;
    state.dataset = '__csv__';
    state.fields = {x:'Год', y:'Значение', series:''};
    plotW = 400; plotH = 300; frameContentW = 400;
    return true;
  })()`);
  return run;
}

test('CSV preserves numeric years and decimal values', () => {
  const run = withData();
  assert.deepEqual(run('currentValues()'), [{Год:2016,Значение:12.4},{Год:2017,Значение:15.8},{Год:2025,Значение:30.2}]);
});

test('CSV export preserves column order, missing values, quoting and decimal settings', () => {
  const run = editor();
  const rows = [
    { City: 'A;B', Value: 12.5, Note: 'one "quote"\nand a line' },
    { City: 'C', Value: null, Added: 0 },
    { City: 'D', Value: 1.2e-7 }
  ];
  assert.equal(run(`CsvParser.stringify(${JSON.stringify(rows)}, { delimiter: ";", decimal: "," })`),
    'City;Value;Note;Added\r\n"A;B";12,5;"one ""quote""\nand a line";\r\nC;;;0\r\nD;1,2e-7;;\r\n');
  assert.equal(run('CsvParser.normalizeNumber("1,2e-7", ",")'), 1.2e-7);
  assert.equal(run(`CsvParser.stringify([{ Value: 12.5 }], { delimiter: ",", decimal: "," })`),
    'Value\r\n"12,5"\r\n');
});

for (const type of ['bar','barh','barStack','barhStack','barStackNorm','barhStackNorm','lollipop','lollipopH']) {
  test(`${type}: numeric categories and label layers use the same discrete scale`, () => {
    const run = withData();
    const horizontal = type.startsWith('barh') || type === 'lollipopH';
    const channel = horizontal ? 'y' : 'x';
    run(`(state.chartType = '${type}')`);
    assert.equal(run(`encodingDef().${channel}.type`), 'nominal');
    run('(state.style.valueLabels.show = true)');
    for (const layer of run('valueLabelLayers()')) {
      if (layer.encoding[channel]?.field === 'Год') assert.equal(layer.encoding[channel].type, 'nominal');
    }
    run(`(state.style.axes.${channel}.labels.skip = 1)`);
    assert.deepEqual(run(`axisStepObj('${channel}').values`), [2016,2025]);
    if (type.startsWith('bar')) {
      run('(state.style.barGap = {mode:"gap", unit:"percent", value:30})');
      assert.equal(run(`encodingDef().${channel}.scale.paddingInner`), 0.3);
      run('(state.style.barGap = {mode:"gap", unit:"pixels", value:10})');
      assert.equal(run(`encodingDef().${channel}.scale.paddingInner`), horizontal ? 0.1 : 0.075);
      run('(state.style.barGap = {mode:"fixed", fixedWidth:24})');
      assert.equal(run(`markDef().${horizontal ? 'height' : 'width'}`), 24);
    }
  });
}

for (const type of ['line', 'area', 'point']) {
  test(`${type}: numeric coordinates remain continuous`, () => {
    const run = withData();
    run(`(state.chartType = '${type}')`);
    assert.equal(run('encodingDef().x.type'), 'quantitative');
  });
}

test('axis and value formats are independent and support all separators', () => {
  const run = withData();
  for (const [separator, char] of Object.entries({none:'',space:' ',nbsp:'\u00a0',narrow:'\u202f',comma:',',dot:'.'})) {
    run(`(state.style.axisNumberFormat.separator = '${separator}')`);
    const axis = run('chartNumberFormatLocaleDef(axisNumberFormat("x"))');
    assert.equal(axis.thousands, char);
    assert.equal(run('configDef().locale.number.thousands'), ',');
    assert.deepEqual(axis.grouping, char ? [3] : []);
  }
  run('(state.style.valueLabels.numberFormat.separator = "comma")');
  run('(state.style.valueLabels.numberFormat.decimal = ".")');
  assert.equal(run('configDef().locale.number.thousands'), ',');
  assert.equal(run('axisNumberFormat("x").thousands'), '.');
});

test('starter follows the interface language and shares its rows with the preview dataset', () => {
  const run = editor();
  const project = JSON.parse(readFileSync(new URL('../Tasks/projects/star-wars.json', import.meta.url), 'utf8'));
  assert.deepEqual(run('STARTER_PROJECT'), project);
  assert.equal(project.lang, 'en');
  assert.equal(run('starterProjectState().dataset'), 'starWars');
  assert.equal(run('starterProjectState().style.scheme'), 'observable10');
  assert.equal(run('defaultState().style.scheme'), 'observable10');
  assert.equal(run('defaultState().style.heatmap.scheme'), 'viridis');
  assert.deepEqual(run('starterProjectState().fields'), project.state.fields);
  assert.deepEqual(run('starterProjectState().texts'), project.state.texts);
  assert.deepEqual(run('SAMPLES_BY_LANG.en.starWars.values'), project.state.csvValues);
  assert.deepEqual(run('SAMPLES_BY_LANG.ru.starWars.values'), project.state.csvValues);
  assert.deepEqual(run('SAMPLES_BY_LANG.en.starWars.values.map(row => row.Rating)'), [6.5, 6.6, 7.7, 8.6, 8.7, 8.3, 7.7, 8.4, 6.3]);
  run('(i18nSetLang("ru"), true)');
  assert.equal(run('starterProjectState().dataLocale'), 'ru-RU');
  assert.equal(run('starterProjectState().texts.axisTitleX'), 'Номер эпизода');
  assert.equal(run('starterProjectState().texts.footerSources'), 'Источник: IMDb');
  assert.match(run('SAMPLES_BY_LANG.ru.starWars.name'), /Звёздные войны/);
  const edited = run(`(() => {
    const texts = { ...starterProjectTexts("ru"), title: "Мой заголовок" };
    translateUneditedChartTexts(texts, starterProjectTexts("ru"), starterProjectTexts("en"));
    return texts;
  })()`);
  assert.deepEqual(edited, { ...project.state.texts, title: 'Мой заголовок' });
});

test('Vega renders different number formats on the axes, values and line ends', async () => {
  const run = withData({ browserRenderer: true });
  const spec = run(`(() => {
    state.chartType = "line";
    state.style.axisNumberFormat = { decimal: ",", separator: "space" };
    Object.assign(state.style.axes.x.labels.numberFormat, { preset: "integer", prefix: "X " });
    Object.assign(state.style.axes.y.labels.numberFormat, { preset: "fixed1", suffix: " t" });
    state.style.valueLabels.show = true;
    Object.assign(state.style.valueLabels.numberFormat, { preset: "custom", custom: "+.2f", prefix: "O'Brien " });
    state.style.endMarkers.right.label = true;
    Object.assign(state.style.endMarkers.value.numberFormat, { preset: "fixed1", suffix: " kg" });
    return buildSpec();
  })()`);
  const view = new vega.View(vega.parse(vegaLite.compile(spec).spec), { renderer: 'none' });
  try {
    const svg = await view.toSVG();
    assert.match(svg, />X 2 0[0-9]{2}</);
    assert.match(svg, />[0-9]+,0 t</);
    assert.match(svg, />O'Brien \+12\.40</);
    assert.match(svg, />30\.2 kg</);
  } finally {
    view.finalize();
  }
});

test('custom percent formats preserve fractions and invalid specifiers fall back to auto', () => {
  const run = editor({ browserRenderer: true });
  assert.equal(run(`formatChartNumber(.125, ...numberFormatArgs(
    normalizeNumberFormat({preset:"custom", custom:".1%", prefix:"≈ "}), true))`), '≈ 12.5%');
  assert.equal(run(`chartFormatSpec(true, normalizeNumberFormat({preset:"custom", custom:"bad"}))`), '.0%');
  assert.equal(run(`chartFormatSpec(false, normalizeNumberFormat({preset:"custom", custom:"1000000f"}))`), ',.2~f');
});

test('old project formats migrate and new formats survive saving/loading', () => {
  const run = editor();
  for (const grouping of [true, false]) {
    const style = run(`mergeStyle(defaultState().style, {valueLabels:{numberFormat:{decimal:'.',grouping:${grouping},suffix:' old'}}})`);
    assert.equal(style.axisNumberFormat.decimal, '.');
    assert.equal(style.axisNumberFormat.separator, grouping ? 'auto' : 'none');
    assert.equal(style.valueLabels.numberFormat.separator, grouping ? 'auto' : 'none');
    assert.equal(style.endMarkers.value.numberFormat.suffix, ' old');
  }
  run('(state.style.axisNumberFormat = {decimal:".",separator:"narrow"})');
  run('(state.style.valueLabels.numberFormat.separator = "none")');
  run('(state.style.endMarkers.value.numberFormat.preset = "percent1")');
  run('(state.style.axes.y.labels.numberFormat.custom = ",.3f")');
  const restored = run('mergeStyle(defaultState().style, JSON.parse(JSON.stringify(state.style)))');
  assert.equal(restored.axisNumberFormat.separator, 'narrow');
  assert.equal(restored.valueLabels.numberFormat.separator, 'none');
  assert.equal(restored.endMarkers.value.numberFormat.preset, 'percent1');
  assert.equal(restored.axes.y.labels.numberFormat.custom, ',.3f');
});

test('centered bar value labels display the original value', () => {
  const run = withData();
  for (const type of ['bar', 'barh', 'lollipop', 'lollipopH']) {
    run(`(state.chartType = '${type}')`);
    run('(state.style.valueLabels.show = true)');
    run('(state.style.valueLabels.position = "center")');
    const layer = run('valueLabelLayers()[0]');
    const channel = type === 'barh' || type === 'lollipopH' ? 'x' : 'y';
    const position = layer.transform.find(t => t.as === layer.encoding[channel].field);
    assert.ok(position, `${type}: label coordinate must refer to a calculated field`);
    for (const datum of run('currentValues()')) {
      assert.equal(vm.runInNewContext(position.calculate, { datum }), datum['Значение'] / 2);
    }
    assert.equal(layer.encoding.text.field, '__vlFmt');
    assert.match(layer.transform.at(-1).calculate, /datum\["Значение"\]/);
    assert.doesNotMatch(layer.transform.at(-1).calculate, /__yLbl|__xLbl/);
  }
});

test('inside-base labels sit inside each bar or stacked segment and retain offsets', () => {
  const run = withData();
  run('(state.style.valueLabels = {...state.style.valueLabels, show:true, position:"base_in", offsetX:2, offsetY:1})');
  for (const type of ['bar', 'barh', 'lollipop', 'lollipopH', 'barStack', 'barhStack', 'barStackNorm', 'barhStackNorm']) {
    run(`(state.chartType = '${type}')`);
    const horizontal = type.startsWith('barh') || type === 'lollipopH';
    const layer = run('valueLabelLayers()[0]');
    const coordinate = layer.encoding[horizontal ? 'x' : 'y'];
    if (type.includes('Stack')) assert.equal(coordinate.field, '__stk0');
    else assert.equal(coordinate.datum, 0);
    assert.equal(layer.mark.align, horizontal ? 'left' : 'center');
    assert.equal(layer.mark.baseline, horizontal ? 'middle' : 'bottom');
    assert.equal(layer.mark.dx, horizontal ? 6 : 2);
    assert.equal(layer.mark.dy, horizontal ? 1 : -3);
  }
});

test('stacked series order follows first appearance in the data', () => {
  const run = editor();
  run(`(() => {
    state.csvValues = parseCsvText('Категория,Серия,Значение\\nA,Бета,1\\nA,Альфа,2\\nA,Гамма,3\\nB,Альфа,4').rows;
    state.dataset = '__csv__';
    state.fields = {x:'Категория', y:'Значение', series:'Серия'};
    state.chartType = 'barStack';
    state.style.valueLabels.show = true;
    plotW = 400; plotH = 300; frameContentW = 400;
    return true;
  })()`);
  const expected = ['Бета', 'Альфа', 'Гамма'];
  assert.deepEqual(run('seriesOrder(state.fields.series)'), expected);
  assert.deepEqual(run('buildSpec().transform'), [{
    calculate: 'indexof(["Бета","Альфа","Гамма"], datum["Серия"])',
    as: '__seriesOrder'
  }]);
  assert.deepEqual(run('encodingDef().order'), {
    field: '__seriesOrder',
    type: 'quantitative',
    sort: 'descending'
  });

  const layer = run('valueLabelLayers()[0]');
  assert.equal(layer.transform[0].as, '__seriesOrder');
  assert.match(layer.transform[0].calculate, /indexof/);
  assert.deepEqual(layer.transform[1].sort, [{ field: '__seriesOrder', order: 'descending' }]);
});


test('data locale starts from the interface language and changes independently', () => {
  const run = editor();
  assert.equal(run('state.dataLocale'), 'en-US');
  run('(i18nSetLang("ru"), true)');
  assert.equal(run('defaultState().dataLocale'), 'ru-RU');
  assert.equal(run('state.dataLocale'), 'en-US');
  for (const locale of ['en-US', 'ru-RU', 'en-US']) {
    run(`(state.dataLocale = '${locale}')`);
    for (const number of [run('configDef().locale.number'), run('axisNumberFormat("x")')]) {
      assert.equal(number.decimal, locale === 'ru-RU' ? ',' : '.');
      assert.equal(number.thousands, locale === 'ru-RU' ? ' ' : ',');
    }
  }
  run('(state.style.axisNumberFormat = {separator:"space", decimal:","})');
  run('(state.style.valueLabels.numberFormat = {separator:"none", decimal:"."})');
  for (const locale of ['ru-RU', 'en-US']) {
    run(`(state.dataLocale = '${locale}')`);
    const axis = run('axisNumberFormat("x")');
    const values = run('configDef().locale.number');
    assert.equal(axis.decimal, ',');
    assert.equal(axis.thousands, ' ');
    assert.equal(values.decimal, '.');
    assert.equal(values.thousands, '');
  }
});

test('CSV locale interprets grouped numbers and dates after parsing cell boundaries', () => {
  const run = editor();
  const csv = JSON.stringify('Date,Value,Count,Text\n03/04/2025,"1,234",7,"ref 12,34"\n05/06/2025,"12,345",8,"keep"');
  assert.deepEqual(run(`parseCsvText(${csv}).rows`), [
    { Date: '2025-03-04', Value: 1234, Count: 7, Text: 'ref 12,34' },
    { Date: '2025-05-06', Value: 12345, Count: 8, Text: 'keep' }
  ]);
  run('(state.dataLocale = "ru-RU")');
  assert.deepEqual(run(`parseCsvText(${csv}).rows`), [
    { Date: '2025-04-03', Value: 1.234, Count: 7, Text: 'ref 12,34' },
    { Date: '2025-06-05', Value: 12.345, Count: 8, Text: 'keep' }
  ]);
  assert.equal(run(`parseCsvText(${csv}, { decimal: "." }).rows[0].Value`), 1234);
  assert.equal(run(`parseCsvText("Date;Value\\n31.02.2025;1.234,56").rows[0].Date`), '31.02.2025');
  assert.equal(run(`parseCsvText("Date;Value\\n31.01.2025 13:15;1.234,56").rows[0].Date`), '2025-01-31T13:15:00.000Z');
});

test('time formats and axis titles survive a style round trip and field updates', () => {
  const run = editor();
  run(`(() => {
    state.csvValues = parseCsvText("date,value\\n2025-01-01,10\\n2025-01-06,20").rows;
    state.dataset = "__csv__";
    state.fields = { x: "date", y: "value", series: "" };
    state.chartType = "line";
    state.style.axes.x.title.show = false;
    state.style.axes.x.labels.timeFormat = "custom";
    state.style.axes.x.labels.customTimeFormat = "%-d %B %Y";
    state.style = migrateStyle(cloneState(state.style));
    syncAxisTitlesFromFields(false);
    return true;
  })()`);
  assert.equal(run('encodingDef().x.title'), null);
  assert.equal(run('encodingDef().y.title'), 'value');
  assert.equal(run('encodingDef().x.axis.format'), '%-d %B %Y');
  run('(state.chartType = "bar")');
  assert.equal(run('encodingDef().x.type'), 'nominal');
  assert.match(run('encodingDef().x.axis.labelExpr'), /%-d %B %Y/);
  run('(state.style.axes.x.title.show = true)');
  assert.equal(run('encodingDef().x.title'), 'date');
  run('(state.style = migrateStyle({ hideAxisTitles: true }))');
  assert.equal(run('encodingDef().x.title'), null);
  assert.equal(run('axisLabelsShow("x")'), true);
  assert.equal(run('axisLabelsShow("y")'), false);
});

for (const type of ['bar', 'barh', 'barStack', 'barhStack', 'barStackNorm', 'barhStackNorm', 'point', 'area', 'heatmap']) {
  test(`${type}: shape outline toggles independently of fill`, () => {
    const run = withData();
    run(`(state.chartType = '${type}')`);
    const initial = run('markDef()');
    assert.equal(initial.stroke, null);
    run('(state.style.markStroke = {show:true, width:3.5, color:"#123456"})');
    const outlined = run('markDef()');
    assert.equal(outlined.stroke, '#123456');
    assert.equal(outlined.strokeWidth, 3.5);
    assert.equal(outlined.color, initial.color);
    run('(state.style.markStroke.show = false)');
    assert.equal(run('markDef().strokeWidth'), 0);
  });
}
for (const type of ['lollipop', 'lollipopH']) {
  test(`${type}: outline affects the head and preserves stem thickness`, () => {
    const run = withData();
    run(`(state.chartType = '${type}')`);
    run('(state.style.markStroke = {show:true, width:4, color:"#abcdef"})');
    const layers = run('lollipopChartLayers()');
    assert.equal(layers.find(l => l.mark.type === 'point').mark.stroke, '#abcdef');
    assert.equal(layers.find(l => l.mark.type === 'point').mark.strokeWidth, 4);
    assert.equal(layers.find(l => l.mark.type === 'rule').mark.strokeWidth, 2);
  });
}
test('outline survives style migration and old projects default to no outline', () => {
  const run = editor();
  assert.equal(run('mergeStyle(defaultState().style, {}).markStroke.show'), false);
  run('(state.style.markStroke = {show:true, width:2.5, color:"#654321"})');
  assert.deepEqual(run('migrateStyle(JSON.parse(JSON.stringify(state.style))).markStroke'), {show:true,width:2.5,color:'#654321'});
  assert.equal(run('migrateStyle({markColor:"#ffffff"}).markStroke.show'), false);
  run('(state.style.markStroke.width = -5)');
  assert.equal(run('markStrokeDef().strokeWidth'), 0);
});

for (const type of ['line', 'lineStepBefore', 'lineStepAfter', 'area']) {
  test(`${type}: end markers and labels work independently at either end`, () => {
    const run = withData();
    run(`(state.chartType = '${type}')`);
    for (const side of ['left', 'right']) {
      for (const marker of [false, true]) {
        for (const label of [false, true]) {
          run(`(state.style.endMarkers = {...defaultState().style.endMarkers,
            ${side}: {...endSideDefault(), marker:${marker}, label:${label}, markerSize:10}})`);
          const layers = run('endMarkerLayers()');
          assert.deepEqual(layers.map(l => l.mark.type), [marker && 'point', label && 'text'].filter(Boolean));
          assert.equal(run('hasEndLabels()'), label);
          for (const layer of layers) {
            assert.deepEqual(layer.encoding.x, {field:'Год',type:'quantitative',sort:null});
            assert.deepEqual(layer.encoding.y, {field:'Значение',type:'quantitative'});
            if (layer.mark.type === 'text') {
              assert.equal(layer.mark.align, side === 'left' ? 'right' : 'left');
              assert.equal(layer.mark.dx, (side === 'left' ? -1 : 1) * (6 + (marker ? 5 : 0)));
            }
          }
        }
      }
    }
  });
}

test('end label content can be toggled while markers remain visible', () => {
  const run = withData();
  run(`(() => {
    state.chartType = 'line';
    state.csvValues = state.csvValues.map(row => ({...row, Series:'North'}));
    state.fields.series = 'Series';
    state.style.endMarkers.left = {...endSideDefault(), marker:true, label:true};
    state.style.endMarkers.right = {...endSideDefault(), marker:true, label:true};
    return true;
  })()`);
  for (const showName of [false, true]) {
    for (const showValue of [false, true]) {
      run(`Object.assign(state.style.endMarkers, {showName:${showName},showValue:${showValue}})`);
      const layers = run('endMarkerLayers()');
      assert.equal(layers.filter(l => l.mark.type === 'point').length, 2);
      assert.equal(layers.filter(l => l.mark.type === 'text').length, 2 * (Number(showName) + Number(showValue)));
      assert.equal(run('hasEndLabels()'), showName || showValue);
    }
  }
  run(`(state.fields.series = '', state.style.endMarkers.showName = true, state.style.endMarkers.showValue = false, true)`);
  assert.equal(run('hasEndLabels()'), false);
  assert.equal(run('endMarkerLayers().length'), 2);
});

test('old end settings preserve visible annotations and new independent settings round-trip', () => {
  const run = editor();
  for (const show of [false, true]) {
    for (const marker of [false, true]) {
      const side = run(`mergeStyle(defaultState().style, {endMarkers:{right:{show:${show},marker:${marker},markerSize:12}}}).endMarkers.right`);
      assert.equal(side.label, show);
      assert.equal(side.marker, show && marker);
      assert.equal(side.markerSize, 12);
      assert.equal(Object.hasOwn(side, 'show'), false);
    }
  }
  assert.equal(run('mergeStyle(defaultState().style, {endMarkers:{left:null}}).endMarkers.left.label'), false);
  run(`(() => {
    state.style.endMarkers.left = {...endSideDefault(),marker:true,label:false};
    state.style.endMarkers.right = {...endSideDefault(),marker:false,label:true};
    return true;
  })()`);
  assert.deepEqual(run('migrateStyle(JSON.parse(JSON.stringify(state.style))).endMarkers'), run('state.style.endMarkers'));
});

for (const type of ['line', 'area']) {
  test(`${type}: manual ranges clip geometry but allow end labels to leave the plot`, () => {
    const run = withData();
    run(`(() => {
      state.chartType = '${type}';
      state.style.axes.y.range = {min:12.4,max:30.2};
      state.style.endMarkers.right = {...endSideDefault(),marker:true,label:true};
      return true;
    })()`);
    const spec = run('buildSpec()');
    assert.equal(spec.view.clip, false);
    for (const layer of spec.layer) {
      assert.equal(layer.mark.clip, layer.mark.type !== 'text');
    }
    const label = spec.layer.find(l => l.mark.type === 'text');
    const filters = label.transform.filter(t => t.filter?.includes('datum["Значение"]')).map(t => t.filter).join(' && ');
    assert.ok(filters);
    for (const [value, visible] of [[12.3,false],[12.4,true],[30.2,true],[30.3,false]]) {
      assert.equal(run(`(() => {const datum = {Значение:${value}}; return ${filters};})()`), visible);
    }
    assert.ok(label.transform.findIndex(t => t.filter === 'datum.__ord === datum.__last') < label.transform.findIndex(t => t.filter?.includes('>=')));
  });
}

test('stacked area end labels use the cumulative height and its range', () => {
  const run = withData();
  run(`(() => {
    state.chartType = 'area';
    state.csvValues = state.csvValues.map(row => ({...row, Series:'North'}));
    state.fields.series = 'Series';
    state.style.axes.y.range = {min:0,max:40};
    state.style.endMarkers.right = {...endSideDefault(),label:true};
    return true;
  })()`);
  const layers = run('endMarkerLayers()');
  assert.equal(layers.length, 2);
  for (const layer of layers) {
    assert.equal(layer.encoding.y.field, '__stk1');
    assert.ok(layer.transform.some(t => t.stack === 'Значение'));
    assert.ok(layer.transform.some(t => t.filter === 'datum["__stk1"] <= 40'));
  }
});

test('SVG end labels overflow the plot viewport and keep the document boundary', async () => {
  const run = withData();
  run(`(() => {
    state.chartType = 'line';
    state.style.endMarkers.right.label = true;
    state.style.text.endValue.size = 120;
    currentView = {toSVG:async () => '<svg width="400" height="300"><text x="395">Very long end label</text></svg>'};
    buildExportChromeTextSvg = () => '';
    return true;
  })()`);
  const svg = await run.async(`buildExportFrameSvg({blocks:{},plotChart:{x:24,y:100,w:400,h:300}})`);
  assert.match(svg, /^<svg[^>]*width="640" height="640"[^>]*overflow="hidden"/);
  assert.match(svg, /<svg class="chart-export-plot"[^>]*overflow="visible"/);
  assert.match(svg, /Very long end label/);
  run('(state.style.endMarkers.right.label = false)');
  assert.match(run('vegaPlotSvgFragment("<svg></svg>", {x:0,y:0,w:400,h:300}).markup'), /overflow="hidden"/);
});

test('PNG with end labels rasterizes the full document at 2× and 4× and releases its image URL', async () => {
  const run = withData();
  run(`(() => {
    state.chartType = 'line';
    state.style.endMarkers.right.label = true;
    prepareExportLayout = async () => ({W:640,H:640,blocks:{plot:{x:24,y:100,w:400,h:300}},plotChart:{x:24,y:100,w:400,h:300}});
    ensureSpecFonts = async () => {};
    setStatus = () => {};
    document.fonts = {ready:Promise.resolve()};
    currentView = {toSVG:async () => '<svg><text>End label</text></svg>', toImageURL:() => {throw Error('Plot-only rasterization would crop labels');}};
    buildExportChromeTextSvg = () => '';
    globalThis.exportChecks = {released:0,embedded:0};
    embedFontsInExportSvg = async svg => {exportChecks.embedded++; return {svg,note:'Embedded fonts'};};
    globalThis.Blob = class {constructor(parts) {this.parts=parts;}};
    globalThis.URL = {
      createObjectURL:blob => {exportChecks.svg=blob.parts[0];return 'blob:document';},
      revokeObjectURL:url => {if (url === 'blob:document') exportChecks.released++;}
    };
    loadImageFromUrl = async url => ({url});
    document.createElement = () => ({getContext:() => ({drawImage:(...args) => {exportChecks.draw=args.slice(1);}})});
    return true;
  })()`);
  for (const scale of [2, 4]) {
    const result = await run.async(`rasterizeChartToPng(${scale})`);
    assert.equal(result.canvas.width, 640 * scale);
    assert.equal(result.canvas.height, 640 * scale);
    assert.equal(result.note, 'Embedded fonts');
    assert.deepEqual(run('exportChecks.draw'), [0,0,640 * scale,640 * scale]);
    assert.match(run('exportChecks.svg'), /<svg class="chart-export-plot"[^>]*overflow="visible"/);
  }
  assert.equal(run('exportChecks.released'), 2);
  assert.equal(run('exportChecks.embedded'), 2);
  run(`(loadImageFromUrl = async () => {throw Error('Image load failed');}, true)`);
  await assert.rejects(run.async('rasterizeChartToPng(2)'), /Image load failed/);
  assert.equal(run('exportChecks.released'), 3);
});

test('category skip removes labels, ticks and grid positions together', () => {
  const run = withData();
  run('(state.chartType = "bar")');
  assert.deepEqual(run('encodingDef().x.axis.values'), [2016,2017,2025]);
  run('(state.style.axes.x.labels.skip = 1)');
  assert.deepEqual(run('encodingDef().x.axis.values'), [2016,2025]);
  run('(state.style.axes.x.labels.skip = 2)');
  assert.deepEqual(run('encodingDef().x.axis.values'), [2016]);
});

test('numeric ticks use five integer intervals, explicit steps and manual bounds', () => {
  const run = withData();
  assert.deepEqual(run('encodingDef().y.axis.values'), [0,8,16,24,32,40]);
  assert.deepEqual(run('encodingDef().y.scale.domain'), [0,40]);
  run('(state.style.axes.y.labels.numericStep = 10)');
  assert.deepEqual(run('encodingDef().y.axis.values'), [0,10,20,30,40]);
  run('(state.style.axes.y.range = {min:12,max:28})');
  assert.deepEqual(run('encodingDef().y.axis.values'), [20]);
  assert.deepEqual(run('encodingDef().y.scale.domain'), [12,28]);
  run('(state.style.axes.y.labels.numericStep = 0.5)');
  assert.equal(run('encodingDef().y.axis.values[1]'), 12.5);
});

test('numeric auto ticks cover negative, tiny and constant data without fractional ticks', () => {
  const run = withData();
  for (const values of [[-47,-2],[-4,7],[0.1,0.6],[0,0],[5,5]]) {
    run(`(state.csvValues = ${JSON.stringify(values.map((v,i)=>({Год:i,Значение:v})))})`);
    const enc = run('encodingDef().y');
    assert.equal(enc.axis.values.length, 6);
    assert.ok(enc.axis.values.every(Number.isInteger));
    assert.ok(enc.scale.domain[0] <= Math.min(...values));
    assert.ok(enc.scale.domain[1] >= Math.max(...values));
  }
});

test('stacked ticks cover cumulative positive and negative totals; normalized ticks use percent units', () => {
  const run = withData();
  run(`(() => {
    state.csvValues = [{x:'A',s:'one',y:60},{x:'A',s:'two',y:80},{x:'B',s:'one',y:-30},{x:'B',s:'two',y:-40}];
    state.fields = {x:'x',y:'y',series:'s'};
    state.chartType = 'barStack'; return true;
  })()`);
  assert.deepEqual(run('encodingDef().y.scale.domain'), [-100,150]);
  run('(state.chartType = "barStackNorm")');
  assert.deepEqual(run('encodingDef().y.axis.values'), [0,0.2,0.4,0.6,0.8,1]);
  run('(state.style.axes.y.labels.numericStep = 25)');
  assert.deepEqual(run('encodingDef().y.axis.values'), [0,0.25,0.5,0.75,1]);
});

test('dates form a continuous axis with five day intervals anchored at the latest date', () => {
  const run = withData();
  run(`(() => {
    state.csvValues = [{date:'2026-12-06',value:3},{date:'2026-11-29',value:1},{date:'2026-12-01',value:2}];
    state.fields = {x:'date',y:'value',series:''}; state.chartType = 'line'; return true;
  })()`);
  const dates = () => run('encodingDef().x.axis.values').map(v=>new Date(v).toISOString().slice(0,10));
  assert.equal(run('encodingDef().x.type'), 'temporal');
  assert.deepEqual(dates(), ['2026-11-26','2026-11-28','2026-11-30','2026-12-02','2026-12-04','2026-12-06']);
  run('(state.style.axes.x.labels.anchor = "first")');
  assert.deepEqual(dates(), ['2026-11-29','2026-12-01','2026-12-03','2026-12-05','2026-12-07','2026-12-09']);
  run('(state.style.axes.x.labels.divisions = 2)');
  assert.equal(dates().length, 3);
  for (const chart of ['point','area']) {
    run(`(state.chartType = '${chart}')`);
    const ch = chart === 'barh' || chart === 'lollipopH' ? 'y' : 'x';
    assert.equal(run(`encodingDef().${ch}.type`), 'temporal');
    assert.equal(run(`encodingDef().${ch}.axis.values.length`), ch === 'y' ? 6 : 3);
  }
});

test('manual numeric ticks are sorted, deduplicated and limited by fixed bounds', () => {
  const run = withData();
  run(`(() => {
    state.dataLocale = "ru-RU";
    state.style.axes.y.labels.numericTicks = "50; -2,5\\n12,5; 12,5; 0";
    return true;
  })()`);
  assert.deepEqual(run('axisTickLayout("y").axis.values'), [-2.5, 0, 12.5, 50]);
  assert.deepEqual(run('axisTickLayout("y").scale.domain'), [-2.5, 50]);
  run('(state.style.axes.y.range.min = 0, state.style.axes.y.range.max = 30)');
  assert.deepEqual(run('encodingDef().y.axis.values'), [0, 12.5]);
  run('(state.chartType = "barStackNorm", state.style.axes.y.range.min = null, state.style.axes.y.range.max = null)');
  assert.deepEqual(run('encodingDef().y.axis.values'), [0, 0.125, 0.5]);
  assert.equal(run('readAxisTicks("1; invalid", false).error'), 'invalid');
});

test('manual temporal bounds use data locale and clip marks at the chosen dates', () => {
  const run = withData();
  run(`(() => {
    state.csvValues = [{date:"2026-12-01", value:1}, {date:"2026-12-31", value:3}];
    state.fields = {x:"date", y:"value", series:""};
    state.chartType = "line";
    state.style = migrateStyle(mergeStyle(defaultState().style, {axes:{x:{
      range:{ start:"12/02/2026 09:30", end:"12/18/2026 09:30" },
      labels:{ timeTicks:"12/01/2026; 12/02/2026 09:30 .. 12/18/2026 09:30 / 7d; 12/18/2026 09:30" }
    }}}));
    return true;
  })()`);
  assert.deepEqual(run('encodingDef().x.scale.domain'), [
    Date.parse('2026-12-02T09:30Z'), Date.parse('2026-12-18T09:30Z')
  ]);
  assert.deepEqual(run('encodingDef().x.axis.values').map(value => new Date(value).toISOString()), [
    '2026-12-02T09:30:00.000Z', '2026-12-09T09:30:00.000Z',
    '2026-12-16T09:30:00.000Z', '2026-12-18T09:30:00.000Z'
  ]);
  assert.equal(run('markDef().clip'), true);
  run(`(() => {
    state.dataLocale = "ru-RU";
    state.style.axes.x.range.start = "02.12.2026";
    state.style.axes.x.range.end = "05.12.2026";
    state.style.axes.x.labels.timeTicks = "";
    return true;
  })()`);
  assert.deepEqual(run('encodingDef().x.axis.values').map(value => new Date(value).toISOString().slice(0, 10)), [
    '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05'
  ]);
  run('(state.style.axes.x.range.start = "06.12.2026")');
  assert.equal(run('timeAxisBounds(state.style.axes.x.range).reversed'), true);
  assert.equal(run('markDef().clip ?? false'), false);
});

test('calendar intervals handle short months and reject invalid or oversized input', () => {
  const run = withData();
  run('(state.dataLocale = "ru-RU")');
  assert.deepEqual(run('readAxisTicks("31.01.2024 .. 31.03.2024 / 1mo", true).values')
    .map(value => new Date(value).toISOString().slice(0, 10)), ['2024-01-31', '2024-02-29', '2024-03-31']);
  assert.equal(run('readAxisTicks("31.02.2026", true).error'), 'invalid');
  assert.equal(run('readAxisTicks("12/18/2026", true).error'), 'invalid');
  assert.equal(run('readAxisTicks("2026-12-01 .. 2026-12-31 / 1s", true).error'), 'tooMany');
  assert.equal(run('readAxisTicks("2026-12-01 .. 2026-12-31 / 0d", true).error'), 'invalid');
});

test('axis controls follow heatmap fields and scatter axis swapping', () => {
  const run = withData();
  run(`(() => {state.csvValues = [{date:'2026-01-01',value:2,region:'A'}]; state.fields={x:'date',y:'value',series:'region'}; state.chartType='point'; return true;})()`);
  assert.match(run('axisTickControls("x")'), /labels.divisions/);
  assert.match(run('axisTickControls("x")'), /id="axisTimeFormat-x"/);
  assert.match(run('axisTickControls("y")'), /labels.numericStep/);
  assert.doesNotMatch(run('axisTickControls("y")'), /axisTimeFormat/);
  run('(state.fields.pointSwapAxes = true)');
  assert.match(run('axisTickControls("y")'), /labels.anchor/);
  assert.match(run('axisTickControls("y")'), /id="axisTimeFormat-y"/);
  assert.doesNotMatch(run('axisTickControls("x")'), /axisTimeFormat/);
  run('(state.chartType = "heatmap")');
  assert.equal(run('axisField("y").type'), 'nominal');
  assert.deepEqual(run('encodingDef().y.axis.values'), ['A']);
  assert.match(run('axisTickControls("y")'), /labels.skip/);
});

test('reference statistics use plotted axes, combine coincidences and respect bounds', () => {
  const run = withData();
  run(`(() => {
    state.csvValues = [{ x: 0, y: 1 }, { x: 1, y: 3 }, { x: 4, y: 8 }, { x: 10, y: 12 }, { x: 10, y: "" }];
    state.fields = { x: "x", y: "y", series: "" };
    state.chartType = "point";
    for (const axis of ["x", "y"]) Object.assign(state.style.axes[axis].referenceLines, {
      min: true, max: true, mean: true, median: true, zero: true
    });
    delete state.style.axes.y.referenceLines.labelPosition;
    state.style.axes.y.referenceLines.labelSide = "left";
    delete state.style.text.referenceLabelY;
    state.style.text.axisLabelY.color = "#3e526b";
    state.style.text.referenceLabelX.color = "#a12b44";
    state.style.axes.x.referenceLines.opacity = 0.2;
    state.style.axes.x.line.color = "#dd0000";
    state.style.axes.y.range.min = 2;
    state.style = migrateStyle(cloneState(state.style));
    return true;
  })()`);
  const layers = run('referenceLineLayers(encodingDef())');
  assert.deepEqual(layers.rules[0].data.values.map(({ value, name }) => [value, name]), [
    [10, 'Maximum'], [5, 'Mean'], [4, 'Median'], [0, 'Minimum']
  ]);
  assert.deepEqual(layers.rules[1].data.values.map(({ value, name }) => [value, name]), [
    [12, 'Maximum'], [6, 'Mean'], [5.5, 'Median']
  ]);
  assert.equal(layers.labels[0].mark.align, 'left');
  assert.equal(layers.labels[1].encoding.x.value, 0);
  assert.equal(run('state.style.axes.y.referenceLines.labelPosition'), 'leftTop');
  assert.equal(layers.labels[1].mark.color, '#3e526b');
  assert.equal(layers.labels[0].mark.color, '#a12b44');
  assert.notEqual(run('axisConfig("x").labelColor'), layers.labels[0].mark.color);
  assert.equal(layers.rules[0].mark.stroke, '#000000');
  assert.equal(layers.rules[0].mark.strokeDash, undefined);
  assert.equal(layers.rules[0].mark.opacity, 0.2);
  assert.equal(layers.rules[1].mark.opacity, 0.55);
  assert.equal(run('mergeStyle(defaultState().style, { axes: { y: { labels: { show: false } } } }).axes.y.referenceLines.zero'), false);
  run(`(() => {
    state.style.axes.x.referenceLines.showLabels = false;
    state.style = migrateStyle(cloneState(state.style));
    return true;
  })()`);
  const hidden = run('referenceLineLayers(encodingDef())');
  assert.deepEqual(hidden.rules, layers.rules);
  assert.deepEqual(hidden.labels, [layers.labels[1]]);
});

test('reference captions have six independent positions on either axis', () => {
  const run = withData();
  run(`(() => {
    state.chartType = "point";
    state.style.axes.x.referenceLines.mean = true;
    state.style.axes.y.referenceLines.mean = true;
    return true;
  })()`);
  for (const [position, xBaseline, yBaseline, xAlign, yAlign] of [
    ['rightTop', 'top', 'bottom', 'left', 'right'],
    ['rightBottom', 'bottom', 'top', 'left', 'right'],
    ['rightSide', 'middle', 'middle', 'left', 'left'],
    ['leftTop', 'top', 'bottom', 'right', 'left'],
    ['leftBottom', 'bottom', 'top', 'right', 'left'],
    ['leftSide', 'middle', 'middle', 'right', 'right']
  ]) {
    const [x, y] = run(`(() => {
      state.style.axes.x.referenceLines.labelPosition = "${position}";
      state.style.axes.y.referenceLines.labelPosition = "${position}";
      return referenceLineLayers(encodingDef()).labels;
    })()`);
    assert.deepEqual([x.mark.baseline, y.mark.baseline, x.mark.align, y.mark.align],
      [xBaseline, yBaseline, xAlign, yAlign], position);
    if (position === 'leftSide') assert.ok(y.mark.dx < -5);
  }
});

test('date references omit zero and normalized bars use segment shares', () => {
  const run = withData();
  run(`(() => {
    state.csvValues = [
      { date: "2026-12-01", value: 1, series: "A" },
      { date: "2026-12-01", value: 3, series: "B" },
      { date: "2026-12-07", value: 2, series: "A" }
    ];
    state.fields = { x: "date", y: "value", series: "series" };
    state.chartType = "line";
    state.dataLocale = "ru-RU";
    Object.assign(state.style.axes.x.referenceLines, { min: true, mean: true, zero: true });
    Object.assign(state.style.axes.y.referenceLines, { min: true, max: true, median: true });
    return true;
  })()`);
  const dateLayers = run('referenceLineLayers(encodingDef())');
  assert.deepEqual(dateLayers.rules[0].data.values.map(({ value, name }) => [value, name]), [
    [Date.parse('2026-12-03'), 'Среднее'], [Date.parse('2026-12-01'), 'Минимум']
  ]);
  assert.match(dateLayers.labels[0].transform[0].calculate, /utcFormat/);
  run('(state.chartType = "barStackNorm")');
  const percentLayers = run('referenceLineLayers(encodingDef())');
  assert.equal(percentLayers.rules.length, 1);
  assert.deepEqual(percentLayers.rules[0].data.values.map(d => d.value), [1, 0.75, 0.25]);
  assert.match(percentLayers.labels[0].transform[0].calculate, /\.0%/);
  run('(state.style.axes.y.referenceLines.zero = true)');
  const zeroLayers = run('referenceLineLayers(encodingDef())');
  const zero = zeroLayers.rules[0].data.values.at(-1);
  assert.equal(zero.value, 0);
  assert.equal(vm.runInNewContext(zeroLayers.labels[0].transform[0].calculate, { datum: zero }), '0');
});

test('legacy category frequency migrates and new per-type settings round-trip', () => {
  const run = withData();
  assert.equal(run('mergeStyle(defaultState().style, {axes:{x:{labels:{step:3}}}}).axes.x.labels.skip'), 2);
  run('(state.style.axes.x.labels = {...state.style.axes.x.labels,skip:2,divisions:8,anchor:"first",numericStep:12})');
  assert.deepEqual(run('mergeStyle(defaultState().style, JSON.parse(JSON.stringify(state.style))).axes.x.labels'), run('state.style.axes.x.labels'));
});


test('dates remain categorical in grouped bars, lollipops and heatmap label layers', () => {
  const run = withData();
  run(`(() => {state.csvValues = [{date:'2026-01-01',value:2,region:'A'},{date:'2026-02-01',value:3,region:'B'}]; state.fields={x:'date',y:'value',series:'region'}; state.style.valueLabels.show=true; return true;})()`);
  for (const type of ['bar','barh','lollipop','lollipopH','heatmap']) {
    run(`(state.chartType = '${type}')`);
    const ch = type === 'barh' || type === 'lollipopH' ? 'y' : 'x';
    assert.equal(run(`encodingDef().${ch}.type`), 'nominal');
    assert.match(run(`axisTickControls("${ch}")`), new RegExp(`id="axisTimeFormat-${ch}"`));
    for (const layer of run('valueLabelLayers()')) {
      if (layer.encoding[ch]?.field === 'date') assert.equal(layer.encoding[ch].type, 'nominal');
    }
  }
});


for (const [maximum, step] of [[290,60], [700,150], [7000,1500], [70,15], [83,20], [101,25], [1002,250], [4300,1000], [100,20], [125,25], [1000,200]]) {
  test(`nice numeric axis: maximum ${maximum} uses step ${step}`, () => {
    const run = withData();
    run(`(state.csvValues = [{Год:1,Значение:${maximum}}])`);
    const enc = run('encodingDef().y');
    assert.deepEqual(enc.axis.values, Array.from({length:6}, (_,i)=>i*step));
    assert.deepEqual(enc.scale.domain, [0,5*step]);
  });
}

test('nice numeric range grows the step when rounding the lower bound needs extra room', () => {
  const run = withData();
  run('(state.csvValues = [{Год:1,Значение:-21},{Год:2,Значение:79}])');
  assert.deepEqual(run('encodingDef().y.axis.values'), [-25,0,25,50,75,100]);
  assert.deepEqual(run('encodingDef().y.scale.domain'), [-25,100]);
});

test('nice auto ticks respect manual bounds; clearing a manual step restores the nice step', () => {
  const run = withData();
  run('(state.style.axes.y.range = {min:101,max:201})');
  assert.deepEqual(run('encodingDef().y.scale.domain'), [101,201]);
  assert.deepEqual(run('encodingDef().y.axis.values'), [125,150,175,200]);
  run('(state.style.axes.y.range = {min:null,max:null})');
  run('(state.style.axes.y.labels.numericStep = 7)');
  assert.deepEqual(run('encodingDef().y.axis.values'), [0,7,14,21,28,35]);
  run('(state.style.axes.y.labels.numericStep = null)');
  assert.deepEqual(run('encodingDef().y.axis.values'), [0,8,16,24,32,40]);
});
