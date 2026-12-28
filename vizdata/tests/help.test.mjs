import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const editor = read('index.html');
const help = read('help/index.html');
const examples = runInNewContext(read('help/examples.js') + '\nexamples');
const CsvParser = runInNewContext(read('js/csv.js') + '\nCsvParser', { TextEncoder });
const { topics: { groups, pages }, practiceFile, sectionFile, helpCsv } = runInNewContext(
  read('help/topics.js') + '\n({ topics, practiceFile, sectionFile, helpCsv })', { examples, CsvParser }
);
const languages = ['ru', 'en'];

test('both help languages cover the same chapters, sections and links', () => {
  const chapters = [...groups].flatMap(group => group.ids);
  assert.deepEqual(chapters.sort(), Object.keys(pages).sort());
  for (const group of groups) {
    for (const lang of languages) assert.ok(group[lang]?.trim(), group.id + '/' + lang);
  }
  for (const [id, page] of Object.entries(pages)) {
    assert.equal(page.id, id);
    for (const lang of languages) {
      const article = page[lang];
      assert.ok(article?.title?.trim() && article.lead?.trim(), id + '/' + lang);
      assert.ok(article.sections.length && article.sections.every(s => s.title?.trim()), id + '/' + lang);
    }
    // The language switch preserves the current section index.
    assert.equal(page.ru.sections.length, page.en.sections.length, id);
    for (const target of [...(page.related ?? []), ...(page.targets ?? [])]) {
      assert.ok(Object.hasOwn(pages, target), id + ' → ' + target);
    }
    if (page.example) {
      for (const lang of languages) assert.ok(examples[page.example]?.[lang]?.rows?.length, id + '/' + lang);
    }
  }
});

test('editor header opens help and each settings section points to its own article', () => {
  const headerLink = editor.match(/<a\b[^>]*\sid="editorHelp"[^>]*>/)?.[0];
  assert.match(headerLink, /\shref="\.\/help\/index\.html#ru\/home"/);
  const sections = editor.match(/<div\b[^>]*\sclass="section"[^>]*>/g);
  assert.ok(sections?.length);
  const targets = sections.map(tag => {
    const id = tag.match(/\sdata-help="([^"]+)"/)?.[1];
    assert.ok(Object.hasOwn(pages, id), tag);
    return id;
  });
  assert.equal(new Set(targets).size, targets.length);
});

