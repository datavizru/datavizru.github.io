  const APP_VERSION = "0.1.9";
  const APP_GITHUB_URL = "https://github.com/datavizru/datavizru.github.io";
  const APP_ISSUES_URL = APP_GITHUB_URL + "/issues";
  i18nSetLang(i18nStoredLang() || I18N_DEFAULT_LANG);
  function appSiteMetaLine(){
    const gh = `<a href="${APP_GITHUB_URL}" target="_blank" rel="noopener noreferrer">GitHub</a>`;
    const bug = `<a href="${APP_ISSUES_URL}" target="_blank" rel="noopener noreferrer">${L("Сообщить о баге")}</a>`;
    return L("© 2026 · Алексей Новичков · v{v} (beta) · MIT · {github} · {bugReport} · Счастье для всех, даром, и пусть никто не уйдет обиженный!",
      { v: APP_VERSION, github: gh, bugReport: bug });
  }
  function appFooterCopyrightLine(){
    return L("© Визуализируй свои данные. 2026");
  }
  function renderAppMetaFooter(){
    const el = document.getElementById("appMeta");
    if (el) el.innerHTML = appSiteMetaLine();
  }
  renderAppMetaFooter();

  /* ════════════════════════ ДАННЫЕ ════════════════════════ */
  function buildTimeseries10x200(){
    const series = Array.from({ length: 10 }, (_, i) => `Ряд ${i + 1}`);
    const values = [];
    const start = new Date(2024, 0, 1);
    for (let d = 0; d < 200; d++) {
      const dt = new Date(start);
      dt.setDate(start.getDate() + d);
      const day = dt.toISOString().slice(0, 10);
      for (let s = 0; s < 10; s++) {
        const v = 100 + s * 8 + d * 0.4
          + Math.sin((d + s * 7) / 12) * 20
          + ((d * 13 + s * 7) % 17) - 8;
        values.push({ День: day, Серия: series[s], Значение: Math.round(v) });
      }
    }
    return values;
  }

  const BILLIONAIRE_DATASET = "billionaires";
  const BILLIONAIRE_CSV_FILE = "billionaire-income-demo.csv";
  const BILLIONAIRE_NAME = "Топ-10 миллиардеров журнала «Фантик»";
  const BILLIONAIRE_SERIES = "Миллиардер";
  const BILLIONAIRE_VALUE = "Доход, млн фантиков";
  const BILLIONAIRE_SUBTITLE = "Вымышленные доходы, млн фантиков";
  // Встроенная копия Examples/billionaire-income-demo.csv для открытия через file://.
  const BILLIONAIRE_CSV = [
    "Дата;Вера Прокрастинова;Семён Очередин;Нина Шуршалкина;Лев Облачников;Ада Скобочкина;Фёдор Носочкин;Алиса Крошкина;Борис Тишин;Рита Копипастова;Григорий Согласов",
    "2026-01-01;91;111;12.5;4;42;18;3.1;7;22;99",
    "2026-02-01;96;112;25;5;42;20;3.12;0;22;98",
    "2026-03-01;111;117;37.5;7;42;28;3.14;9;44;100",
    "2026-04-01;0;132;50;14;42;32;3.16;10;44;101",
    "2026-05-01;132;144;62.5;29;42;36;3.18;12;66;103",
    "2026-06-01;138;157;75;47;42;42;3.2;12;66;106",
    "2026-07-01;144;171;87.5;72;42;48;3.22;8;88;109",
    "2026-08-01;155;188;100;81;42;52;3.24;9;88;110",
    "2026-09-01;162;204;112.5;35;42;58;3.26;11;110;115",
    "2026-10-01;177;222;125;16;42;66;3.28;13;110;120"
  ].join("\n");
  function billionaireExampleCsv(lang){
    if (lang === "ru") return BILLIONAIRE_CSV;
    const [header, ...records] = BILLIONAIRE_CSV.split("\n");
    const names = header.split(";").map(name => i18nDataTerm(name, lang));
    return [names.join(";"), ...records].join("\n");
  }
  function billionaireExampleRows(){
    const [header, ...records] = CsvParser.create().readMatrix(BILLIONAIRE_CSV, ";").records;
    const [dateField, ...names] = header;
    return records.map(([date, ...values]) => Object.fromEntries([
      [dateField, date], ...names.map((name, i) => [name, Number(values[i])])
    ]));
  }

  const SAMPLES_RU = {
    monthly: {
      name: "Продажи по месяцам",
      values: [
        {Месяц:"Янв",Продажи:120},{Месяц:"Фев",Продажи:148},{Месяц:"Мар",Продажи:96},
        {Месяц:"Апр",Продажи:172},{Месяц:"Май",Продажи:210},{Месяц:"Июн",Продажи:188},
        {Месяц:"Июл",Продажи:230},{Месяц:"Авг",Продажи:201},{Месяц:"Сен",Продажи:165},
        {Месяц:"Окт",Продажи:198},{Месяц:"Ноя",Продажи:243},{Месяц:"Дек",Продажи:289}
      ]
    },
    categories: {
      name: "Категории",
      values: [
        {Категория:"Дизайн",Значение:42},{Категория:"Разработка",Значение:73},
        {Категория:"Маркетинг",Значение:31},{Категория:"Поддержка",Значение:54},
        {Категория:"Продажи",Значение:66}
      ]
    },
    browsers: {
      name: "Доли браузеров",
      values: [
        {Браузер:"Chrome",Доля:64},{Браузер:"Safari",Доля:19},
        {Браузер:"Edge",Доля:5},{Браузер:"Firefox",Доля:3},{Браузер:"Прочие",Доля:9}
      ]
    },
    scatter: {
      name: "Точки (x, y)",
      values: Array.from({length:40}, (_,i)=>{
        const x = +(Math.random()*100).toFixed(1);
        return {x, y:+(x*0.6 + (Math.random()*40-20)).toFixed(1)};
      })
    },
    pointsNamed: {
      name: "Точки (имя, x, y)",
      values: [
        {Имя:"Россия", X:42, Y:58},{Имя:"Германия", X:78, Y:52},{Имя:"Франция", X:65, Y:48},
        {Имя:"Италия", X:55, Y:44},{Имя:"Испания", X:48, Y:40},{Имя:"Польша", X:52, Y:36},
        {Имя:"Турция", X:38, Y:32},{Имя:"Китай", X:88, Y:72},{Имя:"Индия", X:72, Y:28},
        {Имя:"Бразилия", X:35, Y:22}
      ]
    },
    decimals10k: {
      name: "10 значений (десятки тысяч)",
      values: [
        {Категория:"Янв", Значение:12456.78},{Категория:"Фев", Значение:23891.5},
        {Категория:"Мар", Значение:18765.25},{Категория:"Апр", Значение:45230.9},
        {Категория:"Май", Значение:31678.4},{Категория:"Июн", Значение:58912.15},
        {Категория:"Июл", Значение:27456},{Категория:"Авг", Значение:39845.6},
        {Категория:"Сен", Значение:67321.08},{Категория:"Окт", Значение:51234.99}
      ]
    },
    multi: {
      name: "Несколько рядов",
      values: [
        {Месяц:"Янв",Серия:"Север",Продажи:120},{Месяц:"Янв",Серия:"Юг",Продажи:88},{Месяц:"Янв",Серия:"Запад",Продажи:64},
        {Месяц:"Фев",Серия:"Север",Продажи:148},{Месяц:"Фев",Серия:"Юг",Продажи:102},{Месяц:"Фев",Серия:"Запад",Продажи:80},
        {Месяц:"Мар",Серия:"Север",Продажи:96},{Месяц:"Мар",Серия:"Юг",Продажи:130},{Месяц:"Мар",Серия:"Запад",Продажи:74},
        {Месяц:"Апр",Серия:"Север",Продажи:172},{Месяц:"Апр",Серия:"Юг",Продажи:120},{Месяц:"Апр",Серия:"Запад",Продажи:110},
        {Месяц:"Май",Серия:"Север",Продажи:210},{Месяц:"Май",Серия:"Юг",Продажи:160},{Месяц:"Май",Серия:"Запад",Продажи:128},
        {Месяц:"Июн",Серия:"Север",Продажи:188},{Месяц:"Июн",Серия:"Юг",Продажи:175},{Месяц:"Июн",Серия:"Запад",Продажи:140}
      ]
    },
    heatmap: {
      name: "Тепловая карта: регионы × месяцы",
      values: [
        {Месяц:"Янв",Регион:"Север",Продажи:142},{Месяц:"Янв",Регион:"Юг",Продажи:98},{Месяц:"Янв",Регион:"Запад",Продажи:76},{Месяц:"Янв",Регион:"Восток",Продажи:112},
        {Месяц:"Фев",Регион:"Север",Продажи:158},{Месяц:"Фев",Регион:"Юг",Продажи:105},{Месяц:"Фев",Регион:"Запад",Продажи:82},{Месяц:"Фев",Регион:"Восток",Продажи:124},
        {Месяц:"Мар",Регион:"Север",Продажи:128},{Месяц:"Мар",Регион:"Юг",Продажи:134},{Месяц:"Мар",Регион:"Запад",Продажи:71},{Месяц:"Мар",Регион:"Восток",Продажи:118},
        {Месяц:"Апр",Регион:"Север",Продажи:176},{Месяц:"Апр",Регион:"Юг",Продажи:122},{Месяц:"Апр",Регион:"Запад",Продажи:108},{Месяц:"Апр",Регион:"Восток",Продажи:141},
        {Месяц:"Май",Регион:"Север",Продажи:204},{Месяц:"Май",Регион:"Юг",Продажи:168},{Месяц:"Май",Регион:"Запад",Продажи:125},{Месяц:"Май",Регион:"Восток",Продажи:159},
        {Месяц:"Июн",Регион:"Север",Продажи:192},{Месяц:"Июн",Регион:"Юг",Продажи:181},{Месяц:"Июн",Регион:"Запад",Продажи:138},{Месяц:"Июн",Регион:"Восток",Продажи:172},
        {Месяц:"Июл",Регион:"Север",Продажи:218},{Месяц:"Июл",Регион:"Юг",Продажи:195},{Месяц:"Июл",Регион:"Запад",Продажи:149},{Месяц:"Июл",Регион:"Восток",Продажи:188},
        {Месяц:"Авг",Регион:"Север",Продажи:201},{Месяц:"Авг",Регион:"Юг",Продажи:187},{Месяц:"Авг",Регион:"Запад",Продажи:156},{Месяц:"Авг",Регион:"Восток",Продажи:165},
        {Месяц:"Сен",Регион:"Север",Продажи:165},{Месяц:"Сен",Регион:"Юг",Продажи:152},{Месяц:"Сен",Регион:"Запад",Продажи:132},{Месяц:"Сен",Регион:"Восток",Продажи:148},
        {Месяц:"Окт",Регион:"Север",Продажи:189},{Месяц:"Окт",Регион:"Юг",Продажи:171},{Месяц:"Окт",Регион:"Запад",Продажи:144},{Месяц:"Окт",Регион:"Восток",Продажи:176},
        {Месяц:"Ноя",Регион:"Север",Продажи:228},{Месяц:"Ноя",Регион:"Юг",Продажи:203},{Месяц:"Ноя",Регион:"Запад",Продажи:161},{Месяц:"Ноя",Регион:"Восток",Продажи:194},
        {Месяц:"Дек",Регион:"Север",Продажи:246},{Месяц:"Дек",Регион:"Юг",Продажи:221},{Месяц:"Дек",Регион:"Запад",Продажи:178},{Месяц:"Дек",Регион:"Восток",Продажи:212}
      ]
    },
    [BILLIONAIRE_DATASET]: {
      name: BILLIONAIRE_NAME,
      values: billionaireExampleRows()
    },
    timeseries10: {
      name: "10 рядов × 200 дней",
      values: buildTimeseries10x200()
    }
  };

  // Английские наборы = русские с переведёнными именами полей и категорий.
  function translateSampleRows(rows){
    return rows.map(row => {
      const out = {};
      for (const key in row) {
        const v = row[key];
        out[i18nDataTerm(key, "en")] = typeof v === "string" ? i18nDataTerm(v, "en") : v;
      }
      return out;
    });
  }
  function buildEnSamples(ruSamples){
    const out = {};
    for (const key in ruSamples) {
      out[key] = { name: tEn(ruSamples[key].name), values: translateSampleRows(ruSamples[key].values) };
    }
    return out;
  }
  const SAMPLES_BY_LANG = { ru: SAMPLES_RU, en: buildEnSamples(SAMPLES_RU) };
  const STARTER_DATASET = "starWars";
  const STARTER_PROJECT = globalThis.VizdataStarWarsProject;
  const STARTER_TEXTS_RU = {
    title: "Рейтинги фильмов «Звёздных войн»",
    subtitle: "Средние оценки пользователей IMDb для эпизодов I–IX",
    comment: "Фильмы выходили в другом порядке.",
    footerSources: "Источник: IMDb",
    axisTitleX: "Номер эпизода",
    axisTitleY: "Рейтинг IMDb"
  };
  const EXAMPLE_PROJECTS = {
    ...(STARTER_PROJECT ? {
      [STARTER_DATASET]: {
        ru: { name: "Звёздные войны 1", state: { ...STARTER_PROJECT.state, texts: starterProjectTexts("ru"), dataLocale: "ru-RU" } },
        en: { name: "Star Wars 1", state: { ...STARTER_PROJECT.state, dataLocale: "en-US" } }
      }
    } : {}),
    ...(globalThis.VizdataExampleProjects ?? {})
  };
  for (const [id, example] of Object.entries(EXAMPLE_PROJECTS)) {
    for (const lang of ["ru", "en"]) {
      const { name, state: project } = example[lang];
      SAMPLES_BY_LANG[lang][id] = { name, values: project.csvValues };
    }
  }
  let SAMPLES = SAMPLES_BY_LANG[i18nLang()];
  // Поля предустановленного набора для языка (для defaultState и переключения языка).
  function sampleFieldName(ru){ return i18nDataTerm(ru, i18nLang()); }

  /* ════════════════════════ СОСТОЯНИЕ ════════════════════════ */
  const TEMPLATE_DEFAULT_SIZE = { width: 640, height: 640 };
  const DEFAULT_GRID_CELL_SIZE = 10;
  const CHROME_SUBTITLE_SIZE = 18;
  const LEGEND_LABEL_SIZE = 15;
  const DEFAULT_COLOR_SCHEME = "observable10";
  const DATA_LOCALES = { en: "en-US", ru: "ru-RU" };
  const numberDisplayDefault = () => ({ preset: "auto", custom: "", prefix: "", suffix: "" });
  const defaultState = () => ({
    chartType: "bar",
    dataset: "monthly",
    csvValues: null,
    csvRawText: null,
    csvFileName: "",
    dataLocale: DATA_LOCALES[i18nLang()],
    lineMissingValues: "gap",
    facets: facetDefaults(),
    csv: { delimiter: ",", decimal: "" },
    fields: { x: sampleFieldName("Месяц"), y: sampleFieldName("Продажи"), series:"", pointLabel:"", pointSwapAxes: false },
    texts: {
      title: L("Визуализируй свои данные"),
      subtitle: L("Подзаголовок диаграммы"),
      legendTitle: "",
      comment: "",
      footerCopyright: appFooterCopyrightLine(),
      footerSources: L("Источник: тестовые данные")
    },
    size: { ...TEMPLATE_DEFAULT_SIZE },
    // Сетка рабочей области (не входит в экспорт диаграммы).
    workspaceBg: { color: "#e8e8e6", opacity: 1 },
    docGrid: { show: false, color: "#c8c8c3", opacity: 0.45, cellSize: DEFAULT_GRID_CELL_SIZE },
    style: {
      facets: facetStyleDefaults(),
      axisNumberFormat: { decimal: ",", separator: "auto" },
      markColor: "#ef4e23", backgroundColor: "#ffffff", scheme: DEFAULT_COLOR_SCHEME,
      markStroke: { show: false, width: 1, color: "#000000" },
      strokeWidth: 2, pointDiameter: 10, lollipopStemWidth: 2, lollipopHeadDiameter: 10,
      areaOpacity: 0.45, innerRadius: 0,
      showLegend: true, showPoints: false,
      legend: { markerShape: "circle", markerFontSize: LEGEND_LABEL_SIZE },
      // Оформление каждой надписи: шрифт, размер, цвет, жирность, наклон.
      text: {
        title:      textDefault({ size: 30, weight: 700, bold: true, lineHeight: { unit: "percent", value: 100 } }),
        subtitle:   textDefault({ size: CHROME_SUBTITLE_SIZE, lineHeight: { unit: "px", value: 20 } }),
        facetTitle: textDefault({ size: 16, weight: 700, bold: true }),
        axisTitleX: textDefault({ size: 15 }),
        axisTitleY: textDefault({ size: 15 }),
        axisLabelX: textDefault({ size: 12 }),
        axisLabelY: textDefault({ size: 12 }),
        referenceLabelX: textDefault({ size: 12 }),
        referenceLabelY: textDefault({ size: 12 }),
        legendTitle: textDefault({ size: 12 }),
        legendLabel: textDefault({ size: LEGEND_LABEL_SIZE }),
        comment:    textDefault({ size: 15, italic: true }),
        footer:     textDefault({ size: 15, lineHeight: { unit: "px", value: 20 } }),
        valueLabel: textDefault({ size: 15 }),
        pointLabelName:   textDefault({ size: 15, weight: 700, bold: true }),
        pointLabelSeries: textDefault({ size: 15 }),
        pointLabelX:      textDefault({ size: 15 }),
        pointLabelY:      textDefault({ size: 15 }),
        endName:    textDefault({ size: 15, weight: 700, bold: true }),
        endValue:   textDefault({ size: 15 })
      },
      markOpacity: 1, bgOpacity: 1, legendMarkerSize: 11,
      // Зазор между столбиками/линейками: в процентах от шага или в пикселях.
      barGap: { mode: "gap", unit: "percent", value: 60, fixedWidth: 24 },
      // Раскраска рядов: схема или свои цвета по каждому ряду.
      colorMode: "scheme", seriesColors: {}, seriesOpacity: {},
      heatmap: {
        colorMode: "scheme",
        scheme: "viridis",
        legendGradientLength: 200,
        legendTitleShow: true,
        stops: [
          { value: 0, color: "#440154" },
          { value: 50, color: "#21908c" },
          { value: 100, color: "#fde725" }
        ]
      },
      // Подписи значений (над столбиками / у линий и т.д.).
      valueLabels: {
        show: false, position: "top_out", offsetX: 0, offsetY: 0,
        marker: false, markerSize: 6,
        markerStroke: false, markerStrokeColor: "#ffffff", markerStrokeWidth: 1, markerStrokeOpacity: 1,
        point: { showName: true, showSeries: true, showX: true, showY: true, valuesOnly: false },
        numberFormat: { decimal: ",", separator: "auto", grouping: true, ...numberDisplayDefault() }
      },
      pointProjections: {
        x: pointProjectionDefault("#ef4e23"),
        y: pointProjectionDefault("#ef4e23")
      },
      // Независимые концевые маркеры и подписи линий/областей.
      // Подпись = имя ряда (сверху) + значение (снизу); каждая часть со своим
      // стилем и смещением относительно маркера (по X и по Y).
      endMarkers: {
        showName: true, showValue: true,
        name:  { dx: 6, dy: -7 },
        value: { dx: 6, dy: 7, numberFormat: numberDisplayDefault() },
        left:  endSideDefault(),
        right: endSideDefault()
      },
      // Настройки каждой оси по отдельности.
      axes: { x: axisDefault("x"), y: axisDefault("y") },
      // Заливка и рамка области построения (внутри осей).
      plotArea: plotAreaDefault(),
      padding: {
        chart: { top: 24, right: 30, bottom: 19, left: 30 },
        plot: { top: 0, right: 0, bottom: 0, left: 0 },
        title: { top: 0, between: 10, bottom: 27 },
        legend: { top: 5, titleGap: 10, bottom: 15 },
        comment: { top: 15, bottom: 0 },
        footer: { top: 11, bottom: 7 }
      }
    }
  });

  const SYSTEM_FONT = "system-ui, sans-serif";
  const DEFAULT_CHART_FONT = "'PT Sans', sans-serif";

  // Список всех настраиваемых надписей (для генерации правой панели).
  const CHROME_ALIGN_TEXT_KEYS = new Set(["facetTitle","title","subtitle","legendTitle","legendLabel","comment","footer"]);
  const TEXTS = [
    { key: "title",      label: "Заголовок" },
    { key: "subtitle",   label: "Подзаголовок" },
    { key: "facetTitle", label: "Заголовок фасета" },
    { key: "axisTitleX", label: "Заголовок оси X" },
    { key: "axisTitleY", label: "Заголовок оси Y" },
    { key: "axisLabelX", label: "Подписи засечек оси X" },
    { key: "axisLabelY", label: "Подписи засечек оси Y" },
    { key: "referenceLabelX", label: "Подписи опорных линий оси X" },
    { key: "referenceLabelY", label: "Подписи опорных линий оси Y" },
    { key: "legendTitle", label: "Заголовок легенды" },
    { key: "legendLabel", label: "Текст легенды" },
    { key: "comment",    label: "Комментарий" },
    { key: "footer",     label: "Футер" },
    { key: "valueLabel", label: "Подписи значений" },
    { key: "pointLabelName",   label: "Точечная — имя точки", pointOnly: true },
    { key: "pointLabelSeries", label: "Точечная — ряд", pointOnly: true },
    { key: "pointLabelX",      label: "Точечная — значение X", pointOnly: true },
    { key: "pointLabelY",      label: "Точечная — значение Y", pointOnly: true },
    { key: "endName",  label: "Концевая подпись — ряд" },
    { key: "endValue", label: "Концевая подпись — значение" }
  ];

  function textDefault(over){
    return { font: DEFAULT_CHART_FONT, size: 12, color: "#000000", opacity: 1, weight: 400, bold: false, italic: false, align: "left",
             lineHeight: { unit: "percent", value: 120 }, ...over };
  }
  function endSideDefault(){
    return { label: false, marker: false, markerSize: 10,
             markerStroke: false, markerStrokeColor: "#ffffff", markerStrokeWidth: 1, markerStrokeOpacity: 1,
             labelOverrides: [] };
  }
  function mergeEndSide(base, loaded = {}){
    loaded = loaded || {};
    const { show, ...settings } = loaded;
    return {
      ...base, ...settings,
      label: loaded.label ?? show ?? base.label,
      labelOverrides: Array.isArray(loaded.labelOverrides) ? loaded.labelOverrides.filter(entry =>
        entry && (entry.series === null || typeof entry.series === "string" || Number.isFinite(entry.series)
          || typeof entry.series === "boolean")
      ).map(({ series, name, value }) => ({
        series, name: typeof name === "string" ? name : "", value: typeof value === "string" ? value : ""
      })) : [],
      // В старых файлах show выключал и подпись, и маркер.
      marker: loaded.label == null && show === false ? false : (loaded.marker ?? base.marker)
    };
  }
  function plotAreaDefault(){
    return {
      fillEnabled: false, fillColor: "#f6f6f5", fillOpacity: 1,
      borderEnabled: true, borderColor: "#000000", borderOpacity: 0.1, borderWidth: 1
    };
  }
  const REFERENCE_LINE_OPACITY = 0.55;
  const REFERENCE_LABEL_POSITIONS = [
    ["rightTop", "Вверху справа от линии", "Над правым концом"],
    ["rightSide", "Посередине справа от линии", "За правым концом"],
    ["rightBottom", "Внизу справа от линии", "Под правым концом"],
    ["leftTop", "Вверху слева от линии", "Над левым концом"],
    ["leftSide", "Посередине слева от линии", "За левым концом"],
    ["leftBottom", "Внизу слева от линии", "Под левым концом"]
  ];
  const REFERENCE_LABEL_TEXT_FALLBACK = { referenceLabelX: "axisLabelX", referenceLabelY: "axisLabelY" };
  function axisDefault(which){
    return {
      position: which === "y" ? "left" : "bottom",
      title:  { show: true, gap: 9, align: "center" },
      line:   { show: true,  color: "#000000", width: 1, opacity: 1 },
      ticks:  { show: true,  width: 1, length: 5, step: null },
      labels: { show: true, align: "auto", padding: 5, skip: 0, divisions: 5, anchor: "last", numericStep: null, numericTicks: "", timeTicks: "", angle: 0, timeFormat: "auto", customTimeFormat: "", numberFormat: numberDisplayDefault() },
      referenceLines: { min: false, max: false, mean: false, median: false, zero: false, opacity: REFERENCE_LINE_OPACITY, showLabels: true, labelPosition: "rightTop", custom: [] },
      grid:   { show: true,  color: "#000000", width: 1, opacity: 0.1 },
      range:  { min: null, max: null, start: "", end: "" }
    };
  }
  function pointProjectionDefault(color){
    return { show: false, color: color || "#4c6ef5", width: 1, opacity: 0.85 };
  }

  // hex → rgba с учётом прозрачности (Vega принимает CSS-цвета).
  function hexToRgb(h){
    h = String(h || "").trim().replace("#", "");
    if (h.length === 3) h = h.split("").map(c => c + c).join("");
    const n = parseInt(h || "000000", 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  // <input type="color"> принимает только #rrggbb (всплывающий выбор — в hex).
  function colorInputHex(color){
    const c = String(color || "").trim();
    if (!c) return "#2b2b29";
    if (c.startsWith("#")) {
      let h = c.replace("#", "");
      if (h.length === 3) h = h.split("").map(ch => ch + ch).join("");
      if (h.length >= 6) return "#" + h.slice(0, 6);
    }
    const m = c.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (m) {
      const hex = [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, "0")).join("");
      return "#" + hex;
    }
    return "#2b2b29";
  }
  function parseHexInput(raw){
    let v = String(raw || "").trim().toUpperCase();
    if (!v) return null;
    if (!v.startsWith("#")) v = "#" + v;
    if (!/^#[0-9A-F]{3}$/.test(v) && !/^#[0-9A-F]{6}$/.test(v)) return null;
    return colorInputHex(v);
  }
  function syncColorHexField(inp, colorOverride){
    const path = inp.dataset.path;
    const raw = colorOverride != null ? colorOverride : (path ? getPath(state, path) : inp.value);
    const h = colorInputHex(raw);
    inp.value = h;
    const hex = inp.closest(".color-field")?.querySelector(".color-hex");
    if (hex) hex.value = h.toUpperCase();
  }
  function bindColorHexInput(inp, hex, onCommit){
    if (!hex) return;
    if (inp._colorHexBound) return;
    inp._colorHexBound = true;
    const commit = h => {
      const norm = colorInputHex(h);
      inp.value = norm;
      hex.value = norm.toUpperCase();
      onCommit(norm);
    };
    syncColorHexField(inp);
    hex.addEventListener("focus", () => hex.select());
    hex.addEventListener("input", () => {
      const h = parseHexInput(hex.value);
      if (h) commit(h);
    });
    hex.addEventListener("change", () => {
      const h = parseHexInput(hex.value);
      if (h) commit(h);
      else syncColorHexField(inp);
    });
    inp.addEventListener("input", () => {
      hex.value = colorInputHex(inp.value).toUpperCase();
    });
  }
  function wrapColorInputWithHex(inp, onCommit){
    if (inp.dataset.colorCtrl) {
      const existing = inp.closest(".color-field")?.querySelector(".color-hex");
      bindColorHexInput(inp, existing, onCommit);
      return;
    }
    inp.dataset.colorCtrl = "1";
    const swatch = document.createElement("span");
    swatch.className = "color-ctrl-swatch";
    const hex = document.createElement("input");
    hex.type = "text";
    hex.className = "color-hex";
    hex.autocomplete = "off";
    hex.spellcheck = false;
    hex.placeholder = "#RRGGBB";
    hex.title = L("HEX — вставьте цвет из Figma");

    const row = inp.closest(".row");
    const existingField = inp.closest(".color-field");

    if (existingField) {
      if (!existingField.querySelector(".color-hex")) existingField.appendChild(hex);
      bindColorHexInput(inp, existingField.querySelector(".color-hex"), onCommit);
      return;
    }

    if (row) {
      const field = document.createElement("div");
      field.className = "color-field";
      const head = document.createElement("div");
      head.className = "row color-field-head";
      const label = row.querySelector(":scope > label");
      const rest = [...row.children].filter(c => c !== inp && c !== label);
      if (label) head.appendChild(label);
      swatch.appendChild(inp);
      head.appendChild(swatch);
      rest.forEach(c => head.appendChild(c));
      row.replaceWith(field);
      field.appendChild(head);
      field.appendChild(hex);
    } else {
      const parent = inp.parentNode;
      const ref = inp.nextSibling;
      const field = document.createElement("div");
      field.className = "color-field";
      const head = document.createElement("div");
      head.className = "color-field-head";
      swatch.appendChild(inp);
      head.appendChild(swatch);
      field.appendChild(head);
      field.appendChild(hex);
      parent.insertBefore(field, ref);
    }
    bindColorHexInput(inp, hex, onCommit);
  }
  function enhanceColorInputs(root){
    const scope = root || document;
    scope.querySelectorAll('input[type=color][data-path]:not([data-color-ctrl])').forEach(inp => {
      const path = inp.dataset.path;
      wrapColorInputWithHex(inp, h => {
        setPath(state, path, h);
        if (/^style\.text\.[^.]+\.color$/.test(path)) syncAllTextsColorInput();
        render({ immediate: true });
      });
    });
  }
  function enhanceBindingColorPickers(){
    for (const [id, path] of [
      ["markColor", "style.markColor"],
      ["bgColor", "style.backgroundColor"],
      ["workspaceBgColor", "workspaceBg.color"]
    ]) {
      const inp = document.getElementById(id);
      if (!inp) continue;
      wrapColorInputWithHex(inp, h => {
        setPath(state, path, h);
        if (id === "markColor" || id === "bgColor") syncColorUI();
        render({ immediate: true });
      });
    }
  }
  function enhanceColorControls(root){
    enhanceColorInputs(root);
    enhanceBindingColorPickers();
    bindAllTextsColor();
  }
  function withAlpha(color, op){
    if (op == null || op >= 1) return color;
    if (op <= 0) return "transparent";
    const { r, g, b } = hexToRgb(color);
    return `rgba(${r},${g},${b},${op})`;
  }

  function mergePadding(base, loaded){
    const keys = ["chart","plot","title","legend","comment","footer"];
    const out = {};
    for (const k of keys) out[k] = {...base[k], ...(loaded?.[k]||{})};
    return out;
  }

  // Глубокое слияние стиля (для шаблонов и загрузки проектов нового формата).
  function mergeStyle(base, loaded){
    loaded = loaded || {};
    const out = { ...base, ...loaded };
    out.facets = facetStyle({ ...base.facets, ...loaded.facets });
    out.markStroke = { ...base.markStroke, ...(loaded.markStroke || {}) };
    out.padding = mergePadding(base.padding, loaded.padding);
    out.valueLabels = { ...base.valueLabels, ...(loaded.valueLabels || {}) };
    const vl = out.valueLabels;
    vl.point = { ...base.valueLabels.point, ...(loaded.valueLabels?.point || {}) };
    vl.numberFormat = { ...base.valueLabels.numberFormat, ...(loaded.valueLabels?.numberFormat || {}) };
    const legacyFormat = loaded.valueLabels?.numberFormat;
    if (legacyFormat && legacyFormat.separator == null) {
      vl.numberFormat.separator = legacyFormat.grouping === false ? "none" : "auto";
    }
    out.axisNumberFormat = {
      ...base.axisNumberFormat,
      ...(legacyFormat ? { decimal: vl.numberFormat.decimal, separator: vl.numberFormat.separator } : {}),
      ...(loaded.axisNumberFormat || {})
    };
    if (vl.position === "outer") vl.position = "top_out";
    if (vl.offset != null && vl.offsetY == null) vl.offsetY = vl.offset;
    if (vl.offsetX == null) vl.offsetX = 0;
    if (vl.offsetY == null) vl.offsetY = 0;
    out.barGap = normalizeBarGap(base.barGap, loaded.barGap);
    out.plotArea = { ...base.plotArea, ...(loaded.plotArea || {}) };
    const hm = loaded.heatmap || {};
    const baseStops = base.heatmap?.stops || [];
    const defLen = base.heatmap?.legendGradientLength ?? 200;
    const len = hm.legendGradientLength != null && hm.legendGradientLength !== "" ? +hm.legendGradientLength : defLen;
    out.heatmap = {
      colorMode: hm.colorMode || base.heatmap?.colorMode || "scheme",
      scheme: hm.scheme || base.heatmap?.scheme || "viridis",
      legendGradientLength: isNaN(len) ? defLen : Math.max(40, Math.min(800, len)),
      legendTitleShow: hm.legendTitleShow !== false,
      stops: (hm.stops && hm.stops.length) ? hm.stops.map(s => ({ ...s })) : baseStops.map(s => ({ ...s }))
    };
    const pp = loaded.pointProjections || {};
    const mc = out.markColor || base.markColor;
    out.pointProjections = {
      x: { ...pointProjectionDefault(mc), ...(pp.x || {}) },
      y: { ...pointProjectionDefault(mc), ...(pp.y || {}) }
    };
    const lem = loaded.endMarkers || {};
    out.endMarkers = {
      showName:  lem.showName  ?? base.endMarkers.showName,
      showValue: lem.showValue ?? base.endMarkers.showValue,
      name:  { ...base.endMarkers.name,  ...(lem.name  || {}) },
      value: {
        ...base.endMarkers.value, ...(lem.value || {}),
        numberFormat: {
          ...base.endMarkers.value.numberFormat,
          ...(lem.value?.numberFormat || { prefix: vl.numberFormat.prefix, suffix: vl.numberFormat.suffix })
        }
      },
      left:  mergeEndSide(base.endMarkers.left, lem.left),
      right: mergeEndSide(base.endMarkers.right, lem.right)
    };
    out.text = {};
    for (const k in base.text) {
      const lk = loaded.text?.[k] ?? loaded.text?.[REFERENCE_LABEL_TEXT_FALLBACK[k]] ?? {};
      const merged = { ...base.text[k], ...lk };
      if (k === "facetTitle" && !lk.font && loaded.text?.title?.font) merged.font = loaded.text.title.font;
      // Жирность: weight + italic из списка начертаний семейства; bold — кнопка «Ж».
      if (lk.weight == null && lk.bold != null)
        merged.weight = lk.bold ? boldWeightFor(merged.font) : regularWeightFor(merged.font);
      const face = nearestFace(
        { weight: merged.weight != null ? merged.weight : 400, italic: !!merged.italic },
        fontFacesFor(merged.font)
      );
      merged.weight = face.weight;
      merged.italic = face.italic;
      merged.bold = isBoldWeight(merged.font, merged.weight);
      const al = lk.align != null ? lk.align : (base.text[k].align || "left");
      merged.align = (al === "center" || al === "right") ? al : "left";
      const lh = merged.lineHeight;
      if (!lh || typeof lh !== "object") merged.lineHeight = { unit: "percent", value: 120 };
      else merged.lineHeight = {
        unit: lh.unit === "px" ? "px" : "percent",
        value: lh.value != null ? lh.value : 120
      };
      out.text[k] = merged;
    }
    // Совместимость: старый единый стиль legend → подписи легенды.
    const oldLegend = loaded.text?.legend;
    if (oldLegend && !loaded.text?.legendLabel) out.text.legendLabel = { ...out.text.legendLabel, ...oldLegend };
    out.axes = {};
    for (const ax of ["x","y"]) {
      const b = base.axes[ax], l = loaded.axes?.[ax] || {};
      const { labelSide, ...lines } = l.referenceLines || {};
      const labelPosition = REFERENCE_LABEL_POSITIONS.some(([key]) => key === lines.labelPosition) ? lines.labelPosition
        : labelSide === "left" ? "leftTop" : labelSide === "right" ? "rightTop" : b.referenceLines.labelPosition;
      const custom = Array.isArray(lines.custom) ? lines.custom.filter(line => line && typeof line === "object")
        .map(({ value, label }) => ({ value: Number.isFinite(value) ? value : null, label: typeof label === "string" ? label : "" })) : [];
      out.axes[ax] = {
        position: l.position || b.position || (ax === "y" ? "left" : "bottom"),
        title:  { ...b.title,  ...(l.title  || {}) },
        line:   { ...b.line,   ...(l.line   || {}) },
        ticks:  { ...b.ticks,  ...(l.ticks  || {}) },
        labels: {
          ...b.labels, ...(l.labels || {}),
          align: ["auto", "left", "center", "right"].includes(l.labels?.align) ? l.labels.align : b.labels.align,
          numberFormat: { ...b.labels.numberFormat, ...(l.labels?.numberFormat || {}) }
        },
        referenceLines: { ...b.referenceLines, ...lines, labelPosition, custom },
        grid:   { ...b.grid,   ...(l.grid   || {}) },
        range:  { ...b.range,  ...(l.range  || {}) }
      };
      if (loaded.hideAxisTitles && l.title?.show == null) {
        out.axes[ax].title.show = false;
        out.axes[ax].labels.show = null;
      }
      // Старое «каждая N-я» сохраняет смысл для категорий; числовой шаг теперь отдельный.
      if (l.labels?.skip == null && l.labels?.step > 0)
        out.axes[ax].labels.skip = Math.max(0, Math.round(l.labels.step) - 1);
      delete out.axes[ax].labels.step;
    }
    delete out.hideAxisTitles;
    // В старых проектах pointSize хранит квадрат диаметра символа Vega.
    const diameter = loaded.pointDiameter ?? Math.sqrt(loaded.pointSize);
    out.pointDiameter = Number.isFinite(+diameter) && diameter !== "" ? Math.max(0, +diameter) : base.pointDiameter;
    delete out.pointSize;
    out.lollipopHeadDiameter = normalizeLollipopHeadDiameter(loaded, base.lollipopHeadDiameter ?? 10);
    if (loaded.lollipopHeadDiameter == null && out.lollipopHeadSize != null)
      out.lollipopHeadDiameter = normalizeLollipopHeadDiameter({ lollipopHeadSize: out.lollipopHeadSize }, base.lollipopHeadDiameter ?? 10);
    delete out.lollipopHeadSize;
    const leg = { ...(base.legend || { markerShape: "square" }), ...(loaded.legend || {}) };
    const mf = leg.markerFontSize;
    out.legend = {
      markerShape: leg.markerShape === "circle" ? "circle" : "square",
      markerFontSize: (mf == null || mf === "" || isNaN(+mf)) ? null : Math.max(6, Math.min(72, +mf))
    };
    return out;
  }

  // Совместимость: новый формат сливаем как есть, старый — переносим в схему.
  function migrateStyle(loaded){
    const base = defaultState().style;
    if (!loaded) return mergeStyle(base, {});
    if ((loaded.text && loaded.axes) || loaded.hideAxisTitles) return mergeStyle(base, loaded);

    const out = mergeStyle(base, {
      markColor: loaded.markColor, backgroundColor: loaded.backgroundColor, scheme: loaded.scheme || base.scheme,
      markStroke: loaded.markStroke,
      strokeWidth: loaded.strokeWidth, pointDiameter: loaded.pointDiameter, pointSize: loaded.pointSize,
      lollipopStemWidth: loaded.lollipopStemWidth,
      lollipopHeadDiameter: loaded.lollipopHeadDiameter, lollipopHeadSize: loaded.lollipopHeadSize,
      areaOpacity: loaded.areaOpacity,
      innerRadius: loaded.innerRadius, showLegend: loaded.showLegend, showPoints: loaded.showPoints,
      padding: loaded.padding
    });
    const f = loaded.fonts || {};
    const txt = loaded.textColor || "#2b2b29";
    const set = (k, font, size, color, extra) => {
      out.text[k] = { ...out.text[k], font: font || out.text[k].font, size: size ?? out.text[k].size, color: color ?? out.text[k].color, ...(extra||{}) };
    };
    set("title",      f.title || f.fontFamily, loaded.titleFontSize, txt, { weight: 700, bold: true });
    set("subtitle",   f.subtitle, loaded.subtitleFontSize, "#8a8a85");
    set("axisTitleX", f.axisTitle, loaded.axisTitleFontSize, txt);
    set("axisTitleY", f.axisTitle, loaded.axisTitleFontSize, txt);
    set("axisLabelX", f.axisLabel, loaded.labelFontSize, txt);
    set("axisLabelY", f.axisLabel, loaded.labelFontSize, txt);
    set("legendLabel", f.legend, loaded.legendFontSize, txt);
    set("comment",    f.comment, loaded.commentSize, txt, { italic: true });
    set("footer",     f.footer, loaded.footerSize, "#8a8a85");

    for (const ax of ["x","y"]) {
      if (loaded.axisColor) out.axes[ax].line.color = loaded.axisColor;
      if (loaded.axisWidth != null) { out.axes[ax].line.width = loaded.axisWidth; out.axes[ax].ticks.width = loaded.axisWidth; }
      if (loaded.gridColor) out.axes[ax].grid.color = loaded.gridColor;
      if (loaded.gridWidth != null) out.axes[ax].grid.width = loaded.gridWidth;
      if (loaded.showGrid != null) out.axes[ax].grid.show = loaded.showGrid;
    }
    return out;
  }

  let state = defaultState();
  let currentView = null;

  /* ════════════════════════ ХЕЛПЕРЫ ════════════════════════ */
  const $ = sel => document.querySelector(sel);
  function getPath(obj, path){ return path.split(".").reduce((o,k)=>o?.[k], obj); }
  function setPath(obj, path, val){
    const ks = path.split("."); const last = ks.pop();
    ks.reduce((o,k)=>o[k], obj)[last] = val;
  }

  // Спецсимволы в текстах: в поле вводятся «знаки» (токены), при отрисовке — символы Unicode.
  const TEXT_CHAR_ESCAPES = [
    { token: "{br}",    char: "\n",      sign: "↵", hint: "перенос строки" },
    { token: "{nbsp}",  char: "\u00A0",  sign: "·", hint: "неразрывный пробел" },
    { token: "{shy}",   char: "\u00AD",  sign: "­", hint: "мягкий перенос (дефис при переносе)" },
    { token: "{zwsp}",  char: "\u200B",  sign: "␣", hint: "место переноса (нулевая ширина)" },
    { token: "{nbhy}",  char: "\u2011",  sign: "‑", hint: "неразрывный дефис" }
  ];
  const TEXT_INPUT_IDS = ["title", "subtitle", "legendTitle", "axisTitleX", "axisTitleY", "comment", "footCopy", "footSrc"];
  let textTokenTarget = null;
  function renderText(raw){
    if (raw == null) return "";
    let t = String(raw);
    t = t.replace(/\\n/g, "\n").replace(/\\t/g, "\t");
    for (const e of TEXT_CHAR_ESCAPES) t = t.split(e.token).join(e.char);
    return t.replace(/&nbsp;/gi, "\u00A0");
  }
  function insertTextToken(token){
    const active = document.activeElement;
    const el = (active && TEXT_INPUT_IDS.includes(active.id))
      ? active : (textTokenTarget || document.querySelector(".text-input"));
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? start;
    const v = el.value;
    el.value = v.slice(0, start) + token + v.slice(end);
    const path = ({ title:"texts.title", subtitle:"texts.subtitle", legendTitle:"texts.legendTitle",
      axisTitleX:"texts.axisTitleX", axisTitleY:"texts.axisTitleY", comment:"texts.comment", footCopy:"texts.footerCopyright",
      footSrc:"texts.footerSources" })[el.id];
    if (path) setPath(state, path, el.value);
    const pos = start + token.length;
    el.focus();
    if (el.setSelectionRange) el.setSelectionRange(pos, pos);
    render();
  }
  function buildTextCharUI(){
    const hint = document.getElementById("textCharHint");
    const btns = document.getElementById("textCharBtns");
    if (!hint || !btns) return;
    hint.innerHTML = TEXT_CHAR_ESCAPES.map(e =>
      `<li><code>${e.token}</code> <span aria-hidden="true">${e.sign}</span> — ${escHtml(L(e.hint))}</li>`
    ).join("");
    btns.innerHTML = TEXT_CHAR_ESCAPES.map(e =>
      `<button type="button" data-token="${e.token}" title="${escHtml(e.token + " — " + L(e.hint))}">${e.sign}</button>`
    ).join("");
    btns.querySelectorAll("[data-token]").forEach(btn => {
      btn.addEventListener("click", () => insertTextToken(btn.dataset.token));
    });
  }
  function currentValues(){
    return state.dataset === "__csv__" ? (state.csvValues||[]) : SAMPLES[state.dataset].values;
  }
  function plotValues(rows = currentValues()){
    if (!isLineFamily(state.chartType)) return rows;
    const { x, y } = state.fields;
    const blank = value => value == null || (typeof value === "string" && value.trim() === "");
    return rows.map(row => {
      const xValue = blank(row[x]) ? null : row[x];
      const yValue = blank(row[y]) ? null : row[y];
      return xValue === row[x] && yValue === row[y] ? row : { ...row, [x]: xValue, [y]: yValue };
    });
  }
  function columns(){ const v = currentValues(); return v.length ? Object.keys(v[0]) : []; }
  function isQuantitative(field){
    const v = currentValues();
    if (!v.length) return false;
    return v.every(r => {
      const raw = r[field];
      if (raw === "" || raw == null) return true;
      if (typeof raw === "number") return true;
      const s = String(raw).trim();
      // ISO-даты и периоды вроде 2025-01 не считаем числовым полем (parseFloat("2025-01") === 2025).
      if (/^\d{4}-\d{2}(-\d{2})?([ T].*)?$/i.test(s)) return false;
      return s !== "" && Number.isFinite(Number(s));
    });
  }
  // CSV-парсер переводит даты в ISO. Значения из проектов распознаём тем же способом.
  function isTemporal(field){
    const values = axisCategories(field);
    return values.length > 0 && values.every(v => typeof v === "string" && /^\d{4}-/.test(v)
      && CsvParser.normalizeDate(v) !== null);
  }
  function continuousFieldType(field){
    return isTemporal(field) ? "temporal" : isQuantitative(field) ? "quantitative" : "nominal";
  }

  /* ════════════════════════ СПЕЦИФИКАЦИЯ VEGA-LITE ════════════════════════ */
  function isBarH(t){ return t === "barh" || t === "barhStack" || t === "barhStackNorm"; }
  function isLollipop(t){ return t === "lollipop" || t === "lollipopH"; }
  function isLollipopH(t){ return t === "lollipopH"; }
  function isBarStack(t){ return t === "barStack" || t === "barhStack" || t === "barStackNorm" || t === "barhStackNorm"; }
  function isBarStackNorm(t){ return t === "barStackNorm" || t === "barhStackNorm"; }
  function valueStackMode(t){ return isBarStackNorm(t) ? "normalize" : "zero"; }
  function isLineFamily(t){ return t === "line" || t === "lineStepBefore" || t === "lineStepAfter"; }
  function isBarChart(t){ return t === "bar" || t === "barh" || isBarStack(t); }
  function categoryFieldType(field){
    // Столбики, леденцы и теплокарты сравнивают категории, даже если их имена — даты или числа.
    return usesCategoryGap(state.chartType) || isHeatmap(state.chartType) ? "nominal" : continuousFieldType(field);
  }
  function usesCategoryGap(t){ return isBarChart(t) || isLollipop(t); }
  function isHeatmap(t){ return t === "heatmap"; }
  // Ручной диапазон числовой оси: scale.clip не режет сегменты линии — нужен mark.clip.
  function quantAxisRangeActive(ch){
    const rg = state.style.axes[ch]?.range;
    if (!rg || !ch) return false;
    const hasMin = rg.min != null && rg.min !== "" && !isNaN(+rg.min);
    const hasMax = rg.max != null && rg.max !== "" && !isNaN(+rg.max);
    return hasMin || hasMax;
  }
  function valueAxisChannel(t = state.chartType){
    if (isBarH(t) || isLollipopH(t)) return "x";
    if (isHeatmap(t)) return null;
    return "y";
  }
  function categoryAxisChannel(){
    for (const w of ["x", "y"]) {
      const af = axisField(w);
      if (af && !af.quant) return w;
    }
    return null;
  }
  function axisLabelsShow(which){
    const a = state.style.axes[which];
    if (a.labels.show != null) return a.labels.show;
    const cat = categoryAxisChannel();
    return cat === which;
  }
  function plotMarkClip(){
    return ["x", "y"].some(which => {
      const range = state.style.axes[which].range;
      const numeric = quantAxisRangeActive(which);
      if (!numeric && !range.start && !range.end) return false;
      const axis = axisField(which);
      if (axis?.quant) return numeric;
      if (axis?.type !== "temporal") return false;
      const { start, end } = timeAxisBounds(range);
      return start !== null || end !== null;
    });
  }
  function withPlotClip(mark){
    if (!plotMarkClip() || !mark) return mark;
    return { ...mark, clip: true };
  }
  function clipLayerMark(layer){
    if (!plotMarkClip() || !layer?.mark) return layer;
    const mk = layer.mark;
    if (typeof mk === "string") return { ...layer, mark: { type: mk, clip: true } };
    return { ...layer, mark: { ...mk, clip: true } };
  }
  // Для тепловой карты сетку не рисуем, но настройки осей в state не трогаем —
  // иначе после возврата к другим типам сетка остаётся выключенной.
  function axisGridShow(which){
    if (isHeatmap(state.chartType)) return false;
    return !!state.style.axes[which].grid.show;
  }
  // Длинный формат: категория X, строки Y (номинал), значение для цвета.
  function dataFitsHeatmap(){
    const cols = columns();
    if (!cols.length) return false;
    const mapped = autoMapFields(cols);
    const rowField = mapped.series || cols.find(c => c !== mapped.x && c !== mapped.y && !isQuantitative(c));
    if (!rowField || !mapped.x || !mapped.y || !isQuantitative(mapped.y)) return false;
    const rows = currentValues();
    if (rows.length < 4) return false;
    const xVals = new Set(), rowVals = new Set();
    for (const r of rows) {
      if (r[mapped.x] != null) xVals.add(r[mapped.x]);
      if (r[rowField] != null) rowVals.add(r[rowField]);
    }
    return xVals.size >= 2 && rowVals.size >= 2;
  }
  function applyHeatmapSampleData(){
    if (state.dataset === "__csv__" || !SAMPLES.heatmap) return;
    state.dataset = "heatmap";
    refreshDatasetSelect();
    state.fields = autoMapFields(columns());
    const fs = document.getElementById("fieldSeries");
    if (fs) fs.value = state.fields.series || "";
    ensureHeatmapStops(heatmapValueField());
    refreshFieldSelects();
  }

  function heatmapValueField(){ return state.fields.y; }
  function heatmapValueExtent(valField){
    const f = valField || heatmapValueField();
    const vals = currentValues().map(r => parseFloat(r[f])).filter(v => !isNaN(v) && isFinite(v));
    if (!vals.length) return { min: 0, max: 1 };
    return { min: Math.min(...vals), max: Math.max(...vals) };
  }
  // Домен цветовой шкалы (должен совпадать с легендой): у своего градиента — min/max точек, иначе — данные.
  function heatmapScaleExtent(valField){
    const hm = state.style.heatmap || {};
    const f = valField || heatmapValueField();
    ensureHeatmapStops(f);
    if (hm.colorMode === "custom") {
      const stops = hm.stops;
      if (stops.length >= 2) {
        return { min: stops[0].value, max: stops[stops.length - 1].value };
      }
    }
    return heatmapValueExtent(f);
  }
  const HEATMAP_LEGEND_TICK_COLOR = "rgba(128, 128, 128, 0.5)";
  const HEATMAP_LEGEND_GRADIENT_LENGTH_DEFAULT = 200;
  function heatmapLegendGradientLength(){
    const n = state.style.heatmap?.legendGradientLength;
    if (n == null || n === "" || isNaN(+n)) return HEATMAP_LEGEND_GRADIENT_LENGTH_DEFAULT;
    return Math.max(40, Math.min(800, +n));
  }
  const HEATMAP_LEGEND_GRADIENT_STEPS = 24;
  // Точки градиента легенды. В режиме схемы цвет снимаем с той же шкалы, что
  // красит карту: пользовательские точки к схеме не относятся, и легенда
  // оставалась в цветах, не имеющих отношения к диаграмме.
  function heatmapLegendStops(valField){
    const hm = state.style.heatmap || {};
    const f = valField || heatmapValueField();
    const { min, max } = heatmapScaleExtent(f);
    const span = max - min || 1;
    if (hm.colorMode === "custom") {
      const stops = (hm.stops && hm.stops.length) ? hm.stops : defaultState().style.heatmap.stops;
      return stops
        .map(s => ({ off: Math.max(0, Math.min(1, (+s.value - min) / span)), color: withAlpha(s.color, 1) }))
        .sort((a, b) => a.off - b.off);
    }
    const sample = heatmapSchemeSampler();
    const out = [];
    const last = HEATMAP_LEGEND_GRADIENT_STEPS - 1;
    for (let i = 0; i <= last; i++) {
      const off = i / last;
      out.push({ off, color: sample(min + off * span, off) });
    }
    return out;
  }
  // Живая шкала графика — источник истины; пока её нет, берём интерполятор схемы.
  function heatmapSchemeSampler(){
    const name = state.style.heatmap?.scheme || state.style.scheme || "viridis";
    let live = null;
    if (currentView) {
      try { live = currentView.scale("color"); } catch (e) { live = null; }
    }
    if (typeof live === "function") return v => vegaColorCss(live(v));
    const interp = schemeInterpolator(name);
    if (interp) return (v, off) => vegaColorCss(interp(off));
    const pal = schemeColors(name, HEATMAP_LEGEND_GRADIENT_STEPS);
    return (v, off) => pal[Math.min(pal.length - 1, Math.round(off * (pal.length - 1)))];
  }
  // Непрерывные схемы Vega — функция t→цвет, дискретные — массив (или массив массивов).
  function schemeInterpolator(name){
    try {
      if (typeof vega === "undefined" || !vega.scheme) return null;
      const raw = vega.scheme(name);
      if (typeof raw === "function") return raw;
      if (Array.isArray(raw) && raw.length) {
        const pal = Array.isArray(raw[0]) ? raw[raw.length - 1] : raw;
        return t => pal[Math.min(pal.length - 1, Math.round(t * (pal.length - 1)))];
      }
    } catch (e) {}
    return null;
  }
  function vegaColorCss(raw){
    if (raw == null || raw === "") return "";
    if (typeof raw === "object" && raw.r != null) {
      return `rgba(${raw.r},${raw.g},${raw.b},${raw.opacity != null ? raw.opacity : 1})`;
    }
    return String(raw);
  }
  // Засечки только на краях домена шкалы (не по диапазону данных, если он другой).
  function heatmapLegendTickValues(valField){
    const { min, max } = heatmapScaleExtent(valField);
    return min === max ? [min] : [min, max];
  }
  function heatmapLegendEncoding(valField, gradLen, valTitle){
    const hm = state.style.heatmap || {};
    const showTitle = hm.legendTitleShow !== false;
    const { min, max } = heatmapScaleExtent(valField);
    const fmt = vegaFormatNumberExpr("datum.value");
    const labelExpr = min === max
      ? fmt
      : `(abs(datum.value - ${min}) < 1e-6 || abs(datum.value - ${max}) < 1e-6) ? (${fmt}) : ''`;
    return {
      title: showTitle ? (valTitle || null) : null,
      gradientLength: gradLen,
      gradientThickness: 14,
      values: heatmapLegendTickValues(valField),
      tickColor: HEATMAP_LEGEND_TICK_COLOR,
      tickSize: 5,
      labelOverlap: false,
      labelExpr
    };
  }
  function defaultHeatmapStopsFromData(valField){
    const { min, max } = heatmapValueExtent(valField);
    const mid = min + (max - min) / 2;
    return [
      { value: min, color: "#f7fbff" },
      { value: mid, color: "#6baed6" },
      { value: max, color: "#08306b" }
    ];
  }
  // Подогнать значения точек к min–max данных, сохранив цвета и число точек.
  function heatmapStopsAlignToDataExtent(valField){
    const f = valField || heatmapValueField();
    const { min, max } = heatmapValueExtent(f);
    const hm = state.style.heatmap || (state.style.heatmap = {});
    const prev = (hm.stops && hm.stops.length >= 2)
      ? [...hm.stops].sort((a, b) => a.value - b.value)
      : null;
    if (!prev) return defaultHeatmapStopsFromData(f);
    if (min === max) return prev.map(s => ({ value: min, color: s.color }));
    const oldMin = prev[0].value;
    const oldMax = prev[prev.length - 1].value;
    const span = oldMax - oldMin;
    if (Math.abs(span) < 1e-12) {
      return prev.map((s, i) => ({
        value: prev.length === 1 ? min : min + (i / (prev.length - 1)) * (max - min),
        color: s.color
      }));
    }
    return prev.map((s, i) => ({
      value: i === 0 ? min : i === prev.length - 1 ? max
        : min + ((s.value - oldMin) / span) * (max - min),
      color: s.color
    }));
  }
  function ensureHeatmapStops(valField){
    const hm = state.style.heatmap || (state.style.heatmap = {});
    if (!hm.stops || hm.stops.length < 2) hm.stops = defaultHeatmapStopsFromData(valField);
    hm.stops = [...hm.stops].sort((a, b) => a.value - b.value);
  }
  function heatmapYField(){
    const s = seriesField();
    if (s) return s;
    const cols = columns(), x = state.fields.x, val = heatmapValueField();
    return cols.find(c => c !== x && c !== val && !isQuantitative(c)) || cols.find(c => c !== val && !isQuantitative(c)) || cols[0];
  }
  function ensureHeatmapSeriesField(){
    if (!isHeatmap(state.chartType)) return;
    if (seriesField()) return;
    const cols = columns(), x = state.fields.x, val = heatmapValueField();
    const auto = cols.find(c => c !== x && c !== val && !facetFields().includes(c) && !isQuantitative(c));
    if (!auto) return;
    state.fields.series = auto;
    const fs = document.getElementById("fieldSeries");
    if (fs) fs.value = auto;
  }
  function heatmapColorScale(valField){
    const hm = state.style.heatmap || {};
    ensureHeatmapStops(valField);
    if (hm.colorMode === "custom") {
      const stops = hm.stops;
      if (stops.length < 2) return { scheme: hm.scheme || "viridis" };
      return {
        domain: stops.map(s => s.value),
        range: stops.map(s => s.color)
      };
    }
    const { min, max } = heatmapScaleExtent(valField);
    const sc = { scheme: hm.scheme || state.style.scheme || "viridis" };
    if (min !== max || facetsEnabled()) { sc.domain = [min, max]; }
    return sc;
  }

  function markStrokeDef(){
    const outline = state.style.markStroke || {};
    const width = Number(outline.width ?? 1);
    return {
      stroke: outline.show ? (outline.color || "#000000") : null,
      strokeWidth: outline.show && Number.isFinite(width) ? Math.max(0, Math.min(20, width)) : 0
    };
  }
  function syncMarkStrokeUI(){
    const enabled = !!state.style.markStroke?.show;
    document.querySelectorAll("[data-path='style.markStroke.width'], [data-path='style.markStroke.color']")
      .forEach(el => { el.disabled = !enabled; });
  }

  function markDef(){
    const s = state.style, t = state.chartType, mo = s.markOpacity;
    const barW = barFixedMarkWidth();
    if (t==="bar" || t==="barStack" || t==="barStackNorm") {
      const m = { type:"bar", ...markStrokeDef(), color:s.markColor, fillOpacity:mo, tooltip:true };
      if (barW != null) m.width = barW;
      return withPlotClip(m);
    }
    if (t==="barh" || t==="barhStack" || t==="barhStackNorm") {
      const m = { type:"bar", ...markStrokeDef(), orient:"horizontal", color:s.markColor, fillOpacity:mo, tooltip:true };
      if (barW != null) m.height = barW;
      return withPlotClip(m);
    }
    if (isLineFamily(t)) {
      const m = { type:"line", color:s.markColor, strokeWidth:s.strokeWidth, opacity:mo, tooltip:true };
      if (state.lineMissingValues === "connect") m.invalid = "filter";
      if (t === "lineStepBefore") m.interpolate = "step-before";
      else if (t === "lineStepAfter") m.interpolate = "step-after";
      return withPlotClip(m);
    }
    if (t==="area")  return withPlotClip({ type:"area", ...markStrokeDef(), color:s.markColor, fillOpacity:s.areaOpacity, line:{color:s.markColor, strokeWidth:s.strokeWidth, opacity:mo}, tooltip:true });
    if (t==="point") return withPlotClip({ type:"point", filled:true, color:s.markColor, size:Math.max(0, s.pointDiameter) ** 2, ...markStrokeDef(), fillOpacity:mo, tooltip:true });
    if (isLollipop(t)) return withPlotClip({ type:"point", ...markStrokeDef(), filled:true, color:s.markColor, size: lollipopHeadVegaSize() || lollipopHeadAreaFromDiameter(10), tooltip:true });
    if (isHeatmap(t)) return { type:"rect", ...markStrokeDef(), opacity: mo, tooltip:true };
  }

  function lollipopStemWidth(){
    const w = state.style.lollipopStemWidth;
    return w != null && w !== "" && !isNaN(+w) ? Math.max(0, +w) : 2;
  }
  function lollipopHeadAreaFromDiameter(d){ const r = d / 2; return Math.PI * r * r; }
  function normalizeLollipopHeadDiameter(loaded, fallback){
    const base = fallback != null ? fallback : 10;
    if (loaded.lollipopHeadDiameter != null && loaded.lollipopHeadDiameter !== "") {
      const d = +loaded.lollipopHeadDiameter;
      return !isNaN(d) ? Math.max(0, d) : base;
    }
    if (loaded.lollipopHeadSize != null && loaded.lollipopHeadSize !== "") {
      const area = +loaded.lollipopHeadSize;
      if (!isNaN(area) && area > 0) return Math.max(0, 2 * Math.sqrt(area / Math.PI));
      return 0;
    }
    return base;
  }
  function lollipopHeadDiameter(){
    const d = state.style.lollipopHeadDiameter;
    return d != null && d !== "" && !isNaN(+d) ? Math.max(0, +d) : 10;
  }
  function lollipopHeadVegaSize(){
    const d = lollipopHeadDiameter();
    return d > 0 ? lollipopHeadAreaFromDiameter(d) : 0;
  }
  function lollipopHeadRadius(){
    const d = lollipopHeadDiameter();
    return d > 0 ? d / 2 : 0;
  }
  // Леденцовая: ножка (rule от 0 до значения) + головка (point на конце). 0 = скрыть часть.
  function lollipopChartLayers(enc = encodingDef()){
    const s = state.style, t = state.chartType, mo = s.markOpacity ?? 1;
    const stemW = lollipopStemWidth();
    const headD = lollipopHeadDiameter();
    const headVegaSize = lollipopHeadVegaSize();
    const series = seriesField();
    const colorEnc = series
      ? { field: series, type: "nominal", scale: seriesScale(series), legend: null }
      : null;
    const stemEnc = {}, headEnc = {};
    if (isLollipopH(t)) {
      stemEnc.y = enc.y; stemEnc.x = enc.x; stemEnc.x2 = { datum: 0 };
      headEnc.y = enc.y; headEnc.x = enc.x;
    } else {
      stemEnc.x = enc.x; stemEnc.y = enc.y; stemEnc.y2 = { datum: 0 };
      headEnc.x = enc.x; headEnc.y = enc.y;
    }
    if (colorEnc) { stemEnc.color = colorEnc; headEnc.color = colorEnc; }
    const layers = [];
    if (stemW > 0) {
      layers.push({
        mark: withPlotClip({
          type: "rule", strokeWidth: stemW, opacity: mo, tooltip: true,
          ...(colorEnc ? {} : { stroke: withAlpha(s.markColor, mo) })
        }),
        encoding: stemEnc
      });
    }
    if (headD > 0) {
      layers.push({
        mark: withPlotClip({
          type: "point", ...markStrokeDef(), filled: true, size: headVegaSize, opacity: mo, tooltip: true,
          ...(colorEnc ? {} : { color: s.markColor, fill: withAlpha(s.markColor, mo) })
        }),
        encoding: headEnc
      });
    }
    if (!layers.length) {
      layers.push({
        mark: withPlotClip({ type: "point", opacity: 0, size: 1, tooltip: true }),
        encoding: headEnc
      });
    }
    return layers;
  }

  // Текст заголовка также используется в подписях точек.
  function axisTitle(key){
    const v = renderText(state.texts[key] || "").trim();
    return v || null;
  }
  function syncAxisTitleInputs(){
    for (const key of ["axisTitleX", "axisTitleY"]) {
      const input = document.getElementById(key);
      if (input) input.value = state.texts[key] ?? "";
    }
  }
  // Поля «Заголовок оси X/Y» ← имена выбранных столбцов (onlyIfEmpty: не затирать свой текст).
  function syncAxisTitlesFromFields(onlyIfEmpty){
    for (const which of ["x", "y"]) {
      const key = `axisTitle${which.toUpperCase()}`;
      const raw = state.texts[key];
      if (onlyIfEmpty && (raw === "" || renderText(raw ?? "").trim())) continue;
      state.texts[key] = axisField(which)?.field ?? "";
    }
    syncAxisTitleInputs();
  }
  function escVegaStr(s){
    return String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  }
  const DATA_FORMATS = new Map();
  const NUMBER_FORMAT_PRESETS = [
    ["auto", "Автоматически"],
    ["integer", "Целое число", ",.0f"],
    ["fixed1", "Один знак после запятой", ",.1f"],
    ["fixed2", "Два знака после запятой", ",.2f"],
    ["percent", "Проценты", ".0%"],
    ["percent1", "Проценты с одним десятичным знаком", ".1%"],
    ["compact", "Сокращённая запись (SI)", ".3~s"],
    ["scientific", "Научная запись", ".2e"],
    ["custom", "Свой формат"]
  ];
  const NUMBER_LOCALES = new Map();
  function dataFormats(locale = state.dataLocale){
    if (!DATA_FORMATS.has(locale)) {
      const number = new Intl.NumberFormat(locale);
      const numberParts = Object.fromEntries(number.formatToParts(12345.6).map(p => [p.type, p.value]));
      const dateOptions = { timeZone: "UTC", calendar: "gregory" };
      const date = new Intl.DateTimeFormat(locale, { ...dateOptions, numberingSystem: "latn", day: "2-digit", month: "2-digit", year: "numeric" });
      const dateParts = date.formatToParts(0);
      const dateTokens = { day: "%d", month: "%m", year: "%Y" };
      const datePattern = dateParts.map(p => dateTokens[p.type] ?? p.value.replace(/%/g, "%%")).join("");
      const dateInput = dateParts.map(({ type, value }) => dateTokens[type]
        ? `(?<${type}>\\d{${type === "year" ? "4" : "1,2"}})`
        : value.replace(/[\u061c\u200e\u200f]/g, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      ).join("");
      const names = (part, width, dates) => {
        const format = new Intl.DateTimeFormat(locale, { ...dateOptions, [part]: width });
        return dates.map(d => format.format(d));
      };
      const weekdays = Array.from({ length: 7 }, (_, i) => Date.UTC(2024, 0, 7 + i));
      const months = Array.from({ length: 12 }, (_, i) => Date.UTC(2024, i, 1));
      DATA_FORMATS.set(locale, {
        decimal: numberParts.decimal,
        thousands: new Intl.Locale(locale).language === "ru" ? " " : (numberParts.group ?? ""),
        date,
        dateInput: new RegExp(`^${dateInput}(?<time>[ T]\\d{2}:\\d{2}(?::\\d{2}(?:\\.\\d+)?)?(?:Z|[+-]\\d{2}:?\\d{2})?)?$`),
        time: {
          date: datePattern, time: "%H:%M:%S", dateTime: "%x %X",
          periods: ["AM", "PM"],
          days: names("weekday", "long", weekdays),
          shortDays: names("weekday", "short", weekdays),
          months: names("month", "long", months),
          shortMonths: names("month", "short", months)
        }
      });
    }
    return DATA_FORMATS.get(locale);
  }
  function projectDataLocale(value, fallback){
    if (typeof value !== "string") return fallback;
    try { return Intl.NumberFormat.supportedLocalesOf(value)[0] || fallback; }
    catch { return fallback; }
  }
  function normalizeNumberFormat(f = {}){
    const separators = { none: "", space: " ", nbsp: "\u00a0", narrow: "\u202f", comma: ",", dot: "." };
    const separator = f.separator ?? (f.grouping === false ? "none" : "auto");
    const auto = separator === "auto";
    const regional = dataFormats();
    const decimal = auto ? regional.decimal : (f.decimal === "," ? "," : ".");
    const thousands = auto ? regional.thousands : (separators[separator] ?? (decimal === "," ? " " : ","));
    return { ...f, decimal, thousands, grouping: thousands !== "", prefix: String(f.prefix ?? ""), suffix: String(f.suffix ?? "") };
  }
  function valueLabelNumberFormat(){
    return normalizeNumberFormat(state.style.valueLabels?.numberFormat);
  }
  function axisNumberFormat(which){
    return normalizeNumberFormat({ ...state.style.axisNumberFormat, ...state.style.axes[which]?.labels.numberFormat });
  }
  function endLabelNumberFormat(){
    return normalizeNumberFormat({ ...state.style.valueLabels.numberFormat, ...state.style.endMarkers.value.numberFormat });
  }
  function chartNumberFormatLocaleDef(format = valueLabelNumberFormat()){
    return {
      decimal: format.decimal,
      thousands: format.thousands,
      grouping: format.grouping ? [3] : [],
      currency: ["", ""],
      numerals: ["0","1","2","3","4","5","6","7","8","9"]
    };
  }
  function validCustomNumberFormat(spec){
    if (typeof spec !== "string") return false;
    const match = /^(?:(?:.)?[<>=^])?[+ (\-]?[$#]?0?(\d+)?[,]?(?:\.\d+)?~?[bcdefgnoprsxX%]?$/.exec(spec);
    return Boolean(match && spec.length <= 32 && Number(match[1] || 0) <= 100);
  }
  function chartFormatSpec(percent, format){
    if (format.preset === "custom" && format.custom && validCustomNumberFormat(format.custom)) return format.custom;
    const preset = NUMBER_FORMAT_PRESETS.find(([key]) => key === format.preset)?.[2];
    if (preset) return preset;
    if (percent) return ".0%";
    return format.grouping ? ",.2~f" : ".2~f";
  }
  function formatChartNumber(value, spec, decimal, thousands, prefix, suffix){
    const key = JSON.stringify([decimal, thousands]);
    let locale = NUMBER_LOCALES.get(key);
    if (!locale) {
      locale = vega.formatLocale(chartNumberFormatLocaleDef({ decimal, thousands, grouping: Boolean(thousands) }));
      NUMBER_LOCALES.set(key, locale);
    }
    return prefix + locale.format(spec)(+value) + suffix;
  }
  if (typeof vega !== "undefined") vega.expressionFunction("vizdataNumber", formatChartNumber);

  function numberFormatArgs(format, percent){
    return [chartFormatSpec(percent, format), format.decimal, format.thousands, format.prefix, format.suffix];
  }
  function vegaFormatNumberExpr(valueExpr, format = valueLabelNumberFormat(), percent = false){
    const args = numberFormatArgs(format, percent).map(value => JSON.stringify(value)).join(", ");
    return `vizdataNumber(${valueExpr}, ${args})`;
  }
  function vegaFormatPercentExpr(fracExpr){
    return vegaFormatNumberExpr(fracExpr, valueLabelNumberFormat(), true);
  }
  function vegaFormatFieldForLabel(fieldName){
    if (isQuantitative(fieldName)) return vegaFormatNumberExpr(vegaDatumRef(fieldName));
    return `(${vegaDatumRef(fieldName)} + '')`;
  }
  function valueLabelFmtTransform(calculateExpr){
    return { calculate: calculateExpr, as: "__vlFmt" };
  }
  function valueLabelTextEnc(){
    return { field: "__vlFmt", type: "nominal" };
  }
  // Столбец подписи точки (имя страны, компании и т.д.), не совпадает с осями и рядом.
  function pointLabelField(){
    const pl = state.fields.pointLabel, x = state.fields.x, y = state.fields.y, s = state.fields.series;
    if (!pl || pl === x || pl === y || pl === s || !columns().includes(pl)) return null;
    return pl;
  }

  // Поле серии (цвет/группировка), если задано и отличается от осей.
  function seriesField(){
    const s = state.fields.series, x = state.fields.x, y = state.fields.y;
    if (!isHeatmap(state.chartType) && facetFields().includes(s)) return null;
    return (s && s !== x && s !== y && columns().includes(s)) ? s : null;
  }
  function vegaDatumRef(field){
    return `datum[${JSON.stringify(String(field))}]`;
  }
  function ensurePointSeriesField(){
    if (state.chartType !== "point" || seriesField() || pointLabelField()) return;
    const cols = columns(), x = state.fields.x, y = state.fields.y;
    if (facetsEnabled()) return;
    const nominals = cols.filter(c => c !== x && c !== y && !isQuantitative(c));
    if (nominals.length !== 1) return;
    state.fields.series = nominals[0];
    const fs = document.getElementById("fieldSeries");
    if (fs) fs.value = nominals[0];
    syncPointChartUI();
  }
  function autoMapFields(cols){
    if (state.dataset === BILLIONAIRE_DATASET) {
      return { x: cols[0], y: cols[1], series: "", pointLabel: "" };
    }
    const quant = cols.filter(c => isQuantitative(c));
    const nominal = cols.filter(c => !isQuantitative(c));
    let xCol, yCol, seriesCol = "", pointLabel = "";
    if (quant.length >= 2) {
      xCol = quant[0]; yCol = quant[1];
      if (nominal[0]) pointLabel = nominal[0];
      if (nominal[1]) seriesCol = nominal[1];
    } else {
      xCol = cols[0];
      yCol = cols.find(c => c !== xCol && isQuantitative(c)) || cols[1] || cols[0];
      seriesCol = cols.find(c => c !== xCol && c !== yCol && !isQuantitative(c)) || "";
    }
    return { x: xCol, y: yCol, series: seriesCol, pointLabel };
  }
  function ensureStackedBarSeries(){
    if (!isBarStack(state.chartType) || seriesField()) return;
    const cols = columns(), x = state.fields.x, y = state.fields.y;
    const auto = cols.find(c => c !== x && c !== y && !facetFields().includes(c) && !isQuantitative(c));
    if (!auto) return;
    state.fields.series = auto;
    const fs = document.getElementById("fieldSeries");
    if (fs) fs.value = auto;
  }
  // Поля, привязанные к визуальным осям X/Y (с учётом «Поменять оси»).
  function pointVisualXYFields(){
    const swap = !!state.fields.pointSwapAxes;
    return {
      x: swap ? state.fields.y : state.fields.x,
      y: swap ? state.fields.x : state.fields.y
    };
  }
  function axisTitleForPointAxis(which){
    return axisTitle(which === "x" ? "axisTitleX" : "axisTitleY");
  }
  // Кодировка X/Y для точечной диаграммы (категория или число на любой оси).
  function pointChartXYEnc(){
    const vis = pointVisualXYFields();
    const xType = continuousFieldType(vis.x);
    const yType = continuousFieldType(vis.y);
    return {
      x: { field: vis.x, type: xType, ...(xType === "nominal" ? { sort: null } : {}) },
      y: { field: vis.y, type: yType, ...(yType === "nominal" ? { sort: null } : {}) }
    };
  }
  function textMarkFromStyle(T){
    return {
      type: "text", clip: false, align: "center", baseline: "bottom",
      font: chartFontFamily(T.font), fontSize: T.size, color: withAlpha(T.color, T.opacity),
      fontWeight: tw(T), fontStyle: T.italic ? "italic" : "normal"
    };
  }
  // Строки подписи точки снизу вверх (Y у точки → имя сверху).
  function pointAxisValueLabelCalc(axisKey, fieldName){
    const fmt = vegaFormatFieldForLabel(fieldName);
    const p = state.style.valueLabels.point || {};
    if (p.valuesOnly) return fmt;
    const title = axisTitle(axisKey);
    if (!title) return fmt;
    return `'${escVegaStr(title)}: ' + ${fmt}`;
  }
  function pointLabelSegments(){
    const p = state.style.valueLabels.point || {};
    const pl = pointLabelField(), series = seriesField();
    const vis = pointVisualXYFields();
    const segs = [];
    if (p.showY !== false) segs.push({ key: "pointLabelY", calc: pointAxisValueLabelCalc("axisTitleY", vis.y) });
    if (p.showX !== false) segs.push({ key: "pointLabelX", calc: pointAxisValueLabelCalc("axisTitleX", vis.x) });
    if (p.showSeries && series) segs.push({ key: "pointLabelSeries", calc: `(${vegaDatumRef(series)} + '')` });
    if (p.showName !== false && pl) segs.push({ key: "pointLabelName", calc: `(${vegaDatumRef(pl)} + '')` });
    if (!segs.length) segs.push({ key: "pointLabelY", calc: vegaFormatFieldForLabel(vis.y) });
    return segs;
  }
  // Конец проекции на визуальную ось: 0 для количественной шкалы, левый/нижний край для категории.
  function pointProjectionAxisEnd(which){
    const vis = pointVisualXYFields();
    const field = which === "x" ? vis.y : vis.x;
    if (isQuantitative(field)) return { datum: 0 };
    return { value: 0 };
  }
  // Линии-проекции на визуальную ось X (вертикально вниз) и Y (горизонтально влево).
  function pointProjectionLayers(){
    if (state.chartType !== "point") return [];
    const pp = state.style.pointProjections;
    if (!pp) return [];
    const xy = pointChartXYEnc();
    const layers = [];
    const ruleMark = (cfg) => ({
      type: "rule",
      opacity: cfg.opacity ?? 1,
      stroke: withAlpha(cfg.color, cfg.opacity ?? 1),
      strokeWidth: cfg.width ?? 1
    });
    if (pp.x?.show) {
      layers.push({
        mark: ruleMark(pp.x),
        encoding: { x: { ...xy.x }, y: { ...xy.y }, y2: pointProjectionAxisEnd("x") }
      });
    }
    if (pp.y?.show) {
      layers.push({
        mark: ruleMark(pp.y),
        encoding: { x: { ...xy.x }, y: { ...xy.y }, x2: pointProjectionAxisEnd("y") }
      });
    }
    return layers;
  }

  function pointValueLabelLayers(enc, shift, rows){
    const segs = pointLabelSegments();
    const ptR = Math.max(0, state.style.pointDiameter) / 2;
    let dy = -(VL_EDGE_GAP + ptR + 2) + shift.dy;
    const data = { values: rows };
    const layers = [];
    for (const seg of segs) {
      const T = state.style.text[seg.key] || state.style.text.valueLabel;
      const lh = lineHeightPx(T.size, T.lineHeight);
      layers.push({
        data,
        transform: [{ calculate: seg.calc, as: "__ptLine" }],
        mark: { ...textMarkFromStyle(T), dx: shift.dx, dy },
        encoding: { ...enc, text: { field: "__ptLine", type: "nominal" } }
      });
      dy -= lh;
    }
    return layers;
  }
  // Порядок категорий рядов — как в данных (первая встреча), без сортировки по алфавиту.
  function seriesOrder(series){
    return axisCategories(series);
  }
  function seriesOrderIndexTransform(series){
    return {
      calculate: `indexof(${JSON.stringify(seriesOrder(series))}, ${vegaDatumRef(series)})`,
      as: "__seriesOrder"
    };
  }
  function stackOrderEncoding(){
    return { field: "__seriesOrder", type: "quantitative", sort: "descending" };
  }
  // Цветовая шкала рядов: палитра-схема или свои цвета по каждому ряду.
  function seriesScale(series){
    const s = state.style;
    const vals = seriesOrder(series);
    if (s.colorMode === "custom") {
      const range = vals.map(v => withAlpha(s.seriesColors[v] || s.markColor, s.seriesOpacity?.[v] ?? 1));
      return { domain: vals, range };
    }
    if (vals.length) return { scheme: s.scheme, domain: vals };
    return { scheme: s.scheme };
  }
  function schemeColors(name, count){
    const n = Math.max(1, count || 1);
    try {
      if (typeof vega !== "undefined" && vega.scheme) {
        const raw = vega.scheme(name);
        if (raw) {
          const pal = typeof raw === "function" ? raw(n)
            : (Array.isArray(raw[0]) ? raw[Math.min(raw.length, n) - 1] || raw[raw.length - 1] : raw);
          if (Array.isArray(pal) && pal.length) return pal;
        }
      }
    } catch (e) {}
    const fallback = ["#4c6ef5","#228be6","#15aabf","#12b886","#40c057","#fab005","#fd7e14","#fa5252","#e64980","#be4bdb"];
    return fallback.slice(0, n);
  }
  function seriesColorForValue(series, value){
    const s = state.style;
    const op = s.seriesOpacity?.[value] ?? 1;
    if (currentView) {
      try {
        const sc = currentView.scale("color");
        if (sc) {
          const c = vegaColorCss(sc(value));
          if (c) return withAlpha(c, op);
        }
      } catch (e) {}
    }
    const vals = seriesOrder(series);
    const i = Math.max(0, vals.indexOf(value));
    if (s.colorMode === "custom")
      return withAlpha(s.seriesColors[value] || s.markColor, op);
    const pal = schemeColors(s.scheme || DEFAULT_COLOR_SCHEME, vals.length || 10);
    return withAlpha(pal[i % pal.length], op);
  }

  // paddingInner band-шкалы: проценты → доля шага напрямую; пиксели →
  // приблизительно через число категорий и текущую ширину области построения.
  function normalizeBarGap(base, loaded){
    const bg = { ...base, ...(loaded || {}) };
    const mode = bg.mode === "fixed" ? "fixed" : "gap";
    const unit = bg.unit === "pixels" ? "pixels" : "percent";
    let value = bg.value != null ? +bg.value : base.value;
    if (isNaN(value) || value < 0) value = base.value;
    let fixedWidth = bg.fixedWidth != null ? +bg.fixedWidth : base.fixedWidth;
    if (isNaN(fixedWidth) || fixedWidth < 1) fixedWidth = base.fixedWidth;
    fixedWidth = Math.min(200, fixedWidth);
    return { mode, unit, value, fixedWidth };
  }
  function barFixedMarkWidth(){
    const bg = state.style.barGap;
    if (!bg || bg.mode !== "fixed") return null;
    const w = +bg.fixedWidth;
    return isNaN(w) || w < 1 ? null : Math.min(200, w);
  }
  function barPaddingInner(cell){
    const bg = state.style.barGap;
    if (!bg || bg.mode === "fixed") return null;
    const clamp = v => Math.min(0.95, Math.max(0, v));
    if (bg.unit === "percent") return clamp((bg.value || 0) / 100);
    const t = state.chartType;
    const horizontal = isBarH(t) || isLollipopH(t);
    const independent = cell && state.style.facets[horizontal ? "yScale" : "xScale"] === "independent";
    const count = Math.max(1, axisCategories(state.fields.x, independent ? cell.rows : undefined).length);
    const range = horizontal
      ? (plotH > 0 ? plotH : Math.max(MIN_CHART_HEIGHT, 200))
      : (plotW > 0 ? plotW : frameContentW);
    const span = cell ? (horizontal ? cell.cellH : cell.cellW) : range;
    return clamp(((bg.value || 0) * count) / Math.max(1, span));
  }

  function encodingDef(cell){
    const s = state.style, t = state.chartType;
    if (isBarStack(t)) ensureStackedBarSeries();
    const series = seriesField();
    const x = state.fields.x, y = state.fields.y;
    const tX = axisTitle("axisTitleX"), tY = axisTitle("axisTitleY");
    const stackOn = isBarStack(t) || (t === "area" && series);
    const stackVal = valueStackMode(t);
    let enc;
    if (t === "heatmap") {
      ensureHeatmapSeriesField();
      const valField = heatmapValueField();
      const yCat = heatmapYField();
      enc = {
        x: { field: x, type: "nominal", title: tX, sort: null },
        y: { field: yCat, type: "nominal", title: tY, sort: null },
        color: {
          field: valField,
          type: "quantitative",
          scale: heatmapColorScale(valField),
          legend: null
        }
      };
    } else if (t==="point") {
      const xy = pointChartXYEnc();
      enc = { x: { ...xy.x, title: axisTitleForPointAxis("x") }, y: { ...xy.y, title: axisTitleForPointAxis("y") } };
    } else if (isBarH(t) || isLollipopH(t)) {
      const yType = categoryFieldType(x);
      enc = {
        y: { field:x, type:yType, title:tY, sort:null },
        x: { field:y, type:"quantitative", title:tX, ...(stackOn && isBarH(t) ? { stack: stackVal } : {}) }
      };
    } else {
      const xType = categoryFieldType(x);
      enc = {
        x: { field:x, type:xType, title:tX, sort:null },
        y: { field:y, type:"quantitative", title:tY,
          ...(stackOn && !isBarH(t) ? { stack: stackVal } : {}) }
      };
    }
    // Несколько рядов: цвет; сгруппированные — xOffset/yOffset, накопительные — stack.
    if (series && !isHeatmap(t)) {
      // Легенду рисуем отдельным рядом (legendRow), поэтому здесь отключаем.
      enc.color = { field: series, type: "nominal", scale: seriesScale(series), sort: null, legend: null };
      if (t === "bar" || t === "lollipop") enc.xOffset = { field: series, sort: null };
      else if (t === "barh" || t === "lollipopH") enc.yOffset = { field: series, sort: null };
      // Порядок слоёв накопления = первая встреча серии в данных, как в легенде и цветах.
      if (stackOn) enc.order = stackOrderEncoding();
    }
    // Зазор между столбиками/линейками (paddingInner) или фиксированная ширина (mark.width).
    if (isBarChart(t) && !isLollipop(t)) {
      const pad = barPaddingInner(cell);
      const chan = isBarH(t) ? "y" : "x";
      if (pad != null && enc[chan] && enc[chan].type === "nominal") {
        enc[chan] = { ...enc[chan], scale: { ...(enc[chan].scale || {}), paddingInner: pad, paddingOuter: pad / 2 } };
      }
    }
    // Один набор позиций управляет подписями, засечками и линиями сетки.
    for (const ch of ["x", "y"]) {
      if (!enc[ch]) continue;
      const independent = cell && s.facets[ch + "Scale"] === "independent" && cell.rows.length;
      const layout = cell && !independent ? cell.shared[ch] : axisTickLayout(ch, cell?.rows);
      if (layout.scale) enc[ch].scale = { ...(enc[ch].scale || {}), ...layout.scale };
      const axis = { ...(enc[ch].axis || {}), ...layout.axis, orient: axisOrient(ch), ...axisTitlePlacement(ch) };
      const percent = isBarStackNorm(t) && ch === valueAxisChannel();
      const number = enc[ch].type === "quantitative" ? axisNumberFormat(ch)
        : usesCategoryGap(t) && isQuantitative(enc[ch].field) ? axisNumberFormat() : null;
      if (number) axis.labelExpr = vegaFormatNumberExpr("datum.value", number, percent);
      if (cell) {
        const labels = s.facets[ch + "Labels"];
        if (labels === "none" || (labels === "edge" && !cell.edge[axis.orient])) axis.labels = false;
        if (s.facets[ch + "Title"] !== "each") enc[ch].title = null;
        const offset = enc[ch + "Offset"];
        if (offset) offset.scale = { domain: seriesOrder(series) };
      }
      alignTickLabels(ch, axis, number, percent, layout.timeFormat ?? axis.format);
      enc[ch] = { ...enc[ch], axis, ...(!s.axes[ch].title.show ? { title: null } : {}) };
    }
    return enc;
  }

  const VL_EDGE_GAP = 4;

  function normalizeBarLblPos(pos){
    if (pos === "outer") return "top_out";
    return pos || "top_out";
  }
  function labelShift(vl){
    return {
      dx: vl.offsetX != null ? vl.offsetX : 0,
      dy: vl.offsetY != null ? vl.offsetY : (vl.offset != null ? vl.offset : 0)
    };
  }
  // Вертикальный столбик/сегмент: top = верх, bot = низ, mid = середина.
  function vertBarLabelCfg(pos, shift){
    const p = normalizeBarLblPos(pos), g = VL_EDGE_GAP, s = shift;
    if (p === "top_in")  return { yKey: "top", baseline: "top",    align: "center", dx: s.dx, dy: g + s.dy };
    if (p === "center")  return { yKey: "mid", baseline: "middle", align: "center", dx: s.dx, dy: s.dy };
    if (p === "base_in") return { yKey: "bot", baseline: "bottom", align: "center", dx: s.dx, dy: -g + s.dy };
    if (p === "base")    return { yKey: "bot", baseline: "top",    align: "center", dx: s.dx, dy: g + s.dy };
    return { yKey: "top", baseline: "bottom", align: "center", dx: s.dx, dy: -g + s.dy };
  }
  // Горизонтальная линейка/сегмент: top = правый край, bot = левый край.
  function horizBarLabelCfg(pos, shift){
    const p = normalizeBarLblPos(pos), g = VL_EDGE_GAP, s = shift;
    if (p === "top_in")  return { xKey: "top", align: "right",  baseline: "middle", dx: -g + s.dx, dy: s.dy };
    if (p === "center")  return { xKey: "mid", align: "center", baseline: "middle", dx: s.dx, dy: s.dy };
    if (p === "base_in") return { xKey: "bot", align: "left", baseline: "middle", dx: g + s.dx, dy: s.dy };
    if (p === "base")    return { xKey: "bot", align: "left",   baseline: "middle", dx: g + s.dx, dy: s.dy };
    return { xKey: "top", align: "left",  baseline: "middle", dx: g + s.dx, dy: s.dy };
  }
  // Доп. padding у view (px), чтобы внешние подписи значений не обрезались view.clip.
  // scale.padding здесь не подходит: он расширяет домен и сжимает геометрию, но подписи
  // всё равно режутся границей view; нужна физическая зона справа/сверху + clip: false.
  function outerValueLabelChartPadding(){
    const vl = state.style.valueLabels;
    if (!vl?.show) return null;
    const t = state.chartType;
    const horizontal = isBarH(t) || isLollipopH(t);
    const vertical = t === "bar" || t === "lollipop" || (isBarStack(t) && !isBarH(t));
    if (!horizontal && !vertical) return null;
    const shift = labelShift(vl);
    const cfg = horizontal ? horizBarLabelCfg(vl.position, shift) : vertBarLabelCfg(vl.position, shift);
    const outer = horizontal ? cfg.xKey === "top" : cfg.yKey === "top";
    if (!outer) return null;
    const T = state.style.text?.valueLabel || {};
    const fs = T.size || 15;
    const nf = vl.numberFormat || {};
    let pad = VL_EDGE_GAP + 4;
    if (horizontal) pad += Math.max(0, shift.dx);
    else pad += Math.max(0, shift.dy);
    if (isLollipop(t)) pad += lollipopHeadRadius() + VL_EDGE_GAP;
    pad += ((nf.suffix || "").length + (nf.prefix || "").length) * fs * 0.45;
    pad = Math.ceil(Math.max(pad, 10));
    return horizontal ? { right: pad } : { top: pad };
  }
  function encYFromVertKey(cfg, yField, stacked){
    if (cfg.yKey === "mid") return { field: stacked ? "__stkMid" : "__yLbl", type: "quantitative" };
    if (cfg.yKey === "top") return { field: stacked ? "__stk1" : yField, type: "quantitative" };
    if (stacked) return { field: "__stk0", type: "quantitative" };
    return { datum: 0 };
  }
  function encXFromHorizKey(cfg, yField, stacked){
    if (cfg.xKey === "mid") return { field: stacked ? "__stkMid" : "__xLbl", type: "quantitative" };
    if (cfg.xKey === "top") return { field: stacked ? "__stk1" : yField, type: "quantitative" };
    if (stacked) return { field: "__stk0", type: "quantitative" };
    return { datum: 0 };
  }
  // Накопление по категории (как у метки area/barStack) — для подписей и маркеров.
  function stackSegmentTransforms(catField, valField, seriesName, stackOffset){
    const stackTr = { stack: valField, groupby: [catField], as: ["__stk0", "__stk1"] };
    if (stackOffset && stackOffset !== "zero") stackTr.offset = stackOffset;
    if (!seriesName) return [stackTr];
    stackTr.sort = [{ field: "__seriesOrder", order: "descending" }];
    return [seriesOrderIndexTransform(seriesName), stackTr];
  }

  // Подписи на накопленных сегментах: stack только по категории (ось X / Y), не по ряду.
  function stackedValueLabelLayer(horizontal, baseText, vl, shift, catField, valField, catType, seriesName, stackOffset){
    const cfg = horizontal ? horizBarLabelCfg(vl.position, shift) : vertBarLabelCfg(vl.position, shift);
    const transforms = stackSegmentTransforms(catField, valField, seriesName, stackOffset || "zero");
    const posKey = horizontal ? cfg.xKey : cfg.yKey;
    if (posKey === "mid") transforms.push({ calculate: "(datum.__stk0 + datum.__stk1) / 2", as: "__stkMid" });
    if (stackOffset === "normalize") {
      transforms.push(valueLabelFmtTransform(vegaFormatPercentExpr("datum.__stk1 - datum.__stk0")));
    } else {
      transforms.push(valueLabelFmtTransform(vegaFormatNumberExpr(vegaDatumRef(valField))));
    }
    const enc = {
      text: valueLabelTextEnc(),
      ...(horizontal
        ? { y: { field: catField, type: catType, sort: null }, x: encXFromHorizKey(cfg, valField, true) }
        : { x: { field: catField, type: catType, sort: null }, y: encYFromVertKey(cfg, valField, true) })
    };
    return {
      transform: transforms,
      mark: { ...baseText, clip: false, align: cfg.align, baseline: cfg.baseline, dx: cfg.dx, dy: cfg.dy },
      encoding: enc
    };
  }

  // Слои подписей значений (текст + при необходимости круглый маркер).
  function valueLabelLayers(rows = currentValues()){
    const vl = state.style.valueLabels;
    if (!vl) return [];
    const t = state.chartType;
    const x = state.fields.x, y = state.fields.y;
    const T = state.style.text.valueLabel;
    const shift = labelShift(vl);
    const showLabels = !!vl.show;
    const xType = categoryFieldType(x);
    const baseText = {
      type: "text", font: chartFontFamily(T.font), fontSize: T.size, color: withAlpha(T.color, T.opacity),
      fontWeight: tw(T), fontStyle: T.italic ? "italic" : "normal",
      lineHeight: lineHeightPx(T.size, T.lineHeight)
    };
    const series = seriesField();
    const layers = [];
    const fmtValLayer = (layer, valueDatumExpr) => {
      const tr = layer.transform ? [...layer.transform] : [];
      tr.push(valueLabelFmtTransform(vegaFormatNumberExpr(valueDatumExpr)));
      layer.transform = tr;
      layer.encoding.text = valueLabelTextEnc();
      return layer;
    };
    // Маркер с учётом обводки (общая заготовка).
    const markerMark = (extra) => {
      const d = vl.markerSize || 6, r = d / 2;
      const m = { type: "point", filled: true, size: Math.PI * r * r, fillOpacity: state.style.markOpacity, ...extra };
      if (vl.markerStroke) { m.stroke = withAlpha(vl.markerStrokeColor, vl.markerStrokeOpacity); m.strokeWidth = vl.markerStrokeWidth; }
      return { mark: m, r };
    };

    if (t === "bar") {
      if (!showLabels) return layers;
      const cfg = vertBarLabelCfg(vl.position, shift);
      const enc = { x: { field: x, type: xType, sort: null } };
      if (series) enc.xOffset = { field: series, sort: null };
      const layer = { mark: { ...baseText, align: cfg.align, baseline: cfg.baseline, dx: cfg.dx, dy: cfg.dy }, encoding: enc };
      const tr = [];
      if (cfg.yKey === "mid") tr.push({ calculate: `${vegaDatumRef(y)} / 2`, as: "__yLbl" });
      enc.y = encYFromVertKey(cfg, y, false);
      const fmtExpr = vegaDatumRef(y);
      layer.transform = tr;
      layers.push(fmtValLayer(layer, fmtExpr));
    } else if (t === "barStack" || t === "barStackNorm") {
      if (showLabels) layers.push(stackedValueLabelLayer(false, baseText, vl, shift, x, y, xType, series, valueStackMode(t)));
    } else if (t === "barh") {
      if (!showLabels) return layers;
      const cfg = horizBarLabelCfg(vl.position, shift);
      const enc = { y: { field: x, type: xType, sort: null } };
      if (series) enc.yOffset = { field: series, sort: null };
      const layer = { mark: { ...baseText, clip: false, align: cfg.align, baseline: cfg.baseline, dx: cfg.dx, dy: cfg.dy }, encoding: enc };
      const tr = [];
      if (cfg.xKey === "mid") tr.push({ calculate: `${vegaDatumRef(y)} / 2`, as: "__xLbl" });
      enc.x = encXFromHorizKey(cfg, y, false);
      const fmtExpr = vegaDatumRef(y);
      layer.transform = tr;
      layers.push(fmtValLayer(layer, fmtExpr));
    } else if (t === "barhStack" || t === "barhStackNorm") {
      if (showLabels) layers.push(stackedValueLabelLayer(true, baseText, vl, shift, x, y, xType, series, valueStackMode(t)));
    } else if (t === "lollipop") {
      if (!showLabels) return layers;
      const cfg = vertBarLabelCfg(vl.position, shift);
      const headR = lollipopHeadRadius();
      const enc = { x: { field: x, type: xType, sort: null } };
      if (series) enc.xOffset = { field: series, sort: null };
      const layer = { mark: { ...baseText, align: cfg.align, baseline: cfg.baseline, dx: cfg.dx,
        dy: cfg.yKey === "top" ? -(VL_EDGE_GAP + headR) + cfg.dy : cfg.dy }, encoding: enc };
      const tr = [];
      if (cfg.yKey === "mid") tr.push({ calculate: `${vegaDatumRef(y)} / 2`, as: "__yLbl" });
      enc.y = encYFromVertKey(cfg, y, false);
      const fmtExpr = vegaDatumRef(y);
      layer.transform = tr;
      layers.push(fmtValLayer(layer, fmtExpr));
    } else if (t === "heatmap") {
      if (!showLabels) return layers;
      const yCat = heatmapYField();
      const enc = {
        x: { field: x, type: xType, sort: null },
        y: { field: yCat, type: "nominal", sort: null }
      };
      layers.push(fmtValLayer({
        mark: { ...baseText, clip: false, align: "center", baseline: "middle", dx: shift.dx, dy: shift.dy },
        encoding: enc
      }, vegaDatumRef(y)));
    } else if (t === "lollipopH") {
      if (!showLabels) return layers;
      const cfg = horizBarLabelCfg(vl.position, shift);
      const headR = lollipopHeadRadius();
      const enc = { y: { field: x, type: xType, sort: null } };
      if (series) enc.yOffset = { field: series, sort: null };
      const layer = { mark: { ...baseText, clip: false, align: cfg.align, baseline: cfg.baseline, dx: cfg.dx,
        dy: cfg.xKey === "top" ? cfg.dy : cfg.dy }, encoding: enc };
      if (cfg.xKey === "top") layer.mark.dx = (layer.mark.dx || 0) + VL_EDGE_GAP + headR;
      const tr = [];
      if (cfg.xKey === "mid") tr.push({ calculate: `${vegaDatumRef(y)} / 2`, as: "__xLbl" });
      enc.x = encXFromHorizKey(cfg, y, false);
      const fmtExpr = vegaDatumRef(y);
      layer.transform = tr;
      layers.push(fmtValLayer(layer, fmtExpr));
    } else if (isLineFamily(t)) {
      // Маркеры на линиях показываются независимо от подписей значений.
      const enc = { x: { field: x, type: xType, sort: null }, y: { field: y, type: "quantitative" } };
      let r = 0;
      if (vl.marker) {
        const mEnc = { ...enc };
        const extra = {};
        // Цвет маркера = цвет линии: для рядов — по серии, иначе — общий цвет.
        if (series) mEnc.color = { field: series, type: "nominal", scale: seriesScale(series), legend: null };
        else extra.color = state.style.markColor;
        const mk = markerMark(extra); r = mk.r;
        layers.push({ mark: mk.mark, encoding: mEnc });
      }
      if (showLabels) {
        const dy = -(VL_EDGE_GAP + r) + shift.dy;
        if (series) {
          const sf = series, yf = y;
          layers.push({
            transform: [{ calculate: `${vegaDatumRef(sf)} + '\\n' + ${vegaFormatNumberExpr(vegaDatumRef(yf))}`, as: "__lnLbl" }],
            mark: { ...baseText, clip: false, align: "center", baseline: "bottom", dx: shift.dx, dy },
            encoding: { ...enc, text: { field: "__lnLbl", type: "nominal" } }
          });
        } else {
          layers.push(fmtValLayer({
            mark: { ...baseText, clip: false, align: "center", baseline: "bottom", dx: shift.dx, dy },
            encoding: { ...enc }
          }, vegaDatumRef(y)));
        }
      }
    } else if (t === "area") {
      const enc = { x: { field: x, type: xType, sort: null }, y: { field: y, type: "quantitative" } };
      let r = 0;
      if (vl.marker) {
        const mk = markerMark({});
        r = mk.r;
        if (series) {
          layers.push({
            transform: stackSegmentTransforms(x, y, series, "zero"),
            mark: mk.mark,
            encoding: {
              x: { field: x, type: xType, sort: null },
              y: { field: "__stk1", type: "quantitative" },
              color: { field: series, type: "nominal", scale: seriesScale(series), legend: null }
            }
          });
        } else {
          const mEnc = { ...enc, color: { value: state.style.markColor } };
          layers.push({ mark: mk.mark, encoding: mEnc });
        }
      }
      if (showLabels) {
        if (series) {
          layers.push(stackedValueLabelLayer(false, baseText, vl, shift, x, y, xType, series, "zero"));
        } else {
          layers.push(fmtValLayer({
            mark: { ...baseText, clip: false, align: "center", baseline: "bottom",
              dx: shift.dx, dy: -(VL_EDGE_GAP + r) + shift.dy },
            encoding: { ...enc }
          }, vegaDatumRef(y)));
        }
      }
    } else if (t === "point") {
      if (!showLabels) return layers;
      ensurePointSeriesField();
      const enc = pointChartXYEnc();
      layers.push(...pointValueLabelLayers(enc, shift, rows));
    }
    return layers;
  }

  function hasEndLabels(){
    const em = state.style.endMarkers;
    return !!((isLineFamily(state.chartType) || state.chartType === "area") && em
      && (em.left?.label || em.right?.label)
      && (em.showName || em.showValue));
  }

  function endLabelSeriesValues(field = seriesField()){
    return field ? [...new Set(currentValues().map(row => row[field] ?? null))] : [null];
  }

  // Концевые маркеры линий/областей: точка у начала (слева) и/или конца
  // (справа) каждой линии. Подпись = имя ряда (сверху) + значение (снизу),
  // каждая часть со своим стилем и смещением (dx/dy) относительно маркера.
  function endMarkerLayers(){
    const t = state.chartType;
    if (!isLineFamily(t) && t !== "area") return [];
    const em = state.style.endMarkers;
    if (!em) return [];
    const x = state.fields.x, y = state.fields.y;
    const xType = categoryFieldType(x);
    const series = seriesField();
    const seriesValues = endLabelSeriesValues(series);
    const grp = series ? [series] : [];
    const layers = [];

    const textMark = (Tk, isLeft, dx, dy) => ({
      type: "text", clip: false, align: isLeft ? "right" : "left", baseline: "middle",
      font: chartFontFamily(Tk.font), fontSize: Tk.size, color: withAlpha(Tk.color, Tk.opacity),
      fontWeight: tw(Tk), fontStyle: Tk.italic ? "italic" : "normal",
      lineHeight: lineHeightPx(Tk.size, Tk.lineHeight),
      dx: (isLeft ? -1 : 1) * dx, dy
    });

    const stackedArea = t === "area" && series;
    const timeRange = xType === "temporal" ? timeAxisBounds(state.style.axes.x.range) : null;
    const yEndEnc = stackedArea
      ? { field: "__stk1", type: "quantitative" }
      : { field: y, type: "quantitative" };

    for (const side of ["left", "right"]) {
      const cfg = em[side];
      if (!cfg || (!cfg.label && !cfg.marker)) continue;
      const isLeft = side === "left";
      const gb = grp.length ? { groupby: grp } : {};
      // Берём крайнюю точку каждого ряда в порядке данных (а не по алфавиту).
      const endPick = isLeft
        ? [ { window: [{ op: "row_number", as: "__ord" }], ...gb }, { filter: "datum.__ord === 1" } ]
        : [ { window: [{ op: "row_number", as: "__ord" }], ...gb },
            { joinaggregate: [{ op: "max", field: "__ord", as: "__last" }], ...gb },
            { filter: "datum.__ord === datum.__last" } ];
      if (isLineFamily(t)) {
        const xRef = vegaDatumRef(x), yRef = vegaDatumRef(y);
        endPick.unshift({ filter: `isValid(${xRef}) && isValid(${yRef}) && isFinite(+${yRef})` });
      }
      const transform = stackedArea ? [...stackSegmentTransforms(x, y, series, "zero"), ...endPick] : endPick;
      const enc = { x: { field: x, type: xType, sort: null }, y: yEndEnc };
      let r = 0;
      if (cfg.marker) {
        const d = Math.max(0, cfg.markerSize ?? 10); r = d / 2;
        const mEnc = { ...enc };
        const m = { type: "point", filled: true, size: d ** 2, fillOpacity: state.style.markOpacity };
        if (series) mEnc.color = { field: series, type: "nominal", scale: seriesScale(series), legend: null };
        else m.color = state.style.markColor;
        if (cfg.markerStroke) { m.stroke = withAlpha(cfg.markerStrokeColor, cfg.markerStrokeOpacity); m.strokeWidth = cfg.markerStrokeWidth; }
        layers.push({ transform, mark: withPlotClip(m), encoding: mEnc });
      }
      if (!cfg.label) continue;
      // Скрываем подпись целиком, если её точка вне ручного диапазона оси.
      // Текст внутри диапазона может свободно выходить за область построения.
      const labelTransform = [...transform];
      const range = state.style.axes.y.range;
      const yRef = vegaDatumRef(yEndEnc.field);
      if (timeRange?.start != null) labelTransform.push({ filter: `toNumber(toDate(${vegaDatumRef(x)})) >= ${timeRange.start}` });
      if (timeRange?.end != null) labelTransform.push({ filter: `toNumber(toDate(${vegaDatumRef(x)})) <= ${timeRange.end}` });
      for (const [key, op] of [["min", ">="], ["max", "<="]]) {
        const bound = range[key];
        if (bound != null && bound !== "" && Number.isFinite(+bound)) {
          labelTransform.push({ filter: `${yRef} ${op} ${+bound}` });
        }
      }
      const custom = seriesValues.length === 1
        ? cfg.labelOverrides?.find(entry => entry.series === seriesValues[0])
        : null;
      if (em.showName) {
        const mk = textMark(state.style.text.endName, isLeft, r + (em.name.dx || 0), em.name.dy || 0);
        const name = custom?.name ? JSON.stringify(custom.name) : series ? vegaDatumRef(series) : JSON.stringify(y);
        layers.push({
          transform: [...labelTransform, valueLabelFmtTransform(name)],
          mark: mk,
          encoding: { ...enc, text: valueLabelTextEnc() }
        });
      }
      if (em.showValue) {
        const mk = textMark(state.style.text.endValue, isLeft, r + (em.value.dx || 0), em.value.dy || 0);
        const valExpr = stackedArea ? vegaDatumRef("__stk1") : vegaDatumRef(y);
        const value = custom?.value ? JSON.stringify(custom.value) : vegaFormatNumberExpr(valExpr, endLabelNumberFormat());
        layers.push({
          transform: [...labelTransform, valueLabelFmtTransform(value)],
          mark: mk,
          encoding: { ...enc, text: valueLabelTextEnc() }
        });
      }
    }
    return layers;
  }

  const MIN_CHART_HEIGHT = 80;

  function ensurePadding(){
    const base = defaultState().style.padding;
    state.style.padding = mergePadding(base, state.style.padding);
    return state.style.padding;
  }
  function plotInsetPx(){
    const pi = ensurePadding().plot || {};
    return {
      top: Math.max(0, +(pi.top || 0)),
      right: Math.max(0, +(pi.right || 0)),
      bottom: Math.max(0, +(pi.bottom || 0)),
      left: Math.max(0, +(pi.left || 0))
    };
  }
  function plotChartSlot(outer){
    const ins = plotInsetPx();
    return {
      x: outer.x + ins.left,
      y: outer.y + ins.top,
      w: Math.max(MIN_CHART_WIDTH, outer.w - ins.left - ins.right),
      h: Math.max(MIN_CHART_HEIGHT, outer.h - ins.top - ins.bottom)
    };
  }
  function measurePlotVizSize(){
    const viz = document.getElementById("viz");
    const plot = document.getElementById("chromePlot");
    if (viz) {
      const w = Math.round(viz.clientWidth);
      const h = Math.round(viz.clientHeight);
      if (w >= MIN_CHART_WIDTH && h >= MIN_CHART_HEIGHT) return { w, h };
    }
    if (plot) {
      const ins = plotInsetPx();
      return {
        w: Math.max(MIN_CHART_WIDTH, Math.round(plot.clientWidth) - ins.left - ins.right),
        h: Math.max(MIN_CHART_HEIGHT, Math.round(plot.clientHeight) - ins.top - ins.bottom)
      };
    }
    return null;
  }

  function countLines(text){
    if (Array.isArray(text)) return text.length;
    return String(text).split(/\n/).length;
  }
  // Интерлиньяж: % от кегля или точное значение в px (по умолчанию 120%).
  function lineHeightPx(size, lh){
    const cfg = lh && typeof lh === "object" ? lh : { unit: "percent", value: 120 };
    const v = cfg.value != null ? +cfg.value : 100;
    if (cfg.unit === "px") return Math.max(1, v);
    return Math.max(1, size * (v / 100));
  }
  // Высота строчного блока — как в CSS-потоке превью: точная, без округления
  // вверх, иначе блоки под заголовком уезжают на доли пикселя.
  function lineBlock(fontSize, text, lh){
    return lineHeightPx(fontSize, lh) * countLines(text);
  }

  // Фактическая толщина начертания (число); bold — отдельный переключатель в UI.
  const tw = T => (T && T.weight != null ? T.weight : 400);
  const fs = i => (i ? "italic" : "normal");

  // Тип именно визуальной оси, включая перестановку осей и теплокарту.
  function axisField(which){
    const t = state.chartType, fx = state.fields.x, fy = state.fields.y;
    if (t === "pie") return null;
    let field, type;
    if (t === "heatmap") {
      field = which === "x" ? fx : heatmapYField(); type = "nominal";
    } else if (t === "point") {
      field = pointVisualXYFields()[which]; type = continuousFieldType(field);
    } else {
      const category = which === ((isBarH(t) || isLollipopH(t)) ? "y" : "x");
      field = category ? fx : fy;
      type = category ? categoryFieldType(field) : "quantitative";
    }
    return { field, type, quant: type === "quantitative" };
  }

  function axisCategories(field, rows = currentValues()){
    return [...new Set(rows.map(r => r[field]).filter(v => v != null && v !== ""))];
  }
  function numericAxisExtent(which, field, rows = currentValues()){
    let lo = 0, hi = 0;
    const stacked = which === valueAxisChannel() &&
      (isBarStack(state.chartType) || (state.chartType === "area" && seriesField()));
    if (stacked && isBarStackNorm(state.chartType)) return [0, 1];
    const groups = new Map();
    const dimensions = stacked ? facetFields() : [];
    for (const row of rows) {
      const value = Number(row[field]);
      if (row[field] == null || row[field] === "" || !Number.isFinite(value)) continue;
      if (stacked) {
        const category = row[state.fields.x];
        const key = dimensions.length ? JSON.stringify([category, ...dimensions.map(dim => row[dim])]) : category;
        const pair = groups.get(key) || [0, 0];
        pair[value < 0 ? 0 : 1] += value;
        groups.set(key, pair);
      } else { lo = Math.min(lo, value); hi = Math.max(hi, value); }
    }
    for (const pair of groups.values()) { lo = Math.min(lo, pair[0]); hi = Math.max(hi, pair[1]); }
    return [lo, hi];
  }
  // Удобные шаги разных порядков, включая 15, 150, 1500 и 60, 600, 6000.
  // Дробные кандидаты (например, 1.5) пропускаем: автоматический шаг остаётся целым.
  function niceIntegerStep(minimum){
    const raw = Math.max(1, minimum);
    const magnitude = 10 ** Math.floor(Math.log10(raw));
    for (const multiplier of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
      const step = multiplier * magnitude;
      if (Number.isInteger(step) && step >= raw) return step;
    }
    return 10 * magnitude;
  }
  const TIME_FORMAT_PRESETS = [
    ["auto", "Авто", ""],
    ["date", "Числовая дата", "%x"],
    ["iso", "Дата ISO", "%Y-%m-%d"],
    ["dayMonth", "День и месяц", "%-d %b"],
    ["monthYear", "Месяц и год", "%b %Y"],
    ["year", "Год", "%Y"],
    ["time", "Часы и минуты", "%H:%M"],
    ["dateTime", "Дата и время", "%x %H:%M"],
    ["custom", "Свой формат", ""]
  ];
  function axisHasDates(axis){
    return axis?.type === "temporal" || (axis?.type === "nominal" && isTemporal(axis.field));
  }
  const DAY_MS = 86400000;
  const MAX_AXIS_TICKS = 2000;
  function parseAxisDate(text){
    const raw = String(text ?? "").trim().replace(/[\u061c\u200e\u200f]/g, "");
    const local = dataFormats().dateInput.exec(raw)?.groups;
    if (!local && !/^\d{4}-/.test(raw)) return NaN;
    const iso = local
      ? `${local.year}-${local.month.padStart(2, "0")}-${local.day.padStart(2, "0")}${local.time ?? ""}`
      : raw;
    return Date.parse(CsvParser.normalizeDate(iso, true));
  }
  function timeAxisBounds(range){
    const start = parseAxisDate(range.start), end = parseAxisDate(range.end);
    const reversed = Number.isFinite(start) && Number.isFinite(end) && start >= end;
    return {
      start: !reversed && Number.isFinite(start) ? start : null,
      end: !reversed && Number.isFinite(end) ? end : null,
      invalidStart: Boolean(String(range.start ?? "").trim()) && !Number.isFinite(start),
      invalidEnd: Boolean(String(range.end ?? "").trim()) && !Number.isFinite(end),
      reversed
    };
  }
  function intervalDate(start, count, unit){
    const milliseconds = { s: 1000, min: 60000, h: 3600000, d: DAY_MS, w: 7 * DAY_MS };
    if (milliseconds[unit]) return start + count * milliseconds[unit];
    // Keep the original day when stepping by calendar months, clamping shorter months.
    const date = new Date(start);
    const day = date.getUTCDate();
    date.setUTCDate(1);
    date.setUTCMonth(date.getUTCMonth() + count * (unit === "y" ? 12 : 1) + 1);
    date.setUTCDate(0);
    date.setUTCDate(Math.min(day, date.getUTCDate()));
    return +date;
  }
  function readAxisTicks(text, temporal){
    const entries = String(text ?? "").split(/[;\r\n]+/).map(entry => entry.trim()).filter(Boolean);
    if (!entries.length) return { values: null };
    if (entries.length > MAX_AXIS_TICKS) return { error: "tooMany" };
    const values = [];
    for (const entry of entries) {
      const interval = temporal && /^(.+?)\s*\.\.\s*(.+?)\s*\/\s*(\d+)\s*(min|mo|[shdwy])$/i.exec(entry);
      if (interval) {
        const [, from, to, amount, unit] = interval;
        const start = parseAxisDate(from), end = parseAxisDate(to), step = Number(amount);
        if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || !Number.isSafeInteger(step) || step < 1)
          return { error: "invalid" };
        for (let i = 0; ; i++) {
          const value = intervalDate(start, i * step, unit.toLowerCase());
          if (!Number.isFinite(value) || value > end) break;
          if (values.length >= MAX_AXIS_TICKS) return { error: "tooMany" };
          values.push(value);
        }
      } else {
        const value = temporal ? parseAxisDate(entry) : CsvParser.normalizeNumber(entry, dataFormats().decimal);
        if (!Number.isFinite(value)) return { error: "invalid" };
        if (values.length >= MAX_AXIS_TICKS) return { error: "tooMany" };
        values.push(value);
      }
    }
    return { values: [...new Set(values)].sort((a, b) => a - b) };
  }
  function axisDateHasTime(value){ return /[ T]\d{2}:/.test(value); }
  function axisTimeFormat(labels, hasTime, step){
    const format = labels.timeFormat === "custom" ? labels.customTimeFormat
      : TIME_FORMAT_PRESETS.find(([key]) => key === labels.timeFormat)?.[2];
    if (typeof format === "string" && format.trim()) return format;
    if (hasTime) return step < 1000 ? "%x %H:%M:%S.%L" : "%x %H:%M:%S";
    return "%x";
  }
  function timeAxisTickLayout(which, field, labels, rows){
    const categories = axisCategories(field, rows);
    const dates = categories.map(v => Date.parse(v)).filter(Number.isFinite).sort((a,b) => a-b);
    if (!dates.length) return { axis: { values: [] } };
    const range = state.style.axes[which].range;
    const { start, end } = timeAxisBounds(range);
    const { values: manual } = readAxisTicks(labels.timeTicks, true);
    const hasTime = categories.some(axisDateHasTime)
      || (start !== null && axisDateHasTime(range.start)) || (end !== null && axisDateHasTime(range.end))
      || Boolean(manual && (axisDateHasTime(labels.timeTicks) || manual.some(value => value % DAY_MS !== 0)));
    const unit = hasTime ? 1 : DAY_MS;
    let first = start ?? Math.min(dates[0], manual?.[0] ?? Infinity);
    let last = end ?? Math.max(dates.at(-1), manual?.at(-1) ?? -Infinity);
    if (last <= first && (start !== null || end !== null || manual)) {
      if (end !== null) first = last - unit;
      else last = first + unit;
    }
    const divisions = Math.min(1000, Math.max(1, Math.round(+labels.divisions) || 5));
    let values;
    if (manual) {
      values = manual.filter(value => value >= first && value <= last);
    } else if (start !== null && end !== null) {
      // Distribute the ticks between fixed endpoints without generating fractional days.
      const ticks = Math.min(divisions, (last - first) / unit);
      values = Array.from({ length: ticks + 1 }, (_, i) => first + Math.round((last - first) / unit * i / ticks) * unit);
    } else {
      const step = Math.max(unit, Math.ceil((last - first) / divisions / unit) * unit);
      if (start !== null || (end === null && labels.anchor === "first")) last = first + divisions * step;
      else first = last - divisions * step;
      values = Array.from({ length: divisions + 1 }, (_, i) => first + i * step);
    }
    const step = Math.min(...values.slice(1).map((value, i) => value - values[i]));
    return { axis: { values, format: axisTimeFormat(labels, hasTime, step) },
      scale: { type: "utc", domain: [first, last], nice: false } };
  }
  function axisTickLayout(which, rows = currentValues()){
    const af = axisField(which);
    if (!af) return { axis: {} };
    const labels = state.style.axes[which].labels;
    if (af.type === "nominal") {
      const skip = Number.isFinite(+labels.skip) ? Math.max(0, Math.floor(+labels.skip)) : 0;
      const categories = axisCategories(af.field, rows);
      const axis = { values: categories.filter((_, i) => i % (skip + 1) === 0) };
      const layout = facetsEnabled() ? { axis, scale: { domain: categories } } : { axis };
      if (axisHasDates(af)) {
        layout.timeFormat = axisTimeFormat(labels, categories.some(axisDateHasTime));
        axis.labelExpr = `utcFormat(toDate(datum.value), ${JSON.stringify(layout.timeFormat)})`;
      }
      return layout;
    }
    if (af.type === "temporal") return timeAxisTickLayout(which, af.field, labels, rows);
    // Нормированная диаграмма: шаг задаётся в процентных пунктах (0…100).
    const factor = isBarStackNorm(state.chartType) && which === valueAxisChannel() ? 100 : 1;
    let [lo, hi] = numericAxisExtent(which, af.field, rows).map(v => v * factor);
    const range = state.style.axes[which].range;
    const hasMin = range.min != null && range.min !== "" && Number.isFinite(+range.min);
    const hasMax = range.max != null && range.max !== "" && Number.isFinite(+range.max);
    if (factor === 1) {
      for (const { value } of state.style.axes[which].referenceLines.custom) {
        if (!Number.isFinite(value)) continue;
        if (!hasMin) lo = Math.min(lo, value);
        if (!hasMax) hi = Math.max(hi, value);
      }
    }
    if (hasMin) lo = +range.min * factor;
    if (hasMax) hi = +range.max * factor;
    if (hi < lo) { if (hasMin && !hasMax) hi = lo + 5; else if (hasMax && !hasMin) lo = hi - 5; else [lo, hi] = [hi, lo]; }
    if (hi === lo) { if (hasMax && !hasMin) lo -= 5; else hi += 5; }
    const manual = Number.isFinite(+labels.numericStep) && +labels.numericStep > 0;
    let step = manual ? +labels.numericStep : niceIntegerStep((hi - lo) / 5);
    let start = Math.floor(lo / step) * step;
    // Округление нижней границы может потребовать следующего удобного шага.
    // Проверяем покрытие после каждого округления, сохраняя ровно пять отрезков.
    while (!manual && start + 5 * step < hi) {
      step = niceIntegerStep(step * (1 + 1e-12));
      start = Math.floor(lo / step) * step;
    }
    const end = manual ? Math.ceil(hi / step) * step : start + 5 * step;
    const domain = [hasMin || factor === 100 ? lo : start, hasMax || factor === 100 ? hi : end];
    const { values: requested } = readAxisTicks(labels.numericTicks, false);
    if (requested) {
      if (!hasMin && factor === 1) domain[0] = Math.min(domain[0], requested[0]);
      if (!hasMax && factor === 1) domain[1] = Math.max(domain[1], requested.at(-1));
      const values = requested.filter(value => value >= domain[0] && value <= domain[1]).map(value => value / factor);
      return { step, axis: { values }, scale: { domain: domain.map(v => v / factor), nice: false, zero: false } };
    }
    const first = Math.max(0, Math.ceil((domain[0] - start) / step - 1e-10));
    const last = Math.floor((domain[1] - start) / step + 1e-10);
    // Предохраняем редактор от миллионов линий при случайно слишком малом шаге.
    const count = last - first + 1;
    const stride = Math.max(1, Math.ceil(count / MAX_AXIS_TICKS));
    const values = [];
    for (let i = first; i <= last; i += stride) values.push(Number(((start + i * step) / factor).toPrecision(14)));
    return { step, axis: { values }, scale: { domain: domain.map(v => v / factor), nice: false, zero: false } };
  }

  // Расположение оси: X — снизу/сверху, Y — слева/справа (Vega orient).
  function axisOrient(which){
    const p = state.style.axes[which]?.position;
    if (which === "x") return p === "top" ? "top" : "bottom";
    return p === "right" ? "right" : "left";
  }
  function alignTickLabels(which, axis, number, percent, timeFormat){
    const { align, angle, padding } = state.style.axes[which].labels;
    if (!align || align === "auto" || axis.labels === false || !axisLabelsShow(which)) return;
    axis.labelAlign = align;
    axis.labelFlush = false;

    // Вдоль оси текст привязан к своей засечке. Поперёк оси сдвигаем
    // общую точку выравнивания внутри полосы самой широкой подписи.
    const radians = angle * Math.PI / 180;
    const direction = which === "y" ? Math.cos(radians) : Math.sin(radians);
    const outward = axis.orient === "left" || axis.orient === "top" ? -direction : direction;
    const shift = align === "center" ? Math.abs(outward) / 2 : align === "left" ? -outward : outward;
    if (shift < 1e-6 || !axis.values?.length || typeof vega === "undefined") return;

    const style = state.style.text["axisLabel" + which.toUpperCase()];
    const font = { font: chartFontFamily(style.font), fontSize: style.size, fontWeight: tw(style), fontStyle: fs(style.italic) };
    const args = number && numberFormatArgs(number, percent);
    const date = timeFormat && vega.timeFormatLocale(dataFormats().time).utcFormat(timeFormat);
    let width = 0;
    for (const value of axis.values) {
      const text = args ? formatChartNumber(value, ...args) : date ? date(new Date(value)) : String(value);
      width = Math.max(width, vega.textMetrics.width(font, text));
    }
    axis.labelPadding = +padding + shift * width;
  }
  function axisTitleGap(which){
    const g = state.style.axes[which]?.title?.gap;
    return g != null && g !== "" && !isNaN(+g) ? Math.max(0, +g) : 6;
  }
  function axisTitleAlign(which, angle){
    const raw = state.style.axes[which]?.title?.align;
    if (which === "x") return raw === "left" || raw === "right" ? raw : "center";
    if (raw === "top") return angle < 0 ? "right" : "left";
    if (raw === "bottom") return angle < 0 ? "left" : "right";
    return "center";
  }
  function axisTitlePlacement(which){
    if (which === "y") {
      const titleAlign = axisTitleAlign("y", axisOrient("y") === "left" ? -90 : 90);
      if (titleAlign === "center") return {};
      // Направление шкалы зависит от типа данных, поэтому привязываемся к краям области построения.
      const titleY = state.style.axes.y.title.align === "top" ? 0 : { expr: "height" };
      return { titleAlign, titleY };
    }
    const ttl = state.style.text.axisTitleX;
    const gap = axisTitleGap("x");
    const fs = ttl?.size || 12;
    const pos = state.style.axes.x?.position;
    const align = axisTitleAlign("x", 0);
    const anchor = align === "left" ? "start" : align === "right" ? "end" : "middle";
    const base = { titleAngle: 0, titleAlign: align, titleAnchor: anchor };
    if (pos === "top") return { ...base, titleBaseline: "bottom", titleY: -(fs + gap) };
    return base;
  }
  // Конфиг одной оси (x/y) из state.style.axes + оформление надписей.
  function axisConfig(which){
    const a = state.style.axes[which];
    const cap = which.toUpperCase();
    const lab = state.style.text["axisLabel" + cap];
    const ttl = state.style.text["axisTitle" + cap];
    const lineCol = withAlpha(a.line.color, a.line.opacity);
    const cfg = {
      orient: axisOrient(which),
      domain: a.line.show, domainColor: lineCol, domainWidth: a.line.width,
      ticks: a.ticks.show, tickColor: lineCol, tickWidth: a.ticks.width, tickSize: a.ticks.length,
      grid: axisGridShow(which), gridColor: withAlpha(a.grid.color, a.grid.opacity), gridWidth: a.grid.width,
      labels: axisLabelsShow(which), labelPadding: a.labels.padding, labelAngle: a.labels.angle,
      // 0 = без обрезки и «…»; область построения сжимается (autosize: fit), а не текст.
      labelLimit: 0,
      labelOverlap: false,
      labelColor: withAlpha(lab.color, lab.opacity), labelFont: chartFontFamily(lab.font), labelFontSize: lab.size,
      labelFontWeight: tw(lab), labelFontStyle: fs(lab.italic),
      titleColor: withAlpha(ttl.color, ttl.opacity), titleFont: chartFontFamily(ttl.font), titleFontSize: ttl.size,
      titleFontWeight: tw(ttl), titleFontStyle: fs(ttl.italic),
      titlePadding: axisTitleGap(which),
      ...axisTitlePlacement(which)
    };
    return cfg;
  }

  function axisStepObj(which){ return axisTickLayout(which).axis; }

  const REFERENCE_STATISTICS = [
    ["min", "Минимум", "Мин."], ["max", "Максимум", "Макс."],
    ["mean", "Среднее", "Сред."], ["median", "Медиана", "Мед."], ["zero", "Ноль", ""]
  ];
  function axisReferenceValues(axis, percent, rows){
    const observations = [];
    const totals = new Map();
    for (const row of rows) {
      const raw = row[axis.field];
      if (raw == null || String(raw).trim() === "") continue;
      const value = axis.type === "temporal" ? Date.parse(raw) : Number(raw);
      if (!Number.isFinite(value)) continue;
      const category = row[state.fields.x];
      observations.push({ category, value });
      if (percent) totals.set(category, (totals.get(category) ?? 0) + Math.abs(value));
    }
    return observations.map(({ category, value }) =>
      percent ? Math.abs(value) / (totals.get(category) || 1) : value
    );
  }
  function axisReferenceData(which, axis, domain, percent, rows = currentValues()){
    const selected = state.style.axes[which].referenceLines;
    const active = REFERENCE_STATISTICS.filter(([key]) => selected[key] && (key !== "zero" || axis.quant));
    const values = active.some(([key]) => key !== "zero") ? axisReferenceValues(axis, percent, rows).sort((a, b) => a - b) : [];
    const middle = Math.floor(values.length / 2);
    const statistics = {
      min: values[0],
      max: values.at(-1),
      mean: values.reduce((total, value) => total + value / values.length, 0),
      median: values.length % 2 ? values[middle] : values[middle - 1] / 2 + values[middle] / 2,
      zero: 0
    };
    const lines = new Map();
    const russian = new Intl.Locale(state.dataLocale).language === "ru";
    for (const [key, , name] of active) {
      const value = statistics[key];
      if ((key !== "zero" && !values.length) || !Number.isFinite(value) || value < domain[0] || value > domain[1]) continue;
      const position = value.toPrecision(14);
      const caption = russian ? name : tEn(name);
      const line = lines.get(position);
      if (!line) lines.set(position, { value, name: caption });
      else if (caption) line.name = [line.name, caption].filter(Boolean).join(" / ");
    }
    if (axis.quant) {
      for (const { value: input, label } of selected.custom) {
        if (!Number.isFinite(input)) continue;
        const value = percent ? input / 100 : input;
        if (value >= domain[0] && value <= domain[1]) lines.set(value.toPrecision(14), { value, label });
      }
    }
    return [...lines.values()].sort((a, b) => b.value - a.value);
  }
  function referenceAxisOffset(which, channel, percent){
    if (!channel) return 0;
    const axis = state.style.axes[which];
    const suffix = which.toUpperCase();
    let offset = axis.ticks.show ? axis.ticks.length : 0;
    if (axisLabelsShow(which) && channel.axis.values?.length) {
      const style = state.style.text[`axisLabel${suffix}`];
      const format = typeof vega === "undefined" || channel.type === "nominal" ? String
        : channel.type === "temporal" ? vega.timeFormatLocale(dataFormats().time).utcFormat(channel.axis.format)
          : value => formatChartNumber(value, ...numberFormatArgs(axisNumberFormat(which), percent));
      const angle = axis.labels.angle * Math.PI / 180;
      const measure = _measureCtx?.measureText
        ? label => measureSvgTextWidth(label, style)
        : label => label.length * style.size * 0.6;
      const width = Math.max(...channel.axis.values.map(value => measure(format(value))));
      const cos = Math.abs(Math.cos(angle)), sin = Math.abs(Math.sin(angle));
      offset += axis.labels.padding + (which === "x" ? sin * width + cos * style.size : cos * width + sin * style.size);
    }
    if (channel.title) offset += axisTitleGap(which) + state.style.text[`axisTitle${suffix}`].size;
    return Math.ceil(offset);
  }
  function referenceLabelPlacement(which, style, chartEncoding, percent, placement, position){
    const vertical = which === "x";
    const right = placement.startsWith("right");
    const top = placement.endsWith("Top");
    const bottom = placement.endsWith("Bottom");
    const side = !top && !bottom;
    const gap = 5;
    const alignLeft = (vertical || side) ? right : !right;
    const aboveAnchor = vertical ? bottom : top;
    const xOffset = !vertical && side && axisOrient("y") === (right ? "right" : "left")
      ? referenceAxisOffset("y", chartEncoding.y, percent) : 0;
    const verticalY = top ? gap : { expr: bottom ? `height - ${gap}` : "height / 2" };
    return {
      mark: {
        ...textMarkFromStyle(style),
        align: alignLeft ? "left" : "right",
        baseline: side ? "middle" : (aboveAnchor ? "bottom" : "top"),
        dx: (alignLeft ? 1 : -1) * (gap + xOffset),
        dy: vertical || side ? 0 : (top ? -gap : gap)
      },
      x: vertical ? position : { value: right ? "width" : 0 },
      y: vertical ? { value: verticalY } : position
    };
  }
  function referenceLineLayers(chartEncoding, rows){
    const rules = [], labels = [];
    for (const which of ["x", "y"]) {
      const axis = axisField(which);
      const settings = state.style.axes[which].referenceLines;
      if (!axis?.quant && axis?.type !== "temporal") continue;
      if (!(axis.quant && settings.custom.length) && !REFERENCE_STATISTICS.some(([key]) => settings[key])) continue;
      const channel = chartEncoding[which];
      if (!channel?.scale?.domain) continue;
      const percent = isBarStackNorm(state.chartType) && which === valueAxisChannel();
      const values = axisReferenceData(which, axis, channel.scale.domain, percent, rows);
      if (!values.length) continue;
      const data = { values };
      const vertical = which === "x";
      const other = vertical ? "y" : "x";
      const opacity = Number.isFinite(settings.opacity) ? Math.max(0, Math.min(1, settings.opacity)) : REFERENCE_LINE_OPACITY;
      // Vega-Lite объединяет настройки общих осей. Передаём ту же ось, что у данных.
      const position = { ...channel, field: "value", stack: null };
      rules.push({
        data,
        mark: { type: "rule", stroke: "#000000", opacity, clip: true },
        encoding: { [which]: position, [other]: { value: 0 }, [other + "2"]: { value: vertical ? "height" : "width" } }
      });
      if (!settings.showLabels) continue;

      const style = state.style.text[`referenceLabel${which.toUpperCase()}`];
      const number = axisNumberFormat(which);
      const format = axis.type === "temporal"
        ? `utcFormat(datum.value, ${JSON.stringify(channel.axis.format)})`
        : vegaFormatNumberExpr("datum.value", number, percent);
      const zero = number.preset === "auto" && !number.prefix && !number.suffix ? "'0'" : format;
      const { mark, x, y } = referenceLabelPlacement(which, style, chartEncoding, percent, settings.labelPosition, position);
      labels.push({
        data,
        transform: [{ calculate: `datum.label != null ? (datum.label || ${format}) : (datum.name ? datum.name + ' ' + ${format} : ${zero})`, as: "caption" }],
        mark,
        encoding: { x, y, text: { field: "caption", type: "nominal" } }
      });
    }
    return { rules, labels };
  }

  // Фон и рамка области построения — только view (внутренний холст Vega, без осей).
  // Рамку не рисуем отдельным rect-слоём: в layer value попадает в шкалы и наезжает на оси.
  function plotBorderPadding(){
    const pa = state.style.plotArea || plotAreaDefault();
    if (!pa.borderEnabled) return null;
    const sw = Math.max(0, pa.borderWidth != null ? pa.borderWidth : 1);
    if (sw <= 0) return null;
    const p = Math.ceil(sw / 2);
    return { top: p, right: p, bottom: p, left: p };
  }
  function plotAreaViewProps(){
    const pa = state.style.plotArea || plotAreaDefault();
    const view = { stroke: null };
    if (pa.fillEnabled) view.fill = withAlpha(pa.fillColor, pa.fillOpacity);
    if (pa.borderEnabled) {
      const sw = Math.max(0, pa.borderWidth != null ? pa.borderWidth : 1);
      if (sw > 0) {
        view.stroke = withAlpha(pa.borderColor, pa.borderOpacity);
        view.strokeWidth = sw;
      }
    }
    return view;
  }

  function configDef(){
    const numLocale = chartNumberFormatLocaleDef();
    return {
      font: SYSTEM_FONT,
      background: "transparent",
      locale: { number: numLocale, time: dataFormats().time },
      view: { stroke:null },
      axisX: axisConfig("x"),
      axisY: axisConfig("y"),
      legend: { disable: true }
    };
  }

  // Сдвиг текстов влево, чтобы их левый край совпадал с левым краем оси.
  let textShiftX = 0;
  // Текущие размеры ОБЛАСТИ ПОСТРОЕНИЯ. Подгоняются так, чтобы итоговое
  // изображение точно равнялось размеру файла (W×H) при фиксированных
  // полях, отступах текстов и шрифтах.
  let plotW = 0, plotH = 0;
  let chartLayerIndex = 0;
  let frameContentW = 0;   // ширина контента = W − левое поле − правое поле
  // Маркер легенды — вектор, а не символ ●/■: этих глифов нет в большинстве
  // шрифтов, и системная подмена давала в SVG другой размер, чем в превью и PNG.
  // Доли повторяют метрики прежних глифов, поэтому размер задаётся кеглем маркера.
  const LEGEND_MARKER_METRICS = {
    circle: { size: 0.430, cell: 0.604, mid: 0.284 },
    square: { size: 0.337, cell: 0.542, mid: 0.307 }
  };
  const LEGEND_MARKER_GAP_EM = 0.278;   // от маркера до подписи, доли кегля маркера
  const LEGEND_ITEM_GAP_EM = 1;         // между элементами, доли кегля подписи
  const MIN_CHART_WIDTH = 40;

  // Измеритель ширины текста для переноса по словам.
  const _measureCtx = document.createElement("canvas").getContext("2d");
  function wrapText(text, opts, maxWidth){
    const fam = opts.font || SYSTEM_FONT;
    const w = opts.weight != null ? opts.weight : (opts.bold ? boldWeightFor(fam) : regularWeightFor(fam));
    _measureCtx.font = `${opts.italic?"italic ":""}${w} ${opts.size}px ${opts.font || SYSTEM_FONT}`;
    const paras = Array.isArray(text)
      ? text.flatMap(t => String(t).split("\n"))
      : String(text).split("\n");
    const out = [];
    for (const para of paras) {
      const words = para.split(/ +/).filter(Boolean);
      if (!words.length) { out.push(""); continue; }
      let line = words[0];
      for (let i = 1; i < words.length; i++) {
        const test = line + " " + words[i];
        if (_measureCtx.measureText(test).width > maxWidth) { out.push(line); line = words[i]; }
        else line = test;
      }
      out.push(line);
    }
    return out.length === 1 ? out[0] : out;
  }

  function textAlignCss(align){
    return align === "center" ? "center" : align === "right" ? "right" : "left";
  }
  function chromeBlockFlexAlign(align){
    return align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start";
  }
  function chromeCssFont(T){
    const fam = chartFontFamily(T.font || DEFAULT_CHART_FONT);
    const w = T.weight != null ? T.weight : regularWeightFor(T.font || DEFAULT_CHART_FONT);
    return {
      fontFamily: fam + ", sans-serif",
      fontSize: (T.size || 12) + "px",
      fontWeight: String(w),
      fontStyle: T.italic ? "italic" : "normal",
      color: withAlpha(T.color, T.opacity),
      lineHeight: lineHeightPx(T.size || 12, T.lineHeight) + "px"
    };
  }
  // Восходящая и нисходящая части шрифта в пикселях — те же метрики, по которым
  // движок верстки строит строку в превью.
  function textStyleFontMetrics(T){
    const fam = chartFontFamily(T.font || DEFAULT_CHART_FONT);
    const w = T.weight != null ? T.weight : regularWeightFor(T.font || DEFAULT_CHART_FONT);
    _measureCtx.font = `${T.italic ? "italic " : ""}${w} ${T.size || 12}px "${fam}", sans-serif`;
    const m = _measureCtx.measureText("Hxg");
    const a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent;
    if (!isFinite(a) || !isFinite(d) || a <= 0) return null;
    return { ascent: a, descent: d };
  }
  // Базовая линия первой строки текстового блока относительно его верха.
  // В превью её ставит CSS: полуинтерлиньяж (округляется вниз) плюс восходящая
  // часть шрифта. Кегль здесь не годится — на нём экспорт уезжал вниз на 1–6 px.
  function firstBaselineY(T, padTop){
    const top = Math.max(0, padTop || 0);
    const m = textStyleFontMetrics(T);
    if (!m) return top + (T.size || 12);
    const lead = lineHeightPx(T.size || 12, T.lineHeight) - (m.ascent + m.descent);
    return top + m.ascent + Math.floor(lead / 2);
  }
  function measureTextBlockHeight(text, T, maxWidth){
    const wrapped = wrapText(text, { font: T.font, size: T.size, weight: tw(T), bold: T.bold, italic: T.italic }, maxWidth);
    return lineBlock(T.size || 12, wrapped, T.lineHeight);
  }
  function setChromeBlock(el, html, padTop, padBottom, T){
    if (!el) return 0;
    if (!html) {
      el.hidden = true;
      el.innerHTML = "";
      el.style.paddingTop = el.style.paddingBottom = "";
      return 0;
    }
    const css = chromeCssFont(T);
    el.hidden = false;
    el.style.textAlign = textAlignCss(T.align);
    el.style.paddingTop = Math.max(0, padTop || 0) + "px";
    el.style.paddingBottom = Math.max(0, padBottom || 0) + "px";
    Object.assign(el.style, css);
    el.innerHTML = `<div class="chart-chrome__inner">${html}</div>`;
    return (padTop || 0) + (padBottom || 0) + measureTextBlockHeight(
      el.querySelector(".chart-chrome__inner")?.innerText || html.replace(/<[^>]+>/g, " "),
      T, frameContentW
    );
  }
  function seriesLegendMarkerShape(){
    return state.style.legend?.markerShape === "circle" ? "circle" : "square";
  }
  function legendMarkerFontSizePx(T){
    const labelPx = T.size || 12;
    const raw = state.style.legend?.markerFontSize;
    if (raw == null || raw === "" || isNaN(+raw)) return labelPx;
    return Math.max(6, Math.min(72, +raw));
  }
  // Размеры маркера в пикселях: cell — место под сам маркер, gap — до подписи,
  // mid — подъём центра маркера над базовой линией строки.
  function legendMarkerGeom(T, shape){
    const px = legendMarkerFontSizePx(T);
    const m = LEGEND_MARKER_METRICS[shape === "circle" ? "circle" : "square"];
    const size = px * m.size;
    const cell = px * m.cell;
    const gap = px * LEGEND_MARKER_GAP_EM;
    return { px, size, cell, gap, inset: (cell - size) / 2, mid: px * m.mid, advance: cell + gap };
  }
  function setLegendMeasureFont(T){
    const fam = chartFontFamily(T.font || DEFAULT_CHART_FONT);
    _measureCtx.font = `${T.italic ? "italic " : ""}${tw(T)} ${T.size || 12}px ${fam}, sans-serif`;
  }
  function seriesLegendItems(series){
    const shape = seriesLegendMarkerShape();
    const T = state.style.text.legendLabel;
    const labelColor = withAlpha(T.color, T.opacity);
    const vals = seriesOrder(series);
    return vals.map(v => ({
      shape,
      name: String(v),
      markerColor: seriesColorForValue(series, v),
      labelColor
    }));
  }
  function measureLegendItemWidth(item, T){
    setLegendMeasureFont(T);
    return legendMarkerGeom(T, item.shape).advance + _measureCtx.measureText(item.name).width;
  }
  function measureLegendSepWidth(T){
    return (T.size || 12) * LEGEND_ITEM_GAP_EM;
  }
  function wrapSeriesLegendItemLines(items, T, maxWidth){
    if (!items.length) return [];
    const lines = [[]];
    let lineW = 0;
    for (const item of items) {
      const itemW = measureLegendItemWidth(item, T);
      const row = lines[lines.length - 1];
      const sepW = row.length ? measureLegendSepWidth(T) : 0;
      if (row.length && lineW + sepW + itemW > maxWidth) {
        lines.push([]);
        lineW = 0;
      }
      const line = lines[lines.length - 1];
      const sep = line.length > 0;
      if (sep) lineW += measureLegendSepWidth(T);
      line.push({ item, sep });
      lineW += itemW;
    }
    return lines;
  }
  function measureSeriesLegendBlockHeight(series, T, maxWidth){
    const lines = wrapSeriesLegendItemLines(seriesLegendItems(series), T, maxWidth);
    if (!lines.length) return 0;
    return lineBlock(T.size || 12, lines, T.lineHeight);
  }
  function measureLegendLineWidth(lineEntries, T){
    let w = 0;
    for (const e of lineEntries) {
      if (e.sep) w += measureLegendSepWidth(T);
      w += measureLegendItemWidth(e.item, T);
    }
    return w;
  }
  function legendItemHtml(item, T){
    const mc = escHtml(item.markerColor);
    const lc = escHtml(item.labelColor);
    const g = legendMarkerGeom(T, item.shape);
    // Маркер вынесен из потока: высота строки легенды в превью и в экспорте
    // должна зависеть только от кегля подписи.
    const marker = `<span class="legend-marker-slot" style="width:${g.advance}px;">`
      + `<span class="legend-marker" style="width:${g.size}px;height:${g.size}px;`
      + `left:${g.inset}px;bottom:${g.mid - g.size / 2}px;background:${mc};`
      + `border-radius:${item.shape === "circle" ? "50%" : "0"};"></span></span>`;
    return `<span class="chart-legend-item">${marker}`
      + `<span style="color:${lc};">${escHtml(item.name)}</span></span>`;
  }
  function typographicSeriesLegendHtml(){
    const series = seriesField();
    if (!series || !state.style.showLegend) return "";
    const T = state.style.text.legendLabel;
    const items = seriesLegendItems(series);
    if (!items.length) return "";
    const lines = wrapSeriesLegendItemLines(items, T, frameContentW);
    const html = lines.map(line => {
      const inner = line.map(e => {
        const sep = e.sep
          ? `<span class="legend-gap" style="width:${measureLegendSepWidth(T)}px;"></span>` : "";
        return sep + legendItemHtml(e.item, T);
      }).join("");
      return `<div class="chart-legend-line">${inner}</div>`;
    }).join("");
    return `<div class="chart-legend-body">${html}</div>`;
  }
  function escHtml(s){
    return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
  function heatmapGradientCss(valField){
    const stopsCss = heatmapLegendStops(valField)
      .map(s => `${s.color} ${(s.off * 100).toFixed(2)}%`).join(", ");
    return `linear-gradient(to right, ${stopsCss})`;
  }
  function typographicHeatmapLegendHtml(){
    if (!isHeatmap(state.chartType) || !state.style.showLegend) return "";
    const valField = heatmapValueField();
    const gradLen = Math.min(frameContentW, heatmapLegendGradientLength());
    const grad = heatmapGradientCss(valField);
    const { min, max } = heatmapScaleExtent(valField);
    const T = state.style.text.legendLabel;
    const blockW = `width:${gradLen}px;max-width:100%;`;
    const labels = `<span style="font-size:${T.size}px;color:${withAlpha(T.color, T.opacity)};">${escHtml(String(min))}</span>`
      + `<span style="flex:1;"></span>`
      + `<span style="font-size:${T.size}px;color:${withAlpha(T.color, T.opacity)};">${escHtml(String(max))}</span>`;
    return `<div class="chart-legend-typo" style="display:flex;flex-direction:column;align-items:${chromeBlockFlexAlign(T.align)};">`
      + `<div class="chart-legend-hm-gradient" style="${blockW}background:${grad};"></div>`
      + `<div style="display:flex;justify-content:space-between;margin-top:4px;${blockW}">${labels}</div></div>`;
  }
  function forceChartFrameReflow(){
    const frame = document.getElementById("chartFrame");
    if (frame) void frame.offsetHeight;
    for (const id of ["chromeTitle", "chromeSubtitle", "chromeLegend", "chromePlot", "chromeComment", "chromeFooter"]) {
      const el = document.getElementById(id);
      if (el) void el.offsetHeight;
    }
  }
  function frameInnerSize(){
    const p = ensurePadding();
    return {
      p,
      innerW: Math.max(MIN_CHART_WIDTH, state.size.width - p.chart.left - p.chart.right),
      innerH: Math.max(MIN_CHART_HEIGHT, state.size.height - p.chart.top - p.chart.bottom)
    };
  }
  function measurePlotAreaSize(){
    const { p, innerW } = frameInnerSize();
    frameContentW = innerW;
    const vizSize = measurePlotVizSize();
    const plot = document.getElementById("chromePlot");
    if (!plot) {
      const { innerH } = frameInnerSize();
      const chromeH = chromeHeights().total;
      const ins = plotInsetPx();
      return {
        plotW: Math.max(MIN_CHART_WIDTH, innerW - ins.left - ins.right),
        plotH: Math.max(MIN_CHART_HEIGHT, innerH - chromeH - ins.top - ins.bottom),
        p
      };
    }
    forceChartFrameReflow();
    if (vizSize) {
      return { plotW: vizSize.w, plotH: vizSize.h, p };
    }
    const cw = Math.round(plot.clientWidth);
    const ch = Math.round(plot.clientHeight);
    const ins = plotInsetPx();
    if (cw >= MIN_CHART_WIDTH && ch >= MIN_CHART_HEIGHT) {
      return {
        plotW: Math.max(MIN_CHART_WIDTH, cw - ins.left - ins.right),
        plotH: Math.max(MIN_CHART_HEIGHT, ch - ins.top - ins.bottom),
        p
      };
    }
    const { innerH } = frameInnerSize();
    const chromeH = chromeHeights().total;
    return {
      plotW: Math.max(MIN_CHART_WIDTH, (cw > 0 ? cw : innerW) - ins.left - ins.right),
      plotH: Math.max(MIN_CHART_HEIGHT, (ch > 0 ? ch : innerH - chromeH) - ins.top - ins.bottom),
      p
    };
  }
  function chromeHeights(){
    const p = ensurePadding(), tx = state.texts, T = state.style.text;
    const titleTxt = renderText(tx.title).trim();
    const subtitleTxt = renderText(tx.subtitle).trim();
    const commentTxt = renderText(tx.comment).trim();
    const footLines = [];
    const fc = renderText(tx.footerCopyright).trim();
    const fs = renderText(tx.footerSources).trim();
    if (fs) footLines.push(fs);
    if (fc) footLines.push(fc);
    let legend = 0;
    if (state.style.showLegend && (seriesField() || isHeatmap(state.chartType))) {
      const lp = p.legend;
      const lt = renderText(tx.legendTitle || "").trim();
      const hasLt = !!lt && (isHeatmap(state.chartType) ? state.style.heatmap?.legendTitleShow !== false : true);
      let bodyH = 0;
      if (isHeatmap(state.chartType)) {
        // Полоса градиента (14 px) + отступ (4 px) + строка подписей min/max.
        bodyH = 18 + lineHeightPx(T.legendLabel.size || 12, T.legendLabel.lineHeight);
      } else if (seriesField()) {
        bodyH = measureSeriesLegendBlockHeight(seriesField(), T.legendLabel, frameContentW);
      }
      if (hasLt) bodyH += measureTextBlockHeight(lt, T.legendTitle, frameContentW) + (lp.titleGap || 0);
      legend = (lp.top || 0) + bodyH + (lp.bottom || 0);
    }
    const title = titleTxt
      ? (p.title.top || 0) + measureTextBlockHeight(titleTxt, T.title, frameContentW) + (subtitleTxt ? (p.title.between || 0) : (p.title.bottom || 0))
      : 0;
    const subtitle = subtitleTxt
      ? (titleTxt ? 0 : (p.title.top || 0)) + measureTextBlockHeight(subtitleTxt, T.subtitle, frameContentW) + (p.title.bottom || 0)
      : 0;
    const comment = commentTxt
      ? (p.comment.top || 0) + measureTextBlockHeight(commentTxt, T.comment, frameContentW) + (p.comment.bottom || 0)
      : 0;
    const footer = footLines.length
      ? (p.footer.top || 0) + measureTextBlockHeight(footLines.length === 1 ? footLines[0] : footLines, T.footer, frameContentW) + (p.footer.bottom || 0)
      : 0;
    return { title, subtitle, legend, comment, footer,
      total: title + subtitle + legend + comment + footer };
  }
  function renderChartChrome(){
    // Measure the legend against this frame before it determines the plot height.
    frameContentW = frameInnerSize().innerW;
    const p = ensurePadding(), tx = state.texts, T = state.style.text;
    const titleTxt = renderText(tx.title).trim();
    const subtitleTxt = renderText(tx.subtitle).trim();
    const commentTxt = renderText(tx.comment).trim();
    const footLines = [];
    const fc = renderText(tx.footerCopyright).trim();
    const fs = renderText(tx.footerSources).trim();
    if (fs) footLines.push(fs);
    if (fc) footLines.push(fc);

    setChromeBlock($("#chromeTitle"), titleTxt ? escHtml(titleTxt).replace(/\n/g, "<br>") : "",
      p.title.top, subtitleTxt ? p.title.between : p.title.bottom, T.title);
    setChromeBlock($("#chromeSubtitle"), subtitleTxt ? escHtml(subtitleTxt).replace(/\n/g, "<br>") : "",
      titleTxt ? 0 : p.title.top, p.title.bottom, T.subtitle);

    const legEl = $("#chromeLegend");
    let legH = 0;
    if (state.style.showLegend && (seriesField() || isHeatmap(state.chartType))) {
      const lp = p.legend;
      const lt = renderText(tx.legendTitle || "").trim();
      const showLt = !!lt && (!isHeatmap(state.chartType) || state.style.heatmap?.legendTitleShow !== false);
      let inner = "";
      if (showLt) {
        const tCss = chromeCssFont(T.legendTitle);
        const titleGap = lp.titleGap || 0;
        inner += `<div class="chart-legend-title" style="font-family:${tCss.fontFamily};font-size:${tCss.fontSize};font-weight:${tCss.fontWeight};font-style:${tCss.fontStyle};color:${tCss.color};line-height:${tCss.lineHeight};text-align:${textAlignCss(T.legendTitle.align)};margin-bottom:${titleGap}px;">${escHtml(lt).replace(/\n/g,"<br>")}</div>`;
      }
      inner += isHeatmap(state.chartType) ? typographicHeatmapLegendHtml() : typographicSeriesLegendHtml();
      legEl.hidden = false;
      const lCss = chromeCssFont(T.legendLabel);
      legEl.style.textAlign = textAlignCss(T.legendLabel.align);
      legEl.style.paddingTop = (lp.top || 0) + "px";
      legEl.style.paddingBottom = (lp.bottom || 0) + "px";
      Object.assign(legEl.style, lCss);
      legEl.innerHTML = `<div class="chart-chrome__inner">${inner}</div>`;
      legH = (lp.top || 0) + (lp.bottom || 0);
      const probe = legEl.querySelector(".chart-chrome__inner");
      if (probe) legH += probe.offsetHeight;
    } else if (legEl) {
      legEl.hidden = true;
      legEl.innerHTML = "";
    }

    setChromeBlock($("#chromeComment"), commentTxt ? escHtml(commentTxt).replace(/\n/g, "<br>") : "",
      p.comment.top, p.comment.bottom, T.comment);
    const footHtml = footLines.length
      ? footLines.map(l => escHtml(l)).join("<br>")
      : "";
    setChromeBlock($("#chromeFooter"), footHtml, p.footer.top, p.footer.bottom, T.footer);

    const frame = $("#chartFrame");
    if (frame) {
      frame.style.width = state.size.width + "px";
      frame.style.height = state.size.height + "px";
      frame.style.background = withAlpha(state.style.backgroundColor, state.style.bgOpacity);
      frame.style.padding = `${p.chart.top}px ${p.chart.right}px ${p.chart.bottom}px ${p.chart.left}px`;
      frame.style.boxSizing = "border-box";
    }
    const plotEl = $("#chromePlot");
    if (frame) frame.classList.toggle("has-end-labels", hasEndLabels());
    const vizEl = document.getElementById("viz");
    if (plotEl) plotEl.style.padding = "";
    if (vizEl) {
      const pi = plotInsetPx();
      vizEl.style.left = pi.left + "px";
      vizEl.style.top = pi.top + "px";
      vizEl.style.right = pi.right + "px";
      vizEl.style.bottom = pi.bottom + "px";
      vizEl.style.width = "auto";
      vizEl.style.height = "auto";
    }
    return legH;
  }

  function buildSpec(cell){
    if (plotW <= 0 || plotH <= 0) {
      const m = measurePlotAreaSize();
      plotW = m.plotW;
      plotH = m.plotH;
    }

    if (isBarStack(state.chartType)) ensureStackedBarSeries();
    const series = seriesField();
    const stackOn = series && (isBarStack(state.chartType) || state.chartType === "area");
    const projLayers = pointProjectionLayers();
    const labelLayers = valueLabelLayers(cell?.rows);
    const chartLayer = {
      width: cell?.cellW ?? Math.max(MIN_CHART_WIDTH, plotW),
      height: cell?.cellH ?? Math.max(MIN_CHART_HEIGHT, plotH),
      data: { values: plotValues(cell?.rows) }
    };
    if (stackOn) chartLayer.transform = [seriesOrderIndexTransform(series)];
    const chartEncoding = encodingDef(cell);
    const chartMarks = isLollipop(state.chartType)
      ? lollipopChartLayers(chartEncoding)
      : [{ mark: markDef(), encoding: chartEncoding }];
    const references = referenceLineLayers(chartEncoding, cell?.rows);
    const borderPad = plotBorderPadding();
    const vlPad = outerValueLabelChartPadding();
    if (borderPad || vlPad) {
      chartLayer.padding = {
        top: Math.max(borderPad?.top || 0, vlPad?.top || 0),
        right: Math.max(borderPad?.right || 0, vlPad?.right || 0),
        bottom: Math.max(borderPad?.bottom || 0, vlPad?.bottom || 0),
        left: Math.max(borderPad?.left || 0, vlPad?.left || 0)
      };
    }
    const subLayers = [...[...projLayers, ...chartMarks, ...labelLayers].map(clipLayerMark),
      ...references.rules, ...references.labels, ...endMarkerLayers()];
    if (subLayers.length > 1) chartLayer.layer = subLayers;
    else {
      chartLayer.mark = subLayers[0].mark;
      chartLayer.encoding = subLayers[0].encoding;
    }
    chartLayer.view = { ...plotAreaViewProps(), ...(vlPad || hasEndLabels() ? { clip: false } : {}) };
    chartLayerIndex = 0;

    return {
      $schema: "https://vega.github.io/schema/vega-lite/v5.json",
      background: "transparent",
      padding: 0,
      // fit: оси с подписями вписываются в width×height за счёт сжатия области
      // построения, а не масштабирования всего холста (шрифты остаются заданными).
      autosize: { type: "fit", contains: "padding" },
      config: configDef(),
      ...chartLayer
    };
  }

  // Vega-Lite даёт одному axis один zindex и для сетки, и для линии оси.
  // После compile: сетка zindex 0 (под геометрией), остальное zindex 1 (поверх).
  function patchVegaAxesAboveMarks(vgSpec){
    const axes = vgSpec?.axes;
    if (!axes?.length) return;
    for (const ax of axes) {
      if (ax.grid && ax.domain === false && ax.labels === false) ax.zindex = 0;
      else if (ax.grid === false) ax.zindex = 1;
    }
  }
  function compileChartVegaSpec(cell){
    const vlSpec = buildSpec(cell);
    if (typeof vegaLite === "undefined" || !vegaLite.compile) return vlSpec;
    const out = vegaLite.compile(vlSpec);
    patchVegaAxesAboveMarks(out.spec);
    return out.spec;
  }

  /* ════════════════════════ РЕНДЕР ════════════════════════ */
  let renderTimer = null;
  let renderGen = 0;
  let plotResizeTimer = null;
  let plotResizeObserver = null;
  async function waitPlotSlotStable(maxMs = 400){
    const deadline = Date.now() + maxMs;
    let prevW = -1, prevH = -1;
    while (Date.now() < deadline) {
      forceChartFrameReflow();
      const size = measurePlotVizSize();
      const w = size?.w ?? 0;
      const h = size?.h ?? 0;
      if (w >= MIN_CHART_WIDTH && h >= MIN_CHART_HEIGHT && w === prevW && h === prevH) return;
      prevW = w;
      prevH = h;
      await nextFrames(1);
    }
  }
  async function fitPlotViewToSlot(){
    if (!currentView || facetsEnabled()) return false;
    const size = measurePlotVizSize();
    if (!size) return false;
    const { w, h } = size;
    if (w < MIN_CHART_WIDTH || h < MIN_CHART_HEIGHT) return false;
    if (Math.abs(w - plotW) <= 1 && Math.abs(h - plotH) <= 1
        && Math.abs(w - currentView.width()) <= 1 && Math.abs(h - currentView.height()) <= 1) return false;
    plotW = w;
    plotH = h;
    await currentView.width(w).height(h).run();
    return true;
  }
  function bindPlotResizeObserver(){
    const viz = document.getElementById("viz");
    if (!viz || typeof ResizeObserver === "undefined") return;
    if (plotResizeObserver) plotResizeObserver.disconnect();
    plotResizeObserver = new ResizeObserver(entries => {
      const box = entries[0]?.contentRect;
      if (!box || !currentView) return;
      const w = Math.round(box.width), h = Math.round(box.height);
      // The fixed-size facet grid is laid out together with the document on render.
      if (facetsEnabled()) return;
      if (w < MIN_CHART_WIDTH || h < MIN_CHART_HEIGHT) return;
      if (Math.abs(w - plotW) <= 1 && Math.abs(h - plotH) <= 1) return;
      plotW = w;
      plotH = h;
      clearTimeout(plotResizeTimer);
      plotResizeTimer = setTimeout(() => { fitPlotViewToSlot().catch(console.error); }, 80);
    });
    plotResizeObserver.observe(viz);
  }
  async function embedOnce(){
    const host = document.getElementById("viz");
    if (typeof vegaEmbed !== "function") {
      throw new Error(L("Не удалось загрузить Vega. Проверьте папку vendor рядом с index.html."));
    }
    await waitPlotSlotStable();
    if (currentView) currentView.finalize();
    currentView = null;
    host.replaceChildren();
    if (facetsEnabled()) {
      const { chart } = ensurePadding();
      const inset = plotInsetPx();
      const availableWidth = state.size.width - chart.left - chart.right - inset.left - inset.right;
      plotW = Math.min(host.clientWidth, availableWidth);
      plotH = host.clientHeight;
      currentView = createFacetView(host, plotW, plotH);
      return currentView;
    }
    const m = measurePlotAreaSize();
    plotW = m.plotW;
    plotH = m.plotH;
    const res = await vegaEmbed("#viz", compileChartVegaSpec(), { actions: false, renderer: "svg" });
    currentView = res.view;
    await waitPlotSlotStable(200);
    await fitPlotViewToSlot();
    return res.view;
  }

  // Имя семейства из CSS-значения ('PT Sans', sans-serif → PT Sans).
  function primaryFamily(fontCss){
    const s = String(fontCss || "").trim();
    const q = s.match(/^['"]([^'"]+)['"]/);
    if (q) return q[1];
    return s.split(",")[0].trim().replace(/^['"]|['"]$/g, "");
  }
  // Vega/SVG: одно имя семейства; полный CSS stack храним в state для UI и canvas.
  function chartFontFamily(fontCss){
    return primaryFamily(fontCss) || primaryFamily(SYSTEM_FONT) || "system-ui";
  }
  function fontLoadSpec(fam, size, weight, italic){
    return `${italic ? "italic " : ""}${weight} ${size}px ${fam}`;
  }
  function getFontProbe(){
    let el = document.getElementById("fontProbe");
    if (!el) {
      el = document.createElement("div");
      el.id = "fontProbe";
      el.setAttribute("aria-hidden", "true");
      Object.assign(el.style, {
        position: "fixed", left: "-99999px", top: "0", visibility: "hidden",
        whiteSpace: "nowrap", pointerEvents: "none"
      });
      document.body.appendChild(el);
    }
    return el;
  }
  function primeFontsInDOM(specs){
    const probe = getFontProbe();
    for (const s of specs) {
      probe.style.font = fontLoadSpec(s.fam, s.size, s.weight, s.italic);
      probe.textContent = "АаБбGg123";
      void probe.offsetWidth;
    }
  }
  function nextFrames(n = 1){
    return new Promise(resolve => {
      const step = () => { if (--n <= 0) resolve(); else requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  // Classic scripts can load the bundled faces on both HTTP and file://.
  const bundledFontRequests = new Map();
  function ensureBundledFontCss(famCss){
    if (isLocalFontFamily(famCss)) return Promise.resolve("");
    const name = primaryFamily(famCss);
    const manifest = globalThis.VizdataFontManifest;
    if (!manifest || !Object.hasOwn(manifest, name)) return Promise.resolve("");
    if (bundledFontRequests.has(name)) return bundledFontRequests.get(name);
    const pending = new Promise(resolve => {
      const script = document.createElement("script");
      script.src = "./assets/webfonts/" + manifest[name];
      const complete = () => {
        const css = globalThis.VizdataFontBundles?.[name] || "";
        if (css) {
          const style = document.createElement("style");
          style.textContent = css;
          document.head.appendChild(style);
        }
        script.remove();
        resolve(css);
      };
      script.onload = complete;
      script.onerror = complete;
      document.head.appendChild(script);
    });
    bundledFontRequests.set(name, pending);
    return pending;
  }
  function collectFontSpecs(){
    const out = [], seen = new Set();
    const add = (fam, size, weight, italic) => {
      const s = fontLoadSpec(fam, size, weight, italic);
      if (seen.has(s)) return;
      seen.add(s);
      out.push({ fam, size, weight, italic });
    };
    for (const k in state.style.text){
      const t = state.style.text[k]; if (!t) continue;
      const fam = t.font || SYSTEM_FONT, size = t.size || 12;
      add(fam, size, tw(t), !!t.italic);
    }
    return out;
  }
  async function loadFontSpecs(specs){
    if (!document.fonts?.load || !specs.length) return;
    await Promise.all(specs.map(s =>
      document.fonts.load(fontLoadSpec(s.fam, s.size, s.weight, s.italic)).catch(() => {})
    ));
  }
  async function waitFontSpecsReady(specs, ms = 4000){
    if (!document.fonts?.check || !specs.length) return;
    const deadline = Date.now() + ms;
    while (Date.now() < deadline) {
      await loadFontSpecs(specs);
      if (specs.every(s => document.fonts.check(fontLoadSpec(s.fam, s.size, s.weight, s.italic)))) return;
      await new Promise(r => setTimeout(r, 40));
    }
  }
  async function primeFontsAndWait(specs){
    const families = [...new Set(specs.map(s => s.fam))];
    await Promise.all(families.map(f => ensureBundledFontCss(f)));
    await loadFontSpecs(specs);
    primeFontsInDOM(specs);
    await waitFontSpecsReady(specs);
    await nextFrames(2);
  }
  async function preloadTextFonts(textKey){
    const t = state.style.text[textKey];
    if (!t) return;
    const fam = t.font || SYSTEM_FONT, size = t.size || 12;
    const specs = fontFacesFor(fam).map(f => ({ fam, size, weight: f.weight, italic: f.italic }));
    const cur = { weight: tw(t), italic: !!t.italic };
    if (!specs.some(s => s.weight === cur.weight && s.italic === cur.italic))
      specs.push({ fam, size, weight: cur.weight, italic: cur.italic });
    await primeFontsAndWait(specs);
  }
  async function ensureSpecFonts(){
    await primeFontsAndWait(collectFontSpecs());
  }

  function render(opts = {}){
    syncAxisTickControls();
    syncEndLabelControls();
    clearTimeout(renderTimer);
    const gen = ++renderGen;
    const delay = opts.immediate ? 0 : 90;
    const fontRefresh = !!opts.fontRefresh;
    const run = async () => {
      if (gen !== renderGen) return;
      // Hidden mobile editor has no measurable plot area.
      if (document.querySelector(".content")?.getClientRects().length === 0) return;
      try {
        applyDocGrid();
        await ensureSpecFonts();
        if (gen !== renderGen) return;
        if (fontRefresh && !facetsEnabled()) {
          await embedOnce();
          if (gen !== renderGen) return;
          await ensureSpecFonts();
          primeFontsInDOM(collectFontSpecs());
          await nextFrames(1);
        }
        textShiftX = 0;
        plotW = plotH = 0;
        renderChartChrome();
        await nextFrames(2);
        forceChartFrameReflow();
        if (gen !== renderGen) return;
        await embedOnce();
        if (!currentView) {
          setStatus(L("Недостаточно места для фасетов"));
          return;
        }
        // Финальная раскладка обвязки может изменить высоту слота — подгоняем view под него.
        renderChartChrome();
        if (gen !== renderGen) return;
        await waitPlotSlotStable(200);
        await fitPlotViewToSlot();
        bindPlotResizeObserver();
        setStatus(L("Готово · {type} · {w}×{h}", { type: labelType(), w: state.size.width, h: state.size.height }));
        applyDocGrid();
      } catch(e){ setStatus(L("Ошибка: ") + e.message); console.error(e); }
    };
    if (delay === 0) run();
    else renderTimer = setTimeout(run, delay);
  }
  function labelType(){
    const ru = {
      bar:"Столбчатая с группировкой", barStack:"Столбчатая с накоплением", barStackNorm:"Столбчатая нормированая",
      barh:"Брусковая с группировкой", barhStack:"Брусковая с накоплением", barhStackNorm:"Брусковая нормированная",
      line:"Линейный график",
      lineStepBefore:"Ступенчатый график (до значения)",
      lineStepAfter:"Ступенчатый график (после значения)",
      area:"Площадная с накоплением", point:"Точечная", heatmap:"Тепловая карта"
    }[state.chartType];
    return ru ? L(ru) : ru;
  }
  function setStatus(msg){ $("#status").textContent = msg; }

  /* ════════════════════════ ЭКСПОРТ ════════════════════════ */
  function downloadURL(url, name){
    const a = document.createElement("a"); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function downloadBlob(content, name, type){
    const url = URL.createObjectURL(new Blob([content], {type}));
    downloadURL(url, name); setTimeout(()=>URL.revokeObjectURL(url), 1500);
  }
  function chartFramePlotOffset(){
    const plot = document.getElementById("chromePlot");
    const frame = document.getElementById("chartFrame");
    if (!plot || !frame) return { x: 0, y: 0, w: plotW, h: plotH };
    return {
      x: plot.offsetLeft,
      y: plot.offsetTop,
      w: plot.offsetWidth || plotW,
      h: plot.offsetHeight || plotH
    };
  }
  function exportFrameLayout(){
    const p = ensurePadding();
    const W = state.size.width;
    const H = state.size.height;
    const contentX = p.chart.left;
    const contentW = Math.max(MIN_CHART_WIDTH, W - p.chart.left - p.chart.right);
    const innerH = Math.max(MIN_CHART_HEIGHT, H - p.chart.top - p.chart.bottom);
    frameContentW = contentW;
    const ch = chromeHeights();
    const tx = state.texts;
    const titleTxt = renderText(tx.title).trim();
    const subtitleTxt = renderText(tx.subtitle).trim();
    const commentTxt = renderText(tx.comment).trim();
    const fc = renderText(tx.footerCopyright).trim();
    const footerSrc = renderText(tx.footerSources).trim();
    const hasFooter = !!(fc || footerSrc);
    const hasLegend = state.style.showLegend && (seriesField() || isHeatmap(state.chartType));
    let y = p.chart.top;
    const blocks = {};
    if (titleTxt) {
      blocks.title = { x: contentX, y, w: contentW };
      y += ch.title;
    }
    if (subtitleTxt) {
      blocks.subtitle = { x: contentX, y, w: contentW };
      y += ch.subtitle;
    }
    if (hasLegend) {
      blocks.legend = { x: contentX, y, w: contentW };
      y += ch.legend;
    }
    const plotBlockH = Math.max(MIN_CHART_HEIGHT, innerH - (y - p.chart.top) - ch.comment - (hasFooter ? ch.footer : 0));
    blocks.plot = { x: contentX, y, w: contentW, h: plotBlockH };
    y += plotBlockH;
    if (commentTxt) {
      blocks.comment = { x: contentX, y, w: contentW };
      y += ch.comment;
    }
    if (hasFooter) {
      blocks.footer = { x: contentX, y, w: contentW };
    }
    return { W, H, p, contentX, contentW, blocks };
  }
  function flattenVegaSvgInner(chartSvg){
    const m = String(chartSvg || "").match(/<svg[^>]*>([\s\S]*)<\/svg>/i);
    return (m ? m[1] : chartSvg).trim();
  }
  function parseVegaSvgRoot(chartSvg, fallbackW, fallbackH){
    const tag = String(chartSvg || "").match(/<svg[^>]*>/i)?.[0] || "";
    const wM = tag.match(/\bwidth=["']([^"']+)["']/i);
    const hM = tag.match(/\bheight=["']([^"']+)["']/i);
    const vbM = tag.match(/viewBox=["']([^"']+)["']/i);
    const w = wM ? parseFloat(wM[1]) : fallbackW;
    const h = hM ? parseFloat(hM[1]) : fallbackH;
    const viewBox = vbM ? vbM[1] : `0 0 ${w} ${h}`;
    return {
      inner: flattenVegaSvgInner(chartSvg),
      w: isFinite(w) && w > 0 ? w : fallbackW,
      h: isFinite(h) && h > 0 ? h : fallbackH,
      viewBox
    };
  }
  function exportPlotSlotFromDom(){
    const plot = document.getElementById("chromePlot");
    const p = ensurePadding();
    const contentX = p.chart.left;
    const contentW = Math.max(MIN_CHART_WIDTH, state.size.width - p.chart.left - p.chart.right);
    if (!plot) {
      const outer = { x: contentX, y: p.chart.top, w: contentW, h: Math.max(MIN_CHART_HEIGHT, plotH || 200) };
      return plotChartSlot(outer);
    }
    const outer = {
      x: plot.offsetLeft,
      y: plot.offsetTop,
      w: Math.max(MIN_CHART_WIDTH, plot.clientWidth || plotW),
      h: Math.max(MIN_CHART_HEIGHT, plot.clientHeight || plotH)
    };
    return plotChartSlot(outer);
  }
  function chromeRectsForExport(){
    const frame = document.getElementById("chartFrame");
    if (!frame) return null;
    const fr = frame.getBoundingClientRect();
    const rel = id => {
      const el = document.getElementById(id);
      if (!el || el.hidden) return null;
      const r = el.getBoundingClientRect();
      return {
        x: Math.round((r.left - fr.left) * 100) / 100,
        y: Math.round((r.top - fr.top) * 100) / 100,
        w: Math.round(r.width * 100) / 100,
        h: Math.round(r.height * 100) / 100
      };
    };
    return {
      title: rel("chromeTitle"),
      subtitle: rel("chromeSubtitle"),
      legend: rel("chromeLegend"),
      plot: rel("chromePlot"),
      comment: rel("chromeComment"),
      footer: rel("chromeFooter")
    };
  }
  function measureVegaSvgBBox(chartSvg, plotW, plotH){
    const root = parseVegaSvgRoot(chartSvg, plotW, plotH);
    const NS = "http://www.w3.org/2000/svg";
    const probe = document.createElementNS(NS, "svg");
    probe.setAttribute("width", String(plotW));
    probe.setAttribute("height", String(plotH));
    probe.setAttribute("viewBox", root.viewBox);
    probe.setAttribute("xmlns", NS);
    probe.innerHTML = root.inner;
    probe.setAttribute("aria-hidden", "true");
    Object.assign(probe.style, {
      position: "fixed", left: "-99999px", top: "0",
      visibility: "hidden", pointerEvents: "none"
    });
    document.body.appendChild(probe);
    let box;
    try {
      box = probe.getBBox();
    } catch (e) {
      box = { x: 0, y: 0, width: plotW, height: plotH };
    }
    document.body.removeChild(probe);
    const pad = 1;
    return {
      x: box.x - pad,
      y: box.y - pad,
      w: Math.max(1, box.width + pad * 2),
      h: Math.max(1, box.height + pad * 2)
    };
  }
  function vegaPlotSvgFragment(chartSvg, plot){
    const slotW = Math.round(plot.w);
    const slotH = Math.round(plot.h);
    const root = parseVegaSvgRoot(chartSvg, slotW, slotH);
    const vb = root.viewBox || `0 0 ${slotW} ${slotH}`;
    const markup = `<svg class="chart-export-plot" xmlns="http://www.w3.org/2000/svg" `
      + `x="${plot.x}" y="${plot.y}" width="${slotW}" height="${slotH}" viewBox="${vb}" `
      + `preserveAspectRatio="xMidYMid meet" overflow="${hasEndLabels() ? "visible" : "hidden"}">${root.inner}</svg>`;
    return { defs: "", markup };
  }
  function escSvgText(s){
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function escSvgAttr(s){
    return escSvgText(s).replace(/"/g, "&quot;");
  }
  function svgNum(v){
    return Math.round((+v || 0) * 100) / 100;
  }
  function svgTextAnchor(align){
    return align === "center" ? "middle" : align === "right" ? "end" : "start";
  }
  function svgFontFamilyAttr(fontCss){
    return escSvgAttr(chartFontFamily(fontCss || DEFAULT_CHART_FONT));
  }
  function svgChromeTextLines(text, T, maxWidth){
    const raw = renderText(text).trim();
    if (!raw) return [];
    const wrapped = wrapText(raw, {
      font: T.font, size: T.size, weight: tw(T), bold: T.bold, italic: T.italic
    }, maxWidth);
    return Array.isArray(wrapped) ? wrapped : [wrapped];
  }
  function svgChromeTextBlock(x, y, width, text, T, padTop, padBottom){
    const lines = svgChromeTextLines(text, T, width);
    if (!lines.length) return "";
    const lh = lineHeightPx(T.size || 12, T.lineHeight);
    const size = T.size || 12;
    const anchor = svgTextAnchor(T.align);
    const tx = T.align === "center" ? x + width / 2 : T.align === "right" ? x + width : x;
    const y0 = y + firstBaselineY(T, padTop);
    const fam = svgFontFamilyAttr(T.font);
    const fill = escSvgAttr(withAlpha(T.color, T.opacity));
    const tspans = lines.map((line, i) =>
      `<tspan x="${tx}" ${i === 0 ? `y="${y0}"` : `dy="${lh}"`}>${escSvgText(line)}</tspan>`
    ).join("");
    return `<text class="chart-export-text" text-anchor="${anchor}" font-family="${fam}" font-size="${size}" font-weight="${tw(T)}" font-style="${fs(T.italic)}" fill="${fill}">${tspans}</text>`;
  }
  function measureSvgTextWidth(text, T){
    const fam = chartFontFamily(T.font || DEFAULT_CHART_FONT);
    const w = T.weight != null ? T.weight : (T.bold ? boldWeightFor(T.font) : regularWeightFor(T.font));
    _measureCtx.font = `${T.italic ? "italic " : ""}${w} ${T.size || 12}px ${fam}, sans-serif`;
    return _measureCtx.measureText(text).width;
  }
  function exportTypographicSeriesLegendSvg(x, y, width, padTop){
    const series = seriesField();
    if (!series || !state.style.showLegend) return "";
    const T = state.style.text.legendLabel;
    const items = seriesLegendItems(series);
    if (!items.length) return "";
    const lines = wrapSeriesLegendItemLines(items, T, width);
    const lh = lineHeightPx(T.size || 12, T.lineHeight);
    const size = T.size || 12;
    const fam = svgFontFamilyAttr(T.font);
    const y0 = y + firstBaselineY(T, padTop);
    let body = "";
    lines.forEach((lineEntries, li) => {
      const lineW = measureLegendLineWidth(lineEntries, T);
      let cx = x;
      if (T.align === "center") cx = x + Math.max(0, (width - lineW) / 2);
      else if (T.align === "right") cx = x + Math.max(0, width - lineW);
      const cy = y0 + li * lh;
      for (const e of lineEntries) {
        if (e.sep) cx += measureLegendSepWidth(T);
        const g = legendMarkerGeom(T, e.item.shape);
        body += svgLegendMarker(g, e.item.shape, cx, cy, e.item.markerColor);
        cx += g.advance;
        body += `<text class="chart-export-text" x="${svgNum(cx)}" y="${svgNum(cy)}" `
          + `fill="${escSvgAttr(e.item.labelColor)}">${escSvgText(e.item.name)}</text>`;
        setLegendMeasureFont(T);
        cx += _measureCtx.measureText(e.item.name).width;
      }
    });
    return `<g class="chart-legend-series" text-anchor="start" font-family="${fam}" `
      + `font-size="${size}" font-weight="${tw(T)}" font-style="${fs(T.italic)}">${body}</g>`;
  }
  function svgLegendMarker(g, shape, cx, cy, color){
    const fill = escSvgAttr(color);
    if (shape === "circle") {
      return `<circle class="chart-legend-marker" cx="${svgNum(cx + g.cell / 2)}" `
        + `cy="${svgNum(cy - g.mid)}" r="${svgNum(g.size / 2)}" fill="${fill}"/>`;
    }
    return `<rect class="chart-legend-marker" x="${svgNum(cx + g.inset)}" `
      + `y="${svgNum(cy - g.mid - g.size / 2)}" width="${svgNum(g.size)}" `
      + `height="${svgNum(g.size)}" fill="${fill}"/>`;
  }
  function exportHeatmapLegendSvg(x, y, width, padTop){
    if (!isHeatmap(state.chartType) || !state.style.showLegend) return "";
    const valField = heatmapValueField();
    const gradLen = Math.min(width, heatmapLegendGradientLength());
    const { min, max } = heatmapScaleExtent(valField);
    const T = state.style.text.legendLabel;
    const gradX = T.align === "center" ? x + (width - gradLen) / 2
      : T.align === "right" ? x + width - gradLen : x;
    const gradY = y + (padTop || 0);
    const gradId = "hmGradExport";
    const stopsSvg = heatmapLegendStops(valField).map(s =>
      `<stop offset="${(s.off * 100).toFixed(2)}%" stop-color="${escSvgAttr(s.color)}"/>`
    ).join("");
    const fam = svgFontFamilyAttr(T.font);
    const fill = escSvgAttr(withAlpha(T.color, T.opacity));
    let out = `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="0">${stopsSvg}</linearGradient></defs>`;
    out += `<rect x="${gradX}" y="${gradY}" width="${gradLen}" height="14" fill="url(#${gradId})"/>`;
    const ly = gradY + 18 + firstBaselineY(T, 0);
    out += `<text class="chart-export-text" x="${gradX}" y="${ly}" font-family="${fam}" font-size="${T.size || 11}" fill="${fill}">${escSvgText(String(min))}</text>`;
    out += `<text class="chart-export-text" x="${gradX + gradLen}" y="${ly}" text-anchor="end" font-family="${fam}" font-size="${T.size || 11}" fill="${fill}">${escSvgText(String(max))}</text>`;
    return out;
  }
  function exportChromeLegendSvg(block){
    if (!block) return "";
    const p = ensurePadding(), tx = state.texts, T = state.style.text;
    const lp = p.legend;
    const x = block.x, y = block.y, width = block.w;
    const lt = renderText(tx.legendTitle || "").trim();
    const showLt = !!lt && (!isHeatmap(state.chartType) || state.style.heatmap?.legendTitleShow !== false);
    let out = "";
    let bodyY = y + (lp.top || 0);
    if (showLt) {
      out += svgChromeTextBlock(x, y, width, lt, T.legendTitle, lp.top, 0);
      bodyY += measureTextBlockHeight(lt, T.legendTitle, width) + (lp.titleGap || 0);
    }
    out += isHeatmap(state.chartType)
      ? exportHeatmapLegendSvg(x, bodyY, width, 0)
      : exportTypographicSeriesLegendSvg(x, bodyY, width, 0);
    return out;
  }
  function buildExportChromeTextSvg(which, layout){
    const p = ensurePadding(), tx = state.texts, T = state.style.text;
    const b = (layout || exportFrameLayout()).blocks;
    const titleTxt = renderText(tx.title).trim();
    const subtitleTxt = renderText(tx.subtitle).trim();
    const commentTxt = renderText(tx.comment).trim();
    const footLines = [];
    const fc = renderText(tx.footerCopyright).trim();
    const footerSrc = renderText(tx.footerSources).trim();
    if (footerSrc) footLines.push(footerSrc);
    if (fc) footLines.push(fc);
    const footerTxt = footLines.length === 1 ? footLines[0] : footLines.join("\n");
    let svg = "";
    const top = which === "top" || which === "all";
    const bottom = which === "bottom" || which === "all";
    if (top && b.title && titleTxt) {
      svg += `<g id="chart-text-title">${svgChromeTextBlock(b.title.x, b.title.y, b.title.w, titleTxt, T.title,
        p.title.top, subtitleTxt ? p.title.between : p.title.bottom)}</g>`;
    }
    if (top && b.subtitle && subtitleTxt) {
      svg += `<g id="chart-text-subtitle">${svgChromeTextBlock(b.subtitle.x, b.subtitle.y, b.subtitle.w, subtitleTxt, T.subtitle,
        titleTxt ? 0 : p.title.top, p.title.bottom)}</g>`;
    }
    if (top && b.legend) {
      svg += `<g id="chart-legend">${exportChromeLegendSvg(b.legend)}</g>`;
    }
    if (bottom && b.comment && commentTxt) {
      svg += `<g id="chart-text-comment">${svgChromeTextBlock(b.comment.x, b.comment.y, b.comment.w, commentTxt, T.comment,
        p.comment.top, p.comment.bottom)}</g>`;
    }
    if (bottom && b.footer && footLines.length) {
      svg += `<g id="chart-text-footer">${svgChromeTextBlock(b.footer.x, b.footer.y, b.footer.w, footerTxt, T.footer,
        p.footer.top, p.footer.bottom)}</g>`;
    }
    return svg;
  }
  async function prepareExportLayout(){
    renderChartChrome();
    forceChartFrameReflow();
    await waitPlotSlotStable(200);
    // Только расчётная вёрстка: getBoundingClientRect() зависит от zoom/pan превью,
    // а заголовки экспортируются из blocks — иначе диаграмма «съезжает» относительно текста.
    const layout = exportFrameLayout();
    frameContentW = layout.contentW;
    const plotOuter = layout.blocks.plot;
    if (!plotOuter) throw new Error(L("нет области графика"));
    const plotInner = plotChartSlot(plotOuter);
    plotW = Math.round(plotInner.w);
    plotH = Math.round(plotInner.h);
    await ensureSpecFonts();
    layout.view = await embedOnce();
    if (!layout.view) throw new Error(L("Недостаточно места для фасетов"));
    layout.plotChart = facetsEnabled() ? { ...plotInner, w: plotW, h: plotH } : plotInner;
    return layout;
  }
  async function buildExportFrameSvg(existingLayout){
    const layout = existingLayout || await prepareExportLayout();
    const plotSlot = layout.plotChart || plotChartSlot(layout.blocks.plot);
    const { w, h } = docFrameSize();
    const chartSvg = await (layout.view || currentView).toSVG();
    const chromeTop = buildExportChromeTextSvg("top", layout);
    const chromeBottom = buildExportChromeTextSvg("bottom", layout);
    const plotPart = vegaPlotSvgFragment(chartSvg, plotSlot);
    const bg = escSvgAttr(withAlpha(state.style.backgroundColor, state.style.bgOpacity));
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" `
      + `width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">`
      + (plotPart.defs ? `<defs>${plotPart.defs}</defs>` : "")
      + `<rect width="${w}" height="${h}" fill="${bg}"/>`
      + chromeTop
      + plotPart.markup
      + chromeBottom
      + `</svg>`;
  }
  // Export our generated SVG without requiring an importer to implement nested
  // viewports, CSS font loading or rgba() paint. Work on a detached document.
  function svgPlotPlacement(x, y, width, height, viewBox){
    const [vx, vy, vw, vh] = viewBox;
    const scale = Math.min(width / vw, height / vh); // xMidYMid meet
    return {
      x: x + (width - vw * scale) / 2 - vx * scale,
      y: y + (height - vh * scale) / 2 - vy * scale,
      scale
    };
  }
  function simplifySvgPaint(el, attr){
    const value = el.getAttribute(attr);
    if (!value) return;
    const rgba = value === "transparent" ? [0, 0, 0, 0]
      : value.match(/^rgba?\(([^)]+)\)$/i)?.[1].split(",").map(Number);
    if (!rgba || rgba.length < 3 || !rgba.every(Number.isFinite)) return;
    const [r, g, b, alpha = 1] = rgba;
    const hex = [r, g, b].map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
    el.setAttribute(attr, "#" + hex);
    if (alpha < 1) {
      const key = attr === "stop-color" ? "stop-opacity" : attr + "-opacity";
      el.setAttribute(key, alpha * Number(el.getAttribute(key) ?? 1));
    }
  }
  function simplifySvgLines(text){
    // Both Vega and the document header/footer use one tspan per line.
    let x = Number(text.getAttribute("x")), y = Number(text.getAttribute("y"));
    for (const span of text.children) {
      if (span.hasAttribute("x")) x = Number(span.getAttribute("x"));
      if (span.hasAttribute("y")) y = Number(span.getAttribute("y"));
      x += Number(span.getAttribute("dx"));
      y += Number(span.getAttribute("dy"));
      const line = text.cloneNode(false);
      line.setAttribute("x", x);
      line.setAttribute("y", y);
      line.textContent = span.textContent;
      text.before(line);
    }
    text.remove();
  }
  function simplifyExportSvg(svg){
    const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
    const root = doc.documentElement;
    const plot = root.querySelector("svg.chart-export-plot");
    if (!plot || doc.querySelector("parsererror")) throw new Error(L("Не удалось упростить SVG"));
    const make = tag => doc.createElementNS(root.namespaceURI, tag);
    const [x, y, w, h] = ["x","y","width","height"].map(key => Number(plot.getAttribute(key)));
    const box = plot.getAttribute("viewBox").trim().split(/[\s,]+/).map(Number);
    const pos = svgPlotPlacement(x, y, w, h, box);
    const frame = make("g");
    frame.id = "chart-plot";
    if (plot.getAttribute("overflow") === "hidden") {
      const defs = make("defs"), clip = make("clipPath"), rect = make("rect");
      clip.id = "chart-plot-clip";
      for (const key of ["x","y","width","height"]) rect.setAttribute(key, plot.getAttribute(key));
      clip.append(rect);
      defs.append(clip);
      root.prepend(defs);
      frame.setAttribute("clip-path", "url(#chart-plot-clip)");
    }
    frame.append(...plot.childNodes);
    plot.replaceWith(frame);
    for (const text of root.querySelectorAll("text")) {
      if (text.firstElementChild?.localName === "tspan") simplifySvgLines(text);
    }
    for (const stop of root.querySelectorAll("stop")) simplifySvgPaint(stop, "stop-color");

    const identity = new DOMMatrix();
    const plotMatrix = identity.translate(pos.x, pos.y).scale(pos.scale);
    const inherited = ["fill", "stroke", "stroke-width", "stroke-miterlimit", "text-anchor",
      "font-family", "font-size", "font-style", "font-weight"];
    let facet = 0;
    function visit(el, parentMatrix){
      const tag = el.localName;
      if (tag === "defs") return;
      if (el.getAttribute("display") === "none" || (tag === "path" && !el.getAttribute("d"))) {
        el.remove();
        return;
      }
      const transform = el.transform?.baseVal.consolidate();
      const m = transform ? parentMatrix.multiply(transform.matrix) : parentMatrix;
      el.removeAttribute("transform");
      if (el.classList.contains("role-scope")) el.id = "chart-facet-" + (++facet);
      for (const attr of ["class", "role", "aria-roledescription", "aria-hidden", "pointer-events"]) {
        el.removeAttribute(attr);
      }
      const group = tag === "g";
      // Clip paths use the local coordinates of the element referencing them.
      const keepTransform = el.hasAttribute("clip-path");
      if (group) {
        for (const name of inherited) {
          if (!el.hasAttribute(name)) continue;
          for (const child of el.children) {
            if (child.localName !== "defs" && !child.hasAttribute(name)) child.setAttribute(name, el.getAttribute(name));
          }
          el.removeAttribute(name);
        }
        const next = el === frame ? plotMatrix : keepTransform ? identity : m;
        for (const child of [...el.children]) visit(child, next);
        if (!el.childElementCount) { el.remove(); return; }
        if (!el.hasAttributes() && el.childElementCount === 1) el.replaceWith(el.firstElementChild);
        if (!keepTransform) return;
      } else {
        if (tag === "path" && el.getAttribute("fill") === "none" && !el.hasAttribute("stroke")) {
          el.remove();
          return;
        }
        simplifySvgPaint(el, "fill");
        simplifySvgPaint(el, "stroke");
      }
      if (m.isIdentity) return;
      if (m.a === 1 && m.b === 0 && m.c === 0 && m.d === 1) {
        const shift = (key, delta) => el.setAttribute(key, Number(el.getAttribute(key)) + delta);
        if (!keepTransform && tag === "line") {
          shift("x1", m.e); shift("y1", m.f); shift("x2", m.e); shift("y2", m.f);
        } else if (!keepTransform && (tag === "text" || tag === "rect")) {
          shift("x", m.e); shift("y", m.f);
        } else if (!keepTransform && tag === "circle") {
          shift("cx", m.e); shift("cy", m.f);
        } else {
          el.setAttribute("transform", `translate(${m.e} ${m.f})`);
        }
      } else {
        el.setAttribute("transform", `matrix(${[m.a,m.b,m.c,m.d,m.e,m.f].join(" ")})`);
      }
    }
    for (const child of [...root.children]) visit(child, identity);
    return new XMLSerializer().serializeToString(root);
  }
  function loadImageFromUrl(url){
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("image load"));
      img.src = url;
    });
  }
  function canvasSetTextStyle(ctx, T){
    const fam = chartFontFamily(T.font || DEFAULT_CHART_FONT);
    ctx.font = `${T.italic ? "italic " : ""}${tw(T)} ${T.size || 12}px "${fam}", sans-serif`;
    ctx.fillStyle = withAlpha(T.color, T.opacity);
    ctx.textBaseline = "alphabetic";
  }
  function canvasTextBlock(ctx, x, y, width, text, T, padTop){
    const lines = svgChromeTextLines(text, T, width);
    if (!lines.length) return;
    const lh = lineHeightPx(T.size || 12, T.lineHeight);
    canvasSetTextStyle(ctx, T);
    ctx.textAlign = T.align === "center" ? "center" : T.align === "right" ? "right" : "left";
    const tx = T.align === "center" ? x + width / 2 : T.align === "right" ? x + width : x;
    let ty = y + firstBaselineY(T, padTop);
    lines.forEach(line => {
      ctx.fillText(line, tx, ty);
      ty += lh;
    });
  }
  function canvasLegendMarker(ctx, g, shape, cx, cy, color){
    ctx.fillStyle = color;
    if (shape === "circle") {
      ctx.beginPath();
      ctx.arc(cx + g.cell / 2, cy - g.mid, g.size / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.fillRect(cx + g.inset, cy - g.mid - g.size / 2, g.size, g.size);
  }
  function canvasTypographicSeriesLegend(ctx, x, y, width, padTop){
    const series = seriesField();
    if (!series || !state.style.showLegend) return;
    const T = state.style.text.legendLabel;
    const items = seriesLegendItems(series);
    if (!items.length) return;
    const lines = wrapSeriesLegendItemLines(items, T, width);
    const lh = lineHeightPx(T.size || 12, T.lineHeight);
    const y0 = y + firstBaselineY(T, padTop);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    lines.forEach((lineEntries, li) => {
      const lineW = measureLegendLineWidth(lineEntries, T);
      let cx = x;
      if (T.align === "center") cx = x + Math.max(0, (width - lineW) / 2);
      else if (T.align === "right") cx = x + Math.max(0, width - lineW);
      const cy = y0 + li * lh;
      setLegendMeasureFont(T);
      ctx.font = _measureCtx.font;
      for (const e of lineEntries) {
        if (e.sep) cx += measureLegendSepWidth(T);
        const g = legendMarkerGeom(T, e.item.shape);
        canvasLegendMarker(ctx, g, e.item.shape, cx, cy, e.item.markerColor);
        cx += g.advance;
        ctx.fillStyle = e.item.labelColor;
        ctx.fillText(e.item.name, cx, cy);
        cx += ctx.measureText(e.item.name).width;
      }
    });
  }
  function canvasHeatmapLegend(ctx, x, y, width, padTop){
    if (!isHeatmap(state.chartType) || !state.style.showLegend) return;
    const valField = heatmapValueField();
    const gradLen = Math.min(width, heatmapLegendGradientLength());
    const { min, max } = heatmapScaleExtent(valField);
    const T = state.style.text.legendLabel;
    const gradX = T.align === "center" ? x + (width - gradLen) / 2
      : T.align === "right" ? x + width - gradLen : x;
    const gradY = y + (padTop || 0);
    const g = ctx.createLinearGradient(gradX, gradY, gradX + gradLen, gradY);
    heatmapLegendStops(valField).forEach(s => g.addColorStop(s.off, s.color));
    ctx.fillStyle = g;
    ctx.fillRect(gradX, gradY, gradLen, 14);
    canvasSetTextStyle(ctx, T);
    const ly = gradY + 18 + firstBaselineY(T, 0);
    ctx.textAlign = "left";
    ctx.fillText(String(min), gradX, ly);
    ctx.textAlign = "right";
    ctx.fillText(String(max), gradX + gradLen, ly);
  }
  function canvasChromeLegend(ctx, block){
    if (!block) return;
    const p = ensurePadding(), tx = state.texts, T = state.style.text;
    const lp = p.legend;
    const x = block.x, y = block.y, width = block.w;
    const lt = renderText(tx.legendTitle || "").trim();
    const showLt = !!lt && (!isHeatmap(state.chartType) || state.style.heatmap?.legendTitleShow !== false);
    let bodyY = y + (lp.top || 0);
    if (showLt) {
      canvasTextBlock(ctx, x, y, width, lt, T.legendTitle, lp.top);
      bodyY += measureTextBlockHeight(lt, T.legendTitle, width) + (lp.titleGap || 0);
    }
    if (isHeatmap(state.chartType)) canvasHeatmapLegend(ctx, x, bodyY, width, 0);
    else canvasTypographicSeriesLegend(ctx, x, bodyY, width, 0);
  }
  function drawExportChromeOnCanvas(ctx, layout){
    const p = ensurePadding(), tx = state.texts, T = state.style.text;
    const b = layout.blocks;
    const titleTxt = renderText(tx.title).trim();
    const subtitleTxt = renderText(tx.subtitle).trim();
    const commentTxt = renderText(tx.comment).trim();
    const footLines = [];
    const fc = renderText(tx.footerCopyright).trim();
    const footerSrc = renderText(tx.footerSources).trim();
    if (footerSrc) footLines.push(footerSrc);
    if (fc) footLines.push(fc);
    const footerTxt = footLines.length === 1 ? footLines[0] : footLines.join("\n");
    if (b.title && titleTxt) {
      canvasTextBlock(ctx, b.title.x, b.title.y, b.title.w, titleTxt, T.title, p.title.top);
    }
    if (b.subtitle && subtitleTxt) {
      const subTop = titleTxt ? 0 : p.title.top;
      canvasTextBlock(ctx, b.subtitle.x, b.subtitle.y, b.subtitle.w, subtitleTxt, T.subtitle, subTop);
    }
    if (b.legend) canvasChromeLegend(ctx, b.legend);
    if (b.comment && commentTxt) {
      canvasTextBlock(ctx, b.comment.x, b.comment.y, b.comment.w, commentTxt, T.comment, p.comment.top);
    }
    if (b.footer && footLines.length) {
      canvasTextBlock(ctx, b.footer.x, b.footer.y, b.footer.w, footerTxt, T.footer, p.footer.top);
    }
  }
  async function rasterizeChartToPng(scale){
    const layout = await prepareExportLayout();
    const plot = layout.plotChart || plotChartSlot(layout.blocks.plot);
    if (!plot) throw new Error(L("нет области графика"));
    await ensureSpecFonts();
    await document.fonts.ready;
    setStatus(L("PNG {n}×: график…", { n: scale }));
    if (hasEndLabels()) {
      // Растрируем весь документ: отдельный PNG от Vega уже обрезан слотом графика.
      const embedded = await embedFontsInExportSvg(await buildExportFrameSvg(layout));
      const url = URL.createObjectURL(new Blob([embedded.svg], { type: "image/svg+xml;charset=utf-8" }));
      try {
        const img = await loadImageFromUrl(url);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(layout.W * scale);
        canvas.height = Math.round(layout.H * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        return { canvas, note: embedded.note };
      } finally { URL.revokeObjectURL(url); }
    }
    const view = layout.view || currentView;
    if (typeof view.toImageURL !== "function") {
      throw new Error(L("экспорт графика недоступен"));
    }
    const plotUrl = await view.toImageURL("png", scale);
    const plotImg = await loadImageFromUrl(plotUrl);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(layout.W * scale);
    canvas.height = Math.round(layout.H * scale);
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.fillStyle = withAlpha(state.style.backgroundColor, state.style.bgOpacity);
    ctx.fillRect(0, 0, layout.W, layout.H);
    const slotW = plot.w;
    const slotH = plot.h;
    ctx.drawImage(plotImg, plot.x, plot.y, slotW, slotH);
    setStatus(L("PNG {n}×: надписи…", { n: scale }));
    drawExportChromeOnCanvas(ctx, layout);
    return { canvas, note: L(" · шрифты как в превью") };
  }
  async function exportPNG(scale){
    if (!currentView) return;
    setStatus(L("Экспорт PNG {n}×…", { n: scale }));
    try {
      const { canvas, note } = await rasterizeChartToPng(scale);
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(b => b ? resolve(b) : reject(new Error("PNG")), "image/png");
      });
      if (!blob) throw new Error("PNG");
      const url = URL.createObjectURL(blob);
      downloadURL(url, `chart@${scale}x.png`);
      URL.revokeObjectURL(url);
      setStatus(L("Сохранено: PNG {n}×", { n: scale }) + note);
    } catch (e) {
      setStatus(L("Ошибка PNG: ") + e.message);
      console.error(e);
    } finally {
      render({ immediate: true });
    }
  }
  function chartFontCssFamilies(){
    const set = new Set();
    for (const k in state.style.text) {
      const fam = state.style.text[k]?.font;
      if (fam) set.add(fam);
    }
    return [...set];
  }
  function fontCssForExportFamilyName(name){
    if (!name) return null;
    const opt = FONT_OPTIONS.find(([, label]) => label === name);
    if (opt) return opt[0];
    for (const css of LOCAL_FONT_CSS) if (primaryFamily(css) === name) return css;
    if (name === "system-ui") return SYSTEM_FONT;
    if (SVG_SKIP_FONT_LABELS.has(name)) return null;
    return `'${name}', ${guessFontCategory(name)}`;
  }
  function fontFamiliesFromExportSvg(svg){
    const set = new Set();
    const re = /font-family="([^"]+)"/gi;
    let m;
    while ((m = re.exec(svg))) {
      const first = m[1].split(",")[0].trim().replace(/^['"]|['"]$/g, "");
      if (first) set.add(first);
    }
    return [...set];
  }
  function collectExportFontFamilies(svg){
    const set = new Set(chartFontCssFamilies());
    set.add(DEFAULT_CHART_FONT);
    for (const s of collectFontSpecs()) set.add(s.fam);
    if (svg) {
      for (const name of fontFamiliesFromExportSvg(svg)) {
        const css = fontCssForExportFamilyName(name);
        if (css) set.add(css);
      }
    }
    return [...set];
  }
  const SVG_SKIP_FONT_LABELS = new Set(["Системный", "Arial", "Verdana", "Times New Roman", "Georgia"]);
  async function fetchAsDataUri(url){
    const abs = new URL(url, document.baseURI).href;
    const res = await fetch(abs);
    if (!res.ok) throw new Error(res.status + " " + abs);
    const blob = await res.blob();
    const buf = await blob.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = "";
    const step = 0x8000;
    for (let i = 0; i < bytes.length; i += step) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
    }
    const ext = abs.split("?")[0].match(/\.(woff2|woff|otf|ttf)$/i);
    const mime = ext
      ? ({ woff2: "font/woff2", woff: "font/woff", otf: "font/otf", ttf: "font/ttf" })[ext[1].toLowerCase()] || blob.type
      : blob.type || "application/octet-stream";
    return `data:${mime};base64,${btoa(bin)}`;
  }
  async function localFontFaceCssForExport(famCss){
    const name = primaryFamily(famCss);
    const faces = LOCAL_FONT_FACE_LIST.filter(f => f.family === name);
    if (!faces.length) return "";
    const blocks = [];
    for (const face of faces) {
      try {
        // Use the URL registered for the preview. Its path is already encoded.
        const data = await fetchAsDataUri(face.url);
        blocks.push(`@font-face{font-family:${JSON.stringify(face.family)};src:url(${JSON.stringify(data)}) format(${JSON.stringify(face.format)});font-weight:${face.weight};font-style:${face.style};}`);
      } catch (e) { console.warn("SVG font:", face.url, e); }
    }
    return blocks.join("\n");
  }
  function svgEscapeStyleCss(css){
    return String(css).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }
  function extractSvgFontFaceRules(css){
    const blocks = [];
    const re = /@font-face\s*\{[^}]*\}/g;
    let m;
    while ((m = re.exec(String(css || "")))) blocks.push(m[0]);
    return blocks.join("\n");
  }
  async function buildSvgEmbeddedFontCss(families){
    const parts = [];
    const list = families || collectExportFontFamilies();
    for (const fam of list) {
      try {
        if (isLocalFontFamily(fam)) parts.push(await localFontFaceCssForExport(fam));
        else parts.push(await ensureBundledFontCss(fam));
      } catch (e) { console.warn("SVG embed font:", fam, e); }
    }
    return parts.filter(Boolean).join("\n");
  }
  function injectSvgEmbeddedFonts(svg, fontCss){
    if (!fontCss.trim()) return svg;
    const safe = extractSvgFontFaceRules(fontCss);
    if (!safe.trim()) return svg;
    const styleBlock = `<style type="text/css">\n${svgEscapeStyleCss(safe)}\n</style>`;
    if (/<defs[\s>]/i.test(svg)) {
      return svg.replace(/<defs([^>]*)>/i, `<defs$1>${styleBlock}`);
    }
    const m = svg.match(/^(\s*<svg[\s\S]*?>)/i);
    return m ? m[1] + `<defs>${styleBlock}</defs>` + svg.slice(m[1].length) : svg;
  }
  function injectPlotSvgFontStyles(svg, fontCss){
    if (!fontCss.trim() || !/<svg[^>]*class="chart-export-plot"/i.test(svg)) return svg;
    const safe = extractSvgFontFaceRules(fontCss);
    if (!safe.trim()) return svg;
    const styleBlock = `<style type="text/css">\n${svgEscapeStyleCss(safe)}\n</style>`;
    return svg.replace(/(<svg[^>]*class="chart-export-plot"[^>]*>)/i, `$1${styleBlock}`);
  }
  async function embedFontsInExportSvg(svg, opts = {}){
    if (opts.skipEmbedFonts) {
      return { svg, embedded: false, note: L(" · без встраивания шрифтов") };
    }
    try {
      await ensureSpecFonts();
      const fontCss = await buildSvgEmbeddedFontCss(collectExportFontFamilies(svg));
      let out = fontCss.trim() ? injectSvgEmbeddedFonts(svg, fontCss) : svg;
      if (fontCss.trim()) out = injectPlotSvgFontStyles(out, fontCss);
      return {
        svg: out,
        embedded: !!fontCss.trim(),
        note: fontCss.trim() ? L(" · шрифты встроены") : L(" · шрифты не встроены")
      };
    } catch (e) {
      console.warn("export font embed:", e);
      return { svg, embedded: false, note: L(" · шрифты не встроены") };
    }
  }
  async function exportSVG(opts = {}){
    if (!currentView) return;
    setStatus(L("Экспорт SVG…"));
    try {
      const layout = await prepareExportLayout();
      const svg = await buildExportFrameSvg(layout);
      const result = opts.simplify
        ? { svg: simplifyExportSvg(svg), note: L(" · упрощённый, без шрифтов") }
        : await embedFontsInExportSvg(svg, opts);
      downloadBlob(result.svg, "chart.svg", "image/svg+xml");
      setStatus(L("Сохранено: SVG") + result.note);
    } finally {
      render({ immediate: true });
    }
  }

  /* ════════════════════════ СОХРАНЕНИЕ / ЗАГРУЗКА ПРОЕКТА ════════════════════════ */
  function cloneState(obj){
    return JSON.parse(JSON.stringify(obj));
  }
  function flushStateFromUI(){
    document.querySelectorAll("[data-path]").forEach(el => {
      const path = el.dataset.path, type = el.dataset.type;
      if (!path) return;
      let v;
      if (el.type === "checkbox" || type === "bool") v = el.checked;
      else if (type === "num") { v = parseFloat(el.value); if (isNaN(v)) return; }
      else if (type === "numOrNull") {
        v = el.value.trim() === "" ? null : parseFloat(el.value);
        if (v != null && isNaN(v)) return;
      } else v = el.value;
      setPath(state, path, v);
    });
    for (const [id, path, type] of BINDINGS){
      const el = document.getElementById(id);
      if (!el) continue;
      let v = type === "bool" ? el.checked : (type === "num" ? parseFloat(el.value) : el.value);
      if (type === "num" && isNaN(v)) continue;
      setPath(state, path, v);
    }
  }
  function hasCsvProjectData(src){
    if (!src) return false;
    return (Array.isArray(src.csvValues) && src.csvValues.length > 0)
      || (typeof src.csvRawText === "string" && src.csvRawText.trim().length > 0);
  }
  function projectDataSlice(src){
    return {
      dataset: src.dataset,
      fields: src.fields,
      facets: src.facets,
      lineMissingValues: src.lineMissingValues,
      csv: src.csv,
      csvFileName: src.csvFileName || "",
      csvRawText: src.csvRawText ?? null,
      csvValues: src.csvValues ?? null
    };
  }
  function buildProjectPayload(){
    flushStateFromUI();
    const s = cloneState(state);
    if (s.dataset === BILLIONAIRE_DATASET || Object.hasOwn(EXAMPLE_PROJECTS, s.dataset)) {
      Object.assign(s, { csvFileName: "", csvRawText: null, csvValues: null });
    } else if (hasCsvProjectData(s)) s.dataset = "__csv__";
    return {
      app: "make-your-chart",
      version: 3,
      savedAt: new Date().toISOString(),
      lang: i18nLang(),
      state: s,
      data: projectDataSlice(s)
    };
  }
  function saveProject(){
    const payload = buildProjectPayload();
    downloadBlob(JSON.stringify(payload, null, 2), "chart-project.json", "application/json");
    const n = payload.data.csvValues?.length;
    setStatus(n
      ? L("Проект сохранён ({n} строк CSV в файле)", { n })
      : L("Проект сохранён в JSON"));
  }
  function restoreProjectData(loaded){
    if (!hasCsvProjectData(loaded)) return false;
    state.csv = { ...defaultState().csv, ...(loaded.csv || {}) };
    state.csvFileName = loaded.csvFileName || "";
    if (loaded.fields) state.fields = { ...defaultState().fields, ...loaded.fields };
    const hasValues = Array.isArray(loaded.csvValues) && loaded.csvValues.length > 0;
    if (hasValues) {
      state.csvValues = loaded.csvValues;
      if (typeof loaded.csvRawText === "string") state.csvRawText = loaded.csvRawText;
      state.dataset = "__csv__";
      return true;
    }
    if (typeof loaded.csvRawText === "string" && loaded.csvRawText.trim()) {
      state.csvRawText = loaded.csvRawText;
      try {
        const { rows } = parseCsvText(state.csvRawText, { autoDelimiter: false });
        state.csvValues = rows;
        state.dataset = "__csv__";
        return true;
      } catch (e) {
        setStatus(L("Не удалось прочитать CSV из проекта: ") + e.message);
        state.csvValues = null;
        return false;
      }
    }
    return false;
  }
  function projectState(loaded){
    const base = defaultState();
    const style = loaded.style || (loaded.text || loaded.axes ? loaded : null);
    return {
      ...base,
      chartType: loaded.chartType ?? base.chartType,
      dataset: loaded.dataset ?? base.dataset,
      fields: { ...base.fields, ...loaded.fields },
      facets: { ...base.facets, ...loaded.facets },
      texts: { ...base.texts, ...loaded.texts },
      size: { ...base.size, ...loaded.size },
      workspaceBg: { ...base.workspaceBg, ...loaded.workspaceBg },
      docGrid: { ...base.docGrid, ...loaded.docGrid },
      style: migrateStyle(style),
      dataLocale: projectDataLocale(loaded.dataLocale ?? loaded.numberLocale, base.dataLocale),
      lineMissingValues: loaded.lineMissingValues === "connect" ? "connect" : "gap",
      csv: { ...base.csv, ...loaded.csv }
    };
  }
  async function showOpenedProject(){
    plotW = plotH = 0;
    textShiftX = 0;
    refreshDatasetSelect();
    refreshFieldSelects();
    syncAxisTitlesFromFields(true);
    state.style = normalizeStyleFonts(state.style);
    buildAxes();
    buildHeatmapStopsUI();
    applyStateToControls();
    syncChartTypeUI();
    await ensureChartFontsLoaded();
    render({ fontRefresh: true });
  }
  function loadProject(file){
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result);
        // Язык проекта задаём до чтения состояния: от него зависят наборы данных.
        if (parsed.lang) applyProjectLanguage(parsed.lang);
        const loaded = { ...(parsed.state || parsed), ...(parsed.data || {}) };
        state = projectState(loaded);
        if (!restoreProjectData(loaded) && state.dataset === BILLIONAIRE_DATASET) migrateBillionaireExampleTexts();
        await showOpenedProject();
        const n = state.csvValues?.length;
        setStatus(n
          ? L("Проект загружен · {n} строк CSV{name}", { n, name: state.csvFileName ? " · " + state.csvFileName : "" })
          : L("Проект загружен из JSON"));
      } catch(e){ setStatus(L("Не удалось прочитать JSON: ") + e.message); }
    };
    reader.readAsText(file);
  }

  /* ════════════════════════ CSV ════════════════════════ */
  const CSV_DELIM_LABELS = { ",": ",", ";": ";", "\t": "таб", "|": "|" };
  function csvDelimLabel(d){ return L(CSV_DELIM_LABELS[d] || d); }

  const csvParser = CsvParser.create({
    read: (text, format) => vega.read(text, format),
    translate: text => L(text)
  });
  function parseCsvText(text, opts = {}){
    return csvParser.parse(text, {
      ...opts,
      locale: state.dataLocale,
      decimal: opts.decimal || state.csv.decimal || dataFormats().decimal,
      delimiter: opts?.delimiter ?? state.csv.delimiter
    });
  }

  function exportCSV(){
    const rows = currentValues();
    const csv = CsvParser.stringify(rows, {
      delimiter: state.csv.delimiter,
      decimal: state.csv.decimal || dataFormats().decimal
    });
    if (!csv) {
      setStatus(L("Нет данных для экспорта CSV"));
      return;
    }
    const source = state.dataset === "__csv__" ? state.csvFileName : "";
    const name = source ? source.replace(/\.csv$/i, "") + "-export.csv" : "vizdata.csv";
    downloadBlob("\uFEFF" + csv, name, "text/csv;charset=utf-8");
    setStatus(L("CSV выгружен · {n} строк", { n: rows.length }));
  }

  function updateCsvNameLabel(){
    const el = $("#csvName");
    if (!el) return;
    if (!state.csvValues?.length) { el.textContent = ""; return; }
    const d = csvDelimLabel(state.csv.delimiter);
    const dec = L((state.csv.decimal || dataFormats().decimal) === "," ? "запятая" : "точка");
    const n = state.csvValues.length;
    el.textContent = state.csvFileName
      ? L("{file} · {n} строк · «{d}» · {dec}", { file: state.csvFileName, n, d, dec })
      : L("{n} строк · «{d}» · {dec}", { n, d, dec });
  }

  function applyCsvRows(rows, fileName, opts = {}){
    state.csvValues = rows;
    state.dataset = "__csv__";
    refreshDatasetSelect();
    const cols = Object.keys(rows[0] || {});
    if (!opts.keepFields && cols.length) {
      state.facets = facetDefaults();
      state.fields = opts.fields ?? autoMapFields(cols);
      syncAxisTitlesFromFields(false);
    }
    refreshFieldSelects();
    updateCsvNameLabel();
    if (opts.render !== false) render();
  }

  function reparseCsvIfLoaded(){
    if (!state.csvRawText) return false;
    try {
      const { rows, delimiter } = parseCsvText(state.csvRawText, { autoDelimiter: false });
      state.csv.delimiter = delimiter;
      const delimEl = document.getElementById("csvDelimiter");
      if (delimEl) delimEl.value = delimiter;
      if (state.dataset === "__csv__") applyCsvRows(rows, state.csvFileName, { keepFields: true });
      else {
        state.csvValues = rows;
        updateCsvNameLabel();
      }
      setStatus(L("CSV перечитан с новыми настройками"));
      return state.dataset === "__csv__";
    } catch(e){ setStatus(L("Ошибка CSV: ") + e.message); }
    return false;
  }

  function importCsvRows({ rows, delimiter }, text, fileName, opts){
    state.csvRawText = text;
    state.csvFileName = fileName;
    state.csv.delimiter = delimiter;
    const delimEl = document.getElementById("csvDelimiter");
    if (delimEl) delimEl.value = delimiter;
    applyCsvRows(rows, fileName, opts);
  }

  function loadCSV(file){
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = parseCsvText(reader.result, { autoDelimiter: true });
        const keepFields = state.dataset === "__csv__" && [state.fields.x, state.fields.y]
          .every(field => Object.hasOwn(parsed.rows[0], field));
        importCsvRows(parsed, reader.result, file.name, { keepFields });
        setStatus(L("CSV загружен"));
      } catch(e){ setStatus(L("Ошибка CSV: ") + e.message); }
    };
    reader.readAsText(file, "UTF-8");
  }

  function dataPreviewTable(headers, rows){
    const head = headers.map(row =>
      `<tr>${row.map(cell => `<th scope="col">${escHtml(cell)}</th>`).join("")}</tr>`
    ).join("");
    const body = rows.map(row => `<tr>${row.map(cell => `<td>${escHtml(cell)}</td>`).join("")}</tr>`).join("");
    return `<table><thead>${head}</thead><tbody>${body}</tbody></table>`;
  }

  function openCurrentTablePreview(){
    const dialog = $("#csvTablePreviewDialog");
    const values = currentValues();
    const fields = columns();
    const rows = values.map(row => fields.map(field => row[field] ?? ""));
    const table = $("#csvTablePreview");
    table.hidden = fields.length === 0;
    table.innerHTML = fields.length ? dataPreviewTable([fields], rows) : "";
    $("#csvTablePreviewSummary").textContent = fields.length
      ? L("{rows} строк × {columns} столбцов", { rows: rows.length, columns: fields.length })
      : L("В таблице пока нет строк.");
    dialog.showModal();
    table.scrollTop = table.scrollLeft = 0;
  }

  function bindCsvMatrixControls(){
    const dialog = $("#csvMatrixDialog");
    const file = $("#csvMatrixFile");
    const sourceInfo = $("#csvMatrixSource");
    const rowInput = $("#csvMatrixHeaderRows");
    const columnInput = $("#csvMatrixHeaderColumns");
    const sourceSection = $("#csvMatrixSourceSection");
    const sourcePreview = $("#csvMatrixSourcePreview");
    const previewSection = $("#csvMatrixPreviewSection");
    const preview = $("#csvMatrixPreview");
    const summary = $("#csvMatrixSummary");
    const apply = $("#csvMatrixApply");
    const previewLimit = 5;
    let source = null;
    let fileRequest = 0;
    const matrixOptions = () => {
      const options = {
        headerRows: rowInput.valueAsNumber, headerColumns: columnInput.valueAsNumber,
        decimal: state.csv.decimal || dataFormats().decimal, locale: state.dataLocale
      };
      if (source?.billionaireExample && options.headerRows === 1 && options.headerColumns === 1) {
        options.columnName = sampleFieldName(BILLIONAIRE_SERIES);
        options.valueName = sampleFieldName(BILLIONAIRE_VALUE);
      }
      return options;
    };
    const updateSourcePreview = () => {
      sourceSection.hidden = !source;
      if (sourceSection.hidden) {
        sourcePreview.replaceChildren();
        return;
      }
      const { records, width } = source;
      const headerCount = rowInput.validity.valid ? rowInput.valueAsNumber : 1;
      const fullWidth = row => Array.from({ length: width }, (_, i) => row[i] ?? "");
      const headers = records.slice(0, Math.min(headerCount, previewLimit)).map(fullWidth);
      const rows = records.slice(headerCount, headerCount + previewLimit).map(fullWidth);
      sourcePreview.innerHTML = dataPreviewTable(headers, rows);
    };
    const updatePreview = () => {
      previewSection.hidden = apply.disabled = true;
      preview.replaceChildren();
      summary.textContent = "";
      rowInput.disabled = columnInput.disabled = !source;
      updateSourcePreview();
      if (!source) return;
      try {
        const { columns, rows, rowCount } = csvParser.flattenMatrix(source, { ...matrixOptions(), limit: previewLimit });
        preview.innerHTML = dataPreviewTable([columns], rows.map(row => columns.map(column => row[column])));
        previewSection.hidden = apply.disabled = false;
        summary.textContent = L("Результат: {n} строк. В предпросмотре — {shown}.", { n: rowCount, shown: rows.length });
      } catch (error) {
        summary.textContent = error.message;
      }
    };
    const setSource = (text, name, delimiter) => {
      source = null;
      sourceInfo.textContent = name;
      rowInput.value = columnInput.value = "1";
      try {
        const normalized = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trimEnd();
        const billionaireExample = normalized === BILLIONAIRE_CSV || normalized === billionaireExampleCsv("en");
        source = { ...csvParser.readMatrix(text, delimiter), name, billionaireExample };
        rowInput.max = source.records.length - 1;
        columnInput.max = source.width - 1;
        sourceInfo.textContent = [name, L("{rows} строк × {columns} столбцов",
          { rows: source.records.length, columns: source.width }),
          billionaireExample ? L(BILLIONAIRE_SUBTITLE) : ""
        ].filter(Boolean).join(" · ");
        updatePreview();
      } catch (error) {
        updatePreview();
        summary.textContent = error.message;
      }
    };
    $("#csvMatrixBtn").addEventListener("click", () => {
      source = null;
      sourceInfo.textContent = "";
      updatePreview();
      dialog.showModal();
      if (state.dataset === BILLIONAIRE_DATASET) {
        setSource(billionaireExampleCsv(i18nLang()), BILLIONAIRE_CSV_FILE, ";");
      } else if (state.dataset === "__csv__" && state.csvRawText) {
        setSource(state.csvRawText, state.csvFileName, state.csv.delimiter);
      } else {
        const delimiter = state.csv.delimiter;
        const decimal = state.csv.decimal || dataFormats().decimal;
        const text = CsvParser.stringify(currentValues(), { delimiter, decimal });
        const name = state.dataset === "__csv__" ? state.csvFileName : SAMPLES[state.dataset].name;
        if (text) setSource(text, name, delimiter);
      }
    });
    $("#csvMatrixChoose").addEventListener("click", () => file.click());
    $("#csvMatrixExample").addEventListener("click", () => {
      fileRequest++;
      setSource(billionaireExampleCsv(i18nLang()), BILLIONAIRE_CSV_FILE, ";");
    });
    file.addEventListener("change", async () => {
      const selected = file.files[0];
      file.value = "";
      if (!selected) return;
      const request = ++fileRequest;
      source = null;
      sourceInfo.textContent = selected.name;
      updatePreview();
      try {
        const text = await selected.text();
        if (dialog.open && request === fileRequest) setSource(text, selected.name);
      } catch {
        if (dialog.open && request === fileRequest) summary.textContent = L("Не удалось прочитать файл CSV.");
      }
    });
    dialog.addEventListener("close", () => {
      fileRequest++;
      source = null;
    });
    rowInput.addEventListener("input", updatePreview);
    columnInput.addEventListener("input", updatePreview);
    $("#csvMatrixCancel").addEventListener("click", () => dialog.close());
    dialog.querySelector("form").addEventListener("submit", event => {
      event.preventDefault();
      if (!source || apply.disabled) return;
      try {
        const options = matrixOptions();
        const { rows, fields: matrixFields } = csvParser.flattenMatrix(source, options);
        const text = CsvParser.stringify(rows, { delimiter: source.delimiter });
        const parsed = parseCsvText(text, { delimiter: source.delimiter, autoDelimiter: false });
        const { row, column, value } = matrixFields;
        const heatmap = isHeatmap(state.chartType);
        const fields = { x: heatmap ? column : row, y: value, series: heatmap ? row : column };
        const name = `${source.name.replace(/\.csv$/i, "") || "table"}-flat.csv`;
        if (options.valueName) updateBillionaireExampleTexts(state.dataset, true);
        importCsvRows(parsed, text, name, { fields });
        dialog.close();
        setStatus(L("Таблица преобразована · {n} строк", { n: parsed.rows.length }));
      } catch (error) {
        summary.textContent = error.message;
      }
    });
  }

  /* ── Палитры Vega (d3-scale-chromatic) ── */
  const COLOR_SCHEMES = [
    { group: "Категориальные", items: [
      [DEFAULT_COLOR_SCHEME, "Observable 10"], ["tableau10", "Tableau 10"], ["tableau20", "Tableau 20"],
      ["category10", "Category 10"], ["category20", "Category 20"],
      ["category20b", "Category 20b"], ["category20c", "Category 20c"],
      ["accent", "Accent"], ["dark2", "Dark 2"], ["paired", "Paired"],
      ["pastel1", "Pastel 1"], ["pastel2", "Pastel 2"],
      ["set1", "Set 1"], ["set2", "Set 2"], ["set3", "Set 3"]
    ]},
    { group: "Последовательные", items: [
      ["viridis", "Viridis"], ["inferno", "Inferno"], ["magma", "Magma"],
      ["plasma", "Plasma"], ["cividis", "Cividis"], ["turbo", "Turbo"],
      ["blues", "Blues"], ["tealblues", "Teal blues"], ["teals", "Teals"],
      ["greens", "Greens"], ["browns", "Browns"], ["greys", "Greys"],
      ["oranges", "Oranges"], ["purples", "Purples"], ["reds", "Reds"],
      ["bluegreen", "Blue green"], ["bluepurple", "Blue purple"],
      ["greenblue", "Green blue"], ["orangered", "Orange red"],
      ["purpleblue", "Purple blue"], ["purplered", "Purple red"],
      ["redpurple", "Red purple"], ["yellowgreen", "Yellow green"],
      ["yelloworange", "Yellow orange"]
    ]},
    { group: "Расходящиеся", items: [
      ["spectral", "Spectral"], ["rainbow", "Rainbow"], ["sinebow", "Sinebow"],
      ["brownbluegreen", "Brown — blue — green"],
      ["purplegreen", "Purple — green"], ["pinkyellowgreen", "Pink — yellow — green"],
      ["purpleorange", "Purple — orange"], ["redblue", "Red — blue"],
      ["redgrey", "Red — grey"], ["redyellowblue", "Red — yellow — blue"],
      ["redyellowgreen", "Red — yellow — green"]
    ]}
  ];
  const HEATMAP_SCHEME_GROUPS = COLOR_SCHEMES.filter(g => g.group !== "Категориальные");
  function schemeSelectHTML(groups){
    return groups.map(g =>
      `<optgroup label="${g.group}">` +
      g.items.map(([v, l]) => `<option value="${v}">${l}</option>`).join("") +
      `</optgroup>`
    ).join("");
  }
  function buildSchemeSelect(){
    const sel = document.getElementById("scheme");
    if (!sel) return;
    sel.innerHTML = schemeSelectHTML(COLOR_SCHEMES);
  }
  function buildHeatmapSchemeSelect(){
    const sel = document.getElementById("heatmapScheme");
    if (!sel) return;
    sel.innerHTML = schemeSelectHTML(HEATMAP_SCHEME_GROUPS);
    const hm = state.style.heatmap || {};
    if (hm.scheme) sel.value = hm.scheme;
  }

  /* ════════════════════════ СВЯЗЫВАНИЕ КОНТРОЛОВ ════════════════════════ */
  // [id, путь в state, тип]
  const BINDINGS = [
    ["title","texts.title","text"],["subtitle","texts.subtitle","text"],["legendTitle","texts.legendTitle","text"],
    ["axisTitleX","texts.axisTitleX","text"],["axisTitleY","texts.axisTitleY","text"],
    ["comment","texts.comment","text"],["footCopy","texts.footerCopyright","text"],
    ["footSrc","texts.footerSources","text"],
    ["width","size.width","num"],["height","size.height","num"],
    ["workspaceBgColor","workspaceBg.color","text"],["workspaceBgOpacity","workspaceBg.opacity","num"],
    ["docGridShow","docGrid.show","bool"],["docGridColor","docGrid.color","text"],
    ["docGridOpacity","docGrid.opacity","num"],["docGridCell","docGrid.cellSize","num"],
    ["padChartTop","style.padding.chart.top","num"],["padChartBottom","style.padding.chart.bottom","num"],
    ["padChartLeft","style.padding.chart.left","num"],["padChartRight","style.padding.chart.right","num"],
    ["padPlotTop","style.padding.plot.top","num"],["padPlotBottom","style.padding.plot.bottom","num"],
    ["padPlotLeft","style.padding.plot.left","num"],["padPlotRight","style.padding.plot.right","num"],
    ["padTitleTop","style.padding.title.top","num"],["padTitleBetween","style.padding.title.between","num"],
    ["padTitleBottom","style.padding.title.bottom","num"],
    ["padLegendTop","style.padding.legend.top","num"],["padLegendTitleGap","style.padding.legend.titleGap","num"],
    ["padLegendBottom","style.padding.legend.bottom","num"],
    ["padCommentTop","style.padding.comment.top","num"],["padCommentBottom","style.padding.comment.bottom","num"],
    ["padFooterTop","style.padding.footer.top","num"],["padFooterBottom","style.padding.footer.bottom","num"],
    ["markColor","style.markColor","text"],["bgColor","style.backgroundColor","text"],
    ["scheme","style.scheme","text"],["colorMode","style.colorMode","text"],
    ["strokeWidth","style.strokeWidth","num"],
    ["pointSize","style.pointDiameter","num"],
    ["lollipopStemWidth","style.lollipopStemWidth","num"],
    ["lollipopHeadDiameter","style.lollipopHeadDiameter","num"],
    ["areaOpacity","style.areaOpacity","num"],
    ["showLegend","style.showLegend","bool"],
    ["chartType","chartType","text"],
    ["fieldX","fields.x","text"],["fieldY","fields.y","text"],["lineMissingValues","lineMissingValues","text"],
    ["dataLocale","dataLocale","text"],["csvDelimiter","csv.delimiter","text"],["csvDecimal","csv.decimal","text"]
  ];

  /* ── Локальные шрифты (папка Fonts/) ── */
  const LOCAL_FONT_LABELS = {
    "pt root ui": "PT Root UI",
    "pt root ui vf": "PT Root UI Variable",
    "PermianSansTypeface": "Permian Sans",
    "PermianSerifTypeface": "Permian Serif",
    "PermianSlabSerifTypeface": "Permian Slab"
  };
  const FONTS_DIR_KEY = "chartFontsFileList_v1";
  let LOCAL_FONT_OPTIONS = [];
  const LOCAL_FONT_CSS = new Set();
  const LOCAL_FONT_FACE_KEYS = new Set();
  const LOCAL_FONT_FACE_LIST = [];
  function fontsBaseUrl(){ return new URL("./Fonts/", document.baseURI); }
  function fontFileUrl(fileName){
    const name = String(fileName || "").replace(/^Fonts\/?/i, "");
    return new URL(name, fontsBaseUrl()).href;
  }
  function fontFileRel(fileName){
    const name = String(fileName || "").replace(/^Fonts\/?/i, "");
    return "./Fonts/" + name.split("/").map(encodeURIComponent).join("/");
  }
  function resolveFontAssetUrl(url){
    if (!url || /^(https?:|blob:|data:)/i.test(url)) return url;
    const name = String(url).replace(/^Fonts\/?/i, "").split("/").pop();
    return fontFileRel(name);
  }
  const WEIGHT_FROM_TOKEN = {
    thin: 100, hairline: 100, extralight: 200, ultralight: 200, light: 300,
    regular: 400, normal: 400, book: 400, medium: 500, semibold: 600, demibold: 600,
    bold: 700, extrabold: 800, ultrabold: 800, black: 900, heavy: 900
  };
  function guessFontCategory(family){
    const f = String(family || "").toLowerCase();
    if (/mono|code|console|courier/.test(f)) return "monospace";
    if (/serif|slab|garamond|times|georgia|literata|playfair|cormorant/.test(f)) return "serif";
    return "sans-serif";
  }
  function localFontCssValue(family, category){
    const name = String(family || "").trim().replace(/'/g, "'");
    return `'${name}', ${category || guessFontCategory(name)}`;
  }
  function parseFontFilename(name){
    const base = String(name || "").replace(/\.(woff2?|ttf|otf)$/i, "");
    let style = "normal", weight = 400, fam = base;
    const suffixRe = /[-_]?(italic|oblique|regular|normal|book|thin|hairline|extralight|ultralight|light|medium|semibold|demibold|bold|extrabold|ultrabold|black|heavy)(italic|oblique)?$/i;
    for (let guard = 0; guard < 6; guard++) {
      const m = fam.match(suffixRe);
      if (!m) break;
      const part = m[1].toLowerCase();
      if (part === "italic" || part === "oblique") style = "italic";
      else if (WEIGHT_FROM_TOKEN[part] != null) weight = WEIGHT_FROM_TOKEN[part];
      if (m[2]) style = "italic";
      fam = fam.slice(0, -m[0].length).replace(/[-_]+$/, "");
    }
    fam = (fam || base).replace(/[-_]+/g, " ").trim();
    return { family: fam || base, weight, style };
  }
  function getLocalFontsStyleEl(){
    let el = document.getElementById("local-fonts-style");
    if (!el) {
      el = document.createElement("style");
      el.id = "local-fonts-style";
      document.head.appendChild(el);
    }
    return el;
  }
  function appendFontFaceRule(family, face){
    const key = `${family}|${face.weight}|${face.style}|${face.url}`;
    if (LOCAL_FONT_FACE_KEYS.has(key)) return;
    LOCAL_FONT_FACE_KEYS.add(key);
    const fmt = face.format || (face.url.match(/\.woff2(\?|$)/i) ? "woff2"
      : face.url.match(/\.woff(\?|$)/i) ? "woff"
      : face.url.match(/\.otf(\?|$)/i) ? "opentype" : "truetype");
    const rule = `@font-face{font-family:${JSON.stringify(family)};src:url(${JSON.stringify(face.url)}) format(${JSON.stringify(fmt)});font-weight:${face.weight};font-style:${face.style};font-display:swap;}`;
    getLocalFontsStyleEl().appendChild(document.createTextNode(rule));
    LOCAL_FONT_FACE_LIST.push({ family, weight: face.weight, style: face.style, url: face.url, format: fmt });
  }
  function registerLocalFontFamilies(entries, replace){
    if (replace) {
      LOCAL_FONT_OPTIONS = [];
      LOCAL_FONT_CSS.clear();
      LOCAL_FONT_FACE_KEYS.clear();
      LOCAL_FONT_FACE_LIST.length = 0;
      const el = getLocalFontsStyleEl();
      el.textContent = "";
    }
    let added = 0;
    for (const ent of entries) {
      const family = String(ent.family || "").trim();
      if (!family) continue;
      const category = ent.category || guessFontCategory(family);
      const cssVal = localFontCssValue(family, category);
      const label = LOCAL_FONT_LABELS[family] || ent.label || family;
      const srcFaces = ent.faces || [];
      if (!srcFaces.length) continue;
      const weights = new Set();
      const faceVariants = [];
      for (const face of srcFaces) {
        if (!face?.url) continue;
        appendFontFaceRule(family, face);
        const w = face.weight ?? 400;
        const italic = face.style === "italic" || face.style === "oblique";
        weights.add(w);
        faceVariants.push({ weight: w, italic });
      }
      if (!weights.size) continue;
      const wArr = [...weights].sort((a, b) => a - b);
      const faceArr = dedupeFontFaces(faceVariants);
      FONT_FACES[cssVal] = faceArr;
      FONT_WEIGHTS[cssVal] = wArr;
      LOCAL_FONT_CSS.add(cssVal);
      if (!LOCAL_FONT_OPTIONS.some(([v]) => v === cssVal)) {
        LOCAL_FONT_OPTIONS.push([cssVal, label]);
        added++;
      } else {
        FONT_WEIGHTS[cssVal] = [...new Set([...(FONT_WEIGHTS[cssVal] || []), ...wArr])].sort((a, b) => a - b);
        FONT_FACES[cssVal] = dedupeFontFaces([...(FONT_FACES[cssVal] || []), ...faceArr]);
      }
    }
    LOCAL_FONT_OPTIONS.sort((a, b) => a[1].localeCompare(b[1], "ru"));
    return added;
  }
  function groupFilesIntoFamilies(fileEntries){
    const map = new Map();
    for (const { name, url } of fileEntries) {
      const meta = parseFontFilename(name);
      const fam = meta.family;
      if (!map.has(fam)) map.set(fam, { family: fam, label: fam, category: guessFontCategory(fam), faces: [] });
      map.get(fam).faces.push({ url, weight: meta.weight, style: meta.style });
    }
    return [...map.values()];
  }
  function normalizeManifest(data){
    if (!data) return [];
    const list = Array.isArray(data) ? data : (data.fonts || []);
    const out = [];
    for (const item of list) {
      if (!item) continue;
      if (typeof item === "string") {
        const m = parseFontFilename(item);
        out.push({ family: m.family, faces: [{ url: resolveFontAssetUrl(item), weight: m.weight, style: m.style }] });
        continue;
      }
      const family = item.family || item.name;
      if (!family) continue;
      const faces = (item.faces || item.sources || []).map(f => {
        if (typeof f === "string") {
          const m = parseFontFilename(f.split("/").pop());
          return { url: resolveFontAssetUrl(f), weight: m.weight, style: m.style };
        }
        const src = f.src || f.file || f.path || f.url;
        const fileName = String(src || "").split("/").pop();
        const m = parseFontFilename(fileName);
        return { url: resolveFontAssetUrl(src), weight: f.weight ?? m.weight, style: f.style || m.style, format: f.format };
      }).filter(f => f.url);
      if (!faces.length && item.file) {
        const src = item.file;
        const m = parseFontFilename(String(src).split("/").pop());
        faces.push({ url: resolveFontAssetUrl(src), weight: item.weight ?? m.weight, style: item.style || m.style });
      }
      out.push({ family, label: item.label || family, category: item.category, faces });
    }
    return out;
  }
  function mergeFontEntries(list){
    const map = new Map();
    for (const ent of list) {
      if (!ent?.family) continue;
      const key = ent.family;
      if (!map.has(key)) map.set(key, { family: ent.family, label: ent.label || ent.family, category: ent.category, faces: [] });
      const bucket = map.get(key);
      for (const face of ent.faces || []) {
        if (!face?.url) continue;
        const dup = bucket.faces.some(f => f.url === face.url && f.weight === face.weight && f.style === face.style);
        if (!dup) bucket.faces.push(face);
      }
    }
    return [...map.values()].filter(e => e.faces.length);
  }
  function saveFontsFileList(entries){
    const names = new Set();
    for (const ent of entries) {
      for (const f of ent.faces || []) {
        const n = decodeURIComponent(String(f.url).replace(/^.*\//, "").split("?")[0]);
        if (/\.(woff2?|ttf|otf)$/i.test(n)) names.add(n);
      }
    }
    if (names.size) try { localStorage.setItem(FONTS_DIR_KEY, JSON.stringify([...names])); } catch (e) {}
  }
  function manifestSourceFilenames(){
    const data = window.__CHART_FONTS_MANIFEST__;
    if (!data) return null;
    const list = Array.isArray(data) ? data : (data.fonts || []);
    const names = new Set();
    for (const item of list) {
      for (const f of item.faces || []) {
        const src = f.src || f.file || f.path;
        if (src) names.add(String(src).split("/").pop());
      }
    }
    return names;
  }
  function loadLocalFontsFromStoredFileList(){
    try {
      const names = JSON.parse(localStorage.getItem(FONTS_DIR_KEY) || "[]");
      if (!Array.isArray(names) || !names.length) return [];
      const allowed = manifestSourceFilenames();
      const filtered = allowed
        ? names.filter(n => allowed.has(String(n).split("/").pop()))
        : names;
      if (!filtered.length) return [];
      return groupFilesIntoFamilies(filtered.map(name => ({ name, url: resolveFontAssetUrl(name) })));
    } catch (e) { return []; }
  }
  function loadLocalFontsFromEmbeddedManifest(){
    if (!window.__CHART_FONTS_MANIFEST__) return [];
    return normalizeManifest(window.__CHART_FONTS_MANIFEST__);
  }
  function loadFontsManifestScript(){
    if (window.__CHART_FONTS_MANIFEST__) return Promise.resolve();
    return new Promise(resolve => {
      const s = document.createElement("script");
      s.src = fontFileRel("fonts-manifest.js");
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
  }
  async function loadLocalFontsFromManifest(){
    try {
      const r = await fetch(fontFileUrl("fonts.json"), { cache: "no-store" });
      if (!r.ok) return [];
      return normalizeManifest(await r.json());
    } catch (e) { return []; }
  }
  async function loadLocalFontsFromDirectoryListing(){
    try {
      const r = await fetch(fontsBaseUrl(), { cache: "no-store" });
      if (!r.ok) return [];
      const html = await r.text();
      if (!/<a\s+href=/i.test(html)) return [];
      const files = [];
      for (const m of html.matchAll(/href="([^"?#]+\.(?:woff2?|ttf|otf))"/gi)) {
        let href = decodeURIComponent(m[1]).replace(/^\.\//, "");
        if (href.includes("..")) continue;
        if (/^https?:/i.test(href)) continue;
        const name = href.split("/").pop();
        files.push({ name, url: resolveFontAssetUrl(name) });
      }
      return groupFilesIntoFamilies(files);
    } catch (e) { return []; }
  }
  async function collectLocalFontEntries(){
    await loadFontsManifestScript();
    const fromEmbedded = loadLocalFontsFromEmbeddedManifest();
    const chunks = [fromEmbedded];
    // Кэш localStorage — только если манифеста нет; иначе там остаются удалённые с диска шрифты
    if (!fromEmbedded.length) chunks.push(loadLocalFontsFromStoredFileList());
    if (location.protocol !== "file:") {
      const fromJson = await loadLocalFontsFromManifest();
      if (fromJson.length) chunks.push(fromJson);
      else chunks.push(await loadLocalFontsFromDirectoryListing());
    }
    const merged = mergeFontEntries(chunks.flat());
    if (fromEmbedded.length) saveFontsFileList(merged);
    return merged;
  }
  async function loadLocalFontsFromFolder(opts = {}){
    const replace = opts.replace !== false;
    const entries = await collectLocalFontEntries();
    if (!entries.length) {
      if (replace) updateLocalFontsStatus(0, opts.silent);
      return 0;
    }
    const n = registerLocalFontFamilies(entries, replace);
    saveFontsFileList(entries);
    if (!opts.silent) updateLocalFontsStatus(n);
    refreshFontSelects();
    return n;
  }
  function loadLocalFontsFromFileList(fileList, replace){
    const files = [...(fileList || [])].filter(f => /\.(woff2?|ttf|otf)$/i.test(f.name));
    if (!files.length) { updateLocalFontsStatus(0); return 0; }
    const entries = groupFilesIntoFamilies(files.map(f => ({
      name: f.webkitRelativePath || f.name,
      url: URL.createObjectURL(f)
    })));
    const n = registerLocalFontFamilies(entries, replace);
    saveFontsFileList(entries);
    updateLocalFontsStatus(n, false, "из выбранной папки");
    refreshFontSelects();
    render({ fontRefresh: true });
    return n;
  }
  function updateLocalFontsStatus(count, silent, source){
    const el = document.getElementById("localFontsStatus");
    if (!el || silent) return;
    if (!count) {
      el.textContent = L("Шрифты в Fonts/ не найдены. Добавьте файлы и выполните: python3 gen-fonts-manifest.py");
      return;
    }
    const names = LOCAL_FONT_OPTIONS.map(([, l]) => l).join(", ");
    const src = source ? ` (${L(source)})` : "";
    el.textContent = L("Добавлено семейств: {count}{src}. {names}", { count, src, names });
  }
  function normalizeFontCss(saved){
    const s = String(saved || "").trim();
    if (!s) return s;
    const exact = FONT_OPTIONS.find(([v]) => v === s);
    if (exact) return exact[0];
    if (LOCAL_FONT_CSS.has(s)) return s;
    const name = primaryFamily(s);
    const byLabel = FONT_OPTIONS.find(([, label]) => label === name);
    if (byLabel) return byLabel[0];
    const byFam = FONT_OPTIONS.find(([v]) => primaryFamily(v) === name);
    if (byFam) return byFam[0];
    const local = LOCAL_FONT_OPTIONS.find(([v]) => primaryFamily(v) === name);
    if (local) return local[0];
    return s;
  }
  function normalizeStyleFonts(style){
    if (!style?.text) return style;
    for (const k in style.text) {
      const t = style.text[k];
      if (t?.font) t.font = normalizeFontCss(t.font);
    }
    return style;
  }
  function refreshFontSelects(){
    document.querySelectorAll('select[data-path$=".font"]').forEach(sel => {
      const path = sel.getAttribute("data-path");
      const cur = path ? getPath(state, path) : sel.value;
      sel.innerHTML = fontOptionsHTML();
      if (cur != null && cur !== "") {
        if (![...sel.options].some(o => o.value === cur)) {
          const opt = document.createElement("option");
          opt.value = cur;
          opt.textContent = primaryFamily(cur) || cur;
          sel.appendChild(opt);
        }
        sel.value = cur;
      }
    });
    syncAllFaceDropdowns();
  }
  async function ensureChartFontsLoaded(){
    await ensureSpecFonts();
  }
  function bindAxisTitlesUI(){
    document.getElementById("btnResetAxisTitles")?.addEventListener("click", () => {
      syncAxisTitlesFromFields(false);
      render();
    });
  }
  function bindLocalFontsUI(){
    document.getElementById("btnReloadLocalFonts")?.addEventListener("click", async () => {
      const n = await loadLocalFontsFromFolder({ replace: true, silent: false });
      if (n) render({ fontRefresh: true });
    });
    document.getElementById("localFontsPicker")?.addEventListener("change", e => {
      if (e.target.files?.length) loadLocalFontsFromFileList(e.target.files, true);
      e.target.value = "";
    });
  }

  /* ── Шрифты ── */
  const FONT_OPTIONS = [
    ["system-ui, sans-serif", "Системный"],
    ["Arial, sans-serif", "Arial"],
    ["Verdana, sans-serif", "Verdana"],
    ["'Times New Roman', sans-serif", "Times New Roman"],
    ["Georgia, sans-serif", "Georgia"],
    ["'PT Sans', sans-serif", "PT Sans"],
    ["'PT Sans Narrow', sans-serif", "PT Sans Narrow"],
    ["'PT Sans Caption', sans-serif", "PT Sans Caption"],
    ["'PT Serif', serif", "PT Serif"],
    ["'PT Serif Caption', serif", "PT Serif Caption"],
    ["'PT Mono', monospace", "PT Mono"],
    ["'Open Sans', sans-serif", "Open Sans"],
    ["'Noto Sans', sans-serif", "Noto Sans"],
    ["'Noto Serif', serif", "Noto Serif"],
    ["'IBM Plex Sans', sans-serif", "IBM Plex Sans"],
    ["'IBM Plex Serif', serif", "IBM Plex Serif"],
    ["'IBM Plex Mono', monospace", "IBM Plex Mono"],
    ["'Fira Sans', sans-serif", "Fira Sans"],
    ["'EB Garamond', serif", "EB Garamond"],
    ["'Vollkorn', serif", "Vollkorn"],
    ["'Vollkorn SC', serif", "Vollkorn SC"],
    ["'Playfair', serif", "Playfair"],
    ["'Playfair Display', serif", "Playfair Display"],
    ["'Playfair Display SC', serif", "Playfair Display SC"],
    ["'Inter', sans-serif", "Inter"],
    ["'JetBrains Mono', monospace", "JetBrains Mono"],
    ["'Source Sans 3', sans-serif", "Source Sans 3"],
    ["'Source Serif 4', serif", "Source Serif 4"],
    ["'Source Code Pro', monospace", "Source Code Pro"],
    ["'Source Sans Pro', sans-serif", "Source Sans Pro"],
    ["'Source Serif Pro', serif", "Source Serif Pro"],
    ["'Cormorant', serif", "Cormorant"],
    ["'Montserrat', sans-serif", "Montserrat"],
    ["'Golos Text', sans-serif", "Golos Text"],
    ["'Literata', serif", "Literata"],
    ["'Roboto', sans-serif", "Roboto"],
    ["'Roboto Serif', serif", "Roboto Serif"],
    ["'Roboto Mono', monospace", "Roboto Mono"],
    ["'Roboto Slab', serif", "Roboto Slab"],
    ["'Roboto Condensed', sans-serif", "Roboto Condensed"]
  ];
  function fontOptionsHTML(){
    const base = FONT_OPTIONS.map(([v,l]) => `<option value="${v}">${l}</option>`).join("");
    if (!LOCAL_FONT_OPTIONS.length) return base;
    const local = LOCAL_FONT_OPTIONS.map(([v,l]) =>
      `<option value="${v}">${String(l).replace(/</g, "&lt;")}</option>`
    ).join("");
    return base + `<optgroup label="Локальные (Fonts/)">${local}</optgroup>`;
  }
  function isLocalFontFamily(famCss){ return LOCAL_FONT_CSS.has(famCss); }

  const WEIGHT_LABELS = {
    100: "100 Thin", 200: "200 Extra Light", 300: "300 Light", 400: "400 Regular",
    500: "500 Medium", 600: "600 Semibold", 700: "700 Bold", 800: "800 Extra Bold", 900: "900 Black"
  };
  // Доступные начертания по семейству (веса; курсив — где есть в Google Fonts / Fonts/).
  const FONT_FACES = {};
  const WEB_FONT_NO_ITALIC = new Set(["'PT Mono', monospace"]);
  const FONT_WEIGHTS = {
    "system-ui, sans-serif":           [100, 200, 300, 400, 500, 600, 700, 800, 900],
    "Arial, sans-serif":               [100, 200, 300, 400, 500, 600, 700, 800, 900],
    "Verdana, sans-serif":             [100, 200, 300, 400, 500, 600, 700, 800, 900],
    "'Times New Roman', sans-serif":   [100, 200, 300, 400, 500, 600, 700, 800, 900],
    "Georgia, sans-serif":             [100, 200, 300, 400, 500, 600, 700, 800, 900],
    "'PT Sans', sans-serif":            [400, 700],
    "'PT Sans Narrow', sans-serif":    [400, 700],
    "'PT Sans Caption', sans-serif":   [400, 700],
    "'PT Serif', serif":               [400, 700],
    "'PT Serif Caption', serif":       [400],
    "'PT Mono', monospace":            [400],
    "'Open Sans', sans-serif":         [300, 400, 500, 600, 700, 800],
    "'Noto Sans', sans-serif":         [400, 500, 600, 700],
    "'Noto Serif', serif":              [400, 500, 600, 700],
    "'IBM Plex Sans', sans-serif":      [300, 400, 500, 600, 700],
    "'IBM Plex Serif', serif":          [300, 400, 500, 600, 700],
    "'IBM Plex Mono', monospace":       [300, 400, 500, 600, 700],
    "'Fira Sans', sans-serif":          [300, 400, 500, 600, 700, 800],
    "'EB Garamond', serif":              [400, 500, 600, 700, 800],
    "'Vollkorn', serif":                [400, 500, 600, 700, 800, 900],
    "'Vollkorn SC', serif":             [400, 600, 700, 900],
    "'Playfair', serif":                 [400, 500, 600, 700],
    "'Playfair Display', serif":        [400, 500, 600, 700, 800, 900],
    "'Playfair Display SC', serif":     [400, 700],
    "'Inter', sans-serif":              [300, 400, 500, 600, 700, 800],
    "'JetBrains Mono', monospace":      [300, 400, 500, 600, 700],
    "'Source Sans 3', sans-serif":      [300, 400, 500, 600, 700, 800],
    "'Source Serif 4', serif":          [300, 400, 500, 600, 700, 800],
    "'Source Code Pro', monospace":     [300, 400, 500, 600, 700],
    "'Source Sans Pro', sans-serif":    [300, 400, 600, 700],
    "'Source Serif Pro', serif":        [400, 600, 700],
    "'Cormorant', serif":               [300, 400, 500, 600, 700],
    "'Montserrat', sans-serif":         [300, 400, 500, 600, 700, 800, 900],
    "'Golos Text', sans-serif":         [400, 500, 600, 700],
    "'Literata', serif":                [400, 500, 600, 700, 800],
    "'Roboto', sans-serif":             [100, 300, 400, 500, 700, 900],
    "'Roboto Serif', serif":            [100, 300, 400, 500, 700, 900],
    "'Roboto Mono', monospace":         [100, 300, 400, 500, 700],
    "'Roboto Slab', serif":             [100, 300, 400, 700, 900],
    "'Roboto Condensed', sans-serif":   [300, 400, 700]
  };
  function dedupeFontFaces(faces){
    const seen = new Set(), out = [];
    for (const f of faces) {
      const key = `${f.weight}|${f.italic ? 1 : 0}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ weight: f.weight, italic: !!f.italic });
    }
    return out.sort((a, b) => a.weight - b.weight || (a.italic ? 1 : 0) - (b.italic ? 1 : 0));
  }
  function webFontHasItalic(fontCss){ return !WEB_FONT_NO_ITALIC.has(fontCss); }
  function fontFacesFor(fontCss){
    if (FONT_FACES[fontCss]?.length) return FONT_FACES[fontCss];
    const weights = FONT_WEIGHTS[fontCss] || FONT_WEIGHTS[SYSTEM_FONT];
    const italic = isLocalFontFamily(fontCss) ? false : webFontHasItalic(fontCss);
    const out = [];
    for (const w of weights) {
      out.push({ weight: w, italic: false });
      if (italic) out.push({ weight: w, italic: true });
    }
    return out.length ? out : [{ weight: 400, italic: false }];
  }
  function fontWeightsFor(fontCss){
    return [...new Set(fontFacesFor(fontCss).map(f => f.weight))].sort((a, b) => a - b);
  }
  function nearestWeight(w, weights){
    return weights.reduce((best, x) => Math.abs(x - w) < Math.abs(best - w) ? x : best, weights[0]);
  }
  function nearestFace(cur, faces){
    if (!faces.length) return { weight: 400, italic: false };
    let best = faces[0], bestScore = Infinity;
    for (const f of faces) {
      const score = Math.abs(f.weight - cur.weight) + (f.italic !== cur.italic ? 1000 : 0);
      if (score < bestScore) { bestScore = score; best = f; }
    }
    return best;
  }
  function regularWeightFor(fontCss){
    const w = fontWeightsFor(fontCss);
    if (w.includes(400)) return 400;
    if (w.includes(300)) return 300;
    return w[0];
  }
  function boldWeightFor(fontCss){
    const w = fontWeightsFor(fontCss);
    if (w.includes(700)) return 700;
    if (w.includes(600)) return 600;
    return w[w.length - 1];
  }
  function isBoldWeight(fontCss, weight){
    return weight >= boldWeightFor(fontCss);
  }
  function faceSelectValue(weight, italic){
    return `${weight}:${italic ? 1 : 0}`;
  }
  function faceLabel(face){
    const base = WEIGHT_LABELS[face.weight] || String(face.weight);
    return face.italic ? `${base} Italic` : base;
  }
  function faceOptionsHTML(faces){
    return faces.map(f => `<option value="${faceSelectValue(f.weight, f.italic)}">${faceLabel(f)}</option>`).join("");
  }
  function syncFaceDropdown(textKey){
    const sel = document.querySelector(`select[data-face-for="${textKey}"]`);
    const t = state.style.text[textKey];
    if (!sel || !t) return;
    const faces = fontFacesFor(t.font || SYSTEM_FONT);
    const cur = { weight: t.weight != null ? t.weight : 400, italic: !!t.italic };
    const clamped = nearestFace(cur, faces);
    if (clamped.weight !== cur.weight || clamped.italic !== cur.italic) {
      t.weight = clamped.weight;
      t.italic = clamped.italic;
    }
    t.bold = isBoldWeight(t.font, t.weight);
    sel.innerHTML = faceOptionsHTML(faces);
    sel.value = faceSelectValue(t.weight, t.italic);
    syncBoldButton(textKey);
    syncItalicButton(textKey);
  }
  function syncBoldButton(textKey){
    const btn = document.querySelector(`[data-toggle="style.text.${textKey}.bold"]`);
    if (btn) btn.classList.toggle("on", !!state.style.text[textKey]?.bold);
  }
  function syncItalicButton(textKey){
    const btn = document.querySelector(`[data-toggle="style.text.${textKey}.italic"]`);
    if (btn) btn.classList.toggle("on", !!state.style.text[textKey]?.italic);
  }
  function syncAllFaceDropdowns(){ TEXTS.forEach(t => syncFaceDropdown(t.key)); }
  function syncAllBoldButtons(){ TEXTS.forEach(t => syncBoldButton(t.key)); }
  function syncAllItalicButtons(){ TEXTS.forEach(t => syncItalicButton(t.key)); }

  function visibleTextKeys(){
    const isPt = state.chartType === "point";
    return TEXTS.filter(t => !t.pointOnly || isPt).map(t => t.key);
  }
  function commonAllTextsFont(){
    const fonts = [...new Set(visibleTextKeys().map(k => state.style.text[k]?.font).filter(Boolean))];
    return fonts.length === 1 ? fonts[0] : "";
  }
  function commonAllTextsColor(){
    const colors = [...new Set(visibleTextKeys().map(k => state.style.text[k]?.color).filter(Boolean))];
    return colors.length === 1 ? colors[0] : null;
  }
  function applyFontToAllTexts(font){
    for (const key of Object.keys(state.style.text)) {
      const t = state.style.text[key];
      if (!t) continue;
      t.font = font;
      const face = nearestFace(
        { weight: t.weight != null ? t.weight : 400, italic: !!t.italic },
        fontFacesFor(font)
      );
      t.weight = face.weight;
      t.italic = face.italic;
      t.bold = isBoldWeight(font, t.weight);
    }
    syncAllTextsFontSelect();
  }
  function applyColorToAllTexts(color){
    for (const key of Object.keys(state.style.text)) {
      const t = state.style.text[key];
      if (!t) continue;
      t.color = color;
    }
    syncAllTextsColorInput();
  }
  function initAllTextsFontOptions(){
    const sel = document.getElementById("allTextsFont");
    if (!sel) return;
    const cur = commonAllTextsFont();
    sel.innerHTML = fontOptionsHTML();
    if (cur && [...sel.options].some(o => o.value === cur)) sel.value = cur;
    else if (state.style.text.title?.font && [...sel.options].some(o => o.value === state.style.text.title.font))
      sel.value = state.style.text.title.font;
  }
  function syncAllTextsFontSelect(){
    const sel = document.getElementById("allTextsFont");
    if (!sel) return;
    const common = commonAllTextsFont();
    if (common && [...sel.options].some(o => o.value === common)) sel.value = common;
  }
  function syncTextColorInputs(){
    document.querySelectorAll("[data-path^='style.text.'][data-path$='.color']").forEach(el => {
      if (el.id === "allTextsColor") return;
      syncColorHexField(el);
    });
  }
  function syncAllTextsColorInput(){
    const inp = document.getElementById("allTextsColor");
    if (!inp) return;
    const common = commonAllTextsColor();
    const fallback = state.style.text.title?.color || defaultState().style.text.title?.color || "#2b2b29";
    const h = colorInputHex(common || fallback);
    inp.value = h;
    const hex = inp.closest(".color-field")?.querySelector(".color-hex");
    if (hex) hex.value = h.toUpperCase();
    inp.title = L(common
      ? "Один цвет для всех надписей"
      : "Сейчас у надписей разные цвета — выберите, чтобы унифицировать");
  }
  function bindAllTextsFont(){
    const sel = document.getElementById("allTextsFont");
    if (!sel || sel._bound) return;
    sel._bound = true;
    sel.addEventListener("change", async () => {
      const font = sel.value;
      if (!font) return;
      applyFontToAllTexts(font);
      document.querySelectorAll("[data-path$='.font'][data-type='text']").forEach(el => {
        if (el.id === "allTextsFont") return;
        el.value = font;
      });
      refreshFontSelects();
      syncAllFaceDropdowns();
      syncAllBoldButtons();
      await ensureSpecFonts();
      render({ immediate: true, fontRefresh: true });
    });
  }
  function bindAllTextsColor(){
    const inp = document.getElementById("allTextsColor");
    const field = inp?.closest(".color-field");
    if (!inp || !field || inp._allTextsColorBound) return;
    inp._allTextsColorBound = true;
    let hex = field.querySelector(".color-hex");
    if (!hex) {
      hex = document.createElement("input");
      hex.type = "text";
      hex.className = "color-hex";
      hex.autocomplete = "off";
      hex.spellcheck = false;
      hex.placeholder = "#RRGGBB";
      hex.title = L("HEX — вставьте цвет из Figma");
      field.appendChild(hex);
    }
    inp.dataset.colorCtrl = "1";
    const applyAll = h => {
      applyColorToAllTexts(h);
      syncTextColorInputs();
      render({ immediate: true });
    };
    bindColorHexInput(inp, hex, applyAll);
    const onApply = () => applyAll(colorInputHex(inp.value));
    inp.addEventListener("input", onApply);
    inp.addEventListener("change", onApply);
  }

  function textAlignSelectHtml(path){
    return `<select data-path="${path}" data-type="text" style="flex:1;">
      <option value="left">Слева</option>
      <option value="center">По центру</option>
      <option value="right">Справа</option>
    </select>`;
  }
  /* ── Генерация правой панели: оформление надписей ── */
  function textStyleRow(key, label){
    const b = `style.text.${key}`;
    const def = defaultState().style.text[key] || textDefault();
    const alignRow = CHROME_ALIGN_TEXT_KEYS.has(key) ? `
      <div class="row" style="margin:6px 0 0;">
        <label style="flex:1;">Выравнивание</label>
        ${textAlignSelectHtml(`${b}.align`)}
      </div>` : "";
    return `<div class="field text-style">
      <label class="panel-element-title">${label}</label>
      <select data-path="${b}.font" data-type="text">${fontOptionsHTML()}</select>
      <div class="row">
        <input type="number" data-path="${b}.size" data-type="num" min="6" max="72" step="1" />
        <input type="color" data-path="${b}.color" data-type="text" />
        <input type="number" class="op" title="Прозрачность" data-path="${b}.opacity" data-type="num" min="0" max="1" step="0.05" />
        <button type="button" class="tgl" data-toggle="${b}.bold" title="Жирный">Ж</button>
        <button type="button" class="tgl" data-toggle="${b}.italic" title="Курсив">К</button>
      </div>
      <div class="row" style="margin:6px 0 0;">
        <select data-face-for="${key}" title="Начертание" style="flex:1;">${faceOptionsHTML(fontFacesFor(def.font))}</select>
      </div>
      ${alignRow}
      <div class="row" style="margin:6px 0 0;gap:6px;">
        <span class="panel-field-label">Интерлиньяж</span>
        <input type="number" data-path="${b}.lineHeight.value" data-type="num" min="0" max="500" step="1" style="width:56px;" title="Значение" />
        <select data-path="${b}.lineHeight.unit" data-type="text" style="width:52px;flex:none;">
          <option value="percent">%</option>
          <option value="px">px</option>
        </select>
      </div>
    </div>`;
  }
  function buildTextStyles(){
    const isPt = state.chartType === "point";
    document.getElementById("textStyles").innerHTML =
      TEXTS.filter(t => !t.pointOnly || isPt).map(t => textStyleRow(t.key, t.label)).join("");
    initAllTextsFontOptions();
    bindAllTextsFont();
    bindAllTextsColor();
    syncAllTextsColorInput();
    bindGeneric();
    enhanceColorInputs(document.getElementById("textStyles"));
    syncAllFaceDropdowns();
    syncAllBoldButtons();
    syncAllItalicButtons();
    syncAllTextsFontSelect();
  }

  /* ── Генерация правой панели: настройки оси ── */
  function axisBlock(which){
    const a = `style.axes.${which}`;
    const sw = (path, id) => `<span class="switch"><input type="checkbox"${id ? ` id="${id}"` : ""} data-path="${path}" data-type="bool" /><span class="track"></span></span>`;
    const sub = txt => `<p class="panel-sub">${txt}</p>`;
    const posFld = which === "x"
      ? `<div class="field"><label>Расположение</label>
          <select data-path="${a}.position" data-type="text">
            <option value="bottom">Снизу</option>
            <option value="top">Сверху</option>
          </select></div>`
      : `<div class="field"><label>Расположение</label>
          <select data-path="${a}.position" data-type="text">
            <option value="left">Слева</option>
            <option value="right">Справа</option>
          </select></div>`;
    return `
      ${posFld}
      ${sub("Заголовок оси")}
      <div class="row"><label for="axisTitleShow-${which}">Показывать заголовок оси</label>${sw(a+".title.show", `axisTitleShow-${which}`)}</div>
      <div class="field"><label for="axisTitleAlign-${which}">Выравнивание</label>
        <select id="axisTitleAlign-${which}" data-path="${a}.title.align" data-type="text">
          <option value="center">По центру</option>
          ${which === "x"
            ? `<option value="left">Слева</option><option value="right">Справа</option>`
            : `<option value="top">Сверху</option><option value="bottom">Снизу</option>`}
        </select></div>
      <div class="row"><label>До подписей засечек, px</label><input type="number" data-path="${a}.title.gap" data-type="num" min="0" max="120" step="1" /></div>
      <p class="panel-sub">Линия оси</p>
      <div class="row"><label>Показывать</label>${sw(a+".line.show")}</div>
      <div class="row"><label>Цвет</label><input type="color" data-path="${a}.line.color" data-type="text" /><input type="number" class="op" title="Прозрачность" data-path="${a}.line.opacity" data-type="num" min="0" max="1" step="0.05" /></div>
      <div class="row"><label>Толщина</label><input type="number" data-path="${a}.line.width" data-type="num" min="0" max="8" step="0.5" /></div>
      ${sub("Засечки и подписи")}
      <div class="row"><label for="axisTicksShow-${which}">Показывать засечки</label>${sw(a+".ticks.show", `axisTicksShow-${which}`)}</div>
      <div class="row"><label>Толщина</label><input type="number" data-path="${a}.ticks.width" data-type="num" min="0" max="8" step="0.5" /></div>
      <div class="row"><label>Длина</label><input type="number" data-path="${a}.ticks.length" data-type="num" min="0" max="40" step="1" /></div>
      <div class="row"><label for="axisTickLabelsShow-${which}">Показывать подписи</label>${sw(a+".labels.show", `axisTickLabelsShow-${which}`)}</div>
      <div class="field"><label for="axisTickLabelsAlign-${which}">Выравнивание подписей</label>
        <select id="axisTickLabelsAlign-${which}" data-path="${a}.labels.align" data-type="text">
          <option value="auto">Авто</option>
          <option value="left">По левому краю</option>
          <option value="center">По центру</option>
          <option value="right">По правому краю</option>
        </select></div>
      <div class="row"><label>Отступ от засечки</label><input type="number" data-path="${a}.labels.padding" data-type="num" min="0" max="40" step="1" /></div>
      <div id="axisTickControls-${which}"></div>
      <div class="field"><label>Ориентация</label>
        <select data-path="${a}.labels.angle" data-type="num">
          <option value="0">Горизонтально</option>
          <option value="90">Вертикально</option>
          <option value="-90">Вертикально (вниз)</option>
        </select>
      </div>
      ${sub("Сетка")}
      <div class="row"><label>Показывать</label>${sw(a+".grid.show")}</div>
      <div class="row"><label>Цвет</label><input type="color" data-path="${a}.grid.color" data-type="text" /><input type="number" class="op" title="Прозрачность" data-path="${a}.grid.opacity" data-type="num" min="0" max="1" step="0.05" /></div>
      <div class="row"><label>Толщина</label><input type="number" data-path="${a}.grid.width" data-type="num" min="0" max="8" step="0.5" /></div>
      ${sub("Диапазон значений (для числовой оси)")}
      <div id="axisNumericRange-${which}">
        <p class="panel-note">Пустые минимум и максимум — шкала по данным автоматически.</p>
        <div class="row"><label>Минимум</label><input type="number" data-path="${a}.range.min" data-type="numOrNull" step="any" placeholder="авто" /></div>
        <div class="row"><label>Максимум</label><input type="number" data-path="${a}.range.max" data-type="numOrNull" step="any" placeholder="авто" /></div>
      </div>
      ${sub("Опорные линии")}
      <div id="axisReferences-${which}">
        ${REFERENCE_STATISTICS.map(([key, label]) => {
          const id = `axisReference-${which}-${key}`;
          return `<div class="row"><label for="${id}">${label}</label>${sw(`${a}.referenceLines.${key}`, id)}</div>`;
        }).join("")}
        <div class="row"><label for="axisReferenceOpacity-${which}">Прозрачность</label>
          <input id="axisReferenceOpacity-${which}" type="number" data-path="${a}.referenceLines.opacity" data-type="num" min="0" max="1" step="0.05" />
        </div>
        <div class="row"><label for="axisReferenceLabels-${which}">Показывать подписи линий</label>${sw(`${a}.referenceLines.showLabels`, `axisReferenceLabels-${which}`)}</div>
        <div class="field"><label for="axisReferencePosition-${which}">
          ${which === "x" ? "Подписи вертикальных линий" : "Подписи горизонтальных линий"}
        </label>
          <select id="axisReferencePosition-${which}" data-path="${a}.referenceLines.labelPosition" data-type="text">
            ${REFERENCE_LABEL_POSITIONS.map(([key, vertical, horizontal]) =>
              `<option value="${key}">${which === "x" ? vertical : horizontal}</option>`
            ).join("")}
          </select></div>
        <div id="axisCustomReferences-${which}" hidden>
          <div data-reference-list></div>
          <button type="button" class="btn" data-reference-add>Добавить опорную линию</button>
        </div>
      </div>
    `;
  }
  function axisTickControls(which){
    const path = `style.axes.${which}.labels`;
    const axis = axisField(which);
    const type = axis?.type;
    const temporal = type === "temporal";
    const decimal = dataFormats().decimal;
    const exampleDate = day => dataFormats().date.format(Date.UTC(2026, 11, day)).replace(/[\u061c\u200e\u200f]/g, "");
    const ticks = temporal ? `${exampleDate(1)}; ${exampleDate(8)}; ${exampleDate(15)}`
      : (isBarStackNorm(state.chartType) ? "0; 25; 50; 75; 100" : `0; 12${decimal}5; 25`);
    const tickList = `
      <div class="field"><label for="axisManualTicks-${which}">Ручные отметки</label>
        <textarea id="axisManualTicks-${which}" data-path="${path}.${temporal ? "timeTicks" : "numericTicks"}" data-type="text" rows="3"
          placeholder="${escHtml(ticks)}" aria-describedby="axisManualTicksHint-${which} axisManualTicksError-${which}"></textarea>
        <div id="axisManualTicksHint-${which}">
          <p class="panel-note">${escHtml(L("Разделяйте отметки новой строкой или точкой с запятой, например {example}. Пустой список использует автоматические отметки.", { example: ticks }))}</p>
          ${temporal ? `
            <p class="panel-note">${escHtml(L("Для ряда с заданным шагом пишите {example}.", { example: `${exampleDate(1)} .. ${exampleDate(31)} / 7d` }))}</p>
            <p class="panel-note">Шаг можно задавать в секундах (s), минутах (min), часах (h), днях (d), неделях (w), календарных месяцах (mo) и годах (y). Конечная дата входит в ряд, если на неё попадает шаг.</p>
          ` : (isBarStackNorm(state.chartType) ? `<p class="panel-note">Указывайте отметки в процентных пунктах.</p>` : "")}
        </div>
        <p class="panel-note axis-input-error" id="axisManualTicksError-${which}" role="status" hidden></p>
      </div>`;
    const format = axisHasDates(axis) ? `
      <div class="field"><label for="axisTimeFormat-${which}">Формат даты и времени</label>
        <select id="axisTimeFormat-${which}" data-path="${path}.timeFormat" data-type="text">
          ${TIME_FORMAT_PRESETS.map(([key, label]) => `<option value="${key}">${label}</option>`).join("")}
        </select></div>
      <div class="field" id="customTimeFormatRow-${which}" hidden>
        <label for="customTimeFormat-${which}">Свой формат</label>
        <input id="customTimeFormat-${which}" type="text" data-path="${path}.customTimeFormat" data-type="text"
          placeholder="%-d %b %Y" aria-describedby="customTimeFormatHint-${which}" />
        <p class="panel-note" id="customTimeFormatHint-${which}">Используйте %d для дня, %m для номера месяца, %b или %B для его названия, %Y для года, %H:%M:%S для времени. Минус убирает ведущий ноль (%-d), %% выводит знак процента. Пробелы и знаки препинания выводятся как есть.</p>
      </div>` : "";
    if (temporal) return `
      <div class="field"><label for="axisTimeStart-${which}">Начало шкалы</label>
        <input id="axisTimeStart-${which}" type="text" data-path="style.axes.${which}.range.start" data-type="text"
          placeholder="${escHtml(exampleDate(1))}" aria-describedby="axisTimeRangeHint-${which} axisTimeRangeError-${which}" /></div>
      <div class="field"><label for="axisTimeEnd-${which}">Конец шкалы</label>
        <input id="axisTimeEnd-${which}" type="text" data-path="style.axes.${which}.range.end" data-type="text"
          placeholder="${escHtml(exampleDate(31))}" aria-describedby="axisTimeRangeHint-${which} axisTimeRangeError-${which}" /></div>
      <p class="panel-note" id="axisTimeRangeHint-${which}">${escHtml(L("Введите дату как {date} или {dateTime} со временем. Подходит также формат ISO, например 2026-12-18T09:30Z. Время без часового пояса считается UTC. Пустая граница определяется по данным и отметкам.", {
        date: exampleDate(18), dateTime: exampleDate(18) + " 09:30"
      }))}</p>
      <p class="panel-note axis-input-error" id="axisTimeRangeError-${which}" role="status" hidden></p>
      <div class="row"><label>Количество отрезков</label><input type="number" data-path="${path}.divisions" data-type="num" min="1" max="1000" step="1" /></div>
      <div class="field"><label>Опорная дата</label><select data-path="${path}.anchor" data-type="text"><option value="first">Первая</option><option value="last">Последняя</option></select></div>
      ${tickList}
      ${format}`;
    if (type === "quantitative") return `
      <div class="row"><label>${isBarStackNorm(state.chartType) && which === valueAxisChannel() ? "Шаг, п. п." : "Шаг значений"}</label><input type="number" data-path="${path}.numericStep" data-type="numOrNull" min="0" step="any" /></div>
      <p class="panel-note">Пустой шаг — автоматически на 5 отрезков.</p>
      ${tickList}
      ${numberFormatControls(`axisNumberFormat-${which}`, `${path}.numberFormat`)}`;
    return `<div class="row"><label>Пропускать подписей</label><input type="number" data-path="${path}.skip" data-type="num" min="0" step="1" /></div>${format}`;
  }
  function showAxisInputError(id, message){
    const el = document.getElementById(id);
    if (!el) return;
    if (el.textContent !== message) el.textContent = message;
    el.hidden = !message;
  }
  function syncCustomReferenceControls(which, quant){
    const host = document.getElementById(`axisCustomReferences-${which}`);
    host.hidden = !quant;
    const list = host.querySelector("[data-reference-list]");
    if (!quant) {
      if (list.dataset.rows !== undefined) {
        list.replaceChildren();
        delete list.dataset.rows;
      }
      return;
    }
    const lines = state.style.axes[which].referenceLines.custom;
    const percent = isBarStackNorm(state.chartType) && which === valueAxisChannel();
    const key = `${lines.length}|${percent}`;
    if (list.dataset.rows === key) return;
    list.dataset.rows = key;
    const valueLabel = percent ? "Значение, п. п." : "Значение";
    list.innerHTML = lines.map((line, index) => {
      const path = `style.axes.${which}.referenceLines.custom.${index}`;
      return `<div class="row">
        <input type="number" step="any" aria-label="${valueLabel}" placeholder="${valueLabel}"
          data-path="${path}.value" data-type="numOrNull" value="${line.value ?? ""}" />
        <input type="text" aria-label="Подпись линии" placeholder="Подпись линии"
          data-path="${path}.label" data-type="text" value="${escHtml(line.label)}" />
        <button type="button" class="btn icon" data-reference-remove="${index}" title="Удалить опорную линию" aria-label="Удалить опорную линию">×</button>
      </div>`;
    }).join("");
    bindGeneric();
  }
  function bindCustomReferenceControls(which){
    const host = document.getElementById(`axisCustomReferences-${which}`);
    const add = host.querySelector("[data-reference-add]");
    host.addEventListener("click", event => {
      const remove = event.target.closest("[data-reference-remove]");
      if (!remove && event.target !== add) return;
      const lines = state.style.axes[which].referenceLines.custom;
      const index = remove ? Number(remove.dataset.referenceRemove) : lines.length;
      if (remove) lines.splice(index, 1);
      else lines.push({ value: null, label: "" });
      render();
      const inputs = host.querySelectorAll("input[type=number]");
      (inputs[Math.min(index, inputs.length - 1)] || add).focus();
    });
  }
  function syncAxisTickControls(){
    for (const which of ["x", "y"]) {
      const host = document.getElementById(`axisTickControls-${which}`);
      if (!host) continue;
      const axis = axisField(which);
      const numericRange = document.getElementById(`axisNumericRange-${which}`)?.closest(".panel-group");
      if (numericRange) numericRange.hidden = !axis?.quant;
      const references = document.getElementById(`axisReferences-${which}`);
      if (references) {
        references.hidden = !axis?.quant && axis?.type !== "temporal";
        const group = references.closest(".panel-group");
        if (group) group.hidden = references.hidden;
        const zero = document.getElementById(`axisReference-${which}-zero`)?.closest(".row");
        if (zero) zero.style.display = axis?.quant ? "" : "none";
        syncCustomReferenceControls(which, axis?.quant);
      }
      const type = [axis?.type, axisHasDates(axis), isBarStackNorm(state.chartType), state.dataLocale, i18nLang()].join("|");
      if (host.dataset.axisType !== type) {
        host.innerHTML = axisTickControls(which);
        host.dataset.axisType = type;
        bindGeneric();
        syncNumberFormatControls();
      }
      host.querySelectorAll("[data-path]").forEach(el => {
        if (document.activeElement !== el) el.value = getPath(state, el.dataset.path) ?? "";
        if (el.dataset.path.endsWith(".numericStep")) el.placeholder = String(axisTickLayout(which).step);
      });
      const custom = document.getElementById(`customTimeFormatRow-${which}`);
      if (custom) custom.hidden = state.style.axes[which].labels.timeFormat !== "custom";
      const ticks = document.getElementById(`axisManualTicks-${which}`);
      if (ticks) {
        const { error } = readAxisTicks(getPath(state, ticks.dataset.path), axis.type === "temporal");
        ticks.setAttribute("aria-invalid", String(Boolean(error)));
        const message = error === "tooMany" ? L("В списке больше {max} отметок.", { max: MAX_AXIS_TICKS })
          : error ? L("Проверьте формат ручных отметок.") : "";
        showAxisInputError(`axisManualTicksError-${which}`, message);
      }
      if (axis?.type === "temporal") {
        const { invalidStart, invalidEnd, reversed } = timeAxisBounds(state.style.axes[which].range);
        document.getElementById(`axisTimeStart-${which}`).setAttribute("aria-invalid", String(invalidStart || reversed));
        document.getElementById(`axisTimeEnd-${which}`).setAttribute("aria-invalid", String(invalidEnd || reversed));
        const message = reversed ? L("Начало шкалы должно быть раньше конца.")
          : (invalidStart || invalidEnd ? L("Проверьте формат даты в границах шкалы.") : "");
        showAxisInputError(`axisTimeRangeError-${which}`, message);
      }
    }
  }
  function buildAxes(){
    document.getElementById("axisX").innerHTML = axisBlock("x");
    document.getElementById("axisY").innerHTML = axisBlock("y");
    for (const which of ["x", "y"]) bindCustomReferenceControls(which);
    refreshPanelSubGroups(document.getElementById("axisX"));
    refreshPanelSubGroups(document.getElementById("axisY"));
    syncAxisTickControls();
    bindGeneric();
    enhanceColorInputs(document.getElementById("axisX"));
    enhanceColorInputs(document.getElementById("axisY"));
  }

  /* ── Генерация правой панели: концевые маркеры ── */
  const emSwitch = path => `<span class="switch"><input type="checkbox" data-path="${path}" data-type="bool" /><span class="track"></span></span>`;
  const END_LABEL_SIDES = [["left", "Слева (начало линии)"], ["right", "Справа (конец линии)"]];
  function syncEndLabelControls(){
    const host = document.getElementById("endLabelOverrides");
    if (!host) return;
    const seriesValues = hasEndLabels() ? endLabelSeriesValues() : [];
    document.getElementById("endLabelTableHint").hidden = seriesValues.length <= 1;
    host.hidden = seriesValues.length !== 1;
    if (host.hidden) return;
    const select = host.querySelector("select");
    const em = state.style.endMarkers;
    const activeSides = [...select.options].filter(option => {
      option.hidden = option.disabled = !em[option.value].label;
      return !option.disabled;
    });
    if (!em[select.value]?.label) select.value = activeSides[0].value;
    select.closest(".field").hidden = activeSides.length <= 1;
    const custom = em[select.value].labelOverrides.find(entry => entry.series === seriesValues[0]);
    for (const input of host.querySelectorAll("[data-end-label-part]")) {
      const part = input.dataset.endLabelPart;
      input.closest(".field").hidden = !(part === "name" ? em.showName : em.showValue);
      const text = custom?.[part] ?? "";
      if (input.value !== text) input.value = text;
    }
  }
  function bindEndLabelControls(){
    const host = document.getElementById("endLabelOverrides");
    const select = host.querySelector("select");
    select.addEventListener("change", syncEndLabelControls);
    host.addEventListener("input", event => {
      const part = event.target.dataset.endLabelPart;
      if (!part || host.hidden) return;
      const [series] = endLabelSeriesValues();
      const overrides = state.style.endMarkers[select.value].labelOverrides;
      const index = overrides.findIndex(entry => entry.series === series);
      const custom = { series, name: "", value: "", ...overrides[index], [part]: event.target.value };
      if (index >= 0) overrides.splice(index, 1);
      if (custom.name || custom.value) overrides.push(custom);
      render();
    });
  }
  function endMarkerSide(side, label){
    const b = `style.endMarkers.${side}`;
    return `
      <p class="panel-sub">${label}</p>
      <div class="row"><label>Показывать маркер</label>${emSwitch(b + ".marker")}</div>
      <div class="row"><label>Диаметр маркера, px</label><input type="number" data-path="${b}.markerSize" data-type="num" min="0" max="40" step="1" /></div>
      <div class="row"><label>Обводка маркера</label>${emSwitch(b + ".markerStroke")}</div>
      <div class="row"><label>Цвет обводки</label><input type="color" data-path="${b}.markerStrokeColor" data-type="text" /><input type="number" class="op" title="Прозрачность" data-path="${b}.markerStrokeOpacity" data-type="num" min="0" max="1" step="0.05" /></div>
      <div class="row"><label>Толщина обводки, px</label><input type="number" data-path="${b}.markerStrokeWidth" data-type="num" min="0" max="10" step="0.5" /></div>
    `;
  }
  function endMarkerLabelCfg(key, label){
    const b = `style.endMarkers.${key}`;
    return `
      <p class="panel-sub">${escHtml(L("{label} — смещение от маркера", { label: L(label) }))}</p>
      <div class="row"><label>По горизонтали, px</label><input type="number" data-path="${b}.dx" data-type="num" min="-200" max="200" step="1" /></div>
      <div class="row"><label>По вертикали, px</label><input type="number" data-path="${b}.dy" data-type="num" min="-200" max="200" step="1" /></div>
    `;
  }
  function buildEndMarkers(){
    document.getElementById("endMarkers").innerHTML =
      endMarkerSide("left", "Слева (начало линии)")
      + endMarkerSide("right", "Справа (конец линии)");
    document.getElementById("endLabels").innerHTML =
      `<div class="row"><label>Слева (начало линии)</label>${emSwitch("style.endMarkers.left.label")}</div>`
      + `<div class="row"><label>Справа (конец линии)</label>${emSwitch("style.endMarkers.right.label")}</div>`
      + `<p class="panel-note">Подписи и маркеры включаются независимо.</p>`
      + `<p class="panel-sub">Содержание подписи</p>`
      + `<div class="row"><label>Подпись ряда</label>${emSwitch("style.endMarkers.showName")}</div>`
      + `<div class="row"><label>Подпись значения</label>${emSwitch("style.endMarkers.showValue")}</div>`
      + `<p id="endLabelTableHint" class="panel-note" hidden>Для нескольких рядов лучше изменить имя ряда или значение в исходной таблице.</p>`
      + `<div id="endLabelOverrides" hidden>
          <div class="field"><label for="endLabelTarget">Конец линии</label><select id="endLabelTarget">
            ${END_LABEL_SIDES.map(([side, label]) => `<option value="${side}">${label}</option>`).join("")}
          </select></div>
          <div class="field"><label for="endLabelNameOverride">Свой текст ряда</label>
            <input id="endLabelNameOverride" type="text" data-end-label-part="name" placeholder="Авто" /></div>
          <div class="field"><label for="endLabelValueOverride">Свой текст значения</label>
            <input id="endLabelValueOverride" type="text" data-end-label-part="value" placeholder="Авто" /></div>
        </div>`
      + endMarkerLabelCfg("name", "Подпись ряда")
      + endMarkerLabelCfg("value", "Подпись значения")
      + numberFormatControls("endNumberFormat", "style.endMarkers.value.numberFormat")
      + `<p class="panel-note" style="margin-top:10px;">Шрифт, размер, цвет и начертание — в разделе «Надписи» (Концевая подпись — ряд / значение).</p>`;
    refreshPanelSubGroups(document.getElementById("endMarkers"));
    refreshPanelSubGroups(document.getElementById("endLabels"));
    bindEndLabelControls();
    bindGeneric();
  }

  /* ── Свои цвета рядов ── */
  const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  function buildSeriesColors(){
    const cont = document.getElementById("seriesColors");
    if (!cont) return;
    if (state.style.colorMode !== "custom"){ cont.innerHTML = ""; return; }
    const series = seriesField();
    const sc = state.style.seriesColors || (state.style.seriesColors = {});
    const so = state.style.seriesOpacity || (state.style.seriesOpacity = {});
    const vals = series ? seriesOrder(series) : [];
    if (!vals.length){
      cont.innerHTML = `<p class="panel-note" style="margin-top:6px;">Цвет линии задаётся полем «Цвет элементов». Для отдельной раскраски выберите поле ряда в разделе «Данные».</p>`;
      return;
    }
    cont.innerHTML = `<p class="panel-sub">Цвета рядов</p>` + vals.map(v => {
      const key = String(v), safe = esc(key);
      const c = sc[key] || state.style.markColor, op = so[key] ?? 1;
      return `<div class="row"><label>${safe}</label>`
        + `<input type="color" class="js-sc" data-key="${safe}" value="${c}" />`
        + `<input type="number" class="op js-so" data-key="${safe}" min="0" max="1" step="0.05" value="${op}" /></div>`;
    }).join("");
    cont.querySelectorAll(".js-sc").forEach(inp => inp.addEventListener("input", () => {
      state.style.seriesColors[inp.dataset.key] = inp.value; render();
    }));
    cont.querySelectorAll(".js-so").forEach(inp => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (isNaN(v)) return;
      state.style.seriesOpacity[inp.dataset.key] = v; render();
    }));
    refreshPanelSubGroups(cont);
  }
  function syncColorUI(){
    const custom = state.style.colorMode === "custom";
    const sf = document.getElementById("schemeField");
    if (sf) sf.style.display = custom ? "none" : "";
    buildSeriesColors();
  }

  function syncHeatmapFieldLabels(){
    const isHm = isHeatmap(state.chartType);
    const lx = document.getElementById("fieldXLabel");
    const ly = document.getElementById("fieldYLabel");
    const ls = document.getElementById("fieldSeriesLabel");
    if (lx) lx.textContent = L(isHm ? "Ось X / столбцы" : "Ось X / категория");
    if (ly) ly.textContent = L(isHm ? "Значение (цвет)" : "Ось Y / значение");
    if (ls) ls.textContent = L(isHm ? "Ось Y / строки" : "Ряд / серия (цвет)");
  }
  function buildHeatmapStopsUI(){
    const list = document.getElementById("heatmapStopsList");
    const hm = state.style.heatmap;
    if (!list || !hm) return;
    ensureHeatmapStops(heatmapValueField());
    const stops = hm.stops;
    list.innerHTML = stops.map((st, i) => {
      const hc = colorInputHex(st.color).toUpperCase();
      return `
      <div class="heatmap-stop-row" data-idx="${i}">
        <input type="number" class="hm-stop-val" step="any" value="${st.value}" title="Значение" />
        <div class="color-field color-field--compact">
          <div class="color-field-head">
            <span class="color-ctrl-swatch">
              <input type="color" class="hm-stop-color" value="${hc}" title="Цвет" />
            </span>
          </div>
          <input type="text" class="color-hex hm-stop-hex" value="${hc}" spellcheck="false" autocomplete="off" placeholder="#RRGGBB" title="HEX" />
        </div>
        <button type="button" class="btn icon hm-stop-del" title="Удалить точку" ${stops.length <= 2 ? "disabled" : ""}>×</button>
      </div>`;
    }).join("");
    list.querySelectorAll(".hm-stop-color").forEach((inp, i) => {
      if (inp.dataset.colorCtrl) return;
      inp.dataset.colorCtrl = "1";
      const hex = inp.closest(".color-field")?.querySelector(".hm-stop-hex");
      if (!hex) return;
      bindColorHexInput(inp, hex, h => {
        if (state.style.heatmap.stops[i]) state.style.heatmap.stops[i].color = h;
        render({ immediate: true });
      });
    });
    const rangeEl = document.getElementById("heatmapDataRange");
    if (rangeEl) {
      const { min, max } = heatmapValueExtent(heatmapValueField());
      rangeEl.textContent = L("Диапазон данных: {min} … {max}", { min, max });
    }
  }
  function syncHeatmapUI(){
    const isHm = isHeatmap(state.chartType);
    const el = id => document.getElementById(id);
    if (el("rightSec-heatmap")) el("rightSec-heatmap").style.display = isHm ? "block" : "none";
    if (el("markColorRow")) el("markColorRow").style.display = isHm ? "none" : "flex";
    if (el("chartColorModeRow")) el("chartColorModeRow").style.display = isHm ? "none" : "block";
    if (el("schemeField")) el("schemeField").style.display = isHm ? "none" : (state.style.colorMode === "custom" ? "none" : "block");
    if (el("seriesColors")) el("seriesColors").style.display = isHm ? "none" : "";
    const hm = state.style.heatmap || {};
    const modeSel = el("heatmapColorMode");
    if (modeSel) modeSel.value = hm.colorMode || "scheme";
    const schemeFld = el("heatmapSchemeField");
    const stopsPanel = el("heatmapStopsPanel");
    const custom = hm.colorMode === "custom";
    if (schemeFld) schemeFld.style.display = custom ? "none" : "block";
    if (stopsPanel) stopsPanel.style.display = custom ? "block" : "none";
    if (!isHm) return;
    buildHeatmapSchemeSelect();
    const schemeSel = el("heatmapScheme");
    if (schemeSel && hm.scheme) schemeSel.value = hm.scheme;
    buildHeatmapStopsUI();
    syncHeatmapFieldLabels();
  }
  function bindHeatmapUI(){
    const modeSel = document.getElementById("heatmapColorMode");
    if (modeSel && !modeSel._bound) {
      modeSel._bound = true;
      modeSel.addEventListener("change", () => {
        state.style.heatmap = state.style.heatmap || {};
        state.style.heatmap.colorMode = modeSel.value;
        syncHeatmapUI();
        render();
      });
    }
    const schemeSel = document.getElementById("heatmapScheme");
    if (schemeSel && !schemeSel._bound) {
      schemeSel._bound = true;
      schemeSel.addEventListener("change", () => {
        state.style.heatmap.scheme = schemeSel.value;
        render();
      });
    }
    const list = document.getElementById("heatmapStopsList");
    if (list && !list._bound) {
      list._bound = true;
      const applyStops = () => {
        const rows = [...list.querySelectorAll(".heatmap-stop-row")];
        state.style.heatmap.stops = rows.map(row => ({
          value: parseFloat(row.querySelector(".hm-stop-val").value),
          color: colorInputHex((row.querySelector(".hm-stop-hex") || row.querySelector(".hm-stop-color")).value)
        })).filter(s => !isNaN(s.value)).sort((a, b) => a.value - b.value);
        render();
      };
      list.addEventListener("input", e => {
        if (e.target.classList.contains("hm-stop-val") || e.target.classList.contains("hm-stop-color") || e.target.classList.contains("hm-stop-hex")) applyStops();
      });
      list.addEventListener("click", e => {
        const btn = e.target.closest(".hm-stop-del");
        if (!btn || btn.disabled) return;
        const idx = +btn.closest(".heatmap-stop-row").dataset.idx;
        if (state.style.heatmap.stops.length <= 2) return;
        state.style.heatmap.stops.splice(idx, 1);
        buildHeatmapStopsUI();
        render();
      });
    }
    const addBtn = document.getElementById("heatmapStopAdd");
    if (addBtn && !addBtn._bound) {
      addBtn._bound = true;
      addBtn.addEventListener("click", () => {
        ensureHeatmapStops(heatmapValueField());
        const stops = state.style.heatmap.stops;
        const { min, max } = heatmapValueExtent(heatmapValueField());
        let value = max;
        if (stops.length >= 2) {
          const midIdx = Math.floor(stops.length / 2);
          value = (stops[midIdx - 1].value + stops[midIdx].value) / 2;
        }
        stops.push({ value, color: "#9ecae1" });
        stops.sort((a, b) => a.value - b.value);
        buildHeatmapStopsUI();
        render();
      });
    }
    const fromDataBtn = document.getElementById("heatmapStopsFromData");
    if (fromDataBtn && !fromDataBtn._bound) {
      fromDataBtn._bound = true;
      fromDataBtn.addEventListener("click", () => {
        state.style.heatmap.stops = heatmapStopsAlignToDataExtent(heatmapValueField());
        buildHeatmapStopsUI();
        render();
      });
    }
  }

  /* ── Универсальное связывание контролов по data-path / data-toggle ── */
  function numberFormatControls(id, path){
    return `
      <div data-number-format-path="${path}">
        <div class="field"><label for="${id}">Числовой формат</label>
          <select id="${id}" data-path="${path}.preset" data-type="text">
            ${NUMBER_FORMAT_PRESETS.map(([key, label]) => `<option value="${key}">${label}</option>`).join("")}
          </select>
        </div>
        <div class="field" data-number-format-custom hidden>
          <label for="${id}-custom">Свой формат</label>
          <input id="${id}-custom" type="text" data-path="${path}.custom" data-type="text"
            placeholder=",.2f" spellcheck="false" aria-describedby="${id}-hint ${id}-error" />
          <div class="panel-note" id="${id}-hint">
            <p>Введите формат D3. Например, .2f показывает два десятичных знака, ,.2f ещё и группирует разряды, а .1% превращает долю 0,125 в 12,5%.</p>
            <p>Единицу измерения или знак валюты можно добавить в поля префикса и суффикса.</p>
            <a href="https://d3js.org/d3-format#locale_format" target="_blank" rel="noopener noreferrer">Синтаксис числовых форматов D3</a>
          </div>
          <p class="panel-note axis-input-error" id="${id}-error" role="status" hidden></p>
        </div>
        <div class="field"><label for="${id}-prefix">Префикс</label>
          <input id="${id}-prefix" type="text" data-path="${path}.prefix" data-type="text" />
        </div>
        <div class="field"><label for="${id}-suffix">Суффикс</label>
          <input id="${id}-suffix" type="text" data-path="${path}.suffix" data-type="text" />
        </div>
      </div>`;
  }
  function syncNumberFormatControls(){
    for (const [id, format] of [
      ["axisDecimal", state.style.axisNumberFormat],
      ["valueDecimal", state.style.valueLabels.numberFormat]
    ]) {
      const el = document.getElementById(id);
      if (!el) continue;
      const auto = format.separator === "auto";
      el.disabled = auto;
      el.value = auto ? normalizeNumberFormat(format).decimal : format.decimal;
    }
    document.querySelectorAll("[data-number-format-path]").forEach(host => {
      const { preset, custom } = getPath(state, host.dataset.numberFormatPath);
      const row = host.querySelector("[data-number-format-custom]");
      row.hidden = preset !== "custom";
      const input = row.querySelector("input");
      const invalid = !row.hidden && Boolean(custom) && !validCustomNumberFormat(custom);
      input.setAttribute("aria-invalid", String(invalid));
      showAxisInputError(input.id.replace(/-custom$/, "-error"), invalid ? L("Проверьте числовой формат. Пока используется автоматический.") : "");
    });
  }
  function applyGeneric(){
    syncAxisTickControls();
    syncEndLabelControls();
    document.querySelectorAll("[data-path]").forEach(el => {
      const val = getPath(state, el.dataset.path);
      if (el.type === "checkbox" || el.dataset.type === "bool") {
        const axis = el.dataset.path.match(/^style\.axes\.([xy])\.labels\.show$/);
        el.checked = axis ? axisLabelsShow(axis[1]) : !!val;
      }
      else if (el.type === "color") syncColorHexField(el);
      else el.value = (val == null ? "" : val);
    });
    document.querySelectorAll("[data-toggle]").forEach(btn => {
      btn.classList.toggle("on", !!getPath(state, btn.dataset.toggle));
    });
    syncAllFaceDropdowns();
    syncAllBoldButtons();
    syncAllItalicButtons();
    syncBarSizeUI();
    syncNumberFormatControls();
  }
  function bindFaceSelects(){
    document.querySelectorAll("[data-face-for]").forEach(el => {
      if (el._faceBound) return;
      el._faceBound = true;
      el.addEventListener("change", async () => {
        const key = el.dataset.faceFor;
        const t = state.style.text[key];
        if (!t) return;
        const parts = String(el.value).split(":");
        const w = parseInt(parts[0], 10);
        const italic = parts[1] === "1";
        if (isNaN(w)) return;
        t.weight = w;
        t.italic = italic;
        t.bold = isBoldWeight(t.font, w);
        syncBoldButton(key);
        syncItalicButton(key);
        await preloadTextFonts(key);
        render({ immediate: true, fontRefresh: true });
      });
    });
  }
  function bindGeneric(){
    document.querySelectorAll("[data-path]").forEach(el => {
      if (el._bound) return; el._bound = true;
      const type = el.dataset.type, path = el.dataset.path;
      const evt = (el.tagName === "SELECT" || el.type === "color" || type === "bool" || type === "num" || type === "numOrNull") ? "change" : "input";
      el.addEventListener(evt, async () => {
        let v;
        if (type === "bool") v = el.checked;
        else if (type === "num") { v = parseFloat(el.value); if (isNaN(v)) return; }
        else if (type === "numOrNull") { v = el.value.trim() === "" ? null : parseFloat(el.value); if (v != null && isNaN(v)) return; }
        else v = el.value;
        const formatHost = el.closest("[data-number-format-path]");
        const formatPath = formatHost?.dataset.numberFormatPath;
        if (formatPath && path.endsWith(".preset") && v === "custom") {
          const format = getPath(state, formatPath);
          const previous = NUMBER_FORMAT_PRESETS.find(([key]) => key === format.preset)?.[2];
          if (!format.custom && previous) {
            format.custom = previous;
            formatHost.querySelector("[data-number-format-custom] input").value = previous;
          }
        }
        setPath(state, path, v);
        if (path.startsWith("style.facets.")) {
          state.style.facets = facetStyle(state.style.facets);
          if (type === "num") el.value = getPath(state, path);
          syncFacetLayoutUI();
        }
        if (/^style\.axes\.[xy]\.labels\.timeFormat$/.test(path)) syncAxisTickControls();
        if (path === "style.markStroke.show") syncMarkStrokeUI();
        if (formatPath || path.startsWith("style.axisNumberFormat.") || path.startsWith("style.valueLabels.numberFormat.")) syncNumberFormatControls();
        const fm = path.match(/^style\.text\.([^.]+)\.font$/);
        if (fm) {
          syncFaceDropdown(fm[1]);
          syncAllTextsFontSelect();
          await preloadTextFonts(fm[1]);
          render({ immediate: true, fontRefresh: true });
          return;
        }
        const wm = path.match(/^style\.text\.([^.]+)\.weight$/);
        if (wm) {
          const t = state.style.text[wm[1]];
          if (t) t.bold = isBoldWeight(t.font, t.weight);
          syncBoldButton(wm[1]);
          await preloadTextFonts(wm[1]);
          render({ immediate: true, fontRefresh: true });
          return;
        }
        if (/^style\.text\.[^.]+\.(size|italic)$/.test(path)) await ensureSpecFonts();
        if (path === "style.barGap.mode") syncBarSizeUI();
        if (path?.startsWith("style.barGap.")) { render(); return; }
        if (/^style\.axes\.[xy]\.range\.(min|max)$/.test(path)) {
          plotW = plotH = 0;
          render({ immediate: true });
          return;
        }
        render();
      });
    });
    bindFaceSelects();
    document.querySelectorAll("[data-toggle]").forEach(btn => {
      if (btn._bound) return; btn._bound = true;
      btn.addEventListener("click", async () => {
        const path = btn.dataset.toggle;
        const v = !getPath(state, path);
        setPath(state, path, v);
        const tm = path.match(/^style\.text\.([^.]+)\.(bold|italic)$/);
        if (tm) {
          const tk = tm[1], t = state.style.text[tk];
          if (tm[2] === "bold" && t) {
            const w = v ? boldWeightFor(t.font) : regularWeightFor(t.font);
            setPath(state, `style.text.${tk}.weight`, w);
            syncFaceDropdown(tk);
          } else if (tm[2] === "italic" && t) {
            const faces = fontFacesFor(t.font);
            const face = nearestFace({ weight: tw(t), italic: v }, faces);
            t.italic = face.italic;
            t.weight = face.weight;
            syncFaceDropdown(tk);
          }
          await preloadTextFonts(tm[1]);
          btn.classList.toggle("on", v);
          render({ immediate: true, fontRefresh: true });
          return;
        }
        btn.classList.toggle("on", v);
        render();
      });
    });
  }

  /* ── Шаблоны оформления ── */
  function setTemplateState(tpl){
    tpl = tpl || {};
    const styleObj = tpl.style || tpl;          // допускаем «голый» объект стиля
    const sz = tpl.size || {};
    state.style = normalizeStyleFonts(mergeStyle(defaultState().style, styleObj));
    state.size = {
      width:  sz.width  ?? TEMPLATE_DEFAULT_SIZE.width,
      height: sz.height ?? TEMPLATE_DEFAULT_SIZE.height
    };
    if (tpl.texts) {
      for (const k in tpl.texts) state.texts[k] = tpl.texts[k];
    }
    if (tpl.docGrid) {
      state.docGrid = { ...state.docGrid, ...tpl.docGrid };
    }
  }
  function applyTemplate(tpl){
    setTemplateState(tpl);
    plotW = plotH = 0; textShiftX = 0;
    applyStateToControls();
    ensureChartFontsLoaded().then(() => render({ fontRefresh: true }));
  }
  function saveTemplate(){
    flushStateFromUI();
    const payload = { app:"make-your-chart-template", version:1, savedAt:new Date().toISOString(),
                      size: state.size, style: state.style, docGrid: { ...state.docGrid, show: false } };
    downloadBlob(JSON.stringify(payload, null, 2), "chart-style-template.json", "application/json");
    setStatus(L("Шаблон сохранён"));
  }
  function importTemplate(file){
    const r = new FileReader();
    r.onload = () => {
      try { applyTemplate(JSON.parse(r.result)); setStatus(L("Шаблон импортирован: ") + file.name); }
      catch(e){ setStatus(L("Ошибка шаблона: ") + e.message); }
    };
    r.readAsText(file);
  }
  // Встроенные шаблоны — доступны всегда, даже при открытии файлом (file://).
  const TEMPLATE_LEGEND_DEFAULT = { markerShape: "circle", markerFontSize: LEGEND_LABEL_SIZE };
  const FONT_GOLOS = "'Golos Text', sans-serif";
  const FONT_PLAYFAIR = "'Playfair', serif";
  const TEMPLATE_TEXT_COLOR = "#000000";
  const TEMPLATE_TEXT_KEYS = ["facetTitle","title","subtitle","legendTitle","axisTitleX","axisTitleY","axisLabelX","axisLabelY","referenceLabelX","referenceLabelY","legendLabel",
    "comment","footer","valueLabel","pointLabelName","pointLabelSeries","pointLabelX","pointLabelY","endName","endValue"];
  function interTextStyle(){
    const text = {};
    const standardText = defaultState().style.text;
    for (const k of TEMPLATE_TEXT_KEYS) {
      text[k] = { font: FONT_GOLOS, color: TEMPLATE_TEXT_COLOR, size: standardText[k].size };
    }
    return text;
  }
  const ANTIQUA_CENTER_ALIGN_KEYS = new Set(["facetTitle","title","subtitle","legendTitle","legendLabel","comment","footer"]);
  function antiquaTextStyle(){
    const text = {};
    const standardText = defaultState().style.text;
    for (const k of TEMPLATE_TEXT_KEYS) {
      text[k] = { font: FONT_PLAYFAIR, color: TEMPLATE_TEXT_COLOR, size: standardText[k].size };
      if (k === "title") { text[k].italic = false; text[k].bold = true; }
      else if (k === "subtitle") { text[k].italic = true; text[k].bold = false; }
      else if (k === "legendTitle") { text[k].italic = true; text[k].bold = false; }
      else if (k === "comment") text[k].italic = true;
      if (ANTIQUA_CENTER_ALIGN_KEYS.has(k)) text[k].align = "center";
    }
    return text;
  }
  const BUILTIN_TEMPLATES = {
    "standard": { name: "Стандартный", size: defaultState().size, docGrid: defaultState().docGrid, style: defaultState().style },
    "grotesk": { name: "Гротеск", docGrid: { cellSize: DEFAULT_GRID_CELL_SIZE }, style: {
      padding: defaultState().style.padding,
      markColor: "#000000",
      barGap: { mode: "gap", unit: "pixels", value: 2, fixedWidth: 24 },
      scheme: "greys",
      legend: { ...TEMPLATE_LEGEND_DEFAULT },
      text: interTextStyle(),
      heatmap: { scheme: "greys" },
      // Проекции точек остаются акцентными: иначе mergeStyle возьмёт их цвет
      // из markColor и они станут чёрными, как и сами марки.
      pointProjections: { x: { color: "#ef4e23" }, y: { color: "#ef4e23" } }
    }},
    "antiqua": { name: "Антиква", docGrid: { cellSize: DEFAULT_GRID_CELL_SIZE }, style: {
      padding: defaultState().style.padding,
      markColor: "#000000",
      markOpacity: 0.5,
      backgroundColor: "#f9f6e7",
      markStroke: { show: true },
      barGap: { mode: "gap", unit: "percent", value: 0, fixedWidth: 10 },
      scheme: "greys",
      legend: { ...TEMPLATE_LEGEND_DEFAULT },
      text: antiquaTextStyle(),
      pointProjections: { x: { color: "#808080" }, y: { color: "#808080" } },
      plotArea: { fillColor: "#ffffff", borderOpacity: 1 }
    }}
  };

  function embeddedTemplatesManifest(){
    const m = window.__CHART_TEMPLATES_MANIFEST__;
    if (!m?.templates?.length) return null;
    return m;
  }

  function defaultTemplateEntry(){
    const manifest = embeddedTemplatesManifest();
    const item = manifest?.templates.find(({ file }) => manifest.data?.[file]?.default === true);
    if (item) return { value: `f:${item.file}`, template: manifest.data[item.file] };
    return { value: "b:standard", template: BUILTIN_TEMPLATES.standard };
  }

  let lastTemplateFileItems = null;   // для повторной сборки списка при смене языка
  function renderTemplateOptions(fileItems){
    lastTemplateFileItems = fileItems;
    const sel = $("#templateSelect");
    const keep = sel.value;
    let html = `<option value="">— выберите шаблон —</option>`;
    html += `<optgroup label="Встроенные">`;
    for (const [key, t] of Object.entries(BUILTIN_TEMPLATES))
      html += `<option value="b:${key}">${escHtml(L(t.name))}</option>`;
    html += `</optgroup>`;
    if (fileItems && fileItems.length) {
      html += `<optgroup label="Из папки templates">`;
      for (const it of fileItems) {
        const file = typeof it === "string" ? it : it.file;
        const name = typeof it === "string" ? it : (it.name || it.file);
        html += `<option value="f:${file}">${name}</option>`;
      }
      html += `</optgroup>`;
    }
    sel.innerHTML = html;
    sel.value = keep || defaultTemplateEntry().value;
  }

  async function loadTemplatesManifest(){
    const embedded = embeddedTemplatesManifest();
    if (embedded) {
      renderTemplateOptions(embedded.templates);
      $("#tplNote").textContent = L("Из папки templates: {n} (без сервера)", { n: embedded.templates.length });
      return;
    }
    renderTemplateOptions(null);
    try {
      const res = await fetch("templates/manifest.json", { cache:"no-store" });
      if (!res.ok) throw new Error(L("нет манифеста"));
      const data = await res.json();
      const items = Array.isArray(data) ? data : (data.templates || []);
      renderTemplateOptions(items);
      $("#tplNote").textContent = items.length
        ? L("Плюс из папки templates: {n}", { n: items.length })
        : L("Встроенные шаблоны доступны");
    } catch(e){
      $("#tplNote").textContent = L("Добавьте шаблоны в templates/ и выполните gen-templates-manifest. Или «Импорт…».");
    }
  }

  async function selectTemplate(value){
    if (!value) return;
    if (value.startsWith("b:")) {
      const builtin = BUILTIN_TEMPLATES[value.slice(2)];
      if (builtin) { applyTemplate(builtin); setStatus(L("Шаблон применён: ") + L(builtin.name)); }
      return;
    }
    const file = value.replace(/^f:/, "");
    const embedded = embeddedTemplatesManifest();
    const fromEmbed = embedded?.data?.[file];
    if (fromEmbed) {
      applyTemplate(fromEmbed);
      const name = embedded.templates.find(it => it.file === file)?.name || file;
      setStatus(L("Шаблон применён: ") + name);
      return;
    }
    try {
      const url = "templates/" + file.split("/").map(encodeURIComponent).join("/");
      const res = await fetch(url, { cache:"no-store" });
      const tpl = await res.json();
      applyTemplate(tpl);
      setStatus(L("Шаблон применён: ") + file);
    } catch(e){ setStatus(L("Не удалось загрузить шаблон: ") + e.message); }
  }
  // Сброс оформления к значениям по умолчанию.
  function resetTemplate(){
    const { value, template } = defaultTemplateEntry();
    applyTemplate(template);
    $("#templateSelect").value = value;
    setStatus(L("Оформление сброшено"));
  }
  function bindTemplateUI(){
    $("#templateSelect").addEventListener("change", e => selectTemplate(e.target.value));
    $("#tplSave").addEventListener("click", saveTemplate);
    $("#tplImport").addEventListener("click", () => $("#tplFile").click());
    $("#tplFile").addEventListener("change", e => { if (e.target.files[0]) importTemplate(e.target.files[0]); e.target.value=""; });
    $("#tplReset").addEventListener("click", resetTemplate);
  }

  const RIGHT_PANEL_COLLAPSE_KEY = "vizRightPanelCollapse";
  const LEFT_PANEL_COLLAPSE_KEY = "vizLeftPanelCollapse";
  const PANEL_COLLAPSE_SKIP = { right: new Set(["rightPanelJumpSection"]), left: new Set() };
  const PANEL_COLLAPSE_EXTRA_ROOTS = {
    right: ["#axisX", "#axisY", "#endMarkers", "#endLabels", "#seriesColors"],
    left: []
  };
  function panelCollapseStorageKey(aside){
    return aside?.classList.contains("left") ? LEFT_PANEL_COLLAPSE_KEY : RIGHT_PANEL_COLLAPSE_KEY;
  }
  function panelCollapseSide(aside){
    return aside?.classList.contains("left") ? "left" : "right";
  }
  function readPanelCollapse(storageKey){
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : { sections: {}, groups: {} };
    } catch { return { sections: {}, groups: {} }; }
  }
  function writePanelCollapse(storageKey, st){
    try { localStorage.setItem(storageKey, JSON.stringify(st)); } catch {}
  }
  function panelSectionTitle(section){
    return section.querySelector(".panel-section-head-text")?.textContent?.trim()
      || section.querySelector(".title")?.textContent?.trim()
      || L("Раздел");
  }
  function panelGroupCollapseId(group){
    const sec = group.closest(".section");
    const head = group.querySelector(".panel-group-head")?.textContent?.trim() || "";
    return (sec?.id || "section") + "::" + head;
  }
  function applyPanelCollapseState(aside){
    if (!aside) return;
    const storageKey = panelCollapseStorageKey(aside);
    const st = readPanelCollapse(storageKey);
    const skip = PANEL_COLLAPSE_SKIP[panelCollapseSide(aside)];
    aside.querySelectorAll(":scope > .section").forEach(section => {
      if (skip.has(section.id) || !section.id) return;
      if (st.sections[section.id] === false) section.removeAttribute("data-collapsed");
      else section.setAttribute("data-collapsed", "");
    });
    aside.querySelectorAll(".panel-group").forEach(group => {
      const id = panelGroupCollapseId(group);
      if (st.groups[id] === false) group.removeAttribute("data-collapsed");
      else group.setAttribute("data-collapsed", "");
    });
  }
  function setPanelSectionCollapsed(section, collapsed){
    const aside = section?.closest(".side");
    if (!section?.id || !aside) return;
    const storageKey = panelCollapseStorageKey(aside);
    if (collapsed) section.setAttribute("data-collapsed", "");
    else section.removeAttribute("data-collapsed");
    const st = readPanelCollapse(storageKey);
    st.sections[section.id] = collapsed;
    writePanelCollapse(storageKey, st);
  }
  function setPanelGroupCollapsed(group, collapsed){
    const aside = group?.closest(".side");
    if (!group || !aside) return;
    const storageKey = panelCollapseStorageKey(aside);
    const id = panelGroupCollapseId(group);
    if (collapsed) group.setAttribute("data-collapsed", "");
    else group.removeAttribute("data-collapsed");
    const st = readPanelCollapse(storageKey);
    st.groups[id] = collapsed;
    writePanelCollapse(storageKey, st);
  }
  function expandPanelSection(sectionId){
    const section = document.getElementById(sectionId);
    if (!section) return;
    setPanelSectionCollapsed(section, false);
  }
  function wrapPanelSubGroups(container){
    if (!container) return;
    [...container.querySelectorAll(":scope > .panel-sub")].forEach(sub => {
      if (sub.closest(".panel-group")) return;
      const group = document.createElement("div");
      group.className = "panel-group";
      const head = document.createElement("button");
      head.type = "button";
      head.className = "panel-group-head";
      if (sub.classList.contains("panel-sub--gap")) head.classList.add("panel-group-head--gap");
      if (sub.id) head.id = sub.id;
      head.innerHTML = `<span class="panel-group-head-text">${sub.textContent}</span><span class="panel-chevron" aria-hidden="true"></span>`;
      const body = document.createElement("div");
      body.className = "panel-group-body";
      sub.replaceWith(group);
      group.append(head, body);
      let sib = group.nextElementSibling;
      while (sib && !sib.classList.contains("panel-sub")) {
        const next = sib.nextElementSibling;
        body.appendChild(sib);
        sib = next;
      }
    });
  }
  function refreshPanelSubGroups(root){
    const scope = root || null;
    const aside = scope?.closest?.(".side") || scope;
    const panel = aside?.classList?.contains("left") || aside?.classList?.contains("right")
      ? aside
      : (scope?.querySelector ? null : document.querySelector(".side.right"));
    const targets = [];
    if (!scope) {
      document.querySelectorAll(".side.left, .side.right").forEach(p => {
        p.querySelectorAll(":scope > .section > .section-body").forEach(body => targets.push(body));
        (PANEL_COLLAPSE_EXTRA_ROOTS[panelCollapseSide(p)] || []).forEach(sel => {
          const el = p.querySelector(sel);
          if (el) targets.push(el);
        });
      });
    } else if (scope.classList?.contains("section-body") || scope.classList?.contains("section")) {
      targets.push(scope.querySelector(":scope > .section-body") || scope);
    } else {
      targets.push(scope);
    }
    targets.forEach(t => wrapPanelSubGroups(t));
    if (scope?.closest) applyPanelCollapseState(scope.closest(".side"));
    else document.querySelectorAll(".side.left, .side.right").forEach(applyPanelCollapseState);
  }
  function initPanelSectionCollapse(aside){
    if (!aside || aside.dataset.collapseReady) return;
    const side = panelCollapseSide(aside);
    const skip = PANEL_COLLAPSE_SKIP[side];
    aside.dataset.collapseReady = "1";
    aside.querySelectorAll(":scope > .section").forEach(section => {
      if (skip.has(section.id) || section.querySelector(":scope > .section-body")) return;
      const title = section.querySelector(":scope > .title");
      if (!title) return;
      const head = document.createElement("button");
      head.type = "button";
      head.className = "panel-section-head";
      head.innerHTML = `<span class="panel-section-head-text">${title.textContent.trim()}</span><span class="panel-chevron" aria-hidden="true"></span>`;
      const body = document.createElement("div");
      body.className = "section-body";
      let n = title.nextElementSibling;
      while (n) { const next = n.nextElementSibling; body.appendChild(n); n = next; }
      title.replaceWith(head);
      section.append(body);
    });
    aside.querySelectorAll(":scope > .section > .section-body").forEach(body => wrapPanelSubGroups(body));
    (PANEL_COLLAPSE_EXTRA_ROOTS[side] || []).forEach(sel => {
      const el = aside.querySelector(sel);
      if (el) wrapPanelSubGroups(el);
    });
    applyPanelCollapseState(aside);
    aside.addEventListener("click", e => {
      const gHead = e.target.closest(".panel-group-head");
      if (gHead) {
        const group = gHead.closest(".panel-group");
        if (group) setPanelGroupCollapsed(group, !group.hasAttribute("data-collapsed"));
        return;
      }
      const sHead = e.target.closest(".panel-section-head");
      if (sHead) {
        const section = sHead.closest(".section");
        if (section) setPanelSectionCollapsed(section, !section.hasAttribute("data-collapsed"));
      }
    });
  }
  function setupSidePanelCollapse(){
    document.querySelectorAll(".side.left, .side.right").forEach(initPanelSectionCollapse);
    refreshPanelSubGroups();
  }

  function refreshRightPanelJump(){
    const aside = document.querySelector(".side.right");
    const sel = document.getElementById("rightPanelJump");
    if (!aside || !sel) return;
    const cur = sel.value;
    const sections = [...aside.querySelectorAll(":scope > .section")].filter(s => {
      if (s.id === "rightPanelJumpSection") return false;
      return s.style.display !== "none" && s.offsetParent !== null;
    });
    sel.innerHTML = `<option value="">${escHtml(L("— перейти к разделу —"))}</option>` +
      sections.map(s => {
        const title = panelSectionTitle(s);
        const id = s.id || (s.id = "rightSec-" + title.replace(/\W+/g, "-").toLowerCase());
        return `<option value="${id}">${title}</option>`;
      }).join("");
    if (cur && [...sel.options].some(o => o.value === cur)) sel.value = cur;
  }
  const RIGHT_PANEL_JUMP_GAP = 8;
  function rightPanelJumpScrollInset(){
    const jump = document.getElementById("rightPanelJumpSection");
    const aside = document.querySelector(".side.right");
    if (!jump || !aside) return 0;
    const padTop = parseFloat(getComputedStyle(aside).paddingTop) || 0;
    return jump.offsetHeight + padTop + RIGHT_PANEL_JUMP_GAP;
  }
  function syncRightPanelStickyScrollMargin(){
    const aside = document.querySelector(".side.right");
    if (!aside) return;
    aside.style.setProperty("--right-panel-sticky-h", rightPanelJumpScrollInset() + "px");
  }
  function scrollRightPanelToSection(section, behavior = "smooth"){
    const aside = section?.closest(".side.right");
    const anchor = document.getElementById("rightPanelJumpSection");
    if (!aside || !section || !anchor) return;
    syncRightPanelStickyScrollMargin();
    const target = section.querySelector(":scope > .panel-section-head") || section;
    const anchorBottom = anchor.getBoundingClientRect().bottom;
    const targetTop = target.getBoundingClientRect().top;
    const delta = targetTop - anchorBottom - RIGHT_PANEL_JUMP_GAP;
    if (Math.abs(delta) < 1) return;
    aside.scrollBy({ top: delta, behavior });
  }
  function bindRightPanelJump(){
    const sel = document.getElementById("rightPanelJump");
    if (!sel) return;
    const jump = document.getElementById("rightPanelJumpSection");
    if (jump && !jump.dataset.stickyObs) {
      jump.dataset.stickyObs = "1";
      if (typeof ResizeObserver !== "undefined") {
        new ResizeObserver(syncRightPanelStickyScrollMargin).observe(jump);
      }
      window.addEventListener("resize", syncRightPanelStickyScrollMargin);
    }
    syncRightPanelStickyScrollMargin();
    sel.addEventListener("change", () => {
      const id = sel.value;
      if (!id) return;
      expandPanelSection(id);
      const el = document.getElementById(id);
      if (el) {
        requestAnimationFrame(() => {
          scrollRightPanelToSection(el, "auto");
          requestAnimationFrame(() => scrollRightPanelToSection(el, "auto"));
        });
      }
      sel.value = "";
    });
    refreshRightPanelJump();
  }

  function applyStateToControls(){
    const dataLocale = $("#dataLocale");
    if (dataLocale) {
      dataLocale.querySelector("option[data-project-locale]")?.remove();
      if (![...dataLocale.options].some(option => option.value === state.dataLocale)) {
        const option = new Option(state.dataLocale, state.dataLocale);
        option.dataset.projectLocale = "";
        dataLocale.add(option);
      }
    }
    for (const [id, path, type] of BINDINGS){
      const el = document.getElementById(id); if (!el) continue;
      const val = getPath(state, path);
      if (type === "bool") el.checked = !!val;
      else if (el.type === "color") syncColorHexField(el, val);
      else el.value = val ?? "";
    }
    syncColorUI();
    syncFacetFields();
    refreshDatasetSelect();
    updateCsvNameLabel();
    applyWorkspaceBg();
    applyDocGrid();
    syncValueLabelsPointHint();
    buildTextStyles();
    applyGeneric();
    syncMarkStrokeUI();
    refreshFontSelects();
    syncAllTextsFontSelect();
    syncAllTextsColorInput();
    enhanceColorControls(document.querySelector(".side.right"));
  }

  function syncChartTypeUI(){
    syncShapesUI();
    syncHeatmapUI();
    syncHeatmapFieldLabels();
    const isHm = isHeatmap(state.chartType);
    const isPt = state.chartType === "point";
    const hint = document.getElementById("valueLabelsPointHint");
    const hmHint = document.getElementById("valueLabelsHeatmapHint");
    const opts = document.getElementById("valueLabelsPointOpts");
    const plRow = document.getElementById("fieldPointLabelRow");
    const swapRow = document.getElementById("pointSwapAxesRow");
    const projSec = document.getElementById("pointProjectionsSection");
    const barPos = document.getElementById("valueLabelsBarPosRow");
    const lineMissingRow = document.getElementById("lineMissingValuesRow");
    if (lineMissingRow) lineMissingRow.hidden = !isLineFamily(state.chartType);
    if (hint) hint.style.display = isPt ? "block" : "none";
    if (hmHint) hmHint.style.display = isHm ? "block" : "none";
    if (opts) opts.style.display = isPt ? "block" : "none";
    if (plRow) plRow.style.display = isPt ? "block" : "none";
    if (swapRow) swapRow.style.display = isPt ? "flex" : "none";
    if (projSec) projSec.style.display = isPt ? "block" : "none";
    if (barPos) barPos.style.display = (isPt || isHm) ? "none" : "block";
    const lx = document.getElementById("pointProjLabelX");
    const ly = document.getElementById("pointProjLabelY");
    if (isPt) {
      const px = axisTitleForPointAxis("x") || pointVisualXYFields().x || L("нижняя");
      const py = axisTitleForPointAxis("y") || pointVisualXYFields().y || L("левая");
      if (lx) lx.textContent = L("На ось X ({px}) — вертикальные", { px });
      if (ly) ly.textContent = L("На ось Y ({py}) — горизонтальные", { py });
    }
    const swapEl = document.getElementById("pointSwapAxes");
    if (swapEl) swapEl.checked = !!state.fields.pointSwapAxes;
    const fpl = document.getElementById("fieldPointLabel");
    if (fpl) fpl.value = state.fields.pointLabel || "";
    buildTextStyles();
    applyGeneric();
    refreshFontSelects();
    syncAllTextsFontSelect();
    syncAllTextsColorInput();
    enhanceColorControls(document.querySelector(".side.right"));
    refreshRightPanelJump();
  }
  function syncBarSizeUI(){
    const bg = state.style.barGap || {};
    const mode = bg.mode === "fixed" ? "fixed" : "gap";
    const gap = document.getElementById("barGapModeGap");
    const fixed = document.getElementById("barGapModeFixed");
    if (gap) gap.style.display = mode === "fixed" ? "none" : "flex";
    if (fixed) fixed.style.display = mode === "fixed" ? "flex" : "none";
  }
  function syncShapesUI(){
    const t = state.chartType;
    const isLp = isLollipop(t);
    const isPt = t === "point";
    const isLine = isLineFamily(t);
    const isArea = t === "area";
    const showBarSize = isBarChart(t) && !isLollipop(t);
    const el = id => document.getElementById(id);
    if (el("barGapRow")) el("barGapRow").style.display = showBarSize ? "block" : "none";
    syncBarSizeUI();
    if (el("lollipopShapeRows")) el("lollipopShapeRows").style.display = isLp ? "block" : "none";
    if (el("markStrokeRows")) el("markStrokeRows").style.display = isLine ? "none" : "block";
    syncMarkStrokeUI();
    if (el("strokeWidthRow")) el("strokeWidthRow").style.display = (isLine || isArea) ? "flex" : "none";
    if (el("pointSizeRow")) el("pointSizeRow").style.display = isPt ? "flex" : "none";
    if (el("areaOpacityRow")) el("areaOpacityRow").style.display = isArea ? "flex" : "none";
  }
  function syncPointChartUI(){ syncChartTypeUI(); }
  function syncValueLabelsPointHint(){ syncChartTypeUI(); }
  function bindControls(){
    for (const [id, path, type] of BINDINGS){
      const el = document.getElementById(id); if (!el) continue;
      if (TEXT_INPUT_IDS.includes(id)) el.addEventListener("focus", () => { textTokenTarget = el; });
      const evt = (type === "num" || (type === "text" && el.tagName !== "SELECT")) ? "input" : "change";
      el.addEventListener(evt, () => {
        let v = type==="bool" ? el.checked : (type==="num" ? parseFloat(el.value) : el.value);
        if (type==="num" && isNaN(v)) return;
        const prevChartType = id === "chartType" ? state.chartType : null;
        setPath(state, path, v);
        if (id === "dataLocale") {
          if (!reparseCsvIfLoaded()) render();
        }
        else if (id === "csvDelimiter" || id === "csvDecimal") reparseCsvIfLoaded();
        else if (/^workspaceBg/.test(id)) applyWorkspaceBg();
        else if (/^docGrid/.test(id)) applyDocGrid();
        else if (id === "width" || id === "height") {
          applyDocGrid();
          render();
        }
        else {
          if (id === "colorMode") syncColorUI();
          if (id === "chartType") {
            if ((valueAxisChannel(prevChartType) === "x") !== (valueAxisChannel(v) === "x")) {
              [state.texts.axisTitleX, state.texts.axisTitleY] = [state.texts.axisTitleY, state.texts.axisTitleX];
              const { axes, text } = state.style;
              [axes.x.referenceLines, axes.y.referenceLines] = [axes.y.referenceLines, axes.x.referenceLines];
              [text.referenceLabelX, text.referenceLabelY] = [text.referenceLabelY, text.referenceLabelX];
              syncAxisTitleInputs();
            }
            if (v === "point") ensurePointSeriesField();
            if (v === "heatmap") {
              if (prevChartType !== "heatmap") {
                if (!dataFitsHeatmap()) applyHeatmapSampleData();
                applyGeneric();
              }
              ensureHeatmapSeriesField();
              ensureHeatmapStops(heatmapValueField());
            }
            if (isBarStack(v)) ensureStackedBarSeries();
            syncChartTypeUI();
            plotW = plotH = 0;
          }
          if (id === "fieldX" || id === "fieldY") {
            syncAxisTitlesFromFields(false);
            if (isHeatmap(state.chartType)) buildHeatmapStopsUI();
          }
          if (id === "fieldSeries" || id === "fieldPointLabel" || id === "pointSwapAxes") syncChartTypeUI();
          render();
        }
      });
    }
  }

  /* выбор примера */
  function refreshDatasetSelect(){
    const sel = document.getElementById("dataset");
    if (!sel) return;
    const options = Object.keys(EXAMPLE_PROJECTS).map(id =>
      `<option value="${id}">${escHtml(SAMPLES[id].name)}</option>`).join("");
    sel.innerHTML = `<option value="" disabled hidden>${escHtml(L("Выбрать пример"))}</option>`
      + options;
    sel.value = Object.hasOwn(EXAMPLE_PROJECTS, state.dataset) ? state.dataset : "";
  }
  function refreshFieldSelects(){
    const cols = columns();
    const optHtml = cols.map(c => `<option value="${escHtml(c)}">${escHtml(c)}</option>`).join("");
    const fx = $("#fieldX"), fy = $("#fieldY"), fs = $("#fieldSeries"), fpl = $("#fieldPointLabel");
    fx.innerHTML = optHtml; fy.innerHTML = optHtml;
    if (!state.fields.pointLabel) state.fields.pointLabel = "";
    if (!cols.includes(state.fields.x) || !cols.includes(state.fields.y)) {
      Object.assign(state.fields, autoMapFields(cols));
      syncAxisTitlesFromFields(false);
    }
    fx.value = state.fields.x; fy.value = state.fields.y;
    if (fs) {
      fs.innerHTML = `<option value="">${escHtml(L("— нет —"))}</option>` + optHtml;
      if (state.fields.series && !cols.includes(state.fields.series)) state.fields.series = "";
      fs.value = state.fields.series || "";
    }
    if (fpl) {
      fpl.innerHTML = `<option value="">${escHtml(L("— нет —"))}</option>` + optHtml;
      if (state.fields.pointLabel && !cols.includes(state.fields.pointLabel)) state.fields.pointLabel = "";
      fpl.value = state.fields.pointLabel || "";
    }
    syncFacetFields();
    syncPointChartUI();
  }

  function syncFacetLayoutUI(){
    const s = state.style.facets;
    const f = state.facets;
    const matrix = f.mode === "matrix";
    const active = facetsEnabled();
    $("#rightSec-facets").hidden = !active;
    $("#facetTexts").hidden = !active;
    $("#facetWrap").hidden = matrix;
    $("#facetRowFormatField").hidden = !matrix;
    $("#facetColumnFormatLabel").textContent = L(matrix ? "Формат заголовка столбца" : "Формат заголовка фасета");
    $("#facetPosition").disabled = !s.showTitles;
    refreshRightPanelJump();
    if (!active) return;
    const grid = facetGrid(currentValues(), f, s);
    $("#facetDimensions").textContent = L("Столбцов {cols} · рядов {rows}", { cols: grid.count, rows: grid.height });
    if (matrix) return;
    const presets = $("#facetPresets");
    presets.replaceChildren();
    for (let count = 1; count <= Math.min(4, grid.columns.length); count++) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn";
      button.setAttribute("aria-pressed", String(count === grid.count));
      button.setAttribute("aria-label", L("Столбцов {n}", { n: count }));
      const icon = document.createElement("span");
      icon.style.gridTemplateColumns = "repeat(" + count + ", 5px)";
      for (let i = 0; i < Math.min(grid.columns.length, count * 2); i++) {
        icon.append(document.createElement("i"));
      }
      button.append(icon, String(count));
      button.addEventListener("click", () => {
        $("#facetColumns").value = count;
        $("#facetColumns").dispatchEvent(new Event("change"));
        presets.children[count - 1]?.focus();
      });
      presets.append(button);
    }
  }

  function syncFacetFields(){
    const f = state.facets;
    const cols = columns();
    const matrix = f.mode === "matrix";
    $("#facetMode").value = f.mode;
    $("#facetFields").hidden = f.mode === "off";
    $("#facetMatrixFields").hidden = !matrix;
    $("#facetColumnLabel").textContent = L(matrix ? "Фасеты по столбцам" : "Поле фасетирования");
    for (const [dim, id] of [["column", "#facetColumn"], ["row", "#facetRow"]]) {
      const select = $(id);
      if (!cols.includes(f[dim])) {
        f[dim] = "";
        f[dim + "Titles"] = {};
      }
      const other = dim === "column" ? f.row : f.column;
      select.replaceChildren(new Option(L("— Выберите поле —"), ""));
      for (const col of cols) {
        const option = new Option(col, col);
        option.disabled = matrix && col === other;
        select.add(option);
      }
      select.value = f[dim];
    }
    $("#facetSwap").disabled = !facetsEnabled();
    syncFacetLayoutUI();
  }

  function editFacetTitles(){
    const dialog = $("#facetDialog");
    const fields = $("#facetTitleFields");
    fields.replaceChildren();
    const f = state.facets;
    const entries = [];
    for (const dim of f.mode === "matrix" ? ["column", "row"] : ["column"]) {
      const header = document.createElement("h3");
      header.textContent = f[dim];
      fields.append(header);
      for (const key of facetKeys(currentValues(), f[dim])) {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = facetTitle({ ...f, [dim + "Titles"]: {} }, dim, key);
        const titles = f[dim + "Titles"];
        input.value = Object.hasOwn(titles, key) ? titles[key] : "";
        label.append(String(key) || L("Пустое значение"), input);
        fields.append(label);
        entries.push({ dim, key, input });
      }
    }
    dialog.onclose = () => {
      if (dialog.returnValue !== "apply") return;
      for (const dim of f.mode === "matrix" ? ["column", "row"] : ["column"]) {
        f[dim + "Titles"] = Object.fromEntries(entries
          .filter(entry => entry.dim === dim && entry.input.value)
          .map(({ key, input }) => [key, input.value]));
      }
      render();
    };
    dialog.returnValue = "";
    dialog.showModal();
  }

  function bindFacetControls(){
    function updateFields(){
      syncFacetFields();
      syncColorUI();
      render();
    }
    $("#facetMode").addEventListener("change", e => {
      state.facets.mode = e.target.value;
      if (state.facets.row === state.facets.column) state.facets.row = "";
      updateFields();
    });
    for (const [dim, id] of [["column", "#facetColumn"], ["row", "#facetRow"]]) {
      $(id).addEventListener("change", e => {
        state.facets[dim] = e.target.value;
        state.facets[dim + "Titles"] = {};
        updateFields();
      });
    }
    $("#facetSwap").addEventListener("click", () => {
      const f = state.facets;
      for (const suffix of ["", "Titles", "Format"]) {
        const a = "column" + suffix, b = "row" + suffix;
        [f[a], f[b]] = [f[b], f[a]];
      }
      $("#facetColumnFormat").value = f.columnFormat;
      $("#facetRowFormat").value = f.rowFormat;
      syncFacetFields();
      render();
    });
    $("#facetEdit").addEventListener("click", editFacetTitles);
  }


  function bindDataControls(){
    bindFacetControls();
    $("#dataset").addEventListener("change", async e => {
      const id = e.target.value;
      if (!Object.hasOwn(EXAMPLE_PROJECTS, id)) return;
      state = exampleProjectState(id);
      await showOpenedProject();
    });
    $("#fieldSeries").addEventListener("change", e => {
      state.fields.series = e.target.value;
      syncColorUI();
      syncChartTypeUI();
      render();
    });
    const fpl = $("#fieldPointLabel");
    if (fpl) fpl.addEventListener("change", e => {
      state.fields.pointLabel = e.target.value;
      syncPointChartUI();
      render();
    });
    $("#csvBtn").addEventListener("click", () => $("#csvFile").click());
    $("#csvExportBtn").addEventListener("click", exportCSV);
    $("#csvTablePreviewBtn").addEventListener("click", openCurrentTablePreview);
    $("#csvFile").addEventListener("change", e => { if (e.target.files[0]) loadCSV(e.target.files[0]); e.target.value=""; });
    bindCsvMatrixControls();
  }

  function bindActions(){
    $("#png2").addEventListener("click", () => exportPNG(2));
    $("#png4").addEventListener("click", () => exportPNG(4));
    const simplify = $("#svgSimplify"), fonts = $("#svgEmbedFonts");
    // Keep the normal SVG preference even while simplified export disables it.
    let embedFonts = true;
    simplify.checked = false;
    try {
      embedFonts = localStorage.getItem("vizSvgEmbedFonts") !== "false";
      simplify.checked = localStorage.getItem("vizSvgSimplify") === "true";
    } catch {}
    function syncSvgOptions(){
      fonts.disabled = simplify.checked;
      fonts.checked = !simplify.checked && embedFonts;
      $("#svgEmbedFontsHint").hidden = simplify.checked;
      $("#svgSimplifyHint").hidden = !simplify.checked;
    }
    syncSvgOptions();
    fonts.addEventListener("change", () => {
      embedFonts = fonts.checked;
      try { localStorage.setItem("vizSvgEmbedFonts", String(embedFonts)); } catch {}
    });
    simplify.addEventListener("change", () => {
      syncSvgOptions();
      try { localStorage.setItem("vizSvgSimplify", String(simplify.checked)); } catch {}
    });
    $("#svg").addEventListener("click", () => exportSVG({ simplify: simplify.checked, skipEmbedFonts: !fonts.checked }));
    $("#saveJson").addEventListener("click", saveProject);
    $("#loadBtn").addEventListener("click", () => $("#loadJson").click());
    $("#loadJson").addEventListener("change", e => { if (e.target.files[0]) loadProject(e.target.files[0]); e.target.value=""; });
  }

  /* ════════════════════════ МАСШТАБ И ПЕРЕМЕЩЕНИЕ ХОЛСТА ════════════════════════ */
  const ZOOM_MIN = 0.1, ZOOM_MAX = 5, ZOOM_STEP = 0.1;
  const ZOOM_WHEEL_SENS = 0.0012;
  const ZOOM_PINCH_SENS = 0.012;
  let zoom = 1, panX = 0, panY = 0;
  let spaceDown = false, dragging = false, dragStart = null;

  function clampZoom(z){
    return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(z * 100) / 100));
  }
  function zoomByWheel(deltaY, pinch){
    const sens = pinch ? ZOOM_PINCH_SENS : ZOOM_WHEEL_SENS;
    const next = clampZoom(zoom * Math.exp(-deltaY * sens));
    if (next === zoom) return;
    zoom = next;
    applyTransform();
  }
  // Zoom колесом: ⌘ на macOS, Ctrl на Windows/Linux; pinch на трекпаде (macOS → ctrlKey).
  function wheelZoomModifier(e){
    return e.metaKey || e.ctrlKey;
  }
  function wheelPinchZoom(e){
    return e.ctrlKey && !e.metaKey && /Mac|iPod|iPhone|iPad/.test(navigator.platform || "");
  }
  function beginCanvasPan(content, clientX, clientY){
    dragging = true;
    dragStart = { x: clientX - panX, y: clientY - panY };
    content.classList.add("canvas-pan", "panning");
  }
  function endCanvasPan(content){
    if (!dragging) return;
    dragging = false;
    content.classList.remove("panning", "canvas-pan");
    if (spaceDown) content.classList.add("space-pan");
  }

  function applyWorkspaceBg(){
    const w = state.workspaceBg || defaultState().workspaceBg;
    const content = document.querySelector(".content");
    if (content) content.style.background = withAlpha(w.color, w.opacity);
  }
  function docFrameSize(){
    return {
      w: Math.max(1, Math.round(state.size?.width || TEMPLATE_DEFAULT_SIZE.width)),
      h: Math.max(1, Math.round(state.size?.height || TEMPLATE_DEFAULT_SIZE.height))
    };
  }
  function applyDocGrid(){
    const g = state.docGrid || defaultState().docGrid;
    const el = document.getElementById("docGrid");
    const stage = document.querySelector(".stage");
    const frame = document.getElementById("chartFrame");
    if (!el) return;
    const { w, h } = docFrameSize();
    if (!g.show) {
      el.style.display = "none";
      if (stage) { stage.style.width = ""; stage.style.height = ""; }
      return;
    }
    if (stage) {
      stage.style.width = w + "px";
      stage.style.height = h + "px";
    }
    if (frame) {
      frame.style.width = w + "px";
      frame.style.height = h + "px";
    }
    const cell = Math.max(2, Math.round(g.cellSize || DEFAULT_GRID_CELL_SIZE));
    const { r, g: gb, b } = hexToRgb(g.color || "#c8c8c3");
    const a = g.opacity != null ? Math.min(1, Math.max(0, g.opacity)) : 0.45;
    const line = `rgba(${r},${gb},${b},${a})`;
    el.style.display = "block";
    el.style.width = w + "px";
    el.style.height = h + "px";
    el.style.left = "0";
    el.style.top = "0";
    // Шаг сетки = cell px; линия 1 px на границе ячейки, толщина не увеличивает шаг.
    el.style.backgroundImage =
      `linear-gradient(to right, ${line} 0 1px, transparent 1px ${cell}px),` +
      `linear-gradient(to bottom, ${line} 0 1px, transparent 1px ${cell}px)`;
    el.style.backgroundSize = `${cell}px ${cell}px`;
  }

  function applyTransform(){
    const vp = document.querySelector(".viewport");
    if (vp) vp.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
    const lbl = $("#zoomLabel");
    if (lbl) lbl.textContent = Math.round(zoom * 100) + "%";
  }
  function setZoom(z){
    zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(z * 100) / 100));
    applyTransform();
  }
  function resetView(){ zoom = 1; panX = 0; panY = 0; applyTransform(); }

  function isTypingTarget(el){
    return el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
  }
  function bindZoom(){
    $("#zoomIn").addEventListener("click", () => setZoom(zoom + ZOOM_STEP));
    $("#zoomOut").addEventListener("click", () => setZoom(zoom - ZOOM_STEP));
    $("#zoomReset").addEventListener("click", resetView);
    $("#zoomLabel").addEventListener("click", resetView);

    const content = $(".content");
    window.addEventListener("keydown", e => {
      if (e.code === "Space" && !spaceDown && !isTypingTarget(e.target)) {
        spaceDown = true; content.classList.add("space-pan"); e.preventDefault();
      }
    });
    window.addEventListener("keyup", e => {
      if (e.code === "Space") {
        spaceDown = false;
        content.classList.remove("space-pan");
        if (!dragging) content.classList.remove("panning", "canvas-pan");
      }
    });
    content.addEventListener("wheel", e => {
      if (isTypingTarget(document.activeElement)) return;
      if (e.target.closest(".zoom-controls")) return;
      e.preventDefault();
      e.stopPropagation();
      if (Math.abs(e.deltaY) <= 0.5 && Math.abs(e.deltaX) <= 0.5) return;
      if (wheelZoomModifier(e)) {
        zoomByWheel(e.deltaY, wheelPinchZoom(e));
      } else {
        let moved = false;
        if (Math.abs(e.deltaX) > 0.5) { panX -= e.deltaX; moved = true; }
        if (Math.abs(e.deltaY) > 0.5) { panY -= e.deltaY; moved = true; }
        if (moved) applyTransform();
      }
    }, { passive: false, capture: true });
    content.addEventListener("mousedown", e => {
      const panBtn = (spaceDown && e.button === 0) || e.button === 1;
      if (!panBtn) return;
      beginCanvasPan(content, e.clientX, e.clientY);
      e.preventDefault();
    });
    content.addEventListener("auxclick", e => {
      if (e.button === 1) e.preventDefault();
    });
    window.addEventListener("mousemove", e => {
      if (!dragging) return;
      panX = e.clientX - dragStart.x; panY = e.clientY - dragStart.y;
      applyTransform();
    });
    window.addEventListener("mouseup", () => endCanvasPan(content));
    applyTransform();
  }

  /* ════════════════════════ ЯЗЫК ИНТЕРФЕЙСА ════════════════════════ */
  function syncLangSwitch(){
    document.querySelectorAll("#langSwitch button[data-lang]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === i18nLang()));
    });
  }
  // Термины предустановленных наборов (имена полей и рядов) — вместе с языком.
  function remapSampleTermsInState(to, exampleTerms = {}){
    const terms = to === "en" ? exampleTerms
      : Object.fromEntries(Object.entries(exampleTerms).map(([ru, en]) => [en, ru]));
    const map = v => Object.hasOwn(terms, v) ? terms[v] : i18nDataTerm(v, to);
    const f = state.fields;
    f.x = map(f.x);
    f.y = map(f.y);
    if (f.series) f.series = map(f.series);
    for (const dim of ["row", "column"]) {
      const facets = state.facets;
      if (!facets[dim]) continue;
      facets[dim] = map(facets[dim]);
      const format = dim + "Format";
      if (Object.hasOwn(terms, facets[format])) facets[format] = terms[facets[format]];
      const titles = Object.entries(facets[dim + "Titles"] || {});
      facets[dim + "Titles"] = Object.fromEntries(titles.map(([key, title]) => [map(key), title]));
    }
    if (f.pointLabel) f.pointLabel = map(f.pointLabel);
    for (const key of ["axisTitleX", "axisTitleY"]) {
      if (state.texts[key]) state.texts[key] = map(state.texts[key]);
    }
    for (const key of ["seriesColors", "seriesOpacity"]) {
      const src = state.style[key] || {};
      const out = {};
      for (const k in src) out[map(k)] = src[k];
      state.style[key] = out;
    }
    for (const [side] of END_LABEL_SIDES) {
      for (const entry of state.style.endMarkers[side].labelOverrides) {
        if (typeof entry.series === "string") entry.series = map(entry.series);
      }
    }
    for (const axis of Object.values(state.style.axes)) {
      for (const line of axis.referenceLines.custom) {
        if (Object.hasOwn(terms, line.label)) line.label = terms[line.label];
      }
    }
    const endFormat = state.style.endMarkers.value.numberFormat;
    if (Object.hasOwn(terms, endFormat.suffix)) endFormat.suffix = terms[endFormat.suffix];
  }
  function setLanguage(lang){
    const next = lang === "ru" ? "ru" : "en";
    if (next === i18nLang()) return;
    const previousLang = i18nLang();
    const prev = defaultState();
    i18nSetLang(next);
    i18nStoreLang(next);
    SAMPLES = SAMPLES_BY_LANG[next];
    const now = defaultState();
    // Оставшиеся по умолчанию тексты диаграммы переводим вместе с интерфейсом.
    const example = EXAMPLE_PROJECTS[state.dataset];
    if (example) {
      const from = example[previousLang].state;
      const to = example[next].state;
      translateUneditedChartTexts(state.texts, from.texts, to.texts);
      if (state.fields.pointLabel === from.fields.pointLabel) state.fields.pointLabel = to.fields.pointLabel;
      if (state.dataLocale === from.dataLocale) state.dataLocale = to.dataLocale;
    } else if (state.dataset === BILLIONAIRE_DATASET) {
      translateUneditedChartTexts(state.texts, billionaireExampleTexts(previousLang), billionaireExampleTexts(next));
    } else {
      const keys = ["title", "subtitle", "footerCopyright", "footerSources"];
      translateUneditedChartTexts(state.texts, prev.texts, now.texts, keys);
    }
    if (state.dataset !== "__csv__") remapSampleTermsInState(next, example?.terms);
    i18nApplyDocumentMeta();
    i18nApplyDom(document.body);
    syncLangSwitch();
    renderAppMetaFooter();
    refreshDatasetSelect();
    refreshFieldSelects();
    rebuildLocalizedPanels();
    applyStateToControls();
    syncChartTypeUI();
    refreshRightPanelJump();
    plotW = plotH = 0;
    render({ immediate: true });
  }
  // Блоки, которые код собирает уже переведёнными: обход DOM их не обновит.
  function rebuildLocalizedPanels(){
    buildTextCharUI();
    buildEndMarkers();
    renderTemplateOptions(lastTemplateFileItems);
  }
  // Язык из открываемого проекта: состояние в нём уже на своём языке, переносить термины не нужно.
  function applyProjectLanguage(lang){
    const next = lang === "ru" ? "ru" : "en";
    if (next === i18nLang()) return;
    i18nSetLang(next);
    i18nStoreLang(next);
    SAMPLES = SAMPLES_BY_LANG[next];
    i18nApplyDocumentMeta();
    i18nApplyDom(document.body);
    rebuildLocalizedPanels();
    syncLangSwitch();
    renderAppMetaFooter();
  }
  function bindLangSwitch(){
    document.getElementById("langSwitch")?.addEventListener("click", e => {
      const btn = e.target.closest("button[data-lang]");
      if (btn) setLanguage(btn.dataset.lang);
    });
  }

  /* ════════════════════════ ИНИЦИАЛИЗАЦИЯ ════════════════════════ */
  function translateUneditedChartTexts(texts, from, to, keys = Object.keys(from)){
    for (const key of keys) {
      if ((texts[key] || "") === (from[key] || "")) texts[key] = to[key];
    }
  }
  function starterProjectTexts(lang){
    return { ...STARTER_PROJECT.state.texts, ...(lang === "ru" ? STARTER_TEXTS_RU : {}) };
  }
  function billionaireExampleTexts(lang){
    const ru = {
      title: BILLIONAIRE_NAME, subtitle: BILLIONAIRE_SUBTITLE,
      comment: "Подписка на завтра, аренда облачной тени и знакомства для одиноких носков.",
      footerSources: "Журнал «Фантик» · все персонажи и доходы вымышлены."
    };
    return lang === "ru" ? ru : Object.fromEntries(Object.entries(ru).map(([key, value]) => [key, tEn(value)]));
  }
  function migrateBillionaireExampleTexts(){
    const previous = i18nLang() === "ru"
      ? {
          title: "Топ-10 миллиардеров · условные доходы", subtitle: "Условные доходы в млн долларов США.",
          footerSources: "Состав десятки по годовому рейтингу Forbes на 1 марта 2026 года."
        }
      : {
          title: "Top 10 billionaires · illustrative income", subtitle: "Illustrative income in USD millions.",
          footerSources: "Top ten from the annual Forbes ranking as of March 1, 2026."
        };
    translateUneditedChartTexts(state.texts, previous, billionaireExampleTexts(i18nLang()));
  }
  function updateBillionaireExampleTexts(dataset, entering){
    const lang = i18nLang();
    const defaults = dataset === STARTER_DATASET && STARTER_PROJECT ? starterProjectTexts(lang) : defaultState().texts;
    const example = billionaireExampleTexts(lang);
    translateUneditedChartTexts(state.texts, entering ? defaults : example, entering ? example : defaults, Object.keys(example));
    for (const [key, id] of [["title", "title"], ["subtitle", "subtitle"], ["comment", "comment"], ["footerSources", "footSrc"]]) {
      const input = document.getElementById(id);
      if (input) input.value = state.texts[key] ?? "";
    }
  }
  function starterProjectState(){
    return STARTER_PROJECT ? exampleProjectState(STARTER_DATASET) : defaultState();
  }
  function exampleProjectState(id){
    return projectState({ ...EXAMPLE_PROJECTS[id][i18nLang()].state, dataset: id });
  }
  async function init(){
    state = starterProjectState();
    const { value, template } = defaultTemplateEntry();
    if (value !== "b:standard") setTemplateState(template);
    void ensureBundledFontCss("Inter");
    void ensureBundledFontCss("JetBrains Mono");
    buildSchemeSelect();
    buildHeatmapSchemeSelect();
    bindHeatmapUI();
    buildTextCharUI();
    document.getElementById("valueNumberFormatControls").innerHTML =
      numberFormatControls("valueNumberFormat", "style.valueLabels.numberFormat");
    buildAxes();
    buildEndMarkers();
    refreshDatasetSelect();
    refreshFieldSelects();
    syncAxisTitlesFromFields(true);
    bindControls();
    bindGeneric();
    bindDataControls();
    bindActions();
    bindTemplateUI();
    bindRightPanelJump();
    setupSidePanelCollapse();
    syncRightPanelStickyScrollMargin();
    bindZoom();
    const mobileLayout = window.matchMedia("(max-width: 900px), (max-width: 1100px) and (pointer: coarse)");
    mobileLayout.addEventListener("change", () => {
      if (!mobileLayout.matches) render({ immediate: true });
    });
    bindPlotResizeObserver();
    bindLocalFontsUI();
    bindAxisTitlesUI();
    loadTemplatesManifest();
    await loadLocalFontsFromFolder({ silent: true });
    buildTextStyles();
    const foot = state.texts.footerCopyright?.trim() || "";
    const legacyFooters = ["© 2026 Ваша компания", /^© \d{4} Алексей Новичков/i, /· v[\d.]+\s*·\s*MIT/i,
      /^© (Визуализируй свои данные|Visualize Your Data)\. 2026 · GitHub:/];
    if (!foot || legacyFooters.some(x => typeof x === "string" ? foot === x : x.test(foot))) {
      state.texts.footerCopyright = appFooterCopyrightLine();
    }
    applyStateToControls();
    syncChartTypeUI();
    // Перевод после сборки панелей; далее новые узлы переводит наблюдатель.
    i18nApplyDocumentMeta();
    i18nApplyDom(document.body);
    i18nObserveDom(document.querySelector(".app"));
    syncLangSwitch();
    bindLangSwitch();
    setStatus(L("Готово"));
    await ensureSpecFonts();
    render();
    if (document.fonts?.ready) {
      document.fonts.ready.then(async () => {
        await ensureSpecFonts();
        render();
      });
    }
  }
  document.addEventListener("DOMContentLoaded", () => { init().catch(console.error); });
