import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../help/' + file, import.meta.url), 'utf8');
const { pages, groups, course } = runInNewContext(read('topics.js') + '\ntopics');
const editor = read('../index.html');
const chartMenu = editor.match(/<select\b[^>]*\sid="chartType"[^>]*>([\s\S]*?)<\/select>/)[1];
const types = new Set([...chartMenu.matchAll(/<option\b[^>]*\svalue="([^"]+)"/g)].map(m => m[1]));
const unsupported = /(?:кругов|кольцев)[а-я]*\s*диаграм|пунктир|свечн[а-я]* (?:график|диаграмм)|dashed|candlestick|(?:pie|doughnut|donut) chart|error bars/i;
const { questions, render } = runInNewContext(read('quiz-charts.js') + '\nQuizCharts');
const createRound = runInNewContext(read('quiz.js') + '\ncreateQuizRound', { window: { addEventListener() {} } });
const languages = ['ru', 'en'];

test('each chart comparison teaches a topic from the bilingual course', () => {
  const learn = groups.find(g => g.id === 'learn');
  assert.ok(learn.ids.includes('quiz'));
  assert.equal(questions.length, 10);
  assert.equal(course.book, 'https://clauswilke.com/dataviz/introduction.html');
  assert.equal(course.author, 'https://clauswilke.com/');
  for (const [i, q] of questions.entries()) {
    assert.ok(learn.ids.includes(q.topic));
    assert.match(pages[q.topic].reading, /^https:\/\/clauswilke\.com\/dataviz\//);
    assert.ok([0, 1].includes(q.correct));
    assert.equal(q.types.length, 2);
    for (const type of q.types) assert.ok(types.has(type), type);
    for (const lang of languages) {
      const t = q[lang];
      assert.doesNotMatch(JSON.stringify(t), unsupported);
      assert.ok(t.title && t.prompt && t.explanation && t.alts.length === 2);
      const charts = [0, 1].map(n => render(i, n, lang));
      assert.notEqual(charts[0], charts[1]);
      for (const svg of charts) {
        assert.match(svg, /^<svg .*role="img" aria-label="[^"]+"/);
        assert.doesNotMatch(svg, /NaN|undefined|<script|<image|<foreignObject|stroke-dasharray/);
        assert.doesNotMatch(svg, /<text\b[^>]*(?:stroke=|paint-order=)/);
      }
    }
  }
});

test('only the keyed chart satisfies each editorial brief in both languages', () => {
  // Read the marks and labels the student sees, excluding the SVG's accessible description.
  const marks = (svg, tag) => Array.from(svg.matchAll(new RegExp('<' + tag + ' ([^>]+)>', 'g')),
    m => Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(a => [a[1], a[2]])));
  const inspect = svg => ({
    labels: Array.from(svg.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g), m => m[1].replace(/\s+/g, ' ')),
    heights: marks(svg, 'rect').map(r => Number(r.height)),
    dots: marks(svg, 'circle'),
  });
  const close = (x, y) => Math.abs(x - y) < 1e-6;
  const checks = [
    // The four labeled counts are in descending reading order.
    ({ labels }) => labels.filter(v => ['18', '17', '14', '9'].includes(v)).join() === '18,17,14,9',
    ({ heights: [a, b] }) => close(a / b, 90 / 100),
    ({ dots: [a, b, c] }) => close((c.cx - b.cx) / (b.cx - a.cx), (11 - 3) / (3 - 1)),
    ({ labels, heights: [a, b] }) => labels[0].includes('%') && close(a / b, (30 / 60) / (18 / 20)),
    ({ labels }) => labels.some(v => /^(Люди|People) 9$/.test(v)) && labels.some(v => /^(Лифты|Lifts) 5$/.test(v)),
    ({ heights }) => heights.length === 6 && heights.every((h, i) => close(h / heights[0], [1, 4, 1, 1, 4, 1][i])),
    ({ dots }) => {
      const twoCats = [...new Set(dots.map(dot => dot.cx))].sort((a, b) => a - b)[2];
      return new Set(dots.filter(dot => dot.cx === twoCats).map(dot => dot.cy)).size === 3;
    },
    ({ heights }) => heights.length === 6 && heights.slice(0, 3).every((h, i) => close(heights[i + 3] / h, 60 / 12)),
    ({ labels }) => labels.at(-1).replace(' ', '') === ((9 + 9) * 100 / (10 + 90)) + '%',
    ({ labels }) => /пока неясен|still unclear/i.test(labels[0]),
  ];
  assert.equal(checks.length, questions.length);
  for (const lang of languages) {
    for (const [i, check] of checks.entries()) {
      const matches = [0, 1].filter(option => check(inspect(render(i, option, lang))));
      assert.deepEqual(matches, [questions[i].correct], lang + ' question ' + (i + 1));
    }
    // Both charts use the same two series colors. Only the end labels survive a loss of color.
    const lines = [0, 1].map(n => marks(render(4, n, lang), 'polyline'));
    assert.equal(lines[0].length, 2);
    assert.deepEqual(lines[0], lines[1]);
    assert.notEqual(lines[0][0].stroke, lines[0][1].stroke);
    const keys = marks(render(4, 0, lang), 'line').filter(mark => mark['stroke-width'] === lines[0][0]['stroke-width']);
    assert.deepEqual(keys.map(key => key.stroke), lines[0].map(line => line.stroke));
    const endLabels = marks(render(4, 1, lang), 'text').slice(-2);
    assert.deepEqual(endLabels.map(label => label.fill), lines[1].map(line => line.stroke));
    // The two headlines must be judged against identical evidence.
    const [a, b] = [0, 1].map(n => render(9, n, lang).split('</text>').slice(1).join('</text>'));
    assert.equal(a, b);
    assert.match(a, /−2.*\+8/);
  }
});

