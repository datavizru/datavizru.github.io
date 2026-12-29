  const APP_VERSION = "0.2.0";
  const APP_GITHUB_URL = "https://github.com/datavizru/datavizru.github.io";
  const APP_ISSUES_URL = APP_GITHUB_URL + "/issues";
  function appSiteMetaLine(){
    const author = `<a href="https://novichkovnet.github.io/" target="_blank" rel="noopener noreferrer">${L("Алексей Новичков")}</a>`;
    const gh = `<a href="${APP_GITHUB_URL}" target="_blank" rel="noopener noreferrer">GitHub</a>`;
    const bug = `<a href="${APP_ISSUES_URL}" target="_blank" rel="noopener noreferrer">${L("Сообщить о баге")}</a>`;
    return `<span>© 2026 ${author}</span><span>v${APP_VERSION} (beta)</span><span>MIT</span>${gh}${bug}`;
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
  // В старом файле примера записан bar. Меню и редактор используют обычные столбцы.
  const STARTER_STATE = STARTER_PROJECT && { ...STARTER_PROJECT.state, chartType: "barSimple" };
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
        ru: { name: "Звёздные войны 1", state: { ...STARTER_STATE, texts: starterProjectTexts("ru"), dataLocale: "ru-RU" } },
        en: { name: "Star Wars 1", state: { ...STARTER_STATE, dataLocale: "en-US" } }
      }
    } : {}),
    ...(globalThis.VizdataExampleProjects ?? {})
  };
  // Сохранённые проекты могут ссылаться и на примеры, убранные из меню.
  const MENU_EXAMPLE_IDS = Object.keys(EXAMPLE_PROJECTS).filter(id => EXAMPLE_PROJECTS[id].showInMenu !== false);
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
  const DEFAULT_LEGEND = {
    titleShow: null, markerShape: "circle", markerHeight: 8,
    lineLength: 24, lineThickness: 2, itemGap: 15, labelAlign: "center"
  };
  const DEFAULT_BUBBLE_LEGEND_GAP = 20;
  const DEFAULT_COLOR_SCHEME = "observable10";
  const DEFAULT_MARK_COLOR = "#129A96";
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
    histogram: { mode: "count", count: 10, width: null, bounds: "", density: false },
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
      globalNumberFormat: numberDisplayDefault(),
      axisNumberFormat: { decimal: ",", separator: "auto" },
      markColor: DEFAULT_MARK_COLOR, backgroundColor: "#ffffff", scheme: DEFAULT_COLOR_SCHEME,
      negativeBars: { enabled: true, color: "#E05250" },
      markStroke: { show: false, width: 1, color: "#000000", opacity: 1 },
      strokeWidth: 2, pointDiameter: 10, pointShape: "circle",
      pointTick: { thickness: 2, width: 60, unit: "percent" },
      lollipopStemWidth: 2, lollipopHeadDiameter: 10, lollipopHeadShape: "circle",
      lollipopTick: { thickness: 2, width: 60, unit: "percent" },
      bubble: {
        maxDiameter: 40, showColorLegend: true, showSizeLegend: true, legendCount: 5,
        legendTitle: "", legendTitleShow: true, legendLayout: "vertical", legendGap: DEFAULT_BUBBLE_LEGEND_GAP,
        legendLabelPosition: "below", legendNumberFormat: numberDisplayDefault()
      },
      areaOpacity: 0.45, innerRadius: 0,
      showLegend: true, showPoints: false,
      legend: { ...DEFAULT_LEGEND },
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
      histogramGap: { unit: "pixels", value: 1 },
      bullet: {
        first:  { unit: "percent", width: 60, color: "#b5d5ee", opacity: 1 },
        second: { unit: "percent", width: 30, color: "#165a91", opacity: 1 }
      },
      dumbbell: {
        first:  { shape: "circle", diameter: 12, tick: normalizePointTick({}) },
        second: { shape: "circle", diameter: 12, tick: normalizePointTick({}) },
        connector: { mode: "custom", color: "#999999", opacity: 0.65, width: 2 }
      },
      // Раскраска рядов: схема или свои цвета по каждому ряду.
      colorMode: "scheme", seriesColors: {}, seriesOpacity: {},
      heatmap: {
        colorMode: "scheme",
        scheme: "viridis",
        cellGap: 0, cornerRadius: 0,
        legendGradientLength: 200,
        legendLabelPosition: "below",
        legendNumberFormat: numberDisplayDefault(),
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
        point: { showName: true, showSeries: true, showX: true, showY: true, showSize: true, valuesOnly: false },
        numberFormat: { decimal: ",", separator: "auto", grouping: true, ...numberDisplayDefault() }
      },
      pointProjections: {
        x: pointProjectionDefault(DEFAULT_MARK_COLOR),
        y: pointProjectionDefault(DEFAULT_MARK_COLOR)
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
    { key: "endName",  label: "Концевая подпись — ряд", lineEndOnly: true },
    { key: "endValue", label: "Концевая подпись — значение", lineEndOnly: true }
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
      ticks:  { show: true,  color: "#000000", opacity: 1, width: 1, length: 5, step: null },
      labels: { show: true, align: "auto", padding: 5, skip: 0, divisions: 5, anchor: "last", numericStep: null, numericTicks: "", timeTicks: "", angle: 0, timeFormat: "auto", customTimeFormat: "", numberFormat: numberDisplayDefault() },
      referenceLines: { min: false, max: false, mean: false, median: false, zero: false, color: "#000000", opacity: REFERENCE_LINE_OPACITY, showLabels: true, labelPosition: "rightTop", custom: [] },
      grid:   { show: true,  color: "#000000", width: 1, opacity: 0.1, position: "ticks", extent: "plot", continuous: false },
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
      // Короткий HEX раскрываем при подтверждении, чтобы не прерывать ввод шести цифр.
      if (/^#?[0-9a-f]{6}$/i.test(hex.value.trim())) commit(parseHexInput(hex.value));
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
    if (inp.dataset.colorCtrl) return;
    inp.dataset.colorCtrl = "1";
    let row = inp.closest(".row");
    if (!row) {
      row = document.createElement("div");
      row.className = "row";
      inp.replaceWith(row);
      row.appendChild(inp);
    }
    row.classList.add("color-field");
    const hex = document.createElement("input");
    hex.type = "text";
    hex.className = "color-hex";
    hex.autocomplete = "off";
    hex.spellcheck = false;
    hex.placeholder = "#RRGGBB";
    hex.title = L("HEX — вставьте цвет из Figma");

    inp.after(hex);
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

  function normalizeLegend(loaded, labelSize = LEGEND_LABEL_SIZE, base = DEFAULT_LEGEND){
    const leg = { ...base, ...loaded };
    // Старые проекты хранили кегль символа, а не его видимую высоту.
    if (loaded && Object.hasOwn(loaded, "markerFontSize")) {
      const fontSize = boundedNumber(loaded.markerFontSize, 6, 72, labelSize);
      const ratio = leg.markerShape === "square" ? 0.337 : 0.43;
      if (loaded.markerHeight == null) leg.markerHeight = Math.round(fontSize * ratio * 1000) / 1000;
      if (loaded.itemGap == null) leg.itemGap = labelSize;
    }
    return {
      titleShow: typeof leg.titleShow === "boolean" ? leg.titleShow : null,
      markerShape: ["circle","square","line"].includes(leg.markerShape) ? leg.markerShape : base.markerShape,
      markerHeight: boundedNumber(leg.markerHeight, 1, 200, base.markerHeight),
      lineLength: boundedNumber(leg.lineLength, 1, 2000, base.lineLength),
      lineThickness: boundedNumber(leg.lineThickness, 0.1, 200, base.lineThickness),
      itemGap: boundedNumber(leg.itemGap, 0, Infinity, base.itemGap),
      labelAlign: ["top","center","bottom"].includes(leg.labelAlign) ? leg.labelAlign : base.labelAlign
    };
  }
  // Глубокое слияние стиля (для шаблонов и загрузки проектов нового формата).
  function mergeStyle(base, loaded){
    loaded = loaded || {};
    const out = { ...base, ...loaded };
    out.facets = facetStyle({ ...base.facets, ...loaded.facets });
    out.markStroke = { ...base.markStroke, ...(loaded.markStroke || {}) };
    out.markStroke.opacity = boundedNumber(out.markStroke.opacity, 0, 1, 1);
    out.negativeBars = {
      enabled: loaded.negativeBars?.enabled ?? base.negativeBars.enabled,
      color: parseHexInput(loaded.negativeBars?.color) || base.negativeBars.color
    };
    out.padding = mergePadding(base.padding, loaded.padding);
    out.valueLabels = { ...base.valueLabels, ...(loaded.valueLabels || {}) };
    const vl = out.valueLabels;
    vl.point = { ...base.valueLabels.point, ...(loaded.valueLabels?.point || {}) };
    vl.numberFormat = { ...base.valueLabels.numberFormat, ...(loaded.valueLabels?.numberFormat || {}) };
    const legacyFormat = loaded.valueLabels?.numberFormat;
    if (legacyFormat && legacyFormat.separator == null) {
      vl.numberFormat.separator = legacyFormat.grouping === false ? "none" : "auto";
    }
    out.globalNumberFormat = { ...base.globalNumberFormat, ...loaded.globalNumberFormat };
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
    out.pointShape = out.pointShape === "tick" ? "tick" : "circle";
    out.pointTick = normalizePointTick({ ...base.pointTick, ...loaded.pointTick });
    out.lollipopHeadShape = out.lollipopHeadShape === "tick" ? "tick" : "circle";
    out.lollipopTick = normalizePointTick({ ...base.lollipopTick, ...loaded.lollipopTick });
    out.histogramGap = normalizeHistogramGap(loaded.histogramGap);
    out.bullet = {};
    out.dumbbell = {};
    for (const key of ["first", "second"]) {
      const bar = { ...base.bullet[key], ...loaded.bullet?.[key] };
      bar.unit = bar.unit === "pixels" ? "pixels" : "percent";
      bar.width = boundedNumber(bar.width, 1, bar.unit === "pixels" ? 200 : 100, base.bullet[key].width);
      bar.opacity = boundedNumber(bar.opacity, 0, 1, 1);
      out.bullet[key] = bar;
      const point = { ...base.dumbbell[key], ...loaded.dumbbell?.[key] };
      out.dumbbell[key] = {
        shape: point.shape === "tick" ? "tick" : "circle",
        diameter: boundedNumber(point.diameter, 0, 200, base.dumbbell[key].diameter),
        tick: normalizePointTick({ ...base.dumbbell[key].tick, ...point.tick })
      };
    }
    const connector = { ...base.dumbbell.connector, ...loaded.dumbbell?.connector };
    if (!["first", "second", "min", "max", "custom"].includes(connector.mode)) connector.mode = "custom";
    connector.width = boundedNumber(connector.width, 0, 20, base.dumbbell.connector.width);
    connector.opacity = boundedNumber(connector.opacity, 0, 1, base.dumbbell.connector.opacity);
    out.dumbbell.connector = connector;
    out.bubble = normalizeBubbleStyle({ ...base.bubble, ...loaded.bubble });
    out.plotArea = { ...base.plotArea, ...(loaded.plotArea || {}) };
    const hm = loaded.heatmap || {};
    const baseStops = base.heatmap?.stops || [];
    const defLen = base.heatmap?.legendGradientLength ?? 200;
    const len = hm.legendGradientLength != null && hm.legendGradientLength !== "" ? +hm.legendGradientLength : defLen;
    out.heatmap = {
      colorMode: hm.colorMode || base.heatmap?.colorMode || "scheme",
      scheme: hm.scheme || base.heatmap?.scheme || "viridis",
      cellGap: heatmapPixels(hm.cellGap ?? base.heatmap?.cellGap),
      cornerRadius: heatmapPixels(hm.cornerRadius ?? base.heatmap?.cornerRadius),
      legendGradientLength: isNaN(len) ? defLen : Math.max(40, Math.min(800, len)),
      legendLabelPosition: legendLabelPosition(hm.legendLabelPosition ?? base.heatmap?.legendLabelPosition),
      legendNumberFormat: { ...base.heatmap.legendNumberFormat, ...hm.legendNumberFormat },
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
          ...(lem.value?.numberFormat ?? (loaded.globalNumberFormat ? {} : { prefix: vl.numberFormat.prefix, suffix: vl.numberFormat.suffix }))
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
        ticks: {
          ...b.ticks, ...l.ticks,
          // В старых проектах засечки брали цвет и прозрачность линии оси.
          color: l.ticks?.color ?? l.line?.color ?? b.ticks.color,
          opacity: l.ticks?.opacity ?? l.line?.opacity ?? b.ticks.opacity
        },
        labels: {
          ...b.labels, ...(l.labels || {}),
          align: ["auto", "left", "center", "right"].includes(l.labels?.align) ? l.labels.align : b.labels.align,
          numberFormat: { ...b.labels.numberFormat, ...(l.labels?.numberFormat || {}) }
        },
        referenceLines: { ...b.referenceLines, ...lines, labelPosition, custom },
        grid: {
          ...b.grid, ...l.grid,
          position: ["ticks", "between"].includes(l.grid?.position) ? l.grid.position : b.grid.position,
          extent: ["plot", "labels"].includes(l.grid?.extent) ? l.grid.extent : b.grid.extent,
          continuous: typeof l.grid?.continuous === "boolean" ? l.grid.continuous : b.grid.continuous
        },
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
    out.legend = normalizeLegend(loaded.legend, out.text.legendLabel.size, base.legend);
    return out;
  }

  // Совместимость: новый формат сливаем как есть, старый — переносим в схему.
  function migrateStyle(loaded){
    const base = defaultState().style;
    if (!loaded) return mergeStyle(base, {});
    if ((loaded.text && loaded.axes) || loaded.hideAxisTitles || loaded.negativeBars || loaded.bullet || loaded.dumbbell ||
        loaded.bubble || loaded.pointShape || loaded.pointTick || loaded.lollipopHeadShape || loaded.lollipopTick ||
        loaded.heatmap || loaded.legend || loaded.globalNumberFormat) return mergeStyle(base, loaded);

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
      if (loaded.axisColor) out.axes[ax].line.color = out.axes[ax].ticks.color = loaded.axisColor;
      if (loaded.axisWidth != null) { out.axes[ax].line.width = loaded.axisWidth; out.axes[ax].ticks.width = loaded.axisWidth; }
      if (loaded.gridColor) out.axes[ax].grid.color = loaded.gridColor;
      if (loaded.gridWidth != null) out.axes[ax].grid.width = loaded.gridWidth;
      if (loaded.showGrid != null) out.axes[ax].grid.show = loaded.showGrid;
    }
    return out;
  }

  let state = defaultState();
  let projectHistory;
  let currentView = null;

  /* ════════════════════════ ХЕЛПЕРЫ ════════════════════════ */
  const $ = sel => document.querySelector(sel);
  function getPath(obj, path){ return path.split(".").reduce((o,k)=>o?.[k], obj); }
  function setPath(obj, path, val){
    const ks = path.split("."); const last = ks.pop();
    ks.reduce((o,k)=>o[k], obj)[last] = val;
  }

  // Спецсимволы в текстах: в поле вводятся «знаки» (токены), при отрисовке — символы Unicode.
  function uiIcon(name){
    return `<svg class="ui-icon" viewBox="0 0 18 18" aria-hidden="true"><use href="#ui-${name}"/></svg>`;
  }
  const TEXT_CHAR_ESCAPES = [
    { token: "{br}",    char: "\n",     label: "Перенос строки" },
    { token: "{nbsp}",  char: "\u00A0", label: "Неразрывный пробел" },
    { token: "{shy}",   char: "\u00AD", label: "Мягкий перенос", hint: "мягкий перенос (дефис при переносе)" },
    { token: "{zwsp}",  char: "\u200B", label: "Место переноса", hint: "место переноса (нулевая ширина)" },
    { token: "{nbhy}",  char: "\u2011", label: "Неразрывный дефис" }
  ];
  const TEXT_PANEL_BINDINGS = [
    ["title","texts.title","text"],["subtitle","texts.subtitle","text"],
    ["axisTitleX","texts.axisTitleX","text"],["axisTitleY","texts.axisTitleY","text"],
    ["comment","texts.comment","text"],["footCopy","texts.footerCopyright","text"],
    ["footSrc","texts.footerSources","text"]
  ];
  const TEXT_INPUT_IDS = [...TEXT_PANEL_BINDINGS.map(([id]) => id), "legendTitle", "bubbleLegendTitle"];
  function renderText(raw){
    if (raw == null) return "";
    let t = String(raw);
    t = t.replace(/\\n/g, "\n").replace(/\\t/g, "\t");
    for (const e of TEXT_CHAR_ESCAPES) t = t.split(e.token).join(e.char);
    return t.replace(/&nbsp;/gi, "\u00A0");
  }
  // Те же коды, что у renderText, включая старые варианты из файлов проектов.
  const TEXT_CODE_PATTERN = new RegExp(
    TEXT_CHAR_ESCAPES.map(({token}) => "\\{" + token.slice(1, -1) + "\\}").join("|") +
    "|\\\\[nt]|&[Nn][Bb][Ss][Pp];", "g"
  );
  const textCodeUpdates = new WeakMap();
  // В полях редактора — проценты, в проектах и шаблонах — доли от 0 до 1.
  function opacityPercent(value){
    return Number((boundedNumber(value, 0, 1, 1) * 100).toPrecision(15));
  }
  function readOpacity(field, fallback){
    const percent = boundedNumber(field.value, 0, 100, NaN);
    return Number.isFinite(percent) ? percent / 100 : fallback;
  }
  function commitOpacity(field, fallback){
    const value = readOpacity(field, fallback);
    field.value = opacityPercent(value);
    return value;
  }
  function readControlValue(field, type){
    if (field.type === "checkbox" || type === "bool") return field.checked;
    if (type === "opacity") return readOpacity(field);
    if (type === "numOrNull" && field.value.trim() === "") return null;
    if (type === "num" || type === "numOrNull") {
      const value = parseFloat(field.value);
      return Number.isNaN(value) ? undefined : value;
    }
    return field.value;
  }
  function setControlValue(field, value, type = field.dataset?.type){
    field.value = type === "opacity" ? opacityPercent(value) : value;
    // Присваивание из проекта, истории или Типографа не вызывает input.
    textCodeUpdates.get(field)?.();
  }
  function bindTextCodes(field){
    const canHighlight = typeof field.createValueRange === "function" &&
      typeof Highlight === "function" && globalThis.CSS?.highlights;
    const paint = canHighlight ? textCodeRanges(field) : textCodeLayer(field);
    let previous;
    function update(){
      const value = field.value;
      if (value === previous) return;
      previous = value;
      paint(value, [...value.matchAll(TEXT_CODE_PATTERN)]);
    }
    textCodeUpdates.set(field, update);
    field.addEventListener("input", update);
    update();
    return () => {
      field.removeEventListener("input", update);
      textCodeUpdates.delete(field);
      paint("", []);
    };
  }
  function textCodeRanges(field){
    const codes = CSS.highlights.get("text-codes") || new Highlight();
    if (!CSS.highlights.has("text-codes")) CSS.highlights.set("text-codes", codes);
    let ranges = [];
    return (value, matches) => {
      for (const range of ranges) {
        codes.delete(range);
        range.disconnect?.();
      }
      ranges = matches.map(match => {
        const range = field.createValueRange(match.index, match.index + match[0].length);
        codes.add(range);
        return range;
      });
    };
  }
  // В браузерах без диапазонов внутри полей рисуем текст под родным контролом.
  // Курсор, выделение, прокрутка и ввод по-прежнему принадлежат самому полю.
  function textCodeLayer(field){
    const wrap = document.createElement("span");
    wrap.className = "text-code-wrap";
    field.before(wrap);
    wrap.append(field);
    const multiline = field.tagName === "TEXTAREA";
    const layer = document.createElement("span");
    layer.className = multiline ? "text-code-layer multiline" : "text-code-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.translate = false;
    function scroll(){
      layer.scrollLeft = field.scrollLeft;
      layer.scrollTop = field.scrollTop;
    }
    const size = new ResizeObserver(() => {
      if (multiline) {
        layer.style.width = field.clientWidth + "px";
        layer.style.height = field.clientHeight + "px";
      }
      scroll();
    });
    return (value, matches) => {
      if (!matches.length) {
        size.disconnect();
        field.removeEventListener("scroll", scroll);
        layer.remove();
        return;
      }
      const content = document.createDocumentFragment();
      let start = 0;
      for (const match of matches) {
        const mark = document.createElement("mark");
        mark.textContent = match[0];
        content.append(value.slice(start, match.index), mark);
        start = match.index + match[0].length;
      }
      content.append(value.slice(start), value.endsWith("\n") ? "\u200b" : "");
      layer.replaceChildren(content);
      if (!layer.parentNode) {
        wrap.prepend(layer);
        size.observe(field);
        field.addEventListener("scroll", scroll);
      }
      scroll();
    };
  }
  function buildTextCharUI(){
    const btns = document.getElementById("textCharBtns");
    if (!btns) return;
    btns.innerHTML = TEXT_CHAR_ESCAPES.map(({token, label, hint}) => {
      const name = token.slice(1, -1);
      return `<tr>
        <th scope="row" id="char-${name}">${escHtml(L(label))}</th>
        <td><button type="button" aria-labelledby="char-${name}" data-token="${token}" title="${escHtml(L(hint || label))}">
          <code>${token}</code>
        </button></td>
      </tr>`;
    }).join("");
  }
  function insertTextAtCursor(field, text){
    field.focus({ preventScroll:true });
    field.setRangeText(text, field.selectionStart, field.selectionEnd, "end");
    field.dispatchEvent(new Event("input", { bubbles:true }));
  }
  function clearPanelTexts(){
    for (const [id, path] of TEXT_PANEL_BINDINGS) {
      if (!["title", "subtitle", "comment", "footSrc", "footCopy"].includes(id)) continue;
      setPath(state, path, "");
      setControlValue(document.getElementById(id), "");
    }
    syncAxisTitlesFromFields(false);
    projectHistory?.record();
    render({ immediate:true });
  }
  function bindTextPanelActions(){
    const dialog = document.getElementById("clearTextsDialog");
    document.getElementById("clearTexts")?.addEventListener("click", () => dialog.showModal());
    dialog?.querySelector("form").addEventListener("submit", event => {
      if (event.submitter?.value === "clear") clearPanelTexts();
    });
    document.getElementById("insertCopyright")?.addEventListener("click", () => {
      insertTextAtCursor(document.getElementById("footCopy"), "©");
    });
    const btns = document.getElementById("textCharBtns");
    const status = document.getElementById("textCharStatus");
    if (!btns || !status) return;
    document.querySelectorAll(".text-input").forEach(bindTextCodes);
    let field = null;
    document.addEventListener("focusin", ({target}) => {
      if (!target.matches("input, textarea, select, [contenteditable]")) return;
      field = target.matches(".text-input") ? target : null;
      if (field) status.textContent = "";
    });
    // Сохраняем выделение при нажатии на кнопку или её подпись.
    btns.addEventListener("mousedown", event => {
      if (event.button === 0) event.preventDefault();
    });
    btns.addEventListener("click", event => {
      const button = event.target.closest("tr")?.querySelector("button[data-token]");
      if (!button) return;
      if (!field?.getClientRects().length || field.matches(":disabled, [readonly]")) {
        status.textContent = L("Поставьте курсор в текстовое поле.");
        return;
      }
      insertTextAtCursor(field, button.dataset.token);
    });
  }
  // Все списки меняют одну локаль проекта. Обработчик в «Данных» сохраняет
  // прежнюю локаль для чтения CSV и создаёт один шаг в истории.
  let syncDataLocalePickers = null;
  function bindDataLocalePickers(){
    const source = document.getElementById("dataLocale");
    const pickers = document.querySelectorAll(".data-locale-picker");
    for (const picker of pickers) {
      picker.addEventListener("change", event => {
        event.stopPropagation();
        source.value = picker.value;
        source.dispatchEvent(new Event("change", { bubbles:true }));
      });
    }
    return () => {
      // Локаль из загруженного проекта может дополнять стандартный список.
      const options = Array.from(source.options);
      for (const picker of pickers) {
        if (picker.options.length !== options.length || options.some((option, i) =>
          picker.options[i].value !== option.value || picker.options[i].text !== option.text)) {
          picker.replaceChildren(...options.map(option => new Option(option.text, option.value)));
        }
        picker.value = source.value;
      }
    };
  }

  // Загружаем правила только при первом раскрытии подраздела.
  let syncTypograph = null;
  function setupTypograph(){
    const panel = document.getElementById("typographRules");
    if (!panel) return;
    function load(){
      if (panel.closest("[data-collapsed]")) return;
      observer.disconnect();
      const script = document.createElement("script");
      script.src = "./js/typograph.js?v=9";
      script.onload = () => { syncTypograph = VizTypograph.bind(panel); };
      script.onerror = () => {
        script.remove();
        const retry = document.createElement("button");
        retry.type = "button";
        retry.className = "btn";
        retry.textContent = "Загрузить правила повторно";
        retry.onclick = () => { retry.disabled = true; load(); };
        panel.replaceChildren(retry);
      };
      document.head.append(script);
    }
    const observer = new MutationObserver(load);
    for (const selector of [".panel-group", ".section"]) {
      observer.observe(panel.closest(selector), { attributeFilter:["data-collapsed"] });
    }
    load();
  }
  function currentValues(){
    return state.dataset === "__csv__" ? (state.csvValues||[]) : SAMPLES[state.dataset].values;
  }
  function chartValues(){
    if (isPairChart()) return pairData().rows;
    if (state.chartType === "bubble") return bubbleRows(currentValues());
    return currentValues();
  }
  function plotValues(rows = currentValues()){
    if (state.chartType === "bubble") return bubbleRows(rows);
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
      // The source reader already converted every recognized number.
      if (state.dataset === "__csv__" && state.csv.grouping) return false;
      const s = String(raw).trim();
      // ISO-даты и периоды вроде 2025-01 не считаем числовым полем (parseFloat("2025-01") === 2025).
      if (/^\d{4}-\d{2}(-\d{2})?([ T].*)?$/i.test(s)) return false;
      return s !== "" && Number.isFinite(Number(s));
    });
  }
  // CSV-парсер переводит даты в ISO. Значения из проектов распознаём тем же способом.
  function isDateColumn(values){
    return values.length > 0 && values.every(v => typeof v === "string" && /^\d{4}-/.test(v)
      && CsvParser.normalizeDate(v) !== null);
  }
  function isTemporal(field){
    return isDateColumn(axisCategories(field));
  }
  function continuousFieldType(field){
    return isTemporal(field) ? "temporal" : isQuantitative(field) ? "quantitative" : "nominal";
  }

  /* ════════════════════════ СПЕЦИФИКАЦИЯ VEGA-LITE ════════════════════════ */
  function isSimpleBar(t = state.chartType){ return t === "barSimple" || t === "barhSimple"; }
  function isBarH(t){ return t === "barh" || t === "barhSimple" || t === "barhStack" || t === "barhStackNorm"; }
  function isLollipop(t){ return t === "lollipop" || t === "lollipopH"; }
  function supportsNegativeHighlight(t = state.chartType){ return isSimpleBar(t) || isLollipop(t); }
  function isLollipopH(t){ return t === "lollipopH"; }
  function isBarStack(t){ return t === "barStack" || t === "barhStack" || t === "barStackNorm" || t === "barhStackNorm"; }
  function isBarStackNorm(t){ return t === "barStackNorm" || t === "barhStackNorm"; }
  function valueStackMode(t){ return isBarStackNorm(t) ? "normalize" : "zero"; }
  function isLineFamily(t){ return t === "line" || t === "lineStepBefore" || t === "lineStepAfter"; }
  function supportsLineEnds(t = state.chartType){ return isLineFamily(t) || t === "area"; }
  function isBarChart(t){ return t === "bar" || t === "barh" || isSimpleBar(t) || isBarStack(t); }
  function hasNoSeries(t = state.chartType){ return isSimpleBar(t) || t === "histogram"; }
  function categoryFieldType(field){
    // Столбики, леденцы и теплокарты сравнивают категории, даже если их имена — даты или числа.
    return usesCategoryGap(state.chartType) || isHeatmap(state.chartType) ? "nominal" : continuousFieldType(field);
  }
  function isBullet(t = state.chartType){ return t === "bullet" || t === "bulletH"; }
  function isDumbbell(t = state.chartType){ return t === "dumbbell" || t === "dumbbellH"; }
  function isPairChart(t = state.chartType){ return isBullet(t) || isDumbbell(t); }
  function isPairH(t = state.chartType){ return t === "bulletH" || t === "dumbbellH"; }
  function usesCategoryGap(t){ return isBarChart(t) || isLollipop(t) || isPairChart(t); }
  function isHeatmap(t){ return t === "heatmap"; }
  function isPointChart(t){ return t === "point" || t === "bubble"; }
  // Ручной диапазон числовой оси: scale.clip не режет сегменты линии — нужен mark.clip.
  function quantAxisRangeActive(ch){
    const rg = state.style.axes[ch]?.range;
    if (!rg || !ch) return false;
    const hasMin = rg.min != null && rg.min !== "" && !isNaN(+rg.min);
    const hasMax = rg.max != null && rg.max !== "" && !isNaN(+rg.max);
    return hasMin || hasMax;
  }
  function valueAxisChannel(t = state.chartType){
    if (isBarH(t) || isLollipopH(t) || isPairH(t)) return "x";
    if (isHeatmap(t)) return null;
    return "y";
  }
  // В файлах проектов fields.x и fields.y хранят категорию и величину.
  // Селекторы X и Y всегда относятся к горизонтали и вертикали на холсте.
  function axesTransposed(t = state.chartType){
    return isPointChart(t) ? !!state.fields.pointSwapAxes : valueAxisChannel(t) === "x";
  }
  function fieldControlKey(axis){
    return axesTransposed() ? (axis === "x" ? "y" : "x") : axis;
  }
  function swapAxisAnnotations(){
    [state.texts.axisTitleX, state.texts.axisTitleY] = [state.texts.axisTitleY, state.texts.axisTitleX];
    const { axes, text } = state.style;
    [axes.x.referenceLines, axes.y.referenceLines] = [axes.y.referenceLines, axes.x.referenceLines];
    [text.referenceLabelX, text.referenceLabelY] = [text.referenceLabelY, text.referenceLabelX];
    syncAxisTitleInputs();
  }
  function pairNames(){
    return [state.fields.pairFirst, state.fields.pairSecond].map(v => String(v ?? ""));
  }
  function pairAxisTitle(){
    return state.fields.pairMode === "columns" ? pairNames().filter(Boolean).join(" / ") : state.fields.y;
  }
  function automaticAxisTitle(which){
    if (state.chartType === "histogram") return which === "x" ? histogramField() : histogramMeasure();
    if (isPairChart() && which === valueAxisChannel()) return pairAxisTitle() || "";
    return axisField(which)?.field ?? "";
  }
  function pairChoices(){
    const f = state.fields;
    if (f.pairMode === "columns") {
      const excluded = new Set([f.x, ...facetFields()]);
      return numericColumns().filter(name => !excluded.has(name));
    }
    const series = seriesField();
    return series ? [...new Set(axisCategories(series, currentValues()).map(String))] : [];
  }
  function ensurePairFields(){
    if (!isPairChart()) return;
    const f = state.fields;
    if (f.pairMode !== "columns") f.pairMode = "series";
    [f.pairFirst, f.pairSecond] = pairNames();
    if (f.pairFirst || f.pairSecond) return;
    const choices = pairChoices();
    if (choices.length === 2) [f.pairFirst, f.pairSecond] = choices;
  }
  // Служебные данные не занимают имён пользовательских столбцов и не попадают в CSV.
  const PAIR = Symbol("pair");
  function pairValueField(){
    return state.fields.pairMode === "columns" ? state.fields.pairFirst : state.fields.y;
  }
  function pairData(){
    const f = state.fields, names = pairNames(), wide = f.pairMode === "columns";
    const dims = facetFields(), field = pairValueField();
    const problem = warning => ({ rows: [], warning });
    const choices = pairChoices();
    if (!columns().includes(f.x) || (!wide && (!seriesField() || !columns().includes(field) || f.x === field))) {
      return problem(L("Выберите категорию, значение и поле ряда."));
    }
    if (choices.length < 2) return problem(L("Для сравнения нужны два ряда или два числовых столбца."));
    if (names[0] === names[1] || !names.every(name => name && choices.includes(name))) {
      return problem(L("Выберите два разных ряда для сравнения."));
    }
    const groups = new Map();
    for (const row of currentValues()) {
      const category = row[f.x];
      if (category == null || String(category).trim() === "") continue;
      const index = wide ? 0 : names.indexOf(String(row[f.series] ?? ""));
      if (index < 0) continue;
      const key = dims.length ? JSON.stringify([category, ...dims.map(d => row[d] ?? "")]) : category;
      for (let i = index; i <= (wide ? 1 : index); i++) {
        const raw = row[wide ? names[i] : field];
        if (raw == null || String(raw).trim() === "") continue;
        if (!Number.isFinite(Number(raw))) return problem(L("В категории «{category}» ожидается число.", { category }));
        if (!groups.has(key)) groups.set(key, { row, values: [null, null] });
        const { values } = groups.get(key);
        if (values[i] !== null) {
          return problem(L("В категории «{category}» несколько значений ряда «{series}».", { category, series: names[i] }));
        }
        values[i] = Number(raw);
      }
    }
    // Одна запись на измерение. Статистика осей учитывает оба ряда и одиночные значения.
    const rows = [];
    for (const { row, values } of groups.values()) {
      for (const [index, value] of values.entries()) {
        if (value === null) continue;
        const item = { [f.x]: row[f.x], [field]: value, [PAIR]: { index, other: values[1 - index] } };
        for (const dim of dims) item[dim] = row[dim];
        rows.push(item);
      }
    }
    return { rows, warning: rows.length ? "" : L("В выбранных рядах нет числовых значений.") };
  }
  function pairDataWarning(){ return pairData().warning; }
  function chartDataWarning(){
    if (state.chartType === "histogram") return histogramMessage(histogramData());
    if (isPairChart()) return pairDataWarning();
    return state.chartType === "bubble" ? bubbleDataWarning() : "";
  }
  function histogramField(){
    const f = state.fields;
    if (f.histogram && columns().includes(f.histogram)) return f.histogram;
    const numbers = numericColumns();
    return [f.y, f.x].find(name => numbers.includes(name)) || numbers[0] || f.y || columns()[0] || "";
  }
  function histogramDensity(){
    return state.histogram.mode === "manual" && state.histogram.density === true;
  }
  function histogramMeasure(){
    return L(histogramDensity() ? "Число наблюдений на единицу" : "Число наблюдений");
  }
  function switchHistogramTitles(previousType){
    const config = state.histogram, f = state.fields, texts = state.texts;
    if (state.chartType === "histogram") {
      // Заголовок наблюдаемой величины перемещается на X, а на Y
      // появляется частота. Запоминаем заголовки до смены вида.
      config.previousTitles = { x: f.x, y: f.y, titleX: texts.axisTitleX, titleY: texts.axisTitleY };
      const field = histogramField();
      const title = field === f.y ? texts.axisTitleY : field === f.x ? texts.axisTitleX : null;
      texts.axisTitleX = title || field;
      texts.axisTitleY = histogramMeasure();
    } else if (previousType === "histogram") {
      const saved = config.previousTitles;
      if (saved && saved.x === f.x && saved.y === f.y && !isPairChart() && !isHeatmap(state.chartType)) {
        texts.axisTitleX = axesTransposed() ? saved.titleY : saved.titleX;
        texts.axisTitleY = axesTransposed() ? saved.titleX : saved.titleY;
      } else syncAxisTitlesFromFields(false);
      delete config.previousTitles;
    }
    syncAxisTitleInputs();
  }
  function histogramData(rows = currentValues(), shared){
    const field = histogramField();
    const decimal = dataFormats().decimal;
    // Интервалы определяются по всей таблице до деления на фасеты.
    const globalBins = shared || histogramBins(currentValues().map(row => row[field]), state.histogram, decimal);
    const bins = rows === currentValues() || globalBins.error ? globalBins
      : histogramBins(rows.map(row => row[field]), { mode: "manual", bounds: globalBins.edges }, decimal);
    const { edges, counts } = bins;
    const density = histogramDensity();
    const label = v => String(v).replace(".", decimal);
    const values = counts.map((count, i) => {
      const lo = edges[i], hi = edges[i + 1], mid = lo + (hi - lo) / 2;
      const amount = density ? count / (hi - lo) : count;
      const interval = "[" + label(lo) + "; " + label(hi) + (i === counts.length - 1 ? "]" : ")");
      return { lo, hi, mid, count, amount, interval };
    });
    if (values.some(row => !Number.isFinite(row.amount))) return { ...bins, values: [], error: "precision" };
    if (rows === currentValues() && !bins.error && bins.invalid === rows.length) return { ...bins, values: [], error: "empty" };
    return { ...bins, values };
  }
  function histogramMessage(bins, summary = false){
    const errors = {
      empty: "В столбце нет числовых значений.",
      count: "Укажите целое число интервалов от 1 до 500.",
      width: "Ширина интервала должна быть больше нуля.",
      bounds: "Укажите хотя бы две числовые границы.",
      order: "Границы должны возрастать без повторов.",
      limit: "Слишком много интервалов. Допускается до 500.",
      precision: "Не удалось рассчитать интервалы. Проверьте границы и ширину."
    };
    if (bins.error) return L(errors[bins.error]);
    const parts = [];
    if (summary) parts.push(L("Интервалов — {bins}. Учтено наблюдений — {count}.", {
      bins: bins.counts.length, count: bins.counts.reduce((sum, n) => sum + n, 0)
    }));
    if (bins.outside) parts.push(L("За пределами интервалов — {n}.", { n: bins.outside }));
    if (bins.invalid) parts.push(L("Пустых или нечисловых значений — {n}.", { n: bins.invalid }));
    return parts.join(" ");
  }
  function normalizeHistogramGap(gap){
    const unit = gap?.unit === "percent" ? "percent" : "pixels";
    const value = Number.isFinite(+gap?.value) ? Math.max(0, Math.min(unit === "percent" ? 95 : 500, +gap.value)) : 1;
    return { unit, value };
  }
  function histogramOffsets(){
    const { unit, value } = normalizeHistogramGap(state.style.histogramGap);
    if (!value) return {};
    // В пикселях отступ считаем уже по готовой шкале. При смене размера
    // холста и в узких фасетах зазор не может поглотить весь интервал.
    const span = "abs(scale('x', datum.hi) - scale('x', datum.lo))";
    const inset = unit === "percent" ? span + " * " + (value / 200)
      : "min(" + value / 2 + ", " + span + " * 0.475)";
    return { xOffset: { expr: inset }, x2Offset: { expr: "-(" + inset + ")" } };
  }
  function pairColor(index){
    const s = state.style, names = pairNames();
    if (s.colorMode === "custom") {
      if (isBullet()) return (index === 0 ? s.bullet.first : s.bullet.second).color;
      if (Object.hasOwn(s.seriesColors, names[index])) return s.seriesColors[names[index]];
    }
    const palette = schemeColors(s.scheme || DEFAULT_COLOR_SCHEME, 2);
    // У точек палитра следует исходному порядку рядов даже при их обмене.
    if (isDumbbell()) {
      const order = pairChoices();
      if (order.indexOf(names[0]) > order.indexOf(names[1])) index = 1 - index;
    }
    return palette[index % palette.length];
  }
  function pairOpacity(index){
    const s = state.style, name = pairNames()[index];
    if (isBullet()) return (index === 0 ? s.bullet.first : s.bullet.second).opacity;
    return Object.hasOwn(s.seriesOpacity, name) ? s.seriesOpacity[name] : 1;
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
    if (state.chartType === "histogram") return true;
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
    const fmt = vegaFormatNumberExpr("datum.value", scaleLegendNumberFormat(hm.legendNumberFormat));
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
      strokeOpacity: outline.opacity ?? 1,
      strokeWidth: outline.show && Number.isFinite(width) ? Math.max(0, Math.min(20, width)) : 0
    };
  }
  function syncMarkStrokeUI(){
    const enabled = !!state.style.markStroke?.show;
    document.querySelectorAll("#markStrokeRows input:not([type=checkbox])")
      .forEach(el => { el.disabled = !enabled; });
  }

  function heatmapPixels(value){
    return Number.isFinite(+value) ? Math.max(0, +value) : 0;
  }
  function heatmapMark(){
    const s = state.style;
    const mark = { type:"rect", ...markStrokeDef(), fillOpacity:s.markOpacity, tooltip:true };
    const gap = heatmapPixels(s.heatmap.cellGap);
    const radius = heatmapPixels(s.heatmap.cornerRadius);
    if (!gap && !radius) return mark;
    // Keep cells centered in the live bands. Two half-strokes share the gap.
    const inset = gap ? gap + mark.strokeWidth : 0;
    const width = `max(0.25, bandwidth('x') - ${inset})`;
    const height = `max(0.25, bandwidth('y') - ${inset})`;
    if (gap) {
      mark.width = { expr:width };
      mark.height = { expr:height };
    }
    if (radius) mark.cornerRadius = { expr:`min(${radius}, min(${width}, ${height}) / 2)` };
    return mark;
  }

  function markDef(rows, encoding){
    const s = state.style, t = state.chartType, mo = s.markOpacity;
    const barW = barFixedMarkWidth();
    if (t === "histogram") return withPlotClip({ type: "rect", ...markStrokeDef(),
      color: s.markColor, fillOpacity: mo, ...histogramOffsets() });
    if (isBarChart(t)) {
      const m = { type:"bar", ...markStrokeDef(), color:s.markColor, fillOpacity:mo, tooltip:true };
      if (isBarH(t)) m.orient = "horizontal";
      if (barW != null) m[isBarH(t) ? "height" : "width"] = barW;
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
    if (t === "point") {
      const shape = s.pointShape === "tick"
        ? { type: "tick", ...pointTickGeometry(encoding || pointChartXYEnc(), rows) }
        : { type: "point", size: Math.max(0, s.pointDiameter) ** 2 };
      return withPlotClip({ ...shape, filled: true, color: s.markColor, ...markStrokeDef(), fillOpacity: mo, tooltip: true });
    }
    if (t==="bubble") return withPlotClip({ type:"circle", color:s.markColor, ...markStrokeDef(), opacity:1, fillOpacity:mo, tooltip:true });
    if (isLollipop(t)) {
      const enc = encoding || encodingDef();
      const shape = s.lollipopHeadShape === "tick"
        ? { type: "tick", ...tickGeometry(enc, isLollipopH(t) ? "y" : "x", s.lollipopTick) }
        : { type: "point", size: lollipopHeadVegaSize() };
      return withPlotClip({ ...shape, ...lollipopMarkStyle(enc), ...markStrokeDef(), filled:true, opacity:1, fillOpacity:mo });
    }
    if (isHeatmap(t)) return heatmapMark();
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
  function lollipopHeadHalfExtent(){
    const s = state.style;
    return (s.lollipopHeadShape === "tick" ? s.lollipopTick.thickness : lollipopHeadDiameter()) / 2;
  }
  function lollipopMarkStyle(enc){
    const s = state.style;
    return { tooltip:true, ...(enc.color ? {} : { color:s.markColor }) };
  }
  // Ножка от нуля до значения и головка с центром в конце ножки.
  function lollipopChartLayers(enc = encodingDef()){
    const s = state.style;
    const stemW = lollipopStemWidth();
    const layers = [];
    if (stemW > 0) {
      layers.push({
        mark: withPlotClip({ type: "rule", strokeWidth:stemW, opacity:s.markOpacity ?? 1, ...lollipopMarkStyle(enc) }),
        encoding: { ...enc, [isLollipopH(state.chartType) ? "x2" : "y2"]: { datum: 0 } }
      });
    }
    if (s.lollipopHeadShape === "tick" || lollipopHeadDiameter() > 0) {
      layers.push({ mark: markDef(undefined, enc), encoding: enc });
    }
    if (!layers.length) {
      layers.push({
        mark: withPlotClip({ type: "point", opacity: 0, size: 1, tooltip: true }),
        encoding: enc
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
      if (input) setControlValue(input, state.texts[key] ?? "");
    }
  }
  // Поля «Заголовок оси X/Y» ← имена выбранных столбцов (onlyIfEmpty: не затирать свой текст).
  function syncAxisTitlesFromFields(onlyIfEmpty){
    for (const which of ["x", "y"]) {
      const key = `axisTitle${which.toUpperCase()}`;
      const raw = state.texts[key];
      if (onlyIfEmpty && (raw === "" || renderText(raw ?? "").trim())) continue;
      state.texts[key] = automaticAxisTitle(which);
    }
    syncAxisTitleInputs();
  }
  function escVegaStr(s){
    return String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  }
  const DATA_FORMATS = new Map();
  const NUMBER_FORMAT_PRESETS = [
    ["auto", "Автоматически"],
    ["integerPlain", "Целое число без разделителей", ".0f"],
    ["integerGrouped", "Целое число с разделителем", ",.0f"],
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
      const date = CsvParser.dateFormatter(locale);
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
        hour12: new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hour12,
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
  // Роль меняет вывод чисел и дат, не перезаписывая формат в проекте и истории.
  // У автономного генератора нет переключателя ролей.
  let useLocaleFormats = false;
  function setFormatRole(role){
    const automatic = role === "author";
    if (useLocaleFormats === automatic) return;
    useLocaleFormats = automatic;
    syncNumberFormatControls();
    if (renderGen) render();
  }
  function numberSeparatorSettings(f){
    // В прежних проектах один переключатель управлял обоими разделителями.
    const legacy = f.separator ?? (f.grouping === false ? "none" : "auto");
    return {
      thousands: f.separators?.thousands ?? legacy,
      decimal: f.separators?.decimal ?? (legacy === "auto" ? "auto" : f.decimal === "," ? "," : ".")
    };
  }
  function normalizeNumberFormat(f = {}){
    const separators = { none: "", space: " ", nbsp: "\u00a0", narrow: "\u202f", comma: ",", dot: "." };
    const settings = numberSeparatorSettings(f);
    const regional = dataFormats();
    const decimal = settings.decimal === "auto" ? regional.decimal : settings.decimal;
    const thousands = settings.thousands === "auto" ? regional.thousands : (separators[settings.thousands] ?? regional.thousands);
    // В прежних проектах один вариант «Целое число» следовал настройке разделителя.
    const preset = f.preset === "integer" ? (thousands ? "integerGrouped" : "integerPlain") : f.preset;
    return { ...f, preset, decimal, thousands, grouping: thousands !== "", prefix: String(f.prefix ?? ""), suffix: String(f.suffix ?? "") };
  }
  // В старых проектах индивидуальные форматы уже записаны без флага independent.
  function hasOwnNumberFormat(local){
    return !!(local?.independent || local?.separators || (local?.preset && local.preset !== "auto") || local?.prefix || local?.suffix);
  }
  function displayNumberFormat(local){
    return hasOwnNumberFormat(local) ? local : state.style.globalNumberFormat;
  }
  function resolvedNumberFormat(local, separators = state.style.valueLabels.numberFormat){
    if (useLocaleFormats) return normalizeNumberFormat(numberDisplayDefault());
    const { decimal, separator, grouping } = separators;
    return normalizeNumberFormat({ decimal, separator, grouping, ...displayNumberFormat(local) });
  }
  function valueLabelNumberFormat(){
    const format = resolvedNumberFormat(state.style.valueLabels.numberFormat);
    if (state.chartType === "histogram" && histogramDensity() && format.preset === "auto") {
      format.preset = "custom";
      format.custom = ".4~g";
    }
    return format;
  }
  function axisNumberFormat(which, ticks){
    const format = resolvedNumberFormat(state.style.axes[which]?.labels.numberFormat, state.style.axisNumberFormat);
    if (state.chartType === "histogram" && ticks?.length && format.preset === "auto") {
      // Не позволяем дробным границам сливаться в одинаковые подписи.
      let step = Infinity;
      for (let i = 1; i < ticks.length; i++) step = Math.min(step, Math.abs(ticks[i] - ticks[i - 1]));
      if (step < 0.1) {
        const precision = Math.max(2, 1 - Math.floor(Math.log10(step)));
        format.preset = "custom";
        format.custom = precision > 12 ? ".8~g" : (format.grouping ? "," : "") + "." + precision + "~f";
      }
    }
    return format;
  }
  function endLabelNumberFormat(){
    return resolvedNumberFormat(state.style.endMarkers.value.numberFormat);
  }
  function scaleLegendNumberFormat(local){
    const format = resolvedNumberFormat(local);
    // Границы шкалы могут отличаться только в третьем и последующих знаках.
    if (format.preset === "auto" || (format.preset === "custom" && (!format.custom || !validCustomNumberFormat(format.custom)))) {
      format.preset = "custom";
      format.custom = format.grouping ? ",.15~g" : ".15~g";
    }
    return format;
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
  const NUMBER_SPEC = /^(?:(?:.)?[<>=^])?[+ (\-]?[$#]?0?(\d+)?(,)?(?:\.(\d+))?~?([bcdefgnoprsxX%])?$/;
  function validCustomNumberFormat(spec){
    if (typeof spec !== "string") return false;
    const match = NUMBER_SPEC.exec(spec);
    return Boolean(match && spec.length <= 32 && Number(match[1] || 0) <= 100);
  }
  function numberSeparatorUsage(spec){
    const [, , group, precision, type] = NUMBER_SPEC.exec(spec);
    return {
      thousands: type !== "c" && (!!group || type === "n"),
      decimal: !["b","c","d","o","x","X"].includes(type) &&
        !(["e","f","%"].includes(type) && Number(precision) === 0)
    };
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
      // При пустом массиве групп Vega теряет цифры перед запятой в форматах вроде ,.2f.
      // Пустая строка thousands соединяет тройки цифр без разделителя.
      locale = vega.formatLocale(chartNumberFormatLocaleDef({ decimal, thousands, grouping: true }));
      NUMBER_LOCALES.set(key, locale);
    }
    return prefix + locale.format(spec)(+value) + suffix;
  }
  if (typeof vega !== "undefined") vega.expressionFunction("vizdataNumber", formatChartNumber);

  function numberFormatArgs(format, percent){
    const thousands = format.preset === "integerGrouped" && !format.thousands
      ? dataFormats().thousands || " " : format.thousands;
    return [chartFormatSpec(percent, format), format.decimal, thousands, format.prefix, format.suffix];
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
    // Keep the mapping for a return to a grouped chart, but never encode it here.
    if (hasNoSeries()) return null;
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
    const quant = cols.filter(c => isQuantitative(c));
    const nominal = cols.filter(c => !isQuantitative(c));
    let xCol, yCol, seriesCol = "", pointLabel = "";
    if (isSimpleBar()) {
      xCol = nominal[0] || cols[0];
      yCol = quant.find(c => c !== xCol) || cols.find(c => c !== xCol) || xCol;
    } else if (quant.length >= 2) {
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
  // В длинной таблице сравниваем значения одного поля, в широкой — два
  // числовых столбца. Не меняем уже настроенную привязку при смене вида.
  function autoMapPairFields(){
    const f = state.fields;
    const facets = facetFields();
    const cols = populatedCsvColumns(columns(), 2).filter(col => !facets.includes(col));
    const validSeries = cols.includes(f.series) && cols.includes(f.x) && cols.includes(f.y)
      && new Set([f.x, f.y, f.series]).size === 3 && isQuantitative(f.y);
    const scatterMapping = !f.pairMode && cols.includes(f.pointLabel) && isQuantitative(f.x);
    if ((f.pairMode === "columns" && cols.includes(f.x)) || (validSeries && !scatterMapping)) {
      f.pairMode ||= "series";
      ensurePairFields();
      return;
    }
    if (!cols.length) return;
    const numbers = cols.filter(isQuantitative);
    // В фасетах одна категория может встречаться в каждой ячейке сетки.
    const repeats = col => {
      const keys = new Set();
      for (const row of currentValues()) {
        const key = JSON.stringify([row[col], ...facets.map(dim => row[dim])]);
        if (keys.has(key)) return true;
        keys.add(key);
      }
      return false;
    };
    const nominal = cols.find(col => !numbers.includes(col));
    const category = !nominal || (cols[0] !== nominal && repeats(nominal) && repeats(cols[0]))
      ? cols[0] : nominal;
    const values = numbers.filter(col => col !== category);
    f.x = category;
    if (values.length >= 2 && !repeats(category)) {
      f.pairMode = "columns";
    } else {
      f.pairMode = "series";
      // Если оба столбца числовые, у поля ряда (например, года) обычно
      // меньше уникальных значений. При равенстве сохраняем порядок таблицы.
      f.series = cols.find(col => col !== category && !numbers.includes(col)) || "";
      if (!f.series && values.length >= 2) {
        const sizes = values.map(col => axisCategories(col).length);
        const minimum = Math.min(...sizes.filter(n => n >= 2));
        f.series = values[sizes.indexOf(minimum)] || values[0];
      }
      f.y = values.find(col => col !== f.series) || f.y;
    }
    ensurePairFields();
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
  function boundedNumber(value, min, max, fallback){
    return value !== "" && value != null && Number.isFinite(+value) ? Math.min(max, Math.max(min, +value)) : fallback;
  }
  function legendLabelPosition(value){
    return value === "above" || value === "sides" ? value : "below";
  }
  function normalizeBubbleStyle(style){
    return {
      ...style,
      legendTitle: String(style.legendTitle ?? ""),
      legendTitleShow: style.legendTitleShow !== false,
      legendLayout: style.legendLayout === "horizontal" ? "horizontal" : "vertical",
      legendLabelPosition: legendLabelPosition(style.legendLabelPosition),
      legendNumberFormat: { ...numberDisplayDefault(), ...style.legendNumberFormat },
      legendGap: Number.isFinite(style.legendGap) ? Math.max(0, Math.round(style.legendGap)) : DEFAULT_BUBBLE_LEGEND_GAP,
      showColorLegend: style.showColorLegend !== false,
      showSizeLegend: style.showSizeLegend !== false,
      maxDiameter: boundedNumber(style.maxDiameter, 1, 200, 40),
      legendCount: Math.round(boundedNumber(style.legendCount, 2, 12, 5))
    };
  }
  function numericColumns(){
    return columns().filter(field => isQuantitative(field)
      && currentValues().some(row => row[field] != null && row[field] !== ""));
  }
  function chooseBubbleSizeField(){
    const fields = state.fields;
    const choices = numericColumns();
    if (choices.includes(fields.size)) return;
    const bound = [fields.x, fields.y, fields.series, fields.pointLabel, ...facetFields()];
    fields.size = choices.find(field => !bound.includes(field)) || "";
  }
  function bubbleRows(rows){
    const { x, y, size } = state.fields;
    if (!size) return [];
    const filled = v => v != null && (typeof v !== "string" || v.trim() !== "");
    return rows.filter(r => filled(r[x]) && filled(r[y]) && Number.isFinite(+r[size]) && +r[size] > 0);
  }
  function bubbleDataWarning(){
    if (state.chartType !== "bubble") return "";
    if (!state.fields.size || !columns().includes(state.fields.size)) {
      return L("Выберите числовой столбец для размера кругов.");
    }
    const rows = currentValues();
    const n = rows.length - bubbleRows(rows).length;
    return n ? L("Пропущено строк: {n}. Нужны обе координаты и размер больше нуля.", { n }) : "";
  }
  function bubbleSizeExtent(){
    let min = Infinity, max = 0;
    for (const row of bubbleRows(currentValues())) {
      const value = Number(row[state.fields.size]);
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
    return { min: max ? min : 0, max };
  }
  // Все фасеты и образцы в легенде используют один масштаб площади.
  // Ограничиваем диаметр на узком холсте, чтобы уместить весь ряд образцов.
  function bubbleGeometry(width = frameContentW, forLegend = false){
    const { min, max } = bubbleSizeExtent();
    const style = normalizeBubbleStyle(state.style.bubble);
    const count = min === max ? 1 : style.legendCount;
    const samples = Array.from({ length: count }, (_, i) => {
      const value = i === count - 1 ? max : min + (max - min) * (i / (count - 1));
      return { value, ratio: max ? Math.sqrt(value / max) : 0 };
    });
    const span = samples.reduce((sum, item) => sum + item.ratio, 0);
    let diameter = style.maxDiameter, endpoints;
    if (forLegend || style.legendLabelPosition === "sides") {
      const args = numberFormatArgs(scaleLegendNumberFormat(style.legendNumberFormat));
      const texts = (count === 1 ? [min] : [min, max]).map(value => formatChartNumber(value, ...args));
      endpoints = legendEndpointMetrics(texts, style.legendLabelPosition, width);
    }
    if (state.style.showLegend && style.showSizeLegend && width > 0 && span > 0) {
      const room = width - (endpoints?.sideSpace || 0);
      const gap = Math.min(10, room / (count * 3));
      diameter = Math.min(diameter, (room - gap * (count - 1)) / span);
    }
    return { samples, diameter, span, max, endpoints };
  }
  // Поля, привязанные к визуальным осям X/Y (с учётом «Поменять оси»).
  function pointVisualXYFields(){
    const swap = !!state.fields.pointSwapAxes;
    return {
      x: swap ? state.fields.y : state.fields.x,
      y: swap ? state.fields.x : state.fields.y
    };
  }
  // Точка или скобки в заголовке таблицы (например, «тыс. ₽») не задают путь к объекту.
  function pointFieldName(field){
    return isPointChart(state.chartType) && field ? field.replace(/[\\.\[\]]/g, "\\$&") : field;
  }
  function axisTitleForPointAxis(which){
    return axisTitle(which === "x" ? "axisTitleX" : "axisTitleY");
  }
  function normalizePointTick(tick){
    const unit = tick.unit === "pixels" ? "pixels" : "percent";
    return {
      unit,
      width: boundedNumber(tick.width, 0.1, unit === "pixels" ? 2000 : 100, 60),
      thickness: boundedNumber(tick.thickness, 0.1, 200, 2)
    };
  }
  function isPointTick(){
    return state.chartType === "point" && state.style.pointShape === "tick";
  }
  function tickGeometry(enc, axis, { thickness, width, unit }, rows){
    let size = width;
    if (unit === "percent") {
      // Use the final band within the facet, or the series slot for grouped lollipops.
      const scale = enc[axis + "Offset"] ? axis + "Offset" : axis;
      let step = `bandwidth("${scale}")`;
      if (enc[axis].type !== "nominal") {
        const independent = state.style.facets[axis + "Scale"] === "independent";
        const count = axisCategories(pointVisualXYFields()[axis], independent ? rows : undefined).length;
        step = (axis === "x" ? "width" : "height") + " / " + Math.max(1, count);
      }
      size = { expr: step + " * " + (width / 100) };
    }
    return { orient: axis === "x" ? "horizontal" : "vertical", thickness, size };
  }
  function pointTickGeometry(enc, rows){
    // Follow the categorical axis. With two measures keep the original X field as the reference.
    const priority = { nominal: 2, temporal: 1, quantitative: 0 };
    const axis = enc.x.type === enc.y.type ? (state.fields.pointSwapAxes ? "y" : "x")
      : priority[enc.x.type] > priority[enc.y.type] ? "x" : "y";
    return tickGeometry(enc, axis, state.style.pointTick, rows);
  }
  // Кодировка X/Y для точечной диаграммы (категория или число на любой оси).
  function pointChartXYEnc(){
    const vis = pointVisualXYFields();
    function channel(field){
      const type = continuousFieldType(field);
      const enc = { field: pointFieldName(field), type };
      if (type === "nominal") {
        enc.sort = null;
        if (isPointTick()) enc.scale = { type: "band", paddingInner: 0, paddingOuter: 0, round: false };
      }
      return enc;
    }
    return { x: channel(vis.x), y: channel(vis.y) };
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
    if (state.chartType === "bubble" && p.showSize !== false && state.fields.size) {
      const label = renderText(state.style.bubble.legendTitle).trim() || state.fields.size;
      const size = vegaFormatNumberExpr(vegaDatumRef(state.fields.size));
      segs.push({ key: "valueLabel", calc: p.valuesOnly ? size : JSON.stringify(label + ": ") + " + " + size });
    }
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
    if (!isPointChart(state.chartType)) return [];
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
    const bubble = state.chartType === "bubble" ? bubbleGeometry() : null;
    const tick = isPointTick() ? pointTickGeometry(enc, rows) : null;
    const height = tick ? (tick.orient === "vertical" ? tick.size : tick.thickness)
      : bubble ? 0 : Math.max(0, state.style.pointDiameter);
    let dy = shift.dy - VL_EDGE_GAP - 2 - (height.expr ? 0 : height / 2);
    const data = { values: bubble ? bubbleRows(rows) : rows };
    const layers = [];
    for (const seg of segs) {
      const T = state.style.text[seg.key] || state.style.text.valueLabel;
      const lh = lineHeightPx(T.size, T.lineHeight);
      layers.push({
        data,
        transform: [{ calculate: seg.calc, as: "__ptLine" }],
        mark: { ...textMarkFromStyle(T), dx: shift.dx, dy: bubble?.max
          ? { expr: dy + " - sqrt(" + vegaDatumRef(state.fields.size) + " / " + bubble.max + ") * " + bubble.diameter / 2 }
          : height.expr ? { expr: dy + " - (" + height.expr + ") / 2" } : dy },
        encoding: { ...enc, text: { field: "__ptLine", type: "nominal" } }
      });
      dy -= lh;
    }
    return layers;
  }
  // Порядок категорий рядов — как в данных (первая встреча), без сортировки по алфавиту.
  function seriesOrder(series){
    return axisCategories(series, state.chartType === "bubble" ? chartValues() : currentValues());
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

  function seriesOffsets(series, rows = currentValues()){
    const t = state.chartType;
    if (!series || !(t === "bar" || t === "barh" || isLollipop(t))) return {};
    // A series can simply color a list of distinct items. Keep those dots on the ticks.
    if (isLollipop(t) && axisCategories(state.fields.x, rows).length === rows.length) return {};
    return { [isBarH(t) || isLollipopH(t) ? "yOffset" : "xOffset"]: { field: series, sort: null } };
  }

  function encodingDef(cell, histogram, mirroredAxes = {}){
    const s = state.style, t = state.chartType;
    if (isBarStack(t)) ensureStackedBarSeries();
    const series = seriesField();
    const x = state.fields.x, y = state.fields.y;
    const tX = axisTitle("axisTitleX"), tY = axisTitle("axisTitleY");
    const stackOn = isBarStack(t) || (t === "area" && series);
    const stackVal = valueStackMode(t);
    let enc;
    if (t === "histogram") {
      enc = {
        x: { field: "lo", type: "quantitative", title: tX }, x2: { field: "hi" },
        y: { field: "amount", type: "quantitative", title: tY, stack: null }, y2: { datum: 0 },
        tooltip: [
          { field: "interval", type: "nominal", title: L("Интервал") },
          { field: "count", type: "quantitative", title: L("Число наблюдений") }
        ]
      };
      if (histogramDensity()) enc.tooltip.push({ field: "amount", type: "quantitative", title: histogramMeasure() });
    } else if (t === "heatmap") {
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
    } else if (isPointChart(t)) {
      const xy = pointChartXYEnc();
      enc = { x: { ...xy.x, title: axisTitleForPointAxis("x") }, y: { ...xy.y, title: axisTitleForPointAxis("y") } };
      if (t === "bubble" && state.fields.size) {
        const { max, diameter } = bubbleGeometry();
        const field = pointFieldName(state.fields.size);
        enc.size = { field, type: "quantitative", legend: null,
          scale: { type: "linear", domain: [0, max || 1], range: [0, diameter ** 2], nice: false } };
        enc.order = { field, type: "quantitative", sort: "descending" };
      }
    } else if (isBarH(t) || isLollipopH(t) || isPairH(t)) {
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
    if (series && !isHeatmap(t) && !isPairChart(t)) {
      // Легенду рисуем отдельным рядом (legendRow), поэтому здесь отключаем.
      enc.color = { field: pointFieldName(series), type: "nominal", scale: seriesScale(series), sort: null, legend: null };
      Object.assign(enc, seriesOffsets(series, cell?.rows));
      // Порядок слоёв накопления = первая встреча серии в данных, как в легенде и цветах.
      if (stackOn) enc.order = stackOrderEncoding();
    }
    if (supportsNegativeHighlight(t) && s.negativeBars.enabled) {
      // Vega-Lite maps color to the rule's stroke and the filled point's interior.
      const channel = isLollipop(t) ? "color" : "fill";
      enc[channel] = {
        ...(enc[channel] || { value: s.markColor }),
        condition: { test: `${vegaDatumRef(y)} < 0`, value: s.negativeBars.color }
      };
    }
    // Зазор между столбиками/линейками (paddingInner) или фиксированная ширина (mark.width).
    if (isBarChart(t) && !isLollipop(t)) {
      const pad = barPaddingInner(cell);
      const chan = isBarH(t) ? "y" : "x";
      if (pad != null && enc[chan] && enc[chan].type === "nominal") {
        enc[chan] = { ...enc[chan], scale: { ...(enc[chan].scale || {}), paddingInner: pad, paddingOuter: pad / 2 } };
      }
    }
    if (isLollipop(t) && s.lollipopHeadShape === "tick") {
      const cat = isLollipopH(t) ? "y" : "x";
      enc[cat].scale = { type: "band", paddingInner: 0, paddingOuter: 0, round: false };
    }
    if (isPairChart(t)) {
      const cat = isPairH(t) ? "y" : "x";
      enc[cat].scale = { type: "band", paddingInner: 0, paddingOuter: 0, round: false };
      enc[valueAxisChannel()].field = pairValueField();
      enc[valueAxisChannel()].stack = null;
    }
    // Один набор позиций управляет подписями, засечками и линиями сетки.
    for (const ch of ["x", "y"]) {
      if (!enc[ch]) continue;
      const independent = cell && s.facets[ch + "Scale"] === "independent" && cell.rows.length;
      const layout = cell && !independent ? cell.shared[ch] : axisTickLayout(ch, cell?.rows, histogram);
      if (layout.scale) enc[ch].scale = { ...(enc[ch].scale || {}), ...layout.scale };
      const axis = { ...(enc[ch].axis || {}), ...layout.axis, orient: axisOrient(ch), ...axisTitlePlacement(ch) };
      const percent = isBarStackNorm(t) && ch === valueAxisChannel();
      const numericCategory = enc[ch].type === "nominal" && !layout.timeFormat &&
        (usesCategoryGap(t) || (!useLocaleFormats && hasOwnNumberFormat(displayNumberFormat(s.axes[ch].labels.numberFormat)))) &&
        isQuantitative(enc[ch].field);
      const number = enc[ch].type === "quantitative" || numericCategory ? axisNumberFormat(ch, axis.values) : null;
      if (number) axis.labelExpr = vegaFormatNumberExpr("datum.value", number, percent);
      if (cell) {
        if (s.facets[ch + "Title"] !== "each") enc[ch].title = null;
        const offset = enc[ch + "Offset"];
        if (offset) offset.scale = { domain: seriesOrder(series) };
      }
      const [first, second] = axisSides(ch);
      const labels = cell ? s.facets[ch + "Labels"] : "each";
      const showLabels = side => !!side && labels !== "none" && (labels !== "edge" || cell.edge[side]);
      const primaryLabels = showLabels(first), secondaryLabels = showLabels(second);
      // Vega-Lite omits the label formatter if labels are disabled before compilation.
      if (!primaryLabels && !secondaryLabels) axis.labels = false;
      const layoutLabels = target => layoutTickLabels(ch, target, number, percent, layout.timeFormat ?? axis.format, axis.values);
      const edge = primaryLabels && layoutLabels(axis);
      if (edge) axis.encoding = { grid: { [ch === "x" ? "y" : "x"]: { value: edge } } };
      if (second) {
        const mirror = { orient: second, labels: secondaryLabels && axisLabelsShow(ch), labelPadding: s.axes[ch].labels.padding };
        const farEdge = mirror.labels && layoutLabels(mirror);
        mirroredAxes[ch] = { primaryLabels, mirror, farEdge };
      }
      enc[ch] = { ...enc[ch], axis, ...(!first || !s.axes[ch].title.show ? { title: null } : {}) };
    }
    return enc;
  }

  // Координаты, подписи и подсказки используют одни и те же проверенные пары.
  function pairPlotValues(rows){
    const names = pairNames(), valueField = pairValueField();
    const colors = [pairColor(0), pairColor(1)], alpha = [pairOpacity(0), pairOpacity(1)];
    const { first, second, connector } = state.style.dumbbell;
    // Reserve space along the value axis. Coincident points share one label.
    const extents = isBullet() ? [0, 0] : [first, second].map(p => p.shape === "tick" ? p.tick.thickness : p.diameter);
    function connectorColor(amount, other){
      switch (connector.mode) {
        case "first": return colors[0];
        case "second": return colors[1];
        case "min": return colors[amount < other ? 0 : 1];
        case "max": return colors[amount > other ? 0 : 1];
        default: return connector.color;
      }
    }
    return rows.map(row => {
      const { index, other } = row[PAIR], amount = row[valueField];
      const line = index === 0 && other !== null ? connectorColor(amount, other) : null;
      return {
        category: row[state.fields.x], series: names[index], amount, index, other, line,
        color: colors[index], alpha: alpha[index],
        labelExtent: amount === other ? Math.max(...extents) : extents[index],
        before: other == null ? amount < 0 : amount < other
      };
    });
  }
  function pairChartLayers(enc){
    const horizontal = isPairH(), cat = horizontal ? "y" : "x", val = valueAxisChannel();
    const axes = {
      [cat]: { ...enc[cat], field: "category" },
      [val]: { ...enc[val], field: "amount" }
    };
    const tooltip = [
      { field: "category", type: "nominal", title: state.fields.x },
      { field: "series", type: "nominal", title: L("Ряд") },
      { field: "amount", type: "quantitative", title: L("Значение") }
    ];
    const fill = { fill: { expr: "datum.color" }, fillOpacity: { expr: "datum.alpha" }, ...markStrokeDef() };
    if (isBullet()) {
      const { first, second } = state.style.bullet;
      const thickness = part => part.unit === "pixels" ? String(+part.width)
        : 'bandwidth("' + cat + '") * ' + (+part.width / 100);
      const a = thickness(first), b = thickness(second);
      // Шаг берём у реальной шкалы после вёрстки осей и изменения размера фасета.
      const order = first.unit === second.unit ? String(first.width >= second.width ? 0 : 1)
        : "(" + a + " >= " + b + " ? 0 : 1)";
      return ["===", "!=="].map(test => ({
        transform: [{ filter: "datum.index " + test + " " + order }],
        mark: { type: "bar", orient: horizontal ? "horizontal" : "vertical", ...fill,
          [horizontal ? "height" : "width"]: { expr: "datum.index === 0 ? " + a + " : " + b } },
        encoding: { ...axes, tooltip }
      }));
    }
    const { first, second, connector } = state.style.dumbbell;
    const layers = [];
    if (connector.width > 0) layers.push({
      transform: [{ filter: "datum.index === 0 && datum.other != null && datum.amount !== datum.other" }],
      mark: { type: "rule", stroke: { expr: "datum.line" }, strokeWidth: connector.width, opacity: connector.opacity },
      encoding: { ...axes, [val + "2"]: { field: "other" } }
    });
    for (const [index, point] of [first, second].entries()) {
      const tick = point.shape === "tick";
      const shape = tick
        ? { type: "tick", ...tickGeometry(axes, cat, point.tick) }
        : { type: "point", size: point.diameter ** 2 };
      layers.push({
        transform: [{ filter: tick || point.diameter > 0 ? "datum.index === " + index : "false" }],
        mark: { ...shape, filled: true, ...fill },
        encoding: { ...axes, tooltip }
      });
    }
    return layers;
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
  // Mirror edge labels for negative bars without reversing the user's offsets.
  function signedLabelCfg(horizontal, pos, shift, field){
    const cfg = horizontal ? horizBarLabelCfg(pos, shift) : vertBarLabelCfg(pos, shift);
    if (pos === "center") return cfg;
    const tip = (horizontal ? cfg.xKey : cfg.yKey) === "top";
    const gap = VL_EDGE_GAP + (tip && isLollipop(state.chartType) ? lollipopHeadHalfExtent() : 0);
    const negative = `${vegaDatumRef(field)} < 0`;
    const towardZero = pos === "top_in" || pos === "base";
    let towardStart = towardZero ? `!(${negative})` : negative;
    if (isLollipop(state.chartType) && normalizeBarLblPos(pos) === "top_out") {
      // When the label would cross the axis, put it on the inner side, clear of the stem.
      const size = state.style.text.valueLabel.size;
      const at = `scale("${horizontal ? "x" : "y"}", ${vegaDatumRef(field)})`;
      const room = horizontal ? `(${negative} ? ${at} : width - ${at})` : `(${negative} ? height - ${at} : ${at})`;
      const flip = `(${room} < ${gap} + ${horizontal ? "length(datum.__vlFmt) * " + size * .6 : size})`;
      towardStart = `((${negative}) !== ${flip})`;
      if (horizontal) cfg.dy = { expr: `${shift.dy} - (${flip} ? ${size * .75} : 0)` };
      else cfg.dx = { expr: `${shift.dx} + (${flip} ? ${size * .75} : 0)` };
    }
    if (horizontal) {
      cfg.align = { expr: `${towardStart} ? "right" : "left"` };
      cfg.dx = { expr: `${shift.dx} + (${towardStart} ? -${gap} : ${gap})` };
    } else {
      cfg.baseline = { expr: `${towardStart} ? "top" : "bottom"` };
      cfg.dy = { expr: `${shift.dy} + (${towardStart} ? ${gap} : -${gap})` };
    }
    return cfg;
  }
  // Доп. padding у view (px), чтобы внешние подписи значений не обрезались view.clip.
  // scale.padding здесь не подходит: он расширяет домен и сжимает геометрию, но подписи
  // всё равно режутся границей view; нужна физическая зона справа/сверху + clip: false.
  function outerValueLabelChartPadding(rows = currentValues()){
    const vl = state.style.valueLabels;
    if (!vl?.show) return null;
    const t = state.chartType;
    const horizontal = isBarH(t) || isLollipopH(t);
    const vertical = t === "histogram" || t === "lollipop" || (isBarChart(t) && !isBarH(t));
    if (!horizontal && !vertical) return null;
    const shift = labelShift(vl);
    const cfg = horizontal ? horizBarLabelCfg(vl.position, shift) : vertBarLabelCfg(vl.position, shift);
    const outer = horizontal ? cfg.xKey === "top" : cfg.yKey === "top";
    if (!outer) return null;
    const T = state.style.text?.valueLabel || {};
    const fs = T.size || 15;
    const nf = valueLabelNumberFormat();
    let pad = VL_EDGE_GAP + 4;
    if (horizontal) pad += Math.max(0, shift.dx);
    else pad += Math.max(0, shift.dy);
    if (isLollipop(t)) pad += lollipopHeadHalfExtent() + VL_EDGE_GAP;
    pad += ((nf.suffix || "").length + (nf.prefix || "").length) * fs * 0.45;
    pad = Math.ceil(Math.max(pad, 10));
    const padding = horizontal ? { right: pad } : { top: pad };
    if (supportsNegativeHighlight(t) && rows.some(row => row[state.fields.y] < 0)) {
      padding[horizontal ? "left" : "bottom"] = pad;
    }
    return padding;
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
    const x = state.fields.x, y = t === "histogram" ? "amount" : state.fields.y;
    const T = state.style.text.valueLabel;
    const shift = labelShift(vl);
    const showLabels = !!vl.show;
    const xType = t === "histogram" ? "quantitative" : categoryFieldType(x);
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

    if (isPairChart(t)) {
      if (!showLabels) return [];
      const horizontal = isPairH(), val = valueAxisChannel(), cat = horizontal ? "y" : "x";
      // Подписи раздвигаем от центра пары. У границы возвращаем их внутрь
      // графика, чтобы подпись нуля не накладывалась на имя категории.
      const space = horizontal ? "width" : "height";
      const pos = 'scale("' + val + '", datum.amount)';
      const gap = "(datum.labelExtent / 2 + " + VL_EDGE_GAP + ")";
      const size = horizontal ? "length(datum.__vlFmt) * " + T.size * 0.65 : String(T.size);
      const offset = { expr: "(datum.leftOrTop ? -1 : 1) * " + gap + " + " + (horizontal ? shift.dx : shift.dy) };
      const cross = { expr: (horizontal ? shift.dy : shift.dx) + " + (datum.flip && datum.labelExtent ? " +
        (horizontal ? -T.size * 0.8 : T.size) + " : 0)" };
      return [{
        transform: [
          { filter: "datum.amount !== datum.other || datum.index === 1" },
          valueLabelFmtTransform(vegaFormatNumberExpr("datum.amount")),
          { calculate: horizontal ? "datum.before" : "!datum.before", as: "outward" },
          { calculate: "(datum.outward ? " + pos + " : " + space + " - " + pos + ") < " + gap + " + " + size, as: "flip" },
          { calculate: "datum.outward !== datum.flip", as: "leftOrTop" }
        ],
        mark: { ...baseText, align: horizontal ? { expr: "datum.leftOrTop ? 'right' : 'left'" } : "center",
          baseline: horizontal ? "middle" : { expr: "datum.leftOrTop ? 'bottom' : 'top'" },
          dx: horizontal ? offset : cross, dy: horizontal ? cross : offset },
        encoding: {
          [cat]: { field: "category", type: "nominal", sort: null },
          [val]: { field: "amount", type: "quantitative", stack: null }, text: valueLabelTextEnc()
        }
      }];
    }
    if (t === "bar" || t === "barSimple" || t === "lollipop" || t === "histogram") {
      if (!showLabels) return layers;
      const cfg = supportsNegativeHighlight(t) ? signedLabelCfg(false, vl.position, shift, y) : vertBarLabelCfg(vl.position, shift);
      const enc = { x: t === "histogram" ? { field: "mid", type: "quantitative" } : { field: x, type: xType, sort: null } };
      Object.assign(enc, seriesOffsets(series, rows));
      const layer = { mark: { ...baseText, align: cfg.align, baseline: cfg.baseline, dx: cfg.dx, dy: cfg.dy }, encoding: enc };
      const tr = [];
      if (cfg.yKey === "mid") tr.push({ calculate: `${vegaDatumRef(y)} / 2`, as: "__yLbl" });
      enc.y = encYFromVertKey(cfg, y, false);
      const fmtExpr = vegaDatumRef(y);
      layer.transform = tr;
      layers.push(fmtValLayer(layer, fmtExpr));
    } else if (t === "barStack" || t === "barStackNorm") {
      if (showLabels) layers.push(stackedValueLabelLayer(false, baseText, vl, shift, x, y, xType, series, valueStackMode(t)));
    } else if (t === "barh" || t === "barhSimple" || t === "lollipopH") {
      if (!showLabels) return layers;
      const cfg = supportsNegativeHighlight(t) ? signedLabelCfg(true, vl.position, shift, y) : horizBarLabelCfg(vl.position, shift);
      const enc = { y: { field: x, type: xType, sort: null } };
      Object.assign(enc, seriesOffsets(series, rows));
      const layer = { mark: { ...baseText, clip: false, align: cfg.align, baseline: cfg.baseline, dx: cfg.dx, dy: cfg.dy }, encoding: enc };
      const tr = [];
      if (cfg.xKey === "mid") tr.push({ calculate: `${vegaDatumRef(y)} / 2`, as: "__xLbl" });
      enc.x = encXFromHorizKey(cfg, y, false);
      const fmtExpr = vegaDatumRef(y);
      layer.transform = tr;
      layers.push(fmtValLayer(layer, fmtExpr));
    } else if (t === "barhStack" || t === "barhStackNorm") {
      if (showLabels) layers.push(stackedValueLabelLayer(true, baseText, vl, shift, x, y, xType, series, valueStackMode(t)));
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
    } else if (isPointChart(t)) {
      if (!showLabels) return layers;
      ensurePointSeriesField();
      const enc = pointChartXYEnc();
      layers.push(...pointValueLabelLayers(enc, shift, rows));
    }
    return layers;
  }

  function hasEndLabels(){
    const em = state.style.endMarkers;
    return !!(supportsLineEnds() && em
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
    if (!supportsLineEnds(t)) return [];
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
    if (t === "histogram") return { field: which === "x" ? histogramField() : "amount", type: "quantitative", quant: true };
    let field, type;
    if (t === "heatmap") {
      field = which === "x" ? fx : heatmapYField(); type = "nominal";
    } else if (isPointChart(t)) {
      field = pointVisualXYFields()[which]; type = continuousFieldType(field);
    } else {
      const category = which !== valueAxisChannel();
      field = category ? fx : isPairChart(t) ? pairValueField() : fy;
      type = category ? categoryFieldType(field) : "quantitative";
    }
    return { field, type, quant: type === "quantitative" };
  }

  function axisCategories(field, rows = currentValues()){
    return [...new Set(rows.map(r => r[field]).filter(v => v != null && v !== ""))];
  }
  function numericAxisExtent(which, field, rows = chartValues(), histogram){
    if (state.chartType === "histogram") {
      const bins = histogram || histogramData(rows);
      if (bins.error) return [0, 1];
      if (which === "x") return [bins.edges[0], bins.edges.at(-1)];
      const max = bins.facetMax ?? Math.max(0, ...bins.values.map(row => row.amount));
      return [0, max || 1];
    }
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
    ["timeSeconds", "Часы, минуты и секунды", "%H:%M:%S"],
    ["time12", "12 часов (AM/PM)", "%-I:%M %p"],
    ["dateTime", "Дата и время", "%x %H:%M"],
    ["custom", "Свой формат", ""]
  ];
  const CLOCK_FORMAT_PRESETS = TIME_FORMAT_PRESETS.filter(([key]) =>
    ["auto", "time", "timeSeconds", "time12", "custom"].includes(key));
  function axisTimeKind(axis){
    if (axis?.type === "temporal") return "date";
    if (axis?.type !== "nominal" || !axis.field) return "";
    const values = axisCategories(axis.field);
    if (isDateColumn(values)) return "date";
    return values.length && values.every(value => CsvParser.normalizeTime(value) !== null) ? "clock" : "";
  }
  // Время без даты остаётся категорией. Для форматирования нужны только миллисекунды с полуночи.
  function clockMilliseconds(value){
    const time = CsvParser.normalizeTime(value);
    if (!time) return NaN;
    const [whole, fraction = ""] = time.split(".");
    const [hour, minute, second = 0] = whole.split(":").map(Number);
    return (hour * 3600 + minute * 60 + second) * 1000 + Number(fraction.padEnd(3, "0").slice(0, 3));
  }
  if (typeof vega !== "undefined") vega.expressionFunction("vizdataClock", clockMilliseconds);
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
  function selectedTimeFormat(labels, presets){
    if (useLocaleFormats) return "";
    const format = labels.timeFormat === "custom" ? labels.customTimeFormat
      : presets.find(([key]) => key === labels.timeFormat)?.[2];
    return typeof format === "string" && format.trim() ? format : "";
  }
  function clockAxisFormat(labels, categories){
    const format = selectedTimeFormat(labels, CLOCK_FORMAT_PRESETS);
    // Не выводим вымышленную дату, даже если на этой оси раньше был календарный формат.
    if (format && !/%(?![-_0]?[HIMSLfpX])/.test(format.replace(/%%/g, ""))) return format;
    if (!dataFormats().hour12) return "";
    if (categories.some(value => value.includes("."))) return "%-I:%M:%S.%L %p";
    return categories.some(value => /:\d\d:/.test(value)) ? "%-I:%M:%S %p" : "%-I:%M %p";
  }
  function axisTimeFormat(labels, hasTime, step){
    const format = selectedTimeFormat(labels, TIME_FORMAT_PRESETS);
    if (format) return format;
    if (hasTime) {
      const seconds = step < 1000 ? "%S.%L" : "%S";
      return dataFormats().hour12 ? `%x %-I:%M:${seconds} %p` : `%x %H:%M:${seconds}`;
    }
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
  function axisTickLayout(which, rows = chartValues(), histogram){
    const af = axisField(which);
    if (!af) return { axis: {} };
    const labels = state.style.axes[which].labels;
    if (af.type === "nominal") {
      const skip = Number.isFinite(+labels.skip) ? Math.max(0, Math.floor(+labels.skip)) : 0;
      const categories = axisCategories(af.field, rows);
      const axis = { values: categories.filter((_, i) => i % (skip + 1) === 0) };
      const layout = facetsEnabled() || isPairChart() ? { axis, scale: { domain: categories } } : { axis };
      const kind = axisTimeKind(af);
      if (kind) {
        const clock = kind === "clock";
        layout.timeFormat = clock ? clockAxisFormat(labels, categories) : axisTimeFormat(labels, categories.some(axisDateHasTime));
        if (layout.timeFormat) {
          const value = clock ? "vizdataClock(datum.value)" : "toDate(datum.value)";
          axis.labelExpr = `utcFormat(${value}, ${JSON.stringify(layout.timeFormat)})`;
        }
      }
      return layout;
    }
    if (af.type === "temporal") return timeAxisTickLayout(which, af.field, labels, rows);
    // Нормированная диаграмма: шаг задаётся в процентных пунктах (0…100).
    const factor = isBarStackNorm(state.chartType) && which === valueAxisChannel() ? 100 : 1;
    if (state.chartType === "histogram") histogram ||= histogramData(rows);
    let [lo, hi] = numericAxisExtent(which, af.field, rows, histogram).map(v => v * factor);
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
    const { values: requested } = readAxisTicks(labels.numericTicks, false);
    if (histogram && !manual && !requested && !histogram.error) {
      if (which === "x") {
        const edges = histogram.edges.filter(v => v >= lo && v <= hi);
        const stride = Math.max(1, Math.ceil((edges.length - 1) / 10));
        const values = edges.filter((_, i) => i % stride === 0 || i === edges.length - 1);
        const step = values.length > 1 ? Number((values[1] - values[0]).toPrecision(8)) : "";
        return { step, axis: { values, labelOverlap: "greedy" }, scale: { domain: [lo, hi], nice: false, zero: false } };
      }
      if (lo === 0 && hi < 5 && !hasMax) {
        const unit = histogramDensity() ? 10 ** Math.floor(Math.log10(hi / 5)) : 1;
        const step = niceIntegerStep(hi / unit / 5) * unit;
        const count = Math.ceil(hi / step - 1e-10);
        if (Number.isFinite(count) && count > 0 && count <= 5) {
          const values = Array.from({ length: count + 1 }, (_, i) => Number((step * i).toPrecision(14)));
          return { step, axis: { values }, scale: { domain: [0, values.at(-1)], nice: false, zero: false } };
        }
      }
    }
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
  function axisSides(which){
    const position = state.style.axes[which].position;
    if (position === "none") return [];
    if (position === "both") return which === "x" ? ["bottom", "top"] : ["left", "right"];
    return [axisOrient(which)];
  }
  function layoutTickLabels(which, axis, number, percent, timeFormat, values){
    const { labels, ticks, grid } = state.style.axes[which];
    const { align, angle, padding } = labels;
    const manual = align && align !== "auto";
    const extend = grid.extent === "labels" && axisGridShow(which);
    if ((!manual && !extend) || axis.labels === false || !axisLabelsShow(which)) return;
    if (manual) {
      axis.labelAlign = align;
      axis.labelFlush = false;
    }

    // Вдоль оси текст привязан к своей засечке. Поперёк оси сдвигаем
    // общую точку выравнивания внутри полосы самой широкой подписи.
    const radians = angle * Math.PI / 180;
    const sign = axis.orient === "left" || axis.orient === "top" ? -1 : 1;
    const outward = sign * (which === "y" ? Math.cos(radians) : Math.sin(radians));
    const shift = align === "center" ? Math.abs(outward) / 2 : align === "left" ? -outward : align === "right" ? outward : 0;
    if ((!extend && shift < 1e-6) || !values?.length || typeof vega === "undefined") return;

    const style = state.style.text["axisLabel" + which.toUpperCase()];
    const width = Math.abs(outward) < 1e-6 ? 0 : tickLabelWidth(style, values, number, percent, timeFormat);
    if (shift > 1e-6) axis.labelPadding = +padding + shift * width;
    if (extend) {
      // Выравнивание двигает текст внутри колонки, но не её внешний край.
      const vertical = sign * (which === "y" ? -Math.sin(radians) : Math.cos(radians));
      let edge = (ticks.show ? +ticks.length : 0) + +padding + Math.abs(outward) * width;
      if (Math.abs(vertical) > 1e-6) {
        // Vega учитывает смещение базовой линии при расчёте высоты текста.
        const bounds = new vega.Bounds();
        vega.Marks.text.bound(bounds, { fontSize: style.size, text: "M", baseline: vertical > 0 ? "top" : "bottom" });
        edge += vertical * (vertical > 0 ? bounds.y2 : bounds.y1);
      }
      return sign * edge;
    }
  }
  function tickLabelWidth(style, values, number, percent, timeFormat){
    const font = { font: chartFontFamily(style.font), fontSize: style.size, fontWeight: tw(style), fontStyle: fs(style.italic) };
    const args = number && numberFormatArgs(number, percent);
    const date = timeFormat && vega.timeFormatLocale(dataFormats().time).utcFormat(timeFormat);
    let width = 0;
    for (const value of values) {
      const text = args ? formatChartNumber(value, ...args) : date
        ? date(typeof value === "string" && /^\d{1,2}:/.test(value) ? clockMilliseconds(value) : new Date(value))
        : String(value);
      width = Math.max(width, vega.textMetrics.width(font, text));
    }
    return width;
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
    const cfg = {
      orient: axisOrient(which),
      domain: a.line.show, domainColor: withAlpha(a.line.color, a.line.opacity), domainWidth: a.line.width,
      ticks: a.ticks.show, tickColor: withAlpha(a.ticks.color, a.ticks.opacity), tickWidth: a.ticks.width, tickSize: a.ticks.length,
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
  function axisReferenceData(which, axis, domain, percent, rows = chartValues(), histogram){
    const selected = state.style.axes[which].referenceLines;
    const active = REFERENCE_STATISTICS.filter(([key]) => selected[key] && (key !== "zero" || axis.quant));
    if (state.chartType === "histogram" && active.some(([key]) => key !== "zero")) {
      const { values, edges } = histogram || histogramData(rows);
      rows = which === "y" ? values : rows.filter(row => row[axis.field] >= edges[0] && row[axis.field] <= edges.at(-1));
    }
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
    const xOffset = !vertical && side && axisSides("y").includes(right ? "right" : "left")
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
  function referenceLineLayers(chartEncoding, rows, histogram){
    const rules = [], labels = [];
    for (const which of ["x", "y"]) {
      const axis = axisField(which);
      const settings = state.style.axes[which].referenceLines;
      if (!axis?.quant && axis?.type !== "temporal") continue;
      if (!(axis.quant && settings.custom.length) && !REFERENCE_STATISTICS.some(([key]) => settings[key])) continue;
      const channel = chartEncoding[which];
      if (!channel?.scale?.domain) continue;
      const percent = isBarStackNorm(state.chartType) && which === valueAxisChannel();
      const values = axisReferenceData(which, axis, channel.scale.domain, percent, rows, histogram);
      if (!values.length) continue;
      const data = { values };
      const vertical = which === "x";
      const other = vertical ? "y" : "x";
      const opacity = Number.isFinite(settings.opacity) ? Math.max(0, Math.min(1, settings.opacity)) : REFERENCE_LINE_OPACITY;
      // Vega-Lite объединяет настройки общих осей. Передаём ту же ось, что у данных.
      const position = { ...channel, field: "value", stack: null };
      rules.push({
        data,
        mark: { type: "rule", stroke: settings.color || "#000000", opacity, clip: true },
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
    if (!el) return;
    if (!html) {
      el.hidden = true;
      el.innerHTML = "";
      el.style.paddingTop = el.style.paddingBottom = "";
      return;
    }
    const css = chromeCssFont(T);
    el.hidden = false;
    el.style.textAlign = textAlignCss(T.align);
    el.style.paddingTop = Math.max(0, padTop || 0) + "px";
    el.style.paddingBottom = Math.max(0, padBottom || 0) + "px";
    Object.assign(el.style, css);
    el.innerHTML = `<div class="chart-chrome__inner">${html}</div>`;
  }
  function setLegendMeasureFont(T){
    const fam = chartFontFamily(T.font || DEFAULT_CHART_FONT);
    _measureCtx.font = `${T.italic ? "italic " : ""}${tw(T)} ${T.size || 12}px ${fam}, sans-serif`;
  }
  function seriesLegendItems(series){
    const shape = state.style.legend.markerShape;
    const T = state.style.text.legendLabel;
    const labelColor = withAlpha(T.color, T.opacity);
    if (isDumbbell()) {
      const { first, second } = state.style.dumbbell;
      const tick = isPairH() ? "tickV" : "tickH";
      return pairNames().map((name, i) => ({
        name, labelColor, markerColor: withAlpha(pairColor(i), pairOpacity(i)),
        shape: (i === 0 ? first : second).shape === "tick" ? tick : "circle"
      }));
    }
    if (isBullet()) {
      const { first, second } = state.style.bullet;
      const channel = isPairH() ? "y" : "x";
      let step;
      // У фасетов шкала принадлежит внутренней группе. Во время смены типа
      // currentView ещё может представлять предыдущую диаграмму без этой шкалы.
      if (!facetsEnabled() && currentView) {
        try { step = currentView.scale(channel)?.bandwidth?.(); } catch {}
      }
      if (!step && first.unit !== second.unit) {
        step = (isPairH() ? plotH : plotW) / Math.max(1, axisCategories(state.fields.x, chartValues()).length);
      }
      step ||= 100;
      const width = part => part.unit === "percent" ? part.width * step / 100 : part.width;
      const wide = width(first) >= width(second) ? 0 : 1;
      return pairNames().map((name, i) => ({
        name, labelColor, markerColor: withAlpha(pairColor(i), pairOpacity(i)),
        shape: i === wide ? "wide" : "thin"
      }));
    }
    const vals = seriesOrder(series);
    return vals.map(v => ({
      shape,
      name: String(v),
      markerColor: seriesColorForValue(series, v),
      labelColor
    }));
  }
  function legendMarkerGeom(shape, legend){
    const h = legend.markerHeight;
    switch (shape) {
      case "line": return { width:legend.lineLength, height:legend.lineThickness };
      // У парных диаграмм сохраняем соотношение двух полос и ориентацию штрихов.
      case "wide": return { width:2 * h, height:h };
      case "thin": return { width:2 * h, height:h / 2 };
      case "tickH": return { width:h, height:h / 5 };
      case "tickV": return { width:h / 5, height:h };
      default: return { width:h, height:h };
    }
  }
  // Один расчёт для превью, SVG, PNG и высоты блока. Все координаты локальны.
  function seriesLegendLayout(width){
    const series = seriesField();
    const layout = { width:0, height:0, entries:[] };
    if ((!series && !isPairChart()) || !state.style.showLegend) return layout;
    const items = seriesLegendItems(series);
    if (!items.length) return layout;
    const T = state.style.text.legendLabel, legend = state.style.legend;
    const fontSize = T.size || 12;
    const lineHeight = lineHeightPx(fontSize, T.lineHeight);
    const baseline = firstBaselineY(T, 0);
    setLegendMeasureFont(T);
    // Верх прописной буквы и базовая линия задают видимые границы подписи.
    const cap = _measureCtx.measureText("H").actualBoundingBoxAscent || fontSize * 0.7;
    const align = legend.labelAlign === "top" ? 0 : legend.labelAlign === "bottom" ? 1 : 0.5;
    const labelGap = Math.round(fontSize * 0.35);
    let row = [], rowWidth = 0, rowHeight = cap;
    function finishRow(){
      const free = Math.max(0, width - rowWidth);
      const left = T.align === "right" ? free : T.align === "center" ? free / 2 : 0;
      const top = layout.height + Math.max(0, baseline - cap);
      for (const entry of row) {
        entry.x += left;
        entry.y = top + (rowHeight - entry.height) * align;
        entry.textX = entry.x + entry.width + labelGap;
        entry.textY = top + (rowHeight - cap) * align + cap;
        layout.entries.push(entry);
      }
      layout.width = Math.max(layout.width, rowWidth);
      layout.height = top + rowHeight + Math.max(0, lineHeight - baseline);
      row = [];
      rowWidth = 0;
      rowHeight = cap;
    }
    for (const item of items) {
      const marker = legendMarkerGeom(item.shape, legend);
      const itemWidth = marker.width + labelGap + _measureCtx.measureText(item.name).width;
      if (row.length && rowWidth + legend.itemGap + itemWidth > width) finishRow();
      if (row.length) rowWidth += legend.itemGap;
      row.push({ item, ...marker, x:rowWidth });
      rowWidth += itemWidth;
      rowHeight = Math.max(rowHeight, marker.height);
    }
    finishRow();
    return layout;
  }
  function typographicSeriesLegendHtml(){
    const layout = seriesLegendLayout(frameContentW);
    if (!layout.entries.length) return "";
    return `<svg class="chart-legend-body" width="${frameContentW}" height="${layout.height}">`
      + exportTypographicSeriesLegendSvg(0, 0, layout) + "</svg>";
  }
  function escHtml(s){
    return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
  // Шкалы цвета и размера делят одну геометрию подписей в превью, SVG и PNG.
  function legendEndpointMetrics(texts, position, width){
    const widths = texts.map(text => measureSvgTextWidth(text, state.style.text.legendLabel));
    const textWidth = widths.reduce((total, w) => total + w, 0);
    const sideSpace = textWidth + 8 * texts.length;
    // Если для самой шкалы не остаётся даже 40 px, временно ставим подписи снизу.
    const sides = position === "sides" && width - sideSpace >= 40;
    return {
      texts, widths, textWidth, sides, above: position === "above",
      sideSpace: sides ? sideSpace : 0,
      leftSpace: sides && texts.length > 1 ? widths[0] + 8 : 0
    };
  }
  function legendScaleLayout(metrics, left, top, width, height){
    const T = state.style.text.legendLabel;
    const { texts, widths, textWidth, sides, above, sideSpace, leftSpace } = metrics;
    const line = lineHeightPx(T.size || 12, T.lineHeight);
    const stagger = !sides && texts.length > 1 && textWidth + 4 > width;
    const rowsHeight = line * (stagger ? 2 : 1);
    const total = sides ? Math.max(height, line) : height + rowsHeight + 4;
    const scaleY = top + (sides ? (total - height) / 2 : above ? rowsHeight + 4 : 0);
    const labelTop = top + (sides ? (total - line) / 2 : above ? 0 : height + 4);
    const baseline = labelTop + firstBaselineY(T, 0);
    const labels = texts.map((text, i) => {
      const align = texts.length === 1 ? (sides ? "right" : "center") : i ? "right" : "left";
      return {
        text, align, x: left + (align === "center" ? width / 2 : align === "right" ? width : 0),
        y: baseline + (stagger && i ? line : 0),
        maxWidth: widths[i] > width ? width : undefined
      };
    });
    return { scaleX: left + leftSpace, scaleY, scaleWidth: width - sideSpace, labels, bottom: top + total };
  }
  function heatmapLegendLayout(width){
    const { min, max } = heatmapScaleExtent(heatmapValueField());
    const args = numberFormatArgs(scaleLegendNumberFormat(state.style.heatmap.legendNumberFormat));
    const texts = [min, max].map(value => formatChartNumber(value, ...args));
    const metrics = legendEndpointMetrics(texts, state.style.heatmap.legendLabelPosition, width);
    const w = Math.min(width, heatmapLegendGradientLength() + metrics.sideSpace);
    const align = state.style.text.legendLabel.align;
    const left = align === "center" ? (width - w) / 2 : align === "right" ? width - w : 0;
    const gradHeight = 14;
    const scale = legendScaleLayout(metrics, left, 0, w, gradHeight);
    return { gradX: scale.scaleX, gradY: scale.scaleY, gradLen: scale.scaleWidth,
      gradHeight, labels: scale.labels, totalHeight: scale.bottom };
  }
  // Пустой текст оставляет привязку к столбцу, включая переименование и смену таблицы.
  function legendTitleSource(size){
    if (size) return state.fields.size || "";
    if (isHeatmap(state.chartType)) return heatmapValueField() || "";
    if (isPairChart() && state.fields.pairMode === "columns") return pairAxisTitle();
    return seriesField() || "";
  }
  function legendTitleShown(size){
    if (size) return state.style.bubble.legendTitleShow !== false;
    if (state.style.legend.titleShow != null) return state.style.legend.titleShow;
    // Раньше без заданного текста заголовка не было. У теплокарты был свой флаг.
    return !(isHeatmap(state.chartType) && state.style.heatmap.legendTitleShow === false)
      && !!renderText(state.texts.legendTitle).trim();
  }
  function legendTitleText(size){
    if (!legendTitleShown(size)) return "";
    const custom = size ? state.style.bubble.legendTitle : state.texts.legendTitle;
    return renderText(custom).trim() || legendTitleSource(size);
  }
  // В пузырьковой диаграмме заголовки измеряются внутри своих легенд.
  function commonLegendTitle(){
    return state.chartType === "bubble" ? "" : legendTitleText(false);
  }
  // Сначала резервируем ширину шкалы размеров. Переносим целые элементы
  // цветовой легенды, затем выравниваем всю пару по стилю текста легенды.
  function bubbleLegendColumns(width, natural, colorTitle, sizeTitle, gap){
    const T = state.style.text.legendLabel, title = state.style.text.legendTitle;
    const titleWidth = text => Math.max(...text.split("\n").map(line => measureSvgTextWidth(line, title)));
    const sizeWidth = Math.max(natural, titleWidth(sizeTitle));
    const budget = width - gap - sizeWidth;
    if (budget <= 0) return null;
    const markers = seriesLegendLayout(budget);
    if (!markers.entries.length) return null;
    const colorWidth = Math.max(titleWidth(colorTitle), markers.width);
    if (colorWidth > budget) return null;
    const extra = budget - colorWidth;
    const colorX = T.align === "right" ? extra : T.align === "center" ? extra / 2 : 0;
    return { horizontal: true, colorWidth, colorX, sizeX: colorX + colorWidth + gap, sizeWidth };
  }
  // Единая раскладка для экрана, SVG и PNG. Подписи стоят у краёв шкалы.
  function bubbleLegendLayout(width){
    const b = normalizeBubbleStyle(state.style.bubble), T = state.style.text.legendLabel;
    const { samples, diameter, span, max, endpoints } = bubbleGeometry(width, true);
    const showColor = !!(state.style.showLegend && b.showColorLegend && seriesField() && max);
    const showSize = !!(state.style.showLegend && b.showSizeLegend && max);
    const title = state.style.text.legendTitle;
    const layout = {
      showColor, horizontal: false, colorX: 0, colorY: 0, colorWidth: width,
      sizeX: 0, sizeY: 0, sizeWidth: width, circles: [], labels: [],
      colorTitle: showColor ? legendTitleText(false) : "",
      title: showSize ? legendTitleText(true) : ""
    };
    const count = samples.length;
    const circlesWidth = diameter * span + (count - 1) * 10;
    const naturalWidth = endpoints.sides ? circlesWidth + endpoints.sideSpace
      : Math.max(circlesWidth, endpoints.textWidth + (count > 1 ? 12 : 0));
    if (showColor && showSize && b.legendLayout === "horizontal") {
      const columns = bubbleLegendColumns(width, naturalWidth, layout.colorTitle, layout.title, b.legendGap);
      if (columns) Object.assign(layout, columns);
    }
    if (showColor) layout.markers = seriesLegendLayout(layout.colorWidth);
    const markersHeight = layout.markers?.height || 0;
    layout.colorBodyY = layout.colorTitle
      ? measureTextBlockHeight(layout.colorTitle, title, layout.colorWidth) + state.style.padding.legend.titleGap : 0;
    layout.colorHeight = layout.colorBodyY + markersHeight;
    layout.totalHeight = Math.ceil(layout.colorHeight);
    if (!showSize) return layout;
    layout.sizeY = showColor && !layout.horizontal ? layout.colorHeight + b.legendGap : 0;
    layout.titleY = layout.sizeY;
    const top = layout.sizeY + (layout.title ? measureTextBlockHeight(layout.title, title, layout.sizeWidth) + 4 : 0);
    const w = Math.min(layout.sizeWidth, naturalWidth);
    const free = layout.sizeWidth - w;
    const left = layout.sizeX + (T.align === "right" ? free : T.align === "center" ? free / 2 : 0);
    const scale = legendScaleLayout(endpoints, left, top, w, diameter);
    const cy = scale.scaleY + diameter / 2;
    if (layout.horizontal) {
      // Заголовки на одной линии, короткий ряд цветов — по центру кругов.
      layout.colorBodyY = Math.max(layout.colorBodyY, cy - markersHeight / 2);
      layout.colorHeight = layout.colorBodyY + markersHeight;
    }
    const gap = count === 1 ? 0 : (scale.scaleWidth - diameter * span) / (count - 1);
    let cx = scale.scaleX + (count === 1 ? (scale.scaleWidth - diameter) / 2 : 0);
    for (const { value, ratio } of samples) {
      const r = diameter * ratio / 2;
      layout.circles.push({ value, r, cx: cx + r, cy });
      cx += 2 * r + gap;
    }
    layout.labels = scale.labels;
    layout.fill = seriesField() ? withAlpha(T.color, T.opacity * 0.5)
      : withAlpha(state.style.markColor, state.style.markOpacity);
    layout.totalHeight = Math.ceil(Math.max(layout.colorHeight, scale.bottom));
    return layout;
  }
  function legendEndpointSvg(x, y, labels){
    const T = state.style.text.legendLabel;
    return labels.map(label => {
      const fit = label.maxWidth ? ` textLength="${svgNum(label.maxWidth)}" lengthAdjust="spacingAndGlyphs"` : "";
      return `<text class="chart-export-text" text-anchor="${svgTextAnchor(label.align)}" x="${svgNum(x + label.x)}" y="${svgNum(y + label.y)}"${fit} `
        + `font-family="${svgFontFamilyAttr(T.font)}" font-size="${T.size}" font-weight="${tw(T)}" font-style="${fs(T.italic)}" `
        + `fill="${escSvgAttr(withAlpha(T.color, T.opacity))}">${escSvgText(label.text)}</text>`;
    }).join("");
  }
  function exportBubbleLegendSvg(x, y, width, layout = bubbleLegendLayout(width)){
    let svg = "";
    if (layout.colorTitle) svg += svgChromeTextBlock(x + layout.colorX, y + layout.colorY, layout.colorWidth,
      layout.colorTitle, state.style.text.legendTitle, 0, 0);
    if (layout.showColor) svg += exportTypographicSeriesLegendSvg(x + layout.colorX, y + layout.colorBodyY, layout.markers);
    if (!layout.circles.length) return svg;
    svg += '<g class="chart-legend-size">';
    if (layout.title) svg += svgChromeTextBlock(x + layout.sizeX, y + layout.titleY, layout.sizeWidth, layout.title, state.style.text.legendTitle, 0, 0);
    for (const c of layout.circles) {
      svg += `<circle class="chart-legend-bubble" cx="${svgNum(x + c.cx)}" cy="${svgNum(y + c.cy)}" r="${svgNum(c.r)}" fill="${escSvgAttr(layout.fill)}"/>`;
    }
    return svg + legendEndpointSvg(x, y, layout.labels) + "</g>";
  }
  function typographicBubbleLegendHtml(){
    const layout = bubbleLegendLayout(frameContentW);
    const hint = document.getElementById("bubbleLegendHint");
    if (hint) {
      hint.hidden = !(layout.showColor && layout.circles.length && state.style.bubble.legendLayout === "horizontal" && !layout.horizontal);
      hint.textContent = hint.hidden ? "" : L("Для размещения в один ряд уменьшите интервал или увеличьте ширину холста.");
    }
    return `<svg class="chart-legend-bubbles" width="${frameContentW}" height="${layout.totalHeight}">`
      + exportBubbleLegendSvg(0, 0, frameContentW, layout) + "</svg>";
  }
  function canvasBubbleLegend(ctx, x, y, width){
    const layout = bubbleLegendLayout(width);
    if (layout.colorTitle) canvasTextBlock(ctx, x + layout.colorX, y + layout.colorY, layout.colorWidth,
      layout.colorTitle, state.style.text.legendTitle, 0);
    if (layout.showColor) canvasTypographicSeriesLegend(ctx, x + layout.colorX, y + layout.colorBodyY, layout.markers);
    if (!layout.circles.length) return;
    if (layout.title) canvasTextBlock(ctx, x + layout.sizeX, y + layout.titleY, layout.sizeWidth, layout.title, state.style.text.legendTitle, 0);
    ctx.fillStyle = layout.fill;
    for (const c of layout.circles) {
      ctx.beginPath();
      ctx.arc(x + c.cx, y + c.cy, c.r, 0, 2 * Math.PI);
      ctx.fill();
    }
    canvasLegendEndpoints(ctx, x, y, layout.labels);
  }
  function canvasLegendEndpoints(ctx, x, y, labels){
    canvasSetTextStyle(ctx, state.style.text.legendLabel);
    for (const label of labels) {
      ctx.textAlign = label.align;
      if (label.maxWidth) ctx.fillText(label.text, x + label.x, y + label.y, label.maxWidth);
      else ctx.fillText(label.text, x + label.x, y + label.y);
    }
  }
  function typographicHeatmapLegendHtml(){
    if (!isHeatmap(state.chartType) || !state.style.showLegend) return "";
    const layout = heatmapLegendLayout(frameContentW);
    return `<svg class="chart-legend-heatmap" width="${frameContentW}" height="${layout.totalHeight}">`
      + exportHeatmapLegendSvg(0, 0, frameContentW, 0, layout, "hmGradPreview") + "</svg>";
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
  function showChartLegend(){
    if (isPairChart()) return state.style.showLegend && chartValues().length > 0;
    if (state.chartType === "bubble") {
      const b = state.style.bubble;
      return !!(state.style.showLegend && (b.showSizeLegend || (b.showColorLegend && seriesField())) && bubbleSizeExtent().max);
    }
    return state.style.showLegend && currentValues().length > 0 && (seriesField() || isHeatmap(state.chartType));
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
    if (showChartLegend()) {
      const lp = p.legend;
      const lt = commonLegendTitle();
      let bodyH = 0;
      if (state.chartType === "bubble") {
        bodyH = bubbleLegendLayout(frameContentW).totalHeight;
      } else if (isHeatmap(state.chartType)) {
        bodyH = heatmapLegendLayout(frameContentW).totalHeight;
      } else if (isPairChart() || seriesField()) {
        bodyH = seriesLegendLayout(frameContentW).height;
      }
      if (lt) bodyH += measureTextBlockHeight(lt, T.legendTitle, frameContentW) + (lp.titleGap || 0);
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
  function renderFrameText(p = ensurePadding()){
    const tx = state.texts, T = state.style.text;
    const blockHtml = text => escHtml(text).replace(/\n/g, "<br>");
    const titleTxt = renderText(tx.title).trim();
    const subtitleTxt = renderText(tx.subtitle).trim();
    const commentTxt = renderText(tx.comment).trim();
    const footer = [renderText(tx.footerSources).trim(), renderText(tx.footerCopyright).trim()]
      .filter(Boolean).join("\n");

    setChromeBlock($("#chromeTitle"), blockHtml(titleTxt),
      p.title.top, subtitleTxt ? p.title.between : p.title.bottom, T.title);
    setChromeBlock($("#chromeSubtitle"), blockHtml(subtitleTxt),
      titleTxt ? 0 : p.title.top, p.title.bottom, T.subtitle);
    setChromeBlock($("#chromeComment"), blockHtml(commentTxt), p.comment.top, p.comment.bottom, T.comment);
    setChromeBlock($("#chromeFooter"), blockHtml(footer), p.footer.top, p.footer.bottom, T.footer);
  }
  function renderChartChrome(){
    // Measure the legend against this frame before it determines the plot height.
    const { p, innerW } = frameInnerSize(), T = state.style.text;
    frameContentW = innerW;
    renderFrameText(p);

    const legEl = $("#chromeLegend");
    let legH = 0;
    if (showChartLegend()) {
      const lp = p.legend;
      const lt = commonLegendTitle();
      let inner = "";
      if (lt) {
        const tCss = chromeCssFont(T.legendTitle);
        const titleGap = lp.titleGap || 0;
        inner += `<div class="chart-legend-title" style="font-family:${tCss.fontFamily};font-size:${tCss.fontSize};font-weight:${tCss.fontWeight};font-style:${tCss.fontStyle};color:${tCss.color};line-height:${tCss.lineHeight};text-align:${textAlignCss(T.legendTitle.align)};margin-bottom:${titleGap}px;">${escHtml(lt).replace(/\n/g,"<br>")}</div>`;
      }
      inner += state.chartType === "bubble" ? typographicBubbleLegendHtml()
        : isHeatmap(state.chartType) ? typographicHeatmapLegendHtml() : typographicSeriesLegendHtml();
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

  function buildSpec(cell, mirroredAxes){
    if (plotW <= 0 || plotH <= 0) {
      const m = measurePlotAreaSize();
      plotW = m.plotW;
      plotH = m.plotH;
    }

    // У очищенной таблицы нет шкал и значений. Пустая ячейка фасетов
    // по-прежнему получает общие оси всей матрицы.
    const paired = isPairChart(), pairRows = paired ? cell?.rows ?? chartValues() : null;
    const histogram = state.chartType === "histogram" ? cell?.histogram || histogramData(cell?.rows) : null;
    if (!cell && !(histogram?.values ?? pairRows ?? currentValues()).length) {
      return {
        width: plotW, height: plotH, padding: 0, background: "transparent",
        data: { values: [] }, mark: "point", view: { stroke: null }
      };
    }
    if (isBarStack(state.chartType)) ensureStackedBarSeries();
    const series = seriesField();
    const stackOn = series && (isBarStack(state.chartType) || state.chartType === "area");
    const projLayers = pointProjectionLayers();
    const labelLayers = valueLabelLayers(cell?.rows);
    const chartLayer = {
      width: cell?.cellW ?? Math.max(MIN_CHART_WIDTH, plotW),
      height: cell?.cellH ?? Math.max(MIN_CHART_HEIGHT, plotH),
      data: { values: histogram?.values ?? (paired ? pairPlotValues(pairRows) : plotValues(cell?.rows)) }
    };
    if (stackOn) chartLayer.transform = [seriesOrderIndexTransform(series)];
    const chartEncoding = encodingDef(cell, histogram, mirroredAxes);
    const chartMarks = paired ? pairChartLayers(chartEncoding) : isLollipop(state.chartType)
      ? lollipopChartLayers(chartEncoding)
      : [{ mark: markDef(cell?.rows, chartEncoding), encoding: chartEncoding }];
    const references = referenceLineLayers(chartEncoding, pairRows ?? cell?.rows, histogram);
    const borderPad = plotBorderPadding();
    const vlPad = outerValueLabelChartPadding(cell?.rows);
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

  // Для непрерывных шкал интервалы могут быть разной длины, в том числе у дат.
  // У категорий сдвиг зависит от ширины фасета и шага пропуска подписей.
  function placeGridBetweenTicks(axis, scaleType){
    const values = axis.values;
    if (!values?.length) return;
    if (scaleType === "band" || scaleType === "point") {
      axis.values = values.slice(0, -1);
      if (!axis.values.length) return;
      const pos = value => `scale("${axis.scale}", ${JSON.stringify(value)})`;
      // У полосовых шкал Vega смещает сами засечки на полпикселя.
      const offset = scaleType === "band" ? " - 0.5" : "";
      axis.tickOffset = { signal: `(${pos(values[1])} - ${pos(values[0])}) / 2${offset}` };
    } else {
      axis.values = values.slice(1).map((v, i) => v.signal
        ? { signal: `(time(${values[i].signal}) + time(${v.signal})) / 2` }
        : (values[i] + v) / 2);
    }
  }
  // После компиляции сетка остаётся под геометрией. Видимые стороны оси
  // используют общую шкалу и располагаются над геометрией.
  function patchVegaAxes(vgSpec, mirroredAxes){
    const axes = vgSpec?.axes;
    if (!axes?.length) return;
    const opposite = { left: "right", right: "left", top: "bottom", bottom: "top" };
    vgSpec.axes = [];
    for (const ax of axes) {
      const other = mirroredAxes[ax.scale];
      if (ax.grid && ax.domain === false && ax.labels === false) {
        ax.zindex = 0;
        // Extend the same grid to the far labels without painting the plot twice.
        if (other?.farEdge) {
          const horizontal = ax.scale === "x";
          ax.encode ??= {};
          ax.encode.grid ??= { update: {} };
          ax.encode.grid.update[horizontal ? "y2" : "x2"] = {
            signal: `${horizontal ? "-height" : "width"} + ${other.farEdge}`
          };
        }
        // Без gridScale второй конец линии всегда на дальней границе области,
        // даже если поперечная шкала направлена снизу вверх.
        if (ax.encode?.grid) delete ax.gridScale;
        if (state.style.axes[ax.scale]?.grid.position === "between") {
          placeGridBetweenTicks(ax, vgSpec.scales.find(scale => scale.name === ax.scale)?.type);
        }
      }
      else if (ax.grid === false) {
        if (state.style.axes[ax.scale]?.position === "none") continue;
        ax.zindex = 1;
        if (other) {
          // Both sides use the compiled scale, tick values and label formatter.
          const mirror = { ...ax, ...other.mirror, aria: false };
          if (!other.mirror.labelAlign && opposite[ax.labelAlign]) mirror.labelAlign = opposite[ax.labelAlign];
          if (opposite[ax.labelBaseline]) mirror.labelBaseline = opposite[ax.labelBaseline];
          if (ax.scale === "y" && opposite[ax.titleAlign]) mirror.titleAlign = opposite[ax.titleAlign];
          if (!other.primaryLabels) ax.labels = false;
          vgSpec.axes.push(mirror);
        }
      }
      vgSpec.axes.push(ax);
    }
  }
  function compileChartVegaSpec(cell){
    const mirroredAxes = {};
    const vlSpec = buildSpec(cell, mirroredAxes);
    if (typeof vegaLite === "undefined" || !vegaLite.compile) return vlSpec;
    const out = vegaLite.compile(vlSpec);
    patchVegaAxes(out.spec, mirroredAxes);
    return out.spec;
  }

  /* ════════════════════════ РЕНДЕР ════════════════════════ */
  let renderTimer = null;
  let renderGen = 0;
  let renderedFrame = null;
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
      if (!box || !currentView || !renderedFrame) return;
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

  function renderTextEdit(id){
    // Заголовки осей входят в спецификацию Vega. Остальные подписи окружают
    // график и требуют новой раскладки только при изменении места под него.
    if (id === "axisTitleX" || id === "axisTitleY" || !renderedFrame ||
        renderedFrame.project !== state || renderedFrame.view !== currentView) return render();
    if (id === "legendTitle") renderChartChrome();
    else renderFrameText();
    const size = measurePlotVizSize();
    if (!size || size.w !== renderedFrame.w || size.h !== renderedFrame.h) return render();
    setStatus(renderedFrame.status);
  }

  function render(opts = {}){
    // Даже отложенная смена данных или оформления исключает повторное
    // использование предыдущего графика при следующем вводе текста.
    renderedFrame = null;
    syncAxisTickControls();
    syncEndLabelControls();
    syncLegendTitleControls();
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
        if (gen !== renderGen) return;
        if (!currentView) {
          setStatus(chartDataWarning() || L("Недостаточно места для фасетов"));
          return;
        }
        // Финальная раскладка обвязки может изменить высоту слота — подгоняем view под него.
        renderChartChrome();
        if (gen !== renderGen) return;
        await waitPlotSlotStable(200);
        await fitPlotViewToSlot();
        if (gen !== renderGen) return;
        bindPlotResizeObserver();
        const status = chartDataWarning() || L("Готово {type} ({w}×{h})", { type: labelType(), w: state.size.width, h: state.size.height });
        renderedFrame = { project: state, view: currentView, status, ...measurePlotVizSize() };
        setStatus(status);
        applyDocGrid();
      } catch(e){ setStatus(L("Ошибка: ") + e.message); console.error(e); }
    };
    if (delay === 0) run();
    else renderTimer = setTimeout(run, delay);
  }
  function labelType(){
    const ru = {
      barSimple:"Столбчатая", barhSimple:"Брусковая",
      bar:"Столбчатая с группировкой", barStack:"Столбчатая с накоплением", barStackNorm:"Столбчатая нормированная",
      barh:"Брусковая с группировкой", barhStack:"Брусковая с накоплением", barhStackNorm:"Брусковая нормированная",
      bulletH:"Брусковая с наложением (Bullet)", bullet:"Столбчатая с наложением (Bullet)",
      dumbbellH:"Гантельная горизонтальная", dumbbell:"Гантельная вертикальная",
      lollipopH:"Леденцовая горизонтальная", lollipop:"Леденцовая вертикальная",
      line:"Линейный график",
      lineStepBefore:"Ступенчатый график (до значения)",
      lineStepAfter:"Ступенчатый график (после значения)",
      area:"Площадная с накоплением", point:"Точечная", bubble:"Пузырьковая", heatmap:"Тепловая карта", histogram:"Гистограмма"
    }[state.chartType];
    return ru ? L(ru) : ru;
  }
  function setStatus(msg){ $("#status").textContent = msg; }

  /* ════════════════════════ СОХРАНЕНИЕ / ЗАГРУЗКА ПРОЕКТА ════════════════════════ */
  function cloneState(obj){
    return JSON.parse(JSON.stringify(obj));
  }
  function flushStateFromUI(target = state){
    function flush(el, path, type){
      const value = readControlValue(el, type);
      if (value !== undefined) setPath(target, path, value);
    }
    document.querySelectorAll("[data-path]").forEach(el => {
      const path = el.dataset.path, type = el.dataset.type;
      if (path) flush(el, path, type);
    });
    for (const [id, path, type] of BINDINGS){
      const el = document.getElementById(id);
      if (el) flush(el, path, type);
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
      histogram: src.histogram,
      csv: src.csv,
      csvFileName: src.csvFileName || "",
      csvRawText: src.csvRawText ?? null,
      csvValues: src.csvValues ?? null
    };
  }
  function buildProjectPayload(){
    // Чтение нормализованных значений из формы не должно создавать шаг отмены.
    const s = cloneState(state);
    flushStateFromUI(s);
    if (Object.hasOwn(EXAMPLE_PROJECTS, s.dataset)) {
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
      ? L("Проект сохранён ({rows})", { rows: csvRowCount(n) })
      : L("Проект сохранён в JSON"));
  }
  // Старые проекты сохраняли только идентификатор этого удалённого набора.
  // При первом открытии восстанавливаем строки как обычный редактируемый CSV.
  function migrateLegacyIncomeTable(loaded){
    const header = i18nLang() === "ru"
      ? "Дата;Вера Прокрастинова;Семён Очередин;Нина Шуршалкина;Лев Облачников;Ада Скобочкина;Фёдор Носочкин;Алиса Крошкина;Борис Тишин;Рита Копипастова;Григорий Согласов"
      : "Date;Vera Prokrastinova;Semyon Ocheredin;Nina Shurshalkina;Lev Oblachnikov;Ada Skobochkina;Fyodor Nosochkin;Alisa Kroshkina;Boris Tishin;Rita Kopipastova;Grigory Soglasov";
    const text = [
      header,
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
    const [x, y] = header.split(";");
    const { rows } = csvParser.parse(text, { delimiter: ";", autoDelimiter: false, decimal: "." });
    const csvRawText = CsvParser.stringify(rows, {
      delimiter: state.csv.delimiter, decimal: state.csv.decimal || dataFormats().decimal
    });
    return { ...loaded, csvValues: rows, csvRawText, fields: { x, y, ...loaded.fields } };
  }
  function restoreProjectData(loaded){
    if (!hasCsvProjectData(loaded)) {
      if (loaded?.dataset !== "billionaires") return false;
      loaded = migrateLegacyIncomeTable(loaded);
    }
    state.csv = { ...defaultState().csv, ...(loaded.csv || {}) };
    if (loaded.csvRawText) state.csv.sourceDecimal ||= state.csv.decimal || dataFormats().decimal;
    state.csvFileName = loaded.csvFileName || "";
    if (loaded.fields) state.fields = { ...defaultState().fields, ...loaded.fields };
    const hasValues = Array.isArray(loaded.csvValues) && loaded.csvValues.length > 0;
    if (hasValues) {
      state.csvValues = state.csv.grouping ? loaded.csvValues : normalizedProjectRows(loaded.csvValues);
      if (typeof loaded.csvRawText === "string") state.csvRawText = loaded.csvRawText;
      state.dataset = "__csv__";
      return true;
    }
    if (typeof loaded.csvRawText === "string" && loaded.csvRawText.trim()) {
      state.csvRawText = loaded.csvRawText;
      try {
        state.csvValues = readStoredTable();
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
      histogram: { ...base.histogram, ...loaded.histogram },
      csv: { ...base.csv, ...loaded.csv }
    };
  }
  function syncProjectControls({ fromHistory = false } = {}){
    plotW = plotH = 0;
    textShiftX = 0;
    refreshFieldSelects({ syncControls: false });
    if (!fromHistory) {
      syncAxisTitlesFromFields(true);
      state.style = normalizeStyleFonts(state.style);
      buildAxes();
      buildHeatmapStopsUI();
    }
    applyStateToControls();
  }
  async function showOpenedProject({ resetHistory = false } = {}){
    const opened = state;
    syncProjectControls();
    openDocumentView();
    if (resetHistory) projectHistory?.reset();
    await ensureChartFontsLoaded();
    if (state === opened) render({ fontRefresh: true });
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
        restoreProjectData(loaded);
        await showOpenedProject({ resetHistory: true });
        const n = state.csvValues?.length;
        setStatus(n
          ? L("Проект загружен ({rows}){name}", { rows: csvRowCount(n), name: state.csvFileName ? " " + state.csvFileName : "" })
          : L("Проект загружен из JSON"));
      } catch(e){ setStatus(L("Не удалось прочитать JSON: ") + e.message); }
    };
    reader.readAsText(file);
  }

  /* ════════════════════════ CSV ════════════════════════ */
  const CSV_DELIM_LABELS = { ",": "запятая", ";": "точка с запятой", "\t": "табуляция", "|": "вертикальная черта" };
  function csvDelimLabel(d){ return L(CSV_DELIM_LABELS[d] || d); }

  const csvParser = CsvParser.create({
    read: (text, format) => vega.read(text, format),
    translate: text => L(text)
  });
  function normalizedProjectRows(rows){
    const values = rows.map(row => ({ ...row }));
    if (values.length) CsvParser.normalizeTemporalColumns(values, Object.keys(values[0]), state.dataLocale);
    return values;
  }
  function parseCsvText(text, opts = {}){
    return csvParser.parse(text, {
      ...opts,
      locale: state.dataLocale,
      decimal: opts.decimal || state.csv.decimal || dataFormats().decimal,
      delimiter: opts?.delimiter ?? state.csv.delimiter
    });
  }

  function exportCSV(csv, source, rowCount){
    if (!csv) {
      setStatus(L("Нет данных для экспорта CSV"));
      return;
    }
    const name = source ? source.replace(/\.csv$/i, "") + "-export.csv" : "vizdata.csv";
    downloadBlob("\uFEFF" + csv, name, "text/csv;charset=utf-8");
    setStatus(L("CSV выгружен ({rows})", { rows: csvRowCount(rowCount) }));
  }

  function csvRowCount(n){
    const category = new Intl.PluralRules(i18nLang()).select(n);
    const key = category === "one" ? "{n} строка" : category === "few" ? "{n} строки" : "{n} строк";
    return L(key, { n: n.toLocaleString(i18nLang()) });
  }

  function updateCsvNameLabel(){
    const el = $("#csvName");
    if (!el) return;
    if (!state.csvValues?.length) { el.textContent = ""; return; }
    const d = csvDelimLabel(state.csv.delimiter);
    const dec = L(dataFormats().decimal === "," ? "запятая" : "точка");
    const n = state.csvValues.length;
    const rows = csvRowCount(n);
    const summary = state.csvFileName ? state.csvFileName + " (" + rows + ")" : rows;
    el.textContent = [summary, L("Разделитель полей — {d}", { d }), L("Десятичный знак — {dec}", { dec })].join("\n");
  }

  function applyCsvRows(rows, fileName, opts = {}){
    // Учитываем перестановку осей и поля теплокарты до замены данных.
    const refill = state.dataset === "__csv__" && !currentValues().length;
    const previous = state.fields;
    const autoTitles = (opts.rename || refill || !rows.length) && ["x", "y"].filter(axis =>
      state.texts["axisTitle" + axis.toUpperCase()] === automaticAxisTitle(axis));
    state.csvValues = rows;
    state.dataset = "__csv__";
    if (!opts.rename && !opts.keepFields) delete state.histogram.previousTitles;
    refreshDatasetSelect();
    const cols = Object.keys(rows[0] || {});
    if (!rows.length) {
      state.fields = { ...state.fields, x: "", y: "", series: "", pointLabel: "" };
      delete state.fields.size;
      delete state.fields.histogram;
      for (const key of ["pairFirst", "pairSecond", "pairMode"]) delete state.fields[key];
      state.facets = facetDefaults();
    } else if (opts.rename) {
      remapCsvFields(opts.rename);
      if (opts.rename.size < cols.length) {
        // Вставка могла заполнить новые столбцы рядом с опустевшими осями.
        const populated = populatedCsvColumns(cols, 2);
        for (const axis of ["x", "y"]) {
          if (!populated.includes(state.fields[axis])) state.fields[axis] = "";
        }
      }
      fillMissingCsvAxes(cols);
    } else if (!opts.keepFields) {
      state.facets = facetDefaults();
      state.fields = opts.fields ?? autoMapFields(populatedCsvColumns(cols, 2));
      if (cols.includes(previous.histogram)) state.fields.histogram = previous.histogram;
      if (isPairChart() && !opts.fields && previous.pairMode && cols.includes(previous.x)) {
        const wide = previous.pairMode === "columns";
        const required = wide ? [previous.pairFirst, previous.pairSecond] : [previous.y, previous.series];
        if (required.every(name => cols.includes(name))) {
          Object.assign(state.fields, {
            x: previous.x, pairMode: previous.pairMode, pairFirst: previous.pairFirst, pairSecond: previous.pairSecond,
            ...(wide ? { y: previous.pairFirst } : { y: previous.y, series: previous.series })
          });
        }
      }
      fillMissingCsvAxes(cols);
      if (state.chartType === "bubble") chooseBubbleSizeField();
    }
    if (rows.length && isPairChart()) autoMapPairFields();
    if (autoTitles) {
      for (const axis of autoTitles) {
        state.texts["axisTitle" + axis.toUpperCase()] = automaticAxisTitle(axis);
      }
      syncAxisTitleInputs();
    } else if (!opts.keepFields) syncAxisTitlesFromFields(false);
    refreshFieldSelects();
    updateCsvNameLabel();
    if (opts.render !== false) render();
  }

  // В исходном CSV храним всю сетку. Только для диаграммы даём столбцам
  // уникальные имена и пропускаем целиком пустые строки.
  function csvChartRows(records, headers, delimiter, decimal, text, format){
    const data = records.slice(1).filter(row => row.some(value => String(value ?? "").trim()));
    if (!data.length) return [];
    if (data.length !== records.length - 1 || headers.some((name, i) => name !== records[0][i])) {
      text = CsvParser.stringifyRecords([headers, ...data], delimiter);
    }
    return parseCsvText(text, {
      delimiter, autoDelimiter: false, decimal: decimal || dataFormats().decimal, ...format
    }).rows;
  }
  // Keep the grid (including empty rows and duplicate headings) separate
  // from chart rows. Store recognised dates in ISO before changing locale.
  function normalizeTableDates(records, locale){
    return CsvParser.normalizeTemporalColumns(records.slice(1), records[0].keys(), locale);
  }
  function readStoredTable(previousLocale = state.dataLocale){
    const { delimiter, decimal, sourceDecimal } = state.csv;
    const { records } = csvParser.readMatrix(state.csvRawText, delimiter, { checkLimits: true });
    const headers = csvParser.uniqueColumnNames(records[0]);
    if (state.csv.grouping) {
      return csvChartRows(records, headers, delimiter, decimal, state.csvRawText, CsvParser.sourceFormat(previousLocale, state.csv));
    }
    // Older projects and generated projects may still contain local dates.
    const changed = normalizeTableDates(records, previousLocale);
    const text = changed ? CsvParser.stringifyRecords(records, delimiter) : state.csvRawText;
    // The automatic setting follows the new locale for display, but the
    // original decimal mark still determines whether 1.234 means 1.234 or 1234.
    const inputDecimal = sourceDecimal || decimal || dataFormats(previousLocale).decimal;
    const rows = csvChartRows(records, headers, delimiter, inputDecimal, text);
    state.csv.sourceDecimal = inputDecimal;
    state.csvRawText = text;
    return rows;
  }
  function reparseCsvIfLoaded(previousLocale){
    if (!state.csvRawText) return false;
    try {
      const rows = readStoredTable(previousLocale);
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

  // Сопоставляем только уцелевшие столбцы. Имя удалённого могло достаться другому.
  function remapCsvFields(rename){
    if (state.fields.pairMode === "columns") {
      for (const key of ["seriesColors", "seriesOpacity"]) {
        const prev = state.style[key];
        const updates = pairNames().filter(name => rename.has(name) && Object.hasOwn(prev, name))
          .map(name => [rename.get(name), prev[name]]);
        state.style[key] = { ...prev, ...Object.fromEntries(updates) };
      }
      for (const key of ["pairFirst", "pairSecond"]) {
        state.fields[key] = rename.get(state.fields[key]) ?? "";
      }
    }
    if (state.fields.size) state.fields.size = rename.get(state.fields.size) ?? "";
    if (state.fields.histogram) state.fields.histogram = rename.get(state.fields.histogram) ?? "";
    for (const key of ["x", "y", "series", "pointLabel"]) {
      state.fields[key] = rename.get(state.fields[key]) ?? "";
    }
    const f = state.facets;
    const defaults = facetDefaults();
    let removed = false;
    for (const dim of ["row", "column"]) {
      if (!f[dim]) continue;
      f[dim] = rename.get(f[dim]) ?? "";
      if (!f[dim]) {
        f[dim + "Titles"] = {};
        f[dim + "Format"] = defaults[dim + "Format"];
        removed = true;
      }
    }
    if (!removed || f.mode === "off") return;
    // Единственное измерение матрицы переходит в обычную сетку вместе с подписями.
    if (f.mode === "matrix" && !f.column && f.row) {
      for (const suffix of ["", "Titles", "Format"]) {
        f["column" + suffix] = f["row" + suffix];
        f["row" + suffix] = defaults["row" + suffix];
      }
    }
    f.mode = f.column ? "wrap" : "off";
  }

  function populatedCsvColumns(cols, minimum){
    const rows = currentValues();
    const populated = cols.filter(c => rows.some(r => String(r[c] ?? "").trim()));
    return populated.length >= minimum ? populated : cols;
  }
  function fillMissingCsvAxes(cols){
    const fields = state.fields;
    if (cols.length === 1) {
      Object.assign(fields, autoMapFields(cols));
      return;
    }
    if (fields.x && fields.y) return;
    const bound = new Set([fields.series, fields.pointLabel, fields.size, ...facetFields()]);
    const candidates = cols.filter(c => c !== fields.x && c !== fields.y);
    const both = !fields.x && !fields.y;
    const available = populatedCsvColumns(candidates, both ? 2 : 1);
    const free = available.filter(c => !bound.has(c));
    const choices = free.length >= (both ? 2 : 1) ? free : available;
    if (!fields.y) {
      const numbers = choices.filter(isQuantitative);
      fields.y = (both && numbers[1]) || numbers[0] || choices[both ? 1 : 0];
    }
    if (!fields.x) fields.x = choices.find(c => c !== fields.y);
    for (const key of ["series", "pointLabel"]) {
      if (fields[key] === fields.x || fields[key] === fields.y) fields[key] = "";
    }
  }

  function commitCsvTable({ records, delimiter, decimal, sourceDecimal, format, fileName, originalColumns, matrixFields }){
    const headers = csvParser.uniqueColumnNames(records[0]);
    if (!headers.length) throw new Error(L("Нужны строка заголовков и хотя бы одна строка данных."));
    csvParser.checkSize(records.length - 1, headers.length);
    // Keep the original tokens alongside the selected format. Older grids
    // without an explicit date order still need ISO to survive locale changes.
    if (!format) normalizeTableDates(records, state.dataLocale);
    const text = CsvParser.stringifyRecords(records, delimiter);
    if (new Blob([text]).size > CsvParser.limits.bytes) throw new Error(L("Размер CSV превышает 10 МиБ."));
    const inputDecimal = format?.decimal || decimal || sourceDecimal || dataFormats().decimal;
    const rows = csvChartRows(records, headers, delimiter, inputDecimal, text, format);
    const options = {};
    if (matrixFields) {
      const { row, column, value } = matrixFields;
      const heatmap = isHeatmap(state.chartType);
      options.fields = {
        x: headers[heatmap ? column : row] ?? "", y: headers[value] ?? "",
        series: headers[heatmap ? row : column] ?? ""
      };
    } else if (originalColumns) {
      options.rename = new Map();
      originalColumns.forEach((name, i) => {
        if (name != null) options.rename.set(name, headers[i]);
      });
    } else {
      options.keepFields = rows.length > 0 && state.dataset === "__csv__" &&
        [state.fields.x, state.fields.y].every(field => Object.hasOwn(rows[0], field));
    }
    state.csv = { delimiter, decimal, sourceDecimal: inputDecimal, ...format };
    state.csvRawText = text;
    state.csvFileName = fileName;
    applyCsvRows(rows, fileName, options);
    projectHistory?.record();
    setStatus(matrixFields ? L("Таблица преобразована ({rows})", { rows: csvRowCount(rows.length) })
      : L(originalColumns || !fileName ? "Таблица обновлена" : "CSV загружен"));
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
    ...TEXT_PANEL_BINDINGS,
    ["width","size.width","num"],["height","size.height","num"],
    ["workspaceBgColor","workspaceBg.color","text"],["workspaceBgOpacity","workspaceBg.opacity","opacity"],
    ["docGridShow","docGrid.show","bool"],["docGridColor","docGrid.color","text"],
    ["docGridOpacity","docGrid.opacity","opacity"],["docGridCell","docGrid.cellSize","num"],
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
    ["areaOpacity","style.areaOpacity","opacity"],
    ["showLegend","style.showLegend","bool"],
    ["chartType","chartType","text"],
    ["lineMissingValues","lineMissingValues","text"],
    ["dataLocale","dataLocale","text"]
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
    return new URL(fontFileRel(fileName), document.baseURI).href;
  }
  function fontFileRel(fileName){
    const name = String(fileName || "").replace(/^Fonts\//i, "");
    return "./Fonts/" + name.split("/").map(encodeURIComponent).join("/");
  }
  function resolveFontAssetUrl(url){
    if (!url || /^(https?:|blob:|data:)/i.test(url)) return url;
    return fontFileRel(String(url).split("/").pop());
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
    const base = String(name || "").split("/").pop().replace(/\.(woff2?|ttf|otf)$/i, "");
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
      const faceVariants = [];
      for (const face of srcFaces) {
        if (!face?.url) continue;
        appendFontFaceRule(family, face);
        const w = face.weight ?? 400;
        const italic = face.style === "italic" || face.style === "oblique";
        faceVariants.push({ weight: w, italic });
      }
      if (!faceVariants.length) continue;
      const previous = LOCAL_FONT_CSS.has(cssVal) ? FONT_FACES[cssVal] : [];
      const faceArr = dedupeFontFaces([...previous, ...faceVariants]);
      FONT_FACES[cssVal] = faceArr;
      FONT_WEIGHTS[cssVal] = [...new Set(faceArr.map(face => face.weight))];
      LOCAL_FONT_CSS.add(cssVal);
      if (!LOCAL_FONT_OPTIONS.some(([v]) => v === cssVal)) {
        LOCAL_FONT_OPTIONS.push([cssVal, label]);
        added++;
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
          const m = parseFontFilename(f);
          return { url: resolveFontAssetUrl(f), weight: m.weight, style: m.style };
        }
        const src = f.src || f.file || f.path || f.url;
        const m = parseFontFilename(src);
        return { url: resolveFontAssetUrl(src), weight: f.weight ?? m.weight, style: f.style || m.style, format: f.format };
      }).filter(f => f.url);
      if (!faces.length && item.file) {
        const src = item.file;
        const m = parseFontFilename(src);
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
  async function collectLocalFontEntries({ refresh = false } = {}){
    await loadFontsManifestScript();
    const fromEmbedded = loadLocalFontsFromEmbeddedManifest();
    // Both manifests describe the same folder. Fetch a fresh copy only on
    // explicit reload or when the embedded manifest is unavailable.
    if (location.protocol !== "file:" && (refresh || !fromEmbedded.length)) {
      const fromJson = await loadLocalFontsFromManifest();
      if (fromJson.length) return mergeFontEntries(fromJson);
      const listing = await loadLocalFontsFromDirectoryListing();
      if (listing.length) return mergeFontEntries(listing);
    }
    return mergeFontEntries(fromEmbedded.length ? fromEmbedded : loadLocalFontsFromStoredFileList());
  }
  async function loadLocalFontsFromFolder(opts = {}){
    const replace = opts.replace !== false;
    const entries = await collectLocalFontEntries(opts);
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
      name: f.name,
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
    // Older projects saved the selected directory as part of the family name.
    const localName = name.split("/").pop();
    const local = LOCAL_FONT_OPTIONS.find(([v]) => primaryFamily(v) === localName);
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
  function selectTextFont(sel, font){
    // Keep an unavailable project font visible until the user picks a replacement.
    const missing = sel.querySelector("option[data-project-font]");
    if (missing && missing.value !== font) missing.remove();
    sel.value = font || "";
    if (font && sel.selectedIndex === -1) {
      const option = new Option(primaryFamily(font) || font, font);
      option.dataset.projectFont = "";
      sel.add(option);
      sel.value = font;
    }
  }
  function refreshFontSelects(){
    const options = fontOptionsHTML();
    document.querySelectorAll('select[data-path$=".font"]').forEach(sel => {
      sel.innerHTML = options;
      selectTextFont(sel, getPath(state, sel.dataset.path));
    });
    initAllTextsFontOptions();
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
      const n = await loadLocalFontsFromFolder({ replace: true, silent: false, refresh: true });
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
  const WEB_FONT_NO_ITALIC = new Set([
    "'PT Mono', monospace", "'PT Sans Narrow', sans-serif", "'PT Sans Caption', sans-serif",
    "'Vollkorn SC', serif", "'Golos Text', sans-serif", "'Roboto Slab', serif"
  ]);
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
    return weight >= 600 && weight >= boldWeightFor(fontCss);
  }
  // Кнопка доступна, только если она действительно изменит начертание.
  function nextTextFace(t, kind, faces = fontFacesFor(t.font)){
    const italic = !!t.italic;
    const weight = t.weight ?? 400;
    if (kind === "italic") {
      const face = nearestFace({ weight, italic: !italic }, faces);
      return face.italic !== italic ? face : null;
    }
    const bold = isBoldWeight(t.font, weight);
    const target = bold ? regularWeightFor(t.font) : boldWeightFor(t.font);
    const face = nearestFace({ weight: target, italic }, faces);
    return isBoldWeight(t.font, face.weight) !== bold ? face : null;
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
    syncFontButtons(textKey, faces);
  }
  function syncFontButtons(textKey, faces){
    const t = state.style.text[textKey];
    if (!t) return;
    for (const kind of ["bold", "italic"]) {
      const btn = document.querySelector(`[data-toggle="style.text.${textKey}.${kind}"]`);
      if (!btn) continue;
      btn.disabled = !nextTextFace(t, kind, faces);
      btn.classList.toggle("on", !!t[kind] && !btn.disabled);
      btn.setAttribute("aria-pressed", String(!!t[kind]));
    }
  }
  function syncAllFaceDropdowns(){ TEXTS.forEach(t => syncFaceDropdown(t.key)); }

  function visibleTextStyles(){
    const isPt = isPointChart(state.chartType);
    const lineEnds = supportsLineEnds();
    return TEXTS.filter(t => (!t.pointOnly || isPt) && (!t.lineEndOnly || lineEnds));
  }
  function visibleTextKeys(){ return visibleTextStyles().map(t => t.key); }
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
    const common = commonAllTextsFont() || state.style.text.title?.font;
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
        selectTextFont(el, font);
      });
      syncAllFaceDropdowns();
      await ensureSpecFonts();
      render({ immediate: true, fontRefresh: true });
    });
  }
  function bindAllTextsColor(){
    const inp = document.getElementById("allTextsColor");
    if (!inp || inp.dataset.colorCtrl) return;
    const applyAll = h => {
      applyColorToAllTexts(h);
      syncTextColorInputs();
      render({ immediate: true });
    };
    wrapColorInputWithHex(inp, applyAll);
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
      <div class="row">
        <select data-path="${b}.font" data-type="text">${fontOptionsHTML()}</select>
        <span class="unit-field" data-unit="px"><input type="number" aria-label="Размер шрифта" data-path="${b}.size" data-type="num" min="6" max="72" step="1" /></span>
      </div>
      <div class="row">
        <select data-face-for="${key}" title="Начертание">${faceOptionsHTML(fontFacesFor(def.font))}</select>
        <button type="button" class="tgl" data-toggle="${b}.bold" title="Жирный" aria-label="Жирный">Ж</button>
        <button type="button" class="tgl" data-toggle="${b}.italic" title="Курсив" aria-label="Курсив"><span>К</span></button>
      </div>
      <div class="row">
        <input type="color" data-path="${b}.color" data-type="text" />
        <span class="unit-field" data-unit="%"><input type="number" class="op" title="Прозрачность" data-path="${b}.opacity" data-type="opacity" min="0" max="100" step="1" /></span>
      </div>
      ${alignRow}
      <div class="row" style="margin:6px 0 0;gap:6px;">
        <span class="panel-field-label">Интерлиньяж</span>
        <span class="unit-field unit-picker">
          <input type="number" data-path="${b}.lineHeight.value" data-type="num" min="0" max="500" step="1" title="Значение" />
          <select aria-label="Единицы интерлиньяжа" data-path="${b}.lineHeight.unit" data-type="text">
            <option value="percent">%</option>
            <option value="px">px</option>
          </select>
        </span>
      </div>
    </div>`;
  }
  function buildTextStyles(){
    const panel = document.getElementById("textStyles");
    // Сохраняем элементы и обработчики, пока набор доступных надписей не меняется.
    const rows = visibleTextStyles();
    const keys = rows.map(t => t.key).join(" ");
    if (panel.dataset.textKeys === keys) return;
    panel.dataset.textKeys = keys;
    panel.innerHTML = rows.map(t => textStyleRow(t.key, t.label)).join("");
    if (!document.getElementById("allTextsFont").options.length) initAllTextsFontOptions();
    bindAllTextsFont();
    bindAllTextsColor();
    bindGeneric();
    enhanceColorInputs(panel);
  }

  /* ── Генерация правой панели: настройки оси ── */
  function axisBlock(which){
    const a = `style.axes.${which}`;
    const colorRow = (part, label = "Цвет") => `
      <div class="row"><label for="axisColor-${part}-${which}">${label}</label>
        <input id="axisColor-${part}-${which}" type="color" data-path="${a}.${part}.color" data-type="text" />
        <span class="unit-field" data-unit="%"><input type="number" title="Прозрачность" data-path="${a}.${part}.opacity" data-type="opacity" min="0" max="100" step="1" /></span>
      </div>`;
    const sw = (path, id) => `<span class="switch"><input type="checkbox"${id ? ` id="${id}"` : ""} data-path="${path}" data-type="bool" /><span class="track"></span></span>`;
    const sub = txt => `<p class="panel-sub">${txt}</p>`;
    return `
      <div class="field"><label for="axisPosition-${which}">Расположение</label>
        <select id="axisPosition-${which}" data-path="${a}.position" data-type="text">
          ${which === "x"
            ? `<option value="bottom">Снизу</option><option value="top">Сверху</option>`
            : `<option value="left">Слева</option><option value="right">Справа</option>`}
          <option value="both">С обеих сторон</option>
          <option value="none">Убрать ось</option>
        </select></div>
      ${sub("Заголовок оси")}
      <div class="row"><label for="axisTitleShow-${which}">Показывать заголовок оси</label>${sw(a+".title.show", `axisTitleShow-${which}`)}</div>
      <div class="field"><label for="axisTitleAlign-${which}">Выравнивание</label>
        <select id="axisTitleAlign-${which}" data-path="${a}.title.align" data-type="text">
          <option value="center">По центру</option>
          ${which === "x"
            ? `<option value="left">Слева</option><option value="right">Справа</option>`
            : `<option value="top">Сверху</option><option value="bottom">Снизу</option>`}
        </select></div>
      <div class="row"><label>До подписей засечек</label><span class="unit-field" data-unit="px"><input type="number" data-path="${a}.title.gap" data-type="num" min="0" max="120" step="1" /></span></div>
      <p class="panel-sub">Линия оси</p>
      <div class="row"><label>Показывать</label>${sw(a+".line.show")}</div>
      ${colorRow("line")}
      <div class="row"><label>Толщина</label><span class="unit-field" data-unit="px"><input type="number" data-path="${a}.line.width" data-type="num" min="0" max="8" step="0.5" /></span></div>
      ${sub("Засечки и подписи")}
      <div class="row"><label for="axisTicksShow-${which}">Показывать засечки</label>${sw(a+".ticks.show", `axisTicksShow-${which}`)}</div>
      ${colorRow("ticks", "Цвет засечек")}
      <div class="row"><label>Толщина</label><span class="unit-field" data-unit="px"><input type="number" data-path="${a}.ticks.width" data-type="num" min="0" max="8" step="0.5" /></span></div>
      <div class="row"><label>Длина</label><span class="unit-field" data-unit="px"><input type="number" data-path="${a}.ticks.length" data-type="num" min="0" max="40" step="1" /></span></div>
      <div class="row"><label for="axisTickLabelsShow-${which}">Показывать подписи</label>${sw(a+".labels.show", `axisTickLabelsShow-${which}`)}</div>
      <div class="field"><label for="axisTickLabelsAlign-${which}">Выравнивание подписей</label>
        <select id="axisTickLabelsAlign-${which}" data-path="${a}.labels.align" data-type="text">
          <option value="auto">Авто</option>
          <option value="left">По левому краю</option>
          <option value="center">По центру</option>
          <option value="right">По правому краю</option>
        </select></div>
      <div class="row"><label>Отступ от засечки</label><span class="unit-field" data-unit="px"><input type="number" data-path="${a}.labels.padding" data-type="num" min="0" max="40" step="1" /></span></div>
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
      <div class="field"><label for="axisGridPosition-${which}">Положение линий</label>
        <select id="axisGridPosition-${which}" data-path="${a}.grid.position" data-type="text">
          <option value="ticks">По засечкам</option>
          <option value="between">Между засечками</option>
        </select></div>
      <div class="field"><label for="axisGridExtent-${which}">Протяжённость линий</label>
        <select id="axisGridExtent-${which}" data-path="${a}.grid.extent" data-type="text">
          <option value="plot">В области построения</option>
          <option value="labels">До внешнего края подписей</option>
        </select></div>
      <div class="row"><label for="axisGridContinuous-${which}">Непрерывная сетка в фасетах</label>${sw(a+".grid.continuous", `axisGridContinuous-${which}`)}</div>
      ${colorRow("grid")}
      <div class="row"><label>Толщина</label><span class="unit-field" data-unit="px"><input type="number" data-path="${a}.grid.width" data-type="num" min="0" max="8" step="0.5" /></span></div>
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
        ${colorRow("referenceLines")}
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
      ${tickList}`;
    if (type === "quantitative") return `
      <div class="row"><label>${isBarStackNorm(state.chartType) && which === valueAxisChannel() ? "Шаг, п. п." : "Шаг значений"}</label><input type="number" data-path="${path}.numericStep" data-type="numOrNull" min="0" step="any" /></div>
      <p class="panel-note">Пустой шаг — автоматически на 5 отрезков.</p>
      ${tickList}`;
    return `<div class="row"><label>Пропускать подписей</label><input type="number" data-path="${path}.skip" data-type="num" min="0" step="1" /></div>`;
  }
  function timeFormatControls(which, kind){
    if (!kind) return "";
    const clock = kind === "clock";
    const presets = clock ? CLOCK_FORMAT_PRESETS : TIME_FORMAT_PRESETS;
    const hint = clock
      ? "Используйте %H для часов, %M для минут, %S для секунд. Для 12-часового формата используйте %I:%M %p."
      : "Используйте %d для дня, %m для номера месяца, %b или %B для его названия, %Y для года, %H:%M:%S для времени. Минус убирает ведущий ноль (%-d), %% выводит знак процента. Пробелы и знаки препинания выводятся как есть.";
    return `
      <div class="field"><label for="axisTimeFormat-${which}">${L(which === "x" ? "Ось X" : "Ось Y")}</label>
        <select id="axisTimeFormat-${which}">
          ${presets.map(([key, label]) => `<option value="${key}">${L(label)}</option>`).join("")}
        </select></div>
      <div class="field" id="customTimeFormatRow-${which}" hidden>
        <label for="customTimeFormat-${which}">${L("Код формата D3")}</label>
        <input id="customTimeFormat-${which}" type="text" spellcheck="false"
          placeholder="${clock ? "%H:%M" : "%-d %b %Y"}" aria-describedby="customTimeFormatHint-${which}" />
        <p class="panel-note" id="customTimeFormatHint-${which}">${L(hint)}</p>
      </div>`;
  }
  function syncTimeFormatAxis(which, kind){
    const host = document.getElementById(`timeFormatControls-${which}`);
    if (!host) return;
    const key = kind + "|" + i18nLang();
    if (host.dataset.formatKey !== key) {
      host.dataset.formatKey = key;
      host.hidden = !kind;
      host.innerHTML = timeFormatControls(which, kind);
      if (kind) {
        host.querySelector("select").addEventListener("change", event => {
          state.style.axes[which].labels.timeFormat = event.target.value;
          render();
        });
        host.querySelector("input").addEventListener("input", event => {
          state.style.axes[which].labels.customTimeFormat = event.target.value;
          render();
        });
      }
    }
    if (!kind) return;
    const labels = state.style.axes[which].labels;
    const select = host.querySelector("select"), input = host.querySelector("input");
    // При смене данных сохраняем ранее выбранный календарный формат в проекте.
    select.value = labels.timeFormat;
    if (!select.value) select.value = "auto";
    if (input.value !== labels.customTimeFormat) input.value = labels.customTimeFormat || "";
    document.getElementById(`customTimeFormatRow-${which}`).hidden = select.value !== "custom";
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
        <button type="button" class="btn icon" data-reference-remove="${index}" title="Удалить опорную линию" aria-label="Удалить опорную линию">${uiIcon("close")}</button>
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
    const histogram = state.chartType === "histogram" ? histogramData() : null;
    let hasTime = false;
    for (const which of ["x", "y"]) {
      const host = document.getElementById(`axisTickControls-${which}`);
      if (!host) continue;
      const axis = axisField(which);
      const kind = axisTimeKind(axis);
      syncTimeFormatAxis(which, kind);
      if (kind) hasTime = true;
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
      const type = [axis?.type, kind, isBarStackNorm(state.chartType), state.dataLocale, i18nLang()].join("|");
      if (host.dataset.axisType !== type) {
        host.innerHTML = axisTickControls(which);
        host.dataset.axisType = type;
        bindGeneric();
        syncNumberFormatControls();
      }
      host.querySelectorAll("[data-path]").forEach(el => {
        if (document.activeElement !== el) el.value = getPath(state, el.dataset.path) ?? "";
        if (el.dataset.path.endsWith(".numericStep")) el.placeholder = String(axisTickLayout(which, undefined, histogram).step);
      });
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
    const section = document.getElementById("rightSec-time-format");
    if (section && section.hidden === hasTime) {
      section.hidden = !hasTime;
      refreshRightPanelJump();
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
      <div class="row"><label>Диаметр маркера</label><span class="unit-field" data-unit="px"><input type="number" data-path="${b}.markerSize" data-type="num" min="0" max="40" step="1" /></span></div>
      <div class="row"><label>Обводка маркера</label>${emSwitch(b + ".markerStroke")}</div>
      <div class="row"><label>Цвет обводки</label><input type="color" data-path="${b}.markerStrokeColor" data-type="text" /><span class="unit-field" data-unit="%"><input type="number" class="op" title="Прозрачность" data-path="${b}.markerStrokeOpacity" data-type="opacity" min="0" max="100" step="1" /></span></div>
      <div class="row"><label>Толщина обводки</label><span class="unit-field" data-unit="px"><input type="number" data-path="${b}.markerStrokeWidth" data-type="num" min="0" max="10" step="0.5" /></span></div>
    `;
  }
  function endMarkerLabelCfg(key, label){
    const b = `style.endMarkers.${key}`;
    return `
      <p class="panel-sub">${escHtml(L("{label} — смещение от маркера", { label: L(label) }))}</p>
      <div class="row"><label>По горизонтали</label><span class="unit-field" data-unit="px"><input type="number" data-path="${b}.dx" data-type="num" min="-200" max="200" step="1" /></span></div>
      <div class="row"><label>По вертикали</label><span class="unit-field" data-unit="px"><input type="number" data-path="${b}.dy" data-type="num" min="-200" max="200" step="1" /></span></div>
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
        + `<span class="unit-field" data-unit="%"><input type="number" class="op js-so" title="Прозрачность" data-key="${safe}" min="0" max="100" step="1" value="${opacityPercent(op)}" /></span></div>`;
    }).join("");
    cont.querySelectorAll(".js-sc").forEach(inp => {
      const setColor = color => {
        state.style.seriesColors[inp.dataset.key] = color;
        render();
      };
      wrapColorInputWithHex(inp, setColor);
      inp.addEventListener("input", () => setColor(inp.value));
    });
    cont.querySelectorAll(".js-so").forEach(inp => inp.addEventListener("change", () => {
      const key = inp.dataset.key;
      state.style.seriesOpacity[key] = commitOpacity(inp, state.style.seriesOpacity[key] ?? 1);
      render();
    }));
    refreshPanelSubGroups(cont);
  }
  function syncColorUI(){
    const custom = state.style.colorMode === "custom";
    const sf = document.getElementById("schemeField");
    if (sf) sf.style.display = custom || hasNoSeries() || isHeatmap(state.chartType) ? "none" : "";
    if (isPairChart()) syncPairColors();
    else buildSeriesColors();
  }

  const PAIR_CONTROLS = [
    { key: "pairFirst", role: "first", label: "Первый ряд" },
    { key: "pairSecond", role: "second", label: "Второй ряд" }
  ];
  function syncPairColors(){
    const custom = state.style.colorMode === "custom";
    PAIR_CONTROLS.forEach(({ key, label }, i) => {
      const name = state.fields[key];
      const color = document.getElementById(key + "Color");
      const opacity = document.getElementById(key + "Opacity");
      const editable = isBullet() || !!name;
      document.getElementById(key + "Name").textContent = name || L(label);
      color.disabled = !custom || !editable;
      syncColorHexField(color, pairColor(i));
      const hex = color.closest(".color-field")?.querySelector(".color-hex");
      if (hex) hex.hidden = color.disabled;
      opacity.disabled = !editable;
      opacity.value = opacityPercent(pairOpacity(i));
    });
  }
  const HISTOGRAM_INPUTS = { count: "#histogramCount", width: "#histogramWidth", manual: "#histogramBounds" };
  function syncHistogramStatus(){
    const bins = histogramData();
    const status = $("#histogramStatus");
    status.textContent = histogramMessage(bins, true);
    status.classList.toggle("axis-input-error", !!bins.error);
    for (const [mode, selector] of Object.entries(HISTOGRAM_INPUTS)) {
      $(selector).setAttribute("aria-invalid", String(!!bins.error && bins.error !== "empty" && mode === state.histogram.mode));
    }
    return bins;
  }
  function syncHistogramControls(){
    const active = state.chartType === "histogram";
    $("#histogramFields").hidden = !active;
    $("#histogramGapRow").hidden = !active;
    $("#rightSec-display").style.display = hasNoSeries() ? "none" : "";
    $("#fieldX").parentElement.parentElement.style.display = active ? "none" : "";
    if (!active) return;
    const field = $("#fieldHistogram");
    state.fields.histogram = histogramField();
    field.replaceChildren(...columns().map(name => new Option(name, name)));
    field.value = state.fields.histogram;
    const config = state.histogram;
    const display = n => String(n ?? "").replace(".", dataFormats().decimal);
    $("#histogramMode").value = config.mode;
    $("#histogramCount").value = config.count;
    $("#histogramWidth").value = display(config.width);
    $("#histogramBounds").value = Array.isArray(config.bounds) ? config.bounds.map(display).join("; ") : config.bounds;
    $("#histogramDensity").checked = !!config.density;
    $("#histogramGap").max = state.style.histogramGap.unit === "percent" ? 95 : 500;
    for (const [mode, selector] of Object.entries(HISTOGRAM_INPUTS)) $(selector).parentElement.hidden = mode !== config.mode;
    syncHistogramStatus();
  }
  function bindHistogramControls(){
    $("#fieldHistogram").addEventListener("change", e => {
      state.fields.histogram = e.target.value;
      state.texts.axisTitleX = state.fields.histogram;
      syncAxisTitleInputs();
      syncHistogramStatus();
      render();
    });
    const changeMode = () => {
      const config = state.histogram;
      const mode = $("#histogramMode").value;
      const previousMeasure = histogramMeasure();
      // Начните ручную настройку с границ, которые уже видны на графике.
      if (mode === "manual" && !config.bounds) config.bounds = histogramData().edges;
      if (mode === "width" && config.width == null) {
        const { edges } = histogramData();
        config.width = edges.length > 1 ? Number((edges[1] - edges[0]).toPrecision(12)) : 1;
      }
      config.mode = mode;
      config.density = $("#histogramDensity").checked;
      if (state.texts.axisTitleY === previousMeasure) {
        state.texts.axisTitleY = histogramMeasure();
        syncAxisTitleInputs();
      }
      syncHistogramControls();
      render();
    };
    $("#histogramMode").addEventListener("change", changeMode);
    $("#histogramDensity").addEventListener("change", changeMode);
    for (const [mode, selector] of Object.entries(HISTOGRAM_INPUTS)) {
      $(selector).addEventListener("input", e => {
        const raw = e.target.value;
        const key = mode === "manual" ? "bounds" : mode;
        const value = Number(raw.replace(",", "."));
        state.histogram[key] = mode !== "manual" && raw.trim() && Number.isFinite(value) ? value : raw;
        const bins = syncHistogramStatus();
        if (mode === "manual" && !bins.error) state.histogram.bounds = bins.edges;
        render();
      });
    }
  }
  function syncPairFields(){
    const paired = isPairChart(), f = state.fields;
    const separate = paired && f.pairMode === "columns";
    $("#pairModeRow").hidden = !paired;
    $("#pairFields").hidden = !paired;
    $("#pairColors").hidden = !paired;
    $("#fieldSeries").parentElement.hidden = separate || hasNoSeries();
    $("#fieldX").parentElement.hidden = separate && fieldControlKey("x") === "y";
    $("#fieldY").parentElement.hidden = separate && fieldControlKey("y") === "y";
    if (!paired) return;
    $("#pairMode").value = separate ? "columns" : "series";
    ensurePairFields();
    const choices = pairChoices();
    PAIR_CONTROLS.forEach(({ key }, i) => {
      const select = document.getElementById(key);
      const other = f[PAIR_CONTROLS[1 - i].key];
      const options = document.createDocumentFragment();
      options.append(new Option(L(separate ? "— Выберите поле —" : "— Выберите ряд —"), ""));
      for (const name of choices) {
        const option = new Option(name, name);
        option.disabled = name === other;
        options.append(option);
      }
      select.replaceChildren(options);
      select.value = choices.includes(f[key]) ? f[key] : "";
    });
    $("#pairSwap").disabled = !$("#pairFirst").value || !$("#pairSecond").value;
    const hint = $("#pairHint");
    hint.textContent = pairDataWarning();
    hint.hidden = !hint.textContent;
    syncPairColors();
  }
  function syncPairShapes(){
    $("#bulletShapes").hidden = !isBullet();
    $("#dumbbellShapes").hidden = !isDumbbell();
    $("#connectorColorRow").hidden = state.style.dumbbell.connector.mode !== "custom";
    let showTickHint = false;
    for (const role of ["first", "second"]) {
      const settings = state.style.bullet[role];
      const input = document.querySelector(`[data-path="style.bullet.${role}.width"]`);
      input.max = settings.unit === "percent" ? 100 : 200;
      settings.width = Math.min(settings.width, Number(input.max));
      input.value = settings.width;
      const point = state.style.dumbbell[role];
      const prefix = role === "first" ? "dumbbellFirst" : "dumbbellSecond";
      const tick = point.shape === "tick";
      $("#" + prefix + "DiameterRow").style.display = tick ? "none" : "flex";
      syncTickControls(prefix + "Tick", point.tick, tick);
      showTickHint ||= tick;
    }
    $("#dumbbellTickHint").style.display = showTickHint ? "block" : "none";
  }
  function bindPairControls(){
    function updatePair(change){
      const key = valueAxisChannel() === "x" ? "axisTitleX" : "axisTitleY";
      const auto = state.texts[key] === pairAxisTitle();
      change(state.fields);
      syncPairFields();
      if (auto) {
        state.texts[key] = pairAxisTitle();
        syncAxisTitleInputs();
      }
      render();
    }
    $("#pairMode").addEventListener("change", e => updatePair(f => {
      f.pairMode = e.target.value;
      f.pairFirst = f.pairSecond = "";
    }));
    $("#pairSwap").addEventListener("click", () => updatePair(f => {
      [f.pairFirst, f.pairSecond] = [f.pairSecond, f.pairFirst];
    }));
    for (const { key, role } of PAIR_CONTROLS) {
      document.getElementById(key).addEventListener("change", e => updatePair(f => {
        f[key] = e.target.value;
      }));
      // У полос цвет закреплён за ролью, у точек — за выбранным рядом.
      function setAppearance(property, value){
        if (isBullet()) state.style.bullet[role][property] = value;
        else if (isDumbbell() && state.fields[key]) {
          const map = property === "color" ? "seriesColors" : "seriesOpacity";
          state.style[map] = { ...state.style[map], [state.fields[key]]: value };
        }
        render();
      }
      const color = document.getElementById(key + "Color");
      wrapColorInputWithHex(color, value => setAppearance("color", value));
      color.addEventListener("input", () => setAppearance("color", color.value));
      const opacity = document.getElementById(key + "Opacity");
      opacity.addEventListener("change", () => {
        const value = readOpacity(opacity);
        if (value !== undefined) setAppearance("opacity", value);
        syncPairColors();
      });
    }
  }

  function syncFieldControls(){
    const t = state.chartType, isHm = isHeatmap(t);
    const horizontal = valueAxisChannel(t) === "x";
    const fx = document.getElementById("fieldX");
    const fy = document.getElementById("fieldY");
    if (fx) fx.value = state.fields[fieldControlKey("x")] ?? "";
    if (fy) fy.value = state.fields[fieldControlKey("y")] ?? "";
    const lx = document.getElementById("fieldXLabel");
    const ly = document.getElementById("fieldYLabel");
    const ls = document.getElementById("fieldSeriesLabel");
    const [labelX, labelY] = isHm ? ["Ось X / столбцы", "Значение (цвет)"]
      : isPointChart(t) ? ["Ось X", "Ось Y"]
      : horizontal ? ["Ось X / значение", "Ось Y / категория"]
      : ["Ось X / категория", "Ось Y / значение"];
    if (lx) lx.textContent = L(labelX);
    if (ly) ly.textContent = L(labelY);
    if (ls) ls.textContent = L(isHm ? "Ось Y / строки" : isPairChart() ? "Столбец с названиями рядов" : "Ряд / серия (цвет)");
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
      <div class="heatmap-stop-row color-field" data-idx="${i}">
        <input type="number" class="hm-stop-val" step="any" value="${st.value}" title="Значение" />
        <input type="color" class="hm-stop-color" value="${hc}" title="Цвет" />
        <input type="text" class="color-hex hm-stop-hex" value="${hc}" spellcheck="false" autocomplete="off" placeholder="#RRGGBB" title="HEX" />
        <button type="button" class="btn icon hm-stop-del" title="Удалить точку" aria-label="Удалить точку" ${stops.length <= 2 ? "disabled" : ""}>${uiIcon("close")}</button>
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
    if (el("heatmapLegendRows")) el("heatmapLegendRows").hidden = !isHm;
    if (el("heatmapCellRows")) el("heatmapCellRows").hidden = !isHm;
    if (el("seriesLegendMarkerRows")) el("seriesLegendMarkerRows").hidden = isHm;
    if (el("markColorRow")) el("markColorRow").style.display = isHm || isPairChart() ? "none" : "";
    const noSeries = isHm || hasNoSeries();
    if (el("chartColorModeRow")) el("chartColorModeRow").style.display = noSeries ? "none" : "block";
    if (el("schemeField")) el("schemeField").style.display = noSeries || state.style.colorMode === "custom" ? "none" : "block";
    if (el("seriesColors")) el("seriesColors").style.display = noSeries || isPairChart() ? "none" : "";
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
  function editNumberFormat(path, key, value){
    const target = getPath(state.style, path);
    if (path !== "globalNumberFormat") {
      // Первое изменение отделяет настройку от общей, сохраняя видимые поля.
      if (!hasOwnNumberFormat(target)) Object.assign(target, state.style.globalNumberFormat);
      target.independent = true;
    }
    if (key === "preset" && value === "custom" && !target.custom) {
      const { preset } = resolvedNumberFormat(target, path.startsWith("axes.") ? state.style.axisNumberFormat : undefined);
      target.custom = NUMBER_FORMAT_PRESETS.find(([name]) => name === preset)?.[2] || "";
    }
    if (key === "thousands" || key === "decimal") {
      target.separators = { ...target.separators, [key]:value };
    } else {
      target[key] = value;
    }
  }
  function resetNumberFormat(path){
    const target = getPath(state.style, path);
    Object.assign(target, numberDisplayDefault());
    delete target.independent;
    delete target.separators;
  }
  const NUMBER_FORMAT_FIELDS = {
    preset:"numberFormatPreset", custom:"numberFormatCustom",
    prefix:"numberFormatPrefix", suffix:"numberFormatSuffix",
    thousands:"numberFormatThousands", decimal:"numberFormatDecimal"
  };
  function numberFormatTargets(){
    const targets = [["globalNumberFormat", "Общий формат"]];
    if (isHeatmap(state.chartType)) targets.push(["heatmap.legendNumberFormat", "Легенда градиента"]);
    if (state.chartType === "bubble") targets.push(["bubble.legendNumberFormat", "Шкала размеров пузырьков"]);
    for (const which of ["x", "y"]) {
      const axis = axisField(which);
      // Числа могут быть и категориями, например номерами серий на тепловой карте.
      if (axis?.quant || (axis?.type === "nominal" && axis.field && isQuantitative(axis.field))) {
        targets.push([`axes.${which}.labels.numberFormat`, which === "x" ? "Засечки оси X" : "Засечки оси Y"]);
      }
    }
    targets.push(["valueLabels.numberFormat", "Подписи значений"]);
    if (supportsLineEnds()) targets.push(["endMarkers.value.numberFormat", "Концевые значения"]);
    return targets;
  }
  function syncNumberFormatTargets(){
    const select = document.getElementById("numberFormatTarget");
    if (!select) return;
    const targets = numberFormatTargets();
    if (select.options.length !== targets.length || targets.some(([path, label], i) =>
        select.options[i].value !== path || select.options[i].text !== L(label))) {
      const previous = select.value;
      select.replaceChildren(...targets.map(([path, label]) => new Option(L(label), path)));
      select.value = targets.some(([path]) => path === previous) ? previous : "globalNumberFormat";
    }
    syncNumberFormatPanel();
  }
  function bindNumberFormatPanel(){
    const target = $("#numberFormatTarget");
    target.addEventListener("change", syncNumberFormatPanel);
    for (const [key, id] of Object.entries(NUMBER_FORMAT_FIELDS)) {
      const field = document.getElementById(id);
      if (key === "preset") {
        for (const [name, label] of NUMBER_FORMAT_PRESETS) field.add(new Option(label, name));
      }
      field.addEventListener(field.tagName === "SELECT" ? "change" : "input", () => {
        editNumberFormat(target.value, key, field.value);
        if (key === "thousands" || key === "decimal") syncTypograph?.();
        syncNumberFormatPanel();
        render();
      });
    }
    $("#numberFormatReset").addEventListener("click", () => {
      resetNumberFormat(target.value);
      syncTypograph?.();
      syncNumberFormatPanel();
      $("#numberFormatPreset").focus({preventScroll:true});
      render();
    });
  }
  function numberFormatExampleRows(format){
    const sample = (value, spec) => formatChartNumber(value, spec, format.decimal, format.thousands, "", "");
    return [[".2f", 12.5], [",.2f", 12345.6], [".1%", 0.125]].map(([spec, value]) =>
      [spec, sample(value, ".3~f"), sample(value, spec)]);
  }
  function syncNumberFormatPanel(){
    const target = document.getElementById("numberFormatTarget");
    if (!target) return;
    const path = target.value;
    const global = path === "globalNumberFormat";
    const local = getPath(state.style, path);
    const own = !global && hasOwnNumberFormat(local);
    const format = resolvedNumberFormat(local, path.startsWith("axes.") ? state.style.axisNumberFormat : undefined);
    const settings = numberSeparatorSettings(format);
    if (settings.thousands === "none") settings.thousands = "auto";
    for (const [key, id] of Object.entries(NUMBER_FORMAT_FIELDS)) {
      const field = document.getElementById(id);
      const value = settings[key] ?? format[key] ?? "";
      if (field.value !== value) field.value = value;
    }
    const scope = $("#numberFormatScope");
    if (global) {
      const exceptions = [...target.options].filter(option =>
        option.value !== path && hasOwnNumberFormat(getPath(state.style, option.value)));
      scope.textContent = exceptions.length
        ? L("Отдельно настроены") + " — " + exceptions.map(option => option.text).join(", ")
        : L("Применяется ко всем числовым подписям.");
    } else {
      scope.textContent = own ? L("Действует отдельный формат.") : L("Сейчас действует общий формат.");
    }
    $("#numberFormatResetRow").hidden = !own;
    const custom = format.preset === "custom";
    $("#numberFormatCustomField").hidden = $("#numberFormatHint").hidden = !custom;
    const invalid = custom && !!format.custom && !validCustomNumberFormat(format.custom);
    $("#numberFormatCustom").setAttribute("aria-invalid", String(invalid));
    showAxisInputError("numberFormatError", invalid ? L("Проверьте числовой формат. Пока используется автоматический.") : "");
    const percent = isBarStackNorm(state.chartType) &&
      (path === "valueLabels.numberFormat" || path === `axes.${valueAxisChannel()}.labels.numberFormat`);
    const preview = path.endsWith(".legendNumberFormat") ? scaleLegendNumberFormat(local) : format;
    const args = numberFormatArgs(preview, percent);
    const usage = numberSeparatorUsage(args[0]);
    const thousands = $("#numberFormatThousands");
    thousands.closest(".field").hidden = !usage.thousands;
    $("#numberFormatDecimal").closest(".field").hidden = !usage.decimal;
    const group = thousands.closest(".panel-group");
    if (group) group.hidden = !usage.thousands && !usage.decimal;
    const example = /[%p]$/.test(args[0]) ? 0.125 : 12345.678;
    $("#numberFormatPreview").textContent = formatChartNumber(example, ...args);
    if (custom) {
      const examples = $("#numberFormatExamples");
      const locale = JSON.stringify([format.decimal, format.thousands]);
      if (examples.dataset.locale !== locale) {
        examples.dataset.locale = locale;
        examples.innerHTML = numberFormatExampleRows(format).map(([spec, from, to]) =>
          `<tr><td><code>${spec}</code></td><td>${escHtml(from)}</td><td>→</td><td>${escHtml(to)}</td></tr>`).join("");
      }
    }
  }
  function syncNumberFormatControls(){
    syncDataLocalePickers?.();
    syncTypograph?.();
    syncNumberFormatTargets();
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
      else if (el.dataset.path.endsWith(".font")) selectTextFont(el, val);
      else setControlValue(el, val ?? "");
    });
    document.querySelectorAll("[data-toggle]").forEach(btn => {
      btn.classList.toggle("on", !!getPath(state, btn.dataset.toggle));
    });
    syncAllFaceDropdowns();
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
        syncFontButtons(key);
        await preloadTextFonts(key);
        render({ immediate: true, fontRefresh: true });
      });
    });
  }
  function bindGeneric(){
    document.querySelectorAll("[data-path]").forEach(el => {
      if (el._bound) return; el._bound = true;
      const type = el.dataset.type, path = el.dataset.path;
      const evt = (el.tagName === "SELECT" || el.type === "color" || ["bool", "num", "numOrNull", "opacity"].includes(type)) ? "change" : "input";
      el.addEventListener(evt, async () => {
        let v = type === "opacity" ? commitOpacity(el, getPath(state, path)) : readControlValue(el, type);
        if (path.startsWith("style.legend.") && type === "num") {
          v = boundedNumber(v, +el.min, el.max ? +el.max : Infinity, getPath(state, path));
          el.value = v;
        }
        if (v === undefined) return;
        const pairShape = path.startsWith("style.bullet.") || path.startsWith("style.dumbbell.");
        if (pairShape && type === "num") {
          v = Math.max(Number(el.min), Math.min(Number(el.max), v));
          el.value = v;
        }
        if (path === "style.heatmap.cellGap" || path === "style.heatmap.cornerRadius") {
          v = heatmapPixels(v);
          el.value = v;
        }
        const swapPointAxes = path === "fields.pointSwapAxes" && isPointChart(state.chartType)
          && !!state.fields.pointSwapAxes !== v;
        setPath(state, path, v);
        if (path === "style.pointShape" || path.startsWith("style.pointTick.") ||
            path === "style.lollipopHeadShape" || path.startsWith("style.lollipopTick.")) {
          const key = path.startsWith("style.lollipop") ? "lollipopTick" : "pointTick";
          state.style[key] = normalizePointTick(state.style[key]);
          if (type === "num") el.value = getPath(state, path);
          syncPointShapeUI();
        }
        if (path.startsWith("style.histogramGap.")) {
          const gap = state.style.histogramGap = normalizeHistogramGap(state.style.histogramGap);
          $("#histogramGap").max = gap.unit === "percent" ? 95 : 500;
          $("#histogramGap").value = gap.value;
        }
        if (path.startsWith("style.bubble.")) {
          state.style.bubble = normalizeBubbleStyle(state.style.bubble);
          if (type === "num") el.value = getPath(state, path);
          if (type === "bool") syncBubbleControls();
        }
        if (swapPointAxes) {
          swapAxisAnnotations();
          syncChartTypeUI();
        }
        if (path.startsWith("style.facets.")) {
          state.style.facets = facetStyle(state.style.facets);
          if (type === "num") el.value = getPath(state, path);
          syncFacetLayoutUI();
        }
        if (path === "style.markStroke.show") syncMarkStrokeUI();
        if (path === "style.legend.markerShape") syncLegendMarkerControls();
        if (path === "style.negativeBars.enabled") syncNegativeBarsUI();
        if (pairShape) syncPairShapes();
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
          syncFontButtons(wm[1]);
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
        const tm = path.match(/^style\.text\.([^.]+)\.(bold|italic)$/);
        if (tm) {
          const tk = tm[1], t = state.style.text[tk];
          const face = nextTextFace(t, tm[2]);
          if (!face) return;
          t.weight = face.weight;
          t.italic = face.italic;
          syncFaceDropdown(tk);
          await preloadTextFonts(tk);
          render({ immediate: true, fontRefresh: true });
          return;
        }
        const v = !getPath(state, path);
        setPath(state, path, v);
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
    const target = state;
    setTemplateState(tpl);
    plotW = plotH = 0; textShiftX = 0;
    applyStateToControls();
    projectHistory?.record();
    ensureChartFontsLoaded().then(() => {
      if (state === target) render({ fontRefresh: true });
    });
  }
  function saveTemplate(){
    flushStateFromUI();
    const payload = { app:"make-your-chart-template", version:1, savedAt:new Date().toISOString(),
                      size: state.size, style: state.style, docGrid: { ...state.docGrid, show: false } };
    downloadBlob(JSON.stringify(payload, null, 2), "chart-style-template.json", "application/json");
    setStatus(L("Шаблон сохранён"));
  }
  function importTemplate(file){
    const target = state;
    const r = new FileReader();
    r.onload = () => {
      if (state !== target) return;
      try { applyTemplate(JSON.parse(r.result)); setStatus(L("Шаблон импортирован: ") + file.name); }
      catch(e){ setStatus(L("Ошибка шаблона: ") + e.message); }
    };
    r.readAsText(file);
  }
  // Встроенные шаблоны — доступны всегда, даже при открытии файлом (file://).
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
      legend: { ...DEFAULT_LEGEND },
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
      legend: { ...DEFAULT_LEGEND },
      text: antiquaTextStyle(),
      axes: {
        x: { position: "both", title: { show: false } },
        y: { position: "both", title: { show: false } }
      },
      pointProjections: { x: { color: "#808080" }, y: { color: "#808080" } },
      plotArea: { fillColor: "#ffffff", borderOpacity: 1 }
    }}
  };

  function embeddedTemplatesManifest(){
    const m = globalThis.window?.__CHART_TEMPLATES_MANIFEST__;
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

  function updateTemplateNote(){
    const n = lastTemplateFileItems?.length;
    $("#tplNote").textContent = embeddedTemplatesManifest()
      ? L("Из папки templates: {n} (без сервера)", { n })
      : n ? L("Плюс из папки templates: {n}", { n })
      : lastTemplateFileItems ? L("Встроенные шаблоны доступны")
      : L("Добавьте шаблоны в templates/ и выполните gen-templates-manifest. Или «Импорт…».");
  }
  async function loadTemplatesManifest(){
    const embedded = embeddedTemplatesManifest();
    if (embedded) {
      renderTemplateOptions(embedded.templates);
      updateTemplateNote();
      return;
    }
    renderTemplateOptions(null);
    try {
      const res = await fetch("templates/manifest.json", { cache:"no-store" });
      if (!res.ok) throw new Error(L("нет манифеста"));
      const data = await res.json();
      const items = Array.isArray(data) ? data : (data.templates || []);
      renderTemplateOptions(items);
    } catch(e){
      lastTemplateFileItems = null;
    }
    updateTemplateNote();
  }

  async function selectTemplate(value){
    if (!value) return;
    const target = state;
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
      if (state !== target || $("#templateSelect").value !== value) return;
      applyTemplate(tpl);
      setStatus(L("Шаблон применён: ") + file);
    } catch(e){ setStatus(L("Не удалось загрузить шаблон: ") + e.message); }
  }
  // Сброс оформления к значениям по умолчанию.
  function resetTemplate(){
    const { value, template } = defaultTemplateEntry();
    $("#templateSelect").value = value;
    applyTemplate(template);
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
    right: ["#axisX", "#axisY", "#endMarkers", "#endLabels", "#seriesColors", "#heatmapLegendRows"],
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
  function setPanelItemCollapsed(item, collapsed){
    item.toggleAttribute("data-collapsed", collapsed);
    item.firstElementChild.setAttribute("aria-expanded", String(!collapsed));
  }
  const panelMotions = new WeakMap();
  function animatePanelChange(sections, change){
    if (!globalThis.matchMedia?.("(prefers-reduced-motion: no-preference)").matches) return change();
    // Measure all panels together, including the current frame of a reversed transition.
    const scrollPositions = new Map();
    const frames = [];
    for (const section of sections) {
      const from = section.getBoundingClientRect().height;
      if (!from) continue;
      frames.push({section, from});
      const side = section.parentElement;
      if (!scrollPositions.has(side)) scrollPositions.set(side, side.scrollTop);
    }
    for (const {section} of frames) {
      const previous = panelMotions.get(section);
      if (previous) {
        previous.cancel();
        section.classList.remove("panel-moving");
      }
    }
    change();
    for (const frame of frames) frame.to = frame.section.getBoundingClientRect().height;
    for (const {section, from, to} of frames) {
      if (!to || from === to) continue;
      section.classList.add("panel-moving");
      const motion = section.animate(
        [{height:from + "px"}, {height:to + "px"}],
        {duration:160, easing:"cubic-bezier(.25,.1,.25,1)"}
      );
      panelMotions.set(section, motion);
      motion.onfinish = motion.oncancel = () => {
        if (panelMotions.get(section) !== motion) return;
        section.classList.remove("panel-moving");
        panelMotions.delete(section);
      };
    }
    // Measuring the fully collapsed layout can clamp scrollTop before the first frame.
    for (const [side, top] of scrollPositions) if (top) side.scrollTop = top;
  }
  function applyPanelCollapseState(aside, st){
    if (!aside) return;
    st ??= readPanelCollapse(panelCollapseStorageKey(aside));
    const collapsed = st.defaultCollapsed ?? true;
    const skip = PANEL_COLLAPSE_SKIP[panelCollapseSide(aside)];
    aside.querySelectorAll(":scope > .section").forEach(section => {
      if (skip.has(section.id) || !section.id) return;
      setPanelItemCollapsed(section, st.sections[section.id] ?? collapsed);
    });
    aside.querySelectorAll(".panel-group").forEach(group => {
      setPanelItemCollapsed(group, st.groups[panelGroupCollapseId(group)] ?? collapsed);
    });
  }
  function setAllPanelsCollapsed(collapsed){
    const focusedSection = document.activeElement?.closest(".side .section");
    // Rebuilt groups and newly available chart options inherit the same setting.
    const st = { defaultCollapsed: collapsed, sections: {}, groups: {} };
    const sections = document.querySelectorAll(".side > .section:not(.right-panel-jump)");
    animatePanelChange(sections, () => {
      document.querySelectorAll(".side.left, .side.right").forEach(aside => {
        writePanelCollapse(panelCollapseStorageKey(aside), st);
        applyPanelCollapseState(aside, st);
      });
    });
    if (collapsed) focusedSection?.querySelector(".panel-section-head")?.focus({preventScroll:true});
  }
  function handlePanelShortcut(event){
    if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
    if (event.defaultPrevented || event.isComposing || event.target.isContentEditable ||
        event.target.closest?.("input, textarea, select") || document.querySelector("dialog[open]")) return;
    event.preventDefault();
    if (!event.repeat) setAllPanelsCollapsed(event.key === "ArrowUp");
  }
  function setPanelSectionCollapsed(section, collapsed){
    const aside = section?.closest(".side");
    if (!section?.id || !aside) return;
    const storageKey = panelCollapseStorageKey(aside);
    animatePanelChange([section], () => setPanelItemCollapsed(section, collapsed));
    const st = readPanelCollapse(storageKey);
    st.sections[section.id] = collapsed;
    writePanelCollapse(storageKey, st);
  }
  function setPanelGroupCollapsed(group, collapsed){
    const aside = group?.closest(".side");
    if (!group || !aside) return;
    const storageKey = panelCollapseStorageKey(aside);
    const id = panelGroupCollapseId(group);
    setPanelItemCollapsed(group, collapsed);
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
      while (sib && !sib.matches(".panel-sub, .panel-section-action")) {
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
    else document.querySelectorAll(".side.left, .side.right").forEach(aside => applyPanelCollapseState(aside));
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
      const icon = title.querySelector(".panel-section-icon");
      if (icon) head.prepend(icon);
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
    document.addEventListener("keydown", handlePanelShortcut);
    if (/Mac|iPod|iPhone|iPad/.test(navigator.platform)) {
      document.querySelectorAll(".shortcut-help [data-mac]").forEach(el => {
        el.textContent = el.dataset.mac;
      });
    }
  }

  function refreshRightPanelJump(){
    const aside = document.querySelector(".side.right");
    const sel = document.getElementById("rightPanelJump");
    if (!aside || !sel) return;
    const cur = sel.value;
    const sections = [...aside.querySelectorAll(":scope > .section")].filter(s => {
      if (s.hidden || s.id === "rightPanelJumpSection") return false;
      return s.style.display !== "none" && s.offsetParent !== null;
    });
    sel.innerHTML = `<option value="">${escHtml(L("Найти раздел"))}</option>` +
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
    if (!jump?.offsetHeight || !aside) return 0;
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
    if (!aside || !section || !anchor?.offsetHeight) return;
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
        function alignSection(){
          scrollRightPanelToSection(el, "auto");
          if (panelMotions.has(el)) requestAnimationFrame(alignSection);
        }
        requestAnimationFrame(alignSection);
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
      else setControlValue(el, val ?? "", type);
    }
    syncColorUI();
    syncFacetFields();
    refreshDatasetSelect();
    updateCsvNameLabel();
    applyWorkspaceBg();
    applyDocGrid();
    syncChartTypeUI();
  }

  // Заголовки показывают подставленное имя, но в проект сохраняем только ручную правку.
  // Они намеренно не входят в BINDINGS и data-path для flushStateFromUI().
  const LEGEND_TITLE_CONTROLS = [
    { id: "legendTitle", text: "texts.legendTitle", show: "style.legend.titleShow", size: false },
    { id: "bubbleLegendTitle", text: "style.bubble.legendTitle", show: "style.bubble.legendTitleShow", size: true }
  ];
  function syncLegendTitleControls(force = false){
    if (!document.getElementById("legendTitleShow")) return;
    const bubble = state.chartType === "bubble", style = state.style;
    for (const { id, text, size } of LEGEND_TITLE_CONTROLS) {
      const input = document.getElementById(id);
      if (!input || (size && !bubble)) continue;
      const source = legendTitleSource(size), custom = getPath(state, text) || "";
      const toggle = document.getElementById(id + "Show");
      const reset = document.getElementById(id + "Reset");
      const enabled = style.showLegend && (!bubble || (size ? style.bubble.showSizeLegend : style.bubble.showColorLegend));
      toggle.checked = legendTitleShown(size);
      toggle.disabled = !enabled || !source;
      input.disabled = toggle.disabled || !toggle.checked;
      input.placeholder = source || L("Название столбца");
      if (force || input !== document.activeElement) setControlValue(input, custom || source);
      reset.disabled = toggle.disabled || !custom;
      if (!size) document.getElementById("legendSourceHint").hidden = !style.showLegend || !!source;
    }
  }
  function bindLegendTitleControls(){
    for (const { id, text, show, size } of LEGEND_TITLE_CONTROLS) {
      const input = document.getElementById(id);
      const toggle = document.getElementById(id + "Show");
      toggle.addEventListener("change", () => {
        setPath(state, show, toggle.checked);
        render();
      });
      input.addEventListener("input", () => {
        setPath(state, text, input.value.trim() ? input.value : "");
        setPath(state, show, true);
        // У пузырьков название размера может входить и в подписи точек.
        if (size) render();
        else {
          syncLegendTitleControls();
          renderTextEdit(id);
        }
      });
      input.addEventListener("blur", () => syncLegendTitleControls(true));
      document.getElementById(id + "Reset").addEventListener("click", () => {
        setPath(state, show, legendTitleShown(size));
        setPath(state, text, "");
        syncLegendTitleControls(true);
        render();
      });
    }
  }

  function syncBubbleControls(){
    const active = state.chartType === "bubble";
    for (const id of ["fieldSizeRow", "bubbleDiameterRow", "bubbleLabelRow", "bubbleLegendVisibility", "bubbleLegendRows"]) {
      const el = document.getElementById(id);
      if (el) el.hidden = !active;
    }
    if (!active) return;
    const select = document.getElementById("fieldSize");
    if (select) {
      const choices = numericColumns();
      const current = state.fields.size;
      if (current && !columns().includes(current)) state.fields.size = "";
      if (state.fields.size && !choices.includes(current)) choices.push(current);
      select.innerHTML = `<option value="">${escHtml(L("— нет —"))}</option>`
        + choices.map(c => `<option value="${escHtml(c)}">${escHtml(c)}</option>`).join("");
      select.value = state.fields.size || "";
    }
    for (const id of ["bubbleLegendCount", "bubbleLegendLabelPosition"]) {
      const el = document.getElementById(id);
      if (el) el.disabled = !state.style.bubble.showSizeLegend;
    }
    const color = document.getElementById("bubbleColorLegend");
    if (color) color.disabled = !seriesField();
    const both = state.style.showLegend && state.style.bubble.showColorLegend && state.style.bubble.showSizeLegend && seriesField();
    const hint = document.getElementById("bubbleLegendHint");
    if (hint && !both) hint.hidden = true;
    for (const id of ["bubbleLegendLayout", "bubbleLegendGap"]) {
      const el = document.getElementById(id);
      if (el) el.disabled = !both;
    }
  }
  function syncLegendMarkerControls(){
    const paired = isPairChart();
    const line = !paired && state.style.legend.markerShape === "line";
    $("#legendMarkerShape").closest(".row").style.display = paired ? "none" : "";
    $("#legendMarkerHeight").closest(".row").style.display = line ? "none" : "";
    $("#legendLineRows").hidden = !line;
  }
  function syncChartTypeUI(){
    globalThis.VizdataHelp?.sync(state.chartType, i18nLang(), labelType());
    syncBubbleControls();
    syncShapesUI();
    syncNegativeBarsUI();
    syncHeatmapUI();
    syncFieldControls();
    syncPairFields();
    syncHistogramControls();
    syncLegendMarkerControls();
    $("#valueLabelMarkerRows").hidden = isPairChart() || state.chartType === "bubble" || hasNoSeries();
    const isHm = isHeatmap(state.chartType);
    const isPt = isPointChart(state.chartType);
    const hint = document.getElementById("valueLabelsPointHint");
    const hmHint = document.getElementById("valueLabelsHeatmapHint");
    const opts = document.getElementById("valueLabelsPointOpts");
    const plRow = document.getElementById("fieldPointLabelRow");
    const swapRow = document.getElementById("pointSwapAxesRow");
    const projSec = document.getElementById("pointProjectionsSection");
    const barPos = document.getElementById("valueLabelsBarPosRow");
    const lineMissingRow = document.getElementById("lineMissingValuesRow");
    if (lineMissingRow) lineMissingRow.hidden = !isLineFamily(state.chartType);
    for (const section of document.querySelectorAll("#rightSec-end-markers, #rightSec-end-labels")) {
      section.hidden = !supportsLineEnds();
    }
    if (hint) hint.style.display = state.chartType === "point" ? "block" : "none";
    if (hmHint) hmHint.style.display = isHm ? "block" : "none";
    if (opts) opts.style.display = isPt ? "block" : "none";
    if (plRow) plRow.style.display = isPt ? "block" : "none";
    if (swapRow) swapRow.style.display = isPt ? "flex" : "none";
    if (projSec) projSec.style.display = isPt ? "block" : "none";
    if (barPos) barPos.style.display = (isPt || isHm || isPairChart()) ? "none" : "block";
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
    syncLegendTitleControls(true);
    syncAllTextsFontSelect();
    syncAllTextsColorInput();
    enhanceColorControls(document.querySelector(".side.right"));
    syncMarkStrokeUI();
    refreshRightPanelJump();
  }
  function syncNegativeBarsUI(){
    $("#negativeBarsControls").hidden = !supportsNegativeHighlight();
    $("#negativeBarsColorRow").hidden = !state.style.negativeBars.enabled;
    $("#negativeSeriesHint").hidden = !isLollipop(state.chartType) || !seriesField();
  }
  function syncBarSizeUI(){
    const bg = state.style.barGap || {};
    const mode = bg.mode === "fixed" ? "fixed" : "gap";
    const gap = document.getElementById("barGapModeGap");
    const fixed = document.getElementById("barGapModeFixed");
    if (gap) gap.style.display = mode === "fixed" ? "none" : "flex";
    if (fixed) fixed.style.display = mode === "fixed" ? "flex" : "none";
  }
  function syncTickControls(prefix, tick, visible){
    const rows = document.getElementById(prefix + "Rows");
    if (rows) rows.style.display = visible ? "block" : "none";
    const width = document.getElementById(prefix + "Width");
    if (width) {
      width.max = tick.unit === "pixels" ? 2000 : 100;
      tick.width = Math.min(tick.width, Number(width.max));
      width.value = tick.width;
    }
  }
  function syncPointShapeUI(){
    const point = state.chartType === "point";
    const tick = isPointTick();
    const show = (id, display) => {
      const el = document.getElementById(id);
      if (el) el.style.display = display;
    };
    show("pointShapeRow", point ? "flex" : "none");
    show("pointSizeRow", point && !tick ? "flex" : "none");
    const lollipop = isLollipop(state.chartType);
    const headTick = lollipop && state.style.lollipopHeadShape === "tick";
    show("lollipopHeadDiameterRow", lollipop && !headTick ? "flex" : "none");
    syncTickControls("pointTick", state.style.pointTick, tick);
    syncTickControls("lollipopTick", state.style.lollipopTick, headTick);
  }
  function syncShapesUI(){
    syncPairShapes();
    syncPointShapeUI();
    const t = state.chartType;
    const isLp = isLollipop(t);
    const isLine = isLineFamily(t);
    const isArea = t === "area";
    const showBarSize = isBarChart(t) && !isLollipop(t);
    const el = id => document.getElementById(id);
    if (el("barGapRow")) el("barGapRow").style.display = showBarSize ? "block" : "none";
    syncBarSizeUI();
    if (el("lollipopShapeRows")) el("lollipopShapeRows").style.display = isLp ? "block" : "none";
    if (el("markStrokeRows")) el("markStrokeRows").style.display = isLine ? "none" : "block";
    if (el("strokeWidthRow")) el("strokeWidthRow").style.display = (isLine || isArea) ? "flex" : "none";
    if (el("areaOpacityRow")) el("areaOpacityRow").style.display = isArea ? "flex" : "none";
  }
  function syncPointChartUI(){ syncChartTypeUI(); }
  function bindControls(){
    // Как и у поля ряда, изменение списка сразу записывается в состояние.
    // Определяем роль столбца в момент выбора, после возможной смены вида.
    for (const axis of ["x", "y"]) {
      const suffix = axis.toUpperCase();
      const select = document.getElementById("field" + suffix);
      select?.addEventListener("change", () => {
        state.fields[fieldControlKey(axis)] = select.value;
        if (isPairChart()) syncPairFields();
        if (isHeatmap(state.chartType)) {
          syncAxisTitlesFromFields(false);
          buildHeatmapStopsUI();
        } else {
          state.texts["axisTitle" + suffix] = select.value;
          syncAxisTitleInputs();
        }
        syncNumberFormatTargets();
        render();
      });
    }
    for (const [id, path, type] of BINDINGS){
      const el = document.getElementById(id); if (!el) continue;
      const evt = (type === "num" || type === "opacity" || (type === "text" && el.tagName !== "SELECT")) ? "input" : "change";
      if (type === "opacity") el.addEventListener("change", () => setControlValue(el, getPath(state, path), type));
      el.addEventListener(evt, () => {
        let v = readControlValue(el, type);
        if (v === undefined) return;
        const prevChartType = id === "chartType" ? state.chartType : null;
        const previousLocale = state.dataLocale;
        const histogramChange = prevChartType && prevChartType !== v && (prevChartType === "histogram" || v === "histogram");
        const autoTitles = prevChartType && !histogramChange && isPairChart(prevChartType) !== isPairChart(v)
          ? ["x", "y"].filter(axis => state.texts["axisTitle" + axis.toUpperCase()] === automaticAxisTitle(axis))
          : [];
        setPath(state, path, v);
        if (TEXT_INPUT_IDS.includes(id)) renderTextEdit(id);
        else if (id === "dataLocale") {
          syncNumberFormatControls();
          if (!reparseCsvIfLoaded(previousLocale)) render();
        }
        else if (/^workspaceBg/.test(id)) applyWorkspaceBg();
        else if (/^docGrid/.test(id)) applyDocGrid();
        else if (id === "width" || id === "height") {
          applyDocGrid();
          render();
        }
        else {
          if (id === "colorMode" || (id === "scheme" && isPairChart())) syncColorUI();
          if (id === "showLegend") syncBubbleControls();
          if (id === "chartType") {
            const swapped = axesTransposed(prevChartType) !== axesTransposed(v);
            if (swapped) swapAxisAnnotations();
            if (isPairChart() && !isPairChart(prevChartType)) {
              autoMapPairFields();
              const series = document.getElementById("fieldSeries");
              if (series) series.value = state.fields.series || "";
            }
            if (!isPairChart() && isPairChart(prevChartType)) {
              const f = state.fields;
              const cols = columns();
              if (!cols.includes(f.y) || f.x === f.y) {
                f.y = f.pairFirst !== f.x && cols.includes(f.pairFirst)
                  ? f.pairFirst : cols.find(col => col !== f.x) || "";
              }
              syncColorUI();
            }
            if (v === "point") ensurePointSeriesField();
            if (v === "histogram") {
              const panel = document.getElementById("leftSec-data"), group = document.getElementById("histogramFields")?.closest(".panel-group");
              if (panel?.hasAttribute("data-collapsed")) setPanelSectionCollapsed(panel, false);
              if (group?.hasAttribute("data-collapsed")) setPanelGroupCollapsed(group, false);
            }
            if (v === "bubble") chooseBubbleSizeField();
            if (v === "heatmap") {
              if (prevChartType !== "heatmap") {
                if (!dataFitsHeatmap()) applyHeatmapSampleData();
                applyGeneric();
              }
              ensureHeatmapSeriesField();
              ensureHeatmapStops(heatmapValueField());
            }
            if (isBarStack(v)) ensureStackedBarSeries();
            if (histogramChange) switchHistogramTitles(prevChartType);
            for (const axis of autoTitles) {
              const next = swapped ? (axis === "x" ? "y" : "x") : axis;
              state.texts["axisTitle" + next.toUpperCase()] = automaticAxisTitle(next);
            }
            if (autoTitles.length) syncAxisTitleInputs();
            syncChartTypeUI();
            plotW = plotH = 0;
          }
          render();
        }
      });
    }
  }

  /* выбор примера */
  function refreshDatasetSelect(){
    const sel = document.getElementById("dataset");
    if (!sel) return;
    const lang = i18nLang();
    if (sel.lang !== lang) {
      sel.lang = lang;
      const options = MENU_EXAMPLE_IDS.map(id =>
        `<option value="${id}">${escHtml(SAMPLES[id].name)}</option>`).join("");
      sel.innerHTML = `<option value="" disabled hidden>${escHtml(L("Выбрать пример"))}</option>`
        + options;
      if (typeof ChartGuide !== "undefined") {
        ChartGuide.addMenuIcons(sel, id => EXAMPLE_PROJECTS[id][lang].state.chartType);
      }
    }
    sel.value = MENU_EXAMPLE_IDS.includes(state.dataset) ? state.dataset : "";
  }
  function refreshFieldSelects({ syncControls = true } = {}){
    const cols = columns();
    const optHtml = cols.map(c => `<option value="${escHtml(c)}">${escHtml(c)}</option>`).join("");
    const fx = $("#fieldX"), fy = $("#fieldY"), fs = $("#fieldSeries"), fpl = $("#fieldPointLabel");
    fx.innerHTML = optHtml; fy.innerHTML = optHtml;
    if (!state.fields.pointLabel) state.fields.pointLabel = "";
    const widePair = isPairChart() && state.fields.pairMode === "columns";
    if (cols.length && (!cols.includes(state.fields.x) || (!widePair && !cols.includes(state.fields.y)))) {
      Object.assign(state.fields, autoMapFields(cols));
      syncAxisTitlesFromFields(false);
    }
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
    if (syncControls) {
      syncFacetFields();
      syncChartTypeUI();
    }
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
    $("#facetDimensions").textContent = L("Столбцы {cols} Ряды {rows}", { cols: grid.count, rows: grid.height });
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
        entries.push({ dim, key, input, unbind:bindTextCodes(input) });
      }
    }
    dialog.onclose = () => {
      for (const entry of entries) entry.unbind();
      if (dialog.returnValue !== "apply") return;
      for (const dim of f.mode === "matrix" ? ["column", "row"] : ["column"]) {
        f[dim + "Titles"] = Object.fromEntries(entries
          .filter(entry => entry.dim === dim && entry.input.value)
          .map(({ key, input }) => [key, input.value]));
      }
      projectHistory?.record();
      render();
    };
    dialog.returnValue = "";
    dialog.showModal();
  }

  function bindFacetControls(){
    function updateFields(){
      syncFacetFields();
      if (isPairChart()) syncPairFields();
      else syncColorUI();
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
      setControlValue($("#facetColumnFormat"), f.columnFormat);
      setControlValue($("#facetRowFormat"), f.rowFormat);
      syncFacetFields();
      render();
    });
    $("#facetEdit").addEventListener("click", editFacetTitles);
  }


  function bindDataControls(){
    $("#fieldSize")?.addEventListener("change", e => {
      state.fields.size = e.target.value;
      syncBubbleControls();
      syncColorUI();
      render();
    });
    bindFacetControls();
    bindPairControls();
    bindHistogramControls();
    $("#dataset").addEventListener("change", async e => {
      const id = e.target.value;
      if (!MENU_EXAMPLE_IDS.includes(id)) return;
      state = exampleProjectState(id);
      await showOpenedProject();
    });
    $("#fieldSeries").addEventListener("change", e => {
      state.fields.series = e.target.value;
      if (state.fields.pairMode === "series") state.fields.pairFirst = state.fields.pairSecond = "";
      if (!isPairChart()) syncColorUI();
      syncChartTypeUI();
      render();
    });
    const fpl = $("#fieldPointLabel");
    if (fpl) fpl.addEventListener("change", e => {
      state.fields.pointLabel = e.target.value;
      syncPointChartUI();
      render();
    });
    bindCsvTableControls();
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

  /* ════════════════════════ РАБОЧАЯ ОБЛАСТЬ ════════════════════════ */
  let initialViewPending = false;
  function openDocumentView(){
    initialViewPending = !fitCanvas(docFrameSize(), { onOpen: true });
  }
  function fitToScreen(){
    fitCanvas(docFrameSize());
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
    for (const key of ["pairFirst", "pairSecond"]) {
      if (f[key]) f[key] = map(f[key]);
    }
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
    if (f.size) f.size = map(f.size);
    if (f.histogram) f.histogram = map(f.histogram);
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
    const histogramAutoTitle = state.chartType === "histogram" && state.texts.axisTitleY === histogramMeasure();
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
      if (from.texts.footerCopyright === undefined) {
        translateUneditedChartTexts(state.texts, prev.texts, now.texts, ["footerCopyright"]);
      }
      if (state.fields.pointLabel === from.fields.pointLabel) state.fields.pointLabel = to.fields.pointLabel;
      if (state.dataLocale === from.dataLocale) state.dataLocale = to.dataLocale;
    } else {
      const keys = ["title", "subtitle", "footerCopyright", "footerSources"];
      translateUneditedChartTexts(state.texts, prev.texts, now.texts, keys);
    }
    if (state.dataset !== "__csv__") remapSampleTermsInState(next, example?.terms);
    if (histogramAutoTitle) state.texts.axisTitleY = histogramMeasure();
    i18nApplyDocumentMeta();
    i18nApplyDom(document.body);
    syncLangSwitch();
    renderAppMetaFooter();
    refreshFieldSelects({ syncControls: false });
    rebuildLocalizedPanels();
    applyStateToControls();
    plotW = plotH = 0;
    render({ immediate: true });
  }
  // Блоки, которые код собирает уже переведёнными: обход DOM их не обновит.
  function rebuildLocalizedPanels(){
    buildTextCharUI();
    buildEndMarkers();
    renderTemplateOptions(lastTemplateFileItems);
    updateTemplateNote();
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
  function starterProjectState(){
    return STARTER_PROJECT ? exampleProjectState(STARTER_DATASET) : defaultState();
  }
  function exampleProjectState(id){
    const project = projectState({ ...EXAMPLE_PROJECTS[id][i18nLang()].state, dataset: id });
    // Use the edition's default colors without changing the saved example.
    if (id === STARTER_DATASET) {
      const { markColor, pointProjections } = defaultTemplateEntry().template.style;
      project.style.markColor = markColor;
      for (const axis of ["x", "y"]) {
        project.style.pointProjections[axis].color = pointProjections?.[axis]?.color ?? markColor;
      }
    }
    return project;
  }
  async function init(){
    state = starterProjectState();
    const { value, template } = defaultTemplateEntry();
    if (value !== "b:standard") setTemplateState(template);
    buildSchemeSelect();
    buildHeatmapSchemeSelect();
    bindHeatmapUI();
    buildTextCharUI();
    bindTextPanelActions();
    bindNumberFormatPanel();
    buildAxes();
    buildEndMarkers();
    refreshFieldSelects({ syncControls: false });
    syncAxisTitlesFromFields(true);
    bindControls();
    bindGeneric();
    bindDataControls();
    bindActions();
    bindTemplateUI();
    bindRightPanelJump();
    setupSidePanelCollapse();
    syncDataLocalePickers = bindDataLocalePickers();
    setupTypograph();
    syncRightPanelStickyScrollMargin();
    bindZoom(fitToScreen);
    openDocumentView();
    const mobileLayout = window.matchMedia("(max-width: 900px), (max-width: 1100px) and (pointer: coarse)");
    mobileLayout.addEventListener("change", () => {
      if (mobileLayout.matches) return;
      if (initialViewPending) openDocumentView();
      render({ immediate: true });
    });
    bindPlotResizeObserver();
    bindLocalFontsUI();
    bindAxisTitlesUI();
    bindLegendTitleControls();
    loadTemplatesManifest();
    await loadLocalFontsFromFolder({ silent: true });
    const foot = state.texts.footerCopyright?.trim() || "";
    const legacyFooters = ["© 2026 Ваша компания", /^© \d{4} Алексей Новичков/i, /\u00b7 v[\d.]+\s*\u00b7\s*MIT/i,
      /^© (Визуализируй свои данные|Visualize Your Data)\. 2026 \u00b7 GitHub:/];
    if (!foot || legacyFooters.some(x => typeof x === "string" ? foot === x : x.test(foot))) {
      state.texts.footerCopyright = appFooterCopyrightLine();
    }
    applyStateToControls();
    // Перевод после сборки панелей; далее новые узлы переводит наблюдатель.
    i18nApplyDom(document.body);
    i18nObserveDom(document.querySelector(".app"));
    syncLangSwitch();
    bindLangSwitch();
    if (typeof bindEditorRoles === "function") bindEditorRoles(mobileLayout, refreshRightPanelJump, setFormatRole);
    if (typeof bindProjectHistory === "function") projectHistory = bindProjectHistory();
    setStatus(L("Готово"));
    // render waits for the fonts used by this document before measuring it.
    render({ immediate: true });
  }
  document.addEventListener("DOMContentLoaded", () => { init().catch(console.error); });
