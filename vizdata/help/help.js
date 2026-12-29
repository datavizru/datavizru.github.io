'use strict';

// Charts use the editor's bundled font, including when opened offline.
const lessonFonts = document.createElement('style');
lessonFonts.textContent = globalThis.VizdataFontBundles['PT Sans'];
document.head.append(lessonFonts);

const root = document.getElementById('vz-help'),
  q = (s) => root.querySelector(s),
  qa = (s) => Array.from(root.querySelectorAll(s));
const { groups, pages } = topics,
  all = groups.flatMap((g) => g.ids),
  group = (id) => groups.find((g) => g.id === id || g.ids.includes(id));
const courseIds = group('learn').ids,
  lessons = ['lesson', ...courseIds.filter((k) => !['basics', 'review', 'practice', 'quiz'].includes(k))],
  coursePath = ['basics', ...lessons, 'review', 'practice', 'quiz'];
const main = q('.vz-body'),
  side = q('.vz-side'),
  dialog = q('dialog'),
  editor = () => '../index.html?lang=' + lang;
let lang = 'ru',
  id = 'home',
  active = '',
  scale = 'shared',
  sheet = false,
  hits = [],
  cursor = -1;
const t = (ru, en) => (lang === 'ru' ? ru : en);
const escape = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const md = (s) =>
  escape(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
const title = (k) =>
  pages[k]?.[lang]?.title ||
  groups.find((g) => g.id === k)?.[lang] ||
  (k === 'all' ? t('Все разделы', 'All topics') : t('Справка Vizdata', 'Vizdata Help'));
const link = (k, name, cls = '', tail = '') =>
  '<a class="' +
  cls +
  '" href="#' +
  lang +
  '/' +
  k +
  (tail ? '/' + tail : '') +
  '">' +
  (name || escape(title(k))) +
  '</a>';
const ext = (short) =>
  '<a class="vz-open" href="' +
  editor() +
  '" target="_blank" rel="noopener">' +
  (short ? t('Редактор', 'Editor') : t('Открыть редактор', 'Open editor')) +
  icon('external') +
  '</a>';
const menu = () =>
  '<button class="vz-menu" data-menu>' + icon('menu') + t('Разделы справки', 'Topics') + '</button>';
const searchButton = () =>
  '<button data-search class="va-search" aria-label="' +
  t('Поиск по справке', 'Search help') +
  '">' +
  icon('search') +
  '<span>' +
  t('Поиск', 'Search') +
  '</span></button>';
function chrome() {
  document.title = id === 'home' ? title(id) : title(id) + ' — ' + title('home');
  document.documentElement.lang = root.lang = lang;
  const logo = q('#editorLogo');
  logo.href = editor();
  logo.title = t('Открыть редактор Vizdata в новой вкладке', 'Open the Vizdata editor in a new tab');
  logo.setAttribute('aria-label', logo.title);
  q('.editor-brand p').textContent = t('визуализируй свои данные', 'visualize your data');
  if (q('.home-button')) q('.home-button').textContent = t('Проекты', 'Projects');
  const pdf = q('#downloadPdf');
  pdf.href = './pdf/Vizdata-' + lang.toUpperCase() + '.pdf';
  pdf.querySelector('span').textContent = t('Скачать PDF', 'Download PDF');
  pdf.setAttribute(
    'aria-label',
    t('Скачать справку на русском языке (PDF)', 'Download the English handbook (PDF)')
  );
  q('#langSwitch').setAttribute('aria-label', t('Язык интерфейса', 'Interface language'));
  qa('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  q('#status').textContent = t('Готово', 'Ready');
  const gh = 'https://github.com/datavizru/datavizru.github.io';
  q('#appMeta').innerHTML =
    '<span>© 2026 <a href="https://novichkovnet.github.io/" target="_blank" rel="noopener noreferrer">' +
    t('Алексей Новичков', 'Aleksei Novichkov') +
    '</a></span><span>v' +
    topics.version +
    ' (beta)</span><span>MIT</span><a target="_blank" rel="noopener" href="' +
    gh +
    '">GitHub</a><a target="_blank" rel="noopener" href="' +
    gh +
    '/issues">' +
    t('Сообщить о баге', 'Report a bug') +
    '</a>';
  q('#appMeta').nextElementSibling.textContent = t(
    'Разработано с помощью ИИ',
    'Developed with AI assistance'
  );
  q('.footer-motto').textContent = t(
    'Счастье для всех, даром, и пусть никто не уйдет обиженный!',
    'Happiness for everyone, free of charge, and let no one be left behind!'
  );
  q('.footer-end').firstChild.nodeValue = t('движок: ', 'engine: ');
  q('[data-close]').setAttribute('aria-label', t('Закрыть', 'Close'));
  q('[data-close]').innerHTML = icon('close');
}
function nav() {
  const row = (k, ico, label) =>
    link(
      k,
      icon(ico) + '<span>' + escape(label || title(k)) + '</span>',
      'vz-dirline' + (id === k || (k === 'learn' && lessons.includes(id)) ? ' chosen' : '')
    );
  function tree(g) {
    const open = id === g.id || g.ids.includes(id);
    return (
      '<button class="vz-dirline" data-tree="' +
      g.id +
      '" aria-expanded="' +
      open +
      '">' +
      icon(g.icon) +
      '<span>' +
      g[lang] +
      '</span><span class="vz-caret">' +
      icon('chev') +
      '</span></button><div class="vz-submenu"' +
      (open ? '' : ' hidden') +
      '>' +
      g.ids.map((k) => link(k, null, id === k ? 'chosen' : '')).join('') +
      '</div>'
    );
  }
  return (
    row('home', 'house', t('Обзор', 'Overview')) +
    '<h3>' +
    t('Руководство', 'Guide') +
    '</h3>' +
    groups.slice(0, 4).map(tree).join('') +
    '<h3>' +
    t('Обучение', 'Learn') +
    '</h3>' +
    row('basics', 'book') +
    row('learn', 'cap', t('Пошаговые уроки', 'Step-by-step lessons')) +
    row('practice', 'pencil', t('Практикум', 'Practice')) +
    row('quiz', 'trophy') +
    '<h3>' +
    t('Справочник', 'Reference') +
    '</h3>' +
    row('shortcuts', 'keys') +
    row('glossary', 'manual') +
    row('faq', 'help')
  );
}
function crumbs() {
  const g = group(id),
    trail =
      link('home', t('Справка', 'Help')) +
      icon('chev') +
      (g && id !== g.id ? link(g.id, g[lang]) + icon('chev') : '') +
      '<span aria-current="page">' +
      escape(title(id)) +
      '</span>';
  return (
    '<div class="va-bar"><nav class="va-crumbs" aria-label="' +
    t('Путь', 'Breadcrumbs') +
    '">' +
    trail +
    '</nav>' +
    menu() +
    searchButton() +
    '<a class="vz-open" target="_blank" rel="noopener" href="' +
    editor() +
    '"><span>' +
    t('Открыть редактор', 'Open editor') +
    '</span><span>' +
    t('Редактор', 'Editor') +
    '</span>' +
    icon('external') +
    '</a></div>'
  );
}
function heading(name, action = '') {
  return '<div class="vz-line"><h2>' + name + '</h2>' + action + '</div>';
}
function topicList(ids, descr = true) {
  return (
    '<div class="topic-list">' +
    ids
      .map((k) =>
        link(
          k,
          '<span><b>' +
            escape(title(k)) +
            '</b>' +
            (descr ? '<span>' + md(pages[k][lang].lead) + '</span>' : '') +
            '</span>' +
            icon('chev'),
          'entry'
        )
      )
      .join('') +
    '</div>'
  );
}
function searchForm() {
  return (
    '<form class="vz-find" role="search">' +
    icon('search') +
    '<input type="search" autocomplete="off" placeholder="' +
    t('Поиск по справке', 'Search Vizdata Help') +
    '" aria-label="' +
    t('Поиск по справке', 'Search Vizdata Help') +
    '" id="query" role="combobox" aria-controls="matches" aria-expanded="false" aria-autocomplete="list"><button type="button" class="vz-small-btn" data-clear hidden aria-label="' +
    t('Очистить', 'Clear') +
    '">' +
    icon('close') +
    '</button><kbd>/</kbd><div class="vz-results" role="listbox" id="matches" hidden></div></form>'
  );
}
function home() {
  const columns = groups
    .slice(0, 3)
    .map((g, i) => {
      const items = [
        ['interface', 'roles', 'canvas', 'history', 'project'],
        ['csv', 'table', 'mapping', 'text', 'export'],
        ['templates', 'axes', 'colors', 'labels', 'facets'],
      ][i];
      return (
        '<div class="vz-group"><h3>' +
        link(g.id, g[lang] + icon('chev')) +
        '</h3><div class="vz-list">' +
        items.map((k) => link(k)).join('') +
        '</div></div><div class="vz-fold">' +
        link(
          g.id,
          icon(g.icon) + '<span>' + g[lang] + '</span><span class="vz-caret">' + icon('chev') + '</span>',
          'vz-dirline'
        ) +
        '</div>'
      );
    })
    .join('');
  const miniatures = ['barSimple', 'barhSimple', 'line', 'bubble', 'heatmap', 'histogram']
    .map((k) => link(k, mini(k) + '<span>' + title(k) + '</span>', 'vz-mini'))
    .join('');
  const courses = [
    ['basics', 'book', t('На что смотреть в первую очередь', 'Where to look first')],
    [
      'learn',
      'cap',
      t('От первой диаграммы до оценки неопределённости', 'From your first chart to uncertainty'),
    ],
    ['practice', 'pencil', t('Шесть заданий для самостоятельной работы', 'Six tasks to try on your own')],
    ['quiz', 'trophy', t('Десять пар диаграмм и именной сертификат', 'Ten pairs of charts and a personal certificate')],
  ];
  const faq = pages.faq[lang].sections;
  return (
    '<div class="vz-page"><div class="vz-mobile-nav">' +
    menu() +
    ext(true) +
    '</div><div class="vz-pagehead"><h1>' +
    title('home') +
    '</h1>' +
    ext() +
    '</div>' +
    searchForm() +
    '<section class="vz-start">' +
    link(
      'lesson',
      icon('manual') +
        '<span><strong>' +
        title('lesson') +
        '</strong><span>' +
        t('От загрузки таблицы до экспорта в PNG', 'From loading a table to exporting a PNG') +
        '</span></span><span class="vz-next"><span>' +
        t('Начать урок', 'Start lesson') +
        '</span>' +
        icon('right') +
        '</span>',
      'vz-intro'
    ) +
    '</section><section class="vz-section">' +
    heading(
      t('Руководство по редактору', 'Editor guide'),
      link('all', t('Все разделы', 'All topics') + icon('right'), 'vz-open')
    ) +
    '<div class="vz-groups">' +
    columns +
    '</div></section><section class="vz-section">' +
    heading(title('atlas'), link('atlas', t('Все 22 типа', 'All 22 charts') + icon('right'), 'vz-open')) +
    '<div class="vz-atlas">' +
    miniatures +
    '</div></section><section class="vz-section">' +
    heading(title('learn')) +
    '<div class="vz-learn">' +
    courses
      .map(([k, ico, d]) =>
        link(k, icon(ico) + '<span><b>' + (k === 'learn' ? t('Пошаговые уроки', 'Step-by-step lessons') : title(k)) +
          '</b><span>' + d + '</span></span>' + icon('chev'))
      )
      .join('') +
    '</div></section><section class="vz-section" id="vz-faq">' +
    heading(title('faq'), link('faq', t('Все вопросы', 'All questions') + icon('right'), 'vz-open')) +
    [1, 2, 3, 10, 11]
      .map(
        (i) =>
          '<details><summary>' +
          faq[i].title +
          icon('plus') +
          '</summary><p>' +
          md(faq[i].text[0]) +
          ' ' +
          link(pages.faq.targets[i], null, 'inline-link') +
          '</p></details>'
      )
      .join('') +
    '</section></div>'
  );
}
function courseSource(reading) {
  const external = (url, label) =>
    '<a href="' + escape(url) + '" rel="noopener noreferrer" target="_blank">' + label + '</a>';
  return (
    '<div class="va-source">' +
    t('В основе курса лежит учебник ', 'Based on ') +
    external(topics.course.book, 'Fundamentals of Data Visualization') +
    t(' автора ', ' by ') +
    external(topics.course.author, t('Клауса О. Вильке', 'Claus O. Wilke')) + '.' +
    (reading && reading !== topics.course.book
      ? ' ' + external(reading, t('Глава по теме', 'Read the chapter') + icon('external')) : '') +
    '</div>'
  );
}
function courseBanner() {
  return link('quiz',
    '<span class="quiz-mascot qm-idea" aria-hidden="true"></span><span><b>' + title('quiz') +
    '</b><span>' + t('Сравните десять пар диаграмм и получите сертификат.', 'Compare ten chart pairs and earn a certificate.') +
    '</span></span>' + icon('right'), 'va-course-banner');
}
function category() {
  let content = '';
  if (id === 'all') {
    content = groups
      .map(
        (g) =>
          '<section><h2>' +
          link(g.id, g[lang] + icon('chev')) +
          '</h2>' +
          topicList(g.ids, false) +
          '</section>'
      )
      .join('');
  } else if (id === 'atlas') {
    const sets = [
      [
        t('Сравнить величины', 'Compare amounts'),
        ['barSimple', 'barhSimple', 'bar', 'barh', 'lollipop', 'lollipopH'],
      ],
      [
        t('Увидеть состав целого', 'Show parts of a whole'),
        ['barStack', 'barhStack', 'barStackNorm', 'barhStackNorm', 'area'],
      ],
      [
        t('Показать план и результат или два замера', 'Compare targets or two readings'),
        ['bullet', 'bulletH', 'dumbbell', 'dumbbellH'],
      ],
      [t('Проследить изменения', 'Track change'), ['line', 'lineStepBefore', 'lineStepAfter']],
      [
        t('Найти связь или распределение', 'Explore patterns and distributions'),
        ['point', 'bubble', 'heatmap', 'histogram'],
      ],
    ];
    content =
      '<p class="va-lead">' +
      t(
        'Выберите задачу. В каждой главе есть диаграмма, таблица, файл проекта и вопрос для самопроверки.',
        'Choose a task. Each chapter includes a chart, a table, an editable project and a question.'
      ) +
      '</p>' +
      sets
        .map(
          ([s, ids]) =>
            '<section><h2>' +
            s +
            '</h2><div class="grid-atlas">' +
            ids.map((k) => link(k, '<span>' + mini(k) + '</span><b>' + title(k) + '</b>')).join('') +
            '</div></section>'
        )
        .join('');
  } else if (id === 'learn') {
    content =
      '<p class="va-lead">' +
      t('Визуализация данных для медиа. Научитесь выбирать диаграмму для сюжета и решать, какой вывод можно вынести в заголовок.',
        'Data visualization for media. Choose the right chart for a story and decide which claim belongs in the headline.') +
      '</p>' + courseSource() + courseBanner() +
      '<section><h2>' +
      t('1. Прочитать и сравнить', '1. Read and compare') +
      '</h2>' +
      topicList(['basics', 'lesson', 'compare', 'timeline', 'shares']) +
      '</section><section><h2>' +
      t('2. Показать закономерность', '2. Show a pattern') +
      '</h2>' +
      topicList(['accessible', 'intervals', 'relations', 'panels']) +
      '</section><section><h2>' +
      t('3. Обосновать вывод', '3. Support a claim') +
      '</h2>' +
      topicList(['rates', 'uncertainty', 'review']) +
      '</section><section><h2>' +
      t('Самостоятельная работа', 'Independent work') +
      '</h2>' +
      topicList(['practice', 'quiz']) +
      '</section>';
  } else content = topicList(group(id).ids);
  return (
    '<div class="va-frame directory-page">' +
    crumbs() +
    '<div class="va-article"><h1>' +
    title(id) +
    '</h1>' +
    content +
    '<div class="va-end">' +
    link('home', icon('left') + title('home'), 'vz-open') +
    link('all', t('Все разделы', 'All topics') + icon('right'), 'vz-open') +
    '</div></div></div>'
  );
}
const table = (rows, cls = 'doc-table') =>
  '<div class="scrollable"><table class="' +
  cls +
  '"><thead><tr>' +
  rows[0].map((v) => '<th scope="col">' + md(v) + '</th>').join('') +
  '</tr></thead><tbody>' +
  rows
    .slice(1)
    .map((row) => '<tr>' + row.map((v) => '<td>' + md(v) + '</td>').join('') + '</tr>')
    .join('') +
  '</tbody></table></div>';
const list = (tag, items = []) =>
  items.length
    ? '<' + tag + '>' + items.map((x) => '<li>' + md(x) + '</li>').join('') + '</' + tag + '>'
    : '';
function practiceActions(i, label) {
  const { name, content } = practiceFile(lang, i);
  const downloadLabel = t('Скачать CSV', 'Download CSV');
  return (
    '<div class="va-practice-files"><a class="vz-open" download="' +
    name +
    '" href="data:text/csv;charset=utf-8,' +
    encodeURIComponent(content) +
    '" aria-label="' +
    downloadLabel + ' — ' + label +
    '">' +
    icon('download') +
    downloadLabel +
    '</a>' +
    link(pages.practice.targets[i], t('Пример диаграммы', 'Chart example') + icon('right'), 'vz-open') +
    '</div>'
  );
}
function sectionActions(s, i) {
  const file = sectionFile(id, lang, i);
  if (!file) return '';
  const csv = t('Скачать CSV', 'Download CSV');
  const project = t('Проект Vizdata', 'Vizdata project');
  return '<div class="va-practice-files"><a class="vz-open" download="' + file.name +
    '" href="data:text/csv;charset=utf-8,' + encodeURIComponent(file.content) +
    '" aria-label="' + csv + ' — ' + escape(s.title) + '">' + icon('download') + csv + '</a>' +
    (s.sample ? '<button class="vz-open" data-file="json" data-sample="' + s.sample +
      '" aria-label="' + project + ' — ' + escape(s.title) + '">' + icon('download') + project + '</button>' : '') +
    '</div>';
}
function section(s, i) {
  const practice = id === 'practice',
    faq = id === 'faq',
    chart = s.showChart && examples[s.sample][lang],
    label = escape(s.title);
  return (
    '<section id="s' +
    (i + 1) +
    '" data-section="' +
    label +
    '"><h2>' +
    label +
    '</h2>' +
    (s.text || []).map((x) => '<p>' + md(x) + '</p>').join('') +
    (chart
      ? '<figure class="va-demo"><div class="va-charts" role="img" aria-label="' + escape(chart.read) + '">' +
        chartPair(chart, 'section' + i) + '</div></figure>'
      : '') +
    (id === 'download' && i === 0
      ? '<a class="vz-open follow" href="' + topics.distribution + '" download>' +
        icon('download') + t('Скачать vizdata.zip', 'Download vizdata.zip') + '</a>'
      : '') +
    list('ol', s.steps) +
    list('ul', s.bullets) +
    (s.table ? table(s.table) : '') +
    (practice ? practiceActions(i, label) : sectionActions(s, i)) +
    (s.note ? (practice ? answer(s.note) : '<aside class="va-note">' + md(s.note) + '</aside>') : '') +
    (faq
      ? link(pages.faq.targets[i], title(pages.faq.targets[i]) + icon('right'), 'vz-open follow')
      : '') +
    '</section>'
  );
}
function answer(txt) {
  return (
    '<details class="answer"><summary>' +
    t('Показать ответ', 'Show answer') +
    icon('plus') +
    '</summary><p>' +
    md(txt) +
    '</p></details>'
  );
}
function data() {
  return examples[pages[id].example][lang];
}
function chartSVG(svg, prefix = 'g') {
  return svg
    .replaceAll('id="', 'id="' + prefix + '-')
    .replaceAll('url(#', 'url(#' + prefix + '-')
    .replace('<svg ', '<svg aria-hidden="true" ');
}
function chartPair(d, prefix) {
  return chartSVG(d.svg, prefix).replace('<svg ', '<svg class="va-g-wide" ') +
    chartSVG(d.narrow, prefix + '-narrow').replace('<svg ', '<svg class="va-g-narrow" ');
}
function labelGraph() {
  const d = data();
  const alt = escape((d.title || t('Поездки по дням недели', 'Bike rides by weekday')) + '. ' + d.read);
  const facets = Boolean(d.independent);
  if (facets) {
    const change = scale === 'independent';
    q('.va-charts').innerHTML =
      chartSVG(change ? d.independent : d.svg).replace('<svg ', '<svg class="va-g-wide" ') +
      chartSVG(change ? d.mobileIndependent : d.mobileShared, 'mobile').replace(
        '<svg ',
        '<svg class="va-g-narrow" '
      );
    q('.va-demo figcaption').textContent = change
      ? t(
          'У «Кампуса» шкала теперь от 0 до 40. Стало лучше видно, что в пятницу было 30 поездок, в субботу 11, а в воскресенье всего 6.',
          'Campus now uses a 0 to 40 scale. The weekend drop is clearer. There were 30 rides on Friday, 11 on Saturday and only 6 on Sunday.'
        )
      : d.read;
    qa('[data-scale]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scale === scale)));
  } else q('.graph-link').innerHTML = chartPair(d, 'g');
  q('.va-charts').setAttribute(
    'aria-label',
    facets ? q('.va-demo figcaption').textContent : t('Увеличить диаграмму. ', 'Enlarge chart. ') + alt
  );
}
function example() {
  const d = data(),
    facets = Boolean(d.independent);
  const atlas = group('atlas').ids.includes(id);
  const chart = facets
    ? '<div class="va-demo-line"><h3>' +
      t('Поездки по дням недели', 'Bike rides by day') +
      '</h3><div class="va-options"><span>' +
      t('Шкала Y', 'Y scale') +
      '</span><div class="vz-seg"><button data-scale="shared"><span>' +
      t('Общая', 'Shared') +
      '</span></button><button data-scale="independent"><span>' +
      t('Индивидуальная', 'Independent') +
      '</span></button></div></div></div><div class="va-charts" role="img"></div>'
    : '<button class="va-charts graph-link" data-expand aria-label="' +
      t('Увеличить диаграмму', 'Enlarge chart') +
      '"></button>';
  return (
    '<figure class="va-demo ' +
    (facets ? 'facets' : 'single') +
    '">' +
    chart +
    '<figcaption aria-live="polite">' +
    escape(d.read) +
    '</figcaption><div class="va-files"><button data-sheet aria-expanded="' +
    sheet +
    '" aria-controls="va-values">' +
    icon('table') +
    '<span>' +
    t('Таблица', 'Table') +
    ' (' +
    d.rows.length +
    ')</span>' +
    icon('chev') +
    '</button><button data-file="csv">' +
    icon('download') +
    '<span>' +
    t('Скачать CSV', 'Download CSV') +
    '</span></button><button data-file="json">' +
    icon('download') +
    '<span>' +
    t('Проект Vizdata', 'Vizdata project') +
    '</span></button></div><div id="va-values" ' +
    (sheet ? '' : 'hidden') +
    '>' +
    table([d.columns, ...d.rows.map((r) => d.columns.map((c) => r[c]))], 'sample-table') +
    '<div class="va-sheet-end"><span>' +
    t('Вымышленные данные', 'Fictional data') +
    '</span><button class="vz-open" data-fold>' +
    t('Свернуть', 'Collapse') +
    icon('up') +
    '</button></div></div></figure><details class="howto"><summary>' +
    (atlas
      ? t('Настройки примера', 'Example settings')
      : t('Как повторить пример в Vizdata', 'Recreate this example in Vizdata')) +
    icon('plus') +
    '</summary><p>' +
    (atlas ? t(
      'Для работы с CSV откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Подробные шаги приведены ниже. Чтобы открыть готовую диаграмму, скачайте **Проект Vizdata** и выберите **Проект → Загрузить**.',
      'To work from the CSV, open the editor in a new tab and choose **Data journalist**. Follow the steps below. To open the finished chart, download the **Vizdata project** and choose **Project → Load**.'
    ) : t(
      'Все данные вымышлены. Для готового графика скачайте **Проект Vizdata** и откройте его на компьютере через **Проект → Загрузить**. Для самостоятельной работы скачайте CSV и выберите **Данные → Загрузить CSV → Применить**.',
      'All sample data is fictional. Download the **Vizdata project** and open it on a computer with **Project → Load**. To start from scratch, download the CSV and choose **Data → Load CSV → Apply**.'
    ))
      .split('**')
      .map((x, i) => (i % 2 ? '<b>' + x + '</b>' : x))
      .join('') +
    '</p><p>' +
    t('Вид графика', 'Chart type') +
    ' — <b>' +
    title(d.project.state.chartType) +
    '</b></p>' +
    table([[t('Настройка', 'Setting'), t('Выбор', 'Selection')], ...d.fields]) +
    '<p>' +
    t(
      'После загрузки CSV замените старые подписи в разделе «Текст». Для очистки есть кнопка «Сбросить тексты».',
      'After loading the CSV, update old captions in Text. Use Reset text to clear them.'
    ) +
    '</p></details>'
  );
}
const shotPages = {
  interface: [
    'interface',
    'Рабочее окно в роли «Автор». Чтобы увидеть настройки, нажмите на название раздела в редакторе.',
    'The editor in Author mode. Click a section heading in the editor to see its controls.',
  ],
  roles: [
    'roles',
    'Сравнение ролей. В любой момент можно перейти в другую роль.',
    'The role picker. You can switch roles at any time.',
  ],
  select: [
    'select',
    'Первый шаг в окне «Помощь с выбором». Найдите схему, похожую на вашу таблицу.',
    'The first step of the chart guide. Find a diagram that matches your table.',
  ],
  table: [
    'table',
    'Поездки за неделю. Чтобы изменить значение, нажмите на ячейку в редакторе. Для упражнения с командами ниже есть отдельный CSV.',
    'Bike rides in one week. Click a cell in the editor to change it. The team exercise below has its own CSV.',
  ],
  csv: [
    'table',
    'Так выглядит файл после нажатия «Применить» и повторного открытия через «Данные → Таблица».',
    'The imported file after clicking Apply and reopening Data → Table.',
  ],
  export: ['export', 'Раздел «Экспорт» в левой панели.', 'The Export section in the left panel.'],
  size: [
    'size',
    'Здесь задают ширину и высоту документа в пикселях.',
    'Set the document width and height in pixels here.',
  ],
  compare: [
    'mapping',
    'Поля для сравнения посещений за два месяца.',
    'The field mapping for comparing two months of club visits.',
  ],
};
function screenPic() {
  const info = shotPages[id];
  if (!info) return;
  const [key, ru, en] = info,
    name = t(ru, en),
    narrow = ['export', 'mapping', 'size'].includes(key);
  const img = '<img src="' + ('./images/' + lang + '-' + key + '.png') + '" alt="' + escape(name) + '">';
  const block =
    '<figure class="real-screen' +
    (narrow ? ' small-screen' : '') +
    '">' +
    (narrow
      ? img
      : '<button data-photo aria-label="' +
        t('Увеличить снимок', 'Enlarge screenshot') +
        '">' +
        img +
        '</button>') +
    '<figcaption>' +
    escape(name) +
    '</figcaption></figure>';
  if (id === 'compare') q('article #s2').insertAdjacentHTML('beforeend', block);
  else if (id === 'csv') q('article #s1').insertAdjacentHTML('beforeend', block);
  else q('article #s0').insertAdjacentHTML('beforeend', block);
}
function article() {
  const a = pages[id],
    v = a[lang],
    path = coursePath.includes(id) ? coursePath : all,
    idx = path.indexOf(id),
    check = a.example === id && Boolean(data().question);
  const headings = [
    t('Обзор', 'Overview'),
    ...v.sections.map((s) => s.title),
    ...(check ? [t('Проверьте себя', 'Check yourself')] : []),
    t('Смотрите также', 'Related topics'),
  ];
  const anchors = headings.map((label, i) => link(id, escape(label), 'local', 's' + i)).join('');
  const names = t('На этой странице', 'On this page');
  const answerBlock = check
    ? '<section id="s' +
      (v.sections.length + 1) +
      '" data-section=""><h2>' +
      t('Проверьте себя', 'Check yourself') +
      '</h2><p>' +
      md(data().question) +
      '</p>' +
      answer(data().answer) +
      '</section>'
    : '';
  const related =
    '<section id="s' +
    (headings.length - 1) +
    '" data-section=""><h2>' +
    t('Смотрите также', 'Related topics') +
    '</h2><div class="va-related">' +
    a.related.map((k) => link(k, icon(group(k).icon) + '<span>' + escape(title(k)) + '</span>')).join('') +
    '</div></section>';
  const prev = idx ? path[idx - 1] : path === coursePath ? 'learn' : 'home',
    next = path[idx + 1] || 'home';
  return (
    '<div class="va-frame">' +
    crumbs() +
    '<div class="va-layout"><article class="va-article"><section id="s0" data-section=""><h1>' +
    escape(v.title) +
    '</h1><p class="va-lead">' +
    md(v.lead) +
    '</p><details class="va-contents"><summary>' +
    icon('chev') +
    '<span>' +
    names +
    '</span></summary><nav>' +
    anchors +
    '</nav></details>' +
    (a.example ? example() : '') +
    '</section>' +
    v.sections.map(section).join('') +
    answerBlock +
    (coursePath.includes(id) ? courseSource(a.reading) : '') +
    (id === 'review' || id === 'practice' ? courseBanner() : '') +
    related +
    '<div class="va-end">' +
    link(prev, icon('left') + escape(title(prev)), 'vz-open') +
    link(next, escape(title(next)) + icon('right'), 'vz-open') +
    '</div><div class="up">' +
    link(id, t('Наверх', 'Back to top') + icon('up'), 'vz-open', 's0') +
    '</div></article><aside class="va-outline"><h3>' +
    names +
    '</h3><nav>' +
    anchors +
    '</nav></aside></div></div>'
  );
}
function popup(name, html, cls) {
  dialog.className = cls;
  q('#modal-heading').textContent = name;
  q('.vz-modalbody').innerHTML = html;
  dialog.showModal();
  dialog.scrollTop = 0;
}
function showMenu() {
  popup(t('Разделы справки', 'Topics'), '<nav class="vz-directory">' + nav() + '</nav>', 'menu-popup');
  const here = q('dialog .chosen');
  if (here) here.scrollIntoView({ block: 'nearest' });
}
function showSearch() {
  if (!q('#query'))
    popup(
      t('Поиск по справке', 'Search help'),
      searchForm() +
        '<div class="start-search">' +
        topicList(['lesson', 'csv', 'axes', 'facets', 'export', 'faq'], false) +
        '</div>',
      'search-popup'
    );
  q('#query').focus();
}
const norm = (v) =>
  v
    .toLowerCase()
    .replaceAll('ё', 'е')
    .replace(/[^a-zа-я0-9]+/g, ' ')
    .trim();
const index = all.flatMap((k) =>
  ['ru', 'en'].map((l) => ({
    key: k,
    l,
    head: norm(pages[k][l].title),
    desc: norm(pages[k][l].lead),
    topics: pages[k][l].sections.map((s) => ({
      title: norm(s.title),
      body: norm(JSON.stringify(Object.values(s))),
    })),
  }))
);
function search() {
  const input = q('#query'),
    v = norm(input.value),
    box = q('#matches');
  cursor = -1;
  hits = [];
  const terms = v
    .split(' ')
    .filter(
      (x) =>
        !['как', 'в', 'на', 'а', 'у', 'и', 'что', 'для', 'по', 'to', 'the', 'a', 'an', 'how', 'is'].includes(
          x
        )
    )
    .map((x) => (x.length > 5 ? x.slice(0, 5) : x));
  q('[data-clear]').hidden = !input.value;
  q('.vz-find kbd').hidden = !!input.value;
  if (!v) {
    dismiss();
    return;
  }
  if (!terms.length) terms.push(v);
  const results = index
    .map((d) => {
      const score = (s) => terms.reduce((n, w) => n + Number(s.includes(w)), 0);
      const a = score(d.head),
        b = score(d.desc),
        sub = d.topics
          .map((s, i) => ({ i, rate: score(s.title) * 4 + score(s.body) }))
          .sort((x, y) => y.rate - x.rate)[0];
      const rank =
        score([d.head, d.desc, ...d.topics.map((s) => s.body)].join(' ')) === terms.length
          ? a * 20 +
            b * 2 +
            sub.rate +
            Number(lang === d.l) +
            Number(d.head.startsWith(v)) * 30 +
            Number(d.head === v) * 50
          : 0;
      return { key: d.key, rank, section: a === terms.length || !sub.rate ? 0 : sub.i + 1 };
    })
    .filter((r) => r.rank)
    .sort((a, b) => b.rank - a.rank);
  for (const r of results) if (!hits.some((h) => h.key === r.key) && hits.length < 10) hits.push(r);
  box.innerHTML =
    hits
      .map(
        ({ key: k, section }, i) =>
          '<a role="option" aria-selected="false" id="match-' +
          i +
          '" href="#' +
          lang +
          '/' +
          k +
          (section ? '/s' + section : '') +
          '" class="vz-result"><span>' +
          escape(title(k)) +
          '<small>' +
          escape(section ? pages[k][lang].sections[section - 1].title : group(k)[lang]) +
          '</small></span>' +
          icon('right') +
          '</a>'
      )
      .join('') ||
    '<p role="status">' +
      t('Совпадений нет. Попробуйте «поле», «CSV» или «ось».', 'No matches. Try “field”, “CSV” or “axis”.') +
      '</p>';
  box.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  if (q('.start-search')) q('.start-search').hidden = true;
}
function dismiss() {
  if (!q('#matches')) return;
  q('#matches').hidden = true;
  q('#query').setAttribute('aria-expanded', 'false');
  q('#query').removeAttribute('aria-activedescendant');
  if (q('.start-search')) q('.start-search').hidden = false;
  cursor = -1;
}
// Browsers ignore download on file:// links to another file. Load only the
// requested local copy. HTTP(S) uses the regular PDF link without scripting.
if (location.protocol === 'file:') {
  const pdf = q('#downloadPdf');
  pdf.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (pdf.hasAttribute('aria-busy')) return;
    const source = pdf.href;
    const script = document.createElement('script');
    pdf.setAttribute('aria-busy', 'true');
    function finish() {
      pdf.removeAttribute('aria-busy');
      script.remove();
    }
    script.src = source.replace(/\.pdf$/, '.js');
    script.onerror = () => {
      finish();
      location.assign(source);
    };
    script.onload = () => {
      try {
        const bytes = Uint8Array.from(atob(script.pdfData), (char) => char.charCodeAt(0));
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        const a = document.createElement('a');
        a.download = source.split('/').pop();
        a.href = url;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      } finally {
        finish();
      }
    };
    document.head.append(script);
  });
}

function download(format, key = pages[id].example) {
  const sample = examples[key][lang];
  const csv = format === 'csv',
    hasScales = Boolean(sample.independent),
    value = csv
      ? helpCsv(key, lang)
      : JSON.stringify(sample.project, (k, v) => (k === 'yScale' && hasScales ? scale : v), 2);
  const url = URL.createObjectURL(
      new Blob([value], { type: csv ? 'text/csv;charset=utf-8' : 'application/json' })
    ),
    a = document.createElement('a');
  a.href = url;
  a.download = lang + '-' + key + (hasScales && !csv ? '-' + scale : '') + '.' + format;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
function updateSheet(show) {
  sheet = show;
  q('#va-values').hidden = !show;
  q('[data-sheet]').setAttribute('aria-expanded', String(show));
}
function track() {
  if (!pages[id] || id === 'quiz') return;
  const native = getComputedStyle(side).display !== 'none',
    top = native ? main.getBoundingClientRect().top : 0;
  const parts = qa('article section'),
    tail = location.hash.split('/')[2],
    end = native
      ? main.scrollTop + main.clientHeight >= main.scrollHeight - 3
      : scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const selected = parts.filter((s) => s.getBoundingClientRect().top <= top + 74).at(-1) || parts[0],
    last = parts.find((s) => s.id === tail);
  const next =
    end && selected !== parts[0]
      ? last && last.getBoundingClientRect().top >= top - 2
        ? last
        : parts.at(-1)
      : selected;
  if (next && next.id !== active) {
    active = next.id;
    for (const a of qa('.local'))
      if (a.hash.endsWith('/' + active)) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
  }
}
function goTo(anchor) {
  if (q('.va-contents')) q('.va-contents').open = false;
  if (/^s\d+$/.test(anchor) && anchor !== 's0' && q('#' + anchor))
    q('#' + anchor).scrollIntoView({ block: 'start' });
  else {
    main.scrollTop = 0;
    window.scrollTo(0, 0);
  }
  track();
}
function startLanguage() {
  try {
    return localStorage.getItem('myc.lang') === 'en' ? 'en' : 'ru';
  } catch {
    return 'ru';
  }
}
function render() {
  const [locale, raw, anchor] = location.hash.split('/');
  const l = locale === '#en' ? 'en' : locale === '#ru' ? 'ru' : startLanguage(),
    k = all.includes(raw) || groups.some((g) => g.id === raw) || raw === 'all' ? raw : 'home';
  if (dialog.open) dialog.close();
  clearDialog();
  if (id === k && lang === l && main.children.length) {
    goTo(anchor);
    return;
  }
  const changed = id !== k,
    prevSide = side.scrollTop;
  lang = l;
  id = k;
  active = '';
  if (changed) {
    sheet = false;
    scale = 'shared';
    QuizApp.reset();
  }
  chrome();
  root.classList.toggle('reading', id !== 'home');
  q('.vz-side nav').innerHTML = nav();
  q('.vz-side nav').setAttribute('aria-label', t('Рубрикатор', 'Topics'));
  if (id === 'quiz') {
    main.innerHTML = '<div class="va-frame quiz-frame">' + crumbs() + '<div class="vq"></div></div>';
    QuizApp.mount(q('.vq'), lang);
  } else main.innerHTML = id === 'home' ? home() : pages[id] ? article() : category();
  if (pages[id]?.example) labelGraph();
  screenPic();
  const current = q('.vz-side .chosen');
  side.scrollTop = changed ? 0 : prevSide;
  if (current) {
    current.setAttribute('aria-current', 'page');
    const r = current.getBoundingClientRect(),
      a = side.getBoundingClientRect();
    if (r.bottom > a.bottom - 24 || r.top < a.top + 10) side.scrollTop += r.top - a.top - a.height * 0.43;
  }
  goTo(anchor);
  document.fonts.ready.then(() => goTo(anchor));
}
function clearDialog() {
  if (!dialog.open) q('.vz-modalbody').replaceChildren();
}
dialog.addEventListener('close', clearDialog);
root.addEventListener('click', (e) => {
  const a = e.target.closest('a'),
    b = e.target.closest('button');
  if (a && a.hash && a.getAttribute('href').startsWith('#') && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    if (dialog.open) dialog.close();
    if (location.hash === a.hash) {
      e.preventDefault();
      goTo(a.hash.split('/')[2]);
    }
    dismiss();
    return;
  }
  if (!e.target.closest('.vz-find')) dismiss();
  if (e.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
      dialog.close();
  }
  if (!b) return;
  const d = b.dataset;
  if (d.lang && d.lang !== lang)
    location.hash = d.lang + '/' + id + (active && active !== 's0' ? '/' + active : '');
  else if ('menu' in d) showMenu();
  else if ('search' in d) showSearch();
  else if ('close' in d) dialog.close();
  else if ('clear' in d) {
    q('#query').value = '';
    search();
    q('#query').focus();
  } else if (d.tree) {
    const box = b.nextElementSibling;
    box.hidden = !box.hidden;
    b.setAttribute('aria-expanded', String(!box.hidden));
  } else if ('sheet' in d) updateSheet(!sheet);
  else if ('fold' in d) {
    updateSheet(false);
    q('[data-sheet]').scrollIntoView({ block: 'center' });
    q('[data-sheet]').focus({ preventScroll: true });
  } else if (d.file) download(d.file, d.sample);
  else if (d.scale) {
    scale = d.scale;
    labelGraph();
    if (q('.va-charts').getBoundingClientRect().bottom > innerHeight)
      q('.va-demo-line').scrollIntoView({ block: 'start' });
  } else if ('expand' in d)
    popup(data().title, chartSVG(data().svg, 'big') + '<p>' + escape(data().read) + '</p>', 'zoom-popup');
  else if ('photo' in d) popup(title(id), b.innerHTML, 'zoom-popup shot-popup');
});
root.addEventListener('input', (e) => {
  if (e.target.id === 'query') search();
});
root.addEventListener('focusin', (e) => {
  if (e.target.id === 'query' && e.target.value) search();
});
root.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!q('#matches')?.hidden) qa('.vz-result')[Math.max(0, cursor)]?.click();
});
document.addEventListener('keydown', (e) => {
  if (
    e.key === '/' &&
    !dialog.open &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !e.target.closest('input,textarea')
  ) {
    e.preventDefault();
    showSearch();
    return;
  }
  if (e.target.id !== 'query') return;
  if (e.key === 'Escape') {
    e.preventDefault();
    if (dialog.open) dialog.close();
    else {
      dismiss();
      e.target.blur();
    }
  }
  if (['ArrowDown', 'ArrowUp'].includes(e.key) && hits.length && !q('#matches').hidden) {
    e.preventDefault();
    cursor =
      cursor < 0
        ? e.key === 'ArrowDown'
          ? 0
          : hits.length - 1
        : (cursor + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length;
    qa('.vz-result').forEach((a, i) => a.setAttribute('aria-selected', String(i === cursor)));
    e.target.setAttribute('aria-activedescendant', 'match-' + cursor);
    q('#match-' + cursor).scrollIntoView({ block: 'nearest' });
  }
});
window.addEventListener('hashchange', render);
window.addEventListener('scroll', track, { passive: true });
main.addEventListener('scroll', track, { passive: true });
window.addEventListener('resize', track);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
render();
