/* ════════════════════════ ЛОКАЛИЗАЦИЯ ИНТЕРФЕЙСА ════════════════════════
   Ключ словаря — русская строка (как в разметке и в коде), значение — перевод.
   Русский режим отдаёт ключ как есть, поэтому словарь нужен только для EN.

   Панели правой части генерируются по-русски, а затем переводятся обходом DOM
   (i18nApplyDom), поэтому новые надписи достаточно добавить в I18N_UI.
   ═══════════════════════════════════════════════════════════════════════ */

const I18N_LANG_STORAGE_KEY = "myc.lang";
const I18N_DEFAULT_LANG = "en";

/* Надписи интерфейса: разметка, генерируемые панели, статусы, подсказки.
   {name} в статусах — подстановка через t(key, vars). */
const I18N_UI = {
  "Фасетирование": "Faceting",
  "Отключено": "Off",
  "Одномерное": "One-dimensional",
  "Двумерное": "Two-dimensional",
  "Поле фасетирования": "Facet field",
  "Фасеты по строкам": "Facet rows",
  "Фасеты по столбцам": "Facet columns",
  "Поменять местами": "Swap rows and columns",
  "Фасеты": "Small multiples",
  "Заголовок фасета": "Facet title",
  "Заголовки фасетов": "Facet titles",
  "Формат заголовка столбца": "Column title format",
  "Формат заголовка строки": "Row title format",
  "Формат заголовка фасета": "Facet title format",
  "Редактировать заголовки…": "Edit titles…",
  "Столбцы": "Columns",
  "Последний ряд": "Last row",
  "Между столбцами, px": "Column gap, px",
  "Между рядами, px": "Row gap, px",
  "Расположение заголовков": "Title position",
  "Шкала": "Scale",
  "Общая": "Shared",
  "Общий": "Shared",
  "Индивидуальная": "Independent",
  "У каждого фасета": "Each facet",
  "По внешнему краю": "Outer edge",
  "Скрыть": "Hide",
  "Подписи делений": "Tick labels",
  "Столбцов {cols} · рядов {rows}": "{cols} columns · {rows} rows",
  "Столбцов {n}": "Columns: {n}",
  "Пустое значение": "Empty value",
  "— Выберите поле —": "— Select a field —",
  "Недостаточно места для фасетов": "Not enough room for facets",
  "Применить": "Apply",
  /* Release 0.1.9 */
  "14 декабря 2026": "14 December 2026",
  "vizdata 0.1.9 — упрощённый SVG и компоновка фасетов": "vizdata 0.1.9 — simplified SVG export and facet layout",
  "Чтобы увеличить графики на том же холсте, в разделе «Фасеты» выберите для подписей делений «По внешнему краю». Редактор поровну распределит освободившееся место между графиками и сохранит заданные интервалы. Сравнить оба варианта можно в примере «Игра престолов 5».": "To make the charts larger on the same canvas, open Small multiples and set Tick labels to Outer edge. The editor shares the extra space equally among the charts and keeps the gaps you set. Try both settings in the Game of Thrones 5 example.",
  "Заголовки фасетов теперь выравниваются и переносятся по ширине области построения. Даже если длинные названия категорий есть только у первого графика, ширина всех заголовков остаётся одинаковой.": "Facet titles now wrap and align within the plot width. All titles have the same width, even when only the first chart has long category labels.",
  "Заголовок оси Y можно разместить сверху, по центру или снизу. Эта настройка работает и для общей оси фасетов.": "You can place the Y-axis title at the top, middle or bottom. This also works when all facets share a single axis title.",
  "Если при импорте в графический редактор диаграмма сдвигается или сетка становится слишком тёмной, включите «Упростить SVG» в разделе «Экспорт». Редактор разместит все элементы на одном холсте и задаст прозрачность сетки отдельно от цвета. Каждая строка текста останется редактируемой.": "If your chart shifts or the grid looks too dark when you import it into a graphics editor, turn on Simplify SVG under Export. All chart elements share a single canvas, and the SVG stores grid opacity separately from its color. You can edit each line of text individually.",
  "В упрощённый SVG шрифты не встраиваются. Для точного отображения установите их на компьютере, где будете открывать файл. Когда вы выключите упрощение, переключатель «Встраивать шрифты в SVG» снова станет доступен и вернётся в прежнее положение.": "Simplified SVG files do not include embedded fonts. For the best match, install the fonts on the computer where you’ll open the file. When you turn off Simplify SVG, the Embed fonts in SVG switch becomes available again and returns to its previous setting.",
  "В обычном SVG шрифты по умолчанию встроены. Чтобы уменьшить файл, можно отключить встраивание. Браузер запоминает обе настройки.": "Standard SVG export embeds fonts by default. Turn off font embedding for a smaller file. Your browser remembers both settings.",
  /* Release 0.1.8 */
  "13 декабря 2026": "13 December 2026",
  "vizdata 0.1.8 — фасеты и пять примеров по «Игре престолов»": "vizdata 0.1.8 — small multiples and five Game of Thrones examples",
  "Как менялись оценки серий от начала к концу каждого сезона? Откройте пример «Игра престолов 5». Восемь графиков показывают оценки всех 73 серий на IMDb. У каждого сезона свой график, а шкалы общие. Точка в конце линии отмечает последнюю серию сезона.": "How did episode ratings change over the course of each season? Open Game of Thrones 5 to see IMDb ratings for all 73 episodes. Each of the eight seasons has its own chart. All charts share the same scales, and a dot marks each season finale.",
  "Такую сетку можно построить для любого из 14 типов диаграмм. В разделе «Данные» включите «Фасетирование». Выберите одно поле, чтобы разбить данные на группы, и задайте число столбцов. Если выбрать два поля, одно определит строки, другое — столбцы. Для сочетаний без данных в сетке останутся пустые ячейки.": "Small multiples work with all 14 chart types. In the Data panel, turn on Faceting. Choose one field to group the data and set the number of columns. With two fields, one defines the rows and the other defines the columns. Combinations with no data leave empty cells in the grid.",
  "Для каждой оси можно выбрать общую шкалу или отдельную для каждого графика. Подписи делений можно повторить на всех графиках или оставить только по краям сетки. В шаблоне настраиваются шрифт, цвет и отступы заголовков фасетов.": "For each axis, choose a shared scale or give each chart its own scale. Repeat tick labels on every chart or show them only along the edges of the grid. The template controls the font, color and spacing of facet titles.",
  "Во всех шаблонах диаметр точек на точечной диаграмме и концевых маркеров линий по умолчанию равен 10 пикселям. Теперь при включении концевых маркеров шаг засечек на осях фасетов сохраняется.": "Scatter points and line end markers now default to a diameter of 10 pixels in every template. Turning on end markers keeps the tick spacing on both axes of the small multiples.",
  "В примерах «Игра престолов 1–4» те же серии можно сравнить по рейтингу, числу голосов и дате выхода, а на точечной диаграмме — посмотреть, как связаны рейтинг и число голосов.": "Game of Thrones 1–4 let you compare the same episodes by rating, vote count and air date. The scatter plot shows how ratings relate to vote counts.",
  /* Release 0.1.7 */
  "11 декабря 2026": "11 December 2026",
  "vizdata 0.1.7 — плоские таблицы, опорные линии и новые примеры": "vizdata 0.1.7 — unpivot tables, add reference lines, and explore new examples",
  "В разделе «Данные» можно открыть всю текущую таблицу в прокручиваемом окне. Команда «В плоскую таблицу…» превращает каждую ячейку значений в отдельную строку. Укажите, сколько строк сверху и столбцов слева занимают заголовки. Исходная таблица и результат видны сразу. Попробуйте на десяти месяцах вымышленных доходов десяти миллиардеров журнала «Фантик». Сортировку и фильтрацию можно выполнить в редакторе таблиц перед загрузкой CSV.": "The Data panel can display the entire current table in a scrollable window. Unpivot table turns each value cell into a separate record. Set the number of header rows at the top and header columns on the left. The dialog previews the source and result automatically. Try it with ten months of fictional income for ten billionaires from Fantik magazine. You can sort and filter your data in a spreadsheet before importing a CSV.",
  "Пустые ячейки в линейном графике могут разрывать линию или соединять соседние точки. Режим выбирается в разделе «Данные». В концевой подписи теперь есть имя даже у единственного ряда. Для одного ряда можно отдельно переписать имя и значение на каждом конце. В диаграммах с несколькими рядами данные редактируются в исходной таблице.": "Blank cells in a line chart can leave gaps or connect adjacent points. Choose the behavior in the Data panel. Line end labels now include a name for a single series. With one series, you can edit the name and value at each end individually. For charts with multiple series, edit the source table.",
  "На числовых осях можно добавлять опорные линии на произвольных значениях и подписывать их своим текстом. У статистических линий короткие подписи, например «Макс.» и «Мин.». Подписи каждой оси занимают выбранное положение относительно линий. В меню явно указано, как это положение выглядит для горизонтальных и вертикальных линий.": "Add reference lines at any value on a numeric axis and label them with your own text. Statistical reference lines use short labels such as Max and Min. Labels keep the selected position relative to their lines. The placement menu describes that position for horizontal and vertical lines.",
  "Заголовки осей сохраняются при смене типа диаграммы. При переходе к брусковой диаграмме и обратно они меняются местами вместе с данными, а опорные линии следуют за осью значений. Кнопка сброса заголовков возвращает имена столбцов. Поля для заголовка, подзаголовка, заголовка легенды, подписи под диаграммой, источника и копирайта вмещают по десять строк.": "Axis titles are preserved when you change chart type. When switching to a horizontal bar chart and back, the titles move with their data and reference lines follow the value axis. Resetting axis titles restores the column names. The title, subtitle, legend title, chart note, source, and copyright fields are ten rows tall.",
  "В русском меню уточнены названия типов диаграмм. Горизонтальные столбцы называются брусковыми, для столбчатой и брусковой диаграмм указана группировка, для площадной — накопление. У ступенчатых графиков в скобках осталось «до значения» или «после значения».": "The Russian chart menu now uses clearer names for grouped columns, grouped bars, stacked area, and step charts. Step chart names specify whether the step comes before or after the value.",
  "В разделе «Примеры» теперь шесть готовых проектов на русском и английском. К стартовой диаграмме «Звёздные войны 1» добавились ещё два варианта тех же оценок IMDb, а также «Инфляция в России», «Торговый дефицит США» и «Ларри Эллисон».": "The Examples panel now has six projects in Russian and English. Star Wars 1 is joined by two more views of the same IMDb ratings, plus Russia Inflation, U.S. Trade Deficit, and Larry Ellison.",
  "Навык vizdata обновлён вместе с редактором. Автономный экспорт поддерживает новые настройки линий и подписей. На Windows генератор может использовать установленный Google Chrome, а на Linux — Google Chrome или Chromium, если браузер Playwright недоступен.": "The vizdata skill has been updated alongside the editor. Standalone export supports the new line and label settings. When the Playwright browser is unavailable, the generator can use an existing installation of Google Chrome on Windows or Google Chrome or Chromium on Linux.",
  /* Release 0.1.6 */
  "9 декабря 2026": "9 December 2026",
  "vizdata 0.1.6 — Star Wars и форматы чисел": "vizdata 0.1.6 — Star Wars and number formats",
  "Редактор теперь открывается с диаграммой рейтингов IMDb для девяти основных фильмов «Звёздных войн». Подписи диаграммы соответствуют языку интерфейса. Таблица доступна в примерах, а новое превью видно на главной странице.": "The editor now opens with a chart of IMDb ratings for the nine main Star Wars films. The chart labels follow the interface language. Its data is available in the sample datasets, and the home page shows the new preview.",
  "Числовые оси, подписи значений и подписи на концах линий можно форматировать независимо. Выберите готовый вариант, например целое число, два десятичных знака или проценты, либо введите свой формат D3. Для каждого можно добавить префикс и суффикс.": "Format numeric axes, value labels, and line end labels independently. Choose a preset such as integers, two decimal places, or percentages, or enter your own D3 format. You can add a prefix and suffix to each.",
  "Палитра по умолчанию для рядов — Observable 10. Числовые форматы сохраняются в проектах, а обновлённый навык vizdata применяет их при автономном экспорте PNG и SVG.": "Observable 10 is the default series palette. Number formats are saved in projects, and the updated vizdata skill uses them when exporting PNG and SVG locally.",
  /* Release 0.1.5 */
  "8 декабря 2026": "8 December 2026",
  "vizdata 0.1.5 — ручные отметки и опорные линии": "vizdata 0.1.5 — custom ticks and reference lines",
  "На числовых и временных осях можно задать точные позиции засечек, подписей и сетки одним списком. Для временной оси можно указать начало и конец шкалы, составить ряд дат с заданным шагом и выбрать готовый или свой формат подписей. В редакторе есть примеры для выбранной локали.": "Set exact positions for ticks, labels, and grid lines on numeric and time axes with a single list. On a time axis, you can set the scale bounds, generate dates at a fixed interval, and use a preset or custom label format. The editor shows examples for the selected locale.",
  "Локаль данных теперь настраивается отдельно от языка интерфейса. Она определяет, как редактор читает числа и даты из CSV и как они отображаются на диаграмме.": "The data locale is now separate from the interface language. It controls how the editor reads numbers and dates from CSV and how they appear on the chart.",
  "На числовых и временных осях можно включить опорные линии для минимума, максимума, среднего и медианы. На числовой оси доступна и линия нуля. Для линий можно задать прозрачность, а подписи разместить слева, справа или скрыть.": "Numeric and time axes can show reference lines for the minimum, maximum, mean, and median. Numeric axes also support a zero line. Adjust line opacity and place labels on the left or right, or hide them.",
  "Настройки засечек, подписей и их оформления собраны в разделе каждой оси. Выбранные параметры сохраняются в проекте, а обновлённый навык vizdata использует их при автономном экспорте PNG и SVG.": "Each axis section now brings together ticks, labels, and typography. Projects retain these settings, and the updated vizdata skill uses them when exporting PNG and SVG locally.",
  "Что нового в vizdata 0.1.5": "What’s new in vizdata 0.1.5",
  /* Release 0.1.4 */
  "6 декабря 2026": "6 December 2026",
  "vizdata 0.1.4: новые настройки осей и шаблонов": "vizdata 0.1.4: updated axes and templates",
  "Оси учитывают тип данных: категории, даты и числа. Подписи, засечки и линии сетки теперь используют одни и те же позиции. Для категорий можно задать число пропускаемых подписей; числовые названия и даты в столбчатых, леденцовых диаграммах и теплокартах остаются категориями.": "Axes now distinguish categories, dates and numbers. Labels, ticks and grid lines share the same positions. Category axes let you skip labels; numeric and date labels in bar charts, lollipops and heatmaps remain categories.",
  "Числовая шкала автоматически делится на пять отрезков с удобным целым шагом, включая 15, 150, 1500, а также 60, 600 и 6000. Например, для максимума 290 получается шкала 0–300 с шагом 60. Можно задать собственный шаг, в том числе дробный, и границы диапазона. В накопительных диаграммах учитываются суммы рядов, в нормированных шаг задаётся в процентных пунктах.": "Numeric axes automatically use five intervals with readable integer steps, including 15, 150, 1500, as well as 60, 600 and 6000. A maximum of 290, for example, produces a 0–300 scale with a step of 60. Custom steps, including fractions, and manual bounds are supported. Stacked charts account for series totals; normalized charts use percentage points for the step.",
  "Для временной оси можно выбрать число отрезков и опорную дату: первую или последнюю. По умолчанию используются пять отрезков с опорой на последнюю дату. Для дат без времени шаг округляется до целых дней. Настройки панели меняются вместе с типом оси, прежние настройки пропуска категорий в сохранённых проектах переносятся автоматически.": "Time axes offer a choice of interval count and anchor: the first or last date. The default is five intervals anchored at the last date. Dates without a time use whole-day steps. Panel controls follow the axis type, and saved projects retain their previous category-skipping behavior.",
  "Размер холста по умолчанию увеличен до 640×640 px, шаг модульной сетки составляет 10 px. В список добавлен «Стандартный / Default»: он применяется при первом открытии и сбросе оформления, включая параметры сетки документа.": "The default canvas is now 640×640 px with a 10 px document grid. Default has been added to the template list and is applied on first opening and when resetting styling, including document grid settings.",
  "В «Стандартном» обновлены отступы и типографика: заголовок 30 px, подзаголовок 18 px, футер 15 px. Его отступы и размеры шрифтов перенесены в «Гротеск», «Антикву» и Public Types. Обновлён Golos. Семейства шрифтов, начертания и цветовые решения каждого шаблона сохранены.": "Default has updated spacing and typography: a 30 px title, 18 px subtitle and 15 px footer. Its spacing and font sizes are also used by Grotesque, Antiqua and Public Types. Golos has been refreshed. Each template retains its font families, styles and colors.",
  "В футере сначала идут источники, затем копирайт. Такой же порядок используется в полях редактора и при экспорте PNG и SVG.": "Sources now appear before copyright in the footer. The editor fields and PNG and SVG exports use the same order.",
  "Навык vizdata обновлён до движка 0.1.4 и актуальных пяти шаблонов. Автономный генератор использует тот же размер холста, настройки осей и порядок футера; сохраняются выбор языка чисел и экспорт с увеличением.": "The vizdata skill now includes the 0.1.4 engine and all five current templates. Its standalone generator uses the same canvas size, axis settings and footer order, while retaining number locale selection and scaled export.",
  "Работа без локального сервера сохранена. После изменения JSON-шаблона пересоберите манифест, обновите страницу и выберите шаблон заново.": "Opening the editor without a local server is still supported. After editing a JSON template, rebuild the manifest, reload the page and select the template again.",
  "Все изменения в версии 0.1.4": "All changes in version 0.1.4",
  /* Project showcase and news feed */
  "Проекты": "Projects",
  "Лента новостей": "Project news",
  "Основная навигация": "Main navigation",
  "Редактор диаграмм": "Chart editor",
  "Загрузите таблицу в формате CSV, настройте диаграмму и сохраните её в PNG или SVG.": "Upload a CSV file, customize your chart, and export it as PNG or SVG.",
  "Начать работать": "Get started",
  "Редактор со столбчатой диаграммой и панелями настроек": "Chart editor showing a column chart and its settings panels",
  "Редактор с диаграммой рейтингов IMDb для фильмов «Звёздных войн»": "Chart editor showing IMDb ratings for Star Wars films",
  "30 ноября 2026": "30 November 2026",
  "Навык vizdata строит диаграммы в разных ИИ-ассистентах": "The vizdata skill brings chart creation to multiple AI assistants",
  "Передайте таблицу или техническое задание в Codex, Claude Code или Gemini CLI. Выберите один из пяти шаблонов и укажите размер. Ассистент запустит генератор vizdata и сохранит диаграмму в PNG или редактируемом SVG.": "Give Codex, Claude Code or Gemini CLI a spreadsheet or a chart brief. Choose one of five templates and set the dimensions. The assistant runs the vizdata generator and saves the chart as a PNG or an editable SVG.",
  "С локальной моделью весь процесс можно выполнить на своём компьютере. Если вы пользуетесь обычным чатом, попросите модель подготовить файл задания и передайте его генератору vizdata.": "With a local model, the entire workflow can run on your computer. In a regular chat, ask the model to prepare a job file, then run it through the vizdata generator.",
  "Навык и инструкция на GitHub": "Skill and usage guide on GitHub",
  "29 ноября 2026": "29 November 2026",
  "Редизайн главной страницы": "A new look for the home page",
  "Главная страница": "The home page",
  "теперь служит витриной проектов. Первым в ней стал редактор диаграмм. Теперь он называется vizdata. О новых проектах и обновлениях буду писать здесь.": "now showcases my projects, starting with the chart editor. Its new name is vizdata. I’ll share new projects and updates here.",
  "На главную": "Home",
  "© 2026 Алексей Новичков": "© 2026 Aleksei Novichkov",
  "визуализируй свои данные": "visualize your data",
  "для людей от людей": "for people, by people",
  "Обводка форм": "Shape outline",
  "Толщина обводки, px": "Outline width, px",
  "Цвет обводки": "Outline color",
  /* Mobile introduction */
  "Данные → диаграмма → история": "Data → chart → story",
  "Ваши данные. Ваше оформление.": "Your data. Your design.",
  "Создавайте диаграммы для статей, отчётов и презентаций прямо в браузере. Загрузите CSV, настройте оформление и сохраните результат в PNG или SVG.": "Create charts for articles, reports and presentations right in your browser. Import a CSV, customize the design and export to PNG or SVG.",
  "Редактор работает только на компьютере": "The editor is desktop-only",
  "Откройте этот сайт на ноутбуке или настольном компьютере, чтобы создавать и редактировать диаграммы.": "Open this site on a laptop or desktop computer to create and edit charts.",
  "Редактор диаграмм: русская версия интерфейса": "Chart editor with the Russian interface",
  "Редактор диаграмм: английская версия интерфейса": "Chart editor with the English interface",
  "Так выглядит редактор на компьютере": "A look at the desktop editor",
  "От таблицы к диаграмме": "From table to chart",
  "Столбцы, линии, области, точки и тепловые карты — выбирайте подходящий способ показать данные.": "Bars, lines, areas, scatter plots and heatmaps — choose the right way to show your data.",
  "Оформление под вашу задачу": "Design for your needs",
  "Настраивайте шрифты, цвета, оси, подписи и размеры. Сохраняйте проекты, чтобы продолжить позже.": "Customize fonts, colors, axes, labels and dimensions. Save your projects to pick up where you left off.",
  "О проекте на GitHub": "About the project on GitHub",
  "Бесплатный проект с открытым исходным кодом · MIT": "Free and open source · MIT",

  "Числовой формат": "Number format",
  "Разряды на осях": "Axis thousands separator",
  "Разряды в подписях значений": "Value label thousands separator",
  "Дробная часть на осях": "Axis decimal separator",
  "Дробная часть в подписях значений": "Value label decimal separator",
  "Без разделителя (12345)": "None (12345)",
  "Авто (по локали данных)": "Auto (data locale)",
  "Пробел (12 345)": "Space (12 345)",
  "Неразрывный пробел": "Non-breaking space",
  "Узкий неразрывный пробел": "Narrow non-breaking space",
  "Запятая (12,345)": "Comma (12,345)",
  "Точка (12.345)": "Period (12.345)",

  /* ── Шапка и общее ── */
  "Визуализируй свои данные": "Visualize Your Data",
  "движок:": "engine:",
  "Готово": "Ready",
  "Раздел": "Section",
  "Слева": "Left",
  "По центру": "Center",
  "Справа": "Right",
  "Сверху": "Top",
  "Снизу": "Bottom",
  "Показывать": "Show",
  "Цвет": "Color",
  "Прозрачность": "Opacity",
  "Жирный": "Bold",
  "Курсив": "Italic",
  "Толщина": "Width",
  "Длина": "Length",
  "Значение": "Value",
  "Ряд": "Series",
  "Сохранить": "Save",
  "Загрузить": "Load",
  "Импорт…": "Import…",
  "авто": "auto",
  "все": "all",
  "— нет —": "— none —",

  /* ── Тип диаграммы ── */
  "Тип диаграммы": "Chart type",
  "Вид графика": "Chart kind",
  "Столбчатая с группировкой": "Grouped column",
  "Столбчатая с накоплением": "Stacked column",
  "Столбчатая нормированая": "100% stacked column",
  "Брусковая с группировкой": "Grouped bar",
  "Брусковая с накоплением": "Stacked bar",
  "Брусковая нормированная": "100% stacked bar",
  "Леденцовая горизонтальная": "Lollipop horizontal",
  "Леденцовая вертикальная": "Lollipop vertical",
  "Линейный график": "Line",
  "Ступенчатый график (до значения)": "Step line (before)",
  "Ступенчатый график (после значения)": "Step line (after)",
  "Площадная с накоплением": "Stacked area",
  "Точечная": "Scatter",
  "Тепловая карта": "Heatmap",

  /* ── Данные ── */
  "Данные": "Data",
  "Примеры": "Examples",
  "Выбрать пример": "Choose an example",
  "Пропуски в линии": "Missing line values",
  "Разрывать линию": "Break the line",
  "Соединять соседние точки": "Connect adjacent points",
  "Сопоставление полей": "Field mapping",
  "Ось X / категория": "X axis / category",
  "Ось Y / значение": "Y axis / value",
  "Ряд / серия (цвет)": "Series (color)",
  "Ось X / столбцы": "X axis / columns",
  "Ось Y / строки": "Y axis / rows",
  "Значение (цвет)": "Value (color)",
  "Поменять оси X и Y": "Swap X and Y axes",
  "Подпись точки (имя)": "Point label (name)",
  "Файл CSV": "CSV file",
  "Перед загрузкой CSV в проект данные можно отсортировать и отфильтровать в редакторе таблиц.":
    "You can sort and filter your data in a spreadsheet editor before uploading the CSV to your project.",
  "Разделитель полей": "Field delimiter",
  "Локаль данных": "Data locale",
  "Английская (США)": "English (US)",
  "Русская (Россия)": "Russian (Russia)",
  "По локали данных": "Use data locale",
  "Запятая (,)": "Comma (,)",
  "Точка с запятой (;)": "Semicolon (;)",
  "Табуляция": "Tab",
  "Вертикальная черта (|)": "Pipe (|)",
  "Дес. разделитель": "Decimal separator",
  "Точка (1.25)": "Period (1.25)",
  "Запятая (1,25)": "Comma (1,25)",
  "Загрузить CSV…": "Load CSV…",
  "Скачать CSV": "Download CSV",
  "В плоскую таблицу…": "Unpivot table…",
  "В плоскую таблицу": "Unpivot table",
  "Укажите, сколько верхних строк и левых столбцов содержат заголовки. Каждая ячейка значений станет отдельной строкой.":
    "Set how many top rows and left columns contain headers. Each value cell becomes a separate row.",
  "Выбрать CSV…": "Choose CSV…",
  "Предпросмотр таблицы": "Preview table",
  "В таблице пока нет строк.": "The table has no rows yet.",
  "Закрыть": "Close",
  "Исходная таблица": "Source table",
  "Плоская таблица": "Long format",
  "Пример с миллиардерами": "Billionaire example",
  "Вымышленные доходы, млн фантиков": "Fictional income, millions of wrappers",
  "Подписка на завтра, аренда облачной тени и знакомства для одиноких носков.":
    "Tomorrow subscriptions, cloud shade rentals and matchmaking for lonely socks.",
  "Журнал «Фантик» · все персонажи и доходы вымышлены.":
    "Wrapper Magazine · all characters and earnings are fictional.",
  "Столбцы заголовков слева": "Header columns on the left",
  "Строки заголовков сверху": "Header rows at the top",
  "Строка": "Row",
  "Столбец": "Column",
  "Заголовок строки": "Row header",
  "Заголовок столбца": "Column header",
  "Отмена": "Cancel",
  "Загрузить плоскую таблицу": "Unpivot and load",
  "{rows} строк × {columns} столбцов": "{rows} rows × {columns} columns",
  "Результат: {n} строк. В предпросмотре — {shown}.": "Result: {n} rows. Showing {shown}.",
  "Для преобразования нужны как минимум две строки и два столбца.": "Unpivoting requires at least two rows and two columns.",
  "Оставьте хотя бы одну строку и один столбец для значений.": "Leave at least one row and one column for values.",
  "Не удалось прочитать файл CSV.": "Couldn't read the CSV file.",
  "Таблица преобразована · {n} строк": "Table unpivoted · {n} rows",
  "Нет данных для экспорта CSV": "No data to export as CSV",
  "CSV выгружен · {n} строк": "CSV exported · {n} rows",
  "Мои данные (CSV)": "My data (CSV)",

  /* ── Наборы данных ── */
  "Продажи по месяцам": "Monthly sales",
  "Категории": "Categories",
  "Доли браузеров": "Browser share",
  "Точки (x, y)": "Points (x, y)",
  "Точки (имя, x, y)": "Points (name, x, y)",
  "10 значений (десятки тысяч)": "10 values (tens of thousands)",
  "Несколько рядов": "Multiple series",
  "Тепловая карта: регионы × месяцы": "Heatmap: regions × months",
  "Топ-10 миллиардеров журнала «Фантик»": "Wrapper Magazine's top 10 billionaires",
  "10 рядов × 200 дней": "10 series × 200 days",

  /* ── Текст ── */
  "Текст": "Text",
  "Заголовок и подзаголовок": "Title and subtitle",
  "Заголовок": "Title",
  "Подзаголовок": "Subtitle",
  "Выравнивание": "Alignment",
  "Выравнивание футера": "Footer alignment",
  "Легенда": "Legend",
  "Заголовок легенды": "Legend title",
  "пусто — без заголовка": "empty — no title",
  "Заголовки осей": "Axis titles",
  "Заголовок оси X": "X axis title",
  "Заголовок оси Y": "Y axis title",
  "пусто — без подписи": "empty — no title",
  "Вернуть имена столбцов": "Reset to column names",
  "Подписи внизу": "Bottom captions",
  "Комментарий под диаграммой": "Comment below the chart",
  "Необязательно": "Optional",
  "Футер · копирайт": "Footer · copyright",
  "Футер · источники": "Footer · sources",
  "Подзаголовок диаграммы": "Chart subtitle",
  "Источник: тестовые данные": "Source: sample data",
  "© Визуализируй свои данные. 2026": "© Visualize Your Data. 2026",
  "Сообщить о баге": "Report a bug",

  /* ── Спецсимволы в текстах ── */
  "перенос строки": "line break",
  "неразрывный пробел": "non-breaking space",
  "мягкий перенос (дефис при переносе)": "soft hyphen (hyphen when wrapped)",
  "место переноса (нулевая ширина)": "break opportunity (zero width)",
  "неразрывный дефис": "non-breaking hyphen",

  /* ── Экспорт и проект ── */
  "Экспорт": "Export",
  "Встраивать шрифты в SVG": "Embed fonts in SVG",
  "Упростить SVG": "Simplify SVG",
  "Для графических редакторов. Текст остаётся редактируемым. Шрифты не встраиваются, поэтому их нужно установить на компьютере.":
    "For graphics editors. Text stays editable. Fonts are not embedded, so install them on your computer.",
  " · упрощённый, без шрифтов": " · simplified, no embedded fonts",
  "Не удалось упростить SVG": "Could not simplify the SVG",
  "Без встраивания файл меньше, но для точного отображения нужны установленные шрифты.":
    "Without embedding, the file is smaller, but the same fonts must be installed to display it correctly.",
  "Проект": "Project",

  /* ── Масштаб холста ── */
  "Уменьшить (−10%). Масштаб колесом: ⌘/Ctrl + прокрутка или pinch на трекпаде": "Zoom out (−10%). Wheel zoom: ⌘/Ctrl + scroll or trackpad pinch",
  "Увеличить (+10%). Масштаб колесом: ⌘/Ctrl + прокрутка или pinch на трекпаде": "Zoom in (+10%). Wheel zoom: ⌘/Ctrl + scroll or trackpad pinch",
  "Сбросить до 100%": "Reset to 100%",

  /* ── Правая панель: навигация и шаблоны ── */
  "Раздел панели": "Panel section",
  "Быстрый переход к разделу оформления": "Quick jump to a styling section",
  "— перейти к разделу —": "— jump to section —",
  "Шаблон оформления": "Style template",
  "— выберите шаблон —": "— select a template —",
  "Сбросить оформление": "Reset styling",
  "Встроенные": "Built-in",
  "Из папки templates": "From the templates folder",
  "Стандартный": "Default",
  "Гротеск": "Grotesque",
  "Антиква": "Antiqua",

  /* ── Фон холста и сетка ── */
  "Фон холста": "Canvas background",
  "Заливка области позади фрейма диаграммы (не входит в экспорт).":
    "Fill behind the chart frame (not included in the export).",
  "Сетка документа": "Document grid",
  "Ячейка, px": "Cell, px",

  /* ── Размер и поля ── */
  "Размер": "Size",
  "Ширина файла, px": "File width, px",
  "Высота файла, px": "File height, px",
  "Поля диаграммы": "Chart margins",
  "Верхнее, px": "Top, px",
  "Нижнее, px": "Bottom, px",
  "Левое, px": "Left, px",
  "Правое, px": "Right, px",

  /* ── Отступы области построения ── */
  "Отступы области построения": "Plot area insets",
  "Дополнительно к полям макета и отступам текстов. По умолчанию — 0.":
    "In addition to layout margins and text spacing. Default is 0.",
  "Верхний, px": "Top, px",
  "Нижний, px": "Bottom, px",
  "Левый, px": "Left, px",
  "Правый, px": "Right, px",

  /* ── Зона построения ── */
  "Зона построения": "Plot area",
  "Заливка": "Fill",
  "Цвет заливки": "Fill color",
  "Рамка": "Border",
  "Цвет рамки": "Border color",
  "Толщина рамки, px": "Border width, px",

  /* ── Отступы текстов ── */
  "Отступы текстов": "Text spacing",
  "Верхний отступ, px": "Top spacing, px",
  "Отступ между, px": "Spacing between, px",
  "Нижний отступ, px": "Bottom spacing, px",
  "Сверху, px": "Top, px",
  "Снизу, px": "Bottom, px",
  "Между заголовком и рядом, px": "Between title and items, px",
  "Комментарий": "Comment",
  "Футер": "Footer",

  /* ── Локальные шрифты ── */
  "Локальные шрифты": "Local fonts",
  "Обновить из Fonts/": "Reload from Fonts/",
  "Другая папка…": "Another folder…",
  "Системный": "System",
  "Локальные (Fonts/)": "Local (Fonts/)",
  "Шрифты в Fonts/ не найдены. Добавьте файлы и выполните: python3 gen-fonts-manifest.py":
    "No fonts found in Fonts/. Add files and run: python3 gen-fonts-manifest.py",
  "Добавлено семейств: {count}{src}. {names}": "Font families added: {count}{src}. {names}",
  "из выбранной папки": "from the selected folder",

  /* ── Надписи ── */
  "Надписи": "Text styles",
  "Шрифт всех надписей": "Font for all text",
  "Один шрифт для заголовка, осей, легенды, подписей и футера":
    "One font for the title, axes, legend, labels and footer",
  "Цвет всех надписей": "Color for all text",
  "Один цвет для заголовка, осей, легенды, подписей и футера":
    "One color for the title, axes, legend, labels and footer",
  "Один цвет для всех надписей": "One color for all text",
  "Сейчас у надписей разные цвета — выберите, чтобы унифицировать":
    "Text colors differ — pick one to unify them",
  "Начертание": "Face",
  "Интерлиньяж": "Line height",
  "Ж": "B",
  "К": "I",
  "HEX — вставьте цвет из Figma": "HEX — paste a color from Figma",
  "Текст легенды": "Legend text",
  "Подписи значений": "Value labels",
  "Точечная — имя точки": "Scatter — point name",
  "Точечная — ряд": "Scatter — series",
  "Точечная — значение X": "Scatter — X value",
  "Точечная — значение Y": "Scatter — Y value",
  "Концевая подпись — ряд": "End label — series",
  "Концевая подпись — значение": "End label — value",

  /* ── Оси ── */
  "Ось X": "X axis",
  "Ось Y": "Y axis",
  "Расположение": "Position",
  "Заголовок оси": "Axis title",
  "Показывать заголовок оси": "Show axis title",
  "До подписей засечек, px": "To tick labels, px",
  "Линия оси": "Axis line",
  "Засечки и подписи": "Ticks and labels",
  "Показывать засечки": "Show ticks",
  "Показывать подписи": "Show tick labels",
  "Выравнивание подписей": "Tick label alignment",
  "По левому краю": "Left",
  "По правому краю": "Right",
  "Подписи засечек оси X": "X-axis tick labels",
  "Подписи засечек оси Y": "Y-axis tick labels",
  "Подписи опорных линий оси X": "X-axis reference line labels",
  "Подписи опорных линий оси Y": "Y-axis reference line labels",
  "Отступ от засечки": "Offset from tick",
  "Пропускать подписей": "Labels to skip",
  "Количество отрезков": "Number of intervals",
  "Опорная дата": "Anchor date",
  "Ручные отметки": "Custom tick positions",
  "Начало шкалы": "Scale start",
  "Конец шкалы": "Scale end",
  "Разделяйте отметки новой строкой или точкой с запятой, например {example}. Пустой список использует автоматические отметки.": "Separate positions with a new line or semicolon, for example {example}. Leave the list empty for automatic ticks.",
  "Для ряда с заданным шагом пишите {example}.": "For a series at a specified interval, enter {example}.",
  "Шаг можно задавать в секундах (s), минутах (min), часах (h), днях (d), неделях (w), календарных месяцах (mo) и годах (y). Конечная дата входит в ряд, если на неё попадает шаг.": "Use seconds (s), minutes (min), hours (h), days (d), weeks (w), calendar months (mo), or years (y). The end date is included when it falls on a tick.",
  "Введите дату как {date} или {dateTime} со временем. Подходит также формат ISO, например 2026-12-18T09:30Z. Время без часового пояса считается UTC. Пустая граница определяется по данным и отметкам.": "Enter a date as {date}, or include a time as in {dateTime}. ISO dates such as 2026-12-18T09:30Z also work. Times without a time zone are UTC. Leave a bound empty to derive it from the data and ticks.",
  "Указывайте отметки в процентных пунктах.": "Enter positions in percentage points.",
  "В списке больше {max} отметок.": "The list contains more than {max} positions.",
  "Проверьте формат ручных отметок.": "Check the format of the custom tick positions.",
  "Начало шкалы должно быть раньше конца.": "The scale start must be before its end.",
  "Проверьте формат даты в границах шкалы.": "Check the date format in the scale bounds.",
  "Формат даты и времени": "Date and time format",
  "Авто": "Auto",
  "Числовая дата": "Numeric date",
  "Дата ISO": "ISO date",
  "День и месяц": "Day and month",
  "Месяц и год": "Month and year",
  "Год": "Year",
  "Часы и минуты": "Hours and minutes",
  "Дата и время": "Date and time",
  "Свой формат": "Custom format",
  "Автоматически": "Automatic",
  "Целое число": "Integer",
  "Один знак после запятой": "One decimal place",
  "Два знака после запятой": "Two decimal places",
  "Проценты": "Percent",
  "Проценты с одним десятичным знаком": "Percent with one decimal place",
  "Сокращённая запись (SI)": "SI abbreviation",
  "Научная запись": "Scientific notation",
  "Введите формат D3. Например, .2f показывает два десятичных знака, ,.2f ещё и группирует разряды, а .1% превращает долю 0,125 в 12,5%.": "Enter a D3 format. For example, .2f shows two decimal places, ,.2f also groups digits, and .1% turns 0.125 into 12.5%.",
  "Единицу измерения или знак валюты можно добавить в поля префикса и суффикса.": "Use the prefix and suffix fields to add units or a currency symbol.",
  "Синтаксис числовых форматов D3": "D3 number format syntax",
  "Проверьте числовой формат. Пока используется автоматический.": "Check the number format. The automatic format is used in the meantime.",
  "Используйте %d для дня, %m для номера месяца, %b или %B для его названия, %Y для года, %H:%M:%S для времени. Минус убирает ведущий ноль (%-d), %% выводит знак процента. Пробелы и знаки препинания выводятся как есть.": "Use %d for the day, %m for the month number, %b or %B for the month name, %Y for the year, and %H:%M:%S for the time. A minus sign removes the leading zero (%-d). Use %% for a literal percent sign. Spaces and punctuation appear as typed.",
  "Первая": "First",
  "Последняя": "Last",
  "Шаг значений": "Value step",
  "Шаг, п. п.": "Step, percentage points",
  "Пустой шаг — автоматически на 5 отрезков.": "Empty step — automatically divide into 5 intervals.",
  "Ориентация": "Orientation",
  "Горизонтально": "Horizontal",
  "Вертикально": "Vertical",
  "Вертикально (вниз)": "Vertical (downward)",
  "Сетка": "Grid",
  "Диапазон значений (для числовой оси)": "Value range (numeric axis)",
  "Пустые минимум и максимум — шкала по данным автоматически.":
    "Empty minimum and maximum — the scale fits the data automatically.",
  "Минимум": "Minimum",
  "Максимум": "Maximum",
  "Опорные линии": "Reference lines",
  "Добавить опорную линию": "Add reference line",
  "Удалить опорную линию": "Remove reference line",
  "Значение, п. п.": "Value, percentage points",
  "Подпись линии": "Line label",
  "Показывать подписи линий": "Show reference line labels",
  "Среднее": "Mean",
  "Медиана": "Median",
  "Ноль": "Zero",
  "Подписи вертикальных линий": "Vertical line label position",
  "Подписи горизонтальных линий": "Horizontal line label position",
  "Мин.": "Min.",
  "Макс.": "Max.",
  "Сред.": "Mean",
  "Мед.": "Med.",
  "Вверху справа от линии": "Top, to the right of the line",
  "Посередине справа от линии": "Middle, to the right of the line",
  "Внизу справа от линии": "Bottom, to the right of the line",
  "Вверху слева от линии": "Top, to the left of the line",
  "Посередине слева от линии": "Middle, to the left of the line",
  "Внизу слева от линии": "Bottom, to the left of the line",
  "Над правым концом": "Above the right end",
  "За правым концом": "Beyond the right end",
  "Под правым концом": "Below the right end",
  "Над левым концом": "Above the left end",
  "За левым концом": "Beyond the left end",
  "Под левым концом": "Below the left end",

  /* ── Цветовая шкала (тепловая карта) ── */
  "Цветовая шкала": "Color scale",
  "Градиент": "Gradient",
  "Цветовая схема": "Color scheme",
  "Свой градиент": "Custom gradient",
  "Схема": "Scheme",
  "Начальное, промежуточные и конечное значения с цветом. Нужно минимум 2 точки.":
    "Start, intermediate and end values with colors. At least 2 stops are required.",
  "+ Точка": "+ Stop",
  "Из данных (min–max)": "From data (min–max)",
  "Удалить точку": "Remove stop",
  "Диапазон данных: {min} … {max}": "Data range: {min} … {max}",
  "Легенда шкалы": "Scale legend",
  "Ширина градиента, px": "Gradient width, px",
  "Текст заголовка берётся из поля «Заголовок легенды» в разделе «Текст».":
    "The title comes from “Legend title” in the Text section.",

  /* ── Заливка и палитра ── */
  "Заливка и палитра": "Fill and palette",
  "Цвет элементов": "Element color",
  "Фон": "Background",
  "Цвета рядов": "Series colors",
  "Свои цвета": "Custom colors",
  "Цветовая палитра": "Color palette",
  "Категориальные": "Categorical",
  "Последовательные": "Sequential",
  "Расходящиеся": "Diverging",
  "Цвет линии задаётся полем «Цвет элементов». Для отдельной раскраски выберите поле ряда в разделе «Данные».":
    "The line color comes from “Element color”. To color series separately, pick a series field in the Data section.",

  /* ── Формы ── */
  "Формы": "Shapes",
  "Столбики и линейки": "Columns and bars",
  "Зазор между": "Gap between",
  "Фиксированная ширина": "Fixed width",
  "Зазор между столбиками": "Gap between columns",
  "Ширина, px": "Width, px",
  "Толщина ножки, px": "Stem width, px",
  "0 — ножка скрыта": "0 — stem hidden",
  "Диаметр окружности, px": "Head diameter, px",
  "0 — головка скрыта": "0 — head hidden",
  "Толщина линий": "Line width",
  "Диаметр точки, px": "Point diameter, px",
  "Прозрачность области": "Area opacity",

  /* ── Проекции на оси ── */
  "Проекции на оси": "Axis projections",
  "Линии от точки до нуля на выбранной оси (начало отсчёта). Оси можно включать по отдельности.":
    "Lines from the point to zero on the chosen axis (the origin). Axes can be enabled separately.",
  "На ось X — вертикальные": "To the X axis — vertical",
  "На ось Y — горизонтальные": "To the Y axis — horizontal",
  "На ось X ({px}) — вертикальные": "To the X axis ({px}) — vertical",
  "На ось Y ({py}) — горизонтальные": "To the Y axis ({py}) — horizontal",
  "нижняя": "bottom",
  "левая": "left",
  "Толщина, px": "Width, px",

  /* ── Подписи значений ── */
  "Только значения": "Values only",
  "Выключено: «название оси: значение». Включено: только число.":
    "Off: “axis name: value”. On: the number only.",
  "Имя точки": "Point name",
  "Значение X": "X value",
  "Значение Y": "Y value",
  "Точечная: строки подписи друг над другом (имя → ряд → X → Y). Оформление каждой строки — в разделе «Надписи».":
    "Scatter: label lines are stacked (name → series → X → Y). Style each line in the Text styles section.",
  "Положение (столбики/линейки)": "Position (columns/bars)",
  "У вершины снаружи": "Outside the end",
  "У вершины внутри": "Inside the end",
  "У основания": "At the base",
  "У основания внутри": "Inside the base",
  "Сдвиг по горизонтали, px": "Horizontal offset, px",
  "Сдвиг по вертикали, px": "Vertical offset, px",
  "Числовой формат значений": "Number format",
  "Дробная часть": "Decimal mark",
  "Разделитель разрядов": "Thousands separator",
  "Тепловая карта: подписи значений всегда по центру ячейки.":
    "Heatmap: value labels are always centered in the cell.",
  "Влияет на подписи значений и числовые подписи осей. При запятой в дробной части — пробел между разрядами; при точке — запятая.":
    "Applies to value labels and numeric axis labels. With a comma decimal mark thousands are separated by a space; with a period, by a comma.",
  "Префикс": "Prefix",
  "Суффикс": "Suffix",
  "например $ или ~": "e.g. $ or ~",
  "например % или млн": "e.g. % or M",
  "Маркер (линии / области)": "Marker (lines / areas)",
  "Диаметр маркера, px": "Marker diameter, px",
  "Обводка маркера": "Marker stroke",
  "Цвет обводки": "Stroke color",
  "Толщина обводки, px": "Stroke width, px",

  /* ── Концевые маркеры ── */
  "Концевые маркеры линий": "Line end markers",
  "Концевые подписи линий": "Line end labels",
  "Показывать маркер": "Show marker",
  "Подписи и маркеры включаются независимо.": "Labels and markers can be enabled independently.",
  "Содержание подписи": "Label content",
  "Маркер": "Marker",
  "Подпись ряда": "Series label",
  "Подпись значения": "Value label",
  "Конец линии": "Line end",
  "Свой текст ряда": "Custom series text",
  "Свой текст значения": "Custom value text",
  "Для нескольких рядов лучше изменить имя ряда или значение в исходной таблице.":
    "For charts with multiple series, edit the series name or value in the source table.",
  "{label} — смещение от маркера": "{label} — offset from the marker",
  "По горизонтали, px": "Horizontal, px",
  "По вертикали, px": "Vertical, px",
  "Шрифт, размер, цвет и начертание — в разделе «Надписи» (Концевая подпись — ряд / значение).":
    "Font, size, color and face are in the Text styles section (End label — series / value).",
  "Слева (начало линии)": "Left (line start)",
  "Справа (конец линии)": "Right (line end)",

  /* ── Отображение ── */
  "Отображение": "Display",
  "Маркер в легенде": "Legend marker",
  "Квадрат ■": "Square ■",
  "Круг ●": "Circle ●",
  "Кегль маркера": "Marker font size",
  "Размер маркера в кеглях шрифта легенды. Пусто — как у текста легенды":
    "Marker size in legend font points. Empty — same as the legend text",

  /* ── Статусы ── */
  "Готово · {type} · {w}×{h}": "Ready · {type} · {w}×{h}",
  "Ошибка: ": "Error: ",
  "Экспорт PNG {n}×…": "Exporting PNG {n}×…",
  "PNG {n}×: график…": "PNG {n}×: chart…",
  "PNG {n}×: надписи…": "PNG {n}×: text…",
  "Сохранено: PNG {n}×": "Saved: PNG {n}×",
  "Ошибка PNG: ": "PNG error: ",
  "Экспорт SVG…": "Exporting SVG…",
  "Сохранено: SVG": "Saved: SVG",
  " · шрифты как в превью": " · fonts as in the preview",
  " · без встраивания шрифтов": " · without embedding fonts",
  " · шрифты встроены": " · fonts embedded",
  " · шрифты не встроены": " · fonts not embedded",
  "Проект сохранён ({n} строк CSV в файле)": "Project saved ({n} CSV rows in the file)",
  "Проект сохранён в JSON": "Project saved to JSON",
  "Проект загружен · {n} строк CSV{name}": "Project loaded · {n} CSV rows{name}",
  "Проект загружен из JSON": "Project loaded from JSON",
  "Не удалось прочитать CSV из проекта: ": "Could not read the CSV from the project: ",
  "Не удалось прочитать JSON: ": "Could not read the JSON: ",
  "CSV загружен": "CSV loaded",
  "CSV перечитан с новыми настройками": "CSV re-parsed with the new settings",
  "Ошибка CSV: ": "CSV error: ",
  "{file} · {n} строк": "{file} · {n} rows",
  "{file} · {n} строк · «{d}» · {dec}": "{file} · {n} rows · “{d}” · {dec}",
  "{n} строк · «{d}» · {dec}": "{n} rows · “{d}” · {dec}",
  "запятая": "comma",
  "точка": "period",
  "таб": "tab",
  "Шаблон сохранён": "Template saved",
  "Шаблон импортирован: ": "Template imported: ",
  "Шаблон применён: ": "Template applied: ",
  "Ошибка шаблона: ": "Template error: ",
  "Не удалось загрузить шаблон: ": "Could not load the template: ",
  "Оформление сброшено": "Styling reset",
  "Из папки templates: {n} (без сервера)": "From the templates folder: {n} (no server)",
  "Плюс из папки templates: {n}": "Plus from the templates folder: {n}",
  "Встроенные шаблоны доступны": "Built-in templates are available",
  "Добавьте шаблоны в templates/ и выполните gen-templates-manifest. Или «Импорт…».":
    "Add templates to templates/ and run gen-templates-manifest. Or use “Import…”.",
  "Язык интерфейса": "Interface language",

  /* ── Ошибки ── */
  "Не удалось загрузить Vega. Проверьте папку vendor рядом с index.html.":
    "Vega could not load. Check the vendor folder next to index.html.",
  "нет области графика": "no plot area",
  "экспорт графика недоступен": "chart export is unavailable",
  "нужно не меньше двух столбцов": "at least two columns are required",
  "пустой файл": "empty file",
  "нет манифеста": "no manifest",

  /* ── Подпись в футере страницы ── */
  "© 2026 · Алексей Новичков · v{v} (beta) · MIT · {github} · {bugReport} · Счастье для всех, даром, и пусть никто не уйдет обиженный!":
    "© 2026 · Aleksei Novichkov · v{v} (beta) · MIT · {github} · {bugReport} · Happiness for everyone, free of charge, and let no one be left behind!"
};

