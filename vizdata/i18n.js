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
  "Выбор роли": "Choose a role",
  "Сравнить роли": "Compare roles",
  "Привет! Что сегодня делаем?": "Hi! What are we making today?",
  "В каком режиме продолжим?": "Which role suits your next task?",
  "Автор": "Author",
  "«С меня заголовок, с шаблона — красота!»": "“I’ll write the headline. The template can dress it up!”",
  "Загрузите таблицу, выберите диаграмму и шаблон. Добавьте заголовок и источник, сохраните проект и скачайте PNG или SVG.": "Load a table, pick a chart and a template. Add a title and source, save your project and download a PNG or SVG.",
  "Собрать диаграмму": "Build a chart",
  "Дата-журналист": "Data journalist",
  "«Сетка, можно вас чуть потише? Цифры говорят».": "“Gridlines, a little quieter, please. The numbers are talking.”",
  "Вам доступно всё, что и автору. Выделите ряд цветом, подпишите значения, покажите среднее и уберите лишние линии.": "Get all the Author tools. Highlight a series with color, label values, show the average and remove extra lines.",
  "Выделить главное": "Highlight what matters",
  "Информационный дизайнер": "Information designer",
  "«Мне, пожалуйста, все настройки. Да, все!»": "“I’ll take all the settings, please. Yes, all of them!”",
  "Вам доступны все функции Vizdata. Подберите шрифты, настройте поля и отступы, создайте свой шаблон для целой серии графиков.": "Use every tool in Vizdata. Pick fonts, adjust margins and spacing, and create your own template for a series of charts.",
  "Открыть все функции": "Open all tools",
  "Сменить роль можно в любой момент. Данные и оформление сохранятся.": "You can switch roles at any time. Your data and styling will stay the same.",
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
  "Между столбцами": "Column gap",
  "Между рядами": "Row gap",
  "Расположение заголовков": "Title position",
  "Шкала": "Scale",
  "Общая": "Shared",
  "Общий": "Shared",
  "Индивидуальная": "Independent",
  "У каждого фасета": "Each facet",
  "По внешнему краю": "Outer edge",
  "Скрыть": "Hide",
  "Подписи делений": "Tick labels",
  "Столбцы {cols} Ряды {rows}": "Columns {cols} Rows {rows}",
  "Столбцов {n}": "Columns: {n}",
  "Пустое значение": "Empty value",
  "— Выберите поле —": "— Select a field —",
  "Недостаточно места для фасетов": "Not enough room for facets",
  "Применить": "Apply",
  /* Release 0.2.0 */
  "29 декабря 2026": "29 December 2026",
  "vizdata 0.2.0 — восемь новых типов диаграмм и редактор таблиц": "vizdata 0.2.0 — eight new chart types and a table editor",
  "В версии 0.1.9 было 14 типов диаграмм. Теперь их 22. Чтобы найти подходящий вариант, нажмите «Помощь с выбором». Укажите, как устроена таблица и на какой вопрос хотите ответить. Помощник покажет несколько диаграмм и объяснит, чем они отличаются.": "Vizdata now offers 22 chart types, up from 14 in version 0.1.9. To find one that fits your data, click Help me choose. Pick a table layout and the question you want to answer. The guide suggests charts and explains how they differ.",
  "Выполнили ли отделы план? На диаграмме с наложением (Bullet) сразу видно, где фактические показатели достигли плановых. Если важнее сравнить разницу между планом и фактом, выберите гантельную диаграмму. У обоих типов есть вертикальный и горизонтальный варианты. Значения можно взять из двух столбцов или двух рядов данных.": "For example, to see which departments met their targets, use a bullet chart to overlay actual results on targets. To spot the largest gap, try a dumbbell chart. Both come in vertical and horizontal layouts and accept two columns or two data series.",
  "Для одного значения на категорию добавили два простых варианта — столбчатую и брусковую диаграммы. На пузырьковой диаграмме две величины задают положение круга, третья — его площадь. Гистограмма разбивает наблюдения на интервалы и показывает, сколько значений попало в каждый.": "Simple column and bar charts show one value per category. A bubble chart uses the area of each circle to show a third measure. A histogram groups observations into bins and counts how many fall into each one.",
  "Таблицу можно исправить прямо в редакторе": "Edit your data in place",
  "Загрузите CSV или скопируйте данные из Excel или Google Таблиц. Вставить можно всю таблицу или отдельный диапазон. Исправьте ячейки и заголовки, отсортируйте строки, удалите лишние строки и столбцы. Черновик можно скачать в CSV. Диаграмма изменится, когда вы нажмёте «Применить».": "Load a CSV or paste a table or a range of cells from Excel or Google Sheets. In the draft, edit cells and headers, sort rows, remove rows or columns and download a CSV. The chart updates when you click Apply.",
  "Формат исходных данных теперь задаётся отдельно от оформления диаграммы. Например, дату и время «03/16/2026 2:30 PM» можно показать как «16.03.2026 14:30». Для чисел можно задать общий формат и отдельно настроить разделители и подписи на осях, в легенде и на графике. Для каждой временной оси можно выбрать свой формат даты и времени.": "You can now specify the source format independently of how the chart displays the data. For example, the editor can read “16.03.2026 14:30” and display “03/16/2026 2:30 PM”. Set one number format for the chart, then adjust separators and labels for individual axes, legends or marks. Each time axis can have its own date and time format.",
  "В разделе «Сопоставление полей» списки X и Y теперь соответствуют осям на экране. Например, для горизонтальных полос выберите по X числовое значение, а по Y — категорию.": "Field mapping now follows the axes on screen. For horizontal bars, for example, put the numeric value on X and the category on Y.",
  "Три режима работы и отмена правок": "Three ways to work, with undo and redo",
  "В режиме «Автор» под рукой основные настройки. В режиме «Дата-журналист» можно также менять шкалы, цвета, подписи и фасеты. В режиме «Информационный дизайнер» доступны все настройки, включая шрифты, поля и сетку документа. Чтобы сменить роль, нажмите на птицу над разделом «Диаграммы». Данные и оформление сохранятся.": "Author keeps the essentials at hand. Data journalist adds controls for scales, colors, labels and facets. Information designer gives you all controls, including fonts, margins and the document grid. Click a bird above Charts to switch roles. Your data and styling stay in place.",
  "Редактор запоминает до 50 изменений проекта. Их можно отменить и повторить. У таблицы своя история, а после нажатия «Применить» все правки таблицы можно отменить одним действием.": "You can undo and redo up to 50 project changes. The table has its own history. After you click Apply, you can undo the entire table edit in one step.",
  "Нажмите Alt+↑, чтобы свернуть все разделы на обеих панелях, и Alt+↓, чтобы развернуть их. На Mac используйте клавишу ⌥ вместо Alt. В двух расширенных режимах появился поиск разделов на правой панели.": "Press Alt+↑ to collapse all sections on both panels and Alt+↓ to expand them. On Mac, use ⌥ in place of Alt. Both advanced roles let you find a section in the right panel by name.",
  "Редактор быстрее открывается и вписывает холст в окно. При правках сохраняется выбранный масштаб. Если новый текст занимает столько же места, график не перестраивается. Вернуть весь холст в поле зрения можно кнопкой «Вписать в экран».": "The editor starts faster and fits the canvas to the window. Text edits keep your zoom level and only redraw the chart if the available space changes. Click Fit to Screen to see the whole canvas again.",
  "Оси, легенды и текст": "Axes, legends and text",
  "Ось можно показать с двух сторон или скрыть, оставив сетку и опорные линии. Линия оси, засечки и выравнивание подписей настраиваются отдельно. Линии сетки можно провести между засечками и продолжить через промежутки между фасетами.": "Show an axis on both sides or hide it while keeping grid and reference lines. Adjust the axis line, ticks and label alignment independently. Grid lines can run between ticks and across the gaps between facets.",
  "У легенд можно менять маркеры и заголовки. Для пузырьков есть отдельные легенды цвета и размера. На тепловой карте можно задать промежутки между ячейками и скруглить углы.": "Customize legend markers and titles. Bubble charts have separate color and size legends. Heatmaps support gaps between cells and rounded corners.",
  "На простых столбчатых, брусковых и леденцовых диаграммах можно выделить отрицательные значения цветом. На точечных и леденцовых диаграммах круги можно заменить штрихами. Прозрачность обводки теперь настраивается отдельно от заливки.": "Highlight negative values in a different color on simple column, bar and lollipop charts. Use short strokes in place of circles on scatter and lollipop charts. You can now set outline opacity independently of the fill.",
  "«Типограф» оформляет кавычки, тире и неразрывные пробелы по правилам выбранной локали. Для русского текста добавили «Ёфикатор» с проверкой спорных слов. Вставить специальный символ можно прямо в поле ввода. Команда «Сбросить тексты» очищает авторский текст и возвращает осям названия столбцов.": "Typography applies the conventions of your chosen locale for quotation marks, dashes and nonbreaking spaces. For Russian text, Restore ё lets you review ambiguous words. Insert special characters directly in text fields. Reset text clears your text and restores column names as axis titles.",
  "Справка, курс и работа без интернета": "Help, lessons and offline use",
  "Из панели редактора можно перейти к нужной главе справки. В атласе для каждого из 22 типов диаграмм есть таблица и проект, который можно открыть в редакторе. В каталог примеров добавили 50 файлов CSV.": "Open the relevant Help chapter from an editor panel. The atlas includes a data table and an editable project for each of the 22 chart types. The examples catalog has 50 new CSV files.",
  "В курсе «Визуализация данных для медиа» десять пошаговых уроков. В практикуме — шесть заданий с ответами. В тесте «Срочно в номер!» сравните десять пар диаграмм, разберите свои ответы и скачайте именной сертификат в PDF.": "Data Visualization for Media includes ten step-by-step lessons. Practice offers six exercises with answers. In the Stop the press! quiz, compare ten pairs of charts, review your answers and download a personalized PDF certificate.",
  "Для работы без интернета скачайте ZIP и откройте index.html в распакованной папке vizdata. Внутри есть редактор, примеры и справка на русском и английском. Оба PDF-руководства содержат таблицы CSV.": "To work offline, download the ZIP, extract it and open index.html in the vizdata folder. The package includes the editor, examples and Help in English and Russian. Both PDF handbooks include CSV attachments.",
  "Навык vizdata для ИИ-агентов теперь строит все 22 типа диаграмм и сохраняет их в PNG, SVG и в виде проекта Vizdata. В задании можно отдельно указать формат исходных данных и изменить настройки шаблона, например оформление осей, легенд и подписей.": "The vizdata skill for AI agents can now draw all 22 chart types and save them as PNG, SVG or an editable Vizdata project. In a job, you can specify the source data format and customize template settings for axes, legends and labels.",
  "Открыть справку": "Open Help",
  "Скачать редактор (ZIP)": "Download the editor (ZIP)",
  "Навык на GitHub": "Skill on GitHub",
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
  "В разделе «Данные» можно открыть всю текущую таблицу в прокручиваемом окне. Команда «В плоскую таблицу…» превращает каждую ячейку значений в отдельную строку. Укажите, сколько строк сверху и столбцов слева занимают заголовки. Исходная таблица и результат видны сразу. Сортировку и фильтрацию можно выполнить в редакторе таблиц перед загрузкой CSV.": "The Data panel can display the entire current table in a scrollable window. Unpivot table turns each value cell into a separate record. Set the number of header rows at the top and header columns on the left. The dialog previews the source and result automatically. You can sort and filter your data in a spreadsheet before importing a CSV.",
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
  "Справка": "Help",
  "Как это работает": "How it works",
  "Как выбрать диаграмму": "How to choose a chart",
  "Атлас": "Atlas",
  "Как заполнить поля": "How to map fields",
  "Как работать с таблицей": "How to edit the table",
  "Как подготовить CSV": "How to prepare a CSV",
  "Как настроить фасеты": "How to set up small multiples",
  "Как настроить типограф": "Typography settings",
  "Все горячие клавиши": "All keyboard shortcuts",
  "Лента новостей": "Project news",
  "3 июня 2026": "3 June 2026",
  "Создана первая версия vizdata": "The first version of vizdata is ready",
  "Тогда редактор диаграмм назывался «Визуализируй свои данные».": "The chart editor was originally called “Visualize Your Data”.",
  "Основная навигация": "Main navigation",
  "Редактор диаграмм": "Chart editor",
  "Загрузите таблицу в формате CSV, настройте диаграмму и сохраните её в PNG или SVG.": "Upload a CSV file, customize your chart, and export it as PNG or SVG.",
  "Начать работать": "Get started",
  "Навык для ИИ-агентов": "Skill for AI agents",
  "Прикрепите таблицу и опишите задачу в чате. Агент построит диаграмму, которую можно доработать в Vizdata.": "Attach a spreadsheet in chat and tell the agent what to plot. You can edit the chart in Vizdata.",
  "На GitHub": "View on GitHub",
  "Агент построил график продаж по месяцам из CSV и подготовил файлы PNG, SVG и JSON": "An agent turns a CSV file into a monthly sales chart and provides PNG, SVG and JSON files",
  "Редактор со столбчатой диаграммой и панелями настроек": "Chart editor showing a column chart and its settings panels",
  "Стартовый экран Vizdata с рейтингами фильмов «Звёздных войн» и свёрнутыми разделами боковых панелей": "Vizdata start screen showing Star Wars film ratings with all sidebar sections collapsed",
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
  "визуализируй свои данные": "visualize your data",
  "для людей от людей": "for people, by people",
  "Обводка форм": "Shape outline",
  "Цвет обводки": "Outline color",
  /* Mobile introduction */
  "Данные → диаграмма → история": "Data → chart → story",
  "Ваши данные. Ваше оформление.": "Your data. Your design.",
  "Создавайте диаграммы для статей, отчётов и презентаций прямо в браузере. Загрузите CSV, настройте оформление и сохраните результат в PNG или SVG.": "Create charts for articles, reports and presentations right in your browser. Import a CSV, customize the design and export to PNG or SVG.",
  "Редактор работает только на компьютере": "The editor is desktop-only",
  "Откройте этот сайт на ноутбуке или настольном компьютере, чтобы создавать и редактировать диаграммы.": "Open this site on a laptop or desktop computer to create and edit charts.",
  "Так выглядит редактор на компьютере": "A look at the desktop editor",
  "От таблицы к диаграмме": "From table to chart",
  "Укажите, что хотите показать, и мастер предложит подходящие диаграммы. Чтобы сравнить рост и спад, выделите отрицательные значения цветом на столбчатой, брусковой или леденцовой диаграмме.": "Tell the chart guide what you want to show and it will suggest charts. To compare gains and losses, highlight negative values in a column, bar or lollipop chart.",
  "Оформление под вашу задачу": "Design for your needs",
  "Настраивайте шрифты, цвета, оси, подписи и размеры. Сохраняйте проекты, чтобы продолжить позже.": "Customize fonts, colors, axes, labels and dimensions. Save your projects to pick up where you left off.",
  "О проекте на GitHub": "About the project on GitHub",
  "Бесплатный проект с открытым исходным кодом (MIT)": "Free and open source (MIT)",
  "Разработано с помощью ИИ": "Developed with AI assistance",
  "Редактор Vizdata разработан с помощью ИИ": "Vizdata was developed with AI assistance",

  "Числовой формат": "Number format",
  "Настроить": "Settings for",
  "Общий формат": "Global format",
  "Легенда градиента": "Gradient legend",
  "Шкала размеров пузырьков": "Bubble size scale",
  "Засечки оси X": "X-axis ticks",
  "Засечки оси Y": "Y-axis ticks",
  "Концевые значения": "End values",
  "Формат записи": "Format",
  "Вернуть общий формат": "Use global format",
  "Применяется ко всем числовым подписям.": "Applies to all numeric labels.",
  "Отдельно настроены": "Individual formats",
  "Действует отдельный формат.": "This element has its own format.",
  "Сейчас действует общий формат.": "Currently using the global format.",
  "Код формата D3": "D3 format code",
  "Разделители": "Separators",
  "Пример": "Example",
  "В режиме «Авто» разделители зависят от локали данных.": "In Auto mode, separators follow the data locale.",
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
  "Прозрачность обводки": "Outline opacity",
  "Жирный": "Bold",
  "Курсив": "Italic",
  "Толщина": "Thickness",
  "Длина": "Length",
  "Значение": "Value",
  "Ряд": "Series",
  "Сохранить": "Save",
  "Загрузить": "Load",
  "Импорт…": "Import…",
  "авто": "auto",
  "все": "all",
  "— нет —": "— none —",

  /* ── Диаграммы ── */
  "Диаграммы": "Charts",
  "Вид графика": "Chart type",
  "Помощь с выбором": "Help me choose",
  "Столбчатая": "Column",
  "Брусковая": "Bar",
  "Столбчатая с группировкой": "Grouped column",
  "Столбчатая с накоплением": "Stacked column",
  "Столбчатая нормированная": "100% stacked column",
  "Брусковая с группировкой": "Grouped bar",
  "Брусковая с накоплением": "Stacked bar",
  "Брусковая нормированная": "100% stacked bar",
  "Брусковая с наложением (Bullet)": "Horizontal bullet",
  "Столбчатая с наложением (Bullet)": "Vertical bullet",
  "Гантельная горизонтальная": "Horizontal dumbbell",
  "Гантельная вертикальная": "Vertical dumbbell",
  "Леденцовая горизонтальная": "Lollipop horizontal",
  "Леденцовая вертикальная": "Lollipop vertical",
  "Линейный график": "Line",
  "Ступенчатый график (до значения)": "Step line (before)",
  "Ступенчатый график (после значения)": "Step line (after)",
  "Площадная с накоплением": "Stacked area",
  "Точечная": "Scatter",
  "Пузырьковая": "Bubble",
  "Размер (площадь круга)": "Size (circle area)",
  "Макс. диаметр круга": "Max. circle diameter",
  "Значение размера": "Size value",
  "Легенда цветов": "Color legend",
  "Легенда размеров": "Size legend",
  "Расположение легенд": "Legend layout",
  "Друг над другом": "Stacked",
  "Между легендами": "Gap between legends",
  "Для размещения в один ряд уменьшите интервал или увеличьте ширину холста.": "Reduce the gap or widen the canvas to fit the legends side by side.",
  "Заголовок шкалы размеров": "Size legend title",
  "Название столбца": "Column name",
  "Число кругов в легенде": "Circles in size legend",
  "Крайние значения шкалы": "Scale endpoint labels",
  "Под шкалой": "Below the scale",
  "Над шкалой": "Above the scale",
  "По бокам": "On either side",
  "Выберите числовой столбец для размера кругов.": "Select a numeric column for circle size.",
  "Пропущено строк: {n}. Нужны обе координаты и размер больше нуля.": "Rows skipped: {n}. Both coordinates and a positive size are required.",
  "Тепловая карта": "Heatmap",
  "Гистограмма": "Histogram",
  "Единицы зазора": "Gap unit",
  "Столбец с наблюдениями": "Observation column",
  "Как задать интервалы": "Define bins",
  "По количеству": "By number of bins",
  "По ширине": "By bin width",
  "Вручную": "Manually",
  "Число интервалов": "Number of bins",
  "Ширина интервала": "Bin width",
  "Границы интервалов": "Bin edges",
  "Укажите границы по возрастанию через точку с запятой или с новой строки.": "Enter increasing values separated by semicolons or line breaks.",
  "Значение на границе попадает в правый интервал. Последний интервал включает обе границы.": "Values on a boundary go into the bin on the right. The final bin includes both edges.",
  "Учитывать ширину при расчёте высоты": "Adjust height for bin width",
  "Для интервалов разной ширины можно разделить число наблюдений на ширину. Тогда количество покажет площадь столбца.": "For unequal bins, divide the count by the bin width so the bar area represents the count.",
  "Интервал": "Bin",
  "Число наблюдений": "Observations",
  "Число наблюдений на единицу": "Observations per unit",
  "В столбце нет числовых значений.": "The column contains no numeric values.",
  "Укажите целое число интервалов от 1 до 500.": "Enter an integer from 1 to 500.",
  "Ширина интервала должна быть больше нуля.": "Bin width must be positive.",
  "Укажите хотя бы две числовые границы.": "Enter at least two numeric edges.",
  "Границы должны возрастать без повторов.": "Edges must increase without duplicates.",
  "Слишком много интервалов. Допускается до 500.": "Too many bins. The limit is 500.",
  "Не удалось рассчитать интервалы. Проверьте границы и ширину.": "Unable to calculate bins. Check the edges and width.",
  "За пределами интервалов — {n}.": "Outside the bins — {n}.",
  "Пустых или нечисловых значений — {n}.": "Blank or non-numeric values — {n}.",
  "Интервалов — {bins}. Учтено наблюдений — {count}.": "Bins — {bins}. Observations included — {count}.",

  "Примеры": "Examples",
  "Выбрать пример": "Choose an example",

  /* ── Данные ── */
  "Данные": "Data",
  "Пропуски в линии": "Missing line values",
  "Разрывать линию": "Break the line",
  "Соединять соседние точки": "Connect adjacent points",
  "Сопоставление полей": "Field mapping",
  "Где находятся ряды": "Series location",
  "В одном столбце": "In one column",
  "В отдельных столбцах": "In separate columns",
  "Столбец с названиями рядов": "Series name column",
  "Первый ряд": "First series",
  "Второй ряд": "Second series",
  "Поменять ряды местами": "Swap series",
  "— Выберите ряд —": "— Select a series —",
  "Ось X / категория": "X axis / category",
  "Ось Y / значение": "Y axis / value",
  "Ось X / значение": "X axis / value",
  "Ось Y / категория": "Y axis / category",
  "Ряд / серия (цвет)": "Series (color)",
  "Ось X / столбцы": "X axis / columns",
  "Ось Y / строки": "Y axis / rows",
  "Значение (цвет)": "Value (color)",
  "Поменять оси X и Y": "Swap X and Y axes",
  "Подпись точки (имя)": "Point label (name)",
  "Таблица": "Table",
  "Загрузите CSV или вставьте новую таблицу. Здесь можно редактировать столбцы, строки и ячейки, сортировать данные по столбцу и преобразовать таблицу в плоскую.":
    "Load a CSV or paste a new table. You can edit columns, rows and cells, sort by column and unpivot the table.",
  "Сортировать столбец {n} по возрастанию": "Sort by column {n} in ascending order",
  "Сортировать столбец {n} по убыванию": "Sort by column {n} in descending order",
  "Очистить таблицу": "Clear table",
  "Вставить из буфера": "Paste from clipboard",
  "Заменить таблицу данными из буфера. Первая строка содержит заголовки.":
    "Replace the table with clipboard data. The first row contains column headers.",
  "Буфер обмена": "Clipboard",
  "В буфере обмена нет текста.": "The clipboard contains no text.",
  "Браузер не разрешил доступ к буферу обмена.": "The browser blocked clipboard access.",
  "Прямая вставка в этом браузере недоступна.": "Direct paste is unavailable in this browser.",
  "Нажмите здесь правой кнопкой мыши и выберите «Вставить»": "Right-click here and choose Paste",
  "До 10 МиБ, 10 000 строк, 100 столбцов и 200 000 ячеек без строки заголовков.":
    "Up to 10 MiB, 10,000 rows, 100 columns and 200,000 cells, excluding the header row.",
  "Разделитель полей": "Field delimiter",
  "Локаль данных": "Data locale",
  "Изменить локаль": "Change locale",
  "Английская (США)": "English (US)",
  "Русская (Россия)": "Russian (Russia)",
  "По локали данных": "Use data locale",
  "Запятая (,)": "Comma (,)",
  "Точка с запятой (;)": "Semicolon (;)",
  "Табуляция": "Tab",
  "Вертикальная черта (|)": "Pipe (|)",
  "Формат исходных данных": "Source format",
  "Распознанные числа, даты и время выровнены вправо.": "Recognized numbers, dates and times are right-aligned.",
  "Десятичный знак": "Decimal separator",
  "Дата": "Date",
  "В источнике — {value}": "Source value — {value}",
  "Апостроф (12’345)": "Apostrophe (12’345)",
  "ДД.ММ.ГГГГ (31.12.2026)": "DD.MM.YYYY (31.12.2026)",
  "ММ/ДД/ГГГГ (12/31/2026)": "MM/DD/YYYY (12/31/2026)",
  "ГГГГ-ММ-ДД (2026-12-31)": "YYYY-MM-DD (2026-12-31)",
  "Подходят точка, косая черта и дефис. Даты ISO распознаются всегда.":
    "Use periods, slashes or hyphens. ISO dates are always recognized.",
  "Время": "Time",
  "24 часа (14:30)": "24-hour (14:30)",
  "12 часов (2:30 PM)": "12-hour (2:30 PM)",
  "Оба формата": "Both formats",
  "Точка (1.25)": "Period (1.25)",
  "Запятая (1,25)": "Comma (1,25)",
  "Загрузить CSV": "Load CSV",
  "Загрузить CSV…": "Load CSV…",
  "Скачать CSV": "Download CSV",
  "Числа, даты и время сохранятся в том же формате, что и в таблице.": "Numbers, dates and times will be saved as shown in the table.",
  "В плоскую таблицу…": "Unpivot table…",
  "Преобразовать": "Unpivot",
  "Вернуть исходную таблицу": "Restore source table",
  "Без преобразования": "Keep original layout",
  "Выделены заголовки. Каждая ячейка за их пределами станет отдельной строкой.":
    "Headers are highlighted. Each remaining cell will become a separate row.",
  "После преобразования ({rows} × {cols})": "After unpivoting ({rows} × {cols})",
  "Нажмите на ячейку или заголовок для правки. Стрелки в заголовке сортируют всю таблицу.":
    "Click a cell or header to edit it. The arrows in each header sort the entire table.",
  "Вставьте таблицу с заголовками или введите данные вручную.":
    "Paste a table with headers or enter data manually.",
  "Выбрать строку {n}": "Select row {n}",
  "Выбрать столбец {n}": "Select column {n}",
  "Выбрать строки на странице": "Select rows on this page",
  "Выбрано строк  {rows}": "Selected rows  {rows}",
  "Выбрано столбцов  {cols}": "Selected columns  {cols}",
  "Выбрано строк {rows}, столбцов {cols}": "Selected rows {rows}, columns {cols}",
  "Оставьте хотя бы одну строку данных и один столбец.": "Keep at least one data row and one column.",
  "Снять выделение": "Clear selection",
  "Удалить выбранное": "Delete selected",
  "История таблицы": "Table history",
  "История проекта": "Project history",
  "Отменить действие": "Undo",
  "Повторить действие": "Redo",
  "Отменить действие (Ctrl+Z / ⌘Z)": "Undo (Ctrl+Z / ⌘Z)",
  "Повторить действие (Ctrl+Y / Ctrl+Shift+Z / ⌘⇧Z)": "Redo (Ctrl+Y / Ctrl+Shift+Z / ⌘⇧Z)",
  "Имена полей на диаграмме — {names}": "Chart field names — {names}",
  "Строки {rows} Столбцы {columns}": "Rows {rows} Columns {columns}",
  "Строка {row}, столбец {col}": "Row {row}, column {col}",
  "Заголовок столбца {col}": "Column {col} header",
  "Страница": "Page",
  "Предыдущая страница": "Previous page",
  "Следующая страница": "Next page",
  "из {n}": "of {n}",
  "Таблица обновлена": "Table updated",
  "В таблице больше 10 000 строк данных.": "The table exceeds 10,000 data rows.",
  "В таблице больше 100 столбцов.": "The table exceeds 100 columns.",
  "В таблице больше 200 000 ячеек данных.": "The table exceeds 200,000 data cells.",
  "Размер CSV превышает 10 МиБ.": "The CSV exceeds 10 MiB.",
  "В CSV не закрыты кавычки.": "The CSV contains an unclosed quote.",
  "Нужны строка заголовков и хотя бы одна строка данных.":
    "The table needs a header and at least one data row.",
  "Закрыть": "Close",
  "Плоская таблица": "Long format",
  "Столбцы заголовков слева": "Header columns on the left",
  "Строки заголовков сверху": "Header rows at the top",
  "Строка": "Row",
  "Столбец": "Column",
  "Заголовок строки": "Row header",
  "Заголовок столбца": "Column header",
  "Отмена": "Cancel",
  "Для преобразования нужны как минимум две строки и два столбца.": "Unpivoting requires at least two rows and two columns.",
  "Оставьте хотя бы одну строку и один столбец для значений.": "Leave at least one row and one column for values.",
  "Не удалось прочитать файл CSV.": "Couldn't read the CSV file.",
  "Таблица преобразована ({rows})": "Table unpivoted ({rows})",
  "Нет данных для экспорта CSV": "No data to export as CSV",
  "CSV выгружен ({rows})": "CSV exported ({rows})",
  "Мои данные (CSV)": "My data (CSV)",

  /* ── Наборы данных ── */
  "Продажи по месяцам": "Monthly sales",
  "Категории": "Categories",
  "Доли браузеров": "Browser share",
  "Точки (x, y)": "Points (x, y)",
  "Точки (имя, x, y)": "Points (name, x, y)",
  "10 значений (десятки тысяч)": "10 values (tens of thousands)",
  "Несколько рядов": "Multiple series",
  "Выберите категорию, значение и поле ряда.": "Select a category, value and series field.",
  "Для сравнения нужны два ряда или два числовых столбца.": "Choose two series or two numeric columns to compare.",
  "Выберите два разных ряда для сравнения.": "Select two different series to compare.",
  "В категории «{category}» ожидается число.": "Expected a number in category “{category}”.",
  "В категории «{category}» несколько значений ряда «{series}».": "Category “{category}” has more than one value for “{series}”.",
  "В выбранных рядах нет числовых значений.": "The selected series have no numeric values.",
  "Тепловая карта: регионы × месяцы": "Heatmap: regions × months",
  "10 рядов × 200 дней": "10 series × 200 days",

  /* ── Текст ── */
  "Текст": "Text",
  "Заголовок и подзаголовок": "Title and subtitle",
  "Заголовок": "Title",
  "Подзаголовок": "Subtitle",
  "Выравнивание": "Alignment",
  "Выравнивание футера": "Footer alignment",
  "Введите заголовок": "Enter a title",
  "Введите подзаголовок": "Enter a subtitle",
  "Введите комментарий": "Enter a comment",
  "Укажите источники": "Enter sources",
  "Введите копирайт": "Enter a copyright notice",
  "Вставить знак копирайта": "Insert copyright symbol",
  "Сбросить тексты": "Reset text",
  "Сбросить тексты?": "Reset text?",
  "Заголовок, подзаголовок, комментарий, источники и копирайт будут удалены. Заголовками осей снова станут имена столбцов. Настройки осей и фасетов сохранятся. Действие можно отменить.": "This will clear the title, subtitle, comment, sources and copyright notice. Axis titles will revert to the column names. Axis and facet settings will stay unchanged. You can undo this action.",
  "Легенда": "Legend",
  "Заголовок легенды": "Legend title",
  "Заголовки осей": "Axis titles",
  "Заголовок оси X": "X axis title",
  "Заголовок оси Y": "Y axis title",
  "пусто — без подписи": "empty — no title",
  "Вернуть имена столбцов": "Reset to column names",
  "Подписи внизу": "Bottom captions",
  "Комментарий под диаграммой": "Comment below the chart",
  "Необязательно": "Optional",
  "Копирайт в футере": "Footer copyright",
  "Источники в футере": "Footer sources",
  "Подзаголовок диаграммы": "Chart subtitle",
  "Источник: тестовые данные": "Source: sample data",
  "© Визуализируй свои данные. 2026": "© Visualize Your Data. 2026",
  "Сообщить о баге": "Report a bug",

  /* ── Спецсимволы в текстах ── */
  "Специальные символы": "Special characters",
  "Поставьте курсор в текстовое поле.": "Place the cursor in a text field.",
  "Перенос строки": "Line break",
  "Мягкий перенос": "Soft hyphen",
  "Место переноса": "Zero-width space",
  "мягкий перенос (дефис при переносе)": "soft hyphen (hyphen when wrapped)",
  "место переноса (нулевая ширина)": "break opportunity (zero width)",
  "Неразрывный дефис": "Non-breaking hyphen",

  /* ── Типограф ── */
  "Типограф": "Typography",
  "Загружаем правила…": "Loading rules…",
  "Загрузить правила повторно": "Retry loading rules",
  "Кнопка исправляет тексты диаграммы. Данные в таблице не меняются.": "The button formats chart text. Table data stays unchanged.",
  "Правила зависят от локали в разделе «Данные».": "Rules follow the locale selected under Data.",
  "Применить к текстам": "Format chart text",
  "Ёфикатор": "Restore ё",
  "Восстановить букву ё в текстах диаграммы": "Restore the Russian letter ё in chart text",
  "К предыдущему слову": "Previous word",
  "Закрыть без изменений": "Close without saving changes",
  "Заменить «е» на «ё»?": "Replace “е” with “ё”?",
  "Да, заменить": "Yes, replace",
  "Нет, оставить «е»": "No, keep “е”",
  "Не удалось загрузить словарь. Попробуйте ещё раз.": "The dictionary could not be loaded. Please try again.",
  "Сбросить настройки типографа": "Reset typography settings",
  "Настройки типографа сброшены": "Typography settings reset",
  "Тексты исправлены. Можно отменить одним действием.": "Text formatted. Undo all changes in one step.",
  "Изменений нет": "No changes",
  "Знаки и пробелы": "Punctuation and spacing",
  "Кавычки": "Quotes",
  "По языку текста": "Match text language",
  "Не менять": "Keep original",
  "Тире в тексте": "Em dashes",
  "Диапазоны": "Ranges",
  "Многоточие и повторы": "Ellipses and repeats",
  "Неразрывные пробелы": "Non-breaking spaces",
  "В поле вы увидите «{code}», на диаграмме — «{example}».": "The field shows “{code}”. The chart shows “{example}”.",
  "Убирать лишние пробелы": "Remove extra spaces",
  "После предлогов": "After prepositions",
  "После союзов": "After conjunctions",
  "После междометий": "After interjections",
  "С частицами": "With particles",
  "После артиклей": "After articles",
  "Связать a, an и the со следующим словом": "Keep a, an and the with the next word",
  "Инициалы": "Initials",
  "Числа": "Numbers",
  "Разделители взяты из подписей значений. Для заголовков осей действуют настройки осей.": "Numbers follow the value label settings. Axis titles use the separators set for the axes.",
  "Знак минуса": "Minus sign",
  "Единицы и проценты": "Units and percent",
  "Суммы и валюта": "Currency amounts",
  "Заменить дефис между словами на длинное тире": "Replace a spaced hyphen with an em dash",
  "Поставить среднее тире между числами, месяцами и днями недели": "Use an en dash for ranges of numbers, months and weekdays",
  "Заменить три точки многоточием и убрать повторяющиеся знаки": "Use an ellipsis for three dots and remove repeated punctuation",
  "Поставить неразрывный пробел между инициалами и фамилией": "Keep initials and the surname on the same line",
  "Заменить дефис перед отрицательным числом на минус": "Use a minus sign before negative numbers",
  "Связать число с единицей измерения и убрать пробел перед процентом": "Keep numbers with their units and remove spaces before percent signs",
  "Использовать разделители диаграммы и поставить знак валюты по локали данных": "Use the chart’s number separators and place the currency symbol according to the data locale",

  /* ── Экспорт и проект ── */
  "Экспорт": "Export",
  "Встраивать шрифты в SVG": "Embed fonts in SVG",
  "Упростить SVG": "Simplify SVG",
  "Для графических редакторов. Текст остаётся редактируемым. Шрифты не встраиваются, поэтому их нужно установить на компьютере.":
    "For graphics editors. Text stays editable. Fonts are not embedded, so install them on your computer.",
  " (упрощённый, без шрифтов)": " (simplified, no embedded fonts)",
  "Не удалось упростить SVG": "Could not simplify the SVG",
  "Без встраивания файл меньше, но для точного отображения нужны установленные шрифты.":
    "Without embedding, the file is smaller, but the same fonts must be installed to display it correctly.",
  "Проект": "Project",

  /* ── Горячие клавиши ── */
  "Горячие клавиши": "Keyboard shortcuts",
  "Свернуть всё": "Collapse all",
  "Развернуть всё": "Expand all",
  "Отменить": "Undo",
  "Повторить": "Redo",
  "колесо": "scroll",
  "Сдвиг холста": "Pan canvas",
  "Пробел": "Space",
  "мышь": "drag",
  "Следующий элемент": "Next item",
  "Выбрать": "Select",
  "Фильтры в разделе «Все диаграммы»": "Filters in All charts",
  "Вставить данные": "Paste data",
  "На ячейку вниз": "Move down one cell",
  "Новая строка в ячейке": "Line break in a cell",
  "Закрыть окно": "Close dialog",
  "Сменить фильтр": "Switch filter",
  "Первый или последний": "First or last filter",

  /* ── Масштаб холста ── */
  "Масштаб холста": "Canvas zoom",
  "Уменьшить": "Zoom out",
  "Увеличить": "Zoom in",
  "Вписать в экран": "Fit to Screen",
  "Уменьшить (−10%). Масштаб колесом: ⌘/Ctrl + прокрутка или pinch на трекпаде": "Zoom out (−10%). Wheel zoom: ⌘/Ctrl + scroll or trackpad pinch",
  "Увеличить (+10%). Масштаб колесом: ⌘/Ctrl + прокрутка или pinch на трекпаде": "Zoom in (+10%). Wheel zoom: ⌘/Ctrl + scroll or trackpad pinch",
  "Сбросить до 100%": "Reset to 100%",

  /* ── Правая панель: навигация и шаблоны ── */
  "Найти раздел": "Find a section",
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
  "Ячейка": "Cell",

  /* ── Размер и поля ── */
  "Размер": "Size",
  "Ширина файла": "File width",
  "Высота файла": "File height",
  "Поля диаграммы": "Chart margins",
  "Верхнее": "Top",
  "Нижнее": "Bottom",
  "Левое": "Left",
  "Правое": "Right",

  /* ── Внутренние границы ── */
  "Внутренние границы": "Inner margins",
  "Дополнительно к полям макета и отступам текстов. По умолчанию — 0.":
    "In addition to layout margins and text spacing. Default is 0.",
  "Верхний": "Top",
  "Нижний": "Bottom",
  "Левый": "Left",
  "Правый": "Right",

  /* ── Зона построения ── */
  "Зона построения": "Plot area",
  "Заливка": "Fill",
  "Цвет заливки": "Fill color",
  "Рамка": "Border",
  "Если сетка отключена на обеих осях, рамку тоже лучше убрать.": "If gridlines are off on both axes, consider hiding the border too.",
  "Цвет рамки": "Border color",
  "Толщина рамки": "Border width",

  /* ── Отступы текстов ── */
  "Отступы текстов": "Text spacing",
  "Верхний отступ": "Top spacing",
  "Отступ между": "Spacing between",
  "Нижний отступ": "Bottom spacing",
  "Между заголовком и рядом": "Between title and items",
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
  "Размер шрифта": "Font size",
  "Интерлиньяж": "Line height",
  "Единицы интерлиньяжа": "Line height unit",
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
  "С обеих сторон": "Both sides",
  "Убрать ось": "Hide axis",
  "Заголовок оси": "Axis title",
  "Показывать заголовок оси": "Show axis title",
  "До подписей засечек": "To tick labels",
  "Линия оси": "Axis line",
  "Засечки и подписи": "Ticks and labels",
  "Показывать засечки": "Show ticks",
  "Цвет засечек": "Tick color",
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
  "Часы, минуты и секунды": "Hours, minutes and seconds",
  "12 часов (AM/PM)": "12-hour clock (AM/PM)",
  "Используйте %H для часов, %M для минут, %S для секунд. Для 12-часового формата используйте %I:%M %p.": "Use %H for hours, %M for minutes and %S for seconds. For a 12-hour clock, use %I:%M %p.",
  "Дата и время": "Date and time",
  "Свой формат": "Custom format",
  "Автоматически": "Automatic",
  "Целое число без разделителей": "Integer without digit grouping",
  "Целое число с разделителем": "Integer with digit grouping",
  "Один знак после запятой": "One decimal place",
  "Два знака после запятой": "Two decimal places",
  "Проценты": "Percent",
  "Проценты с одним десятичным знаком": "Percent with one decimal place",
  "Сокращённая запись (SI)": "SI abbreviation",
  "Научная запись": "Scientific notation",
  "После точки укажите число знаков дробной части. Добавьте f для обычного числа или % для перевода доли в проценты.": "Enter a period followed by the number of decimal places. Add f for a regular number or % to convert a fraction to a percentage.",
  "Запятая перед точкой группирует разряды. Код одинаков для всех локалей, меняется только запись числа.": "A comma before the period groups digits. All locales use the same code. The result uses your chosen separators.",
  "Если в таблице уже указаны проценты, впишите знак % в суффикс, чтобы сохранить величину.": "If your data already contains percentages, add % as a suffix to keep the value unchanged.",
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
  "Положение линий": "Line position",
  "По засечкам": "At ticks",
  "Между засечками": "Between ticks",
  "Протяжённость линий": "Line extent",
  "В области построения": "Plot area only",
  "До внешнего края подписей": "To the outer edge of labels",
  "Непрерывная сетка в фасетах": "Continuous grid across facets",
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
  "Добавить точку": "Add stop",
  "Из данных (min–max)": "From data (min–max)",
  "Удалить точку": "Remove stop",
  "Диапазон данных: {min} … {max}": "Data range: {min} … {max}",
  "Легенда шкалы": "Scale legend",
  "Ширина градиента": "Gradient width",

  /* ── Заливка и палитра ── */
  "Заливка и палитра": "Fill and palette",
  "Цвет элементов": "Element color",
  "Подсвечивать отрицательные значения": "Highlight negative values",
  "Цвет отрицательных значений": "Negative value color",
  "Для значений ниже нуля этот цвет заменяет цвет ряда и у кружка, и у ножки.": "For values below zero, this color replaces the series color on both the dot and the stem.",
  "Фон": "Background",
  "Цвета рядов": "Series colors",
  "Непрозрачность первого ряда": "First series opacity",
  "Непрозрачность второго ряда": "Second series opacity",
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
  "Зазор": "Gap",
  "Зазор между": "Gap between",
  "Фиксированная ширина": "Fixed width",
  "Зазор между столбиками": "Gap between columns",
  "Зазор между ячейками": "Cell gap",
  "Радиус скругления": "Corner radius",
  "Ширина": "Width",
  "Толщина ножки": "Stem width",
  "Форма головки": "Head shape",
  "Штрих параллелен оси категорий и перпендикулярен ножке. При ширине 100% штрих занимает весь шаг между категориями, а в группе — место одного ряда.":
    "Ticks run parallel to the category axis and perpendicular to the stem. A width of 100% spans one category step or, in a group, the space for one series.",
  "Ширина полос": "Bar widths",
  "Единица ширины первой полосы": "First bar width unit",
  "Единица ширины второй полосы": "Second bar width unit",
  "Проценты считаются от ширины ячейки категории. Более узкая полоса всегда сверху.":
    "Percentages refer to the category band. The thinner bar is always on top.",
  "Штрих перпендикулярен связующей линии. Ширина 100% равна шагу между категориями.":
    "Ticks are perpendicular to the connector. A width of 100% spans one category step.",
  "Если точки перекрываются, точка второго ряда сверху.":
    "Where points overlap, the second series is on top.",
  "Связующая линия": "Connector",
  "Цвет линии": "Line color",
  "По первому ряду": "First series",
  "По второму ряду": "Second series",
  "По максимуму в паре": "Higher value in each pair",
  "По минимуму в паре": "Lower value in each pair",
  "Свой цвет": "Custom color",
  "Непрозрачность": "Opacity",
  "0 — ножка скрыта": "0 — stem hidden",
  "Диаметр окружности": "Head diameter",
  "0 — головка скрыта": "0 — head hidden",
  "Толщина линий": "Line width",
  "Форма точки": "Point shape",
  "Круг": "Circle",
  "Штрих": "Tick",
  "Диаметр точки": "Point diameter",
  "Толщина штриха": "Tick thickness",
  "Ширина штриха": "Tick width",
  "Единица ширины штриха": "Tick width unit",
  "Штрих параллелен оси категорий. Ширина 100% равна шагу между категориями. Если обе оси числовые, штрих идёт вдоль X, а после перестановки осей — вдоль Y.":
    "Ticks run parallel to the category axis. A width of 100% spans one category step. With two numeric axes, ticks run along X until you swap axes, then along Y.",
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
  "Сдвиг по горизонтали": "Horizontal offset",
  "Сдвиг по вертикали": "Vertical offset",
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
  "Диаметр маркера": "Marker diameter",
  "Обводка маркера": "Marker stroke",
  "Цвет обводки": "Stroke color",
  "Толщина обводки": "Stroke width",

  /* ── Концевые маркеры ── */
  "Концевые маркеры": "End markers",
  "Концевые подписи": "End labels",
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
  "По горизонтали": "Horizontal",
  "По вертикали": "Vertical",
  "Шрифт, размер, цвет и начертание — в разделе «Надписи» (Концевая подпись — ряд / значение).":
    "Font, size, color and face are in the Text styles section (End label — series / value).",
  "Слева (начало линии)": "Left (line start)",
  "Справа (конец линии)": "Right (line end)",

  /* ── Легенда ── */
  "Показывать легенду": "Show legend",
  "Вернуть имя столбца": "Reset to column name",
  "Чтобы показать легенду цветов, выберите столбец ряда в разделе «Данные».":
    "To show the color legend, select a series column under Data.",
  "Маркер в легенде": "Legend marker",
  "Квадрат ■": "Square ■",
  "Круг ●": "Circle ●",
  "Линия": "Line",
  "Высота маркера": "Marker height",
  "Между элементами": "Item spacing",
  "Подпись у маркера": "Label alignment",

  /* ── Статусы ── */
  "Готово {type} ({w}×{h})": "Ready {type} ({w}×{h})",
  "Ошибка: ": "Error: ",
  "Экспорт PNG {n}×…": "Exporting PNG {n}×…",
  "PNG {n}×: график…": "PNG {n}×: chart…",
  "PNG {n}×: надписи…": "PNG {n}×: text…",
  "Сохранено: PNG {n}×": "Saved: PNG {n}×",
  "Ошибка PNG: ": "PNG error: ",
  "Экспорт SVG…": "Exporting SVG…",
  "Сохранено: SVG": "Saved: SVG",
  " (шрифты как в превью)": " (fonts as in the preview)",
  " (без встраивания шрифтов)": " (without embedding fonts)",
  " (шрифты встроены)": " (fonts embedded)",
  " (шрифты не встроены)": " (fonts not embedded)",
  "Проект сохранён ({rows})": "Project saved ({rows})",
  "Проект сохранён в JSON": "Project saved to JSON",
  "Проект загружен ({rows}){name}": "Project loaded ({rows}){name}",
  "Проект загружен из JSON": "Project loaded from JSON",
  "Не удалось прочитать CSV из проекта: ": "Could not read the CSV from the project: ",
  "Не удалось прочитать JSON: ": "Could not read the JSON: ",
  "CSV загружен": "CSV loaded",
  "CSV перечитан с новыми настройками": "CSV re-parsed with the new settings",
  "Ошибка CSV: ": "CSV error: ",
  "{n} строка": "{n} row",
  "{n} строки": "{n} rows",
  "{n} строк": "{n} rows",
  "Разделитель полей — {d}": "Field separator — {d}",
  "Десятичный знак — {dec}": "Decimal separator — {dec}",
  "точка с запятой": "semicolon",
  "табуляция": "tab",
  "вертикальная черта": "vertical bar",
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
  "Алексей Новичков": "Aleksei Novichkov",
  "Счастье для всех, даром, и пусть никто не уйдет обиженный!":
    "Happiness for everyone, free of charge, and let no one be left behind!"
};