const lessons = ['lesson', ...groups.find(g => g.id === 'learn').ids.filter(id =>
  !['basics', 'review', 'practice', 'quiz'].includes(id))];
const examples = runInNewContext(read('examples.js') + '\nexamples');

test('the ten workshops have no embedded knowledge checks and the practice answers remain available', () => {
  assert.equal(lessons.length, 10);
  for (const lang of languages) {
    for (const id of lessons) {
      assert.ok(pages[id].reading);
      assert.doesNotMatch(JSON.stringify(pages[id][lang]), unsupported);
      for (const s of pages[id][lang].sections) {
        assert.doesNotMatch(s.title, /проверьте себя|самопроверка|проверка результата|check yourself|check your (work|result|understanding)/i);
      }
    }
    assert.ok(pages.practice[lang].sections.every(s => s.note?.trim()));
  }
});

test('lessons and atlas entries use one CSV for the table, instructions and editable chart', () => {
  const CsvParser = runInNewContext(read('../js/csv.js') + '\nCsvParser', { TextEncoder });
  const helpCsv = runInNewContext(read('topics.js') + '\nhelpCsv', { examples, CsvParser });
  const parser = CsvParser.create();
  const normal = s => s.replace(/\s+/g, ' ').trim();
  for (const [i, id] of [...lessons, ...types].entries()) {
    const key = pages[id].example;
    const atlas = types.has(id);
    assert.equal(key, atlas ? id : 'lesson-' + String(i + 1).padStart(2, '0'));
    for (const lang of languages) {
      const demo = examples[key][lang], { data, state } = demo.project;
      const { sections } = pages[id][lang];
      // Optional experiments in the atlas cannot substitute for a required step.
      const required = atlas ? sections.filter(s => s.steps) : sections;
      const instructions = normal(required.flatMap(s => [...(s.text || []), ...(s.steps || []), s.note]).join(' '));
      const csv = helpCsv(key, lang);
      const matrix = text => Array.from(parser.readMatrix(text, undefined, { checkLimits: true }).records,
        row => Array.from(row));
      const [headers, ...rows] = matrix(csv);
      assert.deepEqual(matrix(data.csvRawText), [headers, ...rows], key);
      assert.deepEqual(Array.from(data.csvValues, row => headers.map(h => String(row[h] ?? ''))), rows, key);
      assert.equal(data.csvFileName, lang + '-' + key + '.csv');
      if (sections[0].table) {
        assert.deepEqual(Array.from(sections[0].table, row => Array.from(row)), [headers, ...rows]);
      }
      assert.ok(types.has(state.chartType), id);
      assert.ok(instructions.includes(pages[state.chartType][lang].title), id + ' chart type');
      for (const field of ['x', 'y', 'series', 'size', 'histogram', 'pairFirst', 'pairSecond']) {
        const column = state.fields[field];
        if (column) assert.ok(headers.includes(column) && instructions.includes(column), key + ' ' + column);
      }
      const { width, height } = state.size;
      assert.ok(instructions.includes(String(width)) && instructions.includes(String(height)), key);
      if (atlas) {
        assert.ok(instructions.includes(lang === 'ru' ? 'Стандартный' : 'Default'), key);
        assert.ok(headers.every(name => instructions.includes(name)), key);
        assert.equal(demo.title, state.texts.title, key);
        const [, w, h] = demo.narrow.match(/viewBox="0 0 (\d+) (\d+)"/);
        assert.ok(+w < width, key);
        assert.ok(demo.fields.some(([, value]) => value.includes(w + ' × ' + h)), key);
      }
      assert.ok(demo.svg.includes('viewBox="0 0 ' + width + ' ' + height + '"'));
      for (const caption of Object.values(state.texts).filter(Boolean)) {
        assert.ok(instructions.includes(normal(caption).replace(/\.$/, '')), key + ' ' + caption);
      }
      for (const svg of demo.independent
        ? [demo.svg, demo.independent, demo.mobileShared, demo.mobileIndependent]
        : [demo.svg, demo.narrow]) {
        assert.match(svg, /^<svg\b/);
        assert.doesNotMatch(svg, /NaN|undefined|<script|<foreignObject/);
        const labels = normal(svg.replace(/<[^>]+>/g, ' '));
        if (demo.title) assert.ok(labels.includes(normal(demo.title)), key + ' ' + lang);
      }
    }
  }
});

