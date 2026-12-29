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
    console, Blob, URL,
    ...(browserRenderer ? { vega, vegaLite } : {}),
    document: {
      getElementById: () => null,
      createElement: () => ({ getContext: () => ({}) }),
      addEventListener() {}
    }
  });
  for (const file of ['i18n.js', 'js/csv.js', 'js/histogram.js', 'js/facets.js', 'Examples/star-wars-project.js', 'Examples/extra-projects.js', 'js/canvas-view.js', 'js/export.js', 'js/editor.js']) {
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

test('font buttons offer only the styles available in the bundled family', () => {
  const run = editor();
  const variants = run(`FONT_OPTIONS.map(([font, name]) => {
    const t = {font, weight:400, italic:false};
    return [name, !!nextTextFace(t, "bold"), !!nextTextFace(t, "italic"), isBoldWeight(font, 400)];
  })`);
  for (const [name, bold, italic, regularIsBold] of variants) {
    assert.equal(regularIsBold, false, name);
    assert.equal(bold, !['PT Mono', 'PT Serif Caption'].includes(name), name);
    assert.equal(italic, !['PT Mono', 'PT Sans Caption', 'PT Sans Narrow',
      'Vollkorn SC', 'Roboto Slab', 'Golos Text'].includes(name), name);
  }
});

test('a local italic face without a bold variant disables bold until switching back', () => {
  const run = editor();
  const result = run(`(() => {
    const font = "Example";
    FONT_FACES[font] = [{weight:400,italic:false}, {weight:400,italic:true}, {weight:700,italic:false}];
    const t = {font, weight:400, italic:true};
    const boldItalic = nextTextFace(t, "bold");
    const upright = nextTextFace(t, "italic");
    const bold = nextTextFace({font, ...upright}, "bold");
    return [boldItalic, upright, bold, nextTextFace({font, ...bold}, "bold")];
  })()`);
  assert.deepEqual(result, [null, {weight:400,italic:false}, {weight:700,italic:false}, {weight:400,italic:false}]);
});

test('opacity fields display percentages and clamp edits without changing the stored scale', () => {
  const run = editor();
  const values = run(`(() => {
    const field = {dataset:{type:"opacity"}};
    const display = [0, 0.1, 0.125, 0.55, 1].map(value => {
      setControlValue(field, value);
      return field.value;
    });
    const edits = ["0", "42", "100", "-5", "120", "", "12.5"].map(value => {
      field.value = value;
      return [commitOpacity(field, 0.55), field.value];
    });
    return {display, edits};
  })()`);
  assert.deepEqual(values.display, [0, 10, 12.5, 55, 100]);
  assert.deepEqual(values.edits, [[0,0], [0.42,42], [1,100], [0,0], [1,100], [0.55,55], [0.125,12.5]]);
});

test('saving a project converts both binding types from percent once and leaves other numbers intact', () => {
  const run = withData();
  const values = run(`(() => {
    const grid = {dataset:{path:"docGrid.opacity", type:"opacity"}, value:"35"};
    document.querySelectorAll = () => [
      grid,
      {dataset:{path:"style.plotArea.borderOpacity", type:"opacity"}, value:"10"},
      {dataset:{path:"style.markOpacity", type:"opacity"}, value:"0"},
      {dataset:{path:"style.text.title.size", type:"num"}, value:"34"}
    ];
    const controls = {docGridOpacity:grid, areaOpacity:{value:"72"}, workspaceBgOpacity:{value:"100"}};
    document.getElementById = id => controls[id] ?? null;
    const saved = buildProjectPayload().state;
    return [saved.docGrid.opacity, saved.workspaceBg.opacity, saved.style.areaOpacity,
      saved.style.plotArea.borderOpacity, saved.style.markOpacity, saved.style.text.title.size,
      state.style.markOpacity, grid.value];
  })()`);
  assert.deepEqual(values, [0.35, 1, 0.72, 0.1, 0, 34, 1, "35"]);
});

test('text fields highlight complete special codes and leave facet placeholders and ordinary text alone', () => {
  const run = editor();
  const text = '📊{br}в{nbsp}мае{shy}{zwsp}{nbhy} \\n \\t &Nbsp; {value} {NBSP} {br {nbsp';
  const codes = run(`[...${JSON.stringify(text)}.matchAll(TEXT_CODE_PATTERN)].map(m => m[0])`);
  assert.deepEqual(codes, ['{br}', '{nbsp}', '{shy}', '{zwsp}', '{nbhy}', '\\n', '\\t', '&Nbsp;']);
});

test('text highlights follow typing and project updates independently for each field', () => {
  const run = editor();
  const result = run(`(() => {
    globalThis.Highlight = Set;
    globalThis.CSS = {highlights:new Map()};
    const field = value => ({
      value, addEventListener(event, handler){ this[event] = handler; },
      removeEventListener(event){ delete this[event]; },
      createValueRange(start, end){ return {start, end, field:this}; }
    });
    const title = field("📊{br}Май"), axis = field("В{nbsp}рублях");
    bindTextCodes(title);
    const close = bindTextCodes(axis);
    const codes = () => [...CSS.highlights.get("text-codes")].map(r => r.field.value.slice(r.start, r.end));
    const before = codes();
    title.value = "📊{br";
    title.input();
    const during = codes();
    setControlValue(title, "Санкт{nbhy}Петербург");
    setControlValue(title, title.value);
    const restored = codes();
    close();
    return [before, during, restored, codes(), title.value];
  })()`);
  assert.deepEqual(result, [['{br}', '{nbsp}'], ['{nbsp}'], ['{nbsp}', '{nbhy}'], ['{nbhy}'], 'Санкт{nbhy}Петербург']);
});

test('saving a project with visible spacing codes leaves the live undo snapshot unchanged', () => {
  const run = withData();
  const result = run(`(() => {
    state.texts.title = "Увы,{nbsp}в{nbsp}мае";
    state.style.markColor = "#00AABB";
    const before = JSON.stringify(state);
    document.querySelectorAll = () => [{ dataset:{path:"style.markColor", type:"text"}, value:"#00aabb" }];
    document.getElementById = id => id === "title" ? {value:state.texts.title} : null;
    const saved = buildProjectPayload().state;
    return [saved.texts.title, saved.style.markColor, JSON.stringify(state) === before];
  })()`);
  assert.deepEqual(result, ['Увы,{nbsp}в{nbsp}мае', '#00aabb', true]);
});

test('Alt+arrows only handle panel shortcuts outside editing controls and dialogs', () => {
  const run = editor();
  const result = run(`(() => {
    const calls = [];
    setAllPanelsCollapsed = collapsed => calls.push(collapsed);
    let dialog = false;
    document.querySelector = selector => selector === 'dialog[open]' && dialog;
    function press(overrides = {}) {
      let prevented = false;
      handlePanelShortcut({ key:'ArrowUp', altKey:true, target:{},
        preventDefault() { prevented = true; }, ...overrides });
      return prevented;
    }
    const handled = [press(), press({key:'ArrowDown'}), press({repeat:true})];
    const ignored = [{altKey:false}, {ctrlKey:true}, {shiftKey:true}, {metaKey:true}, {key:'ArrowLeft'},
      {isComposing:true}, {defaultPrevented:true}, {target:{isContentEditable:true}},
      ...['input', 'textarea', 'select'].map(tag => ({target:{closest: list => list.includes(tag)}}))
    ].map(press);
    dialog = true;
    ignored.push(press());
    return {calls, handled, intercepted:ignored.some(Boolean)};
  })()`);
  assert.deepEqual(result, { calls:[true, false], handled:[true, true, true], intercepted:false });
});

test('bulk panel state survives a refresh, keeps the jump menu and allows individual overrides', () => {
  const run = editor();
  const result = run(`(() => {
    const saved = new Map();
    globalThis.localStorage = { getItem:key => saved.get(key), setItem:(key, value) => saved.set(key, value) };
    function panel(left) {
      const aside = {classList:{contains: name => left && name === 'left'}};
      function item(id) {
        return {id, closest:s => s === '.side' ? aside : section, querySelector:() => ({textContent:'Group'}),
          toggleAttribute(k, v) { this.collapsed = v; },
          firstElementChild:{setAttribute(k, v) { this[k] = v; }}};
      }
      const section = item(left ? 'leftSec-data' : 'rightSec-axis-x');
      const jump = item('rightPanelJumpSection'), group = item();
      aside.querySelectorAll = s => s === '.panel-group' ? [group] : left ? [section] : [section, jump];
      return {aside, section, group, jump};
    }
    const left = panel(true), right = panel(false);
    document.querySelectorAll = () => [left.aside, right.aside];
    const states = () => [left.section, left.group, right.section, right.group].map(el => el.collapsed);
    setAllPanelsCollapsed(false);
    const expanded = states();
    setPanelGroupCollapsed(left.group, true);
    setPanelSectionCollapsed(right.section, true);
    for (const p of [left, right]) applyPanelCollapseState(p.aside);
    const mixed = states();
    setAllPanelsCollapsed(true);
    const fresh = panel(false);
    applyPanelCollapseState(fresh.aside);
    return {expanded, mixed, collapsed:states(), keys:saved.size, jump:'collapsed' in right.jump,
      restored:[fresh.section.collapsed, fresh.group.firstElementChild['aria-expanded']]};
  })()`);
  assert.deepEqual(result, { expanded:[false,false,false,false], mixed:[false,true,true,false],
    collapsed:[true,true,true,true], keys:2, jump:false, restored:[true, 'false'] });
});

test('fit to screen centers the document below the toolbar without changing the project', () => {
  const run = editor();
  const result = run(`(() => {
    const nodes = {
      ".content": { clientWidth: 828, clientHeight: 678 },
      ".zoom-controls": { offsetTop: 14, offsetHeight: 36 },
      ".viewport": { style: {} }
    };
    document.querySelector = selector => nodes[selector] || null;
    return [[1600, 400], [200, 1600], [120, 100]].map(([width, height]) => {
      Object.assign(state.size, { width, height });
      const before = JSON.stringify(state);
      zoom = 2; panX = 230; panY = -180;
      fitToScreen();
      const fit = [zoom, panX, panY];
      const unchanged = JSON.stringify(state) === before;
      resetView();
      return { fit, unchanged, reset: [zoom, panX, panY] };
    });
  })()`);
  // The available rectangle is 800 × 600, centered 25 px below the viewport center.
  assert.deepEqual(result.map(r => r.fit), [[0.5, 0, 25], [0.375, 0, 25], [5, 0, 25]]);
  for (const { unchanged, reset } of result) {
    assert.ok(unchanged);
    assert.deepEqual(reset, [1, 0, 0]);
  }
});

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
        .map(({ bounds, items: [{ x, text }] }) => ({ x, text, ...bounds }));
      const links = marks.find(mark => mark.name === "facetGridLinks")?.items
        .map(({ x, x2, y, y2, stroke, strokeWidth }) => ({ x, x2, y, y2, stroke, strokeWidth })) || [];
      return { cells, headings, links, svg: await view.toSVG() };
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

test('facets repeat labels only on the outer edges and hide shared titles with the axis', async () => {
  const render = facetRenderer();
  const single = await render();
  const both = await render('state.style.axes.x.position = state.style.axes.y.position = "both";');
  assert.equal(both.svg.match(/<text\b/g).length, 2 * single.svg.match(/<text\b/g).length);
  assert.equal(both.cells[0].width, both.cells.at(-1).width);
  const mixed = await render(`
    Object.assign(state.texts, { axisTitleX: "Time", axisTitleY: "Sales" });
    Object.assign(state.style.facets, { xTitle: "shared", yTitle: "shared" });
    state.style.axes.y.position = "none";
  `);
  assert.deepEqual(mixed.headings.map(h => h.text), [['Time'], ['Time']]);
  assert.ok(mixed.headings[0].y1 > mixed.cells.at(-1).y2);
  assert.ok(mixed.headings[1].y2 < mixed.cells[0].y1);
});

test('continuous grids use the original layout, stroke and matching lines of adjacent panels', async () => {
  const render = facetRenderer();
  const original = await render();
  assert.deepEqual(original.links, []);
  const joined = await render(`
    Object.assign(state.style.axes.y.grid, { continuous:true, color:"#456789", width:2, opacity:1 });
    state.style.axes.y.position = "right";
  `);
  assert.equal(joined.links.length, 6 * 6);
  assert.ok(joined.links.every(l => l.y === l.y2 && l.x < l.x2 && l.stroke === "#456789" && l.strokeWidth === 2));
  assert.equal(joined.cells[0].width, original.cells[0].width);
  assert.match(joined.svg, /facetGridLinks/);
  const both = await render(`
    Object.assign(state.style.axes.x.grid, { continuous:true, position:"between" });
    state.style.axes.x.position = "top";
    state.csvValues = state.csvValues.slice(0, -2);
    state.style.facets.align = "right";
  `);
  assert.equal(both.links.filter(l => l.x === l.x2).length, 5 * 5);
  assert.equal(both.links.filter(l => l.y === l.y2).length, 5 * 6);
  const hidden = await render('state.style.axes.x.grid.show = state.style.axes.y.grid.show = false;');
  assert.deepEqual(hidden.links, []);
});

test('independent facet grids join only coincident intervals', async () => {
  const { cells, links } = await facetRenderer()(`
    state.chartType = "barh";
    state.csvValues = [2, 4, 3].flatMap((n, group) =>
      Array.from({length:n}, (_, i) => ({x:"item" + i, y:i + 1, group})));
    state.style.facets.yScale = "independent";
    Object.assign(state.style.axes.y.grid, { continuous:true, position:"between", extent:"labels" });
  `);
  assert.equal(links.length, 1);
  assert.ok(Math.abs(links[0].y - cells[0].y - cells[0].height / 2) <= 1);
  assert.ok(links[0].x < cells[1].x && links[0].x2 < cells[2].x);
});

test('vertical grid segments avoid facet headings above or below the plot', async () => {
  for (const position of ['top', 'bottom']) {
    const { headings, links } = await facetRenderer()(`
      state.csvValues = state.csvValues.slice(0, 4);
      Object.assign(state.style.facets, { columns:1, showTitles:true, position:"${position}" });
      state.facets.columnFormat = "Panel {value}";
      state.style.text.facetTitle.align = "center";
      state.style.axes.x.labels.numericTicks = "0;5;10";
      state.style.axes.x.grid.continuous = true;
    `);
    const box = headings[position === 'top' ? 1 : 0];
    assert.equal(links.length, 4);
    const middle = links.filter(l => l.x > box.x1 && l.x < box.x2);
    assert.equal(middle.length, 2);
    assert.ok(middle[0].y2 < box.y1 && middle[1].y > box.y2);
  }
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

// Inspect the rendered Vega scene, after axes, autosizing and mark order are resolved.
function chartScene(run, inspect) {
  const view = new vega.View(vega.parse(run('compileChartVegaSpec()')), { renderer: 'none' });
  try {
    view.run();
    const marks = view.scenegraph().root.items[0].items.filter(m => m.role === 'mark');
    inspect(type => marks.filter(m => m.marktype === type).flatMap(m => m.items), view);
  } finally { view.finalize(); }
}

test('scatter ticks follow the category axis and center on the value and projection', () => {
  const run = withData({ browserRenderer: true });
  run(`(() => {
    state.chartType = "point";
    state.csvValues = [{group:"A",v:4}, {group:"B",v:-2}, {group:"A",v:8}];
    Object.assign(state.style, {pointShape:"tick", pointDiameter:39, markOpacity:0.6});
    state.style.valueLabels.show = true;
    Object.assign(state.style.valueLabels.point, {showName:false, showSeries:false, showX:false, showY:true});
    return true;
  })()`);
  for (const reverse of [false, true]) for (const swap of [false, true]) {
    const horizontal = reverse === swap;
    const [cat, value] = horizontal ? ['x','y'] : ['y','x'];
    const [length, thickness] = horizontal ? ['width','height'] : ['height','width'];
    run(`(state.fields = {x:"${reverse ? 'v' : 'group'}",y:"${reverse ? 'group' : 'v'}",pointSwapAxes:${swap},series:""},
      state.style.pointProjections.${cat}.show = true, state.style.pointProjections.${value}.show = false)`);
    for (const unit of ['percent', 'pixels']) {
      run(`state.style.pointTick = {unit:"${unit}", width:42.5, thickness:3.5}`);
      chartScene(run, (marks, view) => {
        const ticks = marks('rect'), categories = view.scale(cat);
        assert.equal(ticks.length, 3);
        assert.equal(marks('symbol').length, 0);
        const expectedLength = unit === 'pixels' ? 42.5 : 0.425 * categories.step();
        ticks.forEach((tick,i) => {
          assert.equal(tick[thickness], 3.5);
          assert.ok(Math.abs(tick[length] - expectedLength) < 1e-6);
          assert.equal(tick.fillOpacity, 0.6);
          assert.ok(Math.abs(tick[cat] + tick[length]/2 - categories(tick.datum.group) - categories.step()/2) < 1e-6);
          assert.ok(Math.abs(tick[value] + tick[thickness]/2 - view.scale(value)(tick.datum.v)) < 1e-6);
          for (const ch of ['x','y']) assert.ok(Math.abs(marks('rule')[i][ch] - tick[ch] - tick[ch === 'x' ? 'width' : 'height']/2) < 1e-6);
          const label = marks('text')[i];
          assert.ok(label.y + label.dy < tick.y);
        });
      });
    }
  }
});

test('dots and ticks keep literal CSV headers with periods and brackets', () => {
  const run = withData({ browserRenderer:true });
  run('(state.chartType="point", state.fields={x:"Тип [дом]",y:"Цена, тыс. руб.",series:""},' +
    'state.csvValues=[{"Тип [дом]":"A","Цена, тыс. руб.":10},{"Тип [дом]":"B","Цена, тыс. руб.":15}])');
  for (const [shape,mark] of [['circle','symbol'],['tick','rect']]) {
    run('state.style.pointShape="' + shape + '"');
    chartScene(run, marks => {
      const points = marks(mark);
      assert.equal(points.length, 2);
      assert.ok(points[0].x < points[1].x);
      assert.ok(points[0].y > points[1].y);
    });
  }
});

test('numeric scatter ticks use distinct coordinates and change orientation without changing the scales', () => {
  const run = withData({ browserRenderer:true });
  run(`(state.chartType="point", state.style.pointShape="tick", state.fields={x:"x.m",y:"y",series:""},
    state.csvValues=[{"x.m":2,y:10},{"x.m":2,y:15},{"x.m":6,y:25}])`);
  for (const swap of [false,true]) {
    run(`state.fields.pointSwapAxes = ${swap}`);
    chartScene(run, (marks, view) => {
      const length = swap ? 'height' : 'width';
      const tick = marks('rect')[0];
      assert.equal(view.scale('x').type, 'linear');
      assert.equal(view.scale('y').type, 'linear');
      assert.equal(tick[swap ? 'width' : 'height'], 2);
      assert.ok(Math.abs(tick[length] - view[length]() * 0.6 / 2) < 1e-6);
    });
  }
  run('state.chartType="bubble"');
  assert.equal(run('markDef().type'), 'circle');
});

test('scatter shape settings survive project and template loads without changing legacy circles', () => {
  const run = withData();
  const style = run('projectState({style:{pointSize:49}}).style');
  assert.equal(style.pointDiameter, 7);
  assert.equal(style.pointShape, 'circle');
  assert.deepEqual(style.pointTick, {thickness:2,width:60,unit:'percent'});
  const saved = run(`(() => {
    setTemplateState({style:{pointShape:"tick", pointTick:{thickness:1.5, unit:"pixels", width:125}}});
    state.chartType = "point";
    return projectState(JSON.parse(JSON.stringify(state))).style;
  })()`);
  assert.equal(saved.pointShape, 'tick');
  assert.deepEqual(saved.pointTick, {thickness:1.5,width:125,unit:'pixels'});
  assert.deepEqual(run('normalizePointTick({unit:"percent", width:150, thickness:-2})'),
    {unit:'percent', width:100, thickness:0.1});
});

test('the standard template and saved projects keep independent colors for negative bars', () => {
  const run = editor();
  const standard = JSON.parse(readFileSync(new URL('templates/standard.json', skillAssets), 'utf8'));
  for (const style of [standard.style, run('BUILTIN_TEMPLATES.standard.style')]) {
    assert.equal(style.markColor.toLowerCase(), '#129a96');
    assert.equal(style.negativeBars.enabled, true);
    assert.equal(style.negativeBars.color.toLowerCase(), '#e05250');
  }
  const saved = run(`(() => {
    state.chartType = "barhSimple";
    state.style.markColor = "#287574";
    state.style.negativeBars = { enabled:false, color:"#a42b49" };
    const restored = projectState(cloneState(state));
    const legacy = cloneState(state);
    delete legacy.style.negativeBars;
    const migrated = projectState(legacy);
    return { type:restored.chartType, settings:restored.style.negativeBars,
      fill:migrated.style.markColor, fallback:migrated.style.negativeBars };
  })()`);
  assert.equal(saved.type, 'barhSimple');
  assert.equal(saved.settings.enabled, false);
  assert.equal(saved.settings.color.toLowerCase(), '#a42b49');
  assert.equal(saved.fill, '#287574');
  assert.deepEqual(saved.fallback, run('defaultState().style.negativeBars'));
});

for (const type of ['barSimple', 'barhSimple']) {
  test(`${type}: one bar per category, diverging from zero without a series or legend`, () => {
    const run = withData({ browserRenderer:true });
    const horizontal = type === 'barhSimple';
    const [axis, length, category, thickness] = horizontal ? ['x','width','y','height'] : ['y','height','x','width'];
    run(`(() => {
      state.chartType = "${type}";
      state.fields = {x:"store", y:"Δ sales", series:"region"};
      state.csvValues = [-4,0,7].map((n,i) => ({store:"ABC"[i], "Δ sales":n, region:i ? "West" : "East"}));
      Object.assign(state.style, { showLegend:true, markColor:"#187e77", markOpacity:0.6,
        colorMode:"custom", seriesColors:{East:"#aa00ff", West:"#ccff00"} });
      state.style.negativeBars.color = "#c34555";
      Object.assign(state.style.valueLabels, { show:true, position:"center" });
      return true;
    })()`);
    assert.equal(run('seriesField()'), null);
    assert.equal(run('!!showChartLegend()'), false);
    const enc = run('encodingDef()');
    assert.equal(enc[axis].field, 'Δ sales');
    assert.equal(enc[category].field, 'store');
    assert.ok(!enc.xOffset && !enc.yOffset);
    for (const enabled of [true, false]) {
      run(`state.style.negativeBars.enabled = ${enabled}`);
      chartScene(run, (marks, view) => {
        const bars = marks('rect'), values = view.scale(axis), bands = view.scale(category);
        assert.deepEqual(bars.map(b => b.fill), [enabled ? '#c34555' : '#187e77', '#187e77', '#187e77']);
        assert.deepEqual(marks('text').map(t => Number(t.text.replace('−', '-'))), [-4,0,7]);
        for (const bar of bars) {
          const end = values(bar.datum['Δ sales']), zero = values(0);
          assert.equal(bar.fillOpacity, 0.6);
          assert.ok(Math.abs(bar[axis] - Math.min(end, zero)) < 1e-6);
          assert.ok(Math.abs(bar[length] - Math.abs(end - zero)) < 1e-6);
          const center = bands(bar.datum.store) + bands.bandwidth()/2;
          assert.ok(Math.abs(bar[category] + bar[thickness]/2 - center) < 1e-6);
        }
      });
    }
    // Grouped bars keep their series colors even when highlighting is enabled.
    run(`(state.style.negativeBars.enabled = true, state.chartType = "${horizontal ? 'barh' : 'bar'}")`);
    assert.equal(run('seriesField()'), 'region');
    chartScene(run, marks => assert.deepEqual(marks('rect').map(b => b.fill), ['#aa00ff','#ccff00','#ccff00']));
  });

  test(`${type}: faceted bars use the sign of each observation`, () => {
    const run = withData({ browserRenderer:true });
    const colors = run(`(() => {
      _measureCtx.measureText = text => ({ width:String(text).length * 6 });
      state.chartType = "${type}";
      state.fields = { x:"category", y:"amount", series:"region" };
      state.csvValues = [-4,8,2,-1].map((amount,i) => ({category:i%2 ? "B" : "A", region:i<2 ? "West" : "East", amount}));
      Object.assign(state.facets, {mode:"wrap", column:"region"});
      Object.assign(state.style.facets, {columns:2, showTitles:false});
      const view = createFacetView(null, 640, 320);
      try {
        return view.scenegraph().root.items[0].items.filter(m => m.marktype === "group").map(group =>
          group.items[0].items.find(m => m.marktype === "rect" && m.role === "mark").items.map(bar => bar.fill.toLowerCase()));
      } finally { view.finalize(); }
    })()`);
    assert.deepEqual(colors, [['#e05250','#129a96'],['#129a96','#e05250']]);
  });
}

function histogramCsv(filename) {
  const csv = readFileSync(new URL('../Examples/20 Гистограмма/' + filename, import.meta.url), 'utf8');
  const run = withData({ browserRenderer: true });
  run(`(() => {
    state.chartType = "histogram";
    state.dataLocale = "ru-RU";
    state.csvValues = parseCsvText(${JSON.stringify(csv)}, { autoDelimiter: true }).rows;
    state.fields = autoMapFields(columns());
    state.fields.histogram = histogramField();
    syncAxisTitlesFromFields(false);
    return true;
  })()`);
  return run;
}

test('a single column of ages gives the same distribution in all three modes', () => {
  const run = histogramCsv('04 Возраст участников.csv');
  assert.equal(run('histogramField()'), 'Возраст (лет)');
  for (const settings of [{mode:'count', count:5}, {mode:'width', width:10},
    {mode:'manual', bounds:'20; 30; 40; 50; 60; 70'}]) {
    const { counts, edges, invalid, outside } = run(`(state.histogram = ${JSON.stringify(settings)}, histogramData())`);
    assert.deepEqual(counts, [6, 11, 16, 10, 7]);
    assert.deepEqual(edges, [20, 30, 40, 50, 60, 70]);
    assert.equal(invalid + outside, 0);
    assert.deepEqual(run('encodingDef().x.scale.domain'), [20, 70]);
    assert.deepEqual(run('encodingDef().x.axis.values'), edges);
    assert.equal(run('currentValues().length'), 50);
  }
});

test('histogram bars have a 1px gap by default and can touch or use a proportional gap', () => {
  const run = histogramCsv('03 Время доставки.csv');
  run(`(state.histogram = {mode:"manual", bounds:[0,15,30,60,90]}, state.style.valueLabels.show = true)`);
  assert.equal(run('seriesField()'), null);
  assert.equal(run('!!showChartLegend()'), false);
  assert.deepEqual(run('state.style.histogramGap'), {unit:'pixels', value:1});
  for (const [unit, value] of [['pixels', 1], ['pixels', 0], ['pixels', 4], ['percent', 20]]) {
    run(`state.style.histogramGap = ${JSON.stringify({unit, value})}`);
    chartScene(run, (marks, view) => {
      const bars = marks('rect'), scale = view.scale('x');
      assert.deepEqual(bars.map(b => b.datum.count), [3,6,7,3]);
      assert.deepEqual(marks('text').map(t => Number(t.text)), [3,6,7,3]);
      for (const bar of bars) {
        const { lo, hi } = bar.datum;
        const span = scale(hi) - scale(lo);
        const gap = unit === 'pixels' ? value : span * value / 100;
        assert.ok(Math.abs(bar.x - scale(lo) - gap / 2) < 1e-6);
        assert.ok(Math.abs(bar.width - span + gap) < 1e-6);
      }
    });
  }
});

test('histogram facets keep the same bins and show counts within each group', () => {
  const run = histogramCsv('03 Время доставки.csv');
  const groups = run(`(() => {
    _measureCtx.measureText = text => ({ width: String(text).length * 6 });
    state.histogram = { mode:"manual", bounds:[0,15,30,60,90] };
    Object.assign(state.facets, {mode:"wrap", column:"Зона"});
    Object.assign(state.style.facets, {columns:2, showTitles:false});
    const view = createFacetView(null, 640, 320);
    try {
      return view.scenegraph().root.items[0].items.filter(m => m.marktype === "group").map(group =>
        group.items[0].items.find(m => m.marktype === "rect" && m.role === "mark").items.map(bar => bar.datum.count));
    } finally { view.finalize(); }
  })()`);
  assert.deepEqual(groups, [[3,4,2,0],[0,2,5,3]]);
  assert.equal(run('histogramData().invalid'), 2);
  assert.equal(run('currentValues().length'), 21);
});

test('histogram settings, densities and the observation column survive project reload and rename', () => {
  const run = histogramCsv('03 Время доставки.csv');
  const result = run(`(() => {
    state.style.histogramGap.value = 0;
    state.histogram = {mode:"manual", bounds:[0,15,30,60,90], density:true};
    document.querySelectorAll = () => [];
    const payload = buildProjectPayload();
    state = projectState(payload.state);
    restoreProjectData(payload.data);
    const bins = histogramData();
    const [order, time, zone] = columns();
    remapCsvFields(new Map([[order,order],[time,"Minutes"],[zone,zone]]));
    return [bins.values.map(b => b.amount), state.style.histogramGap.value,
      state.fields.histogram, state.histogram.bounds, currentValues().length];
  })()`);
  assert.deepEqual(result, [[3/15,6/15,7/30,3/30], 0, 'Minutes', [0,15,30,60,90], 21]);
});

test('histogram labels distinguish small edges and respect a custom number format', () => {
  const run = withData({browserRenderer:true});
  run(`(() => {
    state.chartType = "histogram";
    state.csvValues = [0,.001,.002].map(value => ({value}));
    state.fields = {x:"value", y:"value", histogram:"value"};
    state.histogram.count = 2;
    return true;
  })()`);
  assert.deepEqual(run('encodingDef().x.axis.values'), [0,.001,.002]);
  assert.match(run('encodingDef().x.axis.labelExpr'), /\.4~f/);
  run('state.style.axes.x.labels.numberFormat.preset = "fixed1"');
  assert.match(run('encodingDef().x.axis.labelExpr'), /\.1f/);
});

function pairExample(type) {
  const run = withData({ browserRenderer: true });
  run(`(() => {
    state.chartType = "${type}";
    state.fields = { x: "place", y: "amount", series: "year", pairMode: "series",
      pairFirst: "2020", pairSecond: "2025" };
    state.csvValues = [
      {place:"A", year:2020, amount:20}, {place:"A", year:2025, amount:40},
      {place:"B", year:2020, amount:30}, {place:"B", year:2025, amount:-5},
      {place:"C", year:2023, amount:10000}
    ];
    return true;
  })()`);
  return run;
}

test('pair selection reads numeric series IDs, preserving the original table and selected order', () => {
  const run = pairExample('bulletH');
  const result = run(`(() => {
    const pair = () => [state.fields.pairFirst, state.fields.pairSecond];
    state.fields.pairFirst = state.fields.pairSecond = "";
    ensurePairFields();
    const many = pair();
    const extra = state.csvValues.pop();
    ensurePairFields();
    const two = pair();
    state.csvValues.unshift(extra);
    ensurePairFields();
    const saved = JSON.parse(JSON.stringify(state));
    state = projectState(saved);
    restoreProjectData(saved);
    return { many, two, saved: pair(), choices: pairChoices(), original: state.csvValues.length };
  })()`);
  assert.deepEqual(result, { many: ['', ''], two: ['2020', '2025'], saved: ['2020', '2025'],
    choices: ['2023', '2020', '2025'], original: 5 });
});

for (const type of ['bullet', 'bulletH']) {
  test(`${type}: both bands use the category step and the thinner one always paints last`, () => {
    const run = pairExample(type);
    const [category, value, thickness] = type === 'bulletH' ? ['y', 'x', 'height'] : ['x', 'y', 'width'];
    const check = (items, step, widths) => {
      assert.equal(items.length, 4);
      const bands = items.filter(item => Math.abs(item[category] + item[thickness] / 2 - step / 2) < 1);
      assert.equal(bands.length, 2);
      bands.forEach((item, index) => assert.ok(Math.abs(item[thickness] - widths[index]) < 0.01,
        `Expected ${widths[index]}px, got ${item[thickness]}px`));
      return bands;
    };
    chartScene(run, (marks, view) => {
      const step = view.scale(category).step();
      assert.deepEqual(view.scale(category).domain(), ['A', 'B']);
      const [min, max] = view.scale(value).domain();
      assert.ok(min <= -5 && max >= 40 && max < 100);
      check(marks('rect'), step, [step * 0.6, step * 0.3]);
    });
    run(`(state.style.colorMode = "custom",
      Object.assign(state.style.bullet.first, { unit:"pixels", width:9, color:"#a10000", opacity:0.4 }),
      Object.assign(state.style.bullet.second, { unit:"percent", width:50, color:"#123456", opacity:0.8 }))`);
    chartScene(run, (marks, view) => {
      const step = view.scale(category).step();
      const bars = check(marks('rect'), step, [step * 0.5, 9]);
      assert.deepEqual(bars.map(b => [b.fill, b.fillOpacity ?? b.opacity]), [['#123456', 0.8], ['#a10000', 0.4]]);
    });
  });
}

for (const type of ['dumbbell', 'dumbbellH']) {
  test(`${type}: each endpoint can be a circle or an independently sized tick`, () => {
    const run = pairExample(type);
    const horizontal = type === 'dumbbellH';
    const [cat, val, length, thickness] = horizontal
      ? ['y','x','height','width'] : ['x','y','width','height'];
    const gap = run('VL_EDGE_GAP');
    run(`(() => {
      const {first, second} = state.style.dumbbell;
      Object.assign(first, {diameter:8, tick:{width:42.5, unit:"percent", thickness:2.5}});
      Object.assign(second, {diameter:14, tick:{width:18, unit:"pixels", thickness:5}});
      state.style.colorMode = "custom";
      state.style.seriesColors = {2020:"#112233", 2025:"#557799"};
      state.style.seriesOpacity = {2020:0.5, 2025:0.9};
      state.style.valueLabels.show = true;
      _measureCtx.measureText = text => ({width: String(text).length * 6});
      return true;
    })()`);
    for (const first of ['circle','tick']) for (const second of ['circle','tick']) {
      const shapes = [first, second];
      run(`(state.style.dumbbell.first.shape = "${first}", state.style.dumbbell.second.shape = "${second}")`);
      chartScene(run, (marks, view) => {
        const stems = marks('rule'), labels = marks('text');
        assert.equal(stems.length, 2);
        assert.equal(labels.length, 4);
        assert.equal(marks('rect').length, shapes.filter(s => s === 'tick').length * 2);
        for (const i of [0,1]) {
          const tick = shapes[i] === 'tick';
          const items = marks(tick ? 'rect' : 'symbol').filter(m => m.datum.index === i);
          assert.equal(items.length, 2);
          for (const mark of items) {
            const match = m => m.datum.category === mark.datum.category;
            const line = stems.find(match), label = labels.find(m => match(m) && m.datum.index === i);
            const extent = tick ? [2.5,5][i] : [8,14][i];
            if (tick) {
              const width = i ? 18 : view.scale(cat).step() * 0.425;
              assert.ok(Math.abs(mark[length] - width) < 1e-6);
              assert.equal(mark[thickness], extent);
            } else assert.equal(mark.size, extent ** 2);
            assert.deepEqual([mark.fill, mark.fillOpacity], i ? ['#557799',0.9] : ['#112233',0.5]);
            const center = mark[val] + (tick ? extent / 2 : 0);
            assert.ok(Math.abs(center - view.scale(val)(mark.datum.amount)) < 1e-6);
            assert.ok(Math.abs(center - line[i ? val + '2' : val]) < 1e-6);
            assert.ok(Math.abs(mark[cat] + (tick ? mark[length] / 2 : 0) - line[cat]) < 1e-6);
            assert.equal(Math.abs(label['d' + val]), gap + extent / 2);
          }
        }
      });
      const legend = run('exportChromeLegendSvg({x:0,y:0,w:400})');
      const markers = [...legend.matchAll(/<(circle|rect) class="chart-legend-marker"[^>]*>/g)];
      assert.deepEqual(markers.map(m => m[1]), shapes.map(s => s === 'tick' ? 'rect' : 'circle'));
      for (const [tag, shape] of markers) if (shape === 'rect') {
        const dimension = key => Number(tag.match(new RegExp(key + '="([\\d.]+)"'))[1]);
        assert.ok(dimension(length) > dimension(thickness));
      }
    }
  });
}

test('dumbbell tick settings survive project loads and old diameters still produce circles', () => {
  const run = pairExample('dumbbellH');
  const legacy = run('projectState({style:{dumbbell:{first:{diameter:9},second:{diameter:0}}}}).style.dumbbell');
  assert.deepEqual([legacy.first.shape, legacy.second.shape], ['circle','circle']);
  assert.deepEqual([legacy.first.diameter, legacy.second.diameter], [9,0]);
  assert.deepEqual(legacy.first.tick, {unit:'percent',width:60,thickness:2});
  const saved = run(`(() => {
    state.style.dumbbell.first.shape = "tick";
    state.style.dumbbell.first.tick.width = 75;
    state.style.dumbbell.second.tick.thickness = 6;
    return projectState(JSON.parse(JSON.stringify(state))).style.dumbbell;
  })()`);
  assert.deepEqual(saved.first.tick, {width:75, thickness:2, unit:'percent'});
  assert.deepEqual(saved.second.tick, {width:60, thickness:6, unit:'percent'});
  assert.deepEqual([saved.first.shape, saved.second.shape], ['tick','circle']);
});

test('dumbbell ticks ignore hidden circle diameters and keep one label for coincident endpoints', () => {
  const run = pairExample('dumbbellH');
  run(`(() => {
    state.fields = {x:"place", pairMode:"columns", pairFirst:"start", pairSecond:"end"};
    state.csvValues = [{place:"A", start:12, end:12}, {place:"B", start:0, end:null}, {place:"C", start:null, end:24}];
    state.style.dumbbell.first.diameter = 0;
    state.style.dumbbell.first.shape = "tick";
    state.style.dumbbell.first.tick.thickness = 10;
    state.style.dumbbell.second.diameter = 6;
    state.style.valueLabels.show = true;
    return true;
  })()`);
  chartScene(run, marks => {
    assert.deepEqual(['rule','rect','symbol','text'].map(key => marks(key).length), [0,2,2,3]);
    const label = marks('text').find(m => m.datum.category === 'A');
    assert.equal(Math.abs(label.dx), run('VL_EDGE_GAP') + 5);
  });
});

test('dumbbell connectors select a single endpoint color per category with their own opacity', () => {
  const run = pairExample('dumbbellH');
  const first = '#112233', second = '#bbccdd', custom = '#338866';
  run(`(() => {
    state.style.colorMode = "custom";
    state.style.seriesColors = {2020:"${first}", 2025:"${second}"};
    state.style.seriesOpacity = {2020:0.3, 2025:0.6};
    state.style.dumbbell.first.diameter = 8;
    state.style.dumbbell.second.diameter = 14;
    Object.assign(state.style.dumbbell.connector, { color:"${custom}", width:3, opacity:0.5 });
    return true;
  })()`);
  for (const [mode, colors] of Object.entries({
    first: [first, first], second: [second, second], min: [first, second],
    max: [second, first], custom: [custom, custom]
  })) {
    run(`state.style.dumbbell.connector.mode = "${mode}"`);
    chartScene(run, marks => {
      const lines = marks('rule').sort((a, b) => a.y - b.y);
      assert.deepEqual(lines.map(l => l.stroke), colors, mode);
      for (const line of lines) {
        assert.deepEqual([line.strokeWidth, line.strokeOpacity ?? line.opacity], [3, 0.5]);
        const dots = marks('symbol').filter(item => item.y === line.y);
        assert.deepEqual(dots.map(d => [d.fill, Math.sqrt(d.size), d.fillOpacity ?? d.opacity]),
          [[first, 8, 0.3], [second, 14, 0.6]]);
        assert.deepEqual([line.x, line.x2].sort(), dots.map(dot => dot.x).sort());
      }
    });
  }
});

test('wide dumbbells keep zeros, draw the second point on top and skip incomplete connectors', () => {
  const run = pairExample('dumbbell');
  run(`(() => {
    state.fields = { x:"place", pairMode:"columns", pairFirst:"start", pairSecond:"end" };
    state.csvValues = [{place:2017, start:12, end:12}, {place:2021, start:0, end:""},
      {place:2025, start:null, end:31}, {place:2026, start:-10, end:20}];
    state.style.colorMode = "custom";
    state.style.seriesColors = {start:"#ff0000", end:"#0000ff"};
    return true;
  })()`);
  chartScene(run, (marks, view) => {
    const points = marks('symbol');
    assert.equal(points.length, 6);
    assert.deepEqual(view.scale('x').domain(), [2017, 2021, 2025, 2026]);
    const same = points.filter(d => d.y === view.scale('y')(12));
    assert.deepEqual(same.map(d => d.fill), ['#ff0000', '#0000ff']);
    assert.equal(same[0].x, same[1].x);
    assert.equal(points.filter(d => d.y === view.scale('y')(0)).length, 1);
    const lines = marks('rule').filter(line => line.y !== line.y2);
    assert.equal(lines.length, 1);
    assert.deepEqual([lines[0].y, lines[0].y2].sort(), [-10, 20].map(view.scale('y')).sort());
  });
});

test('renaming wide columns preserves pair colors, size bindings and custom styles in projects', () => {
  const run = pairExample('dumbbell');
  const result = run(`(() => {
    state.fields = { x:"City", y:"Amount", size:"Total", pairMode:"columns", pairFirst:"A", pairSecond:"B" };
    state.style.seriesColors = { A:"#112233", B:"#334455" };
    state.style.seriesOpacity = { A:0, B:0.65 };
    Object.assign(state.style.dumbbell.connector, { mode:"max", opacity:0.2 });
    Object.assign(state.style.bullet.first, { unit:"pixels", width:12 });
    Object.assign(state.style.bubble, { legendCount:6, maxDiameter:70 });
    remapCsvFields(new Map([["City","City"], ["Amount","Price"], ["Total","Area"], ["A","B"], ["B","A"]]));
    state = projectState(JSON.parse(JSON.stringify(state)));
    const {fields, style} = state;
    return [fields.x, fields.y, fields.size, fields.pairMode, fields.pairFirst, fields.pairSecond,
      style.seriesColors.B, style.seriesColors.A, style.seriesOpacity.B, style.seriesOpacity.A,
      style.dumbbell.connector.mode, style.dumbbell.connector.opacity, style.bullet.first.unit,
      style.bullet.first.width, style.bubble.legendCount, style.bubble.maxDiameter];
  })()`);
  assert.deepEqual(result, ['City', 'Price', 'Area', 'columns', 'B', 'A',
    '#112233', '#334455', 0, 0.65, 'max', 0.2, 'pixels', 12, 6, 70]);
});

test('dumbbells pair by category within each facet and report duplicate observations', () => {
  const run = pairExample('dumbbellH');
  const { counts, legend } = run(`(() => {
    _measureCtx.measureText = text => ({ width: String(text).length * 6 });
    state.csvValues = [
      {place:"A", year:2020, amount:25, region:"East"},
      {place:"A", year:2020, amount:35, region:"West"},
      {place:"A", year:2025, amount:45, region:"West"}
    ];
    Object.assign(state.facets, { mode:"wrap", column:"region" });
    Object.assign(state.style.facets, { columns:2, showTitles:false });
    currentView = createFacetView(null, 640, 320);
    try {
      const counts = currentView.scenegraph().root.items[0].items.filter(m => m.marktype === "group").map(group => {
        const marks = group.items[0].items.filter(m => m.role === "mark");
        return ["symbol", "rule"].map(type => marks.filter(m => m.marktype === type).flatMap(m => m.items).length);
      });
      return {counts, legend:exportChromeLegendSvg({x:0, y:0, w:400})};
    } finally { currentView.finalize(); currentView = null; }
  })()`);
  assert.deepEqual(counts, [[1, 0], [2, 1]]);
  assert.equal(legend.match(/<circle\b/g).length, 2);
  run('state.facets.mode = "off"');
  assert.ok(run('chartDataWarning()'));
});

test('bullet legend shows only selected bands and works without a series column', () => {
  const run = pairExample('bulletH');
  run('(_measureCtx.measureText = text => ({width:String(text).length * 6}), true)');
  const legend = () => run('exportChromeLegendSvg({x:0, y:0, w:400})');
  const svg = legend();
  assert.match(svg, />2020<.*>2025</);
  assert.doesNotMatch(svg, /2023/);
  const heights = [...svg.matchAll(/<rect\b[^>]* height="([\d.]+)"/g)].map(m => Number(m[1]));
  assert.equal(heights.length, 2);
  assert.ok(heights[0] > heights[1]);
  run(`(state.csvValues = [{name:"A", first:2, second:3}],
    state.fields = {x:"name", pairMode:"columns", pairFirst:"second", pairSecond:"first"})`);
  assert.equal(run('showChartLegend()'), true);
  assert.match(legend(), />second<.*>first</);
});

test('switching example language retains the swapped pair and custom series colors', () => {
  const run = withData({ browserRenderer: true });
  for (const id of ['comparison', 'comparisonPoints']) {
    run(`(i18nSetLang("ru"), SAMPLES = SAMPLES_BY_LANG.ru, state = exampleProjectState("${id}"),
      [state.fields.pairFirst, state.fields.pairSecond] = [state.fields.pairSecond, state.fields.pairFirst],
      state.style.seriesColors["Факт"] = "#224466")`);
    for (const [lang, actual, target] of [['en', 'Actual', 'Target'], ['ru', 'Факт', 'План']]) {
      run(`(i18nSetLang("${lang}"), SAMPLES = SAMPLES_BY_LANG.${lang},
        remapSampleTermsInState("${lang}", EXAMPLE_PROJECTS.${id}.terms), true)`);
      assert.deepEqual(run('pairNames()'), [actual, target]);
      assert.equal(run('chartDataWarning()'), '');
      assert.equal(run('state.style.seriesColors[state.fields.pairFirst]'), '#224466');
      chartScene(run, marks => assert.equal(marks(id === 'comparison' ? 'rect' : 'symbol').length, 12));
    }
  }
});

function bubbleExample() {
  const run = withData({ browserRenderer: true });
  run(`(() => {
    _measureCtx.measureText = text => ({ width: String(text).length * 6 });
    state.chartType = "bubble";
    state.fields = { x:"income", y:"age", size:"population", series:"" };
    state.csvValues = [
      {income:1, age:20, population:25, city:"East"},
      {income:2, age:10, population:100, city:"West"},
      {income:3, age:30, population:4, city:"East"}
    ];
    state.style.bubble.maxDiameter = 40;
    return true;
  })()`);
  return run;
}

test('localized bubble examples bind size and labels to the full column name, including periods', () => {
  const run = bubbleExample();
  for (const lang of ['ru', 'en']) {
    const field = run(`(i18nSetLang("${lang}"), SAMPLES = SAMPLES_BY_LANG.${lang}, state = exampleProjectState("bubble"),
      state.style.valueLabels.show = true, state.fields.size)`);
    chartScene(run, marks => {
      assert.equal(marks('symbol').length, 8);
      assert.equal(marks('symbol')[0].size, 52 ** 2);
      assert.ok(marks('text').some(item => item.text === field + ': 25'));
    });
  }
});

test('bubble size labels decode manual text tokens even with a hidden legend title', () => {
  const run = bubbleExample();
  run(`(state.style.valueLabels.show = true, state.style.valueLabels.point.valuesOnly = false,
    state.style.bubble.legendTitleShow = false, state.style.bubble.legendTitle = "Жители в{nbsp}городе")`);
  chartScene(run, marks => {
    const labels = marks('text').map(item => item.text);
    assert.ok(labels.includes('Жители в\u00a0городе: 25'));
    assert.ok(!labels.some(label => String(label).includes('{nbsp}')));
  });
});

test('bubble areas encode the size field and larger circles go behind smaller ones', () => {
  const run = bubbleExample();
  run(`state.csvValues.push(...[0, null, "", -1].map(population => ({income:1, age:10, population})))`);
  assert.ok(run('bubbleDataWarning()'));
  run('state.fields.pointSwapAxes = true');
  chartScene(run, (marks, view) => {
    const circles = marks('symbol');
    assert.deepEqual(circles.map(d => Math.sqrt(d.size)), [40, 20, 8]);
    assert.deepEqual(circles.map(d => [d.x, d.y]),
      [[10, 2], [20, 1], [30, 3]].map(([x, y]) => [view.scale('x')(x), view.scale('y')(y)]));
  });
});

test('size legend works without a color series and labels only the smallest and largest circles', () => {
  const run = bubbleExample();
  assert.equal(run('showChartLegend()'), true);
  const { circles, labels } = run('bubbleLegendLayout(400)');
  assert.equal(circles.length, 5);
  assert.deepEqual(labels.map(d => d.text), ['4', '100']);
  assert.deepEqual([circles[0].r, circles.at(-1).r], [4, 20]);
  circles.slice(1).forEach(({ cx, r }, i) => {
    assert.ok(r > circles[i].r);
    assert.ok(cx - r >= circles[i].cx + circles[i].r);
  });
  run(`(state.style.bubble.legendCount = 3, state.fields.series = "city",
    state.style.bubble.showColorLegend = false)`);
  assert.equal(run('bubbleLegendLayout(400).circles.length'), 3);
  assert.equal(run('showChartLegend()'), true);
  run('state.style.bubble.showSizeLegend = false');
  assert.equal(run('showChartLegend()'), false);
  run('state.style.bubble.showColorLegend = true');
  assert.equal(run('showChartLegend()'), true);
  run('(state.style.bubble.showSizeLegend = true, state.csvValues = state.csvValues.slice(0, 1))');
  assert.equal(run('bubbleLegendLayout(400).circles.length'), 1);
});

test('older projects show only entered legend titles and respect the heatmap switch', () => {
  const run = bubbleExample();
  const titles = run(`(() => {
    const saved = cloneState(state);
    saved.fields.series = "city";
    delete saved.style.legend.titleShow;
    delete saved.style.bubble.legendTitleShow;
    function open(type, text, heatmapTitle = true) {
      saved.chartType = type;
      saved.texts.legendTitle = text;
      saved.style.heatmap.legendTitleShow = heatmapTitle;
      state = projectState(saved);
      restoreProjectData(saved);
      if (type !== "bubble") return commonLegendTitle();
      const { colorTitle, title } = bubbleLegendLayout(400);
      return [colorTitle, title];
    }
    return [open("bar", ""), open("bar", "Region", false), open("heatmap", ""),
      open("heatmap", "Age"), open("heatmap", "Age", false), open("bubble", ""),
      open("bubble", "Region")];
  })()`);
  assert.deepEqual(titles, ['', 'Region', '', 'Age', '', ['', 'population'], ['Region', 'population']]);
});

test('legend markers use physical dimensions and stay with their labels on wrapping', () => {
  const run = bubbleExample();
  run(`(state.chartType = "line", state.fields.series = "city", state.style.text.legendLabel.size = 15,
    _measureCtx.measureText = text => ({width:String(text).length*6, actualBoundingBoxAscent:10}),
    Object.assign(state.style.legend, {markerShape:"line", lineLength:31, lineThickness:2.5, itemGap:13}))`);
  for (const [align, factor] of [['top', 0], ['center', 0.5], ['bottom', 1]]) {
    const layout = run(`(state.style.legend.labelAlign = "${align}", seriesLegendLayout(400))`);
    const [a, b] = layout.entries;
    assert.equal(a.width, 31);
    assert.equal(a.height, 2.5);
    assert.equal(b.x - (a.textX + 24), 13);
    assert.equal(a.y - (a.textY - 10), (10 - a.height) * factor);
    const wrapped = run(`seriesLegendLayout(${layout.width - 1})`);
    assert.equal(wrapped.height, 2 * layout.height);
    assert.equal(wrapped.entries[0].x, wrapped.entries[1].x);
    assert.equal(wrapped.entries[1].textY - wrapped.entries[0].textY, layout.height);
  }
  assert.match(run('exportTypographicSeriesLegendSvg(0, 0, seriesLegendLayout(400))'),
    /<line class="chart-legend-marker" [^>]*stroke-width="2.5"/);
  const rects = run(`(() => {
    const result = [];
    canvasTypographicSeriesLegend({fillRect(...args){result.push(args)},fillText(){}},0,0,seriesLegendLayout(400));
    return result;
  })()`);
  assert.deepEqual(rects, run('seriesLegendLayout(400).entries.map(e => [e.x, e.y, e.width, e.height])'));
  for (const shape of ['circle', 'square']) {
    const layout = run(`(Object.assign(state.style.legend,{markerShape:"${shape}", markerHeight:32, itemGap:0}),
      seriesLegendLayout(400))`);
    const [a, b] = layout.entries;
    assert.equal(a.height, 32);
    assert.equal(a.width, 32);
    assert.equal(a.y + a.height, a.textY);
    assert.equal(b.x, a.textX + 24);
    assert.ok(layout.height >= 32);
  }
});

test('legacy legend sizes convert once and line settings survive a project round trip', () => {
  const run = editor();
  const oldSquare = run('projectState({style:{legend:{markerShape:"square",markerFontSize:20}}}).style.legend');
  assert.equal(oldSquare.markerHeight, 6.74);
  assert.ok(!('markerFontSize' in oldSquare));
  const oldCircle = run('projectState({style:{legend:{markerFontSize:null},text:{legendLabel:{size:20}}}}).style.legend');
  assert.equal(oldCircle.markerHeight, 8.6);
  assert.equal(oldCircle.itemGap, 20);
  const settings = run(`Object.assign(state.style.legend, {markerShape:"line", lineLength:29,
    lineThickness:1.5, labelAlign:"top", itemGap:0})`);
  assert.deepEqual(run('projectState(JSON.parse(JSON.stringify(state))).style.legend'), settings);
});

test('an enabled legend title follows the selected series, heatmap value or wide pair', () => {
  const run = bubbleExample();
  run(`(state.chartType = "bar", state.fields.series = "city", state.style.legend.titleShow = true)`);
  assert.equal(run('commonLegendTitle()'), 'city');
  const height = run('chromeHeights().legend');
  const svg = () => run('exportChromeLegendSvg({x:0, y:0, w:400})');
  assert.match(svg(), />city</);
  run('state.texts.legendTitle = "Region"');
  assert.equal(run('commonLegendTitle()'), 'Region');
  run('state.style.legend.titleShow = false');
  assert.equal(run('commonLegendTitle()'), '');
  assert.ok(run('chromeHeights().legend') < height);
  assert.doesNotMatch(svg(), />(Region|city)</);
  assert.match(svg(), />East</);
  run(`(state.chartType = "heatmap", state.texts.legendTitle = "", state.style.legend.titleShow = true)`);
  assert.equal(run('commonLegendTitle()'), 'age');
  assert.match(svg(), />age</);
  run(`(state.chartType = "dumbbell", state.fields = {
    x:"city", pairMode:"columns", pairFirst:"population", pairSecond:"income"
  })`);
  assert.equal(run('commonLegendTitle()'), 'population / income');
  assert.match(svg(), />population \/ income</);
});

test('bubble title switches independently reclaim space without hiding either scale', () => {
  const run = bubbleExample();
  run('state.fields.series = "city"');
  const layout = (color, size) => run(`(state.style.legend.titleShow = ${color},
    state.style.bubble.legendTitleShow = ${size}, bubbleLegendLayout(400))`);
  const both = layout(true, true), size = layout(false, true), color = layout(true, false);
  const neither = layout(false, false);
  assert.deepEqual([both, size, color, neither].map(l => [l.colorTitle, l.title]), [
    ['city', 'population'], ['', 'population'], ['city', ''], ['', '']
  ]);
  assert.ok(size.sizeY < both.sizeY);
  assert.ok(color.circles[0].cy < both.circles[0].cy);
  assert.ok(neither.totalHeight < Math.min(size.totalHeight, color.totalHeight));
  assert.equal(neither.showColor, true);
  assert.deepEqual(neither.labels.map(l => l.text), ['4', '100']);
  const svg = run('exportChromeLegendSvg({x:0, y:0, w:400})');
  assert.doesNotMatch(svg, />(city|population)</);
  assert.match(svg, />East</);
  assert.match(svg, />100</);
});

test('bubble projects keep hidden title text and share title and label styles across scales', () => {
  const run = bubbleExample();
  const saved = run(`(() => {
    state.fields.series = "city";
    state.texts.legendTitle = "Region";
    state.style.legend.titleShow = true;
    Object.assign(state.style.bubble, { legendTitle:"Residents", legendTitleShow:false });
    state.style.text.legendTitle.size = 19;
    state.style.text.legendLabel.size = 13;
    const saved = JSON.parse(JSON.stringify(state));
    state = projectState(saved);
    restoreProjectData(saved);
    return [state.style.legend.titleShow, state.style.bubble.legendTitleShow,
      state.texts.legendTitle, state.style.bubble.legendTitle];
  })()`);
  assert.deepEqual(saved, [true, false, 'Region', 'Residents']);
  const svg = () => run('exportChromeLegendSvg({x:0, y:0, w:400})');
  assert.doesNotMatch(svg(), />Residents</);
  run('state.style.bubble.legendTitleShow = true');
  const output = svg();
  const titles = [...output.matchAll(/<text\b[^>]*font-size="19"[^>]*><tspan\b[^>]*>([^<]+)</g)];
  assert.deepEqual(titles.map(match => match[1]), ['Region', 'Residents']);
  assert.match(output, /<g class="chart-legend-series"[^>]*font-size="13"/);
  assert.match(output, /<text\b[^>]*font-size="13"[^>]*>100</);
});

test('resetting each legend title restores its live column binding through save and reload', () => {
  const run = bubbleExample();
  const result = run(`(() => {
    state.fields.series = "city";
    const nodes = {legendSourceHint:{}};
    for (const id of ["legendTitle", "bubbleLegendTitle"]) {
      for (const suffix of ["", "Show", "Reset"]) {
        nodes[id + suffix] = { addEventListener(event, fn) { this[event] = fn; } };
      }
    }
    document.getElementById = id => nodes[id] || null;
    document.querySelectorAll = () => [];
    render = renderTextEdit = () => syncLegendTitleControls();
    bindLegendTitleControls();
    syncLegendTitleControls();
    const main = nodes.legendTitle, size = nodes.bubbleLegendTitle;
    nodes.legendTitleShow.checked = true;
    nodes.legendTitleShow.change();
    const original = [main.value, size.value];
    main.value = "Region";
    main.input();
    size.value = "Residents";
    size.input();
    nodes.legendTitleReset.click();
    const afterFirst = [main.value, size.value];
    nodes.bubbleLegendTitleReset.click();
    const saved = buildProjectPayload().state;
    state = projectState(saved);
    restoreProjectData(saved);
    state.csvValues = state.csvValues.map(row => ({ ...row, region:row.city, residents:row.population }));
    Object.assign(state.fields, { series:"region", size:"residents" });
    syncLegendTitleControls();
    return { original, afterFirst, next:[main.value, size.value],
      overrides:[saved.texts.legendTitle, saved.style.bubble.legendTitle] };
  })()`);
  assert.deepEqual(result.original, ['city', 'population']);
  assert.deepEqual(result.afterFirst, ['city', 'Residents']);
  assert.deepEqual(result.overrides, ['', '']);
  assert.deepEqual(result.next, ['region', 'residents']);
});

test('bubble legends stack by default, share a top edge side by side and reflow on a narrow page', () => {
  const run = bubbleExample();
  run('state.fields.series = "city"');
  const stacked = run('bubbleLegendLayout(500)');
  assert.equal(stacked.horizontal, false);
  assert.equal(stacked.sizeY - (stacked.colorY + stacked.colorHeight), 20);
  const legacy = run('projectState({style:{bubble:{maxDiameter:36}}}).style.bubble');
  assert.deepEqual([legacy.legendLayout, legacy.legendGap], ['vertical', 20]);
  assert.equal(run('normalizeBubbleStyle({}).legendGap'), 20);
  assert.equal(run('projectState({style:{bubble:{legendGap:8}}}).style.bubble.legendGap'), 8);
  run('state.style.bubble.legendGap = 0');
  assert.equal(run('bubbleLegendLayout(500).totalHeight'), stacked.totalHeight - 20);
  run('state.style.bubble.legendGap = 17');
  const spaced = run('bubbleLegendLayout(500)');
  assert.equal(spaced.totalHeight - stacked.totalHeight, 17 - 20);
  assert.equal(spaced.circles[0].cy - stacked.circles[0].cy, 17 - 20);

  run('state.style.bubble.legendLayout = "horizontal"');
  const row = run('bubbleLegendLayout(500)');
  assert.equal(row.horizontal, true);
  assert.equal(row.colorY, row.sizeY);
  assert.ok(Math.abs(row.sizeX - row.colorX - row.colorWidth - 17) < 1e-6);
  assert.ok(row.totalHeight < stacked.totalHeight);
  assert.ok(row.sizeX + row.sizeWidth <= 500 + 1e-6);
  assert.deepEqual(row.circles.map(c => c.r), stacked.circles.map(c => c.r));
  assert.ok(row.circles.every(c => c.cx - c.r >= row.sizeX - 1e-6 && c.cx + c.r <= row.sizeX + row.sizeWidth + 1e-6));
  const narrow = run('bubbleLegendLayout(120)');
  assert.equal(narrow.horizontal, false);
  assert.equal(narrow.sizeY - (narrow.colorY + narrow.colorHeight), 17);
  const saved = run('projectState(JSON.parse(JSON.stringify(state))).style.bubble');
  assert.deepEqual([saved.legendLayout, saved.legendGap], ['horizontal', 17]);
});

test('a single bubble legend ignores the layout and gap between legends', () => {
  const run = bubbleExample();
  run('state.fields.series = "city"');
  for (const showColor of [true, false]) {
    const render = (layout, gap) => run(`(() => {
      Object.assign(state.style.bubble, { showColorLegend:${showColor}, showSizeLegend:${!showColor},
        legendLayout:"${layout}", legendGap:${gap} });
      return [bubbleLegendLayout(400).totalHeight, exportChromeLegendSvg({x:0, y:0, w:400})];
    })()`);
    const vertical = render('vertical', 0);
    assert.ok(vertical[0] > 0 && vertical[1].length > 0);
    assert.deepEqual(render('horizontal', 28), vertical);
  }
});

test('bubble SVG and canvas place both legends at the same coordinates', () => {
  const run = bubbleExample();
  for (const mode of ['vertical', 'horizontal']) {
    const { svg, circles, texts } = run(`(() => {
      state.fields.series = "city";
      state.texts.legendTitle = "City";
      Object.assign(state.style.bubble, { legendTitle:"Population", legendLayout:"${mode}", legendGap:20 });
      const block = { x:14, y:23, w:500 }, circles = [], texts = {};
      canvasChromeLegend({
        measureText:_measureCtx.measureText, beginPath() {}, fill() {},
        arc(x, y, r) { circles.push([x, y, r]); },
        fillText(text, x, y) { texts[text] = [x, y]; }
      }, block);
      return { svg:exportChromeLegendSvg(block), circles, texts };
    })()`);
    const svgCircles = [...svg.matchAll(/<circle\b[^>]* cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)];
    assert.equal(circles.length, 7);
    assert.equal(svgCircles.length, circles.length);
    circles.forEach((coords, i) => coords.forEach((value, j) =>
      assert.ok(Math.abs(value - Number(svgCircles[i][j + 1])) < 0.01)));
    assert.deepEqual(Object.keys(texts).sort(), ['100', '4', 'City', 'East', 'Population', 'West']);
    const svgTexts = [...svg.matchAll(/<(?:text|tspan)\b[^>]* x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]+)</g)];
    assert.equal(svgTexts.length, Object.keys(texts).length);
    for (const [, x, y, text] of svgTexts) {
      assert.ok(Math.abs(texts[text][0] - Number(x)) < 0.01);
      assert.ok(Math.abs(texts[text][1] - Number(y)) < 0.01);
    }
    if (mode === 'horizontal') {
      assert.ok(texts.Population[0] > texts.West[0]);
      assert.equal(texts.City[1], texts.Population[1]);
    } else {
      assert.ok(texts.Population[1] > texts.East[1]);
    }
  }
});

function heatmapExample() {
  const run = withData({ browserRenderer: true });
  run(`(() => {
    _measureCtx.measureText = text => ({ width:String(text).length * 6 });
    state.chartType = "heatmap";
    state.fields = { x:"month", y:"value", series:"city" };
    state.csvValues = [
      { month:"Jan", city:"East", value:1 }, { month:"Feb", city:"East", value:2 },
      { month:"Jan", city:"West", value:3 }, { month:"Feb", city:"West", value:4 }
    ];
    return true;
  })()`);
  return run;
}

function checkHeatmapCells(cells, gap, radius, stroke) {
  assert.equal(cells.length, 4);
  const [first, right, below] = [...cells].sort((a, b) => a.y - b.y || a.x - b.x);
  assert.ok(Math.abs(right.x - first.x - first.width - stroke - gap) < 1e-6);
  assert.ok(Math.abs(below.y - first.y - first.height - stroke - gap) < 1e-6);
  for (const cell of cells) {
    assert.equal(cell.strokeWidth ?? 0, stroke);
    assert.equal(cell.cornerRadius ?? 0, radius);
  }
}

test('heatmap gaps separate outer edges on both axes and keep labels centered', () => {
  const run = heatmapExample();
  run('state.style.valueLabels.show = true');
  for (const [gap, radius, stroke] of [[0, 0, 0], [5, 6, 0], [5, 6, 3]]) {
    run(`(Object.assign(state.style.heatmap, {cellGap:${gap}, cornerRadius:${radius}}),
      Object.assign(state.style.markStroke, {show:${stroke > 0}, width:${stroke}}))`);
    chartScene(run, marks => {
      const cells = marks('rect'), labels = marks('text');
      checkHeatmapCells(cells, gap, radius, stroke);
      assert.equal(labels.length, 4);
      for (const cell of cells) {
        const label = labels.find(t => t.datum.value === cell.datum.value);
        assert.ok(Math.abs(label.x - cell.x - cell.width / 2) < 1e-6);
        assert.ok(Math.abs(label.y - cell.y - cell.height / 2) < 1e-6);
      }
    });
  }
});

test('heatmap settings default to square touching cells and survive reload and facet fitting', () => {
  const run = heatmapExample();
  const { defaults, saved, groups } = run(`(() => {
    const settings = ({style:{heatmap:h}}) => [h.cellGap, h.cornerRadius];
    const defaults = [settings(defaultState()), settings(projectState({style:{axes:{}, text:{}}}))];
    Object.assign(state.style.heatmap, {cellGap:7, cornerRadius:4});
    state.style.markStroke = {show:true, width:2, color:"#000000"};
    state.csvValues = ["A", "B"].flatMap(panel => state.csvValues.map(row => ({...row, panel})));
    Object.assign(state.facets, {mode:"wrap", column:"panel"});
    Object.assign(state.style.facets, {columns:2, showTitles:false});
    const project = cloneState(state);
    state = projectState(project);
    restoreProjectData(project);
    const view = createFacetView(null, 640, 320);
    try {
      const groups = view.scenegraph().root.items[0].items.filter(m => m.marktype === "group").map(group =>
        group.items[0].items.find(m => m.marktype === "rect" && m.role === "mark").items.map(
          ({x,y,width,height,strokeWidth,cornerRadius}) => ({x,y,width,height,strokeWidth,cornerRadius})));
      return {defaults, saved:settings(state), groups};
    } finally { view.finalize(); }
  })()`);
  assert.deepEqual(defaults, [[0, 0], [0, 0]]);
  assert.deepEqual(saved, [7, 4]);
  assert.equal(groups.length, 2);
  for (const cells of groups) checkHeatmapCells(cells, 7, 4, 2);
});

test('oversized gaps keep heatmap cells visible and radii fit the shorter side', () => {
  const run = heatmapExample();
  for (const gap of [0, 1000]) {
    run(`(plotW = 180, plotH = 120, Object.assign(state.style.heatmap, {cellGap:${gap}, cornerRadius:1000}))`);
    chartScene(run, marks => {
      const cells = marks('rect');
      assert.equal(cells.length, 4);
      for (const {width, height, cornerRadius} of cells) {
        assert.ok(width > 0 && height > 0);
        assert.ok(Math.abs(cornerRadius - Math.min(width, height) / 2) < 1e-6);
      }
    });
  }
});

test('gradient labels have an independent number format and follow data locale and custom stops', () => {
  const run = bubbleExample();
  const labels = () => run('heatmapLegendLayout(500).labels.map(label => label.text)');
  run(`(() => {
    state.chartType = "heatmap";
    state.fields = {x:"income", y:"population", series:"city"};
    state.dataLocale = "ru-RU";
    Object.assign(state.style.valueLabels.numberFormat, {preset:"integer", prefix:"cell ", suffix:"!"});
    Object.assign(state.style.heatmap, {colorMode:"custom", stops:[
      {value:.125, color:"#112233"}, {value:.875, color:"#ffeedd"}
    ]});
    return true;
  })()`);
  assert.deepEqual(labels(), ['0,125', '0,875']);
  const saved = run(`Object.assign(state.style.heatmap.legendNumberFormat,
    {preset:"percent1", prefix:"≈ ", suffix:" *"})`);
  assert.deepEqual(labels(), ['≈ 12,5% *', '≈ 87,5% *']);
  assert.equal(run('formatChartNumber(3.8, ...numberFormatArgs(valueLabelNumberFormat()))'), 'cell 4!');
  assert.deepEqual(run('projectState(cloneState(state)).style.heatmap.legendNumberFormat'), saved);
  assert.deepEqual(run('projectState({style:{heatmap:{legendGradientLength:220}}}).style.heatmap.legendNumberFormat'),
    {preset:'auto', custom:'', prefix:'', suffix:''});
  run('state.dataLocale = "en-US"');
  assert.deepEqual(labels(), ['≈ 12.5% *', '≈ 87.5% *']);
  run(`Object.assign(state.style.heatmap.legendNumberFormat, {preset:"custom", custom:".2f", prefix:"< ", suffix:" °C"})`);
  assert.deepEqual(labels(), ['< 0.13 °C', '< 0.88 °C']);
  assert.match(run('typographicHeatmapLegendHtml()'), /&lt; 0.13 °C/);
  run('state.style.heatmap.legendNumberFormat.custom = "invalid"');
  assert.deepEqual(labels(), ['< 0.125 °C', '< 0.875 °C']);
});

test('formatted gradient values are measured before layout and match in SVG and canvas', () => {
  const run = bubbleExample();
  const result = run(`(() => {
    state.chartType = "heatmap";
    state.fields = {x:"income", y:"population", series:"city"};
    state.dataLocale = "en-US";
    state.style.heatmap.legendLabelPosition = "sides";
    frameContentW = 150;
    const plain = heatmapLegendLayout(frameContentW);
    Object.assign(state.style.heatmap.legendNumberFormat, {preset:"fixed1", prefix:"USD ", suffix:" million"});
    const layout = heatmapLegendLayout(frameContentW);
    const canvas = [];
    canvasHeatmapLegend({
      createLinearGradient(){ return {addColorStop(){}}; }, fillRect(){},
      fillText(text){canvas.push(text);}
    }, 0, 0, frameContentW, 0);
    return {plain, layout, canvas, svg:exportHeatmapLegendSvg(0, 0, frameContentW, 0)};
  })()`);
  assert.ok(result.layout.totalHeight > result.plain.totalHeight);
  assert.deepEqual(result.canvas, ['USD 4.0 million', 'USD 100.0 million']);
  for (const text of result.canvas) assert.ok(result.svg.includes('>' + text + '</text>'));
});

test('size legend formats endpoints independently of bubble labels and survives a project round trip', () => {
  const run = bubbleExample();
  const labels = () => run('bubbleLegendLayout(400).labels.map(label => label.text)');
  const format = run(`(() => {
    state.dataLocale = "ru-RU";
    Object.assign(state.style.valueLabels.numberFormat, {preset:"integer", suffix:" points"});
    return Object.assign(state.style.bubble.legendNumberFormat, {preset:"fixed1", prefix:"≈ ", suffix:" кг"});
  })()`);
  assert.deepEqual(labels(), ['≈ 4,0 кг', '≈ 100,0 кг']);
  assert.equal(run('formatChartNumber(4, ...numberFormatArgs(valueLabelNumberFormat()))'), '4 points');
  assert.deepEqual(run('projectState(cloneState(state)).style.bubble.legendNumberFormat'), format);
  assert.deepEqual(run('projectState({style:{bubble:{maxDiameter:52}}}).style.bubble.legendNumberFormat'),
    run('numberDisplayDefault()'));
  run('state.dataLocale = "en-US"');
  assert.deepEqual(labels(), ['≈ 4.0 кг', '≈ 100.0 кг']);
  run(`(state.csvValues = state.csvValues.slice(0, 1),
    Object.assign(state.style.bubble.legendNumberFormat, {preset:"custom", custom:".2f", prefix:"", suffix:" kg"}))`);
  assert.deepEqual(labels(), ['25.00 kg']);
});

test('bubble size layout measures formatted labels and renders them in preview, SVG and canvas', () => {
  const run = bubbleExample();
  const { plain, formatted, preview, svg, canvas } = run(`(() => {
    state.dataLocale = "en-US";
    Object.assign(state.style.bubble, { legendTitleShow:false, legendLabelPosition:"sides" });
    frameContentW = 160;
    const plain = bubbleLegendLayout(frameContentW);
    Object.assign(state.style.bubble.legendNumberFormat, {preset:"fixed1", prefix:"USD ", suffix:" million"});
    const formatted = bubbleLegendLayout(frameContentW), canvas = [];
    canvasBubbleLegend({beginPath(){}, arc(){}, fill(){}, fillText(text){canvas.push(text);}}, 0, 0, frameContentW);
    return {plain, formatted, preview:typographicBubbleLegendHtml(), svg:exportBubbleLegendSvg(0, 0, frameContentW), canvas};
  })()`);
  assert.ok(formatted.totalHeight > plain.totalHeight);
  assert.deepEqual(canvas, ['USD 4.0 million', 'USD 100.0 million']);
  for (const text of canvas) {
    assert.ok(preview.includes('>' + text + '</text>'));
    assert.ok(svg.includes('>' + text + '</text>'));
  }
});

test('heatmap gradient width and endpoint position persist independently of the size legend', () => {
  const run = bubbleExample();
  const saved = run(`(() => {
    const positions = style => [style.bubble.legendLabelPosition, style.heatmap.legendLabelPosition, style.heatmap.legendGradientLength];
    const old = projectState({ style:{ axes:{}, text:{} } });
    state.style.bubble.legendLabelPosition = "above";
    state.style.heatmap.legendLabelPosition = "sides";
    state.style.heatmap.legendGradientLength = 240;
    return [positions(defaultState().style), positions(old.style), positions(projectState(cloneState(state)).style)];
  })()`);
  assert.deepEqual(saved, [['below', 'below', 200], ['below', 'below', 200], ['above', 'sides', 240]]);
});

for (const type of ['bubble', 'heatmap']) {
  test(`${type}: endpoint labels fit above, below or beside the scale in SVG and canvas`, () => {
    const run = bubbleExample();
    run(`(() => {
      state.chartType = "${type}";
      if (state.chartType === "heatmap") state.fields = {x:"income", y:"population", series:"city"};
      state.style.text.legendLabel.align = "right";
      state.style.padding.legend.top = 0;
      return true;
    })()`);
    for (const width of [500, 120, 72]) for (const position of ['below', 'above', 'sides']) {
      const { layout, svg, labels, gradient } = run(`(() => {
        state.style.${type}.legendLabelPosition = "${position}";
        frameContentW = ${width};
        const layout = ${type}LegendLayout(frameContentW);
        const block = { x:13, y:17, w:frameContentW }, labels = {};
        let gradient;
        canvasChromeLegend({
          createLinearGradient() { return { addColorStop() {} }; },
          fillRect(...rect) { gradient = rect; },
          beginPath() {}, arc() {}, fill() {},
          fillText(text, x, y) { labels[text] = [x, y, this.textAlign]; }
        }, block);
        return { layout, svg: exportChromeLegendSvg(block), labels, gradient };
      })()`);
      const { circles, gradX, gradY, gradLen, gradHeight, totalHeight } = layout;
      const max = circles?.at(-1);
      const left = max ? circles[0].cx - circles[0].r : gradX;
      const right = max ? max.cx + max.r : gradX + gradLen;
      const top = max ? max.cy - max.r : gradY;
      const bottom = max ? max.cy + max.r : gradY + gradHeight;
      assert.ok(left >= -1e-6 && left < right && right <= width + 1e-6);
      assert.ok(top >= 0 && top < bottom && bottom <= totalHeight);
      assert.deepEqual(layout.labels.map(d => d.text), ['4', '100']);
      const [minLabel, maxLabel] = layout.labels;
      assert.ok(minLabel.x < maxLabel.x);
      for (const {x, y, text, align} of layout.labels) {
        const start = x - (align === 'right' ? 6 : align === 'center' ? 3 : 0) * text.length;
        assert.ok(start >= -1e-6 && start + text.length * 6 <= width + 1e-6 && y > 0 && y <= totalHeight);
        if (position === 'above') assert.ok(y < top);
        // The narrowest case leaves only 32 px for a scale with side labels.
        if (position === 'below' || (position === 'sides' && width === 72)) assert.ok(y > bottom);
        if (position === 'sides' && width > 72) {
          assert.ok(text === '4' ? start + text.length * 6 < left : start > right);
          assert.ok(y > top && y <= bottom + 2);
        }
        assert.deepEqual(labels[text], [13 + x, 17 + y, align]);
        const tag = [...svg.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)].find(m => m[2] === text)?.[1];
        assert.ok(tag);
        assert.ok(Math.abs(Number(tag.match(/ x="([^"]+)"/)[1]) - labels[text][0]) < 0.01);
        assert.ok(Math.abs(Number(tag.match(/ y="([^"]+)"/)[1]) - labels[text][1]) < 0.01);
      }
      if (type === 'heatmap') {
        assert.deepEqual(gradient, [13 + gradX, 17 + gradY, gradLen, gradHeight]);
        assert.match(svg, /<linearGradient\b/);
      } else {
        chartScene(run, marks => assert.ok(Math.abs(Math.sqrt(marks('symbol')[0].size) / 2 - max.r) < 1e-6));
      }
    }
  });
}

test('bubble legend uses the plotted radii in SVG and canvas even on a narrow page', () => {
  const run = bubbleExample();
  const { svg, circles, texts } = run(`(() => {
    frameContentW = 120;
    state.style.bubble.legendCount = 8;
    const block = { x:0, y:0, w:frameContentW }, circles = [], texts = [];
    canvasChromeLegend({
      beginPath() {}, fill() {}, arc(x, y, r) { circles.push({x, y, r}); },
      fillText(text) { texts.push(text); }
    }, block);
    return { svg: exportChromeLegendSvg(block), circles, texts };
  })()`);
  assert.deepEqual(texts, ['population', '4', '100']);
  const radii = [...svg.matchAll(/<circle\b[^>]* r="([\d.]+)"/g)].map(match => Number(match[1]));
  assert.equal(circles.length, 8);
  assert.equal(radii.length, circles.length);
  circles.forEach(({x, y, r}, i) => {
    assert.ok(x >= r && x + r <= 120 + 1e-6);
    assert.equal(y, circles[0].y);
    assert.ok(Math.abs(radii[i] - r) < 0.01);
  });
  chartScene(run, marks => {
    const max = Math.max(...marks('symbol').map(d => Math.sqrt(d.size) / 2));
    assert.ok(Math.abs(circles.at(-1).r - max) < 1e-6);
  });
});

test('faceted bubbles keep a shared size scale across independent X/Y domains', async () => {
  const run = bubbleExample();
  const svg = await run.async(`(async () => {
    Object.assign(state.facets, { mode:"wrap", column:"city" });
    Object.assign(state.style.facets, { columns:2, showTitles:false, xScale:"independent", yScale:"independent" });
    const view = createFacetView(null, 640, 320);
    try { return await view.toSVG(); }
    finally { view.finalize(); }
  })()`);
  const radii = [...svg.matchAll(/<path[^>]* d="M([\d.]+),0A/g)].map(match => Number(match[1]));
  assert.deepEqual(radii.sort((a, b) => a - b), [4, 10, 20]);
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
  const titles = run('[state.texts.axisTitleX, state.texts.axisTitleY]');
  assert.deepEqual(run(`(setTemplateState(BUILTIN_TEMPLATES.antiqua),
    [axisSides("x"), axisSides("y"), state.style.axes.x.title.show, state.style.axes.y.title.show])`),
    [['bottom', 'top'], ['left', 'right'], false, false]);
  assert.deepEqual(run(`(setTemplateState(BUILTIN_TEMPLATES.standard),
    [state.texts.axisTitleX, state.texts.axisTitleY])`), titles);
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

test('editing CSV remaps columns by position and preserves custom axis titles and project data', () => {
  const run = withData({ browserRenderer: true });
  const result = run(`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelector = () => null;
    state.fields = { x: "Год", y: "Значение", series: "Серия", pointLabel: "Подпись" };
    Object.assign(state.facets, { mode: "matrix", row: "Страна", column: "Отдел" });
    state.texts.axisTitleX = "Год";
    state.texts.axisTitleY = "Доход за год";
    commitCsvTable({
      fileName: "report.csv", delimiter: ";", decimal: ",",
      originalColumns: ["Год", "Значение", "Серия", "Подпись", "Страна", "Отдел"],
      records: [
        ["Значение", "Год", "Ряд", "Описание", "Регион", "Команда"],
        ["2026", "2,5", "B", "a; b", "Москва", "1"],
        ["2025", "0", "A", "", "Минск", "2"]
      ]
    });
    const titles = [state.texts.axisTitleX, state.texts.axisTitleY];
    const data = projectDataSlice(state);
    state = projectState(data);
    restoreProjectData(data);
    return { data, titles, parsed: parseCsvText(state.csvRawText, {autoDelimiter:false}).rows };
  })()`);
  assert.deepEqual(result.titles, ['Значение', 'Доход за год']);
  assert.deepEqual(result.data.fields, {x: 'Значение', y: 'Год', series: 'Ряд', pointLabel: 'Описание'});
  assert.equal(result.data.facets.row, 'Регион');
  assert.equal(result.data.facets.column, 'Команда');
  assert.equal(result.data.csvValues[0].Год, 2.5);
  assert.equal(result.data.csvValues[1].Год, 0);
  assert.equal(result.data.csvValues[0].Описание, 'a; b');
  assert.deepEqual(result.parsed, result.data.csvValues);
});

test('clearing a sample preserves the empty grid in JSON and renders no data or scales', async () => {
  const run = editor({ browserRenderer: true });
  const result = run(`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelectorAll = () => [];
    document.querySelector = () => null;
    state = starterProjectState();
    state.texts.axisTitleX = state.fields.x;
    state.texts.axisTitleY = "Custom title";
    const before = JSON.stringify(state);
    const text = CsvParser.stringify(currentValues(), { delimiter: ";" });
    const { records } = csvParser.readMatrix(text, ";", { checkLimits: true });
    const originalColumns = records[0].slice();
    for (const row of records) row.fill("");
    const untouched = before === JSON.stringify(state);
    commitCsvTable({ fileName: "draft.csv", delimiter: ";", decimal: ",", originalColumns, records });
    const saved = JSON.parse(JSON.stringify(buildProjectPayload()));
    const loaded = { ...saved.state, ...saved.data };
    state = projectState(loaded);
    const restored = restoreProjectData(loaded);
    const reopened = csvParser.readMatrix(state.csvRawText, ";", { checkLimits: true }).records;
    const reparsed = reparseCsvIfLoaded();
    return {
      untouched, restored, reparsed, dataset: state.dataset, values: currentValues(),
      originalSize: [records.length, records[0].length], reopened, fields: state.fields,
      titles: [state.texts.axisTitleX, state.texts.axisTitleY]
    };
  })()`);
  assert.ok(result.untouched && result.restored && result.reparsed);
  assert.equal(result.dataset, '__csv__');
  assert.deepEqual(result.values, []);
  assert.equal(result.fields.x, '');
  assert.equal(result.fields.y, '');
  assert.deepEqual(result.titles, ['', 'Custom title']);
  const [height, width] = result.originalSize;
  assert.deepEqual(result.reopened, Array.from({ length: height }, () => Array(width).fill('')));
  for (const type of ['bar', 'line', 'point', 'heatmap']) {
    const spec = run(`(state.chartType = "${type}", plotW = 400, plotH = 300, compileChartVegaSpec())`);
    assert.equal(run('showChartLegend()'), false);
    assert.equal(spec.axes?.length ?? 0, 0);
    const view = new vega.View(vega.parse(spec), { renderer: 'none' });
    try {
      assert.doesNotMatch(await view.toSVG(), /<text|aria-label="[^"]+" role="graphics-symbol"/);
    } finally { view.finalize(); }
  }
  const refilled = run(`(() => {
    state.chartType = "bar";
    commitCsvTable({
      fileName: "new.csv", delimiter: ";", decimal: ",",
      records: [["City", "Sales"], ["Paris", "0"], ["Nice", "2,5"]]
    });
    return {
      x: state.fields.x, y: state.fields.y, titles: [state.texts.axisTitleX, state.texts.axisTitleY],
      values: buildSpec().data.values
    };
  })()`);
  assert.deepEqual(refilled, {
    x: 'City', y: 'Sales', titles: ['City', 'Custom title'],
    values: [{ City: 'Paris', Sales: 0 }, { City: 'Nice', Sales: 2.5 }]
  });
});

test('partially cleared grids keep cell positions and raw headings across locale and project changes', () => {
  const run = withData({ browserRenderer: true });
  const records = [
    ['', 'Amount', 'Amount'], ['A', '', '0'], ['', '', ''], ['B', '1,5', ''], ['', '', '']
  ];
  const result = run(`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelector = () => null;
    commitCsvTable({ fileName: "empty.csv", delimiter: ";", decimal: ",", records: ${JSON.stringify(records)} });
    const data = projectDataSlice(state);
    state = projectState(data);
    restoreProjectData(data);
    state.dataLocale = "ru-RU";
    reparseCsvIfLoaded();
    return {
      before: data.csvValues, after: currentValues(),
      grid: csvParser.readMatrix(state.csvRawText, ";", { checkLimits: true }).records
    };
  })()`);
  assert.deepEqual(result.grid, records);
  assert.deepEqual(result.before, [
    { col1: 'A', Amount: '', 'Amount 2': 0 }, { col1: 'B', Amount: 1.5, 'Amount 2': '' }
  ]);
  assert.deepEqual(result.after, result.before);
});

test('pasting into new columns assigns populated axes without replacing surviving bindings', () => {
  const run = withData({ browserRenderer: true });
  const result = run(`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelector = () => null;
    commitCsvTable({
      fileName: "p.csv", delimiter: ",", decimal: ".",
      originalColumns: ["Год", "Значение", null, null],
      records: [["", "", "Area", "Count"], ["", "", "North", "0"]]
    });
    const first = { ...state.fields };
    commitCsvTable({
      fileName: "p.csv", delimiter: ",", decimal: ".",
      originalColumns: ["col1", "col2", "Area", "Count", null],
      records: [["", "", "Region", "Count", "New"], ["", "", "East", "7", "4"]]
    });
    return [first.x, first.y, state.fields.x, state.fields.y];
  })()`);
  assert.deepEqual(result, ['Area', 'Count', 'Region', 'Count']);
});

test('CSV export uses the draft exactly and leaves the project untouched', () => {
  const run = withData({ browserRenderer: true });
  const result = run(`(() => {
    const before = JSON.stringify(state);
    const downloads = [], messages = [];
    downloadBlob = (content, name, mime) => downloads.push({ content, name, mime });
    setStatus = text => messages.push(text);
    const csv = CsvParser.stringifyRecords([["", "Value"], ["A;B", "1,5"], ["", ""]], ";");
    exportCSV(csv, "My table.CSV", 2);
    exportCSV(csv, "", 2);
    return { downloads, messages, untouched: before === JSON.stringify(state) };
  })()`);
  assert.equal(result.untouched, true);
  assert.deepEqual(result.downloads.map(d => d.name), ['My table-export.csv', 'vizdata.csv']);
  assert.equal(result.downloads[0].content, '\uFEFF;Value\r\n"A;B";1,5\r\n;\r\n');
  assert.equal(result.downloads[0].mime, 'text/csv;charset=utf-8');
  assert.match(result.messages[0], /2 rows/);
});

test('CSV counts and footer use the current language and keep user punctuation intact', () => {
  const run = editor();
  for (const [lang, counts] of [
    ['ru', ['1 строка', '2 строки', '11 строк', '21 строка']],
    ['en', ['1 row', '2 rows', '11 rows', '21 rows']]
  ]) {
    const result = run(`(() => {
      i18nSetLang("${lang}");
      const el = {};
      document.querySelector = selector => selector === "#csvName" ? el : null;
      state.csvValues = [{ label: "кВт\\u00b7ч" }];
      state.csvFileName = "unit\\u00b7test.csv";
      state.csv.delimiter = ";";
      updateCsvNameLabel();
      return { counts: [1, 2, 11, 21].map(csvRowCount), label: el.textContent, footer: appSiteMetaLine() };
    })()`);
    assert.deepEqual(result.counts, counts);
    assert.ok(result.label.startsWith('unit\u00b7test.csv (' + counts[0] + ')'));
    assert.ok(result.label.includes(lang === 'ru' ? 'точка с запятой' : 'semicolon'));
    const author = result.footer.match(/<a href="https:\/\/novichkovnet\.github\.io\/"[^>]*>([^<]+)<\/a>/);
    assert.equal(author?.[1], lang === 'ru' ? 'Алексей Новичков' : 'Aleksei Novichkov');
    assert.doesNotMatch(result.label + result.footer, /\s\u00b7\s/);
  }
});

test('deleted CSV columns lose their bindings even when another header takes the same name', () => {
  const run = withData({ browserRenderer: true });
  const result = run(`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelector = () => null;
    state.chartType = "barh";
    state.fields = { x: "City", y: "Amount", series: "Group", pointLabel: "Label" };
    Object.assign(state.facets, {
      mode: "matrix", row: "Country", column: "Team",
      rowFormat: "Country {value}", rowTitles: { A: "North" }, columnTitles: { B: "South" }
    });
    state.texts.axisTitleX = "Amount";
    state.texts.axisTitleY = "Custom places";
    commitCsvTable({
      fileName: "report.csv", delimiter: ";", decimal: ",",
      originalColumns: ["City", "Country", "Category", "Notes", "Sales", "Code"],
      records: [["Town", "Area", "Group", "Amount", "Revenue", "Team"], ["Paris", "A", "B", "text", "2,5", "C"]]
    });
    return { fields: state.fields, facets: state.facets, titles: [state.texts.axisTitleX, state.texts.axisTitleY] };
  })()`);
  assert.deepEqual(result.fields, { x: 'Town', y: 'Revenue', series: '', pointLabel: '' });
  assert.deepEqual(result.titles, ['Revenue', 'Custom places']);
  assert.deepEqual(result.facets, {
    mode: 'wrap', column: 'Area', row: '', columnFormat: 'Country {value}', rowFormat: '{value}',
    columnTitles: { A: 'North' }, rowTitles: {}
  });
});

test('replacing one point axis retains the other axis, labels, series and the surviving facet', () => {
  const run = withData({ browserRenderer: true });
  const result = run(`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelector = () => null;
    state.chartType = "point";
    state.fields = { x: "Old", y: "Y", series: "Set", pointLabel: "Name", pointSwapAxes: true };
    Object.assign(state.facets, { mode: "matrix", row: "Lost", column: "Area", columnTitles: { A: "North" } });
    state.texts.axisTitleX = "Y";
    state.texts.axisTitleY = "Custom X";
    commitCsvTable({
      fileName: "p.csv", delimiter: ",", decimal: ".",
      originalColumns: ["Set", "Y", "Name", "Area", "Z"],
      records: [["Group", "Size", "City", "Zone", "New"], ["B", "1", "Paris", "A", "0"]]
    });
    return { fields: state.fields, facets: state.facets, titles: [state.texts.axisTitleX, state.texts.axisTitleY] };
  })()`);
  assert.deepEqual(result.fields, { x: 'New', y: 'Size', series: 'Group', pointLabel: 'City', pointSwapAxes: true });
  assert.deepEqual(result.titles, ['Size', 'Custom X']);
  assert.equal(result.facets.mode, 'wrap');
  assert.equal(result.facets.column, 'Zone');
  assert.deepEqual(result.facets.columnTitles, { A: 'North' });
  assert.equal(result.facets.row, '');
});

test('removing both axes and facets supports two columns or a single observation column', () => {
  const run = withData({ browserRenderer: true });
  const result = run(`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelector = () => null;
    Object.assign(state.facets, { mode: "matrix", row: "A", column: "B" });
    commitCsvTable({
      fileName: "two.csv", delimiter: ",", decimal: ".",
      originalColumns: ["Count", "Month"], records: [["Count", "Month"], ["7", "May"]]
    });
    return projectDataSlice(state);
  })()`);
  assert.deepEqual(result.fields, { x: 'Month', y: 'Count', series: '', pointLabel: '' });
  assert.deepEqual(result.facets, run('facetDefaults()'));
  const one = run(`(() => {
    commitCsvTable({ records: [["Count"], ["7"]], originalColumns: ["Count"], delimiter: ",", decimal: "." });
    state.chartType = "histogram";
    return [histogramField(), histogramData().counts, readStoredTable()];
  })()`);
  assert.deepEqual(one, ['Count', [1], [{Count: 7}]]);
});

test('unpivoted data can lose a row, column or value field without producing invalid axes', () => {
  const run = editor({ browserRenderer: true });
  const cases = [
    ['line', { row: -1, column: 0, value: 1 }, ['Month', 'Sales'], ['May', '1'], 'Month', 'Sales'],
    ['heatmap', { row: 0, column: -1, value: 1 }, ['City', 'Sales'], ['Paris', '1'], 'City', 'Sales'],
    ['bar', { row: 1, column: 0, value: -1 }, ['Year', 'City'], ['2026', 'Paris'], 'City', 'Year'],
    ['bar', { row: 0, column: -1, value: 1 }, ['City', 'Sales'], ['Paris', '2'], 'City', 'Sales'],
    ['line', { row: -1, column: -1, value: -1 }, ['Sales', 'City'], ['2', 'Paris'], 'City', 'Sales']
  ];
  for (const [chart, matrixFields, headers, cells, x, y] of cases) {
    const result = run(`(() => {
      refreshFieldSelects = render = setStatus = () => {};
      document.querySelector = () => null;
      state.chartType = "${chart}";
      commitCsvTable({
        fileName: "flat.csv", delimiter: ",", decimal: ".",
        records: ${JSON.stringify([headers, cells])}, matrixFields: ${JSON.stringify(matrixFields)}
      });
      return state.fields;
    })()`);
    assert.deepEqual(result, { x, y, series: '' });
  }
});

test('unpivot column roles survive duplicate and blank headers with zero and missing cells', () => {
  const run = editor({ browserRenderer: true });
  const result = run(`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelector = () => null;
    state.chartType = "heatmap";
    commitCsvTable({
      fileName: "test-flat.csv", delimiter: ",", decimal: ".",
      records: [["A", "A", ""], ["North", "Jan", "0"], ["South", "Jan", ""]],
      matrixFields: {row: 0, column: 1, value: 2}
    });
    return projectDataSlice(state);
  })()`);
  assert.deepEqual(result.fields, { x: 'A 2', y: 'col3', series: 'A' });
  assert.deepEqual(result.csvValues, [
    { A: 'North', 'A 2': 'Jan', col3: 0 },
    { A: 'South', 'A 2': 'Jan', col3: '' }
  ]);
});

test('projects referencing the retired sample become editable CSV projects in their original language', () => {
  const run = editor();
  for (const [lang, x, y] of [['ru', 'Дата', 'Алиса Крошкина'], ['en', 'Date', 'Alisa Kroshkina']]) {
    const project = run(`(() => {
      i18nSetLang("${lang}");
      const loaded = {
        dataset: "billionaires", fields: { x: "${x}", y: "${y}" }, texts: { title: "Test" },
        csv: { delimiter: ";", decimal: "${lang === 'ru' ? ',' : '.'}" }
      };
      state = projectState(loaded);
      restoreProjectData(loaded);
      return {
        data: projectDataSlice(state), title: state.texts.title,
        registered: Object.hasOwn(SAMPLES_BY_LANG["${lang}"], loaded.dataset),
        reparsed: parseCsvText(state.csvRawText, { autoDelimiter: false }).rows
      };
    })()`);
    assert.equal(project.registered, false);
    assert.equal(project.title, 'Test');
    assert.equal(project.data.dataset, '__csv__');
    assert.equal(project.data.fields.y, y);
    assert.equal(project.data.csvValues.length, 10);
    assert.equal(Object.keys(project.data.csvValues[0]).length, 11);
    assert.equal(project.data.csvValues[2][x], '2026-03-01');
    assert.equal(project.data.csvValues[2][y], 3.14);
    assert.deepEqual(project.reparsed, project.data.csvValues);
  }
  assert.deepEqual(run(`(() => {
    const loaded = { dataset: "billionaires", csvValues: [{ a: 1, b: 2 }] };
    state = projectState(loaded);
    restoreProjectData(loaded);
    return currentValues();
  })()`), [{ a: 1, b: 2 }]);
});

test('unpivoting a wide CSV keeps dates on a continuous time axis', () => {
  const run = editor();
  const { fields, rows, timeAxis } = run(`(() => {
    const matrix = csvParser.readMatrix("Date;A;B\\n2026-01-01;0;1.5\\n2026-02-01;2;3");
    const result = csvParser.flattenMatrix(matrix, { headerRows: 1, headerColumns: 1 });
    const data = CsvParser.stringify(result.rows, { delimiter: matrix.delimiter });
    state.csvValues = parseCsvText(data).rows;
    state.dataset = "__csv__";
    state.chartType = "line";
    state.fields = { x: result.fields.row, y: result.fields.value, series: result.fields.column };
    const { field, type, scale } = encodingDef().x;
    return {
      fields: result.fields, rows: state.csvValues,
      timeAxis: { field, type, scale: scale.type, dates: axisCategories(field) }
    };
  })()`);
  assert.deepEqual(fields, { row: 'Date', column: 'Column', value: 'Value' });
  assert.deepEqual(rows.map(row => [row.Column, row.Value]), [['A', 0], ['B', 1.5], ['A', 2], ['B', 3]]);
  assert.deepEqual(timeAxis, {
    field: 'Date', type: 'temporal', scale: 'utc',
    dates: ['2026-01-01', '2026-02-01']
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

for (const type of ['barSimple','barhSimple','bar','barh','barStack','barhStack','barStackNorm','barhStackNorm','lollipop','lollipopH']) {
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

test('startup takes each projection color from the default template and leaves saved projects intact', () => {
  const run = editor();
  const saved = run('STARTER_PROJECT.state.style.pointProjections');
  const defaults = run('defaultTemplateEntry().template.style.pointProjections');
  const starter = run('starterProjectState().style.pointProjections');
  for (const axis of ['x', 'y']) {
    assert.deepEqual(starter[axis], { ...saved[axis], color: defaults[axis].color });
  }
  const custom = run(`(() => {
    const style = defaultTemplateEntry().template.style;
    style.pointProjections.x.color = "#123456";
    style.pointProjections.y.color = "#abcdef";
    return starterProjectState().style.pointProjections;
  })()`);
  assert.equal(custom.x.color, '#123456');
  assert.equal(custom.y.color, '#abcdef');
  assert.deepEqual(run('projectState(STARTER_PROJECT.state).style.pointProjections'), saved);
});

test('the examples menu keeps its order, omits unlisted projects and matches icons to opened charts in both languages', () => {
  const run = editor();
  for (const lang of ['ru', 'en']) {
    const menu = run(`(() => {
      i18nSetLang("${lang}");
      SAMPLES = SAMPLES_BY_LANG[i18nLang()];
      const select = {};
      document.getElementById = id => id === "dataset" ? select : null;
      const icons = [];
      globalThis.ChartGuide = {
        addMenuIcons(menu, typeFor){
          for (const id of MENU_EXAMPLE_IDS) icons.push(typeFor(id));
        }
      };
      state = starterProjectState();
      refreshDatasetSelect();
      const ids = Array.from(select.innerHTML.matchAll(/<option value="([^"]+)"/g), m => m[1]);
      const initial = select.value;
      state = exampleProjectState("histogram");
      refreshDatasetSelect();
      return { ids, initial, unlisted: select.value, icons, types: ids.map(id => exampleProjectState(id).chartType) };
    })()`);
    assert.deepEqual(menu.ids, [
      'starWars', 'starWars2', 'starWars3', 'gameOfThrones1', 'gameOfThrones2',
      'gameOfThrones3', 'gameOfThrones4', 'gameOfThrones5', 'russiaInflation', 'usTradeDeficit', 'larryEllison'
    ]);
    assert.equal(menu.initial, 'starWars');
    assert.equal(menu.unlisted, '');
    assert.deepEqual(menu.icons, menu.types);
  }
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
    assert.equal(project.chartType, 'barSimple');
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
    run(`(i18nSetLang("${lang}"), SAMPLES = SAMPLES_BY_LANG.${lang})`);
    for (const id of ['gameOfThrones1', 'gameOfThrones2']) {
      const { style } = run(`exampleProjectState("${id}")`);
      assert.equal(style.markStroke.show, false);
      assert.equal(style.markStroke.width, 0);
      assert.equal(style.heatmap.cellGap, 5);
    }
    const timeline = run('state = exampleProjectState("gameOfThrones4")');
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

test('number format targets follow chart capabilities and numeric fields on the visual axes', () => {
  const run = bubbleExample();
  const targets = type => run(`(state.chartType = "${type}", numberFormatTargets().map(([path]) => path))`);
  const global = 'globalNumberFormat', values = 'valueLabels.numberFormat';
  const x = 'axes.x.labels.numberFormat', y = 'axes.y.labels.numberFormat';
  const end = 'endMarkers.value.numberFormat';
  assert.deepEqual(targets('bubble'), [global, 'bubble.legendNumberFormat', x, y, values]);
  assert.deepEqual(targets('point'), [global, x, y, values]);
  assert.deepEqual(targets('histogram'), [global, x, y, values]);
  run('state.fields.series = "city"');
  assert.deepEqual(targets('heatmap'), [global, 'heatmap.legendNumberFormat', x, values]);
  run('state.fields = {x:"city", y:"income", series:""}');
  assert.deepEqual(targets('barSimple'), [global, y, values]);
  assert.deepEqual(targets('barhSimple'), [global, x, values]);
  for (const type of ['line', 'lineStepBefore', 'lineStepAfter', 'area']) {
    assert.deepEqual(targets(type), [global, y, values, end]);
  }
  run('state.fields.x = "age"');
  assert.deepEqual(targets('barSimple'), [global, x, y, values]);
  run('state.csvValues.forEach((row,i) => row.age = "2024-01-0" + (i+1)) || true');
  assert.deepEqual(targets('line'), [global, y, values, end]);
  assert.deepEqual(targets('barSimple'), [global, y, values]);
});

test('one format covers all numeric labels while individual settings survive changes and reloads', () => {
  const run = bubbleExample();
  const paths = ['axes.x.labels.numberFormat', 'axes.y.labels.numberFormat', 'valueLabels.numberFormat',
    'endMarkers.value.numberFormat', 'heatmap.legendNumberFormat', 'bubble.legendNumberFormat'];
  const formatted = () => run(`[axisNumberFormat("x"), axisNumberFormat("y"), valueLabelNumberFormat(),
    endLabelNumberFormat(), scaleLegendNumberFormat(state.style.heatmap.legendNumberFormat),
    scaleLegendNumberFormat(state.style.bubble.legendNumberFormat)]
    .map(format => formatChartNumber(3.125, ...numberFormatArgs(format)))`);
  run(`(state.dataLocale = "en-US",
    Object.assign(state.style.globalNumberFormat, { preset:"fixed1", prefix:"≈ ", suffix:" m" }))`);
  assert.deepEqual(formatted(), paths.map(() => '≈ 3.1 m'));
  for (const [index, path] of paths.entries()) {
    run(`(editNumberFormat("${path}", "suffix", " #${index}"), true)`);
  }
  run(`(editNumberFormat("globalNumberFormat", "preset", "integer"),
    state = projectState(cloneState(state)), true)`);
  assert.deepEqual(formatted(), paths.map((_, i) => '≈ 3.1 #' + i));
  for (const path of paths) run(`(resetNumberFormat("${path}"), true)`);
  assert.deepEqual(formatted(), paths.map(() => '≈ 3 m'));
  run(`(editNumberFormat("axes.y.labels.numberFormat", "preset", "auto"),
    editNumberFormat("axes.y.labels.numberFormat", "prefix", ""),
    editNumberFormat("axes.y.labels.numberFormat", "suffix", ""),
    state = projectState(cloneState(state)), true)`);
  assert.equal(formatted()[1], '3.13');
  assert.equal(formatted()[0], '≈ 3 m');
});

test('numeric category tick formats follow the visual axis and leave text and dates alone', () => {
  const run = withData({ browserRenderer:true });
  run(`(state.chartType = "barSimple", state.style.globalNumberFormat.suffix = " units",
    state.style.axes.x.labels.numberFormat.prefix = "X ",
    state.style.axes.y.labels.numberFormat.prefix = "Y ")`);
  assert.match(run('encodingDef().x.axis.labelExpr'), /"X "/);
  run('state.chartType = "barhSimple"');
  assert.match(run('encodingDef().y.axis.labelExpr'), /"Y "/);
  run('state.csvValues.forEach((row,i) => row[state.fields.x] = "Group " + i) || true');
  assert.equal(run('encodingDef().y.axis.labelExpr ?? null'), null);
  run('state.csvValues.forEach((row,i) => row[state.fields.x] = "2024-01-0" + (i+1)) || true');
  assert.match(run('encodingDef().y.axis.labelExpr'), /utcFormat/);
});

test('only separators used by the selected number format are offered', () => {
  const run = editor();
  for (const [spec, thousands, decimal] of [
    ['.0f',false,false], [',.0f',true,false], [',.2~f',true,true],
    ['.0%',false,false], ['.1%',false,true], ['.3~s',false,true],
    ['.2e',false,true], ['d',false,false], [',d',true,false], ['n',true,true],
    [',>10.2f',false,true], ['+08,.2f',true,true]
  ]) {
    assert.deepEqual(run(`numberSeparatorUsage("${spec}")`), { thousands, decimal }, spec);
  }
});

test('separator overrides are local to the target, survive reload and can be reset', () => {
  const run = editor({ browserRenderer:true });
  const labels = () => run(`[axisNumberFormat("x"), axisNumberFormat("y"), valueLabelNumberFormat(),
    endLabelNumberFormat(), scaleLegendNumberFormat(state.style.bubble.legendNumberFormat)]
    .map(format => formatChartNumber(12345.6, ...numberFormatArgs(format)))`);
  run(`(state.dataLocale = "en-US",
    editNumberFormat("globalNumberFormat","preset","fixed1"),
    editNumberFormat("globalNumberFormat","thousands","space"),
    editNumberFormat("axes.y.labels.numberFormat","decimal",","),
    editNumberFormat("valueLabels.numberFormat","thousands","narrow"),
    editNumberFormat("globalNumberFormat","thousands","auto"),
    state = projectState(cloneState(state)), true)`);
  assert.deepEqual(labels(), ['12,345.6','12 345,6','12\u202f345.6','12,345.6','12,345.6']);
  run(`(resetNumberFormat("axes.y.labels.numberFormat"), resetNumberFormat("valueLabels.numberFormat"), true)`);
  assert.deepEqual(labels(), Array(5).fill('12,345.6'));
});

test('only the author uses automatic numbers while journalist and designer share settings', () => {
  const run = editor({ browserRenderer:true });
  const labels = () => run(`[axisNumberFormat("x"), axisNumberFormat("y"), valueLabelNumberFormat(),
    endLabelNumberFormat(), scaleLegendNumberFormat(state.style.heatmap.legendNumberFormat),
    scaleLegendNumberFormat(state.style.bubble.legendNumberFormat)]
    .map(format => formatChartNumber(12345.5, ...numberFormatArgs(format)))`);
  const original = run(`(state.dataLocale = "en-US",
    Object.assign(state.style.globalNumberFormat, {preset:"integerPlain", prefix:"$"}),
    editNumberFormat("axes.x.labels.numberFormat", "suffix", " x"),
    state.style.axisNumberFormat.separator = "none", state.style)`);
  const custom = labels();
  assert.equal(custom[0], '$12346 x');
  for (const role of ['journalist','designer']) {
    run('(setFormatRole("author"), state.dataLocale = "en-US")');
    assert.deepEqual(labels(), Array(6).fill('12,345.5'));
    run('state.dataLocale = "ru-RU"');
    assert.deepEqual(labels(), Array(6).fill('12 345,5'));
    run(`(setFormatRole("${role}"), true)`);
    assert.deepEqual(labels(), custom);
    assert.deepEqual(run('state.style'), original);
  }
});

test('integer presets control digit grouping independently of other formats and keep legacy settings', () => {
  const run = editor({ browserRenderer:true });
  const number = (preset, separator, locale = 'ru-RU') => run(`(() => {
    state.dataLocale = "${locale}";
    const format = normalizeNumberFormat({preset:"${preset}", separator:"${separator}", decimal:",", prefix:"≈ ", suffix:" м"});
    return formatChartNumber(1234567.625, ...numberFormatArgs(format));
  })()`);
  for (const [separator, expected] of [['auto','1 234 568'], ['dot','1.234.568'], ['narrow','1\u202f234\u202f568'], ['none','1 234 568']]) {
    assert.equal(number('integerPlain', separator), '≈ 1234568 м');
    assert.equal(number('integerGrouped', separator), '≈ ' + expected + ' м');
  }
  assert.equal(number('integerGrouped','none','en-US'), '≈ 1,234,568 м');
  assert.equal(number('integer','auto','en-US'), '≈ 1,234,568 м');
  assert.equal(number('integer','none'), '≈ 1234568 м');
  assert.equal(number('fixed2','none'), '≈ 1234567,63 м');
  run(`(state.dataLocale = "en-US", editNumberFormat("globalNumberFormat","preset","integerPlain"),
    editNumberFormat("axes.y.labels.numberFormat","preset","integerGrouped"),
    state = projectState(cloneState(state)), true)`);
  assert.equal(run('formatChartNumber(2026, ...numberFormatArgs(axisNumberFormat("x")))'), '2026');
  assert.equal(run('formatChartNumber(2026, ...numberFormatArgs(axisNumberFormat("y")))'), '2,026');
});

test('D3 examples use data separators independently from the interface language', () => {
  const run = editor({ browserRenderer:true });
  run('(i18nSetLang("en"), state.dataLocale = "ru-RU")');
  const examples = () => run('numberFormatExampleRows(valueLabelNumberFormat())');
  assert.deepEqual(examples(), [['.2f','12,5','12,50'], [',.2f','12345,6','12 345,60'], ['.1%','0,125','12,5%']]);
  run('(i18nSetLang("ru"), state.dataLocale = "en-US")');
  assert.deepEqual(examples()[1], [',.2f','12345.6','12,345.60']);
  run('Object.assign(state.style.valueLabels.numberFormat,{separator:"dot", decimal:","})');
  assert.deepEqual(examples()[1], [',.2f','12345,6','12.345,60']);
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
  const run = withData({ browserRenderer:true });
  run('(state.style.valueLabels = {...state.style.valueLabels, show:true, position:"base_in", offsetX:2, offsetY:1})');
  for (const type of ['bar', 'barh', 'barSimple', 'barhSimple', 'lollipop', 'lollipopH', 'barStack', 'barhStack', 'barStackNorm', 'barhStackNorm']) {
    run(`(state.chartType = '${type}')`);
    const horizontal = type.startsWith('barh') || type === 'lollipopH';
    const layer = run('valueLabelLayers()[0]');
    const coordinate = layer.encoding[horizontal ? 'x' : 'y'];
    if (type.includes('Stack')) assert.equal(coordinate.field, '__stk0');
    else assert.equal(coordinate.datum, 0);
    chartScene(run, marks => {
      const labels = marks('text');
      assert.equal(labels.length, 3, type);
      for (const label of labels) {
        assert.equal(label.align, horizontal ? 'left' : 'center', type);
        assert.equal(label.baseline, horizontal ? 'middle' : 'bottom', type);
        assert.equal(label.dx, horizontal ? 6 : 2, type);
        assert.equal(label.dy, horizontal ? 1 : -3, type);
      }
    });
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

test('Data, Typography and Number format share locale options and one change per selection', () => {
  const run = editor();
  const result = run(`(() => {
    const changes = [];
    let stopped = 0;
    globalThis.Option = function(text, value){ Object.assign(this, {text, value}); };
    globalThis.Event = function(type, init){ Object.assign(this, {type}, init); };
    const data = {
      value:state.dataLocale, options:[new Option('English', 'en-US'), new Option('Russian', 'ru-RU')],
      dispatchEvent(event){
        changes.push([event.type, event.bubbles, state.dataLocale, this.value]);
        state.dataLocale = this.value;
        sync();
      }
    };
    const pickers = ['typographLocale', 'numberFormatLocale'].map(id => ({
      id, options:[], replaceChildren(...options){ this.options = options; },
      addEventListener(type, fn){ this[type] = fn; }
    }));
    document.getElementById = id => id === 'dataLocale' ? data : null;
    document.querySelectorAll = selector => selector === '.data-locale-picker' ? pickers : [];
    const sync = bindDataLocalePickers();
    sync();
    const values = () => [data, ...pickers].map(el => el.value);
    const snapshots = [values()];
    data.value = 'ru-RU';
    data.dispatchEvent(new Event('change', {bubbles:true}));
    snapshots.push(values());
    data.options[0].text = 'Английская';
    data.options.push(new Option('en-GB', 'en-GB'));
    sync();
    for (const [i, value] of ['en-US', 'en-GB'].entries()) {
      pickers[i].value = value;
      pickers[i].change({target:pickers[i], stopPropagation(){ stopped++; }});
      snapshots.push(values());
    }
    return {snapshots, changes, stopped, labels:pickers.map(el => el.options.map(o => o.text))};
  })()`);
  const locales = ['en-US', 'ru-RU', 'en-US', 'en-GB'];
  assert.deepEqual(result.snapshots, locales.map(value => [value, value, value]));
  assert.deepEqual(result.changes, locales.slice(1).map((value, i) => ['change', true, locales[i], value]));
  assert.equal(result.stopped, 2);
  assert.deepEqual(result.labels, Array(2).fill(['Английская', 'Russian', 'en-GB']));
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

test('CSV source settings survive a locale switch and project reload without reinterpreting rejected values', () => {
  const run = editor({ browserRenderer: true });
  const result = run(String.raw`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelector = () => null;
    document.querySelectorAll = () => [];
    state.dataLocale = "ru-RU";
    const format = CsvParser.sourceFormat("en-US");
    const records = [
      ["Date", "Amount", "Time", "Other"],
      ["03/04/2026", "1,234.50", "2:30 PM", "31.12.2026"],
      ["03/16/2026", "10.00", "12:01 AM", "1 234,50"]
    ];
    commitCsvTable({ fileName: "foreign.csv", delimiter: ";", format, records });
    const raw = state.csvRawText;
    const original = currentValues();
    const types = ["Date", "Amount", "Time", "Other"].map(continuousFieldType);
    state.dataLocale = "en-US";
    reparseCsvIfLoaded("ru-RU");
    const switched = currentValues();
    state.dataLocale = "ru-RU";
    reparseCsvIfLoaded("en-US");
    const saved = JSON.parse(JSON.stringify(buildProjectPayload()));
    const loaded = { ...saved.state, ...saved.data };
    const reopen = () => {
      state = projectState(loaded);
      restoreProjectData(loaded);
      return currentValues();
    };
    const cached = reopen();
    delete loaded.csvValues;
    const reparsed = reopen();
    const kept = state.csvRawText === raw && raw.includes("03/04/2026;1,234.50;2:30 PM");
    commitCsvTable({ delimiter: ";", format: CsvParser.sourceFormat("ru-RU"),
      records: [["Label", "Value"], ["A", "1.25"], ["B", "2.50"]] });
    return { original, types, switched, cached, reparsed, kept, rejectedType: continuousFieldType("Value") };
  })()`);
  const expected = [
    { Date: '2026-03-04', Amount: 1234.5, Time: '14:30', Other: '31.12.2026' },
    { Date: '2026-03-16', Amount: 10, Time: '00:01', Other: '1 234,50' }
  ];
  assert.deepEqual(result, {
    original: expected, types: ['temporal', 'quantitative', 'nominal', 'nominal'],
    switched: expected, cached: expected, reparsed: expected, kept: true, rejectedType: 'nominal'
  });
});

test('locale changes never reinterpret saved decimal fractions as thousands or change numeric axes', () => {
  for (const [locale, other, decimal, input] of [
    ['ru-RU', 'en-US', '', ['1,234', '0,125', '12,50', '1.234,50']],
    ['en-US', 'ru-RU', '', ['1.234', '0.125', '12.50', '1,234.50']],
    ['ru-RU', 'en-US', '.', ['1.234', '0.125', '12.50', '1,234.50']],
    ['en-US', 'ru-RU', ',', ['1,234', '0,125', '12,50', '1.234,50']]
  ]) {
    const run = editor({ browserRenderer: true });
    const result = run(`(() => {
      refreshFieldSelects = render = setStatus = () => {};
      document.querySelector = () => null;
      document.querySelectorAll = () => [];
      state.chartType = "line";
      state.dataLocale = "${locale}";
      const records = [["ID", "Amount"], ...${JSON.stringify(input)}.map((n, i) => ["A" + i, n])];
      commitCsvTable({ fileName: "amount.csv", delimiter: ",", decimal: "${decimal}", records });
      state.fields = { x: "ID", y: "Amount", series: "" };
      const check = () => [encodingDef().y.type, ...currentValues().map(row => row.Amount)];
      const original = check();
      const raw = state.csvRawText;
      state.dataLocale = "${other}";
      reparseCsvIfLoaded("${locale}");
      const switched = check();
      const saved = JSON.parse(JSON.stringify(buildProjectPayload()));
      const loaded = { ...saved.state, ...saved.data };
      delete loaded.csvValues;
      state = projectState(loaded);
      restoreProjectData(loaded);
      const reopened = check();
      state.dataLocale = "${locale}";
      reparseCsvIfLoaded("${other}");
      return { original, switched, reopened, back: check(), unchanged: raw === state.csvRawText };
    })()`);
    const expected = ['quantitative', 1.234, 0.125, 12.5, 1234.5];
    assert.deepEqual(result, { original: expected, switched: expected, reopened: expected, back: expected, unchanged: true });
  }
});

test('applied date columns retain the same days and time axis after locale changes and JSON reload', () => {
  for (const [locale, other, first, last] of [
    ['ru-RU', 'en-US', '04.03.2026', '31.03.2026'],
    ['en-US', 'ru-RU', '03/04/2026', '03/31/2026']
  ]) {
    const run = editor({ browserRenderer: true });
    const result = run(`(() => {
      refreshFieldSelects = render = setStatus = () => {};
      document.querySelector = () => null;
      document.querySelectorAll = () => [];
      state.chartType = "line";
      state.dataLocale = "${locale}";
      commitCsvTable({ fileName: "time.csv", delimiter: ";", decimal: ".", records: [
        ["Date", "Value", "Time", "Date", "Notes"],
        ["${first}", "1.5", "12:00 AM", "${first} 13:15", "2026-03-04"],
        ["", "", "", "", ""],
        ["${last}", "0", "1:15 PM", "${last} 22:30:01.123", "n/a"]
      ] });
      state.fields = { x: "Date", y: "Value", series: "" };
      const before = currentValues();
      state.dataLocale = "${other}";
      reparseCsvIfLoaded();
      const saved = JSON.parse(JSON.stringify(buildProjectPayload()));
      const loaded = { ...saved.state, ...saved.data };
      state = projectState(loaded);
      restoreProjectData(loaded);
      return {
        before, after: currentValues(), locale: state.dataLocale, axis: encodingDef().x.type,
        grid: csvParser.readMatrix(state.csvRawText, ";", {checkLimits:true}).records
      };
    })()`);
    assert.equal(result.locale, other);
    assert.equal(result.axis, 'temporal');
    assert.deepEqual(result.after, result.before);
    assert.deepEqual(result.after, [
      { Date: '2026-03-04', Value: 1.5, Time: '00:00', 'Date 2': '2026-03-04T13:15:00.000Z', Notes: '2026-03-04' },
      { Date: '2026-03-31', Value: 0, Time: '13:15', 'Date 2': '2026-03-31T22:30:01.123Z', Notes: 'n/a' }
    ]);
    assert.deepEqual(result.grid[0], ['Date', 'Value', 'Time', 'Date', 'Notes']);
    assert.deepEqual(result.grid[2], ['', '', '', '', '']);
  }
});

test('local dates from older projects and generator rows survive a switch to another locale', () => {
  const run = editor();
  const result = run(`(() => {
    refreshFieldSelects = render = setStatus = () => {};
    document.querySelector = () => null;
    const source = [{date:"03/04/2026", value:1}, {date:"05/06/2026", value:2}];
    const loaded = { dataLocale: "en-US", dataset: "__csv__", csvValues: source,
      csvRawText: "date,value\\n03/04/2026,1\\n05/06/2026,2" };
    state = projectState(loaded);
    restoreProjectData(loaded);
    const before = currentValues();
    state.dataLocale = "ru-RU";
    reparseCsvIfLoaded("en-US");
    return { before, after: currentValues(), original: source[0].date };
  })()`);
  assert.equal(result.original, '03/04/2026');
  assert.deepEqual(result.before.map(row => row.date), ['2026-03-04', '2026-05-06']);
  assert.deepEqual(result.after, result.before);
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

test('legacy axes copy their line paint to ticks once, including flat axisColor', () => {
  const run = withData();
  const flat = run('migrateStyle({axisColor:"#567890"}).axes');
  for (const axis of Object.values(flat)) {
    assert.deepEqual([axis.line.color, axis.ticks.color], ['#567890', '#567890']);
  }
  const axes = run(`(() => {
    state.style = migrateStyle({ text:{}, axes:{
      x:{ line:{color:"#123456", opacity:0.4}, ticks:{length:7} },
      y:{ line:{color:"#345678", opacity:0.7}, ticks:{opacity:0} }
    } });
    Object.assign(state.style.axes.x.line, { color:"#abcdef", opacity:1 });
    return projectState(cloneState(state)).style.axes;
  })()`);
  assert.deepEqual([axes.x.ticks.color, axes.x.ticks.opacity, axes.x.ticks.length], ['#123456', 0.4, 7]);
  assert.deepEqual([axes.y.ticks.color, axes.y.ticks.opacity], ['#345678', 0]);
});

test('Vega renders distinct line and tick colors and opacity on both axes', () => {
  const run = withData({ browserRenderer: true });
  const spec = run(`(() => {
    state.style = mergeStyle(state.style, {axes:{
      x:{ line:{color:"#ff0000", opacity:0.5}, ticks:{color:"#00ff00", opacity:1} },
      y:{ line:{color:"#112233", opacity:1}, ticks:{color:"#0000ff", opacity:0.25} }
    }});
    return compileChartVegaSpec();
  })()`);
  const view = new vega.View(vega.parse(spec), { renderer:'none' });
  try {
    view.run();
    const marks = view.scenegraph().root.items[0].items.filter(mark => mark.role === 'axis')
      .flatMap(axis => axis.items[0].items);
    const stroke = (side, role) => marks.find(m => m.group.orient === side && m.role === role).items[0].stroke;
    assert.equal(stroke('bottom', 'axis-domain'), 'rgba(255,0,0,0.5)');
    assert.equal(stroke('bottom', 'axis-tick'), '#00ff00');
    assert.equal(stroke('left', 'axis-domain'), '#112233');
    assert.equal(stroke('left', 'axis-tick'), 'rgba(0,0,255,0.25)');
  } finally {
    view.finalize();
  }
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

test('text reset clears the header, comment and footer, restores mapped axis titles and preserves axis and facet settings', () => {
  const run = withData();
  const result = run(`(() => {
    const fields = ["title", "subtitle", "axisTitleX", "axisTitleY", "comment", "footSrc", "footCopy"];
    state.chartType = "barh";
    Object.assign(state.texts, { title:"Title", subtitle:"Sub", axisTitleX:"Sales", axisTitleY:"Period",
      comment:"A{nbsp}B", footerSources:"Data", footerCopyright:"© 2026", legendTitle:"Series" });
    const nodes = Object.fromEntries(TEXT_PANEL_BINDINGS.map(([id,path]) => [id, {value:getPath(state,path)}]));
    document.getElementById = id => nodes[id] || null;
    document.querySelectorAll = () => [];
    state.style.axes.x.title.show = false;
    state.style.axes.x.range.min = 5;
    state.style.axes.y.labels.angle = 45;
    state.style.facets.showTitles = false;
    Object.assign(state.facets, { mode:"matrix", column:"Год", row:"Значение",
      columnFormat:"Year {value}", rowFormat:"Row {value}", columnTitles:{2016:"First"}, rowTitles:{12:"Row"} });
    state.style.bubble.legendTitle = "Size";
    const expected = cloneState(state);
    Object.assign(expected.texts, { title:"", subtitle:"", comment:"", footerSources:"", footerCopyright:"",
      axisTitleX:"Значение", axisTitleY:"Год" });
    let records = 0, renders = 0;
    projectHistory = { record(){ records++; } };
    render = () => renders++;
    clearPanelTexts();
    const saved = buildProjectPayload().state;
    state = projectState(saved);
    syncAxisTitlesFromFields(true);
    return { unchanged:JSON.stringify(expected) === JSON.stringify(saved),
      fields:fields.map(id => nodes[id].value), axes:[state.texts.axisTitleX, state.texts.axisTitleY], records, renders };
  })()`);
  assert.deepEqual(result, { unchanged:true, fields:['','','Значение','Год','','',''],
    axes:['Значение','Год'], records:1, renders:1 });
});

test('frame text reuses the plot until line wrapping, axis changes or a pending full render', async () => {
  const run = withData();
  const result = await run.async(`(async () => {
    const nodes = { status: {}, chromeTitle: {style:{}}, chromeComment: {style:{}}, chromeFooter: {style:{}} };
    for (const id of TEXT_INPUT_IDS) {
      nodes[id] = { id, addEventListener(event, handler) { this[event] = handler; } };
    }
    nodes.viz = {style:{}, clientWidth:400,
      get clientHeight(){ return nodes.chromeTitle.innerHTML?.includes("<br>") ? 260 : 300; }
    };
    document.getElementById = id => nodes[id] || null;
    document.querySelector = s => nodes[s.slice(1)] || null;
    state.style.showLegend = false;
    Object.assign(state.facets, { mode:"wrap", column:"Год" });
    bindControls();
    const type = (id, value) => { nodes[id].value = value; nodes[id].input(); };
    let queued, embeds = 0;
    globalThis.setTimeout = fn => queued = fn;
    globalThis.clearTimeout = () => { queued = null; };
    async function flush(){
      const callback = queued;
      queued = null;
      if (callback) await callback();
      return embeds;
    }
    syncAxisTickControls = syncEndLabelControls = nextFrames = ensureSpecFonts =
      waitPlotSlotStable = fitPlotViewToSlot = () => {};
    embedOnce = () => currentView = { id: ++embeds };
    chartDataWarning = () => "warning";
    render();
    await flush();
    type("title", "A < B");
    type("comment", "Note");
    type("footSrc", "Data{br}Source");
    type("footCopy", "Author");
    const first = [await flush(), nodes.chromeTitle.innerHTML, nodes.chromeComment.innerHTML,
      nodes.chromeFooter.innerHTML, nodes.status.textContent];
    type("title", "A{br}B");
    const wrapped = await flush();
    type("axisTitleX", "Time");
    const axis = await flush();
    render();
    type("title", "C{br}D");
    const pending = await flush();
    return {first, wrapped, axis, pending, title:state.texts.title, html:nodes.chromeTitle.innerHTML};
  })()`);
  assert.equal(result.first[0], 1);
  assert.match(result.first[1], /A &lt; B/);
  assert.match(result.first[2], /Note/);
  assert.match(result.first[3], /Data<br>Source<br>Author/);
  assert.equal(result.first[4], 'warning');
  assert.deepEqual([result.wrapped, result.axis, result.pending], [2, 3, 4]);
  assert.equal(result.title, 'C{br}D');
  assert.match(result.html, /C<br>D/);
});

test('field selectors follow visual X and Y across chart types without changing the saved data roles', () => {
  const run = withData();
  run(`(() => {
    i18nSetLang("ru");
    state.csvValues = state.csvValues.map((row, i) => ({...row, City: "City " + i, Units: i + 1}));
    state.chartType = "bar";
    state.texts.axisTitleX = "Период";
    state.texts.axisTitleY = "Объём";
    const select = () => ({ tagName: "SELECT", addEventListener(event, listener) { this.change = listener; } });
    const controls = { fieldX: select(), fieldY: select(), chartType: select(), fieldXLabel: {}, fieldYLabel: {} };
    document.getElementById = id => controls[id] ?? null;
    document.querySelectorAll = () => [];
    syncChartTypeUI = syncFieldControls;
    render = () => {};
    bindControls();
    globalThis.choose = (id, value) => {
      controls[id].value = value;
      controls[id].change();
      const {x,y} = encodingDef();
      return [controls.fieldX.value, controls.fieldY.value, x.field, y.field];
    };
    globalThis.fieldLabels = () => [controls.fieldXLabel.textContent, controls.fieldYLabel.textContent];
    return true;
  })()`);
  for (const type of ['barhSimple', 'barh', 'barhStack', 'barhStackNorm', 'lollipopH']) {
    assert.deepEqual(run(`choose("chartType", "${type}")`), ['Значение','Год','Значение','Год']);
    assert.deepEqual(run('fieldLabels()'), ['Ось X / значение', 'Ось Y / категория']);
  }
  assert.deepEqual(run('choose("fieldX", "Units")'), ['Units','Год','Units','Год']);
  assert.deepEqual(run('[state.texts.axisTitleX,state.texts.axisTitleY]'), ['Units','Период']);
  assert.deepEqual(run('choose("fieldY", "City")'), ['Units','City','Units','City']);
  assert.deepEqual(run('(() => { const {fields} = buildProjectPayload().data; return [fields.x, fields.y]; })()'),
    ['City', 'Units']);
  for (const type of ['barSimple', 'lollipop', 'bar', 'barStack', 'barStackNorm', 'line']) {
    assert.deepEqual(run(`choose("chartType", "${type}")`), ['City','Units','City','Units']);
    assert.deepEqual(run('fieldLabels()'), ['Ось X / категория', 'Ось Y / значение']);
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
    run('(state.style.markStroke = {show:true, width:3.5, color:"#123456", opacity:0.35})');
    const outlined = run('markDef()');
    assert.equal(outlined.stroke, '#123456');
    assert.equal(outlined.strokeWidth, 3.5);
    assert.equal(outlined.strokeOpacity, 0.35);
    assert.equal(outlined.fillOpacity, initial.fillOpacity);
    assert.equal(outlined.color, initial.color);
    run('(state.style.markStroke.show = false)');
    assert.equal(run('markDef().strokeWidth'), 0);
  });
}
test('lollipop head and scatter point shapes are independent across project and template loads', () => {
  const run = withData();
  const legacy = run('projectState({style:{pointShape:"tick",lollipopHeadDiameter:14}}).style');
  assert.equal(legacy.lollipopHeadShape, 'circle');
  assert.equal(legacy.lollipopHeadDiameter, 14);
  assert.deepEqual(legacy.lollipopTick, {thickness:2, width:60, unit:'percent'});
  const saved = run(`(() => {
    setTemplateState({style:{lollipopHeadShape:"tick", lollipopTick:{width:26, thickness:2.5, unit:"pixels"}}});
    state.chartType = "lollipopH";
    return projectState(JSON.parse(JSON.stringify(state))).style;
  })()`);
  assert.equal(saved.lollipopHeadShape, 'tick');
  assert.deepEqual(saved.lollipopTick, {width:26, thickness:2.5, unit:'pixels'});
  assert.equal(saved.pointShape, 'circle');
  assert.equal(saved.pointTick.width, 60);
  assert.deepEqual(run('migrateStyle({lollipopTick:{width:125,thickness:0}}).lollipopTick'),
    {thickness:0.1,width:100,unit:'percent'});
});

for (const type of ['lollipop', 'lollipopH']) {
  test(`${type}: ticks center on stems and use the category or series step`, () => {
    const run = withData({browserRenderer:true});
    const horizontal = type === 'lollipopH';
    const [value, cat] = horizontal ? ['x','y'] : ['y','x'];
    const [length, thickness] = horizontal ? ['height','width'] : ['width','height'];
    run(`(() => {
      state.chartType = "${type}";
      state.csvValues = [-3,0,5,7].map((v,i) => ({item:"ABCD"[i], year:2023+(i>>1), team:"AB"[i%2], v}));
      Object.assign(state.style, {lollipopHeadShape:"tick", lollipopHeadDiameter:0, lollipopStemWidth:1.5, markOpacity:0.75});
      state.style.negativeBars = {enabled:true, color:"#c34555"};
      Object.assign(state.style.valueLabels, {show:true, position:"top_out"});
      return true;
    })()`);
    for (const grouped of [false,true]) for (const unit of ['percent','pixels']) {
      run(`(state.fields={x:"${grouped ? 'year' : 'item'}", y:"v", series:"team"},
        state.style.lollipopTick={unit:"${unit}",width:42.5,thickness:3.5})`);
      chartScene(run, (marks, view) => {
        const heads = marks('rect'), stems = marks('rule'), labels = marks('text');
        assert.deepEqual([heads.length,stems.length,labels.length,marks('symbol').length], [4,4,4,0]);
        const step = view.scale(cat).step() / (grouped ? 2 : 1);
        for (const head of heads) {
          const match = mark => mark.datum.v === head.datum.v;
          const stem = stems.find(match), label = labels.find(match);
          assert.equal(head[thickness], 3.5);
          assert.ok(Math.abs(head[length] - (unit === 'pixels' ? 42.5 : step * 0.425)) < 1e-6);
          assert.ok(Math.abs(head[cat] + head[length]/2 - stem[cat]) < 1e-6);
          assert.ok(Math.abs(head[value] + head[thickness]/2 - stem[value]) < 1e-6);
          assert.equal(stem[value], view.scale(value)(head.datum.v));
          assert.equal(stem[cat], label[cat]);
          assert.equal(stem.strokeWidth, 1.5);
          assert.equal(head.fillOpacity, 0.75);
          assert.equal(head.opacity, 1);
          assert.equal(stem.opacity, 0.75);
          assert.equal(head.fill, stem.stroke);
          assert.equal(head.fill === '#c34555', head.datum.v < 0);
          assert.equal(Math.abs(horizontal ? label.dx : label.dy), run('VL_EDGE_GAP') + 3.5 / 2);
        }
      });
    }
    run('(state.style.lollipopStemWidth=0, state.style.markStroke={show:true,width:1,color:"#abcdef"})');
    chartScene(run, marks => {
      assert.equal(marks('rule').length, 0);
      assert.equal(marks('rect').length, 4);
      assert.equal(marks('rect')[0].stroke, '#abcdef');
    });
    run('state.style.lollipopHeadShape="circle"');
    assert.equal(run('lollipopChartLayers()[0].mark.opacity'), 0);
  });

  test(`${type}: a series coloring distinct categories keeps dots on their ticks and end labels inside the plot`, () => {
    const run = withData({ browserRenderer:true });
    const horizontal = type === 'lollipopH';
    const [axis, category] = horizontal ? ['x','y'] : ['y','x'];
    run(`(() => {
      state.chartType = "${type}";
      state.csvValues = [{ item:"A", team:"East", n:-10 }, { item:"B", team:"West", n:10 }];
      state.fields = { x:"item", y:"n", series:"team" };
      Object.assign(state.style.axes.${axis}.range, { min:-10, max:10 });
      Object.assign(state.style.valueLabels, { show:true, position:"top_out" });
      return true;
    })()`);
    chartScene(run, (marks, view) => {
      const ticks = view.scale(category), values = view.scale(axis);
      for (const dot of marks('symbol')) {
        const label = marks('text').find(t => t.datum.item === dot.datum.item);
        assert.equal(dot[category], ticks(dot.datum.item) + ticks.bandwidth() / 2);
        assert.ok(label.bounds[axis + '1'] >= Math.min(...values.range()));
        assert.ok(label.bounds[axis + '2'] <= Math.max(...values.range()));
      }
    });
  });

  test(`${type}: only negative stems and heads override the element or series color`, () => {
    const run = withData({ browserRenderer:true });
    const horizontal = type === 'lollipopH';
    const [axis, category] = horizontal ? ['x','y'] : ['y','x'];
    const rows = run(`(() => {
      state.chartType = "${type}";
      state.csvValues = [-4,0,7,-3].map((n,i) => ({
        store:"ABCD"[i], group:"AABB"[i], region:i%2 ? "West" : "East", "Δ sales":n
      }));
      Object.assign(state.style, { markColor:"#187e77", colorMode:"custom",
        seriesColors:{East:"#aa00ff", West:"#ccff00"} });
      state.style.negativeBars.color = "#c34555";
      Object.assign(state.style.valueLabels, { show:true, position:"top_out" });
      return state.csvValues;
    })()`);
    for (const grouped of [false, true]) {
      run(`state.fields = {x:"${grouped ? 'group' : 'store'}", y:"Δ sales", series:"${grouped ? 'region' : ''}"}`);
      for (const enabled of [true, false]) {
        run(`state.style.negativeBars.enabled = ${enabled}`);
        chartScene(run, (marks, view) => {
          const stems = marks('rule'), heads = marks('symbol'), labels = marks('text');
          assert.deepEqual([stems.length, heads.length, labels.length], [4,4,4]);
          assert.equal(new Set(heads.map(h => h[category])).size, 4);
          for (const row of rows) {
            const value = row['Δ sales'];
            const match = mark => mark.datum['Δ sales'] === value;
            const stem = stems.find(match), head = heads.find(match), label = labels.find(match);
            const normal = grouped ? (row.region === 'East' ? '#aa00ff' : '#ccff00') : '#187e77';
            const color = enabled && value < 0 ? '#c34555' : normal;
            assert.deepEqual([stem.stroke, head.fill], [color, color]);
            assert.equal(stem[axis + '2'], view.scale(axis)(0));
            assert.equal(head[axis], view.scale(axis)(value));
            assert.equal(stem[category], head[category]);
            assert.equal(label[category], head[category]);
            const before = horizontal ? value < 0 : value >= 0;
            assert.ok(before ? label.bounds[axis + '2'] < head.bounds[axis + '1']
              : label.bounds[axis + '1'] > head.bounds[axis + '2'], 'outside label at ' + value);
          }
        });
      }
    }
  });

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
  assert.deepEqual(run('migrateStyle(JSON.parse(JSON.stringify(state.style))).markStroke'), {show:true,width:2.5,color:'#654321',opacity:1});
  assert.equal(run('migrateStyle({markColor:"#ffffff"}).markStroke.show'), false);
  run('(state.style.markStroke.width = -5)');
  assert.equal(run('markStrokeDef().strokeWidth'), 0);
});

test('outline opacity is independent of fill in projects, templates and rendered marks', () => {
  for (const [chart, kind] of [['barSimple','rect'], ['lollipop','symbol'], ['bubble','symbol'], ['point','symbol'], ['heatmap','rect']]) {
    const run = chart === 'bubble' ? bubbleExample() : chart === 'heatmap' ? heatmapExample() : withData({browserRenderer:true});
    run(`(state.chartType="${chart}")`);
    for (const opacity of [0, 0.35, 1]) {
      run(`(setTemplateState({style:{markOpacity:0.6, markStroke:{show:true, color:"#654321", opacity:${opacity}}}}), true)`);
      assert.equal(run('projectState(JSON.parse(JSON.stringify(state))).style.markStroke.opacity'), opacity);
      chartScene(run, marks => {
        const shapes = marks(kind).filter(m => m.stroke === '#654321');
        assert.ok(shapes.length, chart);
        for (const shape of shapes) {
          assert.equal(shape.strokeOpacity, opacity, chart);
          assert.equal(shape.fillOpacity, 0.6, chart);
          assert.equal(shape.opacity ?? 1, 1, chart);
        }
      });
    }
  }
});

test('line end settings follow the chart type without losing marker or label preferences', () => {
  const run = withData();
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const menu = html.match(/<select\b[^>]*\bid="chartType"[^>]*>([\s\S]*?)<\/select>/)[1];
  const types = [...menu.matchAll(/<option value="([^"]+)"/g)].map(match => match[1]);
  const supported = ['line', 'lineStepBefore', 'lineStepAfter', 'area'];
  assert.ok(supported.every(type => types.includes(type)));
  run('Object.assign(state.style.endMarkers.right, { marker:true, label:true })');
  for (const type of types) {
    run(`state.chartType = '${type}'`);
    const show = supported.includes(type);
    assert.equal(run('supportsLineEnds()'), show, type);
    assert.equal(run('hasEndLabels()'), show, type);
    assert.equal(run('endMarkerLayers().length > 0'), show, type);
    const keys = run('visibleTextKeys()');
    assert.equal(keys.includes('endName'), show, type);
    assert.equal(keys.includes('endValue'), show, type);
    assert.equal(keys.includes('pointLabelName'), ['point', 'bubble'].includes(type), type);
  }
  assert.equal(run('state.style.endMarkers.right.marker && state.style.endMarkers.right.label'), true);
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

test('local fonts use the embedded list at startup and fetch fonts.json only on HTTP refresh', async () => {
  const run = editor();
  const result = await run.async(`(async () => {
    document.baseURI = 'https://example.test/vizdata/index.html';
    globalThis.location = new URL(document.baseURI);
    globalThis.window = { __CHART_FONTS_MANIFEST__: ['Fonts/Fonts Example.otf'] };
    const calls = [];
    globalThis.fetch = async (url, opts) => {
      calls.push([url, opts.cache]);
      return { ok: true, json: async () => ['Updated.otf'] };
    };
    const [initial] = await collectLocalFontEntries();
    const startupCalls = calls.length;
    const [refresh] = await collectLocalFontEntries({ refresh: true });
    location = new URL('file:///vizdata/index.html');
    const [offline] = await collectLocalFontEntries({ refresh: true });
    return { calls, startupCalls, url: initial.faces[0].url, updated: refresh.family,
      offline: offline.family, script: fontFileRel('fonts-manifest.js') };
  })()`);
  assert.deepEqual(result, {
    calls: [['https://example.test/vizdata/Fonts/fonts.json', 'no-store']],
    startupCalls: 0, url: './Fonts/Fonts%20Example.otf', updated: 'Updated',
    offline: 'Fonts Example', script: './Fonts/fonts-manifest.js'
  });
});

test('a project saved with a font directory prefix finds the selected local family', () => {
  const run = editor();
  const font = run(`(() => {
    LOCAL_FONT_OPTIONS = [["'HSESans', sans-serif", "HSESans"]];
    return normalizeFontCss("'Fonts/subfolder/HSESans', sans-serif");
  })()`);
  assert.equal(font, "'HSESans', sans-serif");
});

test('UI tokens use the original upright Latin face without the full JetBrains Mono bundle', () => {
  const VizdataFontBundles = {};
  const assets = new URL('../assets/webfonts/', import.meta.url);
  vm.runInNewContext(readFileSync(new URL('jetbrains-mono.js', assets), 'utf8'), { VizdataFontBundles });
  const latin = VizdataFontBundles['JetBrains Mono'].split('/* latin */')[1].split('}')[0];
  assert.match(latin, /font-style: normal/);
  const face = Buffer.from(latin.match(/base64,([^)]+)/)[1], 'base64');
  assert.deepEqual(readFileSync(new URL('jetbrains-mono-latin.woff2', assets)), face);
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

test('grid settings round-trip independently and older projects keep the original grid', () => {
  const run = withData();
  const axes = run(`(() => {
    const old = projectState({ style:{ text:{}, axes:{ x:{ grid:{ width:2 } } } } });
    state.style = old.style;
    state.style.axes.x.grid.position = "between";
    state.style.axes.x.grid.continuous = true;
    state.style.axes.y.grid.extent = "labels";
    return projectState(cloneState(state)).style.axes;
  })()`);
  assert.deepEqual([axes.x.grid.position, axes.x.grid.extent, axes.x.grid.width], ['between', 'plot', 2]);
  assert.deepEqual([axes.y.grid.position, axes.y.grid.extent], ['ticks', 'labels']);
  assert.deepEqual([axes.x.grid.continuous, axes.y.grid.continuous], [true, false]);
});

test('hidden axes retain grid, scales, reference lines and saved axis settings', () => {
  const run = withData({ browserRenderer: true });
  const spec = run(`(() => {
    state.chartType = "line";
    state.style.axes.x.position = state.style.axes.y.position = "none";
    state.style.axes.x.grid.show = false;
    state.style.axes.y.grid.extent = "labels";
    state.style.axes.y.referenceLines.custom = [{value:18, label:"Goal"}];
    state.style = projectState(cloneState(state)).style;
    return compileChartVegaSpec();
  })()`);
  assert.deepEqual(spec.axes.map(a => [a.scale, a.grid]), [['y', true]]);
  assert.equal(spec.axes[0].encode?.grid, undefined);
  assert.ok(spec.scales.some(s => s.name === 'x'));
  assert.equal(run('referenceLineLayers(encodingDef()).rules.length'), 1);
  assert.equal(run('state.style.axes.y.labels.show'), true);
  run('state.style.axes.y.position = "right"');
  assert.equal(run('compileChartVegaSpec().axes.find(a => !a.grid).orient'), 'right');
});

test('both sides use one grid with matching ticks, aligned labels and outward titles', () => {
  const run = withData({ browserRenderer: true });
  const spec = run(`(() => {
    state.chartType = "line";
    Object.assign(state.texts, {axisTitleX:"Year", axisTitleY:"Sales"});
    for (const axis of Object.values(state.style.axes)) {
      axis.position = "both";
      Object.assign(axis.grid, {extent:"labels", position:"between"});
    }
    state.style.axes.y.labels.align = "left";
    state.style.axes.y.labels.numberFormat.suffix = " kg";
    state.style.axes.y.title.align = "top";
    state.style.axes.x.labels.angle = -45;
    state.style = projectState(cloneState(state)).style;
    return compileChartVegaSpec();
  })()`);
  const view = new vega.View(vega.parse(spec), { renderer:'none' });
  try {
    view.run();
    const parts = view.scenegraph().root.items[0].items.filter(mark => mark.role === 'axis')
      .flatMap(axis => axis.items[0].items);
    const marks = (side, role) => parts.find(m => m.group.orient === side && m.role === 'axis-' + role);
    assert.equal(parts.filter(m => m.role === 'axis-grid').length, 2);
    for (const [side, other, along, across, size] of [['bottom','top','x','y','height'], ['left','right','y','x','width']]) {
      const ticks = s => marks(s, 'tick').items.map(item => item[along]);
      assert.deepEqual(ticks(side), ticks(other));
      const labels = s => marks(s, 'label').items.map(item => item.text);
      assert.deepEqual(labels(side), labels(other));
      const grid = marks(side, 'grid').items;
      assert.equal(grid.length, ticks(side).length - 1);
      assert.ok(Math.abs(grid[0][across] - grid[0][across + '2']) > view.signal(size));
    }
    assert.ok(marks('right', 'label').items.every(item => item.text.endsWith(' kg')));
    assert.ok(marks('right', 'label').bounds.x1 > 0 && marks('left', 'label').bounds.x2 < 0);
    assert.ok(marks('top', 'title').bounds.y2 < marks('top', 'label').bounds.y1);
    assert.equal(marks('left', 'title').bounds.y1, marks('right', 'title').bounds.y1);
  } finally {
    view.finalize();
  }
});

test('grid follows irregular dates and numeric ticks without moving the axes or their labels', () => {
  const run = withData({ browserRenderer: true });
  const spec = run(`(() => {
    state.chartType = "line";
    state.csvValues = ["2026-03-01", "2026-03-05", "2026-03-21"].map((Год,i) => ({Год, Значение:i*20}));
    const { x, y } = state.style.axes;
    x.position = "top";
    y.position = "right";
    x.labels.timeTicks = "2026-03-01;2026-03-05;2026-03-21";
    y.labels.numericTicks = "0;10;40";
    y.labels.numberFormat.suffix = " kg";
    y.labels.align = "center";
    for (const axis of [x, y]) Object.assign(axis.grid, { position:"between", extent:"labels" });
    return compileChartVegaSpec();
  })()`);
  const view = new vega.View(vega.parse(spec), { renderer:'none' });
  try {
    view.run();
    const marks = view.scenegraph().root.items[0].items.filter(mark => mark.role === 'axis')
      .flatMap(axis => axis.items[0].items);
    for (const [side, along, across, edge] of [['top','x','y','y1'], ['right','y','x','x2']]) {
      const find = role => marks.find(mark => mark.group.orient === side && mark.role === role);
      const ticks = find('axis-tick').items;
      const labels = find('axis-label');
      const grid = find('axis-grid').items;
      assert.equal(ticks.length, 3);
      assert.equal(labels.items.length, 3);
      assert.equal(grid.length, 2);
      grid.forEach((line, i) => {
        assert.ok(Math.abs(line[along] - (ticks[i][along] + ticks[i+1][along]) / 2) <= 0.5);
        assert.equal(line[across], labels.bounds[edge]);
      });
    }
  } finally {
    view.finalize();
  }
});

test('grid between skipped categories needs two ticks and stops at the plot without labels', () => {
  const run = withData({ browserRenderer: true });
  for (const skip of [1, 2]) {
    const spec = run(`(() => {
      state.chartType = "barh";
      const { grid, labels } = state.style.axes.y;
      Object.assign(grid, { position:"between", extent:"labels" });
      Object.assign(labels, { skip:${skip}, show:false });
      return compileChartVegaSpec();
    })()`);
    const view = new vega.View(vega.parse(spec), { renderer:'none' });
    try {
      view.run();
      const axes = view.scenegraph().root.items[0].items.filter(mark => mark.role === 'axis')
        .map(mark => mark.items[0]).filter(axis => axis.orient === 'left');
      const lines = axes.flatMap(axis => axis.items).find(mark => mark.role === 'axis-grid').items;
      assert.equal(lines.length, skip === 1 ? 1 : 0);
      if (lines.length) {
        assert.equal(lines[0].x, 0);
        assert.ok(Math.abs(lines[0].y - view.signal('height') / 2) <= 1);
      }
    } finally {
      view.finalize();
    }
  }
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
  const formats = () => run('["x","y"].map(which => timeFormatControls(which, axisTimeKind(axisField(which))))');
  run(`(() => {state.csvValues = [{date:'2026-01-01',value:2,region:'A'}]; state.fields={x:'date',y:'value',series:'region'}; state.chartType='point'; return true;})()`);
  assert.match(run('axisTickControls("x")'), /labels.divisions/);
  assert.doesNotMatch(run('axisTickControls("x")'), /axisTimeFormat|customTimeFormat/);
  assert.match(formats()[0], /id="axisTimeFormat-x"/);
  assert.equal(formats()[1], '');
  assert.match(run('axisTickControls("y")'), /labels.numericStep/);
  assert.doesNotMatch(run('axisTickControls("y")'), /axisTimeFormat/);
  run('(state.fields.pointSwapAxes = true)');
  assert.match(run('axisTickControls("y")'), /labels.anchor/);
  assert.doesNotMatch(run('axisTickControls("y")'), /axisTimeFormat|customTimeFormat/);
  assert.match(formats()[1], /id="axisTimeFormat-y"/);
  assert.equal(formats()[0], '');
  assert.doesNotMatch(run('axisTickControls("x")'), /axisTimeFormat/);
  run('(state.chartType = "heatmap")');
  assert.equal(run('axisField("y").type'), 'nominal');
  assert.deepEqual(run('encodingDef().y.axis.values'), ['A']);
  assert.match(run('axisTickControls("y")'), /labels.skip/);
});

test('date and time choices follow only mapped axes, including two independent time fields', () => {
  const run = withData();
  const kinds = () => run('["x","y"].map(which => axisTimeKind(axisField(which)))');
  run(`(state.chartType="point", state.csvValues = [
    {day:"2026-03-16", hour:"14:30", name:"A", qty:50},
    {day:"2026-03-17", hour:"15:30", name:"B", qty:51}
  ], state.fields={x:"name",y:"qty"})`);
  assert.deepEqual(kinds(), ['', '']);
  run('(state.fields={x:"day", y:"hour"})');
  assert.deepEqual(kinds(), ['date', 'clock']);
  const formats = () => run('[axisTickLayout("x").axis.format, axisTickLayout("y").timeFormat]');
  run('(state.dataLocale="ru-RU", state.style.axes.x.labels.timeFormat="year", state.style.axes.y.labels.timeFormat="time12")');
  for (const role of ['journalist', 'designer']) {
    run('(setFormatRole("author"), true)');
    assert.deepEqual(formats(), ['%x','']);
    run('state.dataLocale="en-US"');
    assert.deepEqual(formats(), ['%x','%-I:%M %p']);
    run('state.dataLocale="ru-RU"');
    run(`(setFormatRole("${role}"), true)`);
    assert.deepEqual(formats(), ['%Y','%-I:%M %p']);
  }
  assert.match(run('timeFormatControls("x","date")'), /value="monthYear"/);
  const clock = run('timeFormatControls("y","clock")');
  assert.doesNotMatch(clock, /value="(?:date|dateTime|year|monthYear|iso)"/);
  assert.deepEqual([...clock.matchAll(/option value="(.*?)"/g)].map(m=>m[1]), ['auto','time','timeSeconds','time12','custom']);
  run('(state.csvValues[0].hour="23:67")');
  assert.deepEqual(kinds(), ['date','']);
  run('state.chartType="pie"');
  assert.deepEqual(kinds(), ['','']);
});

test('clock formats keep categorical values and never add calendar dates', () => {
  const run = withData({browserRenderer:true});
  run(`(state.dataLocale="ru-RU",state.chartType="barSimple",state.fields={x:"time", y:"qty"},
    state.csvValues=[{time:"14:30:08",qty:4},{time:"23:50",qty:3}])`);
  assert.equal(run('axisField("x").type'), 'nominal');
  assert.deepEqual(run('axisTickLayout("x").axis'), {values:['14:30:08','23:50']});
  run('state.style.axes.x.labels.timeFormat="time12"');
  const layout = run('axisTickLayout("x")');
  assert.match(layout.axis.labelExpr, /vizdataClock/);
  assert.deepEqual(layout.axis.values, ['14:30:08','23:50']);
  assert.equal(run(`vega.timeFormatLocale(dataFormats().time).utcFormat(axisTickLayout("x").timeFormat)(clockMilliseconds("14:30:08"))`), '2:30 PM');
  run(`(() => {
    Object.assign(state.style.axes.x.labels,{timeFormat:'custom',customTimeFormat:'%H:%M:%S'});
    const saved = cloneState(state);
    state = projectState(saved);
    return restoreProjectData(saved);
  })()`);
  assert.equal(run('axisTickLayout("x").timeFormat'), '%H:%M:%S');
  run('state.style.axes.x.labels.customTimeFormat = "%Y-%m-%d"');
  assert.equal(run('axisTickLayout("x").axis.labelExpr ?? null'), null);
});

test('reference lines keep their own color and opacity independently of ticks and axes', () => {
  const run = withData();
  const result = run(`(() => {
    state.style.axes.x.line.opacity = 0;
    state.style.axes.x.ticks.color = "#234567";
    Object.assign(state.style.axes.y.referenceLines, {
      color: "#345678", opacity: 0.7, custom: [{value:18, label:"Goal"}]
    });
    state.style = migrateStyle(cloneState(state.style));
    const rule = referenceLineLayers(encodingDef()).rules[0];
    return [rule.mark.stroke, rule.mark.opacity, state.style.axes.x.ticks.color, state.style.axes.x.line.opacity];
  })()`);
  assert.deepEqual(result, ['#345678', 0.7, '#234567', 0]);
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
    delete state.style.axes.x.referenceLines.color;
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
    assert.doesNotMatch(run(`axisTickControls("${ch}")`), /axisTimeFormat/);
    assert.equal(run(`axisTimeKind(axisField("${ch}"))`), 'date');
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