/* Блоки с внутренней разметкой (<code>) переводятся целиком по data-i18n-html. */
const I18N_HTML = {
  "heatmap.stop": { ru: "Точка", en: "Stop" },
  "note.templates": {
    ru: `Для загрузки готового шаблона нажмите «Импорт…» и выберите JSON. Как добавить шаблон в список при запуске, описано в <a href="./help/index.html#ru/templates/s3" target="_blank" rel="noopener">руководстве</a>.`,
    en: `Click “Import…” to open a JSON template. See the <a href="./help/index.html#en/templates/s3" target="_blank" rel="noopener">guide</a> to add a template to the startup list.`
  },
  "note.localFonts": {
    ru: `Шрифты из <code>Fonts/</code> подключаются при открытии страницы. Кнопка «Обновить» работает через локальный сервер. Перед добавлением файлов прочтите <a href="./Fonts/README.txt" target="_blank" rel="noopener">инструкцию</a>.`,
    en: `Fonts in <code>Fonts/</code> load on startup. Reload requires a local server. See the <a href="./README.md" target="_blank" rel="noopener">guide</a> before adding files.`
  }
};

/* Содержимое предустановленных наборов: имена полей и категориальные значения. */
const I18N_DATA_TERMS = {
  "Дата": "Date",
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
  "pairFirst", "pairSecond", "pairFirstName", "pairSecondName", "pairHint",
  "chartFrame", "viz", "status", "appMeta", "chartHelp",
  "csvName", "csvSourceName", "csvTablePreview", "csvTableHint", "localFontsStatus", "tplNote", "heatmapDataRange",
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
  if (I18N_SKIP_TAGS.has(node.tagName) || node.translate === false) return;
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
    if (I18N_SKIP_TAGS.has(el.tagName) || el.translate === false) return true;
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