/* Блоки с внутренней разметкой (<code>) переводятся целиком по data-i18n-html. */
const I18N_HTML = {
  "note.templates": {
    ru: `Новый файл в <code>templates/</code> → в папке <code>vizdata/</code>:
          <code>python3 gen-templates-manifest.py</code>
          (или <code>node gen-templates-manifest.mjs</code>), затем обновите страницу.`,
    en: `A new file in <code>templates/</code> → in the <code>vizdata/</code> directory run:
          <code>python3 gen-templates-manifest.py</code>
          (or <code>node gen-templates-manifest.mjs</code>), then reload the page.`
  },
  "note.localFonts": {
    ru: `Положите файлы в <code>Fonts/</code> и выполните <code>python3 gen-fonts-manifest.py</code>, затем обновите страницу (Cmd+Shift+R). Кнопка «Обновить» — при локальном сервере.
          При открытии страницы шрифты подключаются автоматически.`,
    en: `Put the files into <code>Fonts/</code> and run <code>python3 gen-fonts-manifest.py</code>, then reload the page (Cmd+Shift+R). The reload button needs a local server.
          Fonts are attached automatically when the page opens.`
  }
};

/* Содержимое предустановленных наборов: имена полей и категориальные значения. */
const I18N_DATA_TERMS = {
  "Дата": "Date",
  "Миллиардер": "Billionaire",
  "Доход, млн фантиков": "Income, millions of wrappers",
  "Вера Прокрастинова": "Vera Prokrastinova",
  "Семён Очередин": "Semyon Ocheredin",
  "Нина Шуршалкина": "Nina Shurshalkina",
  "Лев Облачников": "Lev Oblachnikov",
  "Ада Скобочкина": "Ada Skobochkina",
  "Фёдор Носочкин": "Fyodor Nosochkin",
  "Алиса Крошкина": "Alisa Kroshkina",
  "Борис Тишин": "Boris Tishin",
  "Рита Копипастова": "Rita Kopipastova",
  "Григорий Согласов": "Grigory Soglasov",
  "Месяц": "Month",
  "Продажи": "Sales",
  "Категория": "Category",
  "Значение": "Value",
  "Браузер": "Browser",
  "Доля": "Share",
  "Имя": "Name",
  "Серия": "Series",
  "Регион": "Region",
  "День": "Day",
  "Янв": "Jan", "Фев": "Feb", "Мар": "Mar", "Апр": "Apr", "Май": "May", "Июн": "Jun",
  "Июл": "Jul", "Авг": "Aug", "Сен": "Sep", "Окт": "Oct", "Ноя": "Nov", "Дек": "Dec",
  "Дизайн": "Design",
  "Разработка": "Development",
  "Маркетинг": "Marketing",
  "Поддержка": "Support",
  "Прочие": "Other",
  "Россия": "Russia", "Германия": "Germany", "Франция": "France", "Италия": "Italy",
  "Испания": "Spain", "Польша": "Poland", "Турция": "Turkey", "Китай": "China",
  "Индия": "India", "Бразилия": "Brazil",
  "Север": "North", "Юг": "South", "Запад": "West", "Восток": "East"
};
for (let i = 1; i <= 10; i++) I18N_DATA_TERMS["Ряд " + i] = "Series " + i;

