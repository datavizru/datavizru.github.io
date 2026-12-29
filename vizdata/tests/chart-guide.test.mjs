import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const context = vm.createContext({ document: {
  getElementById: () => null, createElement: () => ({ getContext: () => ({}) }), addEventListener() {}
} });
for (const file of ['i18n.js', 'js/csv.js', 'js/histogram.js', 'js/facets.js', 'Examples/star-wars-project.js',
  'Examples/extra-projects.js', 'js/canvas-view.js', 'js/export.js', 'js/editor.js', 'js/chart-guide-art.js', 'js/chart-guide.js']) {
  vm.runInContext(read(file), context, { filename: file });
}
const { groups, charts, filters, picture, caption, art } = vm.runInContext('({ ...ChartGuide, art: chartGuideArt })', context);
const menu = read('index.html').match(/<select\b[^>]*\bid="chartType"[^>]*>([\s\S]*?)<\/select>/)[1];
const types = new Set([...menu.matchAll(/<option\b[^>]*\bvalue="([^"]+)"/g)].map(m => m[1]));

const skill = existsSync(new URL('../skills/TochkaVisdata/', import.meta.url))
  ? 'skills/TochkaVisdata/' : '../skills/vizdata/';

test('the first two menu groups keep all column and bar variants in matching order', () => {
  const sections = menu.split(/<hr\b[^>]*>/i).map(section =>
    [...section.matchAll(/<option\b[^>]*\bvalue="([^"]+)"/g)].map(m => m[1]));
  assert.deepEqual(sections.slice(0, 2), [
    ['barSimple', 'bar', 'barStack', 'barStackNorm', 'bullet'],
    ['barhSimple', 'barh', 'barhStack', 'barhStackNorm', 'bulletH']
  ]);
  assert.ok(sections.every(section => section.length));
  assert.equal(sections.flat().length, types.size);
});

test('the generator and skill documentation cover the chart menu', () => {
  const { chartTypes } = createRequire(import.meta.url)('../' + skill + 'scripts/generate.cjs');
  assert.deepEqual(new Set(chartTypes), types);
  for (const file of ['SKILL.md', 'README.md', 'references/chart-choice.md']) {
    const guide = read(skill + file);
    for (const type of types) assert.ok(guide.includes('`' + type + '`'), file + ': ' + type);
  }
});

test('every chart in the menu has a status label in both languages', () => {
  const { state, labelType, i18nSetLang, i18nLang } = vm.runInContext('({ state, labelType, i18nSetLang, i18nLang })', context);
  const saved = state.chartType, locale = i18nLang();
  try {
    for (const [, type, name] of menu.matchAll(/<option value="([^"]+)">([^<]+)<\/option>/g)) {
      state.chartType = type;
      i18nSetLang('ru');
      assert.equal(labelType(), name);
      i18nSetLang('en');
      assert.ok(labelType() && !/[а-яё]/i.test(labelType()), type);
    }
  } finally {
    state.chartType = saved;
    i18nSetLang(locale);
  }
});

test('the standalone generator includes the editor’s current rendering modules', () => {
  for (const name of ['i18n.js', 'csv.js', 'histogram.js', 'facets.js', 'export.js', 'editor.js']) {
    const editor = read(name === 'i18n.js' ? name : 'js/' + name);
    const renderer = read(skill + 'assets/renderer/' + name);
    assert.ok(renderer.replaceAll('\r\n', '\n') === editor.replaceAll('\r\n', '\n'), name);
  }
});

test('both example catalogs follow the chart menu and link to the same CSV files', () => {
  const catalogs = read('Examples/README.md').split(/^## /m).slice(1);
  assert.deepEqual(catalogs.map(text => text.split(/\r?\n/, 1)[0]), ['English', 'Русский']);
  const [english, russian] = catalogs.map(text => {
    const sections = text.split(/^### /m).slice(1);
    assert.deepEqual(sections.map(section => section.split('`')[1]), [...types]);
    return sections.map(section => {
      const files = [...section.matchAll(/\]\(([^)\n]+\.csv)\)/g)].map(match => match[1]);
      assert.ok(files.length, section.split('\n')[0]);
      for (const file of files) assert.ok(existsSync(new URL('../Examples/' + file, import.meta.url)), file);
      return files;
    });
  });
  assert.deepEqual(english, russian);
});

test('the guide reaches every chart in the editor and never offers duplicate choices', () => {
  assert.deepEqual(new Set(Object.keys(charts)), types);
  assert.equal(new Set(groups.map(group => group.id)).size, groups.length);
  const reachable = new Set();
  for (const group of groups) {
    assert.ok(group.goals.length, group.id);
    assert.equal(new Set(group.goals.map(goal => goal.id)).size, group.goals.length, group.id);
    for (const goal of group.goals) {
      assert.ok(goal.types.length, goal.id);
      assert.equal(new Set(goal.types).size, goal.types.length, goal.id);
      for (const type of goal.types) reachable.add(type);
    }
  }
  assert.deepEqual(reachable, types);
});

test('data and questions lead to appropriate chart choices', () => {
  for (const [group, goal, ...expected] of [
    ['category', 'magnitude', 'barSimple', 'barhSimple'],
    ['category', 'rank', 'barhSimple'],
    ['category', 'deviation', 'barSimple', 'barhSimple', 'lollipop', 'lollipopH'],
    ['pair', 'target', 'bullet', 'bulletH'],
    ['pair', 'gap', 'dumbbell', 'dumbbellH'],
    ['pair', 'levels', 'bar', 'barh'],
    ['matrix', 'groups', 'bar', 'barh'],
    ['time', 'trend', 'line', 'barSimple'],
    ['time', 'level', 'lineStepBefore', 'lineStepAfter'],
    ['measures', 'relation', 'point', 'bubble'],
    ['measures', 'size', 'bubble'],
    ['composition', 'total', 'barStack', 'barhStack'],
    ['composition', 'shares', 'barStackNorm', 'barhStackNorm']
  ]) {
    const offered = groups.find(g => g.id === group).goals.find(g => g.id === goal).types;
    for (const type of expected) assert.ok(offered.includes(type), `${group} / ${goal} → ${type}`);
  }
});

test('single measures and differences never lead to grouped bars', () => {
  const grouped = ['bar', 'barh'];
  const single = ['barSimple', 'barhSimple'];
  const choices = [
    ...groups.flatMap(group => group.goals.map(goal => [goal.id, goal.types])),
    ...filters.map(([, types, purpose]) => [purpose, types])
  ];
  for (const [purpose, types] of choices) {
    if (['magnitude', 'rank', 'deviation', 'trend', 'frequency'].includes(purpose))
      assert.ok(types.every(type => !grouped.includes(type)), purpose);
    if (purpose === 'deviation') assert.ok([...single, 'lollipop', 'lollipopH'].every(type => types.includes(type)));
    if (['levels', 'groups'].includes(purpose)) assert.ok(types.every(type => !single.includes(type)), purpose);
  }
});

test('guide sample tables follow the data locale independently of translated headings', () => {
  const { sampleTable, state, i18nSetLang, normalizeDate } = vm.runInContext(
    '({ ...ChartGuide, state, i18nSetLang, normalizeDate: CsvParser.normalizeDate })', context);
  const find = id => groups.find(group => group.id === id);
  for (const language of ['ru', 'en']) {
    i18nSetLang(language);
    for (const locale of ['ru-RU', 'en-US', 'ru-RU']) {
      state.dataLocale = locale;
      const us = locale === 'en-US';
      for (const group of groups.filter(group => group.sampleTypes.includes('date'))) {
        const [headers, ...rows] = sampleTable(group);
        assert.equal(headers[0], language === 'ru' ? 'Дата' : 'Date');
        for (const [i, row] of rows.entries()) {
          assert.match(row[0], us ? /^\d\d\/\d\d\/\d{4}$/ : /^\d\d\.\d\d\.\d{4}$/);
          assert.equal(normalizeDate(row[0], us), group.sample[0][i + 1][0]);
        }
      }
      assert.match(sampleTable(find('matrix'))[1][1], us ? /^9:00\sAM$/ : /^0?9:00$/);
    }
  }
});

test('illustrations contain only shapes, including for dates and filtered results', () => {
  function check(item, purpose) {
    const markup = picture(item, purpose);
    assert.match(markup, /^<span [^>]*aria-hidden="true"><svg\b[\s\S]*<\/svg><\/span>$/);
    assert.match(markup, /viewBox="0 0 96 96"/);
    assert.doesNotMatch(markup, /<text|foreignObject|NaN|undefined|Infinity/);
    assert.doesNotMatch(markup, /<rect\b[^>]*\br[xy]\s*=/, 'Guide rectangles must have square corners');
    assert.equal(markup.replace(/<[^>]+>/g, '').trim(), '');
  }
  for (const group of groups) {
    check(group);
    for (const goal of group.goals) {
      check(goal);
      for (const type of goal.types) check(type, goal.id);
    }
  }
  for (const [, choices, purpose] of filters) {
    for (const type of choices) check(type, purpose);
  }
});

test('raw measurements lead to a histogram and the distribution gallery also covers counts by category', () => {
  const distribution = groups.find(g => g.id === 'measures').goals.find(g => g.id === 'frequency');
  assert.deepEqual([...distribution.types], ['histogram']);
  const [label, choices] = filters.find(([, , purpose]) => purpose === distribution.id);
  assert.deepEqual([...label], ['Распределение', 'Distribution']);
  assert.deepEqual([...choices], ['histogram', 'barSimple']);
});

function rectangles(type, purpose, options) {
  return [...art(type, purpose, options).matchAll(/<rect\b[^>]*>/g)].map(([rect]) =>
    Object.fromEntries([...rect.matchAll(/\b(x|y|width|height|fill)="([^"]+)"/g)]
      .map(([, key, value]) => [key, key === 'fill' ? value.toLowerCase() : Number(value)])));
}

test('simple bars and lollipops use the two guide shades on either side of zero', () => {
  const [positive, negative] = rectangles('bar', 'all').map(bar => bar.fill);
  assert.equal(positive, 'currentcolor');
  assert.match(negative, /^var\(--guide-mid,/);
  for (const type of ['barSimple', 'barhSimple', 'lollipop', 'lollipopH']) {
    const horizontal = type === 'barhSimple' || type === 'lollipopH';
    for (const purpose of ['', 'all', 'deviation']) {
      const bars = rectangles(type, purpose);
      assert.deepEqual(new Set(bars.map(bar => bar.fill)), new Set([positive, negative]));
      for (const bar of bars) {
        if (!horizontal) assert.equal(bar.fill === negative ? bar.y : bar.y + bar.height, 48);
        else assert.equal(bar.fill === negative ? bar.x + bar.width : bar.x, 48);
      }
      if (type.startsWith('lollipop')) {
        const dots = [...art(type, purpose).matchAll(/<circle cx="([^"]+)" cy="([^"]+)"[^>]*fill="([^"]+)"/g)];
        assert.equal(dots.length, bars.length);
        for (const [i, stem] of bars.entries()) {
          const [, x, y, fill] = dots[i];
          assert.equal(fill.toLowerCase(), stem.fill);
          const endX = stem.x + stem.width * (horizontal ? Number(stem.fill === positive) : 0.5);
          const endY = stem.y + stem.height * (horizontal ? 0.5 : Number(stem.fill === negative));
          assert.ok(Math.hypot(+x - endX, +y - endY) < 1e-6);
        }
      }
    }
    if (type.startsWith('lollipop')) continue;
    for (const purpose of ['magnitude', 'compare', 'rank', 'trend', 'frequency'])
      assert.deepEqual(new Set(rectangles(type, purpose).map(bar => bar.fill)), new Set([positive]));
  }
  assert.deepEqual(new Set(rectangles('barh', 'all').map(bar => bar.fill)), new Set([positive, negative]));
});

test('only rankings sort the bars and lollipops, with matching scales in both orientations', () => {
  for (const [vertical, horizontal] of [['barSimple', 'barhSimple'], ['lollipop', 'lollipopH']]) {
    for (const purpose of ['rank', 'compare']) {
      const heights = rectangles(vertical, purpose).map(bar => bar.height);
      assert.deepEqual(rectangles(horizontal, purpose).map(bar => bar.width), heights);
      assert.equal(heights.every((h,i) => !i || h < heights[i-1]), purpose === 'rank');
    }
  }
});

test('the recurring peaks line keeps a single series, its markers and the baseline', () => {
  const svg = art('line', 'cycles');
  assert.equal(svg.match(/class="guide-trace"/g).length, 1);
  assert.match(svg, /<path d="M8 85H88"/);
  assert.equal(svg.match(/<circle /g).length, 5);
});

test('compact chart symbols omit the animation groups and white separators', () => {
  for (const type of types) {
    const icon = art(type, 'all', {compact:true});
    assert.match(icon, /viewBox="0 0 96 96"/);
    assert.doesNotMatch(icon, /<g\b|guide-paper|white|#fff|<rect\b[^>]* stroke=/i, type);
  }
});

test('the recurring peaks preview highlights a whole column across days', () => {
  function highColumns(purpose) {
    const cells = rectangles('heatmap', purpose);
    // Outlined cells are inset by half the stroke width. Compare their centers.
    const rows = new Set(cells.map(cell => cell.y + cell.height / 2));
    const counts = new Map();
    for (const cell of cells.filter(cell => cell.fill === 'currentcolor')) {
      const x = cell.x + cell.width / 2;
      counts.set(x, (counts.get(x) || 0) + 1);
    }
    return [...counts.values()].filter(count => count === rows.size).length;
  }
  assert.equal(highColumns('cycles'), 1);
  assert.equal(highColumns('pattern'), 0);
});

test('large symbols use transparent gaps rather than background-colored strokes or fills', () => {
  for (const type of types) assert.doesNotMatch(art(type), /guide-paper|white|#fff/i, type);
});

test('histogram gaps are even and narrower than category spacing, with no gaps in the menu', () => {
  const bins = rectangles('histogram', 'frequency');
  const compact = rectangles('histogram', 'all', {compact:true});
  assert.ok(bins.length > 1);
  assert.equal(compact.length, bins.length);
  const gap = bins[1].x - bins[0].x - bins[0].width;
  assert.ok(gap > 0);
  for (const [i, bin] of bins.entries()) {
    assert.ok(bin.width > 0 && bin.height > 0);
    assert.equal(bin.width, bins[0].width);
    assert.equal(bin.y + bin.height, bins[0].y + bins[0].height);
    if (i) {
      assert.equal(bin.x, bins[i - 1].x + bins[i - 1].width + gap);
      assert.equal(compact[i].x, compact[i - 1].x + compact[i - 1].width);
    }
  }
  const bars = rectangles('barSimple', 'frequency');
  assert.ok(bars.length > 1);
  assert.ok(bars.slice(1).every((bar, i) => bar.x > bars[i].x + bars[i].width + gap));
});

test('the gallery covers the menu, all steps are bilingual and suggested charts have previews', () => {
  function bilingual(pair) {
    for (const i of [0, 1]) assert.ok(pair[i]?.trim());
  }
  assert.deepEqual(new Set(filters[0][1]), types);
  for (const [label, choices, , advice] of filters) {
    bilingual(label);
    bilingual(advice);
    assert.ok(choices.length && choices.every(type => types.has(type)));
    assert.equal(new Set(choices).size, choices.length);
  }
  for (const group of groups) {
    bilingual(group.pattern);
    bilingual(group.hint);
    for (const table of group.sample) {
      assert.ok(table.length > 1 && table[0].length > 1);
      assert.equal(group.sampleTypes.length, table[0].length);
      assert.ok(group.sampleTypes.every(type => ['text','number','date','time'].includes(type)));
      assert.ok(table.every(row => row.length === table[0].length));
    }
    for (const entry of [group, ...group.goals]) {
      bilingual(entry.title);
      bilingual(entry.example);
    }
    for (const goal of group.goals) {
      bilingual(goal.advice);
      for (const type of goal.types) assert.doesNotMatch(art(type, goal.id), /NaN|Infinity|undefined/);
    }
  }
  for (const description of Object.values(charts)) bilingual(description);
});

test('captions distinguish options within each question in both languages', () => {
  const setLang = vm.runInContext('i18nSetLang', context);
  const choices = [
    ...groups.flatMap(group => group.goals.map(goal => [goal.id, goal.types])),
    ...filters.map(([, types, purpose]) => [purpose, types])
  ];
  for (const [purpose, types] of choices) {
    for (const lang of ['ru', 'en']) {
      setLang(lang);
      const descriptions = types.map(type => caption(type, purpose));
      assert.equal(new Set(descriptions).size, types.length, purpose);
      for (const value of descriptions) {
        assert.ok(value.trim());
        assert.equal(/[а-яё]/i.test(value), lang === 'ru', purpose + ': ' + value);
      }
    }
  }
});

test('each chart has a distinct self-contained SVG preview', () => {
  const previews = new Set();
  for (const type of types) {
    const svg = art(type);
    assert.match(svg, /^\s*<svg\b[\s\S]*<\/svg>\s*$/, type);
    assert.match(svg, /<(?:path|rect|line|polyline|polygon|circle|ellipse)\b/, type);
    assert.doesNotMatch(svg, /NaN|Infinity|undefined|(?:href\s*=|url\()\s*["']?[^"'#\s]/i, type);
    previews.add(svg);
  }
  assert.equal(previews.size, types.size);
});