test('atlas examples keep the settings needed to read the charts and answer the questions', () => {
  for (const lang of languages) {
    const state = id => examples[id][lang].project.state;
    for (const id of ['bullet', 'bulletH', 'dumbbell', 'dumbbellH']) {
      const { fields } = state(id);
      assert.equal(fields.pairMode, 'columns');
      assert.deepEqual([fields.pairFirst, fields.pairSecond], [...examples[id][lang].columns].slice(1));
    }
    for (const id of ['line', 'lineStepBefore', 'lineStepAfter']) {
      assert.equal(state(id).style.valueLabels.marker, true);
      assert.equal(state(id).style.axes.x.labels.numericStep, 1);
    }
    for (const id of ['barSimple', 'barhSimple', 'barStackNorm', 'barhStackNorm', 'lollipopH', 'point']) {
      for (const axis of Object.values(state(id).style.axes)) {
        assert.equal(axis.range.max, null, id);
        assert.equal(axis.labels.numericStep, null, id);
      }
    }
    assert.equal(state('bubble').fields.size, examples.bubble[lang].columns[2]);
    assert.equal(state('heatmap').fields.series, examples.heatmap[lang].columns[1]);
    assert.equal(state('heatmap').fields.y, examples.heatmap[lang].columns[2]);
    assert.equal(state('area').style.colorMode, 'custom');
    const areaSteps = pages.area[lang].sections.flatMap(s => s.steps || []).join(' ');
    for (const color of Object.values(state('area').style.seriesColors)) assert.ok(areaSteps.includes(color));
    assert.equal(state('histogram').histogram.mode, 'manual');
    assert.deepEqual([...state('histogram').histogram.bounds], [0, 5, 10, 15, 20]);
    assert.equal(state('histogram').histogram.density, false);
  }
});