const I18N_DATA_TERMS_INV = {};
for (const ru in I18N_DATA_TERMS) I18N_DATA_TERMS_INV[I18N_DATA_TERMS[ru]] = ru;

/* Не переводим: сама диаграмма (это контент пользователя) и блоки,
   которые заполняются из кода уже переведёнными строками. */
const I18N_SKIP_TAGS = new Set(["SCRIPT", "STYLE"]);
// У textarea переводим только placeholder: содержимое — текст пользователя.
const I18N_ATTRS_ONLY_TAGS = new Set(["TEXTAREA", "INPUT"]);
const I18N_SKIP_IDS = new Set(["facetColumn", "facetRow", "facetTitleFields",
  "chartFrame", "viz", "status", "appMeta",
  "csvName", "localFontsStatus", "tplNote", "heatmapDataRange",
  "dataset", "fieldX", "fieldY", "fieldSeries", "fieldPointLabel"
]);
const I18N_ATTRS = ["title", "placeholder", "aria-label", "alt", "label"];

let I18N_LANG = I18N_DEFAULT_LANG;
const _i18nTextOrig = new WeakMap();
const _i18nAttrOrig = new WeakMap();

function i18nLang(){ return I18N_LANG; }
function i18nNormalizeLang(l){ return l === "ru" ? "ru" : "en"; }
function i18nSetLang(l){ I18N_LANG = i18nNormalizeLang(l); }
function i18nStoredLang(){
  try { return localStorage.getItem(I18N_LANG_STORAGE_KEY); } catch (e) { return null; }
}
function i18nStoreLang(l){
  try { localStorage.setItem(I18N_LANG_STORAGE_KEY, i18nNormalizeLang(l)); } catch (e) {}
}

