// Run from the vizdata folder with Node.js, Playwright, Chromium and Python with PyMuPDF.
const fs = require('node:fs');
const p = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const { runInNewContext } = require('node:vm');
const { chromium } = require('playwright');
const python = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');

const help = p.join(__dirname, 'help');
const read = (file) => fs.readFileSync(p.join(help, file), 'utf8');
const examples = runInNewContext(read('examples.js') + '\nexamples');
const CsvParser = runInNewContext(read('../js/csv.js') + '\nCsvParser');
const { topics: source, practiceFile, helpCsv, sectionFile } = runInNewContext(
  read('topics.js') + '\n({ topics, practiceFile, helpCsv, sectionFile })', { examples, CsvParser }
);
const lessonFonts = runInNewContext(read('../assets/webfonts/pt-sans.js'), { VizdataFontBundles: {} });
const online = 'https://raw.githubusercontent.com/datavizru/datavizru.github.io/main/vizdata/';
const fonts = [
  ['pt-root-ui_regular.otf', 400],
  ['pt-root-ui_bold.otf', 700],
]
  .map(([file, weight]) => {
    const b64 = fs.readFileSync(p.join(__dirname, 'Fonts', file)).toString('base64');
    return (
      '@font-face{font-family:VZRoot;font-weight:' + weight + ';src:url(data:font/otf;base64,' + b64 + ')}'
    );
  })
  .join('\n');