test('lesson charts preserve the choices that affect their interpretation', () => {
  for (const lang of languages) {
    const sample = id => examples[pages[id].example][lang];
    const state = id => sample(id).project.state;
    assert.equal(state('compare').chartType, 'barh');
    assert.equal(state('timeline').lineMissingValues, 'gap');
    assert.equal(state('timeline').style.valueLabels.marker, true);
    assert.equal(state('shares').chartType, 'barStackNorm');
    assert.equal(state('shares').style.valueLabels.position, 'center');
    assert.equal(state('accessible').style.endMarkers.right.label, true);
    assert.equal(state('accessible').style.showLegend, false);
    assert.deepEqual([...state('intervals').histogram.bounds], [0, 5, 10, 15, 20]);
    assert.equal(state('intervals').histogram.density, false);
    assert.equal(state('relations').fields.size, sample('relations').columns[2]);
    assert.equal(state('panels').facets.column, sample('panels').columns[0]);
    assert.equal(state('panels').style.facets.columns, 3);
    assert.notEqual(sample('panels').svg, sample('panels').independent);
    for (const id of ['compare', 'shares', 'rates']) {
      assert.equal(state(id).style.legend.markerHeight, 8);
    }
    for (const id of ['lesson', 'compare', 'shares', 'rates', 'uncertainty']) {
      assert.equal(state(id).style.valueLabels.show, true);
      const { x, y } = state(id).style.axes;
      assert.ok(!x.grid.show && !y.grid.show, id);
      const [value, category] = id === 'compare' ? [x, y] : [y, x];
      assert.equal(value.position, 'none', id);
      assert.equal(category.position, id === 'compare' ? 'left' : 'bottom', id);
    }
    for (const [id, values] of [['uncertainty', [35, 39]], ['rates', [60, 20, 70, 30]]]) {
      for (const svg of [sample(id).svg, sample(id).narrow]) {
        for (const n of values) assert.match(svg, new RegExp('>' + n + '\\s*%</text>'));
      }
    }
  }
});

test('quiz charts use a readable scale or direct values without duplicating them', () => {
  for (const lang of languages) for (const option of [0, 1]) {
    for (const question of [1, 3, 6, 9, 10]) {
      const svg = render(question - 1, option, lang);
      assert.ok((svg.match(/<line /g) || []).length <= 1, question + ' keeps only a baseline');
    }
    for (const question of [2, 4, 8]) {
      const svg = render(question - 1, option, lang);
      const grid = [...svg.matchAll(/<line [^>]*y1="([^"]+)" [^>]*y2="([^"]+)"/g)];
      assert.ok(grid.length >= 3 && grid.every(([, y1, y2]) => y1 === y2));
      assert.doesNotMatch(svg, /font-weight="700">\d/);
    }
  }
});

test('a round accepts one choice per question and distinguishes the score from accuracy', () => {
  for (let mask = 0; mask < 1024; mask++) {
    const round = createRound(questions);
    let score = 0, right = 0;
    assert.equal(round.answer(0), false);
    for (const [i, q] of questions.entries()) {
      assert.ok(round.next());
      assert.equal(round.next(), false);
      assert.equal(round.answer(-1), false);
      const value = 2 * i + 1, good = (mask & (1 << i)) !== 0;
      assert.equal(round.state().value, value);
      assert.ok(round.answer(good ? q.correct : 1 - q.correct));
      assert.equal(round.answer(q.correct), false);
      if (good) { score += value; right++; }
      const state = round.state();
      assert.equal(state.answered, i + 1);
      assert.equal(state.accuracy, Math.round(100 * right / (i + 1)));
      assert.equal(state.score, score);
    }
    assert.ok(round.next());
    assert.equal(round.next(), false);
    assert.equal(round.answer(1), false);
    assert.equal(round.state().correct, right);
    if (mask === 1023) assert.equal(round.state().score, 100);
    if (mask === 511) assert.equal(round.state().score, 81);
  }
});

test('the local quiz, its illustrations and certificate ship together without storage or network APIs', () => {
  const html = read('index.html');
  for (const script of ['quiz-charts.js', 'quiz.js', 'quiz-certificate.js']) {
    assert.ok(html.includes('./' + script));
    assert.doesNotMatch(read(script), /localStorage|sessionStorage|indexedDB|document\.cookie|sendBeacon|XMLHttpRequest|\bfetch\s*\(/);
  }
  for (const asset of ['quiz-editor.png', 'quiz-newsroom.png', 'quiz-sad.png']) {
    assert.ok(read('quiz.css').includes('images/' + asset));
    const file = readFileSync(new URL('../help/images/' + asset, import.meta.url));
    assert.equal(file.readUInt32BE(), 0x89504e47);
  }
});
