# Vizdata — Practice assignments / Учебные задания

[English](#english) · [Русский](#русский)

## English

[Local editor](../index.html) · [Download all 17 assignments (ZIP)](Level%201.zip) · [Editor guide](../README.md#english) · [Practice with answers](../help/index.html#en/practice)

[Quick start](#quick-start) · [Assignment catalog](#assignment-catalog) · [Loading a CSV](#loading-a-csv) · [Mapping fields](#mapping-fields) · [Choosing a chart](#choosing-a-chart) · [Styling a chart](#styling-a-chart) · [Saving and exporting](#saving-and-exporting) · [Troubleshooting](#troubleshooting)

### Quick start

The briefs and CSV files are in Russian. The instructions below use English menu labels and keep the original column names so you can match them to the menus.

The **Author** role is enough for the first assignment. Choose **Information designer** to see all the settings used in these exercises. If you have already closed the welcome dialog, change your role above **Charts**.

1. Start with [assignment 01](Level%201/01%20Круассаны%20для%20будильников/technical_brief.docx). Compare how many croissants the alarm clocks received each day of the week.
2. On a computer, open [`index.html`](../index.html) from your copy of Vizdata and select **ENG** for the English interface. Phones and narrow browser windows show only a preview.
3. Under **Charts → Chart type**, choose **Column**. Select **Data → Load CSV** and open [data.csv](Level%201/01%20Круассаны%20для%20будильников/data.csv). Check that the table has two columns, then click **Apply**.
4. Open **Data → Field mapping**. Select `День` (day) for X and `Круассаны` (croissants) for Y. You should see seven columns. Friday (`Пятница`) is the highest at 26 and Sunday (`Воскресенье`) is the lowest at 7.
5. Check **Style template** on the right. Under **Text**, replace the sample text and add the source from the brief.
6. Select **Project → Save** to continue later and **Export → PNG 2×** to download an image.

### Assignment catalog

[Level 1](Level%201/) contains exercises with fictional data. If you downloaded the ZIP, extract it first. Each folder contains a `technical_brief.docx` with a question and assessment criteria. Choose a chart type based on the question. Use the `data.csv` in the same folder.

| No. | Assignment folder | What to show |
|---|---|---|
| 01 | [Croissants for alarm clocks](Level%201/01%20Круассаны%20для%20будильников/) | Number of croissants handed out each day of the week |
| 02 | [Waiting in line for invisible umbrellas](Level%201/02%20Очередь%20за%20невидимыми%20зонтиками/) | Length of the line in each department |
| 03 | [Applause for kettles](Level%201/03%20Аплодисменты%20чайникам/) | How long the applause lasted each month |
| 04 | [Floor space under the Flying Department’s rugs](Level%201/04%20Площадь%20под%20ковром%20летучего%20отдела/) | Growth in the total area covered by three rugs |
| 05 | [Cookies for meetings without an agenda](Level%201/05%20Печенье%20для%20совещаний%20без%20повестки/) | Number and types of cookies at different meetings |
| 06 | [The paper clip parade](Level%201/06%20Парад%20канцелярских%20скрепок/) | Scores for each event |
| 07 | [Sleepy elevators](Level%201/07%20Сонливость%20лифтов/) | How the sleepiness index changes from hour to hour |
| 08 | [Jam for printers](Level%201/08%20Варенье%20для%20принтеров/) | Total jam consumption each week and the contribution of each flavor |
| 09 | [A census of household cacti working as consultants](Level%201/09%20Перепись%20домашних%20кактусов-консультантов/) | Number of cacti in each specialty |
| 10 | [Music for jubilant calculators](Level%201/10%20Музыка%20для%20ликующих%20калькуляторов/) | Daily play counts for two pieces of music |
| 11 | [Stools complaining about drafts](Level%201/11%20Жалобы%20табуреток%20на%20сквозняк/) | Number of complaints in each room |
| 12 | [A growing pile of empty promises](Level%201/12%20Накопление%20воздушных%20обещаний/) | Number and types of promises each quarter |
| 13 | [Socks in search of a match](Level%201/13%20Носки%20в%20поисках%20пары/) | Number of pairs of each color |
| 14 | [How pompous are museum labels?](Level%201/14%20Уровень%20пафоса%20музейных%20табличек/) | How the index changes from one gallery to the next |
| 15 | [Budget for an expedition to discover what a button means](Level%201/15%20Бюджет%20экспедиции%20за%20смыслом%20кнопки/) | Spending at each stage, broken down by expense category |
| 16 | [The popularity of lectures on square bubbles](Level%201/16%20Популярность%20лекций%20о%20квадратных%20пузырях/) | Number of people attending each week |
| 17 | [The archive of solemn sighs](Level%201/17%20Архив%20торжественных%20вздохов/) | Total sighs each month and what prompted them |

To explore a finished chart, download a project and open it with **Project → Load**. The [projects](projects/) folder contains [Star Wars ratings](projects/star-wars.json) and two charts of English Channel crossings, one with the [original styling](projects/channel-crossings-area.json) and one [using the Golos font](projects/channel-crossings-area-Golos.json).

### Finding your way around the editor

**Left panel**

- **Charts** lets you choose a chart type. The **Information designer** role also gives you access to **Examples**.
- **Data** lets you load a CSV, edit it in **Table** and map columns to fields.
- **Text** contains the title, subtitle, axis titles, comment and sources.
- **Export** downloads the finished chart as **PNG 2×**, **PNG 4×** or **SVG**.
- **Project** saves and loads a `.json` project file.

**Center**

The chart appears here. Use **−** and **+** to zoom, **Reset to 100%** to return to the original zoom level and **Fit to Screen** to see the entire document. To pan, hold down the space bar and drag or drag with the middle mouse button. Zooming leaves the export dimensions unchanged.

**Right panel**

Choose the [chart style](#styling-a-chart), document size, margins, spacing and chart-specific settings. The available controls depend on your role and chart type.

### Loading a CSV

1. Choose **Data → Load CSV** and select `data.csv` in the assignment folder. If **Table** is already open, click **Load CSV…** there.
2. **Before editing any cells**, check the headers and a few values. If an entire row appears in one column, go to **Source format** and select **Field delimiter → Comma (,)** for the Level 1 assignments.
3. Recognized numbers align to the right. If decimal numbers stay on the left, check **Decimal separator**. Choose **Period (1.25)** for `1.25` and **Comma (1,25)** for `1,25`.
4. Click **Apply**. The file name, row count and separators appear below **Table**.

After you click **Apply**, the table editor hides **Source format**. If you have edited any cells, save the changes with **Data → Table → Download CSV**. To correct the import settings, select **Data → Load CSV** again and reopen the original file.

Your browser processes the CSV locally. Level 1 files use UTF-8 and commas between columns. The [examples for 22 chart types](../Examples/README.md#english) use semicolons between columns and commas as decimal separators. **Data → Data locale** controls how the editor displays numbers and dates. You can choose **Russian (Russia)** or **English (US)** while keeping the interface in English.

To import from a spreadsheet, copy the data with the headers and select **Data → Table → Paste from clipboard**. **Download CSV** saves your edited draft. **Cancel** closes the window and leaves the chart unchanged.

### Mapping fields

After loading a CSV, open **Data → Field mapping**. The X axis is always horizontal and the Y axis is vertical. Assign each column to the axis that should display it.

| Chart type | Horizontal X axis | Vertical Y axis |
| --- | --- | --- |
| Any column chart or vertical lollipop | Category | Value |
| Any bar chart or horizontal lollipop | Value | Category |

For multiple series, choose a grouped or stacked chart. Set **Series (color)** to the column containing the group names. The plain **Column** and **Bar** charts hide this field. Scatter plots also let you set **Point label (name)**.

#### Two columns in assignment 01

```text
День,Круассаны
Понедельник,12
Вторник,17
Среда,15
```

For **Column**, select these two fields.

- **X axis / category** — `День` (day).
- **Y axis / value** — `Круассаны` (croissants).

For **Bar** with the same table, set **X axis / value** to `Круассаны` and **Y axis / category** to `День`. Bar length shows the number of croissants. The days of the week run down the vertical axis.

#### Three columns in assignment 15

```text
Этап,Статья,Расходы
Подготовка,Чай,12
Подготовка,Карты,8
Подготовка,Запасные кнопки,5
```

For **Stacked column**, select these three fields.

- **X axis / category** — `Этап` (stage).
- **Y axis / value** — `Расходы` (expenses).
- **Series (color)** — `Статья` (expense category).

The three segments for `Подготовка` (preparation) should add up to 25. For assignment 12, use `Квартал` (quarter) for X, `Обещания` (promises) for Y and `Тип обещания` (type of promise) for the series.

### Choosing a chart

If you are unsure which chart to use, open **Charts → Help me choose**. Select the table structure and the question from the brief. **All charts** opens the gallery. If you already know which type you need, select it under **Chart type**.

| What to show | Chart type |
|---|---|
| Compare one value per category | Column, Bar |
| Compare several series in each category | Grouped column, Grouped bar |
| Compare many values on a common scale | Lollipop horizontal, Lollipop vertical |
| Show a total and its parts | Stacked column, Stacked bar |
| Compare shares within each category where the total is 100% | 100% stacked column, 100% stacked bar |
| Compare targets with actual results in each category | Horizontal bullet, Vertical bullet |
| Show the difference between two measurements | Horizontal dumbbell, Vertical dumbbell |
| Track change over time | Line |
| Show when a rate or level changes | Step line (before), Step line (after) |
| Track a total over time and show how each series contributes | Stacked area |
| Explore the relationship between two variables | Scatter |
| Show a third variable through circle area | Bubble |
| Compare values at the intersections of two categories | Heatmap |
| Group individual observations into bins to show their distribution | Histogram |

**For a time series**, keep days and months in chronological order. If the table has gaps, check **Missing line values**. A zero and an empty cell have different meanings.

**To compare two series** in a bullet or dumbbell chart, specify how the table stores them. For a table with columns `Отдел` (department), `План` (target) and `Факт` (actual), select **In separate columns** and choose `План` and `Факт`. If a single column contains the series names, select **In one column** and choose two values from that column.

**For a heatmap** using assignment 04, set **X axis / columns** to `Месяц` (month), **Y axis / rows** to `Ковер` (rug) and **Value (color)** to `Метры` (area in square meters). This lets you compare individual rugs. To compare the total area each month, try a stacked chart.

**For a bubble chart**, set X and Y, then choose a column of positive values for **Size (circle area)**. A histogram needs just one numeric field, **Observation column**. If the table already gives counts by category, use a column chart.

### Styling a chart

Open **Style template** in the right panel. The available templates vary by edition. If you need a branded design, open the editor from the corresponding package and check the selected template. Switching templates can change the document size.

Under **Text** on the left, give the chart a title and specify the time period and units in the subtitle. Check **X axis title** and **Y axis title**. Copy the source from the brief into **Footer sources**. Remove any remaining captions from the original example that no longer apply.

| Right panel section | What to check |
|---|---|
| **Size** | Document width and height in pixels |
| **Text styles** | Fonts, text size and color |
| **X axis**, **Y axis** | Range, grid, label placement and readability |
| **Fill and palette** | Chart colors and how easily you can tell series apart |
| **Value labels** | Which numbers appear on the chart |
| **Legend** | Visibility of legends and titles, marker shape and size. On a bubble chart, the two legends are 20 px apart by default. |
| **Shapes** | Gap between heatmap cells and corner radius. Both default to 0 px. |
| **Legend → Scale legend** | Gradient width and placement of the values at either end of the heatmap scale |
| **Color scale** | Heatmap colors and transition points |

In assignment 15, turn on **Legend → Show legend**, then **Legend title**. Enter `Статьи расходов` (expense categories). To restore the original name `Статья`, click **↺ Reset to column name**. Turning off just the title keeps the expense categories visible.

On a bubble chart, you can separately enable, edit or reset the **Size legend title**. Use **Text styles → Legend title** to set the font and color for both titles. Use **Text styles → Legend text** for the labels. [More about legends](../README.md#legend)

### Saving and exporting

**Project → Save** downloads a JSON file with the imported table and chart settings. Give it a name such as `01_bar_croissants.json`. To resume, choose **Project → Load** and open that JSON file. Use the same editor package if you need the same fonts and palettes.

In **Information designer** mode, **Style template → Save** on the right creates a separate JSON file containing the styling only. To apply it to another chart, select **Style template → Import…**. You can also import templates in **Data journalist** mode.

#### Before exporting

- The chart answers the question in `technical_brief.docx`.
- X and Y are mapped correctly. If there are multiple series, you have specified their names. Values match the table and dates appear in order.
- The title, axis labels and units are clear. A legend identifies the series when you use several colors.
- All labels fit without overlapping.

#### Choosing an export format

| Button under Export | When to use it | Output for a 640 × 640 px document |
|---|---|---|
| **PNG 2×** | For a presentation, document or assignment submission | 1280 × 1280 px |
| **PNG 4×** | For a large illustration with fine detail | 2560 × 2560 px |
| **SVG** | To edit text and shapes in a vector graphics editor | 640 × 640 px vector chart |

Standard SVG exports embed fonts by default. For Figma, Illustrator or Inkscape, you can enable **Simplify SVG**. Text stays editable, and you will need to install the fonts on your computer.

Use the same base name for your project and exports, such as `15_stacked_budget.json`, `15_stacked_budget.svg` and `15_stacked_budget.png`. Open the downloaded file and check the labels and font.

### Troubleshooting

| Problem | What to check |
|---|---|
| The project showcase opens instead of the editor | Open the [editor](../index.html) one level above the `Tasks` folder. Use `vizdata/index.html` in the source repository or `index.html` in the standalone editor package. |
| The table loads as a single column or the editor reads numbers as text | Check **Field delimiter** and **Decimal separator** when [loading the CSV](#loading-a-csv). If you already clicked **Apply**, reopen the file with **Data → Load CSV**. |
| Values and categories are reversed | Check the [field mapping](#mapping-fields). Values go on X for a bar chart and Y for a column chart. |
| Each category has a different color | For a single series, set **Series (color)** to **— none —**. For columns or bars, you can also choose **Column** or **Bar** directly. |
| Long names do not fit | Try a bar chart, make the document wider or change the label angle in the axis settings. |
| The data is missing after loading a JSON file | Check that you saved the file with **Project → Save**. Templates contain styling only. |
| You need a PDF | Insert the PNG or SVG into a document or presentation and save it as a PDF. The editor has no direct PDF export. |

[Back to quick start](#quick-start) · [All assignments](#assignment-catalog) · [Examples with field mappings](../Examples/README.md#english) · [Русский](#русский)

---

## Русский

[Локальный редактор](../index.html) · [Скачать 17 заданий одним архивом](Level%201.zip) · [Руководство по редактору](../README.md#русский) · [Практикум с ответами](../help/index.html#ru/practice)

[Быстрый старт](#быстрый-старт) · [Каталог](#каталог-заданий) · [Загрузка CSV](#как-загрузить-csv) · [Сопоставление полей](#как-сопоставить-поля) · [Выбор диаграммы](#как-выбрать-диаграмму) · [Оформление](#как-оформить-график) · [Сохранение и экспорт](#сохранение-и-экспорт) · [Частые ошибки](#частые-ошибки)

### Быстрый старт

Для первого задания достаточно роли **Автор**. Чтобы видеть все настройки из упражнений, выберите **Информационный дизайнер**. Если окно приветствия уже закрыто, смените роль над разделом **Диаграммы**.

1. Начните с [задания 01](Level%201/01%20Круассаны%20для%20будильников/technical_brief.docx). Нужно сравнить, сколько круассанов получили будильники в разные дни недели.
2. На компьютере откройте [`index.html`](../index.html) из своего комплекта и нажмите **RUS** для русского интерфейса. На телефоне и в узком окне браузера доступен только предварительный просмотр.
3. Откройте **Диаграммы → Вид графика** и выберите **Столбчатая**. Нажмите **Данные → Загрузить CSV** и откройте [data.csv](Level%201/01%20Круассаны%20для%20будильников/data.csv). Проверьте, что в таблице два столбца, и нажмите **Применить**.
4. Откройте **Данные → Сопоставление полей** и выберите по X `День`, по Y `Круассаны`. Проверьте, что получилось семь столбцов. Самый высокий соответствует пятнице (26), самый низкий — воскресенью (7).
5. Проверьте **Шаблон оформления** справа, замените текст исходного примера в разделе **Текст** и добавьте источник из задания.
6. Нажмите **Проект → Сохранить**, чтобы продолжить работу позже, и **Экспорт → PNG 2×**, чтобы получить картинку.

### Каталог заданий

В [Level 1](Level%201/) собраны учебные задачи с вымышленными данными. Если скачали архив, сначала распакуйте его. В каждой папке откройте `technical_brief.docx` с вопросом и критериями проверки. По этому вопросу выберите тип диаграммы. Данные для неё лежат рядом в `data.csv`.

| № | Папка с заданием | Что показать |
|---|---|---|
| 01 | [Круассаны для будильников](Level%201/01%20Круассаны%20для%20будильников/) | Выдача круассанов по дням недели |
| 02 | [Очередь за невидимыми зонтиками](Level%201/02%20Очередь%20за%20невидимыми%20зонтиками/) | Длина очереди в каждом отделе |
| 03 | [Аплодисменты чайникам](Level%201/03%20Аплодисменты%20чайникам/) | Продолжительность аплодисментов по месяцам |
| 04 | [Площадь под ковром летучего отдела](Level%201/04%20Площадь%20под%20ковром%20летучего%20отдела/) | Рост общей площади трёх ковров |
| 05 | [Печенье для совещаний без повестки](Level%201/05%20Печенье%20для%20совещаний%20без%20повестки/) | Количество и виды печенья на разных совещаниях |
| 06 | [Парад канцелярских скрепок](Level%201/06%20Парад%20канцелярских%20скрепок/) | Баллы за каждую дисциплину |
| 07 | [Сонливость лифтов](Level%201/07%20Сонливость%20лифтов/) | Изменение индекса сонливости по часам |
| 08 | [Варенье для принтеров](Level%201/08%20Варенье%20для%20принтеров/) | Общий расход варенья по неделям и вклад каждого вкуса |
| 09 | [Перепись домашних кактусов-консультантов](Level%201/09%20Перепись%20домашних%20кактусов-консультантов/) | Число кактусов каждой специализации |
| 10 | [Музыка для ликующих калькуляторов](Level%201/10%20Музыка%20для%20ликующих%20калькуляторов/) | Число прослушиваний двух композиций по дням |
| 11 | [Жалобы табуреток на сквозняк](Level%201/11%20Жалобы%20табуреток%20на%20сквозняк/) | Число жалоб в каждой комнате |
| 12 | [Накопление воздушных обещаний](Level%201/12%20Накопление%20воздушных%20обещаний/) | Количество и типы обещаний по кварталам |
| 13 | [Носки в поисках пары](Level%201/13%20Носки%20в%20поисках%20пары/) | Число пар каждого цвета |
| 14 | [Уровень пафоса музейных табличек](Level%201/14%20Уровень%20пафоса%20музейных%20табличек/) | Изменение индекса от зала к залу |
| 15 | [Бюджет экспедиции за смыслом кнопки](Level%201/15%20Бюджет%20экспедиции%20за%20смыслом%20кнопки/) | Расходы на каждом этапе и вклад каждой статьи |
| 16 | [Популярность лекций о квадратных пузырях](Level%201/16%20Популярность%20лекций%20о%20квадратных%20пузырях/) | Число слушателей по неделям |
| 17 | [Архив торжественных вздохов](Level%201/17%20Архив%20торжественных%20вздохов/) | Общее число вздохов по месяцам и их причины |

Чтобы изучить готовую диаграмму, скачайте один из проектов и откройте его через **Проект → Загрузить**. В папке [projects](projects/) есть [рейтинги «Звёздных войн»](projects/star-wars.json) и два варианта графика о пересечениях Ла-Манша [в исходном оформлении](projects/channel-crossings-area.json) и [со шрифтом Golos](projects/channel-crossings-area-Golos.json).

### Как устроен интерфейс

**Левая панель**

- **Диаграммы** — выбор вида графика. В роли **Информационный дизайнер** здесь также доступен список **Примеры**.
- **Данные** — загрузка CSV, правка данных в окне **Таблица** и сопоставление столбцов.
- **Текст** — заголовок, подзаголовок, названия осей, комментарий и источники.
- **Экспорт** — сохранение готовой визуализации в **PNG 2×**, **PNG 4×** или **SVG**.
- **Проект** — сохранение и загрузка проекта в формате `.json`.

**Центр экрана**

Здесь видна диаграмма. Кнопки **−** и **+** меняют масштаб просмотра, **Сбросить до 100%** возвращает исходный масштаб, а **Вписать в экран** показывает документ целиком. Чтобы переместить холст, перетащите его с зажатым пробелом или средней кнопкой мыши. Масштаб просмотра не влияет на размеры экспортируемого изображения.

**Правая панель**

Здесь выбирают [оформление](#как-оформить-график), размер документа, поля, отступы и параметры конкретной диаграммы. Набор настроек зависит от роли и вида графика.

### Как загрузить CSV

1. Нажмите **Данные → Загрузить CSV** и выберите `data.csv` из папки задания. Если окно **Таблица** уже открыто, нажмите в нём **Загрузить CSV…**.
2. **До правки ячеек** проверьте заголовки и несколько значений. Если вся строка попала в один столбец, в блоке **Формат исходных данных** выберите **Разделитель полей → Запятая (,)** для заданий `Level 1`.
3. Распознанные числа выровнены вправо. Если дробные числа остались слева, проверьте **Десятичный знак**. Для `1.25` выберите **Точка (1.25)**, для `1,25` — **Запятая (1,25)**.
4. Нажмите **Применить**. Под кнопкой **Таблица** появятся имя файла, число строк и разделители.

После нажатия **Применить** в окне таблицы скрывается блок **Формат исходных данных**. Если вы уже успели внести правки, сохраните их через **Данные → Таблица → Скачать CSV**. Чтобы исправить параметры импорта, снова нажмите **Данные → Загрузить CSV** и выберите исходный файл.

CSV обрабатывается в браузере. В заданиях `Level 1` используется UTF-8 с запятыми между столбцами. В [примерах для 22 типов диаграмм](../Examples/README.md#русский) между столбцами стоит точка с запятой, а в дробных числах — запятая. В разделе **Данные → Локаль данных** выберите **Русская (Россия)** или **Английская (США)** для отображения чисел и дат. Язык интерфейса при этом сохранится.

Если вы работаете в электронной таблице, скопируйте данные вместе с заголовками и нажмите **Данные → Таблица → Вставить из буфера**. Кнопка **Скачать CSV** сохраняет черновик с исправлениями, а **Отмена** закрывает окно без изменения диаграммы.

### Как сопоставить поля

После загрузки CSV откройте **Данные → Сопоставление полей**. В редакторе ось X всегда горизонтальная, ось Y — вертикальная. Выбирайте столбцы по тому, что показывает каждая ось.

| Вид диаграммы | Ось X по горизонтали | Ось Y по вертикали |
| --- | --- | --- |
| Любая столбчатая или вертикальная леденцовая | Категория | Значение |
| Любая брусковая или горизонтальная леденцовая | Значение | Категория |

Для нескольких рядов выберите диаграмму с группировкой или накоплением и укажите столбец с названиями групп в поле **Ряд / серия (цвет)**. У простых диаграмм **Столбчатая** и **Брусковая** это поле скрыто. Для точечной диаграммы можно также указать **Подпись точки (имя)**.

#### Два столбца в задании 01

```text
День,Круассаны
Понедельник,12
Вторник,17
Среда,15
```

Для вида графика **Столбчатая** выберите два поля.

- **Ось X / категория** — `День`.
- **Ось Y / значение** — `Круассаны`.

Для вида графика **Брусковая** по той же таблице выберите `Круассаны` в поле **Ось X / значение** и `День` в поле **Ось Y / категория**. Длина бруска покажет число круассанов, а названия дней будут идти по вертикали.

#### Три столбца в задании 15

```text
Этап,Статья,Расходы
Подготовка,Чай,12
Подготовка,Карты,8
Подготовка,Запасные кнопки,5
```

Для вида графика **Столбчатая с накоплением** выберите три поля.

- **Ось X / категория** — `Этап`.
- **Ось Y / значение** — `Расходы`.
- **Ряд / серия (цвет)** — `Статья`.

Для этапа «Подготовка» сумма трёх частей столбца составит 25. В задании 12 аналогично укажите `Квартал` по X, `Обещания` по Y и `Тип обещания` в качестве ряда.

### Как выбрать диаграмму

Если сомневаетесь, откройте **Диаграммы → Помощь с выбором**. Укажите структуру таблицы и вопрос из задания. Кнопка **Все диаграммы** открывает галерею. Если тип уже известен, найдите его в списке **Вид графика**.

| Что нужно показать | Вид графика |
|---|---|
| Сравнить по одному значению на категорию | Столбчатая, Брусковая |
| Сравнить несколько рядов в каждой категории | Столбчатая с группировкой, Брусковая с группировкой |
| Сопоставить много значений на общей шкале | Леденцовая горизонтальная, Леденцовая вертикальная |
| Показать общий итог и его части | Столбчатая с накоплением, Брусковая с накоплением |
| Сравнить доли внутри каждой категории, приняв итог за 100% | Столбчатая нормированная, Брусковая нормированная |
| Сравнить план с фактом в каждой категории | Брусковая с наложением (Bullet), Столбчатая с наложением (Bullet) |
| Показать разницу между двумя измерениями | Гантельная горизонтальная, Гантельная вертикальная |
| Проследить изменение во времени | Линейный график |
| Обозначить момент смены тарифа или уровня | Ступенчатый график (до значения), Ступенчатый график (после значения) |
| Показать динамику итога и вклад рядов | Площадная с накоплением |
| Проверить связь между двумя величинами | Точечная |
| Дополнительно показать третью величину площадью круга | Пузырьковая |
| Сравнить значения на пересечении двух категорий | Тепловая карта |
| Показать распределение отдельных наблюдений по интервалам | Гистограмма |

**Для временного ряда** оставьте дни и месяцы в хронологическом порядке. Если в таблице есть пропуски, проверьте настройку **Пропуски в линии**. Ноль и пустая ячейка означают разное.

**Для сравнения двух рядов** в диаграмме с наложением или гантельной укажите, где находятся ряды. Для таблицы «Отдел, План, Факт» выберите **В отдельных столбцах** и укажите `План` и `Факт`. Если названия рядов записаны в одном столбце, выберите **В одном столбце** и укажите два значения этого столбца.

**Для тепловой карты** на данных задания 04 укажите `Месяц` в поле **Ось X / столбцы**, `Ковер` в поле **Ось Y / строки** и `Метры` в поле **Значение (цвет)**. Так можно сравнить отдельные ковры. Для сравнения общей площади за каждый месяц попробуйте диаграмму с накоплением.

**Для пузырьковой диаграммы** укажите X, Y и положительные значения в поле **Размер (площадь круга)**. Для гистограммы достаточно одного числового поля **Столбец с наблюдениями**. Если в таблице уже посчитано количество по категориям, подойдёт столбчатая диаграмма.

### Как оформить график

На правой панели откройте **Шаблон оформления**. В каждой версии доступен свой набор шаблонов. Если нужно фирменное оформление, откройте редактор из соответствующего комплекта и проверьте выбранный шаблон. Смена шаблона может изменить размер документа.

В разделе **Текст** слева дайте графику заголовок, уточните в подзаголовке период и единицы измерения. Проверьте **Заголовок оси X** и **Заголовок оси Y**. Перенесите источник из задания в поле **Источники в футере**. Удалите подписи исходного примера, которые больше не нужны.

| Раздел справа | Что проверить |
|---|---|
| **Размер** | Ширину и высоту документа в пикселях |
| **Надписи** | Шрифты, размер и цвет текста |
| **Ось X**, **Ось Y** | Диапазон, сетку, расположение и читаемость подписей |
| **Заливка и палитра** | Цвет элементов и различимость рядов |
| **Подписи значений** | Какие числа показывать на графике |
| **Легенда** | Видимость легенд и их заголовков, форму и размер маркеров. На пузырьковой диаграмме между двумя легендами по умолчанию 20 px |
| **Формы** | Зазор между ячейками тепловой карты и радиус скругления углов. По умолчанию оба значения равны 0 px |
| **Легенда → Легенда шкалы** | Ширину градиента и положение крайних значений для тепловой карты |
| **Цветовая шкала** | Цвета и точки перехода на тепловой карте |

В задании 15 включите **Легенда → Показывать легенду**, затем **Заголовок легенды**. Введите «Статьи расходов». Чтобы вернуть исходное название «Статья», нажмите **↺ Вернуть имя столбца**. Если выключить только заголовок, названия статей останутся видны.

У пузырьковой диаграммы можно отдельно включить, изменить или сбросить **Заголовок шкалы размеров**. Общий шрифт и цвет обоих заголовков задаются в **Надписи → Заголовок легенды**, а подписей — в **Надписи → Текст легенды**. [Подробнее о легендах](../README.md#легенда)

### Сохранение и экспорт

**Проект → Сохранить** скачивает JSON с импортированной таблицей и настройками диаграммы. Дайте файлу своё имя, например `01_bar_croissants.json`. Чтобы продолжить, выберите **Проект → Загрузить** и откройте этот JSON. Если нужны те же шрифты и палитры, используйте тот же комплект редактора.

В роли **Информационный дизайнер** кнопка **Шаблон оформления → Сохранить** справа создаёт отдельный JSON с оформлением без таблицы. Чтобы применить его к другому графику, нажмите **Шаблон оформления → Импорт…**. Импорт доступен также в роли **Дата-журналист**.

#### Проверка перед экспортом

- График отвечает на вопрос из `technical_brief.docx`.
- Поля X и Y выбраны верно. Для нескольких рядов указаны их названия. Значения совпадают с таблицей, даты идут по порядку.
- Заголовок, подписи осей и единицы измерения понятны. Для нескольких цветных рядов есть легенда.
- Подписи помещаются и не перекрывают друг друга.

#### Выбор формата

| Кнопка в разделе «Экспорт» | Когда использовать | Результат для документа 640 × 640 px |
|---|---|---|
| **PNG 2×** | Для презентации, документа или сдачи задания | 1280 × 1280 px |
| **PNG 4×** | Для крупной иллюстрации с мелкими деталями | 2560 × 2560 px |
| **SVG** | Для дальнейшей правки текста и фигур в векторном редакторе | Векторная диаграмма 640 × 640 px |

В обычном SVG шрифты по умолчанию встроены. Для Figma, Illustrator или Inkscape можно включить **Упростить SVG**. Текст останется редактируемым, а шрифты потребуется установить на компьютере.

Используйте одно имя для проекта и его экспортов, например `15_stacked_budget.json`, `15_stacked_budget.svg` и `15_stacked_budget.png`. Откройте скачанный файл и проверьте подписи и шрифт.

### Частые ошибки

| Что произошло | Что проверить |
|---|---|
| Вместо редактора открылась витрина проектов | Откройте [редактор](../index.html) на уровень выше папки `Tasks`. В исходном репозитории это `vizdata/index.html`, в отдельном комплекте — его `index.html`. |
| Таблица загрузилась одним столбцом или числа читаются как текст | Проверьте **Разделитель полей** и **Десятичный знак** [при загрузке CSV](#как-загрузить-csv). Если уже применили таблицу, снова откройте файл через **Данные → Загрузить CSV**. |
| Значения и категории перепутаны | Проверьте [сопоставление полей](#как-сопоставить-поля). У брусковой диаграммы значение по X, у столбчатой — по Y. |
| У каждой категории свой цвет | Если ряд один, в поле **Ряд / серия (цвет)** выберите **— нет —**. Для столбцов и брусков можно сразу выбрать тип **Столбчатая** или **Брусковая**. |
| Длинные названия не помещаются | Попробуйте брусковую диаграмму, увеличьте ширину документа или измените угол подписей в настройках оси. |
| После загрузки JSON не появились данные | Убедитесь, что сохранили файл через **Проект → Сохранить**. Шаблон содержит только оформление. |
| Нужен PDF | Вставьте PNG или SVG в документ или презентацию и сохраните их в PDF. Прямого экспорта в PDF в редакторе нет. |

[К началу инструкции](#быстрый-старт) · [Все задания](#каталог-заданий) · [Примеры с настройками полей](../Examples/README.md#русский) · [English](#english)