/* Перевод строки. vars подставляет {name} — работает в обоих языках. */
function L(key, vars){
  let s = String(key == null ? "" : key);
  if (I18N_LANG === "en" && Object.prototype.hasOwnProperty.call(I18N_UI, s)) s = I18N_UI[s];
  if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
  return s;
}
/* Перевод на английский независимо от текущего языка (для сборки EN-наборов данных). */
function tEn(key){
  const s = String(key == null ? "" : key);
  return Object.prototype.hasOwnProperty.call(I18N_UI, s) ? I18N_UI[s] : s;
}
/* Термин данных из RU в целевой язык и обратно. */
function i18nDataTerm(term, lang){
  const s = String(term == null ? "" : term);
  const map = i18nNormalizeLang(lang) === "en" ? I18N_DATA_TERMS : I18N_DATA_TERMS_INV;
  return Object.prototype.hasOwnProperty.call(map, s) ? map[s] : s;
}

function i18nTranslateText(orig){
  const key = orig.replace(/\s+/g, " ").trim();
  if (!key) return null;
  const tr = L(key);
  if (tr === key) return null;
  return orig.match(/^\s*/)[0] + tr + orig.match(/\s*$/)[0];
}
function i18nApplyTextNode(node){
  if (!_i18nTextOrig.has(node)) {
    if (!/[А-Яа-яЁё]/.test(node.nodeValue || "")) return;
    _i18nTextOrig.set(node, node.nodeValue);
  }
  const orig = _i18nTextOrig.get(node);
  node.nodeValue = i18nTranslateText(orig) ?? orig;
}
function i18nApplyAttrs(el){
  let store = _i18nAttrOrig.get(el);
  for (const attr of I18N_ATTRS) {
    if (!el.hasAttribute(attr)) continue;
    if (!store || !(attr in store)) {
      const cur = el.getAttribute(attr);
      if (!/[А-Яа-яЁё]/.test(cur)) continue;
      if (!store) { store = {}; _i18nAttrOrig.set(el, store); }
      store[attr] = cur;
    }
    const orig = store[attr];
    el.setAttribute(attr, i18nTranslateText(orig) ?? orig);
  }
}
function i18nApplyNode(node){
  if (node.nodeType === Node.TEXT_NODE) { i18nApplyTextNode(node); return; }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  if (I18N_SKIP_TAGS.has(node.tagName)) return;
  if (node.id && I18N_SKIP_IDS.has(node.id)) return;
  const htmlKey = node.dataset ? node.dataset.i18nHtml : null;
  if (htmlKey && I18N_HTML[htmlKey]) {
    node.innerHTML = I18N_HTML[htmlKey][I18N_LANG] ?? I18N_HTML[htmlKey].ru;
    return;
  }
  i18nApplyAttrs(node);
  if (I18N_ATTRS_ONLY_TAGS.has(node.tagName)) return;
  for (const child of [...node.childNodes]) i18nApplyNode(child);
}
/* Перевести уже готовый DOM (разметку и сгенерированные панели). */
function i18nApplyDom(root){
  i18nApplyNode(root || document.body);
}
function i18nIsSkipped(node){
  let el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
  while (el) {
    if (I18N_SKIP_TAGS.has(el.tagName)) return true;
    if (el.id && I18N_SKIP_IDS.has(el.id)) return true;
    el = el.parentElement;
  }
  return false;
}
/* Панели правой части перестраиваются из кода по-русски, поэтому переводим
   добавленные узлы на месте. Наблюдаем только childList: правка nodeValue и
   атрибутов не порождает новых событий, поэтому цикла нет. */
function i18nObserveDom(root){
  if (!root || typeof MutationObserver !== "function") return;
  new MutationObserver(muts => {
    for (const m of muts) {
      for (const node of m.addedNodes) {
        if (!i18nIsSkipped(node)) i18nApplyNode(node);
      }
    }
  }).observe(root, { childList: true, subtree: true });
}
function i18nApplyDocumentMeta(){
  document.documentElement.lang = I18N_LANG;
}