const style = `
@page{size:A4;margin:0}
*{box-sizing:border-box}
.dash{padding-inline:.23em}
:root{--ink:#272b28;--sea:#19776f;--soft:#516660;--rule:#d8dfdb;--paper:#f0f7f5}
html,body{margin:0;padding:0;background:#fff;color:var(--ink);font:16px/1.4 VZRoot,Arial,sans-serif;
 -webkit-print-color-adjust:exact;print-color-adjust:exact}
.sheet{position:relative;width:210mm;height:296.7mm;break-after:page;padding:0 20mm}
.sheet:last-child{break-after:auto}
header,footer,.mast,.folio,.item,.tocHead,.cap,.pager,.miniLabel{display:flex;align-items:center;justify-content:space-between}
header,footer{position:absolute;left:20mm;right:20mm;font-size:13.6px;color:var(--soft);font-weight:400}
header{top:11.5mm;padding-bottom:9px;border-bottom:1px solid var(--rule)}
footer{bottom:11mm;padding-top:10px;border-top:1px solid var(--rule)}
header b,.folio b,.pager b{font-weight:700;color:var(--ink)}.folio,.pager{gap:15px}
.brand{font-weight:700;color:var(--ink)}.serial{font-weight:700;color:var(--sea);margin-right:9px}
[data-to],[data-url]{color:var(--sea)}.current{color:var(--ink);font-weight:bold;font-size:15px}
[data-url]{text-decoration:underline;text-underline-offset:.18em;white-space:nowrap}
.taskFiles{display:flex;align-items:center;gap:1.35em;font-size:.9em;color:var(--soft)}
.taskFiles [data-to]{margin-left:auto}
main{position:absolute;top:24.6mm;bottom:25mm;left:20mm;right:20mm}
.measure{width:170mm}
article{font-size:17px;line-height:1.39;--space:1.43em;--small:.59em;--h:2.05em}
.normal{font-size:16px;line-height:1.36;--space:1.24em;--small:.50em}
.compact{font-size:15px;line-height:1.32;--space:1.12em;--small:.45em}
.tight{font-size:14.5px;line-height:1.28;--space:.9em;--small:.4em}
h1,h2,p,ol,ul,figure,aside{margin:0;padding:0}
h1,h2{font-weight:700;text-wrap:balance;line-height:1.12}
h1{font-size:var(--h);margin-bottom:.31em}
h2{font-size:1.26em;margin-bottom:.39em}
p,li,td,th,aside,.related{overflow-wrap:anywhere;text-wrap:pretty}
.lead{font-size:1.11em;color:#435750;line-height:1.35}
section{display:flow-root;padding-top:var(--space)}
section:first-child{padding-top:0}
section>*+*:not(h2+*){margin-top:var(--small)}
ol,ul{list-style:none}li{position:relative;padding-left:1.65em}
li+li{margin-top:.34em}
li::before{content:attr(data-n);position:absolute;left:0;top:0;color:var(--sea);font-weight:bold}
ul li{padding-left:1.15em}
ul li::before{content:"";width:.32em;height:.32em;top:.55em;background:var(--sea);border-radius:100%}
code{font:normal .94em VZRoot,sans-serif;color:#16675e;background:#f0f4f3;padding:0 3px;border-radius:2px}
table{width:100%;border-collapse:collapse;font-size:.948em;line-height:1.3}
td,th{border-bottom:1px solid var(--rule);padding:.38em .6em;vertical-align:top;text-align:left}
th{background:#edf3f1;color:#2d5048}td+td,th+th{border-left:1px solid #e3e9e6}
.two td:first-child{width:30%}
aside{padding:.58em .9em;border-left:3px solid #509b8c;background:#f0f7f4;color:#24453f;font-size:.94em}
figure svg{width:100%;height:auto;display:block}
figure{margin:0}.caption{font-size:1em}.mapping,.files{font-size:.89em;color:var(--soft)}
.file{color:#405f56}
.panelName{font-weight:700;color:var(--sea);font-size:.92em;margin:0 0 .4em}
.related{border-top:1px solid var(--rule);padding-top:.75em;color:var(--soft);font-size:.88em}
.related>div{display:flex;flex-wrap:wrap;gap:.32em 1.3em;margin-top:.32em}
.related span{display:inline-block}.related b{margin-left:.35em}
.tocHead{font-size:34px;line-height:1.1;margin-bottom:16px;font-weight:bold}
.tocHead span{font-size:16px;color:var(--soft);font-weight:400}
.navlist{font-size:16.5px}
.navlist h2{color:var(--sea);margin:1.1em 0 .32em;font-size:1.23em}
.navlist h2:first-of-type{margin-top:.4em}
.item{border-bottom:1px solid #e5e9e7;min-height:34px;gap:15px;line-height:1.15;color:var(--ink)}
.item .name{flex:1}
.item .n{font-weight:700;font-size:.84em;color:var(--sea);min-width:22px}
.item b{font-size:.92em;color:#425650}
.navlist.last{font-size:15.5px}
.last .item{min-height:24.2px}
.last h2{margin:.75em 0 .28em;font-size:1.16em}
.tocNote{margin-top:36px;font-size:16px;}
.tocNote p{margin:.6em 0}
.cover{padding:18mm 20mm 16mm}
.mast{border-bottom:1px solid #adbfba;padding-bottom:16px;color:#425650;font-size:17px}
.mast b{color:var(--sea)}
.coverTitle{font-weight:700;font-size:106px;line-height:1.1;margin:64px 0 4px}
.coverSub{font-size:33px;line-height:1.2;font-weight:400;max-width:560px;color:#38554e;text-wrap:balance}
.collection{display:grid;grid-template-columns:repeat(3,1fr);column-gap:35px;row-gap:42px;margin:100px 0 70px}
.mini svg{display:block;width:100%;height:auto}
.miniLabel{margin-top:11px;font-size:14.5px;color:#435750;gap:6px;line-height:1.2}
.miniLabel b{font-size:13px;color:var(--sea)}
.coverBottom{position:absolute;bottom:20mm;left:20mm;right:20mm;border-top:1px solid #adbfba;padding-top:18px}
.coverBottom p{font-size:18px;line-height:1.42;max-width:575px}
.coverBottom .cap{margin-top:30px;font-weight:700;font-size:16px}
`;
async function layout({ lang, version, groups, pages, examples, pictures, distribution, files, sectionFiles, online, course }) {
  await document.fonts.ready;
  await Promise.all(['400', '700'].map((w) => document.fonts.load(w + ' 16px VZRoot')));
  await Promise.all(['400', '700'].map(w => document.fonts.load(w + ' 16px "PT Sans"', 'Vizdata Апрель')));
  const ru = lang === 'ru',
    L = (a, b) => (ru ? a : b);
  const title = L('Руководство по редактору диаграмм', 'Chart editor handbook');
  const contents = L('Содержание', 'Contents');
  const groupset = [groups.slice(0, 2), groups.slice(2, 3), groups.slice(3, 4), groups.slice(4)];
  const learning = new Set(['lesson', ...groups.find(g => g.id === 'learn').ids]);
  const esc = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const rich = (t) =>
    esc(t)
      .replaceAll(' — ', '<span class="dash">—</span>')
      .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(
        ru
          ? /(^|[ (])([АаВвИиКкОоСсУуЯя]|во|на|по|от|за|до|со|но|не|из|для|под|при) /g
          : /(^|[ (])(a|an|the|of|to) /gi,
        '$1$2\u00a0'
      );
  const num = (n) => String(n).padStart(2, '0');
  const display = (id) => pages[id][lang].title;
  const svg = (s, k) =>
    s
      .replace(/id="/g, 'id="' + k + '-')
      .replaceAll('url(#', 'url(#' + k + '-')
      .replaceAll('PT Root UI', 'VZRoot');
  function section(s, extra = '') {
    const tr = (r, i) =>
      '<tr>' + r.map((v) => (i ? '<td>' + rich(v) + '</td>' : '<th>' + rich(v) + '</th>')).join('') + '</tr>';
    const list = (a, tag) =>
      a?.length
        ? '<' +
          tag +
          '>' +
          a.map((v, i) => '<li data-n="' + (i + 1) + '.">' + rich(v) + '</li>').join('') +
          '</' +
          tag +
          '>'
        : '';
    return (
      '<section><h2>' +
      rich(s.title) +
      '</h2>' +
      (s.text || []).map((t) => '<p>' + rich(t) + '</p>').join('') +
      (s.showChart ? '<figure>' + svg(examples[s.sample][lang].svg, s.sample) + '</figure>' : '') +
      list(s.steps, 'ol') +
      list(s.bullets, 'ul') +
      (s.table?.length
        ? '<table class="' +
          (s.table[0].length === 2 ? 'two' : '') +
          '">' +
          s.table.map(tr).join('') +
          '</table>'
        : '') +
      extra +
      (s.note ? '<aside>' + rich(s.note) + '</aside>' : '') +
      '</section>'
    );
  }
  function blocks(page) {
    const { id, example } = page,
      t = page[lang];
    const lead = id === 'practice'
      ? L(
          'Все шесть CSV практикума есть во вложениях PDF. Под каждым заданием указаны путь к файлу от папки редактора и ссылка на GitHub.',
          'All six practice CSV files are attached to this PDF. Each task lists the path from the editor folder and a GitHub link.'
        ) + ' ' + t.lead
      : t.lead;
    const parts = [
      '<section><h1>' + rich(t.title) + '</h1><p class="lead">' + rich(lead) + '</p></section>',
    ];
    if (pictures[id])
      parts.push(
        '<section class="figure"><img src="' +
          pictures[id].src +
          '" style="display:block;width:100%;height:auto;aspect-ratio:' +
          pictures[id].w +
          '/' +
          pictures[id].h +
          ';border:1px solid #dfe3e0;border-radius:4px" width="' +
          pictures[id].w +
          '" height="' +
          pictures[id].h +
          '" alt="' +
          esc(t.title) +
          '"></section>'
      );
    let check = '';
    if (example) {
      const ex = examples[example][lang];
      const multi = ex.independent;
      let figure = multi ? '<div class="panelName">' + L('Общая шкала Y', 'Shared Y scale') + '</div>' : '';
      figure += '<figure>' + svg(ex.svg, id) + '</figure>';
      if (multi)
        figure +=
          '<div class="panelName">' +
          L('Индивидуальные шкалы Y', 'Independent Y scales') +
          '</div><figure>' +
          svg(ex.independent, id + '_b') +
          '</figure>';
      figure += '<p class="caption">' + rich(ex.read) + '</p><p class="mapping">' + rich(ex.mapping) + '</p>';
      const key = multi ? example + '-shared' : example;
      const csv = lang + '-' + example + '.csv',
        project = lang + '-' + key + '.json';
      figure +=
        '<p class="files">' +
        L(
          'Файл ' + csv + ' вложен в PDF. Проект ' + project + ' можно скачать под диаграммой в справке.',
          'Find ' + csv + ' in the PDF attachments. Download ' + project + ' below the chart in Help.'
        ) +
        '</p>';
      parts.push('<section class="figure">' + figure + '</section>');
      if (ex.question && example === id)
        check = section({
          title: L('Проверьте себя', 'Check your understanding'),
          text: [ex.question],
          note: ex.answer ? L('**Ответ.** ', '**Answer.** ') + ex.answer : undefined,
        });
    }
    t.sections.forEach((s, i) => {
      let extra = '';
      const name = sectionFiles[id][i];
      if (name) {
        const project = s.sample ? ' <span data-url="' + course.quiz + '#' + lang + '/' + id + '/s' + (i + 1) + '">' +
          L('Скачать проект в справке', 'Download the project in Help') + '</span>' : '';
        extra = '<p class="files">' + L('Файл ' + name + ' вложен в PDF.', 'Find ' + name + ' in the PDF attachments.') +
          project + '</p>';
      }
      if (id === 'download' && i === 0)
        extra = '<p><span data-url="' + distribution + '">' + distribution + '</span></p>';
      if (id === 'quiz' && i === 0)
        extra = '<p><span data-url="' + course.quiz + '#' + lang + '/quiz">' +
          L('Открыть тест в браузере', 'Open the quiz in your browser') + '</span></p>';
      if (id === 'practice') {
        const path = 'CSV/practice/' + files[i].name;
        extra =
          '<div class="taskFiles"><span>' + path + '</span><span data-url="' + online + path + '">' +
          L('CSV на GitHub', 'CSV on GitHub') +
          '</span><span data-to="download">' + esc(display('download')) +
          L(', с. ', ', p. ') + '<b data-folio="download">000</b></span></div>';
      }
      parts.push(section(s, extra));
    });
    if (check) parts.push(check);
    if (learning.has(id)) {
      const source = (url, label) => '<span data-url="' + url + '">' + label + '</span>';
      parts.push('<section><p class="files">' +
        L('В основе курса лежит учебник ', 'Based on ') +
        source(course.book, 'Fundamentals of Data Visualization') +
        L(' автора ', ' by ') +
        source(course.author, L('Клауса О. Вильке', 'Claus O. Wilke')) + '.' +
        (page.reading && page.reading !== course.book
          ? ' ' + source(page.reading, L('Глава по теме', 'Read the chapter')) + '.' : '') +
        '</p></section>');
    }
    const related = (page.related || []).filter((key) => key !== id && pages[key]);
    if (related.length)
      parts.push(
        '<section><div class="related">' +
          L('Читайте также', 'See also') +
          '<div>' +
          related
            .map(
              (key) =>
                '<span data-to="' +
                key +
                '">' +
                esc(display(key)) +
                ' <b data-folio="' +
                key +
                '">000</b></span>'
            )
            .join('') +
          '</div></div></section>'
      );
    return parts;
  }
  const chapters = groups.flatMap((g, i) => g.ids.map((id) => ({ g, i, id, parts: blocks(pages[id]) })));
  const records = [],
    target = {},
    toc = [],
    cuts = [],
    w = (170 * 96) / 25.4,
    H = 927;
  const sheet = (cls = '') => {
    const d = document.createElement('div');
    d.className = 'sheet ' + cls;
    document.body.appendChild(d);
    records.push(d);
    return d;
  };
  const nav = (group, slug, n) =>
    '<header><span data-to="cover"><b>Vizdata</b>　' +
    version +
    '</span><span>' +
    esc(group) +
    '</span></header>' +
    '<footer><span data-to="contents">' +
    contents +
    '</span><span class="pager">' +
    slug +
    '<span class="current">' +
    n +
    '</span></span></footer>';
  const cover = sheet('cover');
  target.cover = 1;
  const tocPages = groupset.map((set, i) => {
    const entry = sheet('toc');
    target['toc' + i] = i + 2;
    return entry;
  });
  target.contents = 2;
  toc.push([1, contents, 2]);
  const probe = document.createElement('div');
  probe.className = 'measure';
  document.body.append(probe);
  const variants = ['regular', 'normal', 'compact', 'tight'];
  // Measure full sections before choosing breaks. Blocks stay intact, including their titles and tables.
  function plan(parts, withChart) {
    const results = [];
    for (const [rank, v] of variants.entries()) {
      probe.innerHTML = '<article class="' + v + '">' + parts.join('') + '</article>';
      const sizes = Array.from(probe.firstElementChild.children, (e) => [
        e.getBoundingClientRect().height,
        parseFloat(getComputedStyle(e).paddingTop),
      ]);
      const n = sizes.length;
      const best = Array(n + 1);
      best[n] = { score: 0, ends: [], heights: [] };
      for (let i = n - 1; i >= 0; i--) {
        let h = -sizes[i][1];
        for (let j = i + 1; j <= n; j++) {
          h += sizes[j - 1][0];
          if (h > H) break;
          if (!best[j] || j === 1 || j === n - 1 || i === n - 1) continue;
          if (withChart && i === 0 && j < 2) continue;
          const score = best[j].score + 12 + ((H - h) / H) ** 2 + (h < 340 ? 1 : 0);
          if (!best[i] || score < best[i].score)
            best[i] = { score, ends: [j, ...best[j].ends], heights: [h, ...best[j].heights] };
        }
      }
      if (best[0]) results.push({ ...best[0], v, score: best[0].score + rank * 0.29 });
      if (best[0]?.ends.length === 1) break;
    }
    if (!results.length) throw Error('Oversize section ' + parts[0]);
    return results.sort((a, b) => a.score - b.score)[0];
  }
  let last = '';
  for (const [i, c] of chapters.entries()) {
    const n = records.length + 1,
      info = pages[c.id];
    const rec = plan(c.parts, !!info.example);
    if (last !== c.g.id) {
      toc.push([1, c.g[lang], n]);
      last = c.g.id;
    }
    toc.push([2, display(c.id), n]);
    target[c.id] = n;
    let start = 0;
    c.n = i + 1;
    rec.ends.forEach((end, j) => {
      const d = sheet();
      d.dataset.chapter = c.id;
      const sub = j ? esc(display(c.id)) : '';
      const chapterNum = '<span class="serial">' + num(i + 1) + '</span>';
      const category = chapterNum + esc(c.g[lang]);
      const h =
        '<header><span data-to="cover"><b>Vizdata</b>　' +
        version +
        '</span><span data-to="toc' +
        groupset.findIndex((g) => g.includes(c.g)) +
        '">' +
        category +
        '</span></header>';
      d.innerHTML =
        h +
        '<main><article class="' +
        rec.v +
        '">' +
        c.parts.slice(start, end).join('') +
        '</article></main>' +
        '<footer><span data-to="contents">' +
        contents +
        '</span><span class="pager">' +
        (sub ? '<span data-to="' + c.id + '">' + sub + '</span>' : '') +
        '<span class="current">' +
        (n + j) +
        '</span></span></footer>';
      cuts.push({ id: c.id, n: n + j, h: Math.round(rec.heights[j]), v: rec.v, from: start, to: end });
      start = end;
    });
  }
  probe.remove();
  for (const a of document.querySelectorAll('[data-folio]')) a.textContent = target[a.dataset.folio];
  const bookHelp = ru
    ? [
        'Как пользоваться книгой',
        'Нажмите на название главы, чтобы перейти к ней. Ссылка «Содержание» внизу страницы вернёт к списку. В печатной версии ориентируйтесь по номерам справа.',
        'В редакторе нажмите **Справка**. Руководство откроется в новой вкладке. Для поиска нажмите клавишу `/`. Логотип Vizdata открывает редактор ещё в одной вкладке.',
        'Под диаграммой нажмите **Скачать CSV**, чтобы получить учебную таблицу. Кнопка **Проект Vizdata** скачивает готовую работу. Откройте её в редакторе через **Проект → Загрузить**. Все учебные данные вымышлены.',
      ]
    : [
        'How to use this book',
        'Select a chapter title to jump to it. Choose Contents at the bottom of a page to return here. In a printed copy, use the page numbers on the right.',
        'In the editor, click **Help** to open the guide in a new tab. Press `/` to search for a chapter. Click the Vizdata logo to open the editor in another tab.',
        'Below the chart, select **Download CSV** for the practice table or **Vizdata project** for the finished chart. To open the chart in the editor, choose **Project → Load**. All practice data is fictional.',
      ];
  groupset.forEach((set, i) => {
    const entries = set
      .map(
        (g) =>
          '<h2>' +
          esc(g[lang]) +
          '</h2>' +
          g.ids
            .map(
              (id) =>
                '<div class="item" data-to="' +
                id +
                '"><span class="n">' +
                num(chapters.find((c) => c.id === id).n) +
                '</span><span class="name">' +
                esc(display(id)) +
                '</span><b>' +
                target[id] +
                '</b></div>'
            )
            .join('')
      )
      .join('');
    let body = '<div class="tocHead">' + contents + '<span>' + (i + 1) + ' / ' + groupset.length + '</span></div>' + entries;
    if (!i)
      body +=
        '<div class="tocNote"><h2>' +
        bookHelp[0] +
        '</h2>' +
        bookHelp
          .slice(1)
          .map((s) => '<p>' + rich(s) + '</p>')
          .join('') +
        '</div>';
    tocPages[i].innerHTML =
      nav(title, '', i + 2) +
      '<main><div class="navlist ' +
      (i === 2 ? 'last' : '') +
      '">' +
      body +
      '</div></main>';
  });
  // Cover sketches use the same observations as the corresponding exercises.
  function mini(id) {
    const { rows, columns } = examples[id][lang];
    const x = rows.map((r) => +r[columns[0]]),
      v = rows.map((r) => +r[columns[1]]),
      a = rows.map((r) => +r[columns[2]]);
    const max = Math.max(...v),
      step = 180 / v.length;
    const fill = '#20796f',
      light = '#9fc8be';
    let body = [8, 42, 76, 110].map((y) => `<path d="M0 ${y}H180" stroke="#dbe4e0"/>`).join('');
    for (let i = 0; i < v.length; i++) {
      const left = i * step,
        y = 110 - (v[i] / max) * 101;
      if (id === 'barSimple')
        body += `<rect x="${left + 3}" y="${y}" width="${step - 6}" height="${110 - y}" fill="${v[i] === max ? fill : light}"/>`;
      if (id === 'line' || id === 'lineStepAfter') {
        const t = 5 + (i * 170) / (v.length - 1),
          ly = 110 - (v[i] / max) * 100,
          lastX = t - 170 / (v.length - 1),
          lastY = 110 - (v[i - 1] / max) * 100;
        if (i)
          body += `<path d="M${lastX} ${lastY}${id === 'line' ? 'L' + t + ' ' + ly : 'H' + t + 'V' + ly}" fill="none" stroke="${fill}" stroke-width="2.5"/>`;
        body += `<circle cx="${t}" cy="${ly}" r="3.5" fill="${fill}"/>`;
      }
      if (id === 'point' || id === 'bubble') {
        const bubble = id === 'bubble',
          px = bubble
            ? 18 + ((x[i] - Math.min(...x)) / (Math.max(...x) - Math.min(...x))) * 144
            : 6 + (x[i] / Math.max(...x)) * 168;
        const py = bubble ? 91 - ((v[i] - Math.min(...v)) / (max - Math.min(...v))) * 60 : y;
        const r = bubble ? Math.sqrt(a[i] / Math.max(...a)) * 16 : 5;
        body += `<circle cx="${px}" cy="${py}" r="${r}" fill="${bubble ? light : fill}" stroke="${fill}" stroke-width="${bubble ? 1.5 : 0}"/>`;
      }
      if (id === 'barhSimple')
        body += `<rect x="0" y="${7 + 21 * i}" width="${(v[i] / max) * 177}" height="12" fill="${fill}"/>`;
    }
    const label = id === 'lineStepAfter' ? L('Ступенчатый', 'Step line') : display(id);
    return `<div class="mini" data-to="${id}"><svg viewBox="0 0 180 114">${body}</svg><div class="miniLabel">${esc(label)}<b>${target[id]}</b></div></div>`;
  }
  cover.innerHTML =
    '<div class="mast"><b>dataviz.ru</b><span>' +
    L('Версия', 'Version') +
    ' ' +
    version +
    '</span></div><div class="coverTitle">Vizdata</div><div class="coverSub">' +
    title +
    '</div><div class="collection">' +
    ['barSimple', 'line', 'bubble', 'point', 'barhSimple', 'lineStepAfter'].map(mini).join('') +
    '</div><div class="coverBottom"><p>' +
    L(
      'От первой таблицы до готовой диаграммы. Разберите 22 вида графиков и проверьте себя на учебных данных.',
      'From your first table to a finished chart. Explore 22 chart types and test your skills with practice data.'
    ) +
    '</p><div class="cap"><span data-to="contents">' +
    contents +
    '　→</span><span data-to="lesson">' +
    L('Первый урок', 'First lesson') +
    '　→</span></div></div>';
  const links = [],
    overflow = [];
  for (const [index, d] of records.entries()) {
    const pos = d.getBoundingClientRect(),
      main = d.querySelector('main');
    if (main) {
      const b = main.firstElementChild.getBoundingClientRect(),
        box = main.getBoundingClientRect();
      if (b.bottom > box.bottom + 2 || main.scrollWidth > main.clientWidth + 2)
        overflow.push([
          index + 1,
          d.dataset.chapter,
          b.height,
          box.height,
          main.scrollWidth,
          main.clientWidth,
        ]);
    }
    for (const node of d.querySelectorAll('[data-to],[data-url]')) {
      const dest = node.dataset.url || target[node.dataset.to];
      if (!dest) throw Error('invalid link ' + node.dataset.to);
      const rect = node.getBoundingClientRect();
      links.push([
        index,
        node.dataset.url || dest - 1,
        rect.left - pos.left,
        rect.top - pos.top,
        rect.right - pos.left,
        rect.bottom - pos.top,
      ]);
    }
  }
  if (overflow.length) throw Error('Overflow ' + JSON.stringify(overflow));
  return { pages: records.length, title: 'Vizdata ' + version + ' — ' + title, links, toc, cuts };
}
async function book(chrome, tmp, lang) {
  const page = await chrome.newPage({ viewport: { width: 800, height: 1123 } });
  await page.emulateMedia({ media: 'print' });
  await page.setContent(
    '<!DOCTYPE html><html lang="' +
      lang +
      '"><head><meta charset="utf-8"><style>' +
      fonts +
      '\n' +
      lessonFonts +
      '\n' +
      style +
      '</style></head><body></body></html>'
  );
  const pictures = {};
  for (const id of ['interface', 'roles', 'select', 'table']) {
    const b = fs.readFileSync(p.join(help, 'images', lang + '-' + id + '.png'));
    pictures[id] = {
      src: 'data:image/png;base64,' + b.toString('base64'),
      w: b.readUInt32BE(16),
      h: b.readUInt32BE(20),
    };
  }
  const files = source.pages.practice[lang].sections.map((_, i) => practiceFile(lang, i));
  const attachments = new Map(files.map(file => [file.name, file]));
  const sectionFiles = {};
  for (const { id, example, [lang]: article } of Object.values(source.pages)) {
    if (example) {
      const name = lang + '-' + example + '.csv';
      attachments.set(name, { name, content: helpCsv(example, lang) });
    }
    sectionFiles[id] = article.sections.map((_, i) => {
      const file = sectionFile(id, lang, i);
      if (file) attachments.set(file.name, file);
      return file?.name;
    });
  }
  const meta = await page.evaluate(layout, { ...source, lang, examples, pictures, files, sectionFiles, online });
  await page.evaluate(() => Promise.all(Array.from(document.images, (img) => img.decode())));
  const base = p.join(tmp, 'book-' + lang);
  const filename = 'Vizdata-' + lang.toUpperCase() + '.pdf';
  fs.writeFileSync(base + '.json', JSON.stringify({ ...meta, files: [...attachments.values()] }));
  await page.pdf({ path: base + '.pdf', format: 'A4', preferCSSPageSize: true, printBackground: true });
  await page.close();
  execFileSync(python, [p.join(help, 'pdf-links.py'), base, p.join(tmp, filename)], {
    stdio: 'inherit',
    windowsHide: true,
  });
  return { filename, files };
}

async function main() {
  const chrome = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const tmp = fs.mkdtempSync(p.join(os.tmpdir(), 'vizdata-help-'));
  try {
    const books = [];
    for (const lang of ['ru', 'en']) books.push(await book(chrome, tmp, lang));
    fs.mkdirSync(p.join(help, 'pdf'), { recursive: true });
    const practice = p.join(__dirname, 'CSV', 'practice');
    fs.mkdirSync(practice, { recursive: true });
    for (const { filename: file, files } of books) {
      for (const { name, content } of files) fs.writeFileSync(p.join(practice, name), content);
      const pdf = fs.readFileSync(p.join(tmp, file));
      fs.writeFileSync(p.join(help, 'pdf', file), pdf);
      // Local pages cannot fetch sibling PDFs to create a downloadable Blob.
      const script = 'document.currentScript.pdfData = "' + pdf.toString('base64') + '";\n';
      fs.writeFileSync(p.join(help, 'pdf', file.replace(/\.pdf$/, '.js')), script);
    }
  } finally {
    await chrome.close();
    if (p.dirname(p.resolve(tmp)) === p.resolve(os.tmpdir()) && p.basename(tmp).startsWith('vizdata-help-')) {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }
  // Only the public site checkout ships the packager. Standalone copies just build Help.
  const root = p.dirname(__dirname);
  const builder = p.join(root, 'scripts', 'build-vizdata-zip.py');
  if (p.basename(__dirname) === 'vizdata' && fs.existsSync(p.join(root, '.git')) && fs.existsSync(builder)) {
    execFileSync(python, [builder], { stdio: 'inherit', windowsHide: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
