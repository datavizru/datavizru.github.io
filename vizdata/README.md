# Visualize Your Data · Визуализируй свои данные

**A free, browser-based chart and layout editor. No install, no build step, no server, no sign-up.**

**Бесплатный редактор диаграмм и макета в браузере. Без установки, без сборки, без сервера и регистрации.**

Live app / Приложение: **[datavizru.github.io/vizdata/](https://datavizru.github.io/vizdata/)** · Source / Код: **[github.com/datavizru/datavizru.github.io](https://github.com/datavizru/datavizru.github.io)**

[English](#english) · [Русский](#русский)

---

# English

Load a CSV, build a chart, control every typographic detail of the document (title, subtitle, legend, axis titles, comment, footer), then export a print-ready PNG or an editable SVG. Everything runs in your browser — your data never leaves the machine.

Rendering engine: [Vega-Lite 5](https://vega.github.io/vega-lite/) via [Vega-Embed 6](https://github.com/vega/vega-embed). Interface language: English by default, with an ENG/RUS switch in the header.

## Quick Start

### 1. Open the editor

The fastest way — just open the hosted version: **[datavizru.github.io/vizdata/](https://datavizru.github.io/vizdata/)**

To work offline, download or clone the repository and open `vizdata/index.html` in a modern browser. The editor loads Vega, fonts, and templates from the local files. You can also run it on a local server.

```bash
git clone https://github.com/datavizru/datavizru.github.io.git
cd datavizru.github.io

# Python 3 (pre-installed on macOS and most Linux systems)
python3 -m http.server 8080

# or Node.js
npx --yes serve -p 8080
```

Then open `http://localhost:8080/vizdata/`.

### 2. Build your first chart in six steps

1. **Pick a chart type** — top-left panel, *Chart type*. Start with *Bar*.
2. **Choose data** — the editor opens with **Star Wars 1**. To use your own file, set the **field delimiter** (`,` `;` tab `|`) and the **decimal separator** (`.` or `,`), then press **Load CSV…**.
3. **Map the columns** — *X axis / category*, *Y axis / value* and, if your table has several series, *Series (color)*.
4. **Write the text** — title, subtitle, legend title, axis titles, comment below the chart, footer with copyright and sources. Alignment is available for each block.
5. **Style it** — the right panel controls size, margins, plot area, fonts, colors, palettes, axes, grid, value labels, legend. If you don't want to tune everything by hand, pick a ready-made **design template** at the top of the panel.
6. **Export** — *PNG 2×*, *PNG 4×* or *SVG* in the left panel. Use **Save** to keep the whole project (settings + data) as a `.json` file, and **Load** to continue later.

### 3. Useful things to know from the start

- **Zoom and pan work like Figma.** Mouse wheel or trackpad pinch zooms; hold <kbd>Space</kbd> and drag, or drag with the middle mouse button, to pan. The `−` / `+` buttons change zoom by 10%; clicking the percentage or `⟲` resets the view.
- **Nothing is uploaded anywhere.** CSV parsing, rendering and export all happen locally in the browser.
- **A project file is self-contained.** Saved `.json` includes the imported CSV rows, all style settings and the interface language, so you can hand it to a colleague.
- **Text supports typographic tokens.** Buttons above the text fields insert `{br}` (line break), `{nbsp}` (non-breaking space), `{shy}` (soft hyphen), `{zwsp}` (zero-width break opportunity), `{nbhy}` (non-breaking hyphen).
- **Learn on real briefs.** [`Tasks/`](Tasks/) contains 30 editorial assignments with data and a description of the expected result — see [`Tasks/readme.md`](Tasks/readme.md).

## Features

**Data**
- CSV import with a choice of field delimiter (`,`, `;`, tab, `|`) and decimal separator (`.` / `,`).
- **Preview table** shows all rows and columns of the current table in a scrollable dialog. You can sort and filter data in a spreadsheet before importing.
- **Unpivot table…** converts a CSV matrix to long format, with one record per value cell. The dialog shows the source and result automatically. Choose the number of top header rows and left header columns before loading.
- **Download CSV** in the CSV file section exports all rows and columns of the current data set, including data restored from a project. It uses the selected separators and UTF-8.
- Column mapping to X, Y and series; a separate point-label field and axis swap for scatter plots.
- **Missing line values** in the Data section controls whether blank cells break a line or connect adjacent points. Numeric zero is plotted.
- The **Examples** list contains **Star Wars 1–3**, **Game of Thrones 1–5**, **Russia Inflation**, **U.S. Trade Deficit** and **Larry Ellison**. The Game of Thrones examples show episode ratings, vote counts, the relationship between the two, ratings by air date, and episode ratings grouped by season. **Star Wars 1** opens at startup.

**Chart types**

| Code | Chart |
|------|-------|
| `bar` / `barh` | Grouped column / grouped bar |
| `barStack` / `barhStack` | Stacked column / bar |
| `barStackNorm` / `barhStackNorm` | Normalized (100%) column / bar |
| `lollipop` / `lollipopH` | Lollipop, vertical / horizontal |
| `line` | Line |
| `lineStepBefore` / `lineStepAfter` | Step line (step before / after the value) |
| `area` | Stacked area |
| `point` | Scatter |
| `heatmap` | Heatmap |

**Small multiples**

Under **Data → Field mapping → Faceting**, choose one field to wrap charts across columns or select two fields to build a row-by-column matrix. Each group appears in first-seen order. Empty combinations keep their axes. Set column count and last-row alignment for wrapped charts, gaps and axes under **Small multiples**. Shared scales and a single palette make comparisons consistent. Edit the titles under **Text** using `{value}`, and style them under **Text styles → Facet title**. If the plots have no space, increase the document size or reduce the gaps.

Choose **Tick labels → Outer edge** separately for each axis. Vizdata divides the space freed by hidden labels equally among the plots and keeps the configured gaps. In a partially filled grid, the plots above empty spaces can still show bottom labels. Facet titles wrap and align within the plot width, excluding the Y axis and its labels.

**Document layout**
- File width and height in pixels; chart margins; separate plot-area insets; per-block text spacing (title, legend, comment, footer).
- Plot area fill and border; canvas background behind the frame (preview only, not exported); optional document grid with adjustable cell size.
- Title, subtitle, legend title, axis titles, comment and footer (copyright + sources), each with alignment.

**Typography**
- Bundled fonts plus local font files from `Fonts/` (`.woff`, `.woff2`, `.ttf`, `.otf`) or any folder you pick.
- One font and one color for all labels at once, or individual font, size, weight, italic, color and line height per text block.
- **Export → Embed fonts in SVG** is on by default for bundled fonts and fonts from a selected folder. Turn it off for a smaller SVG with editable text and font names. Install the same fonts on the receiving computer to preserve the appearance. The browser remembers your choice. Preview and PNG export are unchanged.
- **Export → Simplify SVG** is off by default. Turn it on for graphics editors that shift the plot or lose grid transparency on import. The export uses a single SVG viewport and keeps each line of text editable. Font embedding is disabled until you turn simplification off, then your previous choice is restored.

**Axes and marks**
- Under **Axis title → Alignment**, place the X-axis title on the left, in the center or on the right, and the Y-axis title at the top, in the middle or at the bottom. These settings also apply to shared titles in small multiples.
- Axis position, axis line, ticks, tick labels (padding, category skipping, time intervals and anchor date, numeric step, orientation), grid, manual min/max range, axis title gap.
- Bar gap in percent or pixels, or a fixed bar width; line thickness, point size, area opacity, lollipop stem and head size.
- Scatter projections to the X and Y axes; end markers for lines.

**Value labels**
- Position for bars (outside/inside the tip, center, base), pixel offsets, marker with optional stroke.
- **Data → Data locale** controls how CSV decimals and local dates are read and how numbers and dates appear by default. English (US) uses `12,345.67` and `12/08/2026`. Russian uses `12 345,67` and `08.12.2026`. Projects save the selected locale. ISO dates work with either locale.
- **Number format** is available under **Ticks and labels** on each numeric axis, under **Value labels**, and under **Line end labels**. Each has presets, a custom [D3 number format](https://d3js.org/d3-format) and optional prefix and suffix fields. For example, `,.2f` adds grouping and two decimal places, and `.1%` formats a fraction as a percentage.
- **Text → Number format** controls the decimal and grouping separators for axes and value labels independently. End labels share the value-label separators. Choose no grouping, regular or non-breaking spaces, commas or periods.
- For scatter plots: name, series, X and Y on separate lines, with per-line styling.

**Color**
- Vega color schemes or per-series manual colors; element fill and background with opacity. Observable 10 is the default series palette.
- Heatmap: a scheme-based gradient or a custom multi-stop gradient bound to the data min/max, with a gradient legend whose length and title are configurable.
- Legend marker is drawn as a vector shape (square or circle) sized in font points, so preview, PNG and SVG match exactly.

**Templates, export, sharing**
- Built-in design templates (Default, Grotesque, Antiqua) plus JSON files from `templates/` (Golos, Public Types). Save the current design as a template, import someone else's, or reset to defaults.
- Export to PNG 2× / 4× and SVG; save and load the project as `.json` with data included.
- Collapsed/expanded state of panel sections, chosen language and local-font folder are remembered in the browser.

## Repository structure

```
vizdata/
├── index.html                 # editor markup and script loading
├── css/editor.css              # editor styles
├── js/editor.js                # chart rendering, state, controls and export
├── js/csv.js                   # CSV parser, independent of editor state
├── tests/                      # CSV regression tests (node --test)
├── i18n.js                     # RU→EN dictionary and language switching
├── vizdata.svg
├── Examples/                   # sample CSV files
├── CSV/                        # extra sample tables
├── Tasks/                      # 30 editorial briefs (tz.md + data.csv)
├── templates/                  # design templates + manifest
├── Fonts/                      # local font files + fonts-manifest.js
├── gen-examples-csv.mjs        # regenerate Examples/
├── gen-tasks-examples.mjs      # regenerate the task briefs
├── gen-fonts-manifest.py|.mjs  # rescan Fonts/ → fonts-manifest.js, fonts.json
└── gen-templates-manifest.py|.mjs  # rescan templates/ → manifest.json, templates-manifest.js
```

| Folder | Contents |
|--------|----------|
| [`Examples/`](Examples/) | Ready CSVs: months, categories, several series, scatter, heatmap matrix |
| [`Tasks/`](Tasks/) | 30 briefs — 01–20 in Russian, 21–30 in English — see the [catalog](Tasks/readme.md) |
| [`templates/`](templates/) | Design templates shown in the *Design template* dropdown |
| [`Fonts/`](Fonts/) | Your own font files, picked up automatically via the manifest |

## Adding fonts and templates

Run the project commands below from the `vizdata/` directory.

The app cannot list a directory by itself, so both folders are described by generated manifests.

```bash
# after copying font files into Fonts/
python3 gen-fonts-manifest.py        # or: node gen-fonts-manifest.mjs

# after adding a *.json template into templates/
python3 gen-templates-manifest.py    # or: node gen-templates-manifest.mjs
```

Then reload the page (hard reload, <kbd>Cmd/Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>). The Node scripts need **Node.js 18+**; they are only for generating files, the editor itself needs nothing installed.

Sample data and briefs can be regenerated the same way:

```bash
node gen-examples-csv.mjs      # → Examples/
node gen-tasks-examples.mjs    # → Examples/Tasks/ (the shipped copy lives in Tasks/)
```

## Development checks

The preview uses SVG for sharp zooming. PNG export still renders separately at 2×/4×.
For an in-browser export regression check, serve the repository and open
`/vizdata/tests/renderer-check.html`, then click **Compare Canvas and SVG exports**.
It compares SVG content and PNG pixels for bar, line and heatmap charts, including
100% Canvas versus 200% SVG preview zoom. All comparisons should match.


Run `node --test` (Node.js 18+) to check CSV import, numeric categories, bar sizing, number formatting and project compatibility. No dependencies need to be installed.
Styles live in `css/editor.css`; application logic lives in `js/editor.js`, with grid layout and Vega groups in `js/facets.js`.
`js/csv.js` exposes `CsvParser.create({ read, translate })`: the editor supplies Vega's
reader and a translator, then passes the current CSV settings to `parse(text, options)`.
The parser falls back to its built-in reader if Vega cannot read the input.
The scripts are classic scripts loaded in order, with `csv.js` before `editor.js`;
keep this order to preserve direct `file://` use without a build step.
Asset paths for fonts and templates remain relative to `index.html`.

## Publishing your own copy on GitHub Pages

1. Push the repository to GitHub.
2. **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Branch `main`, folder `/ (root)`.

`index.html` must stay in the `vizdata/` directory so that the relative paths `./Fonts/`, `./templates/`, `./i18n.js` keep working.

## Tech stack

- [Vega 5](https://vega.github.io/vega/), [Vega-Lite 5](https://vega.github.io/vega-lite/), and [Vega-Embed 6](https://github.com/vega/vega-embed) are bundled in `vendor/`.
- The editor loads the bundled webfonts in `assets/webfonts/` as needed.
- No framework, no bundler, no dependencies to install: one HTML file and static assets next to it.

## License and feedback

[MIT License](LICENSE). Author: **Alexey Novichkov**. Current version: **0.1.9** (beta).

Font sources and licenses are listed in [assets/webfonts/](assets/webfonts/). Files in `Fonts/` are governed by their own licenses.

Issues and pull requests are welcome — CSV import bugs, ideas for new chart types, layout improvements.

---

# Русский

Загрузите CSV, постройте график, настройте типографику документа (заголовок, подзаголовок, легенду, заголовки осей, комментарий, футер) и выгрузите готовый PNG или редактируемый SVG. Всё работает в браузере — данные никуда не отправляются.

Движок отрисовки: [Vega-Lite 5](https://vega.github.io/vega-lite/) через [Vega-Embed 6](https://github.com/vega/vega-embed). Язык интерфейса: по умолчанию английский, переключатель ENG/RUS — в шапке.

## Быстрый старт

### 1. Откройте редактор

Самый быстрый способ — опубликованная версия: **[datavizru.github.io/vizdata/](https://datavizru.github.io/vizdata/)**

Чтобы работать без интернета, скачайте или клонируйте репозиторий и откройте `vizdata/index.html` в современном браузере. Редактор загрузит Vega, шрифты и шаблоны из файлов проекта. Можно также запустить локальный сервер.

```bash
git clone https://github.com/datavizru/datavizru.github.io.git
cd datavizru.github.io

# Python 3 (уже есть в macOS и большинстве Linux)
python3 -m http.server 8080

# или Node.js
npx --yes serve -p 8080
```

Затем откройте `http://localhost:8080/vizdata/`.

### 2. Первый график за шесть шагов

1. **Выберите тип диаграммы** — левая панель, раздел «Тип диаграммы». Для начала подойдёт «Столбчатая с группировкой».
2. **Возьмите данные** — редактор открывается с примером **«Звёздные войны 1»**. Для своего файла укажите **разделитель полей** (`,` `;` табуляция `|`) и **десятичный разделитель** (`.` или `,`), затем нажмите **«Загрузить CSV…»**.
3. **Сопоставьте столбцы** — «Ось X / категория», «Ось Y / значение» и, если в таблице несколько рядов, «Ряд / серия (цвет)».
4. **Напишите текст** — заголовок, подзаголовок, заголовок легенды, комментарий, источник и копирайт вводятся в поля на десять строк. Для заголовков осей используются отдельные поля.
5. **Настройте оформление** — правая панель отвечает за размер, поля, зону построения, шрифты, цвета, палитры, оси, сетку, подписи значений и легенду. Если не хочется настраивать всё вручную, выберите готовый **шаблон оформления** в самом верху панели.
6. **Экспортируйте** — «PNG 2×», «PNG 4×» или «SVG» в левой панели. Кнопка **«Сохранить»** складывает весь проект (настройки + данные) в файл `.json`, **«Загрузить»** — возвращает к работе позже.

### 3. Что полезно знать сразу

- **Зум и панорама работают как в Figma.** Колесо мыши или pinch на трекпаде масштабируют; перемещение — с зажатым <kbd>Space</kbd> либо перетаскиванием средней кнопкой мыши. Кнопки `−` / `+` меняют масштаб на 10%, клик по проценту или `⟲` возвращает вид к исходному.
- **Ничего не загружается на сервер.** Разбор CSV, отрисовка и экспорт происходят локально в браузере.
- **Файл проекта самодостаточен.** В сохранённом `.json` лежат строки импортированного CSV, все настройки оформления и язык интерфейса — такой файл можно передать коллеге.
- **В текстах работают типографские токены.** Кнопки над полями вставляют `{br}` (перенос строки), `{nbsp}` (неразрывный пробел), `{shy}` (мягкий перенос), `{zwsp}` (место переноса нулевой ширины), `{nbhy}` (неразрывный дефис).
- **Учитесь на реальных ТЗ.** В [`Tasks/`](Tasks/) — 30 редакционных заданий с данными и описанием ожидаемого результата, см. [`Tasks/readme.md`](Tasks/readme.md).

## Возможности

**Данные**
- Импорт CSV с выбором разделителя полей (`,`, `;`, табуляция, `|`) и десятичного разделителя (`.` / `,`).
- Кнопка **Предпросмотр таблицы** показывает все строки и столбцы текущего набора. Длинные таблицы прокручиваются внутри окна, а заголовки остаются видны.
- В разделе **Данные → Файл CSV** кнопка **В плоскую таблицу…** превращает каждую ячейку значений в строку, а уровни заголовков — в отдельные поля. Исходная таблица и результат показываются сразу. Укажите число строк заголовков сверху и столбцов заголовков слева, затем нажмите **Загрузить плоскую таблицу**.
- Кнопка **Пример с миллиардерами** открывает [тестовый CSV журнала «Фантик»](Examples/billionaire-income-demo.csv) в окне **В плоскую таблицу**. Даты находятся в первом столбце, вымышленные доходы десяти персонажей — в остальных. Выберите одну строку и один столбец заголовков, чтобы получить 100 строк.
- Кнопка **Скачать CSV** в подразделе **Файл CSV** выгружает все строки и столбцы текущего набора, в том числе данные из открытого проекта. Файл сохраняется в UTF-8 с выбранными разделителями.
- Сопоставление столбцов с осями X, Y и рядом; отдельное поле подписи точки и обмен осей для точечной диаграммы.
- В поле **Пропуски в линии** можно разрывать линию на пустых ячейках или соединять соседние точки. Числовой ноль остаётся точкой на графике.
- В списке **Примеры** доступны **«Звёздные войны 1–3»**, **«Игра престолов 1–5»**, **«Инфляция в России»**, **«Торговый дефицит США»** и **«Ларри Эллисон»**. Примеры «Игры престолов» показывают рейтинг эпизодов, число голосов, связь между этими показателями, рейтинги по датам выхода и по сезонам. При запуске открываются **«Звёздные войны 1»**.

**Типы диаграмм**

| Код | Диаграмма |
|-----|-----------|
| `bar` / `barh` | Столбчатая с группировкой / брусковая с группировкой |
| `barStack` / `barhStack` | С накоплением |
| `barStackNorm` / `barhStackNorm` | Нормированная (100%) |
| `lollipop` / `lollipopH` | Леденцовая, вертикальная / горизонтальная |
| `line` | Линейный график |
| `lineStepBefore` / `lineStepAfter` | Ступенчатый (ступень до / после значения) |
| `area` | Площадная с накоплением |
| `point` | Точечная |
| `heatmap` | Тепловая карта |

**Фасеты**

В разделе **Данные → Сопоставление полей → Фасетирование** выберите режим. Для одного поля задайте количество столбцов и выравнивание последнего ряда в разделе **Фасеты** справа. Для двух полей выберите столбцы и строки матрицы. Порядок задаётся первым появлением значений в таблице. Для отсутствующих сочетаний сохраняются пустые фасеты с осями и сеткой.

Шкалы по умолчанию общие. Для каждой оси можно выбрать индивидуальный диапазон, задать расположение заголовка и подписей делений. В разделе **Текст** укажите формат, например `Сезон {value}`, или переименуйте отдельные фасеты. Оформление задаётся в **Надписи → Заголовок фасета** и **Отступы текстов**. Если места для графиков не осталось, увеличьте документ или уменьшите интервалы.

Для каждой оси можно выбрать **Подписи делений → По внешнему краю**. Vizdata поровну распределит освободившееся место между графиками и сохранит заданные интервалы. Если последний ряд неполный, у графиков над пустыми местами останутся нижние подписи. Заголовки фасетов выравниваются и переносятся по ширине области построения без учёта оси Y и её подписей.

**Макет документа**
- Ширина и высота файла в пикселях; поля диаграммы; отдельные отступы области построения; отступы каждого текстового блока (заголовок, легенда, комментарий, футер).
- Заливка и рамка зоны построения; фон холста за фреймом (только предпросмотр, в экспорт не попадает); модульная сетка документа с настраиваемым шагом.
- Заголовок, подзаголовок, заголовок легенды, заголовки осей, комментарий и футер (копирайт + источники) — у каждого выравнивание.

**Типографика**
- Комплект шрифтов редактора и локальные файлы из `Fonts/` (`.woff`, `.woff2`, `.ttf`, `.otf`) или из любой выбранной папки.
- Один шрифт и один цвет сразу для всех надписей — либо индивидуальные шрифт, кегль, насыщенность, курсив, цвет и интерлиньяж для каждого блока.
- **Экспорт → Встраивать шрифты в SVG** по умолчанию включено для шрифтов из комплекта редактора и выбранной папки. Отключите встраивание, чтобы уменьшить файл. Текст останется редактируемым, названия шрифтов сохранятся. Для точного отображения установите те же шрифты на компьютере, где открываете SVG. Браузер запоминает выбор. Предпросмотр и экспорт PNG не меняются.
- **Экспорт → Упростить SVG** по умолчанию выключено. Включите эту настройку, если при импорте в графический редактор диаграмма сдвигается или сетка теряет прозрачность. В файле будет один общий холст, а каждую строку текста можно будет редактировать отдельно. Встраивание шрифтов временно отключается. Когда вы выключите упрощение, прежняя настройка восстановится.

**Оси и формы**
- В разделе **Заголовок оси → Выравнивание** выберите положение заголовка. Для оси X доступны варианты слева, по центру и справа, для оси Y — сверху, по центру и снизу. Эти настройки действуют и для общих заголовков осей в фасетах.
- Расположение оси, линия оси, засечки, подписи засечек (отступ, пропуск категорий, временные отрезки и опорная дата, числовой шаг, ориентация), сетка, ручной диапазон мин/макс, отступ заголовка оси.
- Зазор между столбиками в процентах или пикселях либо фиксированная ширина; толщина линий, размер точек, прозрачность области, ножка и головка «леденца».
- Проекции точек на оси X и Y; концевые маркеры линий.

**Подписи значений**
- Положение для столбиков (у вершины снаружи/внутри, по центру, у основания), сдвиги в пикселях, маркер с необязательной обводкой.
- Числовой формат настраивается отдельно в разделах **Засечки и подписи** каждой числовой оси, **Подписи значений** и **Концевые подписи линий**. В каждом есть готовые варианты, ручной [формат D3](https://d3js.org/d3-format), поля для префикса и суффикса. Например, `,.2f` группирует разряды и показывает два десятичных знака, а `.1%` показывает долю в процентах.
- Для одного ряда в разделе **Концевые подписи линий** можно задать свой текст ряда или значения отдельно для каждого включённого конца. Пустое поле возвращает автоматический текст. У линии без отдельного поля ряда используется имя столбца значений. Для нескольких рядов меняйте имена и значения в исходной таблице.
- Для точечной: имя, ряд, X и Y отдельными строками, каждая со своим оформлением.

**Цвет**
- Цветовые схемы Vega или свои цвета для каждого ряда; заливка элементов и фон с прозрачностью. Палитра рядов по умолчанию — Observable 10.
- Тепловая карта: градиент по цветовой схеме или свой многоточечный градиент, привязанный к min/max данных, с легендой-градиентом (настраиваются длина и заголовок).
- Маркер легенды рисуется вектором (квадрат или круг) и задаётся в кеглях шрифта, поэтому превью, PNG и SVG совпадают.

**Шаблоны, экспорт, обмен**
- Встроенные шаблоны оформления («Стандартный», «Гротеск», «Антиква») и JSON-файлы из `templates/` (Golos, Public Types). Текущее оформление можно сохранить как шаблон, импортировать чужой или сбросить к значениям по умолчанию.
- Экспорт в PNG 2× / 4× и SVG; сохранение и загрузка проекта в `.json` вместе с данными.
- Свёрнутые и развёрнутые разделы панелей, выбранный язык и папка локальных шрифтов запоминаются в браузере.

## Структура репозитория

```
vizdata/
├── index.html                 # разметка редактора и подключение скриптов
├── css/editor.css              # стили редактора
├── js/editor.js                # отрисовка, состояние, контролы и экспорт
├── js/csv.js                   # CSV-парсер, независимый от состояния редактора
├── tests/                      # регрессионные проверки CSV (node --test)
├── i18n.js                     # словарь RU→EN и переключение языка
├── vizdata.svg
├── Examples/                   # примеры CSV
├── CSV/                        # дополнительные таблицы
├── Tasks/                      # 30 редакционных ТЗ (tz.md + data.csv)
├── templates/                  # шаблоны оформления + манифест
├── Fonts/                      # локальные шрифты + fonts-manifest.js
├── gen-examples-csv.mjs        # пересоздать Examples/
├── gen-tasks-examples.mjs      # пересоздать задания
├── gen-fonts-manifest.py|.mjs  # пересканировать Fonts/ → fonts-manifest.js, fonts.json
└── gen-templates-manifest.py|.mjs  # пересканировать templates/ → manifest.json, templates-manifest.js
```

| Папка | Содержимое |
|-------|------------|
| [`Examples/`](Examples/) | Готовые CSV: месяцы, категории, несколько рядов, точки, матрица теплокарты |
| [`Tasks/`](Tasks/) | 30 заданий — 01–20 на русском, 21–30 на английском, см. [каталог](Tasks/readme.md) |
| [`templates/`](templates/) | Шаблоны для выпадающего списка «Шаблон оформления» |
| [`Fonts/`](Fonts/) | Собственные файлы шрифтов, подключаются автоматически через манифест |

## Как добавить шрифты и шаблоны

Выполняйте команды проекта из папки `vizdata/`.

Приложение не может само прочитать содержимое папки, поэтому обе папки описаны сгенерированными манифестами.

```bash
# после копирования файлов шрифтов в Fonts/
python3 gen-fonts-manifest.py        # или: node gen-fonts-manifest.mjs

# после добавления *.json в templates/
python3 gen-templates-manifest.py    # или: node gen-templates-manifest.mjs
```

Затем обновите страницу с очисткой кэша (<kbd>Cmd/Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>). Node-скриптам нужен **Node.js 18+**; они нужны только для генерации файлов, самому редактору устанавливать ничего не требуется.

Чтобы выбрать свой шаблон при первом открытии редактора и при сбросе оформления, добавьте `"default": true` в корень его JSON и пересоздайте манифест шаблонов. Достаточно пометить один шаблон. «Стандартный» доступен в списке встроенных шаблонов.

Примеры данных и задания пересоздаются так же:

```bash
node gen-examples-csv.mjs      # → Examples/
node gen-tasks-examples.mjs    # → Examples/Tasks/ (готовый набор лежит в Tasks/)
```

В левой панели **Текст → Числовой формат** можно независимо настроить разделители
дробной части и разрядов для осей и подписей значений. Доступны отсутствие разделителя,
обычный, неразрывный и узкий неразрывный пробелы, запятая и точка. Концевые подписи используют разделители подписей значений.
Режим «Авто» следует настройке **Данные → Локаль данных**. Для английской локали (США)
примеры оформления — `12,345.67` и `12/08/2026`, для русской — `12 345,67` и `08.12.2026`.
Локаль определяет чтение десятичных чисел и дат в CSV. Даты ISO поддерживаются в обеих локалях.
Начальная локаль стартовой диаграммы соответствует языку интерфейса. Её можно менять отдельно, и выбранная локаль сохраняется в JSON проекта.
Числовые категории столбчатых и леденцовых диаграмм размещаются равномерно в порядке данных;
настройки зазоров работают и для годов. У линейных, площадных и точечных диаграмм
числовые координаты сохраняют непрерывную шкалу.

## Проверки при разработке

Запустите `node --test` (Node.js 18+) для проверки импорта CSV, числовых категорий, толщины столбцов, формата чисел и совместимости проектов. Установка зависимостей не нужна.
Стили находятся в `css/editor.css`, логика редактора — в `js/editor.js`.
`js/csv.js` предоставляет `CsvParser.create({ read, translate })`: редактор передаёт
функцию чтения Vega и переводчик, затем текущие настройки CSV в `parse(text, options)`.
При ошибке чтения Vega парсер использует встроенный обработчик.
Скрипты `csv.js`, `Examples/star-wars-project.js` и `Examples/extra-projects.js` подключаются перед `editor.js`.
После редактирования `Tasks/projects/star-wars.json` выполните `node gen-starter-project.mjs`, чтобы обновить встроенный проект для открытия через `file://`.
Пути к шрифтам и шаблонам по-прежнему отсчитываются от `index.html`.

## Публикация своей копии на GitHub Pages

1. Отправьте репозиторий на GitHub.
2. **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Ветка `main`, папка `/ (root)`.

`index.html` должен остаться в папке `vizdata/`, чтобы продолжали работать относительные пути `./Fonts/`, `./templates/`, `./i18n.js`.

## Технологии

- [Vega 5](https://vega.github.io/vega/), [Vega-Lite 5](https://vega.github.io/vega-lite/) и [Vega-Embed 6](https://github.com/vega/vega-embed) подключаются из `vendor/`.
- Редактор загружает подключаемые шрифты из `assets/webfonts/` по мере использования.
- Ни фреймворка, ни сборщика, ни зависимостей: один HTML-файл и статические ресурсы рядом.

## Лицензия и обратная связь

[MIT License](LICENSE). Автор: **Алексей Новичков**. Текущая версия: **0.1.9** (beta).

Источники и лицензии шрифтов перечислены в [assets/webfonts/](assets/webfonts/). Для файлов в `Fonts/` действуют их собственные лицензии.

Issues и pull requests приветствуются: баги импорта CSV, идеи новых типов графиков, улучшения вёрстки документа.


## Axis intervals / Разбиение осей

Tick labels, ticks and grid lines share the same positions. Category axes show all
values by default; “Labels to skip” = 1 shows every other value. Continuous time
axes use 5 intervals (6 ticks), anchored at the latest date by default. Dates
without a time use whole-day steps, rounding the span outward; the first date can
be selected as the anchor instead. Numeric axes use 5 intervals with an integer
step selected from multiples of 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10 by powers
of ten (fractional steps are skipped); automatic bounds
are multiples of that step and cover all data. An explicit step can be fractional. Manual
numeric bounds take priority. An empty step restores automatic calculation.
Normalized bar charts express the tick step in percentage points. Bars, lollipops
and heatmaps retain category axes, including numeric and date category names.

Each axis has a **Ticks and labels** group with tick marks, label visibility,
spacing and orientation. Set the tick label typography in **Text styles**.
**Tick label alignment** defaults to **Auto**. Choose **Left**, **Center** or
**Right** for each axis. Horizontal labels on Y share a column as wide as the
longest visible label. On X, each label aligns to its own tick. These settings
also apply to facets.
When the X or Y axis contains dates,
the same group offers presets and a custom date and time format such as
`%-d %b %Y`. The axis title and tick-label visibility persist when a CSV is reloaded.

**Custom tick positions** uses the same positions for ticks, labels and grid
lines. For a numeric axis, enter values such as `0; 12.5; 25`. For a time axis,
enter dates or a range with a step, such as `12/01/2026 .. 12/31/2026 / 7d`
for English (US), or `01.12.2026 .. 31.12.2026 / 7d` for Russian. The time
axis also has separate scale start and end fields. Use the data locale or ISO.
Time without an offset is interpreted in UTC.

Each axis has a **Reference lines** group for minimum, maximum, mean, median
and zero. Set the opacity of the solid black lines and choose whether to show
labels on the left or right, above, below, or to the side. The **Text styles**
section has separate typography for reference labels on X and Y.
The zero line is labeled `0`. Dates support the four
statistics. On 100% stacked charts, statistics use the displayed segment shares.
On numeric axes, **Add reference line** accepts a value and an optional label.
An empty label displays the formatted value. Enter percentages as percentage
points. Automatic numeric bounds expand to include the lines.
Only reference lines within the displayed range are drawn.

Подписи, засечки и линии сетки используют общие позиции. Категориальная ось по
умолчанию показывает все значения; пропуск 1 означает показ через одно значение.
Временная ось делится на 5 отрезков (6 отметок) с опорой на последнюю дату; можно
выбрать первую дату и другое число отрезков. Для дат без времени шаг округляется
вверх до целых дней, свободная граница шкалы расширяется. Числовая ось делится на
5 отрезков с удобным целым шагом: множители 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10
умножаются на степени десяти; дробные шаги пропускаются. Допускаются, например,
15, 150, 1500, а также 60, 600, 6000. Максимум 290 даёт шкалу 0–300 с шагом 60.
Автоматические границы кратны шагу и охватывают все данные. Например, максимум
101 даёт шкалу 0–125 с шагом 25, а максимум 1002 — шкалу 0–1250 с шагом 250.
Вручную можно задать и дробный шаг.
Ручные границы числовой оси приоритетны. Пустое поле шага возвращает автоматический
расчёт. На нормированных диаграммах шаг указывается в процентных пунктах.
Столбчатые, леденцовые диаграммы и теплокарты сохраняют категориальные оси,
включая названия категорий в виде чисел и дат.

В подразделе **Засечки и подписи** каждой оси собраны настройки отметок,
видимости подписей, отступа и ориентации. Шрифт и цвет подписей задаются
в разделе **Надписи**. В поле **Выравнивание подписей** по умолчанию выбрано
**Авто**. Для каждой оси можно выбрать **По левому краю**, **По центру** или
**По правому краю**. На оси Y горизонтальные подписи выравниваются в колонке
по ширине самой длинной видимой подписи. На оси X каждая подпись выравнивается
относительно своей засечки. Настройки действуют и в фасетах.

Если на оси X или Y выбраны
даты, там же доступны готовые форматы и свой шаблон записи, например `%-d %b %Y`.
Перезагрузка CSV сохраняет видимость заголовка оси и подписей засечек.
Кнопка **Вернуть имена столбцов** подставляет в заголовки имена столбцов,
которые сейчас показаны на осях X и Y.
При переходе на горизонтальную диаграмму и обратно заголовки X и Y меняются
местами вместе с данными. Введённый текст сохраняется.

Поле **Ручные отметки** задаёт общие позиции засечек, подписей и сетки.
Числа и даты разделяйте новой строкой или точкой с запятой, например `0; 12,5; 25`.
Для ряда дат с шагом используйте `01.12.2026 .. 31.12.2026 / 7d` в русской локали
или `12/01/2026 .. 12/31/2026 / 7d` в английской (США). Даты в полях **Начало шкалы**
и **Конец шкалы** можно записать в выбранной локали или в формате ISO.
Время без указанного часового пояса считается UTC.

В подразделе **Опорные линии** можно включить минимум, максимум, среднее, медиану
и ноль. Прозрачность сплошных чёрных линий, видимость и положение подписей
задаются отдельно для X и Y. Для вертикальных линий укажите сторону и высоту
подписи. Для горизонтальных выберите конец линии и положение относительно
него. Шрифт и цвет подписей линий настраиваются отдельно для каждой оси
в разделе **Надписи**.
Все подписи используют выбранное положение относительно своих линий, поэтому
при близких значениях текст может перекрываться.
У нулевой линии подпись `0`. На временной оси доступны
четыре статистики. На диаграммах с накоплением 100% статистики рассчитываются
по долям сегментов. Линии рисуются в пределах видимого диапазона оси.
На числовой оси кнопка **Добавить опорную линию** создаёт линию на заданном
значении. При пустой подписи выводится число в формате оси. На нормированных
диаграммах вводите значения в процентных пунктах. Автоматический диапазон
числовой оси расширяется до добавленных линий.
При переходе на горизонтальную диаграмму и обратно опорные линии переходят
вместе с осью значений, сохраняя значения, подписи и их оформление.

## Кто попал в рейтинг журнала «Фантик»

| Миллиардер | На чём заработал |
|---|---|
| Вера Прокрастинова | Продаёт подписку на завтра. В апреле получила ноль и отложила выставление счетов до мая. |
| Семён Очередин | Нанимает людей стоять в очередях за клиентов. Доход вырос со 111 до 222 млн фантиков, пока очередь дошла до кассы. |
| Нина Шуршалкина | Сдаёт пузырчатую плёнку с оплатой за каждый хлопок. Доход прибавляет по 12,5 млн в месяц. |
| Лев Облачников | Сдаёт в аренду облачную тень. В августе заработал 81 млн, пока светило солнце. |
| Ада Скобочкина | Продаёт закрывающие скобки как услугу. На вопрос о доходе всегда отвечает «42». |
| Фёдор Носочкин | Воссоединяет одинокие носки. Оплата только за пару, поэтому в отчёте все числа чётные. |
| Алиса Крошкина | Продаёт пылесосы для крошек от печенья. В марте выручила 3,14 млн на акции ко Дню числа π. |
| Борис Тишин | Продаёт тишину по подписке. В феврале сработал пробный период и доход составил ноль. |
| Рита Копипастова | Продаёт копии копий. Каждую строку отчёта копирует в следующий месяц. |
| Григорий Согласов | Сдаёт в аренду кнопку «Принять всё». В октябре кнопка принесла 120 млн фантиков. |
