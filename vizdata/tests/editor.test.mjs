import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import vega from '../vendor/vega.min.js';

const skillAssets = new URL(existsSync(new URL('../skills/TochkaVisdata/assets/', import.meta.url))
  ? '../skills/TochkaVisdata/assets/' : '../../skills/vizdata/assets/', import.meta.url);

const vegaLiteRuntime = { vega, console, structuredClone };
vm.runInNewContext(
  readFileSync(new URL('../vendor/vega-lite.min.js', import.meta.url), 'utf8'),
  vegaLiteRuntime
);
const { vegaLite } = vegaLiteRuntime;

function editor({ browserRenderer = false } = {}) {
  const context = vm.createContext({
    console,
    ...(browserRenderer ? { vega, vegaLite } : {}),
    document: {
      getElementById: () => null,
      createElement: () => ({ getContext: () => ({}) }),
      addEventListener() {}
    }
  });
  for (const file of ['i18n.js', 'js/csv.js', 'js/facets.js', 'Examples/star-wars-project.js', 'Examples/extra-projects.js', 'js/editor.js']) {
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

test('wrap preserves observation order, aligns the last row and rejects impossible geometry', () => {
  const run = withData();
  const result = run(`(() => {
    state.facets = { ...facetDefaults(), mode: "wrap", column: "Год" };
    const s = state.style.facets;
    Object.assign(s, { showTitles: false, columns: 2, align: "center", columnGap: 20, rowGap: 10 });
    const grid = facetGrid(currentValues(), state.facets, s);
    const layout = facetLayout(grid, 420, 310);
    const positions = layout.cells.map(c => [c.x, c.y, c.rows[0]["Год"]]);
    s.align = "right";
    const right = facetLayout(grid, 420, 310).cells;
    return { positions, right: right[2].x, edges: right.map(c => c.edge.bottom),
      noWidth: facetLayout(grid, 20, 310), noHeight: facetLayout(grid, 420, 9) };
  })()`);
  assert.deepEqual(result.positions, [[0, 0, 2016], [220, 0, 2017], [110, 160, 2025]]);
  assert.equal(result.right, 220);
  assert.deepEqual(result.edges, [true, false, true]);
  assert.equal(result.noWidth, null);
  assert.equal(result.noHeight, null);
});

test('matrix keeps missing cells and computes shared stacked domains within each facet', () => {
  const run = withData();
  const result = run(`(() => {
    state.chartType = "barStack";
    state.fields = { x: "period", y: "amount", series: "brand" };
    state.csvValues = [
      {period:"Q1", amount:6, brand:"A", place:"Z", year:2026},
      {period:"Q1", amount:4, brand:"B", place:"Z", year:2026},
      {period:"Q1", amount:8, brand:"B", place:"A", year:2026},
      {period:"Q2", amount:2, brand:"A", place:"Z", year:2025}
    ];
    state.facets = { ...facetDefaults(), mode:"matrix", column:"year", row:"place" };
    Object.assign(state.style.facets, { showTitles:false, xLabels:"edge", yTitle:"shared" });
    const grid = facetGrid(currentValues(), state.facets, state.style.facets);
    const layout = facetLayout(grid, 620, 420);
    const shared = { x:axisTickLayout("x"), y:axisTickLayout("y") };
    const cells = layout.cells.map(c => ({...c,shared,cellW:300,cellH:198}));
    const first = encodingDef(cells[0]);
    const empty = buildSpec(cells[3]);
    state.style.facets.yScale = "independent";
    return { count:grid.count, height:grid.height, columns:grid.columns, rows:grid.rowKeys,
      extent:numericAxisExtent("y", "amount"), shared:first.y.scale.domain, title:first.y.title,
      labels:first.x.axis.labels, categories:first.x.scale.domain,
      independent:encodingDef(cells[1]).y.scale.domain, empty:empty.data.values,
      fallback:encodingDef(cells[3]).y.scale.domain, series:encodingDef(cells[2]).color.scale.domain };
  })()`);
  assert.deepEqual(result.columns, [2026, 2025]);
  assert.deepEqual(result.rows, ['Z', 'A']);
  assert.deepEqual([result.count, result.height], [2, 2]);
  assert.deepEqual(result.extent, [0, 10]);
  assert.deepEqual(result.shared, [0, 10]);
  assert.equal(result.title, null);
  assert.equal(result.labels, false);
  assert.deepEqual(result.categories, ['Q1', 'Q2']);
  assert.deepEqual(result.independent, [0, 5]);
  assert.deepEqual(result.empty, []);
  assert.deepEqual(result.fallback, result.shared);
  assert.deepEqual(result.series, ['A', 'B']);
});

// Run the same measurement and SVG serialization as the editor, without a DOM.
function facetRenderer() {
  const run = withData({ browserRenderer: true });
  run(`(() => {
    _measureCtx.measureText = text => ({ width: text.length * 8 });
    state.chartType = "line";
    state.fields = { x: "x", y: "y", series: "" };
    state.csvValues = Array.from({ length: 9 }, (_, i) =>
      [0, 10].map(x => ({ x, y: x * 1000, group: i, col: i % 3, row: Math.floor(i / 3) }))).flat();
    Object.assign(state.facets, { mode: "wrap", column: "group" });
    Object.assign(state.style.facets, {
      columns: 3, showTitles: false, xTitle: "none", yTitle: "none", xLabels: "edge", yLabels: "edge"
    });
    return true;
  })()`);
  return (setup = "") => run.async(`(async () => {
    ${setup}
    const view = createFacetView(null, 640, 640);
    if (!view) return null;
    try {
      const marks = view.scenegraph().root.items[0].items;
      const groups = marks.filter(mark => mark.marktype === "group");
      const cells = groups.map(({ bounds, items: [{ x, y, width, height }] }) =>
        ({ x, y, width, height, ...bounds }));
      const headings = marks.filter(mark => mark.marktype === "text")
        .map(({ items: [{ x, text }] }) => ({ x, text }));
      return { cells, headings, svg: await view.toSVG() };
    } finally {
      view.finalize();
    }
  })()`);
}

test('edge labels reclaim space on each axis while keeping equal plots and vector text', async () => {
  const render = facetRenderer();
  const edge = await render();
  const xOnly = await render('state.style.facets.yLabels = "each";');
  const each = await render('state.style.facets.xLabels = "each";');
  const first = edge.cells[0];
  assert.ok(first.width > xOnly.cells[0].width);
  assert.equal(first.height, xOnly.cells[0].height);
  assert.equal(xOnly.cells[0].width, each.cells[0].width);
  assert.ok(xOnly.cells[0].height > each.cells[0].height);
  assert.equal(edge.cells.length, 9);
  for (const [i, cell] of edge.cells.entries()) {
    assert.equal(cell.width, first.width);
    assert.equal(cell.height, first.height);
    assert.equal(cell.x, edge.cells[i % 3].x);
    assert.equal(cell.y, edge.cells[i - i % 3].y);
    if (i % 3) assert.ok(cell.x1 - edge.cells[i - 1].x2 >= 20 - 1e-6);
    if (i >= 3) assert.ok(cell.y1 - edge.cells[i - 3].y2 >= 24 - 1e-6);
  }
  assert.match(edge.svg, /viewBox="0 0 640 640"/);
  assert.doesNotMatch(edge.svg, /<image\b/);
  assert.equal(edge.svg.match(/<text\b/g).length * 3, each.svg.match(/<text\b/g).length);
});

test('edge labels respect incomplete rows, reversed axes and missing matrix cells', async () => {
  const render = facetRenderer();
  const { cells } = await render(`
    state.csvValues = state.csvValues.slice(0, -2);
    Object.assign(state.style.facets, { align: "center", showTitles: true, position: "bottom" });
    state.style.axes.y.position = "right";
  `);
  assert.equal(cells.length, 8);
  assert.ok(Math.abs(cells[6].x - (cells[0].x + cells[1].x) / 2) < 1e-6);
  assert.ok(cells[3].y2 - cells[3].y > cells[4].y2 - cells[4].y);
  assert.ok(cells[6].y1 - cells[3].y2 >= 24 - 1e-6);
  const matrix = await render(`
    state.style.axes.x.position = "top";
    Object.assign(state.facets, { mode: "matrix", row: "row", column: "col" });
  `);
  assert.equal(matrix.cells.length, 9);
  const [first, , right, below] = matrix.cells;
  assert.ok(first.y - first.y1 > below.y - below.y1);
  assert.ok(right.x2 - right.x > first.x2 - first.x);
  assert.equal(matrix.cells[8].width, first.width);
  assert.equal(matrix.cells[8].height, first.height);
});

test('facet headings wrap and align within the plot regardless of the Y axis gutter', async () => {
  const render = facetRenderer();
  for (const [align, fraction] of [['left', 0], ['center', 0.5], ['right', 1]]) {
    const { cells, headings } = await render(`
      state.chartType = "barh";
      state.csvValues = [0, 1].flatMap(group => ["Оплата труда сотрудников", "Аренда"].map(
        (x, i) => ({ x, y: 10 + i, group })));
      state.facets.columnFormat = "Какие расходы ваша компания планирует сократить в первую очередь?";
      Object.assign(state.style.facets, { columns: 2, showTitles: true });
      state.style.axes.y.position = "${align === 'right' ? 'right' : 'left'}";
      state.style.text.facetTitle.align = "${align}";
    `);
    assert.equal(headings.length, 2);
    assert.deepEqual(headings[0].text, headings[1].text);
    assert.ok(headings[0].text.length > 1);
    for (const [i, { x, width }] of cells.entries()) {
      assert.ok(Math.abs(headings[i].x - (x + fraction * width)) < 1e-6);
      assert.ok(headings[i].text.every(line => line.length * 8 <= width));
    }
  }
});

test('category labels still fit after narrowing facet bands', async () => {
  const render = facetRenderer();
  const bars = labels => render(`
    state.chartType = "bar";
    state.csvValues = Array.from({ length: 9 }, (_, group) =>
      ${JSON.stringify(labels)}.map((x, i) => ({ x, y: i * 2500, group }))).flat();
  `);
  for (const labels of [['January', 'March', 'April', 'May', 'December'], ['A'.repeat(18), 'B'.repeat(18)]]) {
    const { cells } = await bars(labels);
    for (const cell of cells) {
      assert.ok(cell.x1 >= -1e-6 && cell.x2 <= 640 + 1e-6);
      assert.ok(cell.y1 >= -1e-6 && cell.y2 <= 640 + 1e-6);
    }
  }
  assert.equal(await bars(['A'.repeat(21)]), null);
});

test('end markers cannot thin automatic facet ticks when the plot shrinks below 200 px', async () => {
  const run = withData({ browserRenderer: true });
  run(`(() => {
    state.chartType = "line";
    state.fields = { x: "x", y: "y", series: "" };
    state.csvValues = [{ x: 0, y: 0, group: "A" }, { x: 10, y: 10, group: "A" }];
    Object.assign(state.facets, { mode: "wrap", column: "group" });
    return true;
  })()`);
  // A marker touching the top right corner takes space from both axes.
  for (const [marker, width, height] of [[false, 201, 201], [true, 195, 199]]) {
    const { config, group } = run(`(() => {
      Object.assign(state.style.endMarkers.right, { marker: ${marker}, markerSize: 16 });
      const shared = { x: axisTickLayout("x"), y: axisTickLayout("y") };
      const cell = { x: 0, y: 0, rows: currentValues(), shared, cellW: 250, cellH: 250 };
      const spec = compileChartVegaSpec(cell);
      return { config: spec.config, group: facetGroup(0, spec) };
    })()`);
    const spec = {
      config, marks: [group],
      signals: [
        { name: 'facetWidth', value: width }, { name: 'facetHeight', value: height },
        { name: 'facetPositions', value: [{ x: 0, y: 0 }] }
      ]
    };
    const view = new vega.View(vega.parse(spec), { renderer: 'none' });
    try {
      const svg = await view.toSVG();
      const labels = [...svg.matchAll(/<text[^>]*>(\d+)<\/text>/g)].map(match => Number(match[1]));
      assert.deepEqual(labels, [0, 2, 4, 6, 8, 10, 0, 2, 4, 6, 8, 10]);
    } finally {
      view.finalize();
    }
  }
});

test('facet settings round-trip independently from old projects and style templates', () => {
  const run = withData();
  const loaded = run(`(() => {
    state.facets = { ...facetDefaults(), mode:"wrap", column:"Год", columnFormat:"Year {value}",
      columnTitles:{2016:"Start"} };
    state.style.facets.columns = 3;
    const project = projectState(JSON.parse(JSON.stringify(state)));
    const names = [2016,2017].map(v => facetTitle(project.facets, "column", v));
    const legacy = projectState({fields:state.fields});
    return [names, project.style.facets.columns, legacy.facets.mode, legacy.style.facets.xScale,
      legacy.style.facets.yScale, project.style.text.facetTitle.size];
  })()`);
  assert.deepEqual(loaded, [['Start','Year 2017'], 3, 'off', 'shared', 'shared', 16]);
});

test('scatter points and both line ends render at the specified pixel diameter', async () => {
  for (const type of ['point', 'line']) {
    const run = withData({ browserRenderer: true });
    run(`state.chartType = "${type}"`);
    for (const side of ['left', 'right']) run(`state.style.endMarkers.${side}.marker = true`);
    for (const diameter of [10, 7]) {
      if (diameter !== 10) {
        run(`state.style.pointDiameter = ${diameter}`);
        for (const side of ['left', 'right']) run(`state.style.endMarkers.${side}.markerSize = ${diameter}`);
      }
      const view = new vega.View(vega.parse(run('compileChartVegaSpec()')), { renderer: 'none' });
      try {
        const svg = await view.toSVG();
        const radii = [...svg.matchAll(/<path[^>]* d="M([\d.]+),0A/g)].map(match => Number(match[1]));
        assert.deepEqual(radii, Array(type === 'point' ? 3 : 2).fill(diameter / 2));
      } finally {
        view.finalize();
      }
    }
  }
});

test('legacy point sizes convert to pixel diameters only once', () => {
  const run = editor();
  const style = run('projectState({style:{pointSize:70}}).style');
  assert.equal(style.pointDiameter, Math.sqrt(70));
  assert.ok(!('pointSize' in style));
  assert.equal(run(`projectState({style:${JSON.stringify(style)}}).style.pointDiameter`), style.pointDiameter);
  assert.equal(run('mergeStyle(defaultState().style, {pointDiameter:11, pointSize:70}).pointDiameter'), 11);
});

test('the built-in Antiqua style matches the standalone template', () => {
  const run = editor();
  const template = JSON.parse(readFileSync(new URL('templates/antiqua.json', skillAssets), 'utf8'));
  assert.deepEqual(run('normalizeStyleFonts(mergeStyle(defaultState().style, BUILTIN_TEMPLATES.antiqua.style))'), template.style);
});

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

test('CSV matrices flatten multilevel headers without losing blanks, zeroes or quoted cells', () => {
  const run = editor();
  const text = '\uFEFF;;2025;;2026;\r\nРегион;Город;I;II;I;II\r\n'
    + 'Север;"А; Б";1,5;0;;2\r\n;"В\r\nГ";3;4;5;6\r\nЮг;;7;8;9;10';
  const result = run(`(() => {
    i18nSetLang("ru");
    state.dataLocale = "ru-RU";
    const matrix = csvParser.readMatrix(${JSON.stringify(text)});
    const dims = { headerRows: 2, headerColumns: 2 };
    const result = csvParser.flattenMatrix(matrix, dims);
    const preview = csvParser.flattenMatrix(matrix, { ...dims, limit: 5 });
    const csv = CsvParser.stringify(result.rows, { delimiter: matrix.delimiter });
    return { ...result, preview, parsed: parseCsvText(csv).rows, delimiter: matrix.delimiter };
  })()`);
  assert.equal(result.delimiter, ';');
  assert.equal(result.rowCount, 12);
  const sourceColumns = ['Регион', 'Город', 'Столбец 1', 'Столбец 2', 'Значение'];
  assert.deepEqual(result.columns, ['Регион', 'Город', 'Столбец 1', 'Столбец 2', 'Заголовок строки', 'Заголовок столбца', 'Значение']);
  assert.deepEqual(result.fields, { row: 'Заголовок строки', column: 'Заголовок столбца', value: 'Значение' });
  assert.deepEqual(result.preview.rows, result.rows.slice(0, 5));
  const sourceValues = row => sourceColumns.map(column => row[column]);
  assert.deepEqual(result.parsed.slice(0, 3).map(sourceValues), [
    ['Север', 'А; Б', 2025, 'I', 1.5], ['Север', 'А; Б', 2025, 'II', 0], ['Север', 'А; Б', 2026, 'I', '']
  ]);
  assert.deepEqual(sourceValues(result.parsed[4]), ['Север', 'В\r\nГ', 2025, 'I', 3]);
  assert.deepEqual(sourceValues(result.parsed[8]), ['Юг', '', 2025, 'I', 7]);
});

test('flattening validates its dimensions and keeps output field names unique', () => {
  const run = editor();
  const matrix = 'Value,Column,A\nx,y,2';
  assert.throws(() => run(`csvParser.flattenMatrix(csvParser.readMatrix(${JSON.stringify(matrix)}), {headerRows: 2, headerColumns: 2})`),
    /Leave at least one row and one column/);
  const result = run(`csvParser.flattenMatrix(csvParser.readMatrix(${JSON.stringify(matrix)}), {headerRows: 1, headerColumns: 2})`);
  assert.deepEqual(result.columns, ['Value', 'Column', 'Column 2', 'Value 2']);
  assert.deepEqual(result.rows, [{ Value: 'x', Column: 'y', 'Column 2': 'A', 'Value 2': '2' }]);
});

test('the billionaire preview retains its wide source and can be unpivoted into 100 records', () => {
  const run = editor();
  const source = readFileSync(new URL('../Examples/billionaire-income-demo.csv', import.meta.url), 'utf8');
  assert.equal(run('BILLIONAIRE_CSV'), source.replace(/\r\n/g, '\n').trimEnd());
  const { widths, rowCount, rows, preview, parsedSource, previewFields, fields, timeAxis } = run(`(() => {
    state.dataset = BILLIONAIRE_DATASET;
    state.chartType = "line";
    const preview = currentValues();
    const previewFields = autoMapFields(columns());
    const parsedSource = parseCsvText(billionaireExampleCsv("en")).rows;
    const matrix = csvParser.readMatrix(billionaireExampleCsv("en"));
    const result = csvParser.flattenMatrix(matrix, {
      headerRows: 1, headerColumns: 1, columnName: "Billionaire", valueName: "Income, millions of wrappers"
    });
    const data = CsvParser.stringify(result.rows, { delimiter: matrix.delimiter });
    state.csvValues = parseCsvText(data).rows;
    state.dataset = "__csv__";
    state.chartType = "line";
    state.fields = { x: result.fields.row, y: result.fields.value, series: result.fields.column };
    const { field, type, scale } = encodingDef().x;
    return {
      ...result, widths: matrix.records.map(row => row.length), rows: state.csvValues,
      preview, parsedSource, previewFields,
      timeAxis: { field, type, scale: scale.type, dates: axisCategories(field) }
    };
  })()`);
  assert.deepEqual(widths, Array(11).fill(11));
  assert.equal(preview.length, 10);
  assert.ok(preview.every(row => Object.keys(row).length === 11));
  assert.deepEqual(preview, parsedSource);
  assert.deepEqual(previewFields, { x: 'Date', y: 'Vera Prokrastinova', series: '', pointLabel: '' });
  assert.equal(rowCount, 100);
  assert.equal(rows.length, 100);
  assert.deepEqual(fields, { row: 'Date', column: 'Billionaire', value: 'Income, millions of wrappers' });
  assert.equal(new Set(rows.map(row => JSON.stringify([row[fields.row], row[fields.column]]))).size, 100);
  assert.equal(new Set(rows.map(row => row.Billionaire)).size, 10);
  assert.deepEqual(rows.at(-1), {
    Date: '2026-10-01', Billionaire: 'Grigory Soglasov', 'Income, millions of wrappers': 120
  });
  assert.equal(rows.find(row => row.Date === '2026-03-01' && row.Billionaire === 'Alisa Kroshkina')[fields.value], 3.14);
  assert.ok(rows.filter(row => row.Billionaire === 'Fyodor Nosochkin').every(row => row[fields.value] % 2 === 0));
  assert.deepEqual(timeAxis, {
    field: 'Date', type: 'temporal', scale: 'utc',
    dates: Array.from({ length: 10 }, (_, i) => `2026-${String(i + 1).padStart(2, '0')}-01`)
  });
});

test('matrix chart fields distinguish repeated headers and headers equivalent after parsing', () => {
  const run = editor();
  const result = run(`(() => {
    const csv = "Category;01;1\\nA;1;2\\nA;3;4";
    const flat = csvParser.flattenMatrix(csvParser.readMatrix(csv), { headerRows: 1, headerColumns: 1 });
    const parsed = parseCsvText(CsvParser.stringify(flat.rows, { delimiter: ";" }));
    return { fields: flat.fields, rows: parsed.rows };
  })()`);
  assert.deepEqual(result.fields, { row: 'Row header', column: 'Column header', value: 'Value' });
  const pairs = result.rows.map(row => [row['Row header'], row['Column header']]);
  assert.equal(new Set(pairs.map(pair => JSON.stringify(pair))).size, 4);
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

test('Star Wars 2 follows Star Wars 1 and keeps its own styling in both languages', () => {
  const run = editor();
  assert.deepEqual(run('Object.keys(EXAMPLE_PROJECTS)').slice(0, 3), ['starWars', 'starWars2', 'starWars3']);
  for (const [lang, name, subtitle, locale] of [
    ['ru', 'Звёздные войны 2', 'Средние оценки пользователей IMDb для эпизодов I–IX', 'ru-RU'],
    ['en', 'Star Wars 2', 'Average IMDb user ratings for Episodes I–IX', 'en-US']
  ]) {
    run(`(i18nSetLang("${lang}"), true)`);
    const project = run('exampleProjectState("starWars2")');
    assert.equal(run(`SAMPLES_BY_LANG.${lang}.starWars2.name`), name);
    assert.deepEqual(run(`SAMPLES_BY_LANG.${lang}.starWars2.values`), run(`SAMPLES_BY_LANG.${lang}.starWars.values`));
    assert.equal(project.texts.subtitle, subtitle);
    assert.equal(project.dataLocale, locale);
    assert.equal(project.style.markColor, '#000000');
    assert.equal(project.style.valueLabels.show, true);
    assert.equal(project.style.axes.y.labels.show, false);
    assert.equal(run('starterProjectState().dataset'), 'starWars');
  }
});

test('Star Wars 3 localizes the trilogies and keeps its date range in both languages', () => {
  const run = editor();
  for (const [lang, name, trilogies] of [
    ['ru', 'Звёздные войны 3', ['Преквелы', 'Оригинальная трилогия', 'Сиквелы']],
    ['en', 'Star Wars 3', ['Prequel', 'Original Trilogy', 'Sequel']]
  ]) {
    run(`(i18nSetLang("${lang}"), SAMPLES = SAMPLES_BY_LANG.${lang}, state = exampleProjectState("starWars3"), true)`);
    assert.equal(run('SAMPLES.starWars3.name'), name);
    assert.equal(run('state.chartType'), 'line');
    assert.equal(run('encodingDef().x.type'), 'temporal');
    assert.deepEqual(run('seriesOrder(state.fields.series)'), trilogies);
    assert.deepEqual(run('currentValues().map(({ "Release Date": date, Rating, Episode }) => [date, Rating, Episode])'),
      run('SAMPLES.starWars.values.map(({ "Release Date": date, Rating, Episode }) => [date, Rating, Episode])'));
    assert.deepEqual(run('timeAxisBounds(state.style.axes.x.range)'), {
      start: Date.UTC(1976, 0, 1), end: Date.UTC(2026, 0, 1), invalidStart: false, invalidEnd: false, reversed: false
    });
  }
});

test('Game of Thrones examples follow Star Wars and localize episode labels', () => {
  const run = editor();
  assert.deepEqual(run('Object.keys(EXAMPLE_PROJECTS)').slice(2, 8),
    ['starWars3', 'gameOfThrones1', 'gameOfThrones2', 'gameOfThrones3', 'gameOfThrones4', 'gameOfThrones5']);
  for (const [number, chartType, x, y] of [
    [1, 'heatmap', 'episode', 'rating'],
    [2, 'heatmap', 'episode', 'votes'],
    [3, 'point', 'votes', 'rating'],
    [4, 'line', 'air_date', 'rating'],
    [5, 'line', 'episode', 'rating']
  ]) {
    const { ru, en } = run(`EXAMPLE_PROJECTS.gameOfThrones${number}`);
    assert.deepEqual([ru.name, en.name], [`Игра престолов ${number}`, `Game of Thrones ${number}`]);
    assert.deepEqual([ru.state.chartType, ru.state.fields.x, ru.state.fields.y], [chartType, x, y]);
    assert.equal(ru.state.csvValues.length, 73);
    assert.deepEqual(en.state.csvValues, ru.state.csvValues);
    assert.equal(ru.state.csvValues[0][ru.state.fields.pointLabel], 'Зима близко');
    assert.equal(en.state.csvValues[0][en.state.fields.pointLabel], 'Winter Is Coming');
    assert.equal(en.state.texts.footerSources, 'Source: IMDb');
  }
  for (const lang of ['ru', 'en']) {
    const timeline = run(`(i18nSetLang("${lang}"), SAMPLES = SAMPLES_BY_LANG.${lang}, state = exampleProjectState("gameOfThrones4"))`);
    assert.equal(timeline.fields.series, 'season');
    assert.equal(run('encodingDef().x.type'), 'temporal');
    assert.deepEqual(run('timeAxisBounds(state.style.axes.x.range)'), {
      start: Date.UTC(2011, 0, 1), end: Date.UTC(2020, 0, 1), invalidStart: false, invalidEnd: false, reversed: false
    });
    assert.deepEqual(run('encodingDef().x.axis.values'),
      Array.from({ length: 10 }, (_, index) => Date.UTC(2011 + index, 0, 1)));
  }
});

test('Game of Thrones 5 groups all episodes by season and translates untouched facet titles', () => {
  const run = editor();
  for (const [lang, other, title, translated, axis] of [
    ['ru', 'en', 'Сезон 8', 'Season 8', 'Номер серии'],
    ['en', 'ru', 'Season 8', 'Сезон 8', 'Episode number']
  ]) {
    const project = run(`(i18nSetLang("${lang}"), SAMPLES = SAMPLES_BY_LANG.${lang}, state = exampleProjectState("gameOfThrones5"))`);
    assert.equal(project.texts.axisTitleX, axis);
    assert.equal(project.style.facets.columns, 3);
    assert.equal(project.style.endMarkers.right.marker, true);
    assert.deepEqual(run('Array.from(facetGrid(currentValues(), state.facets, state.style.facets).groups.values(), rows => rows.length)'),
      [10, 10, 10, 10, 10, 10, 7, 6]);
    assert.equal(run('facetTitle(state.facets, "column", 8)'), title);
    const remap = `remapSampleTermsInState("${other}", EXAMPLE_PROJECTS.gameOfThrones5.terms)`;
    assert.equal(run(`(${remap}, facetTitle(state.facets, "column", 8))`), translated);
    assert.equal(run(`(state.facets.columnFormat = "S{value}", ${remap}, facetTitle(state.facets, "column", 8))`), 'S8');
  }
});

test('the three other line examples keep their data and localize chart labels and fields', () => {
  const run = editor();
  for (const [id, ruName, enName, count, ruValueField, enValueField] of [
    ['russiaInflation', 'Инфляция в России', 'Russia Inflation', 84, 'Инфляция за год', 'Year-over-year inflation'],
    ['usTradeDeficit', 'Торговый дефицит США', 'U.S. Trade Deficit', 418, 'BOPGSTB', 'BOPGSTB'],
    ['larryEllison', 'Ларри Эллисон', 'Larry Ellison', 129, 'net_worth_usd_billions', 'net_worth_usd_billions']
  ]) {
    const variants = run(`EXAMPLE_PROJECTS["${id}"]`);
    assert.deepEqual([variants.ru.name, variants.en.name], [ruName, enName]);
    assert.equal(variants.ru.state.csvValues.length, count);
    assert.deepEqual(variants.en.state.csvValues.map(row => row[enValueField]),
      variants.ru.state.csvValues.map(row => row[ruValueField]));
    assert.match(variants.en.state.texts.title, /^[A-Z]/);
    assert.match(variants.en.state.texts.footerSources, /^Source:/);
    const spec = run(`(() => {
      state = exampleProjectState("${id}");
      plotW = 400; plotH = 300; frameContentW = 400;
      return buildSpec();
    })()`);
    assert.equal(spec.data.values.length, count);
    assert.equal(run('state.dataLocale'), 'en-US');
    assert.equal(run('encodingDef().y.field'), enValueField);
    assert.equal(run('encodingDef().x.type'), 'temporal');
  }
  assert.equal(run('SAMPLES_BY_LANG.en.russiaInflation.values[0].Month'), 'January');
  assert.equal(run('EXAMPLE_PROJECTS.russiaInflation.en.state.style.axes.y.referenceLines.custom[0].label'), '4% target');
  assert.equal(run('EXAMPLE_PROJECTS.usTradeDeficit.en.state.style.axes.x.range.start'), '2000-01-01');
  assert.equal(run('EXAMPLE_PROJECTS.larryEllison.en.state.style.endMarkers.value.numberFormat.suffix'), ' bn');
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

test('line charts break or connect at a blank without moving a real zero', async () => {
  const run = withData({ browserRenderer: true });
  run(`(() => {
    state.fields = { x: "x", y: "y", series: "" };
    state.csvValues = [
      { x: 1, y: 2 }, { x: 2, y: 0 }, { x: 3, y: "" },
      { x: 4, y: " " }, { x: 5, y: 3 }, { x: 6, y: 5 }
    ];
    return true;
  })()`);
  for (const type of ['line', 'lineStepBefore', 'lineStepAfter']) {
    for (const [mode, segments] of [['gap', 2], ['connect', 1]]) {
      const spec = run(`(state.chartType = "${type}", state.lineMissingValues = "${mode}", buildSpec())`);
      assert.deepEqual(spec.data.values.map(row => row.y), [2, 0, null, null, 3, 5]);
      const view = new vega.View(vega.parse(vegaLite.compile(spec).spec), { renderer: 'none' });
      try {
        const path = (await view.toSVG()).match(/aria-roledescription="line mark"[^>]*\sd="([^"]+)"/)?.[1];
        assert.ok(path, `${type} ${mode}`);
        assert.equal((path.match(/M/g) || []).length, segments, `${type} ${mode}`);
      } finally {
        view.finalize();
      }
    }
  }
  assert.deepEqual(run('currentValues().map(row => row.y)'), [2, 0, '', ' ', 3, 5]);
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

test('tick label alignment persists separately for X and Y and leaves old axes on auto', () => {
  const run = withData();
  const old = run('projectState({style:{text:{}, axes:{x:{labels:{skip:1}}, y:{labels:{align:"invalid"}}}}}).style.axes');
  assert.deepEqual([old.x.labels.align, old.y.labels.align], ['auto', 'auto']);
  const defaultAxes = run('encodingDef()');
  for (const ch of ['x', 'y']) {
    assert.ok(!('labelAlign' in defaultAxes[ch].axis));
    assert.ok(!('labelFlush' in defaultAxes[ch].axis));
  }
  const saved = run(`(() => {
    state.style.axes.x.labels.align = "right";
    state.style.axes.y.labels.align = "left";
    return projectState(cloneState(state)).style.axes;
  })()`);
  assert.deepEqual([saved.x.labels.align, saved.y.labels.align], ['right', 'left']);
});

test('only visible, formatted date categories determine the Y label column width', () => {
  const run = withData({ browserRenderer: true });
  const axis = run(`(() => {
    state.chartType = "lollipopH";
    state.csvValues = ["2026-05-01", "2026-09-01", "2026-06-01"].map((date, i) => ({Год:date, Значение:i}));
    state.dataLocale = "en-US";
    Object.assign(state.style.axes.y.labels, { align:"left", skip:1, timeFormat:"custom", customTimeFormat:"%B" });
    return encodingDef().y.axis;
  })()`);
  assert.deepEqual(axis.values, ['2026-05-01', '2026-06-01']);
  const style = run('state.style.text.axisLabelY');
  assert.equal(axis.labelPadding, 5 + vega.textMetrics.width({ fontSize:style.size }, 'June'));
});

test('formatted tick labels keep the gap on both sides of each axis after rotation', () => {
  const run = withData({ browserRenderer: true });
  for (const [channel, position, angle, align] of [
    ['y', 'left', 0, 'left'], ['y', 'right', 0, 'center'],
    ['x', 'bottom', 90, 'right'], ['x', 'top', -90, 'center']
  ]) {
    const horizontal = channel === 'x';
    const spec = run(`(() => {
      state.chartType = "${horizontal ? 'barh' : 'bar'}";
      const axis = state.style.axes.${channel};
      axis.position = "${position}";
      Object.assign(axis.labels, { angle:${angle}, align:"${align}", padding:7 });
      Object.assign(axis.labels.numberFormat, { preset:"fixed1", suffix:" kg" });
      return compileChartVegaSpec();
    })()`);
    const view = new vega.View(vega.parse(spec), { renderer: 'none' });
    try {
      view.run();
      const labels = view.scenegraph().root.items[0].items.filter(mark => mark.role === 'axis')
        .flatMap(axis => axis.items[0].items).find(mark => mark.role === 'axis-label' && mark.items[0].text.endsWith(' kg'));
      assert.ok(labels.items.every(label => label.align === align));
      const { x1, x2, y1, y2 } = labels.bounds;
      const gap = { left:-x2, right:x1, top:-y2, bottom:y1 }[position];
      assert.ok(Math.abs(gap - 12) < 0.01, `${position}: ${gap}`);
    } finally {
      view.finalize();
    }
  }
});

test('Y titles stay inside the selected edge on either side of numeric and category scales', () => {
  const run = withData({ browserRenderer: true });
  run('state.texts.axisTitleY = "Y title"');
  for (const type of ['bar', 'barh']) {
    for (const side of ['left', 'right']) {
      for (const align of ['top', 'center', 'bottom']) {
        run(`(state.chartType = "${type}", state.style.axes.y.position = "${side}", state.style.axes.y.title.align = "${align}")`);
        const view = new vega.View(vega.parse(run('compileChartVegaSpec()')), { renderer: 'none' });
        try {
          view.run();
          const axes = view.scenegraph().root.items[0].items.filter(mark => mark.role === 'axis');
          const title = axes.flatMap(axis => axis.items[0].items)
            .find(mark => mark.role === 'axis-title' && mark.items[0].text === 'Y title');
          const { y1, y2 } = title.bounds;
          const height = view.signal('height');
          const offset = align === 'top' ? y1 : align === 'bottom' ? height - y2 : (height - y1 - y2) / 2;
          assert.ok(Math.abs(offset) < 0.01, `${type} ${side} ${align}: ${offset}`);
        } finally {
          view.finalize();
        }
      }
    }
  }
});

test('shared Y titles respect saved alignment and default to centered in older projects', () => {
  const run = withData();
  assert.equal(run('projectState({style:{text:{}, axes:{y:{title:{gap:8}}}}}).style.axes.y.title.align'), 'center');
  const positions = run(`(() => {
    _measureCtx.measureText = text => ({ width: text.length * 8 });
    state.texts.axisTitleY = "Y title";
    state.facets = { ...facetDefaults(), mode: "wrap", column: "Год" };
    Object.assign(state.style.facets, { yTitle: "shared", showTitles: false });
    state.style.axes.y.position = "right";
    const grid = facetGrid(currentValues(), state.facets, state.style.facets);
    return ["top", "center", "bottom"].map(align => {
      state.style.axes.y.title.align = align;
      state.style = projectState(cloneState(state)).style;
      const { y, align: anchor } = facetLayout(grid, 420, 310).headings[0].encode.update;
      return [y.value, anchor.value];
    });
  })()`);
  assert.deepEqual(positions, [[0, 'right'], [155, 'center'], [310, 'left']]);
});

test('resetting axis titles uses the fields plotted on the visual axes', () => {
  const run = withData();
  run(`(() => {
    state.csvValues = state.csvValues.map((row, i) => ({...row, Region: "Region " + i}));
    state.fields.series = "Region";
    state.fields.pointSwapAxes = true;
    state.texts.legendTitle = "Мой заголовок легенды";
    return true;
  })()`);
  for (const [type, x, y] of [
    ['line', 'Год', 'Значение'],
    ['barh', 'Значение', 'Год'],
    ['point', 'Значение', 'Год'],
    ['heatmap', 'Год', 'Region']
  ]) {
    assert.deepEqual(run(`(() => {
      state.chartType = "${type}";
      Object.assign(state.texts, { axisTitleX: "Свой X", axisTitleY: "Свой Y" });
      syncAxisTitlesFromFields(false);
      return [state.texts.axisTitleX, state.texts.axisTitleY, state.texts.legendTitle];
    })()`), [x, y, 'Мой заголовок легенды']);
  }
});

test('changing chart orientation moves titles and reference lines together with the plotted fields', () => {
  const run = withData();
  run(`(() => {
    state.chartType = "bar";
    state.texts.axisTitleX = "Период";
    state.texts.axisTitleY = "Объём";
    state.style.axes.x.referenceLines.custom = [{ value: 2020, label: "Граница периода" }];
    Object.assign(state.style.axes.y.referenceLines, {
      zero: true, opacity: 0.3, labelPosition: "leftTop",
      custom: [{ value: 12.5, label: "Цель" }, { value: 40, label: "Порог" }]
    });
    state.style.text.referenceLabelY.color = "#a12b44";
    const controls = {
      axisTitleX: { addEventListener() {} },
      axisTitleY: { addEventListener() {} },
      chartType: { tagName: "SELECT", addEventListener(event, listener) { this.change = listener; } }
    };
    document.getElementById = id => controls[id] ?? null;
    syncChartTypeUI = () => {};
    render = () => {};
    bindControls();
    globalThis.selectChartType = type => {
      controls.chartType.value = type;
      controls.chartType.change();
      const { x, y } = encodingDef();
      return [[x.field, x.title], [y.field, y.title], [controls.axisTitleX.value, controls.axisTitleY.value]];
    };
    return true;
  })()`);
  const horizontal = [['Значение', 'Объём'], ['Год', 'Период'], ['Объём', 'Период']];
  for (const type of ['barh', 'barhStack', 'barhStackNorm', 'lollipopH']) {
    assert.deepEqual(run(`selectChartType("${type}")`), horizontal);
  }
  const horizontalRefs = run('referenceLineLayers(encodingDef())');
  assert.equal(horizontalRefs.rules[0].encoding.y2.value, 'height');
  assert.equal(horizontalRefs.rules[0].mark.opacity, 0.3);
  assert.equal(horizontalRefs.labels[0].mark.color, '#a12b44');
  assert.deepEqual(horizontalRefs.rules[0].data.values.map(({ value, label }) => [value, label]), [
    [40, 'Порог'], [12.5, 'Цель'], [0, undefined]
  ]);
  assert.equal(run('state.style.axes.x.referenceLines.labelPosition'), 'leftTop');
  assert.deepEqual(run('state.style.axes.y.referenceLines.custom'), [{ value: 2020, label: 'Граница периода' }]);
  run('(state.texts.axisTitleY = "", state.style.axes.x.referenceLines.custom[1].label = "Новый порог")');
  assert.deepEqual(run('selectChartType("lollipop")'), [['Год', null], ['Значение', 'Объём'], ['', 'Объём']]);
  const verticalRefs = run('referenceLineLayers(encodingDef())');
  assert.equal(verticalRefs.rules[0].encoding.x2.value, 'width');
  assert.deepEqual(verticalRefs.rules[0].data.values.map(({ value, label }) => [value, label]), [
    [40, 'Новый порог'], [12.5, 'Цель'], [0, undefined]
  ]);
  assert.deepEqual(run('state.style.axes.x.referenceLines.custom'), [{ value: 2020, label: 'Граница периода' }]);
  assert.deepEqual(run('selectChartType("line")'), [['Год', null], ['Значение', 'Объём'], ['', 'Объём']]);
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
          assert.deepEqual(layers.map(l => l.mark.type), [marker && 'point', label && 'text', label && 'text'].filter(Boolean));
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
  assert.equal(run('hasEndLabels()'), true);
  const labels = run('endMarkerLayers().filter(layer => layer.mark.type === "text")');
  assert.deepEqual(labels.map(layer => JSON.parse(layer.transform.at(-1).calculate)), ['Значение', 'Значение']);
});

test('only single-series charts apply custom end label text for each end', async () => {
  const run = withData({ browserRenderer: true });
  const spec = run(`(() => {
    state.chartType = "line";
    state.csvValues = [
      { x: 1, y: 11, series: "North" }, { x: 2, y: 21, series: "North" }
    ];
    state.fields = { x: "x", y: "y", series: "series" };
    const em = state.style.endMarkers;
    em.left.label = em.right.label = true;
    em.left.labelOverrides = [{ series: "North", value: "Start" }];
    em.right.labelOverrides = [{ series: "North", name: 'North "A"', value: "21 < 25" }];
    em.value.numberFormat.suffix = " units";
    state.style = migrateStyle(cloneState(state.style));
    return buildSpec();
  })()`);
  const view = new vega.View(vega.parse(vegaLite.compile(spec).spec), { renderer: 'none' });
  try {
    const svg = await view.toSVG();
    for (const label of ['North', 'North "A"', 'Start', '21 &lt; 25']) {
      assert.ok(svg.includes(`>${label}<`), label);
    }
    assert.doesNotMatch(svg, />(11|21) units</);
  } finally {
    view.finalize();
  }
  const multiSpec = run(`(() => {
    state.csvValues.push({ x: 1, y: 13, series: "South" }, { x: 2, y: 23, series: "South" });
    return buildSpec();
  })()`);
  const multiView = new vega.View(vega.parse(vegaLite.compile(multiSpec).spec), { renderer: 'none' });
  try {
    const svg = await multiView.toSVG();
    assert.doesNotMatch(svg, />(North "A"|Start|21 &lt; 25)</);
    for (const label of ['North', 'South', '11 units', '13 units', '21 units', '23 units']) {
      assert.ok(svg.includes(`>${label}<`), label);
    }
  } finally {
    multiView.finalize();
  }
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
    const filters = label.transform.filter(t => t.filter?.startsWith('datum["Значение"]')).map(t => t.filter).join(' && ');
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

test('SVG embedding uses the same encoded font path as the preview', async () => {
  const run = withData();
  const result = await run.async(`(async () => {
    const [font] = normalizeManifest([{ family: "Local Font", file: "Local Font Bold.otf" }]);
    LOCAL_FONT_FACE_LIST.push({ family: font.family, ...font.faces[0], format: "opentype" });
    let requested;
    fetchAsDataUri = async url => { requested = url; return "data:font/otf;base64,QQ=="; };
    const css = await localFontFaceCssForExport("'Local Font', sans-serif");
    return { requested, css };
  })()`);
  assert.equal(result.requested, './Fonts/Local%20Font%20Bold.otf');
  assert.match(result.css, /data:font\/otf;base64,QQ==/);
});

test('simplified SVG maps the plot viewBox to the slot and separates paint opacity', () => {
  const run = withData();
  assert.deepEqual(run('svgPlotPlacement(30, 111, 580, 452, [0, 0, 580, 452])'), { x: 30, y: 111, scale: 1 });
  assert.deepEqual(run('svgPlotPlacement(30, 100, 400, 180, [10, 5, 100, 60])'), { x: 50, y: 85, scale: 3 });
  assert.deepEqual(run('svgPlotPlacement(10, 20, 200, 200, [0, 0, 400, 200])'), { x: 10, y: 70, scale: 0.5 });
  const paints = run(`(() => {
    const attrs = { stroke: 'rgba(0,0,0,0.1)', fill: 'rgba(251, 20, 0, 0.5)', 'fill-opacity': '0.5',
      'stop-color': 'transparent', opacity: '0.7' };
    const el = { getAttribute: name => attrs[name], setAttribute: (name, value) => attrs[name] = String(value) };
    for (const attr of ['stroke', 'fill', 'stop-color']) simplifySvgPaint(el, attr);
    return attrs;
  })()`);
  assert.deepEqual(paints, { stroke: '#000000', 'stroke-opacity': '0.1', fill: '#fb1400', 'fill-opacity': '0.25',
    'stop-color': '#000000', 'stop-opacity': '0', opacity: '0.7' });
});

test('SVG export remembers font embedding and preserves editable text when disabled', async () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<input\b(?=[^>]*\bid="svgEmbedFonts")(?=[^>]*\bchecked\b)[^>]*>/);
  assert.match(html, /<input\b(?=[^>]*\bid="svgSimplify")(?![^>]*\bchecked\b)[^>]*>/);
  const run = withData();
  const source = '<svg><text font-family="Example">Название</text></svg>';
  const result = await run.async(`(async () => {
    const saved = new Map(), downloads = [], states = [];
    globalThis.localStorage = {
      getItem: key => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, String(value))
    };
    const controls = {};
    document.querySelector = id => controls[id] ??= {
      checked: true, addEventListener(event, listener) { this[event] = listener; }
    };
    currentView = {};
    prepareExportLayout = async () => ({});
    buildExportFrameSvg = async () => ${JSON.stringify(source)};
    simplifyExportSvg = svg => svg.replace('<svg>', '<svg id="simple">');
    ensureSpecFonts = async () => {};
    buildSvgEmbeddedFontCss = async () => '@font-face{font-family:Example;src:url(data:font/woff2;base64,QQ==)}';
    downloadBlob = svg => downloads.push(svg);
    render = () => {};
    bindActions();
    await $('#svg').click();
    const toggle = $('#svgEmbedFonts');
    const simple = $('#svgSimplify');
    const record = () => states.push([simple.checked, toggle.checked, toggle.disabled]);
    record();
    simple.checked = true;
    simple.change();
    record();
    await $('#svg').click();
    bindActions();
    record();
    simple.checked = false;
    simple.change();
    record();
    toggle.checked = false;
    toggle.change({ target: toggle });
    simple.checked = true;
    simple.change();
    simple.checked = false;
    simple.change();
    record();
    toggle.checked = true;
    bindActions();
    await $('#svg').click();
    return { checked: toggle.checked, downloads, states };
  })()`);
  assert.deepEqual(result.states, [
    [false, true, false], [true, false, true], [true, false, true], [false, true, false], [false, false, false]
  ]);
  assert.match(result.downloads[0], /@font-face/);
  assert.equal(result.checked, false);
  assert.equal(result.downloads[1], source.replace('<svg>', '<svg id="simple">'));
  assert.equal(result.downloads[2], source);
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
    [10, 'Max.'], [5, 'Mean'], [4, 'Med.'], [0, 'Min.']
  ]);
  assert.deepEqual(layers.rules[1].data.values.map(({ value, name }) => [value, name]), [
    [12, 'Max.'], [6, 'Mean'], [5.5, 'Med.']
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
    state.style.axes.x.referenceLines.custom = [{ value: 100, label: "A" }, { value: 101, label: "B" }];
    state.style.axes.y.referenceLines.custom = [{ value: 15.7, label: "A" }, { value: 15.8, label: "B" }];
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
    const top = position.endsWith('Top');
    const bottom = position.endsWith('Bottom');
    assert.deepEqual(x.encoding.y.value, top ? 5 : { expr: bottom ? 'height - 5' : 'height / 2' });
    assert.equal(y.encoding.y.field, 'value');
    assert.equal(y.mark.dy, top ? -5 : bottom ? 5 : 0);
    if (position === 'leftSide') assert.ok(y.mark.dx < -5);
  }
});

test('custom numeric reference lines extend automatic bounds and label the selected values', async () => {
  const run = withData({ browserRenderer: true });
  const spec = run(`(() => {
    state.chartType = "barh";
    const axis = state.style.axes.x;
    axis.referenceLines.zero = true;
    axis.referenceLines.custom = [
      { value: -7.5, label: "" }, { value: 0, label: "Baseline" },
      { value: 50, label: 'Goal "A" & B' }, { value: null, label: "Draft" }
    ];
    axis.labels.numberFormat.suffix = " kg";
    state.style = migrateStyle(cloneState(state.style));
    return buildSpec();
  })()`);
  const [min, max] = run('encodingDef().x.scale.domain');
  assert.ok(min <= -7.5 && max >= 50);
  const view = new vega.View(vega.parse(vegaLite.compile(spec).spec), { renderer: 'none' });
  try {
    const svg = await view.toSVG();
    assert.match(svg, />Goal "A" &amp; B</);
    assert.match(svg, />Baseline</);
    assert.match(svg, />[^<]*7\.5 kg</);
    assert.doesNotMatch(svg, />Draft</);
  } finally {
    view.finalize();
  }
  run('Object.assign(state.style.axes.x.range, { min: 0, max: 40 })');
  assert.deepEqual(run('referenceLineLayers(encodingDef()).rules[0].data.values.map(line => line.value)'), [0]);
  run('(state.chartType = "barhStackNorm", state.style.axes.x.range.max = null, state.style.axes.x.referenceLines.showLabels = false)');
  const layers = run('referenceLineLayers(encodingDef())');
  assert.deepEqual(layers.rules[0].data.values.map(line => line.value), [0.5, 0]);
  assert.deepEqual(layers.labels, []);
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
    [Date.parse('2026-12-03'), 'Сред.'], [Date.parse('2026-12-01'), 'Мин.']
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