test('help links and the handbook logo open native browser tabs', () => {
  const logo = help.match(/<a\b[^>]*\sid="editorLogo"[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert.match(logo, /href="\.\.\/index\.html"/);
  assert.match(logo, /class="editor-brand"/);
  const links = editor.match(/<a\b[^>]*(?:id="editorHelp"|class="context-help"|href="\.\/help\/index\.html#)[^>]*>/g);
  assert.ok(links?.length);
  for (const link of [logo, ...links]) {
    assert.match(link, /\starget="_blank"/);
    assert.match(link, /\srel="noopener"/);
  }
  for (const html of [help, editor]) assert.doesNotMatch(html, /src="[^"]*js\/help-window\.js/);
  for (const source of [read('js/help-links.js'), read('help/help.js')]) {
    assert.doesNotMatch(source, /\bwindow\.open\s*\(/);
  }
});

test('the chart atlas and its bilingual examples match the editor chart types', () => {
  const menu = editor.match(/<select\b[^>]*\sid="chartType"[^>]*>([\s\S]*?)<\/select>/)[1];
  const types = [...menu.matchAll(/<option\b[^>]*\svalue="([^"]+)"/g)].map(m => m[1]);
  const atlas = groups.find(group => group.id === 'atlas');
  assert.ok(types.length && atlas);
  assert.deepEqual([...atlas.ids].sort(), types.sort());
  for (const type of types) {
    assert.equal(pages[type].example, type);
    for (const lang of languages) {
      const sample = examples[type][lang];
      assert.equal(sample.project.state.chartType, type, type + '/' + lang);
      assert.match(sample.svg, /<svg\b/);
    }
  }
});

test('guide downloads use valid tables, matched localizations and compatible projects', () => {
  const parser = CsvParser.create();
  for (const { id, ru, en } of Object.values(pages)) {
    if (id === 'practice') continue;
    for (const [i, section] of ru.sections.entries()) {
      const peer = en.sections[i];
      assert.equal(section.sample, peer.sample, id);
      const files = languages.map(lang => sectionFile(id, lang, i));
      assert.equal(Boolean(files[0]), Boolean(files[1]), id);
      if (!files[0]) continue;
      const dimensions = files.map(({ name, content }, j) => {
        const lang = languages[j];
        assert.ok(name.startsWith(lang + '-') && name.endsWith('.csv'), name);
        const { records } = parser.readMatrix(content, undefined, { checkLimits: true });
        const [headers, ...rows] = records;
        assert.equal(new Set(headers).size, headers.length, name);
        assert.ok(rows.length && rows.every(row => row.length === headers.length), name);
        if (section.sample) {
          const { data } = examples[section.sample][lang].project;
          assert.equal(data.csvFileName, name);
          assert.deepEqual(parser.readMatrix(data.csvRawText).records, records, name);
        }
        return [rows.length, headers.length];
      });
      assert.deepEqual(...dimensions, id);
    }
  }
});

test('the guide illustrates the axis and facet exercises with the right projects', () => {
  for (const lang of languages) {
    for (const id of ['axisX', 'axisY', 'interface']) {
      const key = pages[id].example ?? pages[id][lang].sections.find(s => s.sample).sample;
      const { project: { state }, rows, columns } = examples[key][lang];
      assert.equal(state.chartType, 'barSimple');
      assert.equal(state.style.valueLabels.show, false);
      assert.equal(state.style.axes.y.range.max, null);
      assert.equal(state.style.axes.y.labels.numericStep, null);
      for (const tick of [0, 50, 100, 150, 200, 250])
        assert.ok(examples[key][lang].svg.includes('>' + tick + '</text>'));
      assert.deepEqual(Array.from(rows, r => r[columns[1]]), [84, 126, 102, 148, 175, 238, 196]);
    }
    const { project, svg, independent, mobileShared, mobileIndependent } = examples.facets[lang];
    assert.equal(project.state.facets.mode, 'wrap');
    assert.equal(project.state.style.facets.columns, 3);
    assert.equal(project.state.style.valueLabels.marker, true);
    assert.equal(project.state.style.facets.yScale, 'shared');
    assert.equal(helpCsv('facets', lang), helpCsv(pages.panels.example, lang));
    for (const chart of [svg, independent]) assert.match(chart, /viewBox="0 0 880 320"/);
    for (const chart of [mobileShared, mobileIndependent]) assert.match(chart, /viewBox="0 0 380 780"/);
    assert.notEqual(svg, independent);
    const [, ...grid] = pages.facets[lang].sections[1].csv;
    assert.equal(new Set(grid.map(([station, bike]) => JSON.stringify([station, bike]))).size, 5);
    for (const row of examples.facets[lang].rows) {
      const [station, day, rides] = Object.values(row);
      const sum = grid.filter(([s, , d]) => station === s && day === d).reduce((n, r) => n + r[3], 0);
      assert.equal(sum, rides);
    }
  }
});

test('the opening exercise uses automatic ticks and a horizontal grid to compare the columns', () => {
  for (const lang of languages) {
    const section = pages.basics[lang].sections.find(s => s.showChart && s.sample === 'basics-2');
    const chart = examples[section.sample][lang];
    const { axes, valueLabels } = chart.project.state.style;
    assert.ok(!valueLabels.show && !axes.x.grid.show && axes.y.grid.show);
    assert.equal(axes.y.range.max, null);
    assert.equal(axes.y.labels.numericStep, null);
    assert.deepEqual(Array.from(chart.rows, row => row[chart.columns[1]]), [12, 25, 18, 24]);
    for (const svg of [chart.svg, chart.narrow]) {
      for (const tick of [0, 5, 10, 15, 20, 25]) assert.ok(svg.includes('>' + tick + '</text>'));
    }
  }
});

test('examples without gridlines omit the plot border and explain how to turn it off', () => {
  for (const lang of languages) {
    const border = lang === 'ru' ? 'Зона построения → Рамка' : 'Plot area → Border';
    const off = lang === 'ru' ? 'Выключена' : 'Off';
    for (const [key, variants] of Object.entries(examples)) {
      const { project, fields } = variants[lang];
      const { chartType, style: { axes, plotArea } } = project.state;
      // The editor suppresses gridlines on heatmaps regardless of saved axis settings.
      if (chartType !== 'heatmap' && (axes.x.grid.show || axes.y.grid.show)) continue;
      assert.equal(plotArea.borderEnabled, false, key);
      if (fields) assert.ok(fields.some(([setting, value]) => setting === border && value === off), key);
      const sections = Object.values(pages).flatMap(page =>
        page[lang].sections.filter(s => page.example === key || s.sample === key));
      assert.ok(sections.some(s => s.steps?.some(step => step.includes(border))), key);
    }
  }
});

test('the zero-line exercise shows losses, no change and gains without a value axis', () => {
  for (const lang of languages) {
    const section = pages.basics[lang].sections.find(s => s.showChart && s.sample === 'zero');
    const sample = examples[section.sample][lang];
    const { axes, valueLabels } = sample.project.state.style;
    assert.equal(axes.y.position, 'none');
    assert.equal(axes.y.referenceLines.zero, true);
    assert.equal(axes.y.referenceLines.showLabels, true);
    assert.equal(valueLabels.show, true);
    assert.ok(!axes.x.grid.show && !axes.y.grid.show);
    const values = Array.from(sample.rows, row => row[sample.columns[1]]);
    assert.deepEqual(values, [-5, 4, 0, -3, 10]);
    for (const svg of [sample.svg, sample.narrow]) {
      assert.equal(svg.match(/>0<\/text>/g).length, 2);
      for (const v of values) assert.ok(svg.includes('>' + String(v).replace('-', '−') + '</text>'));
    }
  }
});

test('each practice task has a matching, importable CSV in Help and the offline editor', () => {
  const parser = CsvParser.create();
  for (const lang of languages) {
    const tasks = pages.practice[lang].sections;
    assert.equal(tasks.length, pages.practice.targets.length);
    const tables = Array.from(tasks, (_, i) => {
      const { name, content } = practiceFile(lang, i);
      assert.equal(name, lang + '-practice-' + String(i + 1).padStart(2, '0') + '.csv');
      assert.equal(read('CSV/practice/' + name).replaceAll('\r\n', '\n'), content.replaceAll('\r\n', '\n'));
      const { records } = parser.readMatrix(content, undefined, { checkLimits: true });
      assert.equal(records.length - 1, [7, 4, 5, 4, 21, 6][i], name);
      assert.ok(records.every(row => row.length === records[0].length), name);
      for (const field of records[0]) {
        assert.ok(tasks[i].text.join(' ').includes(field), name + ' missing field in instructions: ' + field);
      }
      return Array.from(records.slice(1), row => Array.from(row));
    });
    const [week, clubs, heights, routes, stations, teams] = tables;
    assert.deepEqual(week.map(row => +row[1]), [84, 126, 102, 148, 175, 238, 196]);
    assert.deepEqual(clubs.map(row => [row[0], +row[2]]), [['A', 18], ['A', 12], ['B', 15], ['B', 5]]);
    assert.deepEqual(heights[2], [lang === 'ru' ? 'Чт' : 'Thu', '']);
    assert.deepEqual(heights.map(row => row[1]), ['4', '5', '', '9', '10']);
    assert.deepEqual(routes[2].slice(1), ['34', '19']);
    assert.deepEqual(stations.filter(row => row[1] === week[1][0]).map(row => +row[2]), [54, 136, 37]);
    const scores = Object.values(Object.groupBy(teams, row => row[0]));
    assert.deepEqual(scores.map(([a, b]) => +b[2] - +a[2]), [4, 7, -1]);
  }
});

test('practice answers match the totals, shares, gaps and comparisons in each CSV', () => {
  const parser = CsvParser.create();
  for (const lang of languages) {
    const tasks = pages.practice[lang].sections;
    const [week, clubs, heights, routes, stations, teams] = Array.from(tasks, (_, i) =>
      parser.readMatrix(practiceFile(lang, i).content, undefined, { checkLimits: true }).records.slice(1)
    );
    function checkAnswer(index, ...facts) {
      const answer = tasks[index].note.replace(/\s+%/g, '%');
      const numbers = answer.match(/\d+%?/g) ?? [];
      for (const fact of facts) {
        const found = /^\d/.test(fact) ? numbers.includes(String(fact)) : answer.includes(fact);
        assert.ok(found, lang + ' practice ' + (index + 1) + ' missing ' + fact);
      }
    }

    const start = +week[0][1] + +week[1][1], weekend = +week[5][1] + +week[6][1];
    checkAnswer(0, start, weekend, weekend - start);
    for (const [members, others] of Object.values(Object.groupBy(clubs, row => row[0]))) {
      const total = +members[2] + +others[2];
      checkAnswer(1, members[2], total, (100 * members[2] / total) + '%');
    }
    assert.equal(heights.filter(row => row[1] === '').length, 1);
    checkAnswer(2, lang === 'ru' ? 'Разрывать линию' : 'Break the line');

    const changes = routes.map(([name, before, after]) => ({ name, minutes: after - before }));
    const largest = changes.toSorted((a, b) => Math.abs(b.minutes) - Math.abs(a.minutes))[0];
    const longer = changes.filter(route => route.minutes > 0);
    assert.equal(longer.length, 1);
    checkAnswer(3, largest.name, -largest.minutes, longer[0].name, longer[0].minutes);

    const byRides = (a, b) => b[2] - a[2];
    const campus = stations.filter(row => row[0] === (lang === 'ru' ? 'Кампус' : 'Campus')).sort(byRides)[0];
    assert.equal(campus[1], week[1][0]);
    const leader = stations.filter(row => row[1] === campus[1]).sort(byRides)[0];
    checkAnswer(4, campus[0], lang === 'ru' ? 'вторник' : 'Tuesday', campus[2], leader[0], leader[2]);

    const scores = Object.values(Object.groupBy(teams, row => row[0])).map(([a, b]) =>
      ({ team: a[0], gain: b[2] - a[2], final: +b[2] })
    );
    const mostImproved = scores.toSorted((a, b) => b.gain - a.gain)[0];
    const winner = scores.toSorted((a, b) => b.final - a.final)[0];
    assert.notEqual(mostImproved.team, winner.team);
    checkAnswer(5, mostImproved.team, mostImproved.gain, winner.team, winner.final);
  }
});

test('the help page offers the handbook download and ships both PDFs', () => {
  const link = help.match(/<a\b[^>]*\sid="downloadPdf"[^>]*>/)?.[0];
  assert.match(link, /\sdownload\b/);
  assert.match(link, /\shref="\.\/pdf\/Vizdata-RU\.pdf"/);
  for (const lang of languages) {
    const name = 'Vizdata-' + lang.toUpperCase() + '.pdf';
    const file = readFileSync(new URL('../help/pdf/' + name, import.meta.url));
    assert.equal(file.toString('ascii', 0, 5), '%PDF-', name);
    assert.ok(file.subarray(-32).toString('ascii').trimEnd().endsWith('%%EOF'), name);
    const script = read('help/pdf/' + name.replace(/\.pdf$/, '.js'));
    const document = { currentScript: {} };
    runInNewContext(script, { document });
    assert.ok(Buffer.from(document.currentScript.pdfData, 'base64').equals(file), name + ' offline copy');
  }
});
