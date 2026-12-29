// The web downloads, offline folder and handbook share the same tables.
function helpCsv(source, lang) {
  if (typeof source === 'string') {
    const { columns, rows } = examples[source][lang];
    source = [columns, ...rows.map((row) => columns.map((key) => row[key]))];
  }
  return '\uFEFF' + CsvParser.stringifyRecords(source);
}

// A guide section can use its displayed table, an exercise CSV or an existing project.
function sectionFile(id, lang, index) {
  const { csv, table, sample } = topics.pages[id][lang].sections[index];
  if ((!sample && !csv) || id === 'practice') return null;
  const source = sample || (csv === true ? table : csv);
  const key = typeof source === 'string' ? source : id + '-' + (index + 1);
  return { name: lang + '-' + key + '.csv', content: helpCsv(source, lang) };
}

function practiceFile(lang, index) {
  const task = topics.pages.practice[lang].sections[index];
  return {
    name: lang + '-practice-' + String(index + 1).padStart(2, '0') + '.csv',
    content: helpCsv(task.csv, lang),
  };
}

// Shared topic IDs preserve deep links when changing languages.
const topics = {
  "version": "0.2.0",
  "distribution": "https://datavizru.github.io/vizdata.zip",
  "course": {
    "book": "https://clauswilke.com/dataviz/introduction.html",
    "author": "https://clauswilke.com/",
    "quiz": "https://datavizru.github.io/vizdata/help/index.html"
  },
  "groups": [
    {
      "id": "intro",
      "ru": "Начало работы",
      "en": "Getting started",
      "icon": "compass",
      "ids": [
        "lesson",
        "download",
        "interface",
        "roles",
        "canvas",
        "history",
        "project"
      ]
    },
    {
      "id": "data",
      "ru": "Данные и содержание",
      "en": "Data and content",
      "icon": "table",
      "ids": [
        "dataStart",
        "csv",
        "table",
        "mapping",
        "select",
        "text",
        "typograph",
        "export"
      ]
    },
    {
      "id": "appearance",
      "ru": "Оформление",
      "en": "Chart design",
      "icon": "sliders",
      "ids": [
        "templates",
        "background",
        "docgrid",
        "size",
        "padding",
        "facets",
        "inside",
        "plot",
        "spacing",
        "fonts",
        "style",
        "format",
        "dates",
        "axisX",
        "axisY",
        "axes",
        "scale",
        "colors",
        "shapes",
        "projection",
        "labels",
        "markers",
        "ends",
        "legend"
      ]
    },
    {
      "id": "atlas",
      "ru": "Атлас диаграмм",
      "en": "Chart atlas",
      "icon": "columns",
      "ids": [
        "barSimple",
        "bar",
        "barStack",
        "barStackNorm",
        "bullet",
        "barhSimple",
        "barh",
        "barhStack",
        "barhStackNorm",
        "bulletH",
        "dumbbellH",
        "dumbbell",
        "lollipopH",
        "lollipop",
        "line",
        "lineStepBefore",
        "lineStepAfter",
        "area",
        "point",
        "bubble",
        "heatmap",
        "histogram"
      ]
    },
    {
      "id": "learn",
      "ru": "Обучение",
      "en": "Learn",
      "icon": "cap",
      "ids": [
        "basics",
        "compare",
        "timeline",
        "shares",
        "accessible",
        "intervals",
        "relations",
        "panels",
        "rates",
        "uncertainty",
        "review",
        "practice",
        "quiz"
      ]
    },
    {
      "id": "help",
      "ru": "Справочник",
      "en": "Reference",
      "icon": "book",
      "ids": [
        "shortcuts",
        "glossary",
        "faq"
      ]
    }
  ],
  "pages": {
    "quiz": {
      "id": "quiz",
      "related": ["basics", "compare", "practice"],
      "ru": {
        "title": "Тест по визуализации",
        "lead": "Срочно в номер! Редакция прислала десять пар диаграмм. Выберите в каждой паре вариант, который точнее передаёт смысл данных.",
        "sections": [
          {
            "title": "Как пройти тест",
            "text": [
              "Откройте **Справка → Обучение → Тест по визуализации**. В распакованном архиве откройте `help/index.html` и выберите тест в меню. Для этого интернет не нужен.",
              "Сначала вы сравните оформление и типы диаграмм. К концу смены придётся распознать ошибку в расчёте доли и оценить точность вывода. После каждого выбора редактор объяснит решение."
            ]
          },
          {
            "title": "Как считается результат",
            "text": [
              "Первый вопрос стоит 1 балл, второй — 3, третий — 5. Каждый следующий вопрос приносит на 2 балла больше. Последний стоит 19. За десять верных ответов можно набрать 100 баллов.",
              "Точность показывает долю верных ответов среди уже данных. Если ошибиться только в последнем вопросе, точность составит 90 %, а сумма баллов — 81 из 100."
            ]
          },
          {
            "title": "Как сохранить сертификат",
            "text": [
              "После десятого ответа откройте результаты. Введите имя и фамилию и скачайте сертификат в формате PDF. Браузер создаст его на вашем устройстве. Справка не отправляет и не сохраняет имена и ответы. Скачанный файл останется у вас."
            ]
          }
        ]
      },
      "en": {
        "title": "Data visualization quiz",
        "lead": "Stop the press! The newsroom sent ten pairs of charts. Choose the one in each pair that tells the story more accurately.",
        "sections": [
          {
            "title": "Take the quiz",
            "text": [
              "Open **Help → Learn → Data visualization quiz**. For offline use, open `help/index.html` in the extracted folder and select the quiz from the menu.",
              "Start with chart types and design. By the end of your shift, you will spot a misleading percentage and weigh the evidence for a claim. The editor explains every choice."
            ]
          },
          {
            "title": "How scoring works",
            "text": [
              "Question one is worth 1 point, question two is worth 3 and question three is worth 5. Each new question is worth 2 more points than the last. Question ten is worth 19. A perfect score is 100 points.",
              "Accuracy is the percentage of correct answers so far. If you miss only the last question, your accuracy is 90% and your score is 81 out of 100."
            ]
          },
          {
            "title": "Save a certificate",
            "text": [
              "After the last explanation, open the results. Enter your first and last names to download a PDF certificate. Your browser creates it on your device. Help never stores or sends names or answers. You keep the downloaded file."
            ]
          }
        ]
      }
    },
    "download": {
      "id": "download",
      "related": [
        "practice",
        "lesson",
        "csv"
      ],
      "ru": {
        "title": "Как скачать Vizdata",
        "lead": "В архиве есть редактор, справка и все таблицы практикума. Скачайте его один раз, чтобы работать без интернета.",
        "sections": [
          {
            "title": "Скачайте архив",
            "text": [
              "На компьютере откройте ссылку ниже и сохраните файл `vizdata.zip`. Обычно он попадает в папку «Загрузки»."
            ]
          },
          {
            "title": "Распакуйте и откройте редактор",
            "steps": [
              "В Windows нажмите на архив правой кнопкой мыши и выберите «Извлечь всё». На Mac дважды нажмите на архив.",
              "Откройте распакованную папку `vizdata`. Найдите в ней файл `index.html` рядом с папками `CSV` и `help`.",
              "Дважды нажмите на `index.html`. Редактор откроется в браузере. Если появится окно выбора роли, выберите **Автор**. Оставьте остальные файлы и папки на своих местах."
            ]
          },
          {
            "title": "Найдите таблицу к заданию",
            "text": [
              "В папке редактора откройте `CSV`, затем `practice`. Первые две буквы в имени файла обозначают язык, а последние две цифры — номер задания. Например, для первого задания на русском языке нужен `ru-practice-01.csv`.",
              "В редакторе нажмите **Данные → Загрузить CSV**. Выберите файл, проверьте заголовки и строки в окне таблицы и нажмите **Применить**."
            ],
            "note": "Если нужна только одна таблица, в справке нажмите «Скачать CSV» под заданием. В PDF можно открыть таблицу по ссылке на GitHub или сохранить её через панель «Вложения»."
          }
        ]
      },
      "en": {
        "title": "How to download Vizdata",
        "lead": "The ZIP file contains the editor, Help and all six practice tables in both languages. Download it once to work offline.",
        "sections": [
          {
            "title": "Download the ZIP file",
            "text": [
              "On your computer, use the link below to save `vizdata.zip`. You will usually find it in Downloads."
            ]
          },
          {
            "title": "Unzip the files and open the editor",
            "steps": [
              "On Windows, right-click the ZIP file and choose Extract All. On a Mac, double-click the ZIP file.",
              "Open the extracted `vizdata` folder. Find `index.html` next to the `CSV` and `help` folders.",
              "Double-click `index.html` to open the editor in your browser. If the role picker appears, choose **Author**. Keep the other files and folders in place."
            ]
          },
          {
            "title": "Find the table for your task",
            "text": [
              "In the editor folder, open `CSV`, then `practice`. The first two letters of each filename indicate the language. The last two digits give the task number. For example, the first task in English uses `en-practice-01.csv`.",
              "In the editor, choose **Data → Load CSV**. Select the file, check the headings and rows in the table window, then click **Apply**."
            ],
            "note": "For a single table, choose Download CSV below the task in Help. In the PDF, you can open the table on GitHub or save it from the Attachments panel."
          }
        ]
      }
    },
    "interface": {
      "id": "interface",
      "ru": {
        "title": "Знакомство с редактором",
        "lead": "В Vizdata вы выбираете данные слева, видите результат в центре и настраиваете оформление справа.",
        "sections": [
          {
            "title": "Как открыть редактор",
            "text": [
              "Откройте Vizdata в браузере на компьютере. Если у вас есть копия редактора, откройте файл `index.html` в папке Vizdata. Оставьте рядом с ним остальные папки комплекта. Так редактор сможет загрузить шрифты и работать без интернета.",
              "В окне выбора роли нажмите **RUS**, затем **Автор**. Если редактор уже открыт, язык можно изменить в шапке, а роль — над левой панелью. Настройка **Данные → Локаль данных** задаёт формат чисел и дат на диаграмме. При загрузке CSV проверьте отдельно, как они записаны в файле."
            ],
            "note": "Если видите только описание и картинку, разверните окно на весь экран. На телефоне доступен просмотр. Чтобы внести правки, откройте редактор на компьютере."
          },
          {
            "title": "Где что находится",
            "table": [
              [
                "Место",
                "Что здесь делать"
              ],
              [
                "Вверху",
                "Нажмите **Справка**, чтобы открыть руководство в новой вкладке. В справке выберите **RUS** или **ENG**, затем **Скачать PDF**. Логотип в справке откроет редактор ещё в одной вкладке."
              ],
              [
                "Слева",
                "Выбрать вид графика, загрузить таблицу, написать текст, скачать картинку или сохранить проект."
              ],
              [
                "В центре",
                "Проверить диаграмму, изменить масштаб, отменить или повторить правку."
              ],
              [
                "Справа",
                "Выбрать шаблон и задать размер файла. Остальные настройки зависят от роли и диаграммы."
              ],
              [
                "Внизу",
                "Посмотреть состояние редактора, размеры документа или предупреждение."
              ]
            ],
            "note": "Если нужна помощь с одной настройкой, раскройте раздел и нажмите ссылку под его заголовком. Под списком «Вид графика» есть ссылка на выбранную диаграмму в атласе."
          },
          {
            "title": "Как повторить диаграмму со снимка",
            "sample": "barSimple",
            "text": [
              "Скачайте CSV к этому примеру. В нём семь дней и число поездок на велосипеде за каждый день. Чтобы сразу увидеть результат, скачайте **Проект Vizdata** и откройте его через **Проект → Загрузить**."
            ],
            "steps": [
              "Откройте редактор в новой вкладке. Выберите **Автор** и **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей.",
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 7 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Столбчатая**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «День», для оси Y — «Поездки».",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Поездки за неделю».",
              "Как на снимке, выше всех будет столбец субботы. Нажмите **Проект → Сохранить**, чтобы продолжить работу позже."
            ],
            "note": "Названия разделов можно нажимать, чтобы сворачивать и раскрывать настройки. **Проекты** в шапке ведёт на витрину сайта. Для загрузки своей диаграммы выберите **Проект → Загрузить**."
          }
        ]
      },
      "en": {
        "title": "Getting to know the editor",
        "lead": "In Vizdata, pick your data on the left, check the chart in the middle and style it on the right.",
        "sections": [
          {
            "title": "Open the editor",
            "text": [
              "Open Vizdata in a browser on your computer. If you have a local copy, open `index.html` inside the Vizdata folder. Keep the other folders next to it so the editor can load its fonts and work offline.",
              "On the role selection screen, choose **ENG**, then **Author**. If the editor is already open, use the header to change languages and the birds above the left panel to switch roles. **Data → Data locale** controls how numbers and dates appear on the chart. When you import a CSV, check the source format separately."
            ],
            "note": "If you only see a description and a picture, maximize the window. Phones show a preview. Use a computer to edit a chart."
          },
          {
            "title": "Find your way around",
            "table": [
              [
                "Where",
                "What you can do"
              ],
              [
                "Top",
                "Choose **Help** to open the guide in a new tab. In Help, choose **ENG** or **RUS**, then **Download PDF**. Click the logo in Help to open the editor in another tab."
              ],
              [
                "Left",
                "Pick a chart type, load a table, write captions, download an image or save a project."
              ],
              [
                "Middle",
                "Check the chart, zoom in, undo or redo a change."
              ],
              [
                "Right",
                "Pick a template and set the file size. Other settings depend on your role and chart type."
              ],
              [
                "Bottom",
                "Check the editor status, document dimensions or a warning."
              ]
            ],
            "note": "For help with a setting, expand a section and follow the link under its heading. Below Chart type, the atlas link opens the entry for your chosen chart."
          },
          {
            "title": "Recreate the chart in the screenshot",
            "sample": "barSimple",
            "text": [
              "Download the CSV for this example. It lists seven days and the number of bike rides on each day. To see the finished chart, download the **Vizdata project** and open it with **Project → Load**."
            ],
            "steps": [
              "Open the editor in a new tab. Choose **Author** and **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels.",
              "Choose **Data → Load CSV** and open the file. The table has 7 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Column**. Open **Data → Field mapping**.",
              "Choose “Day” for the X axis and “Rides” for the Y axis.",
              "Choose **Text → Reset text** and confirm. Enter “Bike rides in one week” as the title.",
              "Saturday should have the tallest column, just as in the screenshot. Choose **Project → Save** to continue later."
            ],
            "note": "Click section headings to collapse or expand the controls. **Projects** in the header opens the site’s showcase. Use **Project → Load** for your saved chart."
          }
        ]
      },
      "related": [
        "roles",
        "csv",
        "mapping",
        "project"
      ]
    },
    "roles": {
      "id": "roles",
      "ru": {
        "title": "Роли",
        "lead": "Роль определяет, какие настройки видны в редакторе, и её можно менять прямо во время работы.",
        "sections": [
          {
            "title": "Как выбрать роль",
            "text": [
              "При первом запуске выберите одну из трёх карточек. Если закрыть приветствие крестиком или клавишей `Esc`, включится режим **Автор**. Браузер запомнит выбор, если разрешено локальное хранение настроек.",
              "Чтобы перейти в другой режим, нажмите на птицу над разделом **Диаграммы**. Под птицами видно название текущей роли. Кнопка **Сравнить роли** со знаком вопроса снова откроет карточки."
            ]
          },
          {
            "title": "Каких инструментов хватит для задачи",
            "table": [
              [
                "Роль",
                "Что доступно"
              ],
              [
                "**Автор**",
                "Загрузка данных, выбор диаграммы, тексты, сохранение и экспорт. Справа — **Шаблон оформления**, **Размер** и, когда применимо, **Легенда**."
              ],
              [
                "**Дата-журналист**",
                "Всё, что у автора. Ещё можно импортировать шаблон, настроить оси, числа, даты, цвета, формы, подписи и расположение фасетов."
              ],
              [
                "**Информационный дизайнер**",
                "Все настройки, включая шрифты, поля, отступы, сетку документа, сохранение своего шаблона и **Диаграммы → Примеры**."
              ]
            ],
            "note": "В последних двух режимах сверху справа есть список **Найти раздел**. Выберите название, и панель прокрутится к нужным настройкам."
          },
          {
            "title": "Попробуйте сменить роль",
            "text": [
              "Скачайте **Проект Vizdata** с поездками за неделю. Откройте его через **Проект → Загрузить** и выберите роль **Дата-журналист**. Справа включите **Подписи значений → Показывать**. У субботнего столбца появится число 238. Вернитесь к роли **Автор**. Раздел с настройками подписей скроется, а числа на диаграмме останутся.",
              "У чисел, дат и времени есть особенность. В режиме **Автор** запись автоматически зависит от локали данных. Вернитесь к роли **Дата-журналист** или **Информационный дизайнер**, чтобы снова увидеть свои форматы."
            ],
            "note": "Даже у дизайнера часть разделов появляется только для подходящих диаграмм. Например, **Цветовая шкала** нужна тепловой карте.",
            "sample": "barSimple"
          }
        ]
      },
      "en": {
        "title": "Roles",
        "lead": "Your role controls which tools you see, and you can switch roles while you work.",
        "sections": [
          {
            "title": "Choose a role",
            "text": [
              "On your first visit, choose a role card. Closing the welcome screen with the cross or `Esc` selects **Author**. Your browser remembers the choice if it allows local storage.",
              "To switch, click a bird above **Charts**. The name below the birds tells you which role is active. Click the question mark, **Compare roles**, to see the cards again."
            ]
          },
          {
            "title": "Find the tools you need",
            "table": [
              [
                "Role",
                "Available tools"
              ],
              [
                "**Author**",
                "Load data, choose a chart, write captions, save and export. The right panel offers **Style template**, **Size** and **Legend** where applicable."
              ],
              [
                "**Data journalist**",
                "All Author tools, plus template import, axes, numbers, dates, colors, shapes, labels and the layout of small multiples."
              ],
              [
                "**Information designer**",
                "Every tool, including fonts, margins, spacing, the document grid, saving your own template and **Charts → Examples**."
              ]
            ],
            "note": "In the last two roles, open **Find a section** at the top right. Pick a name and the panel scrolls to the settings."
          },
          {
            "title": "Try switching roles",
            "text": [
              "Download the **Vizdata project** with a week of bike rides. Open it with **Project → Load** and select **Data journalist**. On the right, turn on **Value labels → Show**. Look for 238 on Saturday’s column. Switch back to **Author**. The label settings disappear, but the numbers stay on the chart.",
              "Numbers, dates and times have one special rule. In **Author** mode, their appearance follows the data locale automatically. Switch back to **Data journalist** or **Information designer** to see your saved formats again."
            ],
            "note": "Even designers only see tools that apply to the current chart. For example, **Color scale** appears for a heatmap.",
            "sample": "barSimple"
          }
        ]
      },
      "related": [
        "interface",
        "format",
        "templates",
        "labels"
      ]
    },
    "canvas": {
      "id": "canvas",
      "ru": {
        "title": "Холст и масштаб",
        "lead": "На холсте можно приблизить подпись, рассмотреть отдельную точку и снова увидеть документ целиком.",
        "sections": [
          {
            "title": "Как увидеть весь документ",
            "text": [
              "Рамка в центре показывает границы файла. При открытии проекта или примера Vizdata показывает его в масштабе 100% или уменьшает, если места мало. Когда вы редактируете график, выбранный масштаб сохраняется."
            ],
            "steps": [
              "В правом верхнем углу рабочей области нажмите **Вписать в экран**. Документ займёт свободное место под кнопками. Маленький документ может увеличиться.",
              "Нажимайте **Увеличить** и **Уменьшить**. Каждое нажатие меняет масштаб на 10 процентных пунктов.",
              "Нажмите на число с процентом или на **Сбросить до 100%**, чтобы вернуть исходный масштаб и убрать сдвиг."
            ]
          },
          {
            "title": "Как рассмотреть край",
            "bullets": [
              "Поставьте курсор над холстом. Крутите колесо с зажатой `Ctrl` или `⌘` на Mac. На трекпаде можно свести или развести пальцы.",
              "Прокрутка без клавиши сдвигает документ. Чтобы перетащить его, удерживайте пробел и левую кнопку мыши или только среднюю кнопку."
            ],
            "note": "Если прокрутка меняет число в поле, сначала нажмите на свободное место холста. Уведите указатель с панели кнопок."
          },
          {
            "title": "Что получится в файле",
            "text": [
              "Скачайте **Проект Vizdata** с поездками за неделю и откройте его через **Проект → Загрузить**. Размер документа — 640 × 400 пикселей. Нажмите на процент масштаба, затем пять раз на **Уменьшить**. При 50 % на холсте диаграмма займёт 320 × 200 пикселей. Выберите **Экспорт → PNG 2×**. Размер картинки будет 1280 × 800 пикселей при любом масштабе.",
              "Чтобы задать другие размеры, измените **Размер → Ширина файла** и **Высота файла**. Фон за рамкой и вспомогательная сетка документа в картинку не попадут."
            ],
            "sample": "barSimple"
          }
        ]
      },
      "en": {
        "title": "Canvas and zoom",
        "lead": "Use the canvas to zoom in on a label, examine a single point and return to the whole document.",
        "sections": [
          {
            "title": "See the whole document",
            "text": [
              "The frame in the middle marks the edges of your file. When you open a project or example, Vizdata shows it at 100% or shrinks it to fit. The zoom level you choose stays in place as you edit."
            ],
            "steps": [
              "Click **Fit to Screen** at the top right of the workspace. The document fills the available space below the controls. This can enlarge a small chart.",
              "Click **Zoom in** or **Zoom out**. Each click changes the zoom level by 10 percentage points.",
              "Click the percentage or **Reset to 100%** to restore the original scale and center the document."
            ]
          },
          {
            "title": "Look at the edges",
            "bullets": [
              "Place the pointer over the canvas. Hold `Ctrl` or `⌘` on a Mac and scroll. On a trackpad, pinch or spread two fingers.",
              "Scroll without a key to move the document. To drag it, hold Space and the left mouse button, or use the middle mouse button on its own."
            ],
            "note": "If scrolling changes a number in a field, click a blank area of the canvas first. Move the pointer away from the toolbar."
          },
          {
            "title": "Check the file size",
            "text": [
              "Download the **Vizdata project** with a week of bike rides and open it with **Project → Load**. The document measures 640 × 400 pixels. Click the zoom percentage, then click **Zoom out** five times. At 50% the chart takes up 320 × 200 pixels on the canvas. Choose **Export → PNG 2×**. The image measures 1280 × 800 pixels at any zoom level.",
              "To change the document dimensions, use **Size → File width** and **File height**. The area outside the frame and the document grid stay out of the picture."
            ],
            "sample": "barSimple"
          }
        ]
      },
      "related": [
        "size",
        "docgrid",
        "background",
        "export"
      ]
    },
    "history": {
      "id": "history",
      "ru": {
        "title": "Отмена и повтор",
        "lead": "Стрелки над левым краем холста позволяют вернуться к предыдущему состоянию проекта и снова применить отменённую правку.",
        "sections": [
          {
            "title": "Проверьте два варианта",
            "steps": [
              "Скачайте **Проект Vizdata** с поездками за неделю и откройте его через **Проект → Загрузить**. В поле **Текст → Заголовок** выделите «Поездки за неделю» и одной вставкой замените на «В субботу поездок было больше всего».",
              "Нажмите **Отменить действие** над холстом. Вернётся заголовок «Поездки за неделю».",
              "Нажмите **Повторить действие**, чтобы снова увидеть второй. Неактивная стрелка означает, что в эту сторону шагов больше нет."
            ],
            "note": "Если после отмены внести другую правку, вернуть прежний вариант через повтор уже не получится. Сохраните обе версии отдельными файлами, если хотите сравнить их позже.",
            "sample": "barSimple"
          },
          {
            "title": "Что именно отменится",
            "bullets": [
              "Пока курсор стоит в поле текста или числа, `Ctrl+Z` или `⌘Z` действует внутри поля. Для отмены изменения проекта нажмите стрелку над холстом. Быстрые правки в одном поле могут объединиться в один шаг.",
              "В окне **Таблица** есть свои стрелки для черновика. После **Применить** все правки таблицы можно отменить одним шагом в основном окне.",
              "Масштаб, положение холста, сворачивание разделов и смена роли не добавляют шагов в историю."
            ]
          },
          {
            "title": "Как долго хранится история",
            "text": [
              "В открытой вкладке доступно до 50 предыдущих состояний. Если несколько раз заменить большую таблицу, их может остаться меньше.",
              "**Проект → Сохранить** оставляет историю во вкладке. В файл записывается только текущая версия. При обновлении страницы или открытии проекта из JSON начинается новая история."
            ]
          }
        ]
      },
      "en": {
        "title": "Undo and redo",
        "lead": "The arrows above the left edge of the canvas let you step back through project changes and restore a change you undid.",
        "sections": [
          {
            "title": "Compare two versions",
            "steps": [
              "Download the **Vizdata project** with a week of bike rides and open it with **Project → Load**. Under **Text → Title**, select “Bike rides in one week” and paste “Saturday had the most rides” over the entire title in one go.",
              "Click **Undo** above the canvas. The title returns to “Bike rides in one week”.",
              "Click **Redo** to see the second version again. A disabled arrow means you have reached the last available step in that direction."
            ],
            "note": "Making a new edit after you undo removes the option to redo the old change. Save the two versions in separate files if you want to compare them later.",
            "sample": "barSimple"
          },
          {
            "title": "What will change",
            "bullets": [
              "While you type text or a number, `Ctrl+Z` or `⌘Z` works within that field. Use the arrow above the canvas to undo a project edit. Several quick changes in one field can count as a single step.",
              "The **Table** window has separate arrows for the draft. After you click **Apply**, you can undo all the table edits in one step in the main window.",
              "Zooming, moving the canvas, collapsing sections and switching roles do not add history steps."
            ]
          },
          {
            "title": "How long edits are kept",
            "text": [
              "The current tab keeps up to 50 previous states. Replacing a large table several times may leave fewer steps available.",
              "**Project → Save** keeps the history in this tab. The file contains just the current version. Reloading the page or opening a project from a JSON file starts a new history."
            ]
          }
        ]
      },
      "related": [
        "shortcuts",
        "table",
        "project"
      ]
    },
    "shortcuts": {
      "id": "shortcuts",
      "ru": {
        "title": "Горячие клавиши",
        "lead": "В Vizdata одна и та же клавиша может работать с проектом, таблицей или текстом внутри ячейки — в зависимости от того, где стоит курсор.",
        "sections": [
          {
            "title": "Основное окно",
            "text": [
              "Памятка **Горячие клавиши** находится на левой панели под разделом **Проект**. Чтобы проверить команды, щёлкните по свободному месту холста."
            ],
            "table": [
              [
                "Действие",
                "Windows и Linux",
                "Mac"
              ],
              [
                "Свернуть разделы и подразделы обеих панелей",
                "`Alt+↑`",
                "`⌥↑`"
              ],
              [
                "Развернуть всё",
                "`Alt+↓`",
                "`⌥↓`"
              ],
              [
                "Отменить",
                "`Ctrl+Z`",
                "`⌘Z`"
              ],
              [
                "Повторить",
                "`Ctrl+Y` или `Ctrl+Shift+Z`",
                "`⌘Shift+Z`"
              ],
              [
                "Изменить масштаб",
                "`Ctrl` и колесо",
                "`⌘` и прокрутка"
              ],
              [
                "Передвинуть холст",
                "Пробел и перетаскивание",
                "Пробел и перетаскивание"
              ]
            ],
            "note": "Команды сворачивания работают за пределами полей, списков и диалоговых окон. Когда выделена птица над левой панелью, клавиши `←` и `→` переключают роль."
          },
          {
            "title": "В таблице",
            "text": [
              "Откройте **Данные → Таблица**. Чтобы вставить несколько значений, щёлкните по первой нужной ячейке и нажмите `Ctrl+V` или `⌘V`. Кнопка **Вставить из буфера** заменяет всю таблицу вместе с заголовками."
            ],
            "bullets": [
              "`Enter` переводит курсор на ячейку ниже, если та есть. `Shift+Enter` начинает новую строку внутри ячейки.",
              "`Delete` вне поля ввода удаляет отмеченные флажками строки и столбцы.",
              "Сочетания отмены и повтора действуют на черновик. Пока вы печатаете в ячейке, они работают с её текстом."
            ]
          },
          {
            "title": "В окне помощи с выбором",
            "text": [
              "Откройте **Диаграммы → Помощь с выбором**. Переходите между элементами клавишей `Tab`, выбирайте клавишей `Enter`. В разделе **Все диаграммы** перейдите к фильтрам и переключайте их стрелками. `Home` и `End` выбирают первый и последний фильтр.",
              "В помощнике и таблице нажмите значок клавиатуры вверху справа. Первое нажатие `Esc` закрывает памятку. Следующее закроет само окно. Несохранённые правки таблицы при этом пропадут."
            ]
          }
        ]
      },
      "en": {
        "title": "Keyboard shortcuts",
        "lead": "The same key can act on the project, the table or text inside a cell, depending on where the cursor is.",
        "sections": [
          {
            "title": "Main window",
            "text": [
              "Look for **Keyboard shortcuts** below **Project** in the left panel. To try the commands, first click a blank area of the canvas."
            ],
            "table": [
              [
                "Action",
                "Windows and Linux",
                "Mac"
              ],
              [
                "Collapse sections and groups on both sides",
                "`Alt+↑`",
                "`⌥↑`"
              ],
              [
                "Expand all",
                "`Alt+↓`",
                "`⌥↓`"
              ],
              [
                "Undo",
                "`Ctrl+Z`",
                "`⌘Z`"
              ],
              [
                "Redo",
                "`Ctrl+Y` or `Ctrl+Shift+Z`",
                "`⌘Shift+Z`"
              ],
              [
                "Zoom",
                "`Ctrl` and scroll",
                "`⌘` and scroll"
              ],
              [
                "Pan the canvas",
                "Space and drag",
                "Space and drag"
              ]
            ],
            "note": "Collapse and expand work outside fields, lists and dialogs. When a bird at the top left has focus, press `←` or `→` to change roles."
          },
          {
            "title": "In the table",
            "text": [
              "Open **Data → Table**. To paste several values, click the first destination cell and press `Ctrl+V` or `⌘V`. The **Paste from clipboard** button replaces the entire table, including the column headers."
            ],
            "bullets": [
              "`Enter` moves down one cell if another row is available. `Shift+Enter` starts a new line inside the cell.",
              "Outside a text field, `Delete` removes the rows and columns you marked with checkboxes.",
              "Undo and redo work on the table draft. While you are typing in a cell, they apply to its text."
            ]
          },
          {
            "title": "In the chart guide",
            "text": [
              "Open **Charts → Help me choose**. Use `Tab` to move between controls and `Enter` to select one. In **All charts**, move to the filters and use the arrow keys to switch between them. `Home` and `End` select the first and last filters.",
              "In the chart guide or table, click the keyboard icon at the top right. Press `Esc` once to close the shortcut list. Press it again to close the window. Any table edits you have yet to apply will be lost."
            ]
          }
        ]
      },
      "related": [
        "history",
        "canvas",
        "table",
        "select"
      ]
    },
    "project": {
      "id": "project",
      "ru": {
        "title": "Проект",
        "lead": "Файл проекта позволяет открыть диаграмму позже, исправить данные и сохранить новую версию с тем же оформлением.",
        "sections": [
          {
            "title": "Как сохранить работу",
            "steps": [
              "Если открыта таблица, нажмите **Применить**. Проверьте график и подписи.",
              "Слева выберите **Проект → Сохранить**. По умолчанию файл называется `chart-project.json`. Проверьте папку загрузок браузера.",
              "Назовите файл так, чтобы различать версии. Например, `turnir-01.json` после первого тура и `turnir-02.json` после второго. Оставьте расширение `.json`."
            ],
            "note": "В проект попадает текущее состояние диаграммы. Скачивайте новую копию после важных изменений, особенно перед обновлением страницы."
          },
          {
            "title": "Что открыть в следующий раз",
            "table": [
              [
                "Файл",
                "Как использовать"
              ],
              [
                "Проект JSON",
                "**Проект → Загрузить** возвращает данные, вид диаграммы, тексты, оформление, язык и локаль данных. Роль остаётся прежней. Для точного совпадения форматов чисел и дат выберите ту же роль, в которой сохранили проект."
              ],
              [
                "Таблица CSV",
                "**Данные → Загрузить CSV** открывает строки и столбцы для проверки. Заголовок диаграммы и цвета в CSV не записываются."
              ],
              [
                "Шаблон JSON",
                "**Шаблон оформления → Импорт…** переносит оформление на другой график. Импорт доступен дата-журналисту и дизайнеру."
              ],
              [
                "PNG или SVG",
                "Картинку можно вставить в доклад. Чтобы поменять числа в Vizdata, откройте проект."
              ]
            ]
          },
          {
            "title": "Если передаёте работу другу",
            "text": [
              "Загруженная таблица хранится в проекте. Сначала проверьте её целиком, включая столбцы, которые не видны на графике. Для встроенного примера в файле может остаться только название набора. Открывайте его в совместимой версии Vizdata.",
              "Если после загрузки изменился вид надписей, проверьте шрифты. На другом компьютере понадобятся те же локальные шрифты. История правок в JSON не переносится."
            ],
            "note": "Если вы получили файл `job.json`, это может быть задание для генератора. Спросите у автора именно файл проекта Vizdata."
          }
        ]
      },
      "en": {
        "title": "Project",
        "lead": "A project file lets you reopen a chart, correct its data and save a new version with the same design.",
        "sections": [
          {
            "title": "Save your work",
            "steps": [
              "If the table is open, click **Apply**. Check the chart and its captions.",
              "On the left, choose **Project → Save**. The default name is `chart-project.json`. Check your browser’s downloads folder.",
              "Give each version a clear name. Try `tournament-01.json` after the first round and `tournament-02.json` after the second. Keep the `.json` extension."
            ],
            "note": "The project captures the chart as it looks now. Save a fresh copy after important changes, especially before reloading the page."
          },
          {
            "title": "Which file to open next time",
            "table": [
              [
                "File",
                "How to use it"
              ],
              [
                "Project JSON",
                "**Project → Load** restores the data, chart type, captions, styling, language and data locale. Your current role stays active. To match the saved number and date formats, select the role you used to save the chart."
              ],
              [
                "CSV table",
                "**Data → Load CSV** opens rows and columns for review. A CSV leaves out the chart title and colors."
              ],
              [
                "Template JSON",
                "**Style template → Import…** applies the design to another chart. Data journalists and information designers can import templates."
              ],
              [
                "PNG or SVG",
                "Put the image in a report. To edit the numbers in Vizdata, open the project."
              ]
            ]
          },
          {
            "title": "Share a project with a friend",
            "text": [
              "The project includes the table you loaded. Check it first, including any columns that the chart does not show. For built-in examples the file may store just the dataset name. Open these projects in a compatible version of Vizdata.",
              "If the lettering looks different on another computer, check the fonts. You will need the same local fonts there. Edit history stays in the original tab."
            ],
            "note": "A file named `job.json` may contain instructions for the chart generator. Ask the sender for the Vizdata project file."
          }
        ]
      },
      "related": [
        "csv",
        "history",
        "templates",
        "export"
      ]
    },
    "csv": {
      "id": "csv",
      "ru": {
        "title": "Загрузка CSV и локаль данных",
        "lead": "CSV — текстовый файл с таблицей, в котором соседние ячейки каждой строки разделены одним и тем же знаком.",
        "sections": [
          {
            "title": "Как подготовить файл",
            "text": [
              "Скачайте пример с поездками за неделю. В первой строке два разных заголовка, «День» и «Поездки». Каждая следующая строка описывает один день. В понедельник было 84 поездки, во вторник 126. Единицы измерения указывайте только в заголовке.",
              "В своей программе для таблиц сохраните нужный лист как CSV в кодировке UTF-8. Если у вас только несколько строк, можно скопировать их с заголовками и выбрать **Данные → Таблица → Вставить из буфера**."
            ],
            "csv": "lesson-01"
          },
          {
            "title": "Как открыть и проверить",
            "steps": [
              "Слева выберите **Данные → Загрузить CSV**. Если уже открыто окно **Таблица**, используйте **Загрузить CSV…** в этом окне.",
              "Сверьте число столбцов с оригиналом. Если вся строка попала в одну ячейку, сразу исправьте **Разделитель полей**. Доступны запятая, точка с запятой, табуляция и вертикальная черта. Сделайте это до редактирования ячеек.",
              "В группе **Формат исходных данных** выберите варианты, подходящие для вашего файла. В примере проверьте, что под заголовками семь строк и в строке «Пн» стоит 84. Нажмите **Применить**.",
              "Чтобы построить диаграмму, выберите **Диаграммы → Вид графика → Столбчатая**. В разделе **Данные → Сопоставление полей** укажите для X «День», для Y «Поездки». Выберите **Текст → Сбросить тексты**, подтвердите сброс и введите заголовок «Поездки за неделю»."
            ],
            "note": "Группа с исходными форматами появляется при загрузке файла и вставке целой таблицы. При повторном открытии применённой таблицы Vizdata использует сохранённые настройки и скрывает группу."
          },
          {
            "title": "Как читать исходные значения",
            "table": [
              [
                "Настройка",
                "Что проверить"
              ],
              [
                "**Десятичный знак**",
                "Выберите точку или запятую. Например, в файле с расстояниями полтора километра можно записать как `1.5` или `1,5`."
              ],
              [
                "**Разделитель разрядов**",
                "Пробел, в том числе неразрывный, точка, запятая, апостроф или отсутствие разделителя. В записи `1,250` запятая может отделять дробную часть или тысячи."
              ],
              [
                "**Дата**",
                "Что стоит первым — день, месяц или год? Дата `2031-04-09` в формате ISO всегда означает 9 апреля."
              ],
              [
                "**Время**",
                "Выберите 24 часа, 12 часов с AM/PM или **Оба формата**."
              ]
            ],
            "note": "Распознанные числа, даты и время выравниваются вправо. Даже если число справа, проверьте его величину. Текст слева может означать, что в числе осталась единица измерения."
          },
          {
            "title": "В каком виде сохранить числа",
            "text": [
              "**Данные → Локаль данных** задаёт запись в таблице, в помощнике по выбору и при скачивании CSV. Если исходное `8.40` распознано верно, в русской локали вы увидите `8,40`. Значение и конечный ноль сохранятся.",
              "Чтобы сохранить числа в другом формате, выберите нужную локаль данных, снова откройте **Данные → Таблица** и нажмите **Скачать CSV**. Если запятая разделяет и столбцы, и дробную часть, редактор заключит такое число в кавычки."
            ]
          },
          {
            "title": "Если таблица слишком большая",
            "text": [
              "Одновременно действуют четыре ограничения — до 10 МиБ, 10 000 строк данных, 100 столбцов и 200 000 ячеек данных. Заголовки исключаются из подсчёта строк и ячеек. Эти пределы действуют и при вставке или преобразовании таблицы.",
              "Например, 4 000 строк по 60 столбцов дают 240 000 ячеек. Уберите в копии файла ненужные столбцы и повторите загрузку. При превышении лимита редактор выдаёт ошибку и не обрезает данные."
            ]
          }
        ]
      },
      "en": {
        "title": "Loading CSV files and choosing a locale",
        "lead": "A CSV is a text file that stores a table, using the same character to separate neighboring cells in each row.",
        "sections": [
          {
            "title": "Prepare the file",
            "text": [
              "Download the sample file of rides over one week. The first row contains two distinct headers, Day and Rides. Each following row represents one day. There were 84 rides on Monday and 126 on Tuesday. Put units in the headers and keep the values numeric.",
              "In your spreadsheet app, save the sheet you need as a UTF-8 CSV. For a few rows, you can copy the cells with their headers and choose **Data → Table → Paste from clipboard**."
            ],
            "csv": "lesson-01"
          },
          {
            "title": "Open and check the table",
            "steps": [
              "Choose **Data → Load CSV** on the left. If **Table** is already open, click **Load CSV…** in that window.",
              "Compare the column count with the original. If a whole row lands in one cell, change **Field delimiter** before editing any cells. The choices are comma, semicolon, tab and vertical bar.",
              "In **Source format**, choose options that match your file. For the sample, check that there are seven data rows and that Mon shows 84. Click **Apply**.",
              "To plot the data, choose **Charts → Chart type → Column**. In **Data → Field mapping**, set X to Day and Y to Rides. Choose **Text → Reset text**, confirm and enter “Bike rides in one week” as the title."
            ],
            "note": "Source settings appear when you load a file or paste an entire table. When you reopen a table after applying it, Vizdata uses the saved settings and hides this group."
          },
          {
            "title": "Read the original values",
            "table": [
              [
                "Setting",
                "What to check"
              ],
              [
                "**Decimal separator**",
                "Choose a period or comma. For example, a distance of one and a half kilometers can appear as `1.5` or `1,5`."
              ],
              [
                "**Thousands separator**",
                "Choose a space, including a non-breaking space, a period, comma, apostrophe or no separator. The comma in `1,250` might mark thousands or a decimal fraction."
              ],
              [
                "**Date**",
                "Which comes first, the day, month or year? The ISO date `2031-04-09` always means April 9."
              ],
              [
                "**Time**",
                "Choose 24-hour time, 12-hour time with AM/PM or **Both formats**."
              ]
            ],
            "note": "Recognized numbers, dates and times align to the right. Check the size of the number even when the alignment looks right. Text on the left might mean that a unit is still attached to a number."
          },
          {
            "title": "Choose how numbers appear",
            "text": [
              "**Data → Data locale** controls how values appear in the table, the chart guide and the CSV you download. If the editor reads `8.40` correctly, switching to the Russian locale shows `8,40`. The value and the final zero stay intact.",
              "To save a different notation, pick the data locale you want, reopen **Data → Table** and click **Download CSV**. If a comma separates both fields and decimals, the editor puts quotes around the number."
            ]
          },
          {
            "title": "When a table is too large",
            "text": [
              "Four limits apply together. Keep the file within 10 MiB, 10,000 data rows, 100 columns and 200,000 data cells. Headers are excluded from the row and cell counts. These limits also apply when you paste or reshape a table.",
              "For example, 4,000 rows with 60 columns make 240,000 cells. Remove unused columns from a copy of the file and load it again. If you exceed a limit, Vizdata reports an error and leaves the data intact."
            ]
          }
        ]
      },
      "related": [
        "dataStart",
        "table",
        "mapping",
        "dates"
      ]
    },
    "table": {
      "id": "table",
      "ru": {
        "title": "Таблица",
        "lead": "В окне **Данные → Таблица** вы работаете с черновиком, поэтому можете проверить и исправить данные до обновления диаграммы.",
        "sections": [
          {
            "title": "Вставить данные целиком или частично",
            "bullets": [
              "Скопируйте таблицу вместе с заголовками и нажмите **Вставить из буфера**. Текущий черновик будет заменён. Если браузер запретил чтение буфера, щёлкните правой кнопкой мыши в появившемся поле и выберите **Вставить**.",
              "Чтобы добавить только прямоугольный фрагмент, щёлкните по его первой ячейке или заголовку и нажмите `Ctrl+V` или `⌘V`. Вставка начнётся здесь. Недостающие строки и столбцы добавятся автоматически.",
              "**Очистить таблицу** стирает содержимое вместе с заголовками, сохраняя сетку. Вставка в первый заголовок после очистки заменит всю таблицу."
            ],
            "note": "Вставка диапазона сохраняет формат текущей таблицы. Если вы вставили лишнее, нажмите **Отменить действие** в окне таблицы.",
            "csv": "lesson-01",
            "text": [
              "Чтобы увидеть таблицу со снимка, скачайте первый CSV, откройте его через **Данные → Загрузить CSV** и нажмите **Применить**. Снова откройте **Данные → Таблица**. Для упражнения с командами ниже приложен другой файл."
            ]
          },
          {
            "title": "Исправить, отсортировать и удалить",
            "steps": [
              "Щёлкните по заголовку или ячейке, чтобы изменить текст. `Enter` переводит курсор на строку ниже. Большую таблицу можно листать стрелками или ввести номер в поле **Страница**.",
              "Нажмите стрелку в заголовке столбца. Строки на всех страницах выстроятся по возрастанию. Повторный щелчок меняет порядок на обратный. Пустые ячейки остаются в конце.",
              "Отметьте ненужные строки или столбцы флажками. Верхний левый флажок выбирает строки на текущей странице. При переходе между страницами выделение сохраняется.",
              "Проверьте счётчик и нажмите **Удалить выбранное** либо **Снять выделение**. В таблице должны остаться хотя бы одна строка данных и один столбец."
            ]
          },
          {
            "title": "Превратить широкую таблицу в плоскую",
            "text": [
              "У двух команд разные результаты за два тура. Чтобы показать туры разными цветами, удобно собрать названия туров в одном столбце, а очки в другом."
            ],
            "table": [
              [
                "Команда",
                "Тур 1",
                "Тур 2"
              ],
              [
                "Искры",
                "8",
                "11"
              ],
              [
                "Вихри",
                "10",
                "7"
              ]
            ],
            "csv": true
          },
          {
            "title": "Как получить четыре строки",
            "steps": [
              "Скачайте CSV с результатами команд и откройте его через **Данные → Загрузить CSV**. Оставьте окно таблицы открытым.",
              "Нажмите **В плоскую таблицу…**. Для этой таблицы укажите по единице в полях **Строки заголовков сверху** и **Столбцы заголовков слева**.",
              "Проверьте размер 4 × 3 и нажмите **Преобразовать**. В каждой строке теперь один результат. Оставьте заголовок «Команда», замените «Столбец» на «Тур», а «Значение» на «Очки».",
              "Проверьте первую строку. В ней должны быть «Искры», «Тур 1» и 8. Если ошиблись с числом заголовков, нажмите **Вернуть исходную таблицу** до применения и повторите преобразование."
            ]
          },
          {
            "title": "Закончить работу",
            "text": [
              "Стрелки в окне таблицы отменяют и повторяют правки черновика. **Скачать CSV** сохраняет все его страницы в UTF-8 ещё до применения изменений.",
              "Нажмите **Применить**, чтобы обновить диаграмму. Если хотите оставить исходную диаграмму, выберите **Отмена** или нажмите `Esc`.",
              "Для примера с командами выберите **Диаграммы → Вид графика → Столбчатая с группировкой**. В разделе **Данные → Сопоставление полей** укажите по X «Команда», по Y «Очки», в поле **Ряд / серия (цвет)** — «Тур». Сбросьте прежние подписи через **Текст → Сбросить тексты**. Получатся две пары столбцов."
            ]
          }
        ]
      },
      "en": {
        "title": "Table",
        "lead": "**Data → Table** opens a draft so you can check and correct the data before updating your chart.",
        "sections": [
          {
            "title": "Paste a whole table or a range",
            "bullets": [
              "Copy the table including its headers and click **Paste from clipboard**. This replaces the current draft. If the browser blocks clipboard access, right-click the field that appears and choose **Paste**.",
              "To paste a rectangular range, click its first destination cell or header and press `Ctrl+V` or `⌘V`. The paste starts there. The editor adds extra rows and columns if needed.",
              "**Clear table** empties all cells and headers while keeping the grid. Pasting into the first header after clearing replaces the whole table."
            ],
            "note": "A pasted range keeps the current table’s format settings. If you pasted too much, click **Undo** inside the table window.",
            "csv": "lesson-01",
            "text": [
              "To see the table in the screenshot, download the first CSV, open it with **Data → Load CSV** and click **Apply**. Reopen **Data → Table**. The team exercise below has its own CSV."
            ]
          },
          {
            "title": "Edit, sort and delete",
            "steps": [
              "Click a header or cell to edit its text. Press `Enter` to move down one row. Use the arrows to move through a large table, or enter a number in **Page**.",
              "Click the arrow in a column header to sort rows across all pages in ascending order. Click again to reverse the order. Empty cells stay at the end.",
              "Tick the boxes for the rows or columns you want to remove. The box at the top left selects rows on the current page. Your selection stays active when you switch pages.",
              "Check the count, then choose **Delete selected** or **Clear selection**. Keep at least one data row and one column."
            ]
          },
          {
            "title": "Turn a wide table into a long one",
            "text": [
              "Two teams have scores from two rounds. To give each round its own color, it helps to put the round names in one column and all the scores in another."
            ],
            "table": [
              [
                "Team",
                "Round 1",
                "Round 2"
              ],
              [
                "Sparks",
                "8",
                "11"
              ],
              [
                "Twisters",
                "10",
                "7"
              ]
            ],
            "csv": true
          },
          {
            "title": "Get four rows",
            "steps": [
              "Download the team scores CSV. Open it with **Data → Load CSV** and keep the table window open.",
              "Click **Unpivot table…**. For this example, enter 1 for both **Header rows at the top** and **Header columns on the left**.",
              "Check that the preview says 4 × 3 and click **Unpivot**. Each row now contains one score. Keep the Team header, change Column to Round and change Value to Points.",
              "Check the first row. It should show Sparks, Round 1 and 8. If you picked the wrong number of headers, click **Restore source table** before applying and try again."
            ]
          },
          {
            "title": "Finish your edits",
            "text": [
              "The arrows in the table window undo and redo changes to the draft. **Download CSV** saves all draft pages in UTF-8, even before you apply the edits.",
              "Click **Apply** to update the chart. To keep the original chart, choose **Cancel** or press `Esc`.",
              "For the teams example, choose **Charts → Chart type → Grouped column**. In **Data → Field mapping**, choose Team for X, Points for Y and Round for **Series (color)**. Clear the old captions with **Text → Reset text**. You should see two pairs of columns."
            ]
          }
        ]
      },
      "related": [
        "csv",
        "mapping",
        "shortcuts",
        "history"
      ]
    },
    "mapping": {
      "id": "mapping",
      "ru": {
        "title": "Сопоставление полей",
        "lead": "Сопоставить поля — значит указать, какой столбец таблицы задаёт положение, высоту, цвет или размер элемента диаграммы.",
        "sections": [
          {
            "title": "Как прочитать таблицу",
            "text": [
              "Две команды соревнуются в запуске планеров. В каждой строке записан результат одной команды в одном туре. По оси X будем читать названия команд, по Y — очки. Два ряда разного цвета обозначат туры."
            ],
            "table": [
              [
                "Команда",
                "Тур",
                "Очки"
              ],
              [
                "Искры",
                "Тур 1",
                "8"
              ],
              [
                "Искры",
                "Тур 2",
                "11"
              ],
              [
                "Вихри",
                "Тур 1",
                "10"
              ],
              [
                "Вихри",
                "Тур 2",
                "7"
              ]
            ],
            "csv": true
          },
          {
            "title": "Получить две пары столбцов",
            "steps": [
              "Скачайте CSV к примеру. Откройте **Данные → Загрузить CSV**, выберите файл и нажмите **Применить**. В разделе **Диаграммы → Вид графика** выберите **Столбчатая с группировкой**.",
              "Откройте **Данные → Сопоставление полей**. В поле **Ось X / категория** выберите «Команда», в поле **Ось Y / значение** — «Очки».",
              "В поле **Ряд / серия (цвет)** выберите «Тур». Нажмите **Текст → Сбросить тексты** и подтвердите сброс. У «Искр» выше второй столбец, а у «Вихрей» — первый."
            ],
            "note": "Ось X идёт горизонтально, Y — вертикально. В брусковой диаграмме по X идут числа, по Y — категории. У простых типов **Столбчатая** и **Брусковая** по одному числу на категорию, поэтому списка рядов нет."
          },
          {
            "title": "Какие поля меняются с типом",
            "bullets": [
              "Для точечной диаграммы задайте координаты и при необходимости **Подпись точки (имя)**. Переключатель **Поменять оси X и Y** меняет координаты местами. Для пузырьковой диаграммы укажите ещё столбец с положительными числами в поле **Размер (площадь круга)**.",
              "Для тепловой карты выберите **Ось X / столбцы**, **Ось Y / строки** и **Значение (цвет)**. На каждое пересечение оставьте одно число.",
              "Для гантельной диаграммы и диаграммы с наложением откройте **Где находятся ряды**. Для этого CSV выберите **В одном столбце**. В поле **Столбец с названиями рядов** укажите «Тур». Если в другой таблице очки за туры записаны в двух столбцах, выберите **В отдельных столбцах**. Назначьте **Первый ряд** и **Второй ряд**.",
              "Для гистограммы выберите **Столбец с наблюдениями**. Редактор сам посчитает, сколько чисел попало в каждый интервал."
            ]
          },
          {
            "title": "Если график выглядит неожиданно",
            "text": [
              "Чтобы показать команды отдельно, выберите тип **Столбчатая**. В разделе **Данные** назначьте X — «Тур», Y — «Очки». Включите **Фасетирование → Одномерное** и выберите «Команда» в списке **Поле фасетирования**. На каждом графике будет по одному столбцу на тур.",
              "У линейного графика и обоих ступенчатых графиков в списке **Пропуски в линии** можно выбрать **Разрывать линию** или **Соединять соседние точки**. Если измерения не было, оставьте ячейку пустой. Ноль означает, что измерение дало 0."
            ]
          }
        ]
      },
      "en": {
        "title": "Field mapping",
        "lead": "Mapping fields means choosing which table column controls the position, height, color or size of each chart element.",
        "sections": [
          {
            "title": "Read the table",
            "text": [
              "Two teams compete in a glider contest. Each row gives the score of one team in one round. The X axis will show the teams and the Y axis will show points. Two color-coded series will identify the rounds."
            ],
            "table": [
              [
                "Team",
                "Round",
                "Points"
              ],
              [
                "Sparks",
                "Round 1",
                "8"
              ],
              [
                "Sparks",
                "Round 2",
                "11"
              ],
              [
                "Twisters",
                "Round 1",
                "10"
              ],
              [
                "Twisters",
                "Round 2",
                "7"
              ]
            ],
            "csv": true
          },
          {
            "title": "Make two pairs of columns",
            "steps": [
              "Download the sample CSV. Open it with **Data → Load CSV** and click **Apply**. Choose **Charts → Chart type → Grouped column**.",
              "In **Data → Field mapping**, choose Team for **X axis / category** and Points for **Y axis / value**.",
              "Set **Series (color)** to Round. Choose **Text → Reset text** and confirm. The second column should be taller for Sparks and the first for Twisters."
            ],
            "note": "X runs horizontally and Y runs vertically. A bar chart places numbers on X and categories on Y. The simple **Column** and **Bar** types take one number per category, so there is no series list."
          },
          {
            "title": "Fields for other chart types",
            "bullets": [
              "For **Scatter**, pick coordinates and optionally a **Point label (name)**. Use **Swap X and Y axes** to reverse the comparison. For **Bubble**, choose a positive number for **Size (circle area)** as well.",
              "For **Heatmap**, pick **X axis / columns**, **Y axis / rows** and **Value (color)**. Use one number for each intersection.",
              "For a dumbbell or bullet chart, open **Series location**. For this CSV, choose **In one column** and set **Series name column** to Round. If another table has separate score columns for the two rounds, choose **In separate columns**. Set **First series** and **Second series**.",
              "For **Histogram**, select an **Observation column**. The editor counts how many numbers fall into each bin."
            ]
          },
          {
            "title": "When the result looks unexpected",
            "text": [
              "To show the teams separately, choose **Column**. Under **Data**, set X to Round and Y to Points. Choose **Faceting → One-dimensional** and set **Facet field** to Team. Each team gets its own chart with one column per round.",
              "For line charts and both step line types, **Missing line values** lets you **Break the line** or **Connect adjacent points**. Leave an unmeasured result blank. Zero means someone measured it and got 0."
            ]
          }
        ]
      },
      "related": [
        "csv",
        "table",
        "select",
        "facets"
      ]
    },
    "select": {
      "id": "select",
      "ru": {
        "title": "Выбор диаграммы",
        "lead": "Начните с вопроса, на который должен ответить график, и проверьте, есть ли для ответа нужные столбцы.",
        "sections": [
          {
            "title": "Два пути к выбору",
            "text": [
              "Если уже знаете тип, откройте слева **Диаграммы → Вид графика** и выберите его из списка. Если сомневаетесь, нажмите **Помощь с выбором**."
            ],
            "steps": [
              "На шаге **Данные** найдите карточку с похожим устройством таблицы. Смотрите на то, что означает одна строка и какие столбцы содержат числа.",
              "На шаге **Задача** выберите вопрос. Сверьте свою таблицу с образцом. Если пошли не по тому пути, нажмите **Назад**.",
              "На шаге **Диаграмма** сравните схемы и подсказки. Нажатие на карточку сразу применяет тип. Затем откройте **Данные → Сопоставление полей** и проверьте назначение столбцов."
            ],
            "note": "Схемы помогают понять принцип чтения графика. Ваши значения вы увидите на холсте. Чтобы выйти без выбора, нажмите `Esc`."
          },
          {
            "title": "Одна таблица, разные вопросы",
            "text": [
              "Робот «Блик» должен был собрать 20 деталей и собрал 18. У «Винтика» план 12, результат 8. С одними и теми же числами можно рассказать три истории.",
              "Откройте приложенный CSV через **Данные → Загрузить CSV** и нажмите **Применить**. Выбирайте тип в разделе **Диаграммы → Вид графика**. В разделе **Данные** для оси Y всегда указывайте «Робот»."
            ],
            "table": [
              [
                "Вопрос",
                "Подходящий вид"
              ],
              [
                "Кто собрал больше деталей?",
                "**Брусковая**. По X укажите «Собрали». У «Блика» брусок длиннее."
              ],
              [
                "Кто ближе к своему плану?",
                "**Брусковая с наложением (Bullet)**. У «Блика» узкий брусок ближе к концу широкого."
              ],
              [
                "У кого больше отставание в деталях?",
                "**Гантельная горизонтальная**. У «Винтика» разрыв между точками 4, у «Блика» — 2."
              ]
            ],
            "csv": [
              [
                "Робот",
                "План",
                "Собрали"
              ],
              [
                "Блик",
                "20",
                "18"
              ],
              [
                "Винтик",
                "12",
                "8"
              ]
            ],
            "note": "Для двух последних вариантов выберите **Где находятся ряды → В отдельных столбцах**. В поле **Первый ряд** укажите «План», в поле **Второй ряд** — «Собрали». После настройки полей выберите **Текст → Сбросить тексты** и подтвердите сброс."
          },
          {
            "title": "Найти вариант в галерее",
            "text": [
              "Откройте **Диаграммы → Помощь с выбором → Все диаграммы**. Фильтры позволяют выбрать сравнение, рейтинг, отклонения, динамику, состав, связь или распределение. Например, **Распределение** поможет отличить отдельные измерения для гистограммы от уже подсчитанных итогов для столбчатой.",
              "Если помощник просит добавить столбец, проверьте данные до выбора. Для пузырьковой диаграммы понадобятся три числовых показателя."
            ],
            "note": "В роли **Информационный дизайнер** есть ещё список **Диаграммы → Примеры**. Он открывает готовый проект со своей таблицей и оформлением. Сохраните текущую работу заранее."
          }
        ]
      },
      "en": {
        "title": "Choosing a chart",
        "lead": "Start with a question you want your chart to answer and check that the table contains the columns you need.",
        "sections": [
          {
            "title": "Two ways to choose",
            "text": [
              "If you already know the chart type, open **Charts → Chart type** on the left and pick it from the list. If you are unsure, click **Help me choose**."
            ],
            "steps": [
              "At **Data**, find a card with a table like yours. Look at what one row represents and which columns contain numbers.",
              "At **Question**, pick the question you want to answer. Compare your table with the sample. Click **Back** to try another route.",
              "At **Chart**, compare the illustrations and tips. Clicking a chart card immediately applies that type. Go to **Data → Field mapping** to check where the columns went."
            ],
            "note": "The illustrations explain how to read each chart. Your own values appear on the canvas. Press `Esc` to leave without choosing."
          },
          {
            "title": "One table, different questions",
            "text": [
              "A robot called Beam had a target of 20 parts and collected 18. Cog had a target of 12 and collected 8. You can tell three stories with the same numbers.",
              "Open the attached CSV with **Data → Load CSV** and click **Apply**. Pick a type under **Charts → Chart type**. In **Data**, set the Y axis to Robot for all three charts."
            ],
            "table": [
              [
                "Question",
                "Chart to try"
              ],
              [
                "Who collected more parts?",
                "**Bar**. Set X to Collected. Beam has the longer bar."
              ],
              [
                "Who came closer to their target?",
                "**Horizontal bullet**. Beam’s narrow bar comes closer to the end of its wide bar."
              ],
              [
                "Who fell short by more parts?",
                "**Horizontal dumbbell**. The gap between dots is 4 for Cog and 2 for Beam."
              ]
            ],
            "csv": [
              [
                "Robot",
                "Target",
                "Collected"
              ],
              [
                "Beam",
                "20",
                "18"
              ],
              [
                "Cog",
                "12",
                "8"
              ]
            ],
            "note": "For the last two charts, choose **Series location → In separate columns**. Set **First series** to Target and **Second series** to Collected. After assigning fields, choose **Text → Reset text** and confirm."
          },
          {
            "title": "Browse the gallery",
            "text": [
              "Open **Charts → Help me choose → All charts**. Filter by comparison, ranking, deviation, change over time, parts of a whole, relationships or distribution. For example, **Distribution** helps you choose between a histogram for individual measurements and columns for totals you already counted.",
              "If the guide suggests adding a column, check your table first. A bubble chart needs three numeric measures."
            ],
            "note": "In the **Information designer** role, **Charts → Examples** opens a complete project with its own table and styling. Save your current work first."
          }
        ]
      },
      "related": [
        "mapping",
        "table",
        "barhSimple",
        "dumbbellH"
      ]
    },
    "text": {
      "id": "text",
      "ru": {
        "title": "Текст",
        "lead": "Заголовок сообщает главную мысль графика, а подзаголовок, названия осей и источник помогают её проверить.",
        "sections": [
          {
            "title": "Как заменить текст примера",
            "text": [
              "После загрузки CSV на холсте могут остаться подписи прежней диаграммы. Откройте раздел **Текст**, нажмите **Сбросить тексты** внизу раздела и подтвердите действие. Кнопка видна, даже когда все подразделы свёрнуты.",
              "Исчезнут заголовок, подзаголовок, комментарий, источники и копирайт. Заголовками осей снова станут имена столбцов. Легенда, заголовки фасетов и настройки осей сохранятся. Если сбросили текст случайно, нажмите стрелку отмены над холстом."
            ]
          },
          {
            "title": "Что написать",
            "text": [
              "На учебном фестивале бумажных корабликов в первый день стартовали 15 лодок, во второй — 30. Подпишем график так, чтобы его можно было понять без пояснений автора."
            ],
            "steps": [
              "Загрузите приложенный файл через **Данные → Загрузить CSV** и нажмите **Применить**. Выберите **Диаграммы → Вид графика → Столбчатая**. В разделе **Данные** задайте для X «День», для Y «Кораблики». Сбросьте прежние тексты, как описано выше.",
              "Откройте **Текст → Заголовок и подзаголовок**. Введите заголовок «Во второй день стартовало вдвое больше корабликов» и подзаголовок «Фестиваль на Школьном пруду». У каждого поля своё выравнивание.",
              "В группе **Заголовки осей** укажите «День фестиваля» по X и «Число корабликов» по Y. Кнопка **Вернуть имена столбцов** восстановит оба названия из таблицы.",
              "В группе **Подписи внизу** введите в поле **Комментарий под диаграммой** фразу «Повторные старты не учитывались». В поле **Источники в футере** укажите «Учебные данные, журнал стартов».",
              "В поле **Копирайт в футере** напишите «Клуб корабликов». Поставьте курсор перед словом «Клуб», нажмите **©** и добавьте пробел. Если выделен текст, знак заменит выделение. Для двух нижних подписей действует общее **Выравнивание футера**."
            ],
            "note": "Серые подсказки в пустых полях видны только в редакторе. Название легенды меняется справа в разделе **Легенда**, а шрифт и цвет текстов — в разделе **Надписи** у информационного дизайнера.",
            "csv": [
              [
                "День",
                "Кораблики"
              ],
              [
                "Первый",
                "15"
              ],
              [
                "Второй",
                "30"
              ]
            ]
          },
          {
            "title": "Как управлять переносами",
            "text": [
              "Раскройте **Текст → Специальные символы**, поставьте курсор в нужное поле и нажмите строку с кодом. Можно выделить фрагмент для замены. В поле код виден серым, а на диаграмме действует сам символ."
            ],
            "table": [
              [
                "Код",
                "Что произойдёт"
              ],
              [
                "`{br}`",
                "Следующее слово начнётся с новой строки."
              ],
              [
                "`{nbsp}`",
                "В записи `30{nbsp}лодок` число останется рядом со словом."
              ],
              [
                "`{shy}`",
                "Внутри длинного слова появится возможное место переноса с дефисом."
              ],
              [
                "`{zwsp}`",
                "Здесь можно разорвать строку без пробела и дефиса."
              ],
              [
                "`{nbhy}`",
                "Слово с дефисом, например `мини{nbhy}флот`, останется целым."
              ]
            ]
          },
          {
            "title": "Если тексту тесно",
            "text": [
              "Перенесите второстепенную деталь в комментарий. Посмотрите, стало ли больше места для самого графика. Если заголовок занимает несколько строк, попробуйте увеличить ширину в разделе **Размер**."
            ]
          }
        ]
      },
      "en": {
        "title": "Text",
        "lead": "A title states the main finding, while a subtitle, axis titles and a source help readers check it.",
        "sections": [
          {
            "title": "Replace the starter text",
            "text": [
              "After you load a CSV, the previous chart’s captions may still be on the canvas. Open **Text**, click **Reset text** at the bottom of the section and confirm. The button stays visible even when all subsections are collapsed.",
              "This clears the title, subtitle, comment, sources and copyright. Both axis titles return to the column names. The legend, facet titles and axis settings stay in place. If you reset the text by accident, click the undo arrow above the canvas."
            ]
          },
          {
            "title": "What to write",
            "text": [
              "At a fictional paper boat festival, 15 boats raced on day one and 30 on day two. Let’s label the chart so someone can understand it without a spoken explanation."
            ],
            "steps": [
              "Open the attached file with **Data → Load CSV** and click **Apply**. Choose **Charts → Chart type → Column**. In **Data**, set X to Day and Y to Boats. Reset the old captions as described above.",
              "Under **Text → Title and subtitle**, enter “Twice as many boats raced on day two” as the title and “Festival on School Pond” as the subtitle. Each field has its own alignment.",
              "In **Axis titles**, enter “Festival day” for X and “Number of boats” for Y. **Reset to column names** restores both names from the table.",
              "In **Bottom captions**, enter “Repeat starts were excluded.” in **Comment below the chart**. In **Footer sources**, enter “Fictional race log for this exercise”.",
              "Type “Paper Boat Club” in **Footer copyright**. Place the cursor before “Paper”, click **©** and add a space. The symbol replaces any selected text. **Footer alignment** applies to both footer lines."
            ],
            "note": "Gray hints in empty fields appear only in the editor. Change the legend title in **Legend** on the right. Information designers can set fonts and colors in **Text styles**.",
            "csv": [
              [
                "Day",
                "Boats"
              ],
              [
                "First",
                "15"
              ],
              [
                "Second",
                "30"
              ]
            ]
          },
          {
            "title": "Control line breaks",
            "text": [
              "Open **Text → Special characters**, place the cursor in a chart text field and click the row with the code you want. Select text first to replace it. The field shows the code in gray and the chart displays its effect."
            ],
            "table": [
              [
                "Code",
                "What it does"
              ],
              [
                "`{br}`",
                "Starts a new line."
              ],
              [
                "`{nbsp}`",
                "Keeps the number and word in `30{nbsp}boats` together."
              ],
              [
                "`{shy}`",
                "Allows a long word to break here with a hyphen."
              ],
              [
                "`{zwsp}`",
                "Allows a line break without adding a space or a hyphen."
              ],
              [
                "`{nbhy}`",
                "Keeps a hyphenated word such as `two{nbhy}day` together."
              ]
            ]
          },
          {
            "title": "If the chart feels crowded",
            "text": [
              "Move a less important detail into the comment. Check how much room this leaves for the plot. If the title runs to several lines, try increasing the width in **Size**."
            ]
          }
        ]
      },
      "related": [
        "typograph",
        "style",
        "legend",
        "spacing"
      ]
    },
    "typograph": {
      "id": "typograph",
      "ru": {
        "title": "Типограф и ёфикатор",
        "lead": "Типограф помогает привести текст диаграммы к единым правилам и удержать на одной строке слова и числа, которые читаются вместе.",
        "sections": [
          {
            "title": "Как проверить текст",
            "steps": [
              "В разделе **Текст → Заголовок и подзаголовок** введите в поле **Подзаголовок** фразу `Длина маршрута 4-6 км`.",
              "Раскройте **Текст → Типограф**. Нажмите **Изменить локаль** и выберите **Русская (Россия)**. Это та же настройка, что и **Данные → Локаль данных**.",
              "Включите **Диапазоны** и **Единицы и проценты**. Нажмите **Применить к текстам**.",
              "В поле подзаголовка получится `Длина маршрута 4–6{nbsp}км`. На диаграмме между числами появится тире, а неразрывный пробел удержит «км» рядом с числом."
            ],
            "note": "Изменение переключателей обновляет правила. Сам текст меняется по кнопке. Все замены можно отменить одной стрелкой над холстом."
          },
          {
            "title": "Какие правила выбрать",
            "bullets": [
              "**Знаки и пробелы** помогают убрать лишние пробелы и повторяющиеся знаки, оформить тире, диапазоны и многоточия. Для **Кавычки** можно выбрать язык текста, локаль данных, определённый рисунок или **Не менять**.",
              "**Неразрывные пробелы** связывают короткие слова с соседними. Для русской локали доступны в том числе частицы, для английской — артикли. Отдельно можно связать инициалы с фамилией.",
              "**Числа** отвечают за знак минуса, единицы измерения и проценты. **Суммы и валюта** включаются отдельно. Меняется запись суммы, валюта и величина остаются прежними."
            ]
          },
          {
            "title": "Какие надписи изменятся",
            "text": [
              "Типограф проверяет заголовок, подзаголовок, комментарий, нижние подписи, вручную заданные заголовки осей и легенд, форматы заголовков фасетов. Данные в таблице и автоматические названия столбцов сохраняются.",
              "Браузер запоминает правила. **Сбросить настройки типографа** вернёт исходный набор правил и сохранит выбранную локаль."
            ]
          },
          {
            "title": "Как восстановить букву «ё»",
            "text": [
              "В разделе **Данные → Локаль данных** выберите **Русская (Россия)**. В поле **Подзаголовок** напишите «Все готово». Откройте **Текст → Типограф**. Теперь в нём доступен **Ёфикатор**."
            ],
            "steps": [
              "Нажмите **Ёфикатор**. Однозначные замены редактор подготовит сам. Слова, для которых возможны два варианта, покажет в контексте.",
              "Если речь идёт обо всей работе, для слова «Все» выберите **Да, заменить**. Получится «Всё готово». Если нужно сохранить «е», нажмите **Нет, оставить «е»**. Стрелка возвращает к предыдущему слову.",
              "После последнего ответа правки применятся вместе. Чтобы отказаться от всей проверки до её завершения, нажмите `Esc` или крестик."
            ],
            "note": "Если слова нет в словаре, оно останется прежним. Вычитку имён и необычных названий лучше сделать вручную."
          }
        ]
      },
      "en": {
        "title": "Typography and restoring ё",
        "lead": "The typography tool tidies up chart text and keeps words and numbers that belong together on the same line.",
        "sections": [
          {
            "title": "Try a text check",
            "steps": [
              "Open **Text → Title and subtitle**. In the **Subtitle** field, type `Trail length 4-6 km`.",
              "Expand **Text → Typography**. Click **Change locale** and choose **English (US)**. This also sets **Data → Data locale**.",
              "Turn on **Ranges** and **Units and percent**. Click **Format chart text**.",
              "The subtitle field should now read `Trail length 4–6{nbsp}km`. The chart shows a dash between the numbers and keeps km on the same line as the number."
            ],
            "note": "The switches set the rules. The button applies them to your text. Use the undo arrow above the canvas to reverse all replacements in one step."
          },
          {
            "title": "Choose rules",
            "bullets": [
              "**Punctuation and spacing** can remove extra spaces and repeated punctuation, fix dashes, mark ranges and tidy ellipses. Under **Quotes**, follow the language of the text or the data locale, select a particular style or choose **Keep original**.",
              "**Non-breaking spaces** keep short words next to their neighbors. Options include particles for Russian and articles for English. You can also keep initials with a surname.",
              "**Numbers** covers minus signs, units and percentages. Turn on **Currency amounts** separately. This changes how an amount is written and keeps its value and currency intact."
            ]
          },
          {
            "title": "Which captions will change",
            "text": [
              "The tool checks the title, subtitle, comment, footer text, custom axis and legend titles and facet title formats. Table data and automatic column names stay intact.",
              "Your browser remembers the rules. **Reset typography settings** restores the original rules and keeps the current locale."
            ]
          },
          {
            "title": "Restore the Russian letter ё",
            "text": [
              "Under **Data → Data locale**, select **Russian (Russia)**. Type “Все готово” in **Subtitle**. Open **Text → Typography**. The **Restore ё** button is now available."
            ],
            "steps": [
              "Click **Restore ё**. The editor prepares clear replacements automatically and shows words that have two possible readings in context.",
              "If you mean “Everything is ready”, click **Yes, replace** for “Все”. The result is “Всё готово”. To keep the original spelling, choose **No, keep “е”**. Use the arrow to return to the previous word.",
              "The editor applies all changes after the last answer. To cancel the entire check before finishing, press `Esc` or click the cross."
            ],
            "note": "Words missing from the dictionary stay as they are. Double-check names and unusual spellings yourself."
          }
        ]
      },
      "related": [
        "text",
        "csv",
        "format",
        "history"
      ]
    },
    "export": {
      "id": "export",
      "ru": {
        "title": "Экспорт",
        "lead": "Экспорт сохраняет готовую диаграмму как изображение для доклада, сайта или дальнейшей работы в графическом редакторе.",
        "sections": [
          {
            "title": "Как скачать картинку",
            "steps": [
              "В новой вкладке редактора выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Откройте приложенный файл через **Данные → Загрузить CSV** и нажмите **Применить**.",
              "Выберите **Диаграммы → Вид графика → Столбчатая**. В разделе **Данные** задайте для X «День», для Y «Поездки». Выберите **Текст → Сбросить тексты**, подтвердите сброс и введите заголовок «Поездки за неделю».",
              "Справа в разделе **Размер** проверьте ширину и высоту файла. Для примера задайте ширину 640 и высоту 400 пикселей. Нажмите **Вписать в экран**, чтобы увидеть все края.",
              "Если хотите позже изменить таблицу, сохраните и сам проект через **Проект → Сохранить**.",
              "Слева откройте **Экспорт**. Для SVG сначала выберите настройки ниже кнопок. Затем нажмите кнопку нужного формата. Дождитесь сообщения о сохранении внизу редактора."
            ],
            "csv": "lesson-01",
            "text": [
              "Пример показывает экспорт диаграммы поездок за неделю. Для своей диаграммы начните сразу с проверки размера."
            ]
          },
          {
            "title": "Какой формат выбрать",
            "text": [
              "При размере 640 × 400 пикселей получатся такие файлы."
            ],
            "table": [
              [
                "Кнопка",
                "Что получится",
                "Для чего подходит"
              ],
              [
                "**PNG 2×**",
                "`chart@2x.png`, 1280 × 800 пикселей",
                "Слайд или сообщение в чате."
              ],
              [
                "**PNG 4×**",
                "`chart@4x.png`, 2560 × 1600 пикселей",
                "Крупная иллюстрация, которую будут увеличивать."
              ],
              [
                "**SVG**",
                "`chart.svg`, линии, фигуры и текст",
                "Масштабирование без потери чёткости и правки в графическом редакторе."
              ]
            ],
            "note": "PNG состоит из пикселей. Множитель увеличивает и ширину, и высоту. Масштаб холста и сдвиг документа на экране не меняют размер файла в пикселях."
          },
          {
            "title": "Как передать SVG со шрифтами",
            "text": [
              "Выключите **Упростить SVG** и включите **Встраивать шрифты в SVG**. Редактор попробует добавить используемые шрифты из комплекта и выбранной папки. Внизу появится сообщение о результате.",
              "Если важен вес файла, выключите встраивание. Текст останется редактируемым. Для точного отображения на другом компьютере понадобятся те же шрифты."
            ]
          },
          {
            "title": "Если после импорта что-то сдвинулось",
            "text": [
              "Если в графическом редакторе сместились элементы или потемнела сетка, включите **Упростить SVG** и скачайте файл заново. Получится один общий холст, на котором каждую строку текста можно править отдельно.",
              "Упрощение временно выключает встраивание шрифтов. Установите их на компьютере, где будете править SVG. После отключения упрощения вернётся прежняя настройка. Браузер запоминает выбор, а PNG остаётся прежним."
            ]
          }
        ]
      },
      "en": {
        "title": "Export",
        "lead": "Export saves your finished chart as an image for a presentation, a website or further work in a graphics editor.",
        "sections": [
          {
            "title": "Download an image",
            "steps": [
              "In a new editor tab, choose **Data journalist** and **Style template → Default**. Open the attached file with **Data → Load CSV** and click **Apply**.",
              "Choose **Charts → Chart type → Column**. In **Data**, set X to Day and Y to Rides. Choose **Text → Reset text**, confirm and enter “Bike rides in one week” as the title.",
              "Check the width and height in **Size** on the right. For this example, enter 640 pixels for the width and 400 for the height. Click **Fit to Screen** to see all four edges.",
              "To edit the table later, also save the project with **Project → Save**.",
              "Open **Export** on the left. For SVG, choose the settings below the buttons first. Then click the format you want and wait for the status at the bottom to confirm the download."
            ],
            "csv": "lesson-01",
            "text": [
              "The example uses a chart of rides over one week. If you have your own chart, start by checking its size."
            ]
          },
          {
            "title": "Choose a format",
            "text": [
              "A chart measuring 640 × 400 pixels gives the following files."
            ],
            "table": [
              [
                "Button",
                "Result",
                "Good for"
              ],
              [
                "**PNG 2×**",
                "`chart@2x.png`, 1,280 × 800 pixels",
                "A slide or a chat message."
              ],
              [
                "**PNG 4×**",
                "`chart@4x.png`, 2,560 × 1,600 pixels",
                "A large illustration viewers will zoom in on."
              ],
              [
                "**SVG**",
                "`chart.svg`, lines, shapes and text",
                "Scaling without losing sharpness and editing in a graphics app."
              ]
            ],
            "note": "A PNG is made of pixels. The multiplier applies to both width and height. Panning or zooming the canvas leaves the output dimensions unchanged."
          },
          {
            "title": "Send an SVG with fonts",
            "text": [
              "Turn off **Simplify SVG** and turn on **Embed fonts in SVG**. Vizdata will try to include the fonts you used from the editor package and your chosen folder. Check the message at the bottom for the result.",
              "For a smaller file, turn off embedding. The text stays editable. Install the same fonts on the other computer to keep the appearance consistent."
            ]
          },
          {
            "title": "If something moves after import",
            "text": [
              "If elements shift or the grid looks darker in your graphics app, turn on **Simplify SVG** and download the file again. You get one canvas with each line of text editable separately.",
              "Simplifying temporarily turns off font embedding. Install the fonts on the computer where you will edit the SVG. Turning simplification off restores the previous setting. The browser remembers your choices. PNG output stays the same."
            ]
          }
        ]
      },
      "related": [
        "size",
        "project",
        "fonts",
        "canvas"
      ]
    },
    "format": {
      "id": "format",
      "ru": {
        "title": "Числовой формат",
        "lead": "Числовой формат задаёт, как записать одно и то же число на графике, сохраняя исходную точность в таблице.",
        "sections": [
          {
            "title": "Начните с общего правила",
            "steps": [
              "В роли **Дата-журналист** или **Информационный дизайнер** откройте справа **Числовой формат**. В режиме **Автор** числа оформляются автоматически по локали данных.",
              "В списке **Настроить** выберите **Общий формат**. В поле **Формат записи** укажите, как должны выглядеть числа. Посмотрите на строку **Пример**.",
              "Для текста перед числом заполните **Префикс**, для текста после него — **Суффикс**. Если нужна подпись «18 кг», добавьте перед «кг» пробел."
            ],
            "note": "Если на осях разные единицы измерения, добавьте единицу только к нужным подписям. Общий суффикс может попасть и на другие числовые оси."
          },
          {
            "title": "Как выбрать запись",
            "table": [
              [
                "Задача",
                "Формат",
                "Вид в русской локали"
              ],
              [
                "Показать год",
                "**Целое число без разделителей**",
                "`2032`"
              ],
              [
                "Показать число шагов",
                "**Целое число с разделителем**",
                "`15 820`"
              ],
              [
                "Показать длину с точностью до сотых",
                "**Два знака после запятой**",
                "`8,40`"
              ],
              [
                "Показать долю 0,375",
                "**Проценты с одним десятичным знаком**",
                "`37,5%`"
              ]
            ],
            "note": "Для длинных чисел попробуйте **Сокращённая запись (SI)** или **Научная запись**. Разберитесь, что означает сокращение, и проверьте его на известном значении."
          },
          {
            "title": "Как сделать исключение",
            "text": [
              "Подпишем деления оси целыми числами, а высоту побега у каждого замера укажем в сантиметрах с точностью до десятых."
            ],
            "steps": [
              "В роли **Дата-журналист** выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей.",
              "Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV**. Проверьте, что в таблице три строки с замерами, и нажмите **Применить**.",
              "Выберите **Диаграммы → Вид графика → Линейный график**. В разделе **Данные → Сопоставление полей** укажите по X «Дата», по Y «Высота». Оставьте **Ряд / серия (цвет)** пустым.",
              "Нажмите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Рост побега, июнь 2031 года».",
              "В разделе **Данные → Локаль данных** выберите **Русская (Россия)**. Откройте **Числовой формат → Настроить → Общий формат**. В списке **Формат записи** выберите **Целое число без разделителей**.",
              "Включите **Подписи значений → Показывать**. В разделе **Числовой формат → Настроить** выберите **Подписи значений**. Установите **Один знак после запятой**. В поле **Суффикс** введите пробел и «см».",
              "На графике появятся 12,2 см, 15,4 см и 18,6 см. На оси Y останутся целые числа без единиц измерения."
            ],
            "note": "Кнопка **Вернуть общий формат** появляется после отдельной настройки. Она уберёт у подписей десятые и суффикс. У других диаграмм можно отдельно настроить концевые значения, легенду градиента и шкалу размеров пузырьков.",
            "csv": [
              [
                "Дата",
                "Высота"
              ],
              [
                "2031-06-03",
                12.2
              ],
              [
                "2031-06-05",
                15.4
              ],
              [
                "2031-06-07",
                18.6
              ]
            ]
          },
          {
            "title": "Где изменить запятую и пробелы",
            "text": [
              "В группе **Разделители** видны только нужные для выбранной записи поля. **Разделитель разрядов** задаёт знак между тысячами и сотнями, **Дробная часть** — точку или запятую. В режиме **Авто (по локали данных)** оба знака зависят от настройки **Данные → Локаль данных**."
            ]
          },
          {
            "title": "Если нужен свой формат",
            "text": [
              "Выберите **Свой формат** и введите в **Код формата D3** запись `,.2f`. Запятая включает группировку разрядов, а `.2f` оставляет два знака после запятой. В русской локали получится `14 730,50`, в американской — `14,730.50`. При ошибке в коде временно используется автоматический формат.",
              "Код `.1%` умножает долю на 100. Если в таблице уже записано 37,5, выберите **Один знак после запятой** и замените содержимое поля **Суффикс** знаком `%`. Так вы получите 37,5%."
            ]
          }
        ]
      },
      "en": {
        "title": "Number format",
        "lead": "A number format controls how a value appears on the chart while keeping its original precision in the table.",
        "sections": [
          {
            "title": "Start with a global rule",
            "steps": [
              "Choose **Data journalist** or **Information designer** and open **Number format** on the right. In **Author** mode, numbers follow the data locale automatically.",
              "In **Settings for**, select **Global format**. Choose the notation under **Format** and check **Example**.",
              "Use **Prefix** for text before the number and **Suffix** for text after it. To show “18 kg,” include a space before “kg.”"
            ],
            "note": "If the axes use different units, add a unit only to the labels that need it. A global suffix can show up on other numeric axes too."
          },
          {
            "title": "Pick a notation",
            "table": [
              [
                "Goal",
                "Format",
                "US English result"
              ],
              [
                "Show a year",
                "**Integer without digit grouping**",
                "`2032`"
              ],
              [
                "Show a step count",
                "**Integer with digit grouping**",
                "`15,820`"
              ],
              [
                "Give a length to the nearest hundredth",
                "**Two decimal places**",
                "`8.40`"
              ],
              [
                "Show a share of 0.375",
                "**Percent with one decimal place**",
                "`37.5%`"
              ]
            ],
            "note": "For long numbers, try **SI abbreviation** or **Scientific notation**. Check what the abbreviation means by trying it on a familiar value."
          },
          {
            "title": "Make an exception",
            "text": [
              "Use whole numbers on the axis and label each measurement to the nearest tenth of a centimeter."
            ],
            "steps": [
              "As **Data journalist**, choose **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels.",
              "Download the sample CSV. Open it with **Data → Load CSV**. Check for three rows of measurements and click **Apply**.",
              "Choose **Charts → Chart type → Line**. Under **Data → Field mapping**, set X to “Date” and Y to “Height”. Leave **Series (color)** empty.",
              "Choose **Text → Reset text** and confirm. Enter “Seedling growth in June 2031” as the title.",
              "Set **Data → Data locale** to **English (US)**. Open **Number format → Settings for → Global format**. Under **Format**, choose **Integer without digit grouping**.",
              "Turn on **Value labels → Show**. Under **Number format → Settings for**, choose **Value labels**. Set **Format** to **One decimal place**. In **Suffix**, type a space followed by “cm”.",
              "The labels will read 12.2 cm, 15.4 cm and 18.6 cm. The Y axis keeps whole numbers without units."
            ],
            "note": "**Use global format** appears once you set an individual format. Clicking it removes the decimal place and suffix from these labels. Other charts let you format end values, the gradient legend and the bubble size scale separately.",
            "csv": [
              [
                "Date",
                "Height"
              ],
              [
                "2031-06-03",
                12.2
              ],
              [
                "2031-06-05",
                15.4
              ],
              [
                "2031-06-07",
                18.6
              ]
            ]
          },
          {
            "title": "Change decimal and grouping marks",
            "text": [
              "**Separators** shows just the fields your format uses. **Thousands separator** sets the mark between thousands and hundreds. **Decimal mark** selects a period or comma. With **Auto (data locale)**, both marks follow **Data → Data locale**."
            ]
          },
          {
            "title": "Write a custom format",
            "text": [
              "Choose **Custom format** and enter `,.2f` under **D3 format code**. The comma groups digits and `.2f` gives two decimal places. With the Russian locale you get `14 730,50`. With US English you get `14,730.50`. If the code is invalid, the editor temporarily uses automatic formatting.",
              "The code `.1%` multiplies a fraction by 100. If the table already contains 37.5, choose **One decimal place** and replace the contents of **Suffix** with `%`. This gives you 37.5%."
            ]
          }
        ]
      },
      "related": [
        "dates",
        "csv",
        "axes",
        "labels"
      ]
    },
    "dates": {
      "id": "dates",
      "ru": {
        "title": "Формат даты и времени",
        "lead": "Можно сократить подписи дат или показать точное время на оси, сохранив полные значения в таблице.",
        "sections": [
          {
            "title": "Где найти настройку",
            "text": [
              "Выберите роль **Дата-журналист** или **Информационный дизайнер**. Справа под разделом **Числовой формат** появится **Формат даты и времени**, если хотя бы на одной оси есть распознанные даты или время. Это работает и для подписей категорий.",
              "В роли **Автор** формат зависит от локали данных. Когда вы вернётесь к другой роли, снова будут действовать ваши настройки. Проект запоминает формат каждой оси отдельно."
            ]
          },
          {
            "title": "Как подписать дни наблюдения",
            "text": [
              "В школьной оранжерее измеряли высоту побега 3, 5 и 7 июня. Укажем год в заголовке, а под графиком оставим день и месяц."
            ],
            "steps": [
              "В роли **Дата-журналист** выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей.",
              "Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV**. Проверьте, что в таблице три строки с замерами, и нажмите **Применить**.",
              "Выберите **Диаграммы → Вид графика → Линейный график**. В разделе **Данные → Сопоставление полей** укажите по X «Дата», по Y «Высота». Оставьте **Ряд / серия (цвет)** пустым.",
              "Нажмите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Рост побега, июнь 2031 года».",
              "Откройте **Ось X → Засечки и подписи**. В поле **Ручные отметки** введите `2031-06-03 .. 2031-06-07 / 2d`. Шаг в два дня совпадёт с датами замеров.",
              "В разделе **Формат даты и времени → Ось X** выберите **Свой формат**. В поле **Код формата D3** введите `%d.%m`. Под графиком появятся 03.06, 05.06 и 07.06."
            ],
            "note": "Чтобы написать месяц словами, выберите **День и месяц**. Если наблюдения идут несколько лет, попробуйте **Месяц и год**. Формат меняет подписи, а положение отметок остаётся прежним.",
            "csv": [
              [
                "Дата",
                "Высота"
              ],
              [
                "2031-06-03",
                12.2
              ],
              [
                "2031-06-05",
                15.4
              ],
              [
                "2031-06-07",
                18.6
              ]
            ]
          },
          {
            "title": "Как составить свою подпись",
            "text": [
              "Выберите **Свой формат** и заполните **Код формата D3**. Пробелы и знаки препинания попадут в подпись."
            ],
            "table": [
              [
                "Код",
                "Как его читать"
              ],
              [
                "`%d.%m.%Y`",
                "День, номер месяца и год, например `03.06.2031`."
              ],
              [
                "`%-d %b`",
                "День без начального нуля и короткое название месяца. Для полного названия замените `%b` на `%B`."
              ],
              [
                "`%H:%M`",
                "Часы и минуты, например `16:08`. Добавьте `:%S` для секунд."
              ],
              [
                "`%I:%M %p`",
                "Время в 12-часовой записи с AM или PM."
              ]
            ],
            "note": "Регистр важен. Маленькая `%m` означает месяц, большая `%M` — минуты."
          },
          {
            "title": "Если нужного формата нет",
            "text": [
              "Время без даты остаётся категорией. Доступны **Авто**, **Часы и минуты**, **Часы, минуты и секунды**, **12 часов (AM/PM)** и **Свой формат**. Для наблюдений по разным дням укажите в таблице и дату, и время.",
              "Если раздел отсутствует, проверьте ось в **Данные → Сопоставление полей**. При загрузке CSV проверьте поле **Дата** в группе **Формат исходных данных**. Даты вида `2031-06-03` распознаются при любом порядке дня, месяца и года."
            ]
          }
        ]
      },
      "en": {
        "title": "Date and time format",
        "lead": "Shorten dates or show the exact time on an axis while keeping full values in the table.",
        "sections": [
          {
            "title": "Find the setting",
            "text": [
              "Choose **Data journalist** or **Information designer**. The **Date and time format** section appears below **Number format** on the right when at least one axis has recognized dates or times. Category labels count too.",
              "In **Author** mode, the format follows the data locale. Switch back to either of the other roles to restore your saved settings. The project keeps a separate format for each axis."
            ]
          },
          {
            "title": "Label observation days",
            "text": [
              "Students measured a seedling in the school greenhouse on June 3, 5 and 7. Put the year in the title and use just the month and day on the axis."
            ],
            "steps": [
              "As **Data journalist**, choose **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels.",
              "Download the sample CSV. Open it with **Data → Load CSV**. Check for three rows of measurements and click **Apply**.",
              "Choose **Charts → Chart type → Line**. Under **Data → Field mapping**, set X to “Date” and Y to “Height”. Leave **Series (color)** empty.",
              "Choose **Text → Reset text** and confirm. Enter “Seedling growth in June 2031” as the title.",
              "Open **X axis → Ticks and labels**. Enter `2031-06-03 .. 2031-06-07 / 2d` in **Custom tick positions**. This places ticks two days apart to match the measurements.",
              "Under **Date and time format → X axis**, select **Custom format**. Enter `%m/%d` in **D3 format code**. The labels will read 06/03, 06/05 and 06/07."
            ],
            "note": "Choose **Day and month** for abbreviated month names. For a series spanning years, try **Month and year**. These options change the labels and leave the ticks in place.",
            "csv": [
              [
                "Date",
                "Height"
              ],
              [
                "2031-06-03",
                12.2
              ],
              [
                "2031-06-05",
                15.4
              ],
              [
                "2031-06-07",
                18.6
              ]
            ]
          },
          {
            "title": "Build a custom label",
            "text": [
              "Select **Custom format** and fill in **D3 format code**. Spaces and punctuation appear just as you type them."
            ],
            "table": [
              [
                "Code",
                "How to read it"
              ],
              [
                "`%d.%m.%Y`",
                "Day, month number and year, for example `03.06.2031`."
              ],
              [
                "`%-d %b`",
                "Day without a leading zero and an abbreviated month. Replace `%b` with `%B` for the full month."
              ],
              [
                "`%H:%M`",
                "Hours and minutes, for example `16:08`. Add `:%S` for seconds."
              ],
              [
                "`%I:%M %p`",
                "Time on a 12-hour clock with AM or PM."
              ]
            ],
            "note": "Capitalization matters. Lowercase `%m` means month. Uppercase `%M` means minutes."
          },
          {
            "title": "If a format is missing",
            "text": [
              "Time without a date stays a category. Choose **Auto**, **Hours and minutes**, **Hours, minutes and seconds**, **12-hour clock (AM/PM)** or **Custom format**. For observations on different days, include both the date and time in the table.",
              "If the section is missing, check the selected axis under **Data → Field mapping**. When loading a CSV, check **Date** under **Source format**. ISO dates such as `2031-06-03` work with any date order."
            ]
          }
        ]
      },
      "related": [
        "csv",
        "format",
        "axes",
        "mapping"
      ]
    },
    "templates": {
      "id": "templates",
      "ru": {
        "title": "Шаблон оформления",
        "lead": "Шаблон переносит размер, цвета, шрифты и другие настройки с одной диаграммы на другую.",
        "sections": [
          {
            "title": "Примерьте оформление",
            "steps": [
              "Скачайте **Проект Vizdata** с диаграммой «Поездки за неделю». В редакторе откройте файл через **Проект → Загрузить**. Справа откройте **Шаблон оформления**. Это доступно во всех ролях.",
              "В группе **Встроенные** попробуйте шаблоны **Гротеск** и **Антиква** по очереди. Каждый вариант применяется сразу. Сравните фон, шрифт и зазоры между столбцами.",
              "Проверьте **Размер**, переносы заголовка, видимость подписей и цвета. Лучше выбирать шаблон до ручной настройки отдельных элементов."
            ],
            "table": [
              [
                "Шаблон",
                "Как его узнать"
              ],
              [
                "**Стандартный**",
                "PT Sans, белый фон, бирюзовые столбцы"
              ],
              [
                "**Гротеск**",
                "Golos Text, чёрные столбцы с зазором 2 px"
              ],
              [
                "**Антиква**",
                "Playfair, кремовый фон, заголовок по центру"
              ]
            ],
            "sample": "barSimple"
          },
          {
            "title": "Повторите стиль в другой работе",
            "text": [
              "Допустим, школьная студия подготовила две диаграммы. На одной показаны репетиции, на другой — концерты. Для обеих нужен один шрифт и размер 680 × 420 px."
            ],
            "steps": [
              "В роли **Информационный дизайнер** откройте первую диаграмму. Укажите ширину 680 и высоту 420 в разделе **Размер**. В разделе **Надписи** выберите **Шрифт всех надписей**. Нажмите **Шаблон оформления → Сохранить**. Браузер скачает `chart-style-template.json`.",
              "Откройте второй проект. В роли **Дата-журналист** или **Информационный дизайнер** нажмите **Шаблон оформления → Импорт…** и выберите сохранённый JSON. Импорт применит шаблон без добавления в список.",
              "Сверьте обе картинки. Размеры совпадут, а у каждой диаграммы останутся свои данные. Сетку документа сохранённый шаблон оставляет выключенной."
            ]
          },
          {
            "title": "Как добавить шаблон в список при запуске",
            "text": [
              "Если у вас есть локальная копия редактора, положите JSON шаблона в папку `templates/`. В папке редактора запустите `node gen-templates-manifest.mjs`, затем обновите страницу. Для этой команды нужна программа Node.js.",
              "Если вы работаете на сайте, нажмите **Импорт…** и выберите JSON со своего компьютера."
            ]
          },
          {
            "title": "Как вернуться назад",
            "text": [
              "Кнопка **Сбросить оформление** возвращает шаблон по умолчанию в вашей сборке. Чтобы вернуть только что заменённое оформление, нажмите **Отменить действие**."
            ],
            "note": "Для продолжения работы с таблицей, подписями и настройками используйте **Проект → Сохранить**. Откройте такой JSON через **Проект → Загрузить**."
          }
        ]
      },
      "en": {
        "title": "Style template",
        "lead": "A template lets you reuse the size, colors, fonts and other design choices from one chart on another.",
        "sections": [
          {
            "title": "Try a different look",
            "steps": [
              "Download the **Vizdata project** for “Bike rides in one week”. Open it with **Project → Load** in the editor. Open **Style template** on the right. Every role can select a template.",
              "Under **Built-in**, try **Grotesque**, then **Antiqua**. The chart updates as soon as you choose. Compare the background, type and gaps between columns.",
              "Check **Size**, title wrapping, label visibility and colors. Choose the template before fine-tuning individual elements."
            ],
            "table": [
              [
                "Template",
                "What to look for"
              ],
              [
                "**Default**",
                "PT Sans, a white background and teal columns"
              ],
              [
                "**Grotesque**",
                "Golos Text and black columns with a 2 px gap"
              ],
              [
                "**Antiqua**",
                "Playfair, a cream background and a centered title"
              ]
            ],
            "sample": "barSimple"
          },
          {
            "title": "Reuse a style",
            "text": [
              "Imagine a school music club with one chart for rehearsals and another for concerts. Both need the same font and a size of 680 × 420 px."
            ],
            "steps": [
              "As **Information designer**, open the first chart. Under **Size**, set the width to 680 and the height to 420. Choose **Text styles → Font for all text**. Click **Style template → Save** to download `chart-style-template.json`.",
              "Open the second project. As **Data journalist** or **Information designer**, choose **Style template → Import…** and select the JSON file. This applies the template without adding it to the list.",
              "Compare the charts. They now have the same dimensions, and each keeps its own data. The saved template starts with the document grid turned off."
            ]
          },
          {
            "title": "Add a template to the startup list",
            "text": [
              "If you have a local copy of the editor, put the template JSON in `templates/`. Run `node gen-templates-manifest.mjs` from the editor folder, then reload the page. This command requires Node.js.",
              "If you use the website, click **Import…** and select the JSON file on your computer."
            ]
          },
          {
            "title": "Go back",
            "text": [
              "**Reset styling** applies the default template for your edition. To go back to the look you just replaced, choose **Undo**."
            ],
            "note": "To keep your table, captions and settings together, choose **Project → Save**. Open that JSON file with **Project → Load**."
          }
        ]
      },
      "related": [
        "size",
        "colors",
        "fonts",
        "project"
      ]
    },
    "axes": {
      "id": "axes",
      "ru": {
        "title": "Оси X и Y",
        "lead": "Ось X идёт по горизонтали, ось Y — по вертикали, а деления помогают прочитать значения.",
        "sections": [
          {
            "title": "Поставьте ось на нужную сторону",
            "text": [
              "В роли **Дата-журналист** или **Информационный дизайнер** откройте справа **Ось X** или **Ось Y**. На столбчатой диаграмме числа обычно идут по Y, на брусковой — по X."
            ],
            "steps": [
              "В списке **Расположение** выберите для X верх или низ, для Y левую или правую сторону. Вариант **С обеих сторон** повторяет шкалу напротив.",
              "Введите название в **Текст → Заголовки осей** слева. Справа в **Заголовок оси** включите его показ. Выберите **Выравнивание** вдоль оси и задайте отступ **До подписей засечек**.",
              "В группе **Линия оси** настройте видимость, цвет, непрозрачность и толщину самой линии."
            ],
            "note": "**Убрать ось** скрывает также заголовок, засечки и подписи. Сетка и опорные линии настраиваются отдельно. Если выключили сетку на обеих осях, выключите и **Зона построения → Рамка**."
          },
          {
            "title": "Разместите засечки и подписи",
            "text": [
              "Засечка — короткий штрих на оси. В группе **Засечки и подписи** можно включать штрихи и текст отдельно. Задайте цвет, непрозрачность, толщину и длину штрихов. У текста есть **Отступ от засечки**, **Ориентация** и **Выравнивание подписей**. На X подпись выравнивается относительно своей засечки. Горизонтальные подписи Y выравниваются в общей колонке."
            ],
            "table": [
              [
                "Шкала",
                "Как задать деления"
              ],
              [
                "Категории",
                "**Пропускать подписей** со значением 0 показывает все. Значение 1 оставляет каждую вторую."
              ],
              [
                "Числа",
                "**Шаг значений** задаёт разницу соседних чисел. Пустое поле возвращает автоматический расчёт. Для нормированных диаграмм вводите шаг в процентных пунктах."
              ],
              [
                "Даты на непрерывной шкале",
                "Задайте **Количество отрезков** и выберите дату в списке **Опорная дата**. При свободных границах отсчёт пойдёт от первой или последней даты."
              ]
            ]
          },
          {
            "title": "Проверьте шкалу на примере",
            "steps": [
              "Выберите **Диаграммы → Вид графика → Столбчатая**. В разделе **Данные → Сопоставление полей** назначьте X — «День», Y — «Модели». Выберите **Текст → Сбросить тексты** и подтвердите сброс.",
              "На оси Y отметки идут через 10 моделей. Допустим, мастерская поставила цель собирать по 25 моделей в день. Как понять, в какие дни её выполнили?",
              "В **Ось Y → Засечки и подписи → Ручные отметки** введите 0, 25 и 50, каждое число на отдельной строке. Теперь видно, что во вторник и среду столбцы выше 25, а в понедельник ниже."
            ],
            "note": "Очистите **Ручные отметки**, чтобы вернуть обычную шкалу. Для равных промежутков можно указать одно число в поле **Шаг значений**.",
            "csv": [
              [
                "День",
                "Модели"
              ],
              [
                "Пн",
                18
              ],
              [
                "Вт",
                27
              ],
              [
                "Ср",
                42
              ]
            ],
            "text": [
              "За три дня мастерская собрала 18, 27 и 42 модели. В новой вкладке редактора выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**."
            ]
          },
          {
            "title": "Отметьте даты",
            "text": [
              "Для дат скачайте второй CSV под этим разделом. В новой вкладке выберите **Дата-журналист**, загрузите файл через **Данные → Загрузить CSV → Применить**. Выберите **Диаграммы → Вид графика → Линейный график**. В разделе **Данные → Сопоставление полей** назначьте X — «Дата», Y — «Модели». Оставьте **Ряд / серия (цвет)** пустым. Выберите **Текст → Сбросить тексты** и подтвердите сброс.",
              "У временной шкалы есть **Начало шкалы** и **Конец шкалы**. Подойдут даты в локали данных или в формате ISO. Время без часового пояса считается временем UTC.",
              "Попробуйте в **Ось X → Засечки и подписи → Ручные отметки** ввести `2027-04-02 .. 2027-04-23 / 7d`. Отметки появятся 2, 9, 16 и 23 апреля. Можно использовать секунды `s`, минуты `min`, часы `h`, дни `d`, недели `w`, месяцы `mo` и годы `y`. Список ограничен 2000 отметками."
            ],
            "note": "На столбчатой, брусковой, леденцовой диаграмме и тепловой карте даты в категориях остаются категориями. За запись дат отвечает **Формат даты и времени**.",
            "csv": [
              [
                "Дата",
                "Модели"
              ],
              [
                "2027-04-02",
                18
              ],
              [
                "2027-04-09",
                27
              ],
              [
                "2027-04-16",
                42
              ],
              [
                "2027-04-23",
                38
              ]
            ]
          },
          {
            "title": "Различайте сетку и опорные линии",
            "text": [
              "Вернитесь к столбчатой диаграмме мастерской с тремя днями. Горизонтальные линии сетки помогают сравнивать высоты, а опорная линия отмечает конкретное значение.",
              "Для вертикальных линий откройте **Ось X → Сетка**, для горизонтальных — **Ось Y → Сетка**. Включите **Показывать**. Настройте цвет, непрозрачность и толщину. **Положение линий** задаёт привязку к засечкам или промежуткам между ними. **Протяжённость линий** позволяет дотянуть их до внешнего края подписей. **Непрерывная сетка в фасетах** соединяет совпадающие линии соседних панелей."
            ],
            "bullets": [
              "На числовой или временной оси откройте **Опорные линии**. Выберите минимум, максимум, среднее или медиану. Для 18, 27 и 42 среднее равно 29, а медиана — число в середине упорядоченного списка, 27.",
              "Чтобы показать план мастерской, нажмите **Добавить опорную линию**. Введите 25 и подпись «Цель». Только понедельник окажется ниже цели. Если в таблице есть прирост и убыль, выберите **Ноль**.",
              "Выберите общий цвет и непрозрачность. Включите **Показывать подписи линий** и выберите, с какой стороны они появятся. Проверяйте, не закрывают ли они данные."
            ]
          }
        ]
      },
      "en": {
        "title": "X and Y axes",
        "lead": "The X axis runs horizontally and the Y axis vertically, with ticks that help you read values.",
        "sections": [
          {
            "title": "Position an axis",
            "text": [
              "As **Data journalist** or **Information designer**, open **X axis** or **Y axis** on the right. Numbers usually run along Y on a column chart and X on a bar chart."
            ],
            "steps": [
              "Under **Position**, choose top or bottom for X, left or right for Y. **Both sides** repeats the scale on the opposite edge.",
              "Enter the title under **Text → Axis titles** on the left. On the right, open **Axis title** and turn on **Show axis title**. Choose **Alignment** along the axis and set the gap under **To tick labels**.",
              "Under **Axis line**, set visibility, color, opacity and line thickness."
            ],
            "note": "**Hide axis** also hides the title, ticks and labels. Gridlines and reference lines have separate controls. If you turn off gridlines on both axes, turn off **Plot area → Border** too."
          },
          {
            "title": "Place ticks and labels",
            "text": [
              "Ticks are short marks along the axis. Under **Ticks and labels**, you can show marks and text independently. Set the tick color, opacity, thickness and length. For text, adjust **Offset from tick**, **Orientation** and **Tick label alignment**. Each X label aligns to its own tick. Horizontal Y labels align within a shared column."
            ],
            "table": [
              [
                "Scale",
                "How to set the spacing"
              ],
              [
                "Categories",
                "Set **Labels to skip** to 0 for every label or 1 for every other label."
              ],
              [
                "Numbers",
                "**Value step** sets the difference between adjacent numbers. Clear the field for automatic spacing. Use percentage points on 100% stacked charts."
              ],
              [
                "Continuous dates",
                "Choose **Number of intervals** and **Anchor date**. With both limits blank, counting starts from the first or last date."
              ]
            ]
          },
          {
            "title": "Try a numeric scale",
            "steps": [
              "Choose **Charts → Chart type → Column**. Under **Data → Field mapping**, set X to Day and Y to Models. Choose **Text → Reset text** and confirm.",
              "The Y axis has a tick every 10 models. Suppose the workshop has a target of 25 models per day. Which days met the target?",
              "Under **Y axis → Ticks and labels → Custom tick positions**, enter 0, 25 and 50 on separate lines. Tuesday and Wednesday are above 25. Monday is below it."
            ],
            "note": "Clear **Custom tick positions** to restore the usual scale. For evenly spaced ticks, enter a single number under **Value step**.",
            "csv": [
              [
                "Day",
                "Models"
              ],
              [
                "Mon",
                18
              ],
              [
                "Tue",
                27
              ],
              [
                "Wed",
                42
              ]
            ],
            "text": [
              "A workshop built 18, 27 and 42 models over three days. In a new editor tab, choose **Data journalist** and **Style template → Default**. Download the CSV for this example. Open it with **Data → Load CSV** and click **Apply**."
            ]
          },
          {
            "title": "Mark specific dates",
            "text": [
              "For dates, download the second CSV below. In a new tab, choose **Data journalist** and import it with **Data → Load CSV → Apply**. Choose **Charts → Chart type → Line**. Under **Data → Field mapping**, set X to Date and Y to Models. Leave **Series (color)** empty. Choose **Text → Reset text** and confirm.",
              "A time axis has **Scale start** and **Scale end**. Enter dates in the data locale or use ISO dates. The editor treats times without a time zone as UTC.",
              "Try `2027-04-02 .. 2027-04-23 / 7d` under **X axis → Ticks and labels → Custom tick positions**. You should get ticks on April 2, 9, 16 and 23. Available units are seconds `s`, minutes `min`, hours `h`, days `d`, weeks `w`, months `mo` and years `y`. The limit is 2,000 positions."
            ],
            "note": "Dates used as categories on column, bar, lollipop and heatmap charts stay categorical. Use **Date and time format** to change how dates appear.",
            "csv": [
              [
                "Date",
                "Models"
              ],
              [
                "2027-04-02",
                18
              ],
              [
                "2027-04-09",
                27
              ],
              [
                "2027-04-16",
                42
              ],
              [
                "2027-04-23",
                38
              ]
            ]
          },
          {
            "title": "Distinguish grid lines from reference lines",
            "text": [
              "Return to the workshop chart for the three days. Horizontal gridlines help compare heights. A reference line marks a specific value.",
              "Turn on **Grid** for X to get vertical lines, or Y for horizontal lines. Set color, opacity and thickness. **Line position** puts lines at ticks or between them. **Line extent** can extend them to the outside edge of labels. **Continuous grid across facets** joins matching lines across neighboring panels."
            ],
            "bullets": [
              "On a number or time axis, open **Reference lines** and select minimum, maximum, mean or median. For 18, 27 and 42, the mean is 29. The median is the middle value, 27.",
              "To show the workshop target, choose **Add reference line**. Enter 25 and label it “Target”. Only Monday falls below the target. For gains and losses, choose **Zero**.",
              "Choose the shared color and opacity. Turn on **Show reference line labels** and choose where they appear. Check that they leave the data visible."
            ]
          }
        ]
      },
      "related": [
        "axisX",
        "axisY",
        "format",
        "facets"
      ]
    },
    "colors": {
      "id": "colors",
      "ru": {
        "title": "Заливка и палитра",
        "lead": "Один цвет помогает сравнить величины, а несколько цветов позволяют проследить разные группы данных.",
        "sections": [
          {
            "title": "Покрасьте один ряд",
            "text": [
              "Скачайте **Проект Vizdata** под этим разделом. В новой вкладке выберите **Дата-журналист** и откройте файл через **Проект → Загрузить**. Вы увидите семь столбцов с числом поездок.",
              "Откройте справа **Заливка и палитра**. Для простых столбцов, брусков и гистограммы используйте **Цвет элементов**."
            ],
            "steps": [
              "Нажмите образец цвета или введите код `#287F75`. Редактор принимает три или шесть шестнадцатеричных цифр с решёткой или без неё.",
              "Проверьте процент рядом с цветом. При 100% заливка сплошная, при 0% полностью прозрачная.",
              "В строке **Фон** задайте цвет всего документа, включая поля. Для картинки без фона поставьте 0% и проверьте отдельную заливку зоны построения."
            ],
            "sample": "barSimple"
          },
          {
            "title": "Различите несколько рядов",
            "text": [
              "Чтобы настройки первого примера не повлияли на линии, откройте редактор в новой вкладке. Выберите **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**. Выберите **Диаграммы → Вид графика → Линейный график**. В разделе **Данные → Сопоставление полей** назначьте X — «День», Y — «Билеты». В поле **Ряд / серия (цвет)** выберите «Сцена». Выберите **Текст → Сбросить тексты** и подтвердите сброс.",
              "Откройте справа **Заливка и палитра**. Сравните два способа назначить цвет каждой сцене."
            ],
            "table": [
              [
                "Вариант в списке **Цвета рядов**",
                "Следующий шаг"
              ],
              [
                "**Цветовая схема**",
                "Откройте **Цветовая палитра** и попробуйте **Observable 10**"
              ],
              [
                "**Свои цвета**",
                "Разверните группу **Цвета рядов**. Задайте для зала `#4167C1`, для двора `#E88624`. Проверьте легенду."
              ]
            ],
            "note": "У диаграмм с наложением цвета привязаны к первой и второй полосам. У гантельных цвет следует за названием ряда. У тепловой карты откройте **Цветовая шкала**.",
            "csv": [
              [
                "День",
                "Сцена",
                "Билеты"
              ],
              [
                "Пн",
                "Зал",
                29
              ],
              [
                "Пн",
                "Двор",
                24
              ],
              [
                "Вт",
                "Зал",
                43
              ],
              [
                "Вт",
                "Двор",
                19
              ],
              [
                "Ср",
                "Зал",
                35
              ],
              [
                "Ср",
                "Двор",
                30
              ]
            ]
          },
          {
            "title": "Выделите убыль",
            "text": [
              "В новой вкладке редактора выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**. Выберите **Диаграммы → Вид графика → Столбчатая**. В разделе **Данные → Сопоставление полей** назначьте X — «День», Y — «Изменение». Выберите **Текст → Сбросить тексты** и подтвердите сброс.",
              "В стандартном шаблоне убыль уже выделена цветом. Выключите **Подсвечивать отрицательные значения** и включите снова. Цвет изменится только у столбца понедельника (−7). Во вторник изменение равно нулю, поэтому столбца не видно. В среду прибавилось 12.",
              "Настройка **Цвет отрицательных значений** работает и у брусков. У леденцовой диаграммы меняется цвет головки и ножки."
            ],
            "csv": [
              [
                "День",
                "Изменение"
              ],
              [
                "Пн",
                -7
              ],
              [
                "Вт",
                0
              ],
              [
                "Ср",
                12
              ]
            ]
          }
        ]
      },
      "en": {
        "title": "Fill and palette",
        "lead": "A single color helps readers compare values, while different colors help them follow groups through the chart.",
        "sections": [
          {
            "title": "Color one series",
            "text": [
              "Download the **Vizdata project** below. In a new tab, choose **Data journalist** and open the file with **Project → Load**. The seven columns show the number of rides.",
              "Open **Fill and palette** on the right. For simple columns, bars and histograms, use **Element color**."
            ],
            "steps": [
              "Click a swatch or type `#287F75`. The editor accepts three or six hexadecimal digits with or without the hash sign.",
              "Check the percentage next to the color. At 100% the fill is solid. At 0% it is transparent.",
              "Use **Background** for the whole page, including margins. For a transparent image, set it to 0% and check the separate plot fill."
            ],
            "sample": "barSimple"
          },
          {
            "title": "Tell series apart",
            "text": [
              "Open a new editor tab so the first example’s settings do not affect the lines. Choose **Data journalist** and **Style template → Default**. Download the CSV for this example. Open it with **Data → Load CSV** and click **Apply**. Choose **Charts → Chart type → Line**. Under **Data → Field mapping**, set X to Day and Y to Tickets. Set **Series (color)** to Stage. Choose **Text → Reset text** and confirm.",
              "Open **Fill and palette** on the right. Try both ways to choose a color for each stage."
            ],
            "table": [
              [
                "Under **Series colors**",
                "Next step"
              ],
              [
                "**Color scheme**",
                "Open **Color palette** and try **Observable 10**"
              ],
              [
                "**Custom colors**",
                "Expand the **Series colors** group. Enter `#4167C1` for Hall and `#E88624` for Yard. Check the legend."
              ]
            ],
            "note": "Bullet charts assign colors to the first and second bars. Dumbbell colors follow the series name. For heatmaps use **Color scale**.",
            "csv": [
              [
                "Day",
                "Stage",
                "Tickets"
              ],
              [
                "Mon",
                "Hall",
                29
              ],
              [
                "Mon",
                "Yard",
                24
              ],
              [
                "Tue",
                "Hall",
                43
              ],
              [
                "Tue",
                "Yard",
                19
              ],
              [
                "Wed",
                "Hall",
                35
              ],
              [
                "Wed",
                "Yard",
                30
              ]
            ]
          },
          {
            "title": "Highlight a loss",
            "text": [
              "In a new editor tab, choose **Data journalist** and **Style template → Default**. Download the CSV for this example. Open it with **Data → Load CSV** and click **Apply**. Choose **Charts → Chart type → Column**. Under **Data → Field mapping**, set X to Day and Y to Change. Choose **Text → Reset text** and confirm.",
              "The default template already highlights losses. Turn **Highlight negative values** off and back on. Only Monday’s column (−7) changes color. Tuesday’s change was zero, so no column is visible. Wednesday had a gain of 12.",
              "**Negative value color** also applies to bars. On a lollipop chart it changes the color of both the head and the stem."
            ],
            "csv": [
              [
                "Day",
                "Change"
              ],
              [
                "Mon",
                -7
              ],
              [
                "Tue",
                0
              ],
              [
                "Wed",
                12
              ]
            ]
          }
        ]
      },
      "related": [
        "scale",
        "legend",
        "shapes",
        "background"
      ]
    },
    "labels": {
      "id": "labels",
      "ru": {
        "title": "Подписи значений",
        "lead": "Напишите числа у самих фигур, если читателю важны точные значения.",
        "sections": [
          {
            "title": "Поставьте числа у столбцов",
            "steps": [
              "Откройте **Подписи значений** и включите **Показывать**.",
              "Для столбцов высотой 9, 23 и 41 выберите **Положение (столбики/линейки) → У вершины снаружи**. Все три числа будут над столбцами.",
              "Попробуйте **У вершины внутри**, **По центру**, **У основания** и **У основания внутри**. Проверьте самый короткий столбец.",
              "При необходимости измените **Сдвиг по горизонтали** и **Сдвиг по вертикали**. Положительные значения сдвигают подписи вправо и вниз, отрицательные — влево и вверх.",
              "В разделах **Ось X** и **Ось Y** выключите **Сетка → Показывать**. Затем выберите **Ось Y → Расположение → Убрать ось**.",
              "На панели справа выключите **Зона построения → Рамка**. Подписи значений и названия категорий останутся видны."
            ],
            "csv": [
              [
                "День",
                "Заказы"
              ],
              [
                "Пн",
                9
              ],
              [
                "Вт",
                23
              ],
              [
                "Ср",
                41
              ]
            ],
            "text": [
              "В новой вкладке редактора выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**.",
              "Выберите **Диаграммы → Вид графика → Столбчатая**. В разделе **Данные → Сопоставление полей** назначьте X — «День», Y — «Заказы». Выберите **Текст → Сбросить тексты** и подтвердите сброс."
            ],
            "note": "Если чисел слишком много, выключите подписи. Верните ось Y слева и включите её сетку. Горизонтальные линии помогут сравнить высоту столбцов."
          },
          {
            "title": "Что появится у разных фигур",
            "table": [
              [
                "Вид",
                "Подпись"
              ],
              [
                "С накоплением",
                "Число для каждой части. В нормированном варианте — процент"
              ],
              [
                "С наложением или гантельная",
                "Оба числа пары. При совпадении остаётся одно"
              ],
              [
                "Тепловая карта",
                "Число в центре ячейки при нулевых сдвигах"
              ],
              [
                "Линия или область",
                "Числа у наблюдений. **Маркер (линии / области)** можно включить отдельно. Настройте диаметр, обводку, её цвет, прозрачность и толщину"
              ]
            ]
          },
          {
            "title": "Оставьте нужные строки у точки",
            "text": [
              "У точечной диаграммы выберите **Имя точки**, **Ряд**, **Значение X** и **Значение Y**. Имя и ряд берутся из выбранных столбцов. У пузырьковой добавляется **Значение размера**. Включите **Только значения**, чтобы убрать названия показателей перед числами."
            ],
            "note": "Для изменения записи числа откройте **Числовой формат**, для изменения шрифта в роли дизайнера — **Надписи**."
          }
        ]
      },
      "en": {
        "title": "Value labels",
        "lead": "Place numbers next to the marks when readers need exact values.",
        "sections": [
          {
            "title": "Add numbers to columns",
            "steps": [
              "Open **Value labels** and turn on **Show**.",
              "For columns showing 9, 23 and 41, choose **Position (columns/bars) → Outside the end**. Each number appears above its column.",
              "Try **Inside the end**, **Center**, **At the base** and **Inside the base**. Check the shortest column.",
              "Adjust **Horizontal offset** and **Vertical offset** if needed. Positive values move labels right and down. Negative values move them left and up.",
              "Turn off **Grid → Show** under both **X axis** and **Y axis**. Then choose **Y axis → Position → Hide axis**.",
              "In the right panel, turn off **Plot area → Border**. The value labels and category names stay visible."
            ],
            "csv": [
              [
                "Day",
                "Orders"
              ],
              [
                "Mon",
                9
              ],
              [
                "Tue",
                23
              ],
              [
                "Wed",
                41
              ]
            ],
            "text": [
              "In a new editor tab, choose **Data journalist** and **Style template → Default**. Download the CSV for this example. Open it with **Data → Load CSV** and click **Apply**.",
              "Choose **Charts → Chart type → Column**. Under **Data → Field mapping**, set X to Day and Y to Orders. Choose **Text → Reset text** and confirm."
            ],
            "note": "If the numbers look crowded, turn off the value labels. Restore the Y axis on the left and turn on its grid. Horizontal lines help readers compare column heights."
          },
          {
            "title": "How labels vary by chart",
            "table": [
              [
                "Chart",
                "Label"
              ],
              [
                "Stacked",
                "The value of each part, or its percentage on a 100% stacked chart"
              ],
              [
                "Bullet or dumbbell",
                "Both values in the pair. Equal values share a single label."
              ],
              [
                "Heatmap",
                "A number in the center of the cell when both offsets are zero"
              ],
              [
                "Line or area",
                "Numbers at each observation. Turn on **Marker (lines / areas)** separately. Adjust diameter, stroke, stroke color, opacity and width."
              ]
            ]
          },
          {
            "title": "Choose which lines to show at a point",
            "text": [
              "For scatter charts, choose **Point name**, **Series**, **X value** and **Y value**. Map columns for the name and series first. Bubble charts add **Size value**. Enable **Values only** to remove measure names before numbers."
            ],
            "note": "Use **Number format** for how numbers appear. In the designer role, use **Text styles** for fonts."
          }
        ]
      },
      "related": [
        "format",
        "style",
        "markers",
        "ends"
      ]
    },
    "size": {
      "id": "size",
      "ru": {
        "title": "Размер",
        "lead": "Ширина и высота задают размер всей диаграммы вместе с полями и текстом.",
        "sections": [
          {
            "title": "Подберите размер под место публикации",
            "steps": [
              "В любой роли выберите шаблон, затем откройте **Размер** справа. Смена шаблона может заменить размеры.",
              "Заполните поля **Ширина файла** и **Высота файла**. Оба поля рассчитаны на значения от 120 до 2000 пикселей. Пишите только число.",
              "Нажмите **Вписать в экран**, чтобы увидеть всю композицию. Для проверки мелкого текста нажмите **Сбросить до 100%**."
            ]
          },
          {
            "title": "Посчитайте размер картинки",
            "text": [
              "Скачайте **Проект Vizdata** под таблицей и откройте его через **Проект → Загрузить**.",
              "Проверьте размер диаграммы в разделе **Размер**. В этом проекте он уже равен 640 × 400 px. Выберите вариант в разделе **Экспорт** слева."
            ],
            "table": [
              [
                "Формат",
                "Что получится"
              ],
              [
                "**PNG 2×**",
                "1280 × 800 пикселей"
              ],
              [
                "**PNG 4×**",
                "2560 × 1600 пикселей"
              ],
              [
                "**SVG**",
                "Векторный рисунок с исходным размером 640 × 400"
              ]
            ],
            "sample": "barSimple"
          },
          {
            "title": "Проверьте читаемость",
            "text": [
              "Если подписи соседних дней сливаются, увеличьте ширину. Если заголовок занял три строки и сдавил график, добавьте высоты. Масштаб просмотра на размеры файла не влияет."
            ],
            "note": "Увеличение PNG в четыре раза сохраняет пропорции, поэтому перекрывающиеся надписи останутся на тех же местах."
          }
        ]
      },
      "en": {
        "title": "Size",
        "lead": "File width and height set the dimensions of the whole chart, including text and margins.",
        "sections": [
          {
            "title": "Fit the space you have",
            "steps": [
              "In any role, choose a template, then open **Size** on the right. Switching templates can change the dimensions.",
              "Set **File width** and **File height**. Both fields accept values from 120 to 2,000 pixels. Type just the number.",
              "Choose **Fit to Screen** to see the entire layout. Use **Reset to 100%** to inspect small text."
            ]
          },
          {
            "title": "Work out the image dimensions",
            "text": [
              "Download the **Vizdata project** below the table and open it with **Project → Load**.",
              "Check the chart dimensions under **Size**. This project is already 640 × 400 px. Choose an option under **Export** on the left."
            ],
            "table": [
              [
                "Format",
                "Result"
              ],
              [
                "**PNG 2×**",
                "1,280 × 800 pixels"
              ],
              [
                "**PNG 4×**",
                "2,560 × 1,600 pixels"
              ],
              [
                "**SVG**",
                "A vector image with an initial size of 640 × 400"
              ]
            ],
            "sample": "barSimple"
          },
          {
            "title": "Check readability",
            "text": [
              "If neighboring day labels run together, increase the width. If a three-line title crowds the plot, add height. Canvas zoom only changes your view."
            ],
            "note": "A 4× PNG preserves the layout. Any overlapping labels will still overlap in the larger image."
          }
        ]
      },
      "related": [
        "inside",
        "templates",
        "canvas",
        "export"
      ]
    },
    "background": {
      "id": "background",
      "ru": {
        "title": "Фон холста",
        "lead": "Фон холста помогает проверить, как прозрачная диаграмма будет выглядеть на цветной странице.",
        "sections": [
          {
            "title": "Выберите фон для проверки",
            "steps": [
              "Выберите роль **Информационный дизайнер**. Справа откройте **Фон холста**.",
              "Нажмите на образец **Цвет** или введите код `#243344`. Поставьте рядом 100%, чтобы увидеть сплошную тёмную заливку за документом.",
              "Откройте **Заливка и палитра**. Рядом с цветом **Фон** задайте 0 %. Сквозь прозрачный лист станет виден цвет холста. Если участок с данными остался непрозрачным, выключите **Зона построения → Заливка**."
            ]
          },
          {
            "title": "Что попадёт в файл",
            "table": [
              [
                "Где меняете цвет",
                "Что окрашивается",
                "В экспорте"
              ],
              [
                "**Фон холста**",
                "Пространство за документом",
                "Нет"
              ],
              [
                "**Заливка и палитра → Фон**",
                "Весь лист, включая поля",
                "Да"
              ],
              [
                "**Зона построения → Заливка**",
                "Участок с данными",
                "Да, если включена"
              ]
            ]
          },
          {
            "title": "Проверьте тёмную и светлую версии",
            "text": [
              "Попробуйте белый холст, затем верните тёмный. Видны ли в обоих случаях деления осей и источник? Если тёмный текст теряется на тёмной странице, выберите светлый цвет в разделе **Надписи**."
            ],
            "note": "Чтобы сделать белый лист непрозрачным, выберите белый цвет в **Заливка и палитра → Фон** и поставьте 100%."
          }
        ]
      },
      "en": {
        "title": "Canvas background",
        "lead": "Use the canvas background to check how a transparent chart will look on a colored page.",
        "sections": [
          {
            "title": "Set up a preview",
            "steps": [
              "Select **Information designer**. Open **Canvas background** on the right.",
              "Click the **Color** swatch or type `#243344`. Set the percentage beside it to 100% for a solid dark background behind the document.",
              "Under **Fill and palette**, set the percentage beside **Background** to 0%. The canvas color will show through. If the area behind the data is still opaque, turn off **Plot area → Fill**."
            ]
          },
          {
            "title": "Which colors appear in the file?",
            "table": [
              [
                "Setting",
                "What changes",
                "Exported?"
              ],
              [
                "**Canvas background**",
                "The space behind the document",
                "No"
              ],
              [
                "**Fill and palette → Background**",
                "The entire page, including margins",
                "Yes"
              ],
              [
                "**Plot area → Fill**",
                "The area containing the data",
                "Yes, when enabled"
              ]
            ]
          },
          {
            "title": "Check light and dark versions",
            "text": [
              "Try a white canvas, then switch back to dark. Can you read the tick labels and source on both? If dark text disappears on the dark page, pick a lighter color under **Text styles**."
            ],
            "note": "For a solid white page, set **Background** in **Fill and palette** to white at 100%."
          }
        ]
      },
      "related": [
        "colors",
        "plot",
        "export"
      ]
    },
    "docgrid": {
      "id": "docgrid",
      "ru": {
        "title": "Сетка документа",
        "lead": "Сетка из квадратов помогает сравнить поля и отступы на глаз, как разметка в тетради.",
        "sections": [
          {
            "title": "Покажите сетку",
            "steps": [
              "В роли **Информационный дизайнер** откройте справа **Сетка документа** и включите **Показывать**.",
              "В поле **Ячейка** задайте длину стороны квадрата в пикселях. Встроенные шаблоны используют шаг 10 px. В поле можно задать от 2 до 200 px.",
              "Выберите **Цвет** и процент рядом с ним. Попробуйте серый при 35%, чтобы линии не мешали читать цифры. При 0% сетка станет невидимой."
            ]
          },
          {
            "title": "Сравните поля по клеткам",
            "text": [
              "В разделе **Размер** задайте ширину файла 600 пикселей. В разделе **Сетка документа** выберите ячейку 12 пикселей. В разделе **Поля диаграммы** задайте левое и правое поля по 36 пикселей. Лист займёт по ширине 50 клеток, а каждое поле ровно три. Привязки к клеткам нет."
            ]
          },
          {
            "title": "Какая сетка останется на картинке",
            "text": [
              "Сетка документа служит направляющей в редакторе. Она не попадает в PNG и SVG. Чтобы читателю было легче находить значения на графике, выберите **Ось X → Сетка** или **Ось Y → Сетка**."
            ],
            "note": "Сохранённый шаблон запоминает цвет, прозрачность и размер ячейки. При его применении сетка выключена."
          }
        ]
      },
      "en": {
        "title": "Document grid",
        "lead": "A grid of squares helps you compare margins and gaps by eye, like the lines on graph paper.",
        "sections": [
          {
            "title": "Show the grid",
            "steps": [
              "As **Information designer**, open **Document grid** on the right and turn on **Show**.",
              "Set **Cell** to the side length of a square in pixels. Built-in templates use 10 px. You can enter a value from 2 to 200 px.",
              "Choose **Color** and the percentage next to it. Try gray at 35% so you can still read the numbers. At 0% the grid disappears."
            ]
          },
          {
            "title": "Count squares to check the margins",
            "text": [
              "Under **Size**, set the file width to 600 pixels. Under **Document grid**, set the cell size to 12 pixels. In **Chart margins**, set both side margins to 36 pixels. The page will span 50 squares and each margin will cover exactly three. Items do not snap to the grid."
            ]
          },
          {
            "title": "Which lines will readers see?",
            "text": [
              "The document grid is a guide in the editor. It stays out of PNG and SVG exports. For lines that help readers look up values, open **X axis** or **Y axis**, then **Grid**."
            ],
            "note": "A saved template keeps the color, opacity and cell size. When you apply it, the document grid starts out hidden."
          }
        ]
      },
      "related": [
        "padding",
        "inside",
        "axes",
        "templates"
      ]
    },
    "padding": {
      "id": "padding",
      "ru": {
        "title": "Поля диаграммы",
        "lead": "Поля оставляют место между краями листа и всем содержимым, от заголовка до источника.",
        "sections": [
          {
            "title": "Задайте четыре поля",
            "text": [
              "Выберите роль **Информационный дизайнер** и откройте **Поля диаграммы** на правой панели. В каждом поле можно указать от 0 до 200 px."
            ],
            "table": [
              [
                "Поле",
                "Откуда отсчитывается расстояние"
              ],
              [
                "**Верхнее**",
                "От верхнего края до первого блока"
              ],
              [
                "**Нижнее**",
                "От нижнего края до последнего блока"
              ],
              [
                "**Левое** и **Правое**",
                "От боковых краёв до границ содержимого"
              ]
            ]
          },
          {
            "title": "Рассчитайте ширину для текста",
            "steps": [
              "Откройте **Размер → Ширина файла** и введите 600. Затем в разделе **Поля диаграммы** задайте **Левое** и **Правое** по 30 пикселей. Для заголовка останется 540 пикселей.",
              "Увеличьте оба поля до 60 px. Заголовок теперь занимает до 480 px по ширине и может перейти на вторую строку.",
              "Включите направляющие в разделе **Сетка документа** и сверьте поля. При шаге 10 px каждое боковое поле займёт шесть клеток."
            ]
          },
          {
            "title": "Если графику стало тесно",
            "text": [
              "Уменьшите поля или увеличьте размер документа. Для сдвига только графика вместе с осями воспользуйтесь разделом **Внутренние границы**. Для расстояния между подзаголовком и легендой подойдёт раздел **Отступы текстов**."
            ]
          }
        ]
      },
      "en": {
        "title": "Chart margins",
        "lead": "Margins leave space between the edges of the page and all its contents, from the title to the source.",
        "sections": [
          {
            "title": "Set the four margins",
            "text": [
              "Choose **Information designer** and open **Chart margins** on the right. Each field takes a value from 0 to 200 px."
            ],
            "table": [
              [
                "Margin",
                "Where to measure"
              ],
              [
                "**Top**",
                "From the top of the page to the first block"
              ],
              [
                "**Bottom**",
                "From the bottom of the page to the last block"
              ],
              [
                "**Left** and **Right**",
                "From the sides of the page to the edges of the content"
              ]
            ]
          },
          {
            "title": "Work out the width for text",
            "steps": [
              "Set **Size → File width** to 600. Then open **Chart margins** and set **Left** and **Right** to 30 pixels each. The title now has 540 pixels of space.",
              "Increase both side margins to 60 px. The title now has 480 px and may wrap to a second line.",
              "Check the margins with **Document grid**. At a cell size of 10 px each side margin spans six squares."
            ]
          },
          {
            "title": "If the plot feels crowded",
            "text": [
              "Reduce the margins or enlarge the document. Use **Inner margins** to move just the plot and its axes. For the gap between the subtitle and the legend, open **Text spacing**."
            ]
          }
        ]
      },
      "related": [
        "size",
        "inside",
        "spacing",
        "docgrid"
      ]
    },
    "inside": {
      "id": "inside",
      "ru": {
        "title": "Внутренние границы",
        "lead": "Внутренние границы позволяют сузить или укоротить график с осями, сохранив место для заголовка и источника.",
        "sections": [
          {
            "title": "Где находится настройка",
            "text": [
              "Выберите роль **Информационный дизайнер**. Справа откройте **Внутренние границы**. Четыре отступа добавляются к полям диаграммы и отступам текстов. Начальное значение каждого — 0 px."
            ],
            "table": [
              [
                "Отступ",
                "Что изменится"
              ],
              [
                "**Верхний**",
                "График начнётся ниже"
              ],
              [
                "**Нижний**",
                "Нижняя ось поднимется, если она включена"
              ],
              [
                "**Левый**",
                "Левый край графика сдвинется вправо"
              ],
              [
                "**Правый**",
                "Правый край сдвинется влево"
              ]
            ]
          },
          {
            "title": "Оставьте место только у графика",
            "steps": [
              "В разделе **Текст** введите длинный заголовок. В разделе **Внутренние границы** начните с четырёх нулей. Запомните, где заканчивается первая строка заголовка.",
              "Задайте левый и правый отступы по 18 px. Доступная ширина для графика с осями уменьшится на 36 px. Переносы заголовка останутся прежними.",
              "Укажите верхний отступ 10 px. Между графиком и блоком над ним появится ещё 10 px."
            ]
          },
          {
            "title": "Верните исходные границы",
            "text": [
              "Установите четыре нуля. Это уберёт дополнительные отступы и сохранит внешние поля. В каждом поле предусмотрены значения от 0 до 200 px."
            ],
            "note": "Для видимой линии вокруг данных включите **Зона построения → Рамка**."
          }
        ]
      },
      "en": {
        "title": "Inner margins",
        "lead": "Inner margins let you narrow or shorten the plot and axes while keeping the same space for the title and source.",
        "sections": [
          {
            "title": "Find the controls",
            "text": [
              "Choose **Information designer** and open **Inner margins** on the right. These four insets add to the chart margins and text spacing. Each starts at 0 px."
            ],
            "table": [
              [
                "Inset",
                "What changes"
              ],
              [
                "**Top**",
                "The plot begins lower down"
              ],
              [
                "**Bottom**",
                "The bottom axis moves up if it is visible"
              ],
              [
                "**Left**",
                "The left edge of the chart moves right"
              ],
              [
                "**Right**",
                "The right edge moves left"
              ]
            ]
          },
          {
            "title": "Leave space around just the plot",
            "steps": [
              "Under **Text**, enter a long title. Start with all four **Inner margins** set to zero. Notice where the first line of the title ends.",
              "Set the left and right insets to 18 px each. The plot and axes now have 36 px less width. The title should still wrap in the same place.",
              "Set the top inset to 10 px. This adds 10 px between the plot and the block above it."
            ]
          },
          {
            "title": "Restore the original space",
            "text": [
              "Enter zero in all four fields to remove the extra space and keep the outer margins. Each field accepts values from 0 to 200 px."
            ],
            "note": "For a visible line around the data, enable **Plot area → Border**."
          }
        ]
      },
      "related": [
        "padding",
        "plot",
        "spacing",
        "size"
      ]
    },
    "plot": {
      "id": "plot",
      "ru": {
        "title": "Зона построения",
        "lead": "Зона построения — прямоугольник, внутри которого проходят линии графика, стоят столбцы или расположены точки.",
        "sections": [
          {
            "title": "Выберите заливку или рамку",
            "text": [
              "В роли **Дата-журналист** или **Информационный дизайнер** откройте справа **Зона построения**. Заливка и рамка включаются независимо.",
              "Если на графике нет сетки, выключите **Зона построения → Рамка**. Линии осей и опорные линии останутся на месте. В фасетах рамка может помочь отделить соседние графики."
            ],
            "table": [
              [
                "Настройка",
                "Результат"
              ],
              [
                "**Заливка** и **Цвет заливки**",
                "Цвет появится за данными, а фон под заголовком останется прежним"
              ],
              [
                "**Рамка** и **Цвет рамки**",
                "Контур обозначит края области с данными"
              ],
              [
                "**Толщина рамки**",
                "Ширина линии от 0 до 20 px с шагом 0,5 px. При нуле контур исчезнет"
              ]
            ]
          },
          {
            "title": "Сравните несколько маленьких графиков",
            "steps": [
              "Скачайте **Проект Vizdata** с общей шкалой под этим разделом. Откройте его через **Проект → Загрузить**. Справа в разделе **Зона построения** включите **Заливка**. В поле **Цвет заливки** введите `#E6F3F0` и задайте 100 %.",
              "Включите рамку, укажите `#287F75`, 35% и толщину 1 px. Область каждого фасета получит тонкий контур.",
              "Если край графика кажется слишком тёмным, выключите рамку и проверьте, остались ли видны оси. Их линии настраиваются отдельно."
            ],
            "sample": "facets"
          },
          {
            "title": "Проверьте экспорт",
            "text": [
              "Включите рамку и заливку. Выберите **Экспорт → PNG 2×** и откройте скачанный файл. Вокруг каждого графика будет рамка. Чтобы окрасить весь лист, включая поля, выберите **Заливка и палитра → Фон**."
            ]
          }
        ]
      },
      "en": {
        "title": "Plot area",
        "lead": "The plot area is the rectangle containing the lines, columns or points that show your data.",
        "sections": [
          {
            "title": "Choose a fill or a border",
            "text": [
              "As **Data journalist** or **Information designer**, open **Plot area** on the right. You can turn the fill and border on independently.",
              "If the chart has no gridlines, turn off **Plot area → Border**. Axis lines and reference lines stay in place. In small multiples, a border can help separate neighboring charts."
            ],
            "table": [
              [
                "Setting",
                "Result"
              ],
              [
                "**Fill** and **Fill color**",
                "Color appears behind the data. The background behind the title stays the same."
              ],
              [
                "**Border** and **Border color**",
                "An outline marks the edges of the plot."
              ],
              [
                "**Border width**",
                "Set the width from 0 to 20 px in steps of 0.5 px. Zero hides the outline."
              ]
            ]
          },
          {
            "title": "Make each panel stand out",
            "steps": [
              "Download the **Vizdata project** with a shared scale from the small multiples example. Open it with **Project → Load**. Under **Plot area** on the right, turn on **Fill**. Set **Fill color** to `#E6F3F0` at 100%.",
              "Turn on the border. Choose `#287F75` at 35% and a width of 1 px. Each plot now has a thin outline.",
              "If the edges look too dark, turn off the border and check whether the axes are still visible. Axis lines have their own settings."
            ],
            "sample": "facets"
          },
          {
            "title": "Check the export",
            "text": [
              "Turn on both the border and the fill. Choose **Export → PNG 2×** and open the downloaded file. Each plot has a border. To color the entire page, including its margins, choose **Fill and palette → Background**."
            ]
          }
        ]
      },
      "related": [
        "colors",
        "background",
        "axes",
        "facets"
      ]
    },
    "spacing": {
      "id": "spacing",
      "ru": {
        "title": "Отступы текстов",
        "lead": "Отступы задают расстояние между блоками текста и соседними элементами диаграммы.",
        "sections": [
          {
            "title": "Выберите нужный промежуток",
            "text": [
              "В роли **Информационный дизайнер** откройте справа **Отступы текстов**. Значения указаны в пикселях."
            ],
            "table": [
              [
                "Блок",
                "Какие расстояния можно менять"
              ],
              [
                "**Заголовок и подзаголовок**",
                "Над обеими строками, между ними и под ними"
              ],
              [
                "**Легенда**",
                "Сверху, снизу и между заголовком легенды и её обозначениями"
              ],
              [
                "**Заголовок фасета**",
                "Над и под названием каждого маленького графика"
              ],
              [
                "**Комментарий**",
                "До и после пояснения под графиком"
              ],
              [
                "**Футер**",
                "До и после всего блока с источником и авторством"
              ]
            ]
          },
          {
            "title": "Объедините заголовок с пояснением",
            "steps": [
              "В разделе **Текст** слева введите заголовок «Когда играет оркестр» и подзаголовок «Минуты репетиций по дням».",
              "Справа в группе **Заголовок и подзаголовок** установите **Верхний отступ** 0, **Отступ между** 4 и **Нижний отступ** 16.",
              "Убедитесь, что две надписи стоят близко друг к другу, а до следующего блока осталось больше места. Если убрать подзаголовок, промежуток между надписями исчезнет."
            ]
          },
          {
            "title": "Если текст наложился на соседний блок",
            "text": [
              "Проверьте отрицательные отступы. Попробуйте вернуть их к нулю. У заголовков фасетов отступы могут быть только нулевыми или положительными. Для настройки расстояния между строками откройте **Надписи**, выберите нужный блок и найдите **Интерлиньяж**."
            ]
          }
        ]
      },
      "en": {
        "title": "Text spacing",
        "lead": "Spacing controls the distance between text blocks and the other parts of a chart.",
        "sections": [
          {
            "title": "Find the gap you want",
            "text": [
              "As **Information designer**, open **Text spacing** on the right. The measurements are in pixels."
            ],
            "table": [
              [
                "Block",
                "Spaces you can adjust"
              ],
              [
                "**Title and subtitle**",
                "Above the pair, between them and below them"
              ],
              [
                "**Legend**",
                "Above and below the legend and between its title and items"
              ],
              [
                "**Facet title**",
                "Above and below the name of each small chart"
              ],
              [
                "**Comment**",
                "Before and after the explanation below the plot"
              ],
              [
                "**Footer**",
                "Before and after the block containing the source and credits"
              ]
            ]
          },
          {
            "title": "Keep a title and its explanation together",
            "steps": [
              "Under **Text** on the left, enter “When the orchestra plays” as the title and “Minutes of rehearsal by day” as the subtitle.",
              "On the right, under **Title and subtitle**, set **Top spacing** to 0, **Spacing between** to 4 and **Bottom spacing** to 16.",
              "Check that the two lines sit close together with more room before the next block. Remove the subtitle and the gap between the lines disappears."
            ]
          },
          {
            "title": "If text overlaps the next block",
            "text": [
              "Look for negative spacing and try setting it to zero. Facet titles only accept zero or positive spacing. To change the spacing between lines, open **Text styles**, choose the text block and find **Line height**."
            ]
          }
        ]
      },
      "related": [
        "text",
        "style",
        "padding",
        "legend"
      ]
    },
    "fonts": {
      "id": "fonts",
      "ru": {
        "title": "Локальные шрифты",
        "lead": "Можно подключить шрифт из папки на компьютере и использовать его в заголовке, на осях или во всей диаграмме.",
        "sections": [
          {
            "title": "Подключите папку",
            "steps": [
              "Сложите нужные файлы в одну папку. Подойдут `WOFF`, `WOFF2`, `TTF` и `OTF`. Для обычного и жирного начертания положите рядом оба файла.",
              "В роли **Информационный дизайнер** откройте **Локальные шрифты → Другая папка…** справа. Выберите папку и подтвердите выбор в браузере.",
              "Проверьте появившийся список семейств. В разделе **Надписи** найдите **Заголовок** и выберите новый шрифт."
            ]
          },
          {
            "title": "Проверьте буквы и цифры",
            "text": [
              "Наберите «Ёлки на крыше, 28 штук». Проверьте букву «Ё», запятую и цифры. Если кнопка **Ж** недоступна, проверьте наличие жирного начертания. Редактор распознаёт окончания имён файлов, например `-Regular` и `-Bold`."
            ]
          },
          {
            "title": "Как открыть работу снова",
            "bullets": [
              "В локальном комплекте шрифты из `Fonts/` подключаются при запуске по списку файлов. После обновления списка на локальном сервере нажмите **Обновить из Fonts/**.",
              "Проект запоминает выбор шрифта. На другом компьютере перед открытием проекта подключите ту же папку со шрифтами.",
              "Чтобы передать рисунок, в разделе **Экспорт** сначала выключите **Упростить SVG**. Теперь можно включить **Встраивать шрифты в SVG**. Нажмите **SVG** и проверьте файл на другом устройстве."
            ]
          }
        ]
      },
      "en": {
        "title": "Local fonts",
        "lead": "Load a font from a folder on your computer and use it for the title, axes or the entire chart.",
        "sections": [
          {
            "title": "Choose a folder",
            "steps": [
              "Put the files you need in one folder. Supported formats are `WOFF`, `WOFF2`, `TTF` and `OTF`. Include both files if you want regular and bold text.",
              "As **Information designer**, open **Local fonts → Another folder…** on the right. Select the folder and confirm the choice in your browser.",
              "Check the list of font families that appears. Under **Text styles**, choose the new font for **Title**."
            ]
          },
          {
            "title": "Check the letters and numbers",
            "text": [
              "Type “Rooftop fir trees, 28 in all”. Check the letters, comma and numbers. If the **B** button is unavailable, check for a bold face in the folder. The editor recognizes file name endings such as `-Regular` and `-Bold`."
            ]
          },
          {
            "title": "Reopen the chart later",
            "bullets": [
              "A local copy of the editor loads listed fonts from `Fonts/` at startup. After updating the list on a local server, choose **Reload from Fonts/**.",
              "The project remembers the font choice. On another computer, load the same folder of fonts before opening the project.",
              "To share the drawing, first turn off **Simplify SVG** under **Export**. You can now turn on **Embed fonts in SVG**. Click **SVG** and check the file on another device."
            ]
          }
        ]
      },
      "related": [
        "style",
        "templates",
        "project",
        "export"
      ]
    },
    "style": {
      "id": "style",
      "ru": {
        "title": "Надписи",
        "lead": "В разделе «Надписи» можно задать общий вид текста и выделить отдельные части диаграммы.",
        "sections": [
          {
            "title": "Сначала выберите общий шрифт",
            "steps": [
              "В роли **Информационный дизайнер** откройте **Надписи** справа. Сами слова можно изменить в разделе **Текст** слева.",
              "Установите **Шрифт всех надписей** и **Цвет всех надписей**. Сделайте это до настройки отдельных строк, иначе общий выбор заменит их шрифты и цвета.",
              "В группе **Заголовок** укажите размер 25 пикселей. В списке **Начертание** выберите толщину букв. Попробуйте кнопки **Ж** и **К**. Они доступны, если шрифт поддерживает жирное начертание и курсив."
            ]
          },
          {
            "title": "Настройте каждую часть",
            "table": [
              [
                "Параметр",
                "Что проверить"
              ],
              [
                "**Размер шрифта**",
                "От 6 до 72 px. Видны ли числа на осях при масштабе 100%?"
              ],
              [
                "Цвет и процент рядом",
                "При 100% текст полностью непрозрачен. Прочитайте источник на выбранном фоне."
              ],
              [
                "**Интерлиньяж**",
                "Расстояние между строками. При 20 px и 120% шаг будет 24 px. Можно задать сразу в пикселях."
              ],
              [
                "**Выравнивание**",
                "Для заголовков, легенды, комментария и футера выберите левый край, центр или правый край. Заголовки осей выравниваются в разделах самих осей."
              ]
            ]
          },
          {
            "title": "Найдите особые надписи",
            "text": [
              "Шрифт подписей засечек и опорных линий задаётся отдельно для X и Y. На точечной и пузырьковой диаграммах можно по-разному оформить имя, ряд и обе координаты. На линиях и областях у концевого названия и числа тоже отдельные настройки."
            ]
          }
        ]
      },
      "en": {
        "title": "Text styles",
        "lead": "Choose a common style for all text, then give individual parts of your chart a distinct look.",
        "sections": [
          {
            "title": "Start with a common font",
            "steps": [
              "As **Information designer**, open **Text styles** on the right. Edit the wording under **Text** on the left.",
              "Set **Font for all text** and **Color for all text** first. Changing them later will replace individual font and color choices.",
              "Under **Title**, set the size to 25 pixels. Pick a weight under **Face**. Try **B** for bold and **I** for italic. Each button is available if the font supports that face."
            ]
          },
          {
            "title": "Adjust each part",
            "table": [
              [
                "Setting",
                "What to check"
              ],
              [
                "**Font size**",
                "Choose 6 to 72 px. Can you read the axis numbers at 100% zoom?"
              ],
              [
                "Color and percentage",
                "At 100% the text is fully opaque. Read the source against your chosen background."
              ],
              [
                "**Line height**",
                "At 20 px and 120%, lines are 24 px apart. You can also set this in pixels."
              ],
              [
                "**Alignment**",
                "Align headings, legend, comment and footer left, center or right. Use the axis sections to align axis titles."
              ]
            ]
          },
          {
            "title": "Find special labels",
            "text": [
              "Tick and reference line labels have separate styles for X and Y. Scatter and bubble charts have styles for names, series and each coordinate. Line and area charts have separate styles for the series name and value at each end."
            ]
          }
        ]
      },
      "related": [
        "text",
        "fonts",
        "labels",
        "spacing"
      ]
    },
    "scale": {
      "id": "scale",
      "ru": {
        "title": "Цветовая шкала",
        "lead": "На тепловой карте цвет каждой ячейки зависит от числа на пересечении строки и столбца.",
        "sections": [
          {
            "title": "Выберите готовую схему",
            "steps": [
              "Выберите **Диаграммы → Вид графика → Тепловая карта**. В разделе **Данные → Сопоставление полей** задайте для столбцов X «День», для строк Y «Грядка», для **Значение (цвет)** — «Разница». Выберите **Текст → Сбросить тексты** и подтвердите сброс.",
              "В разделе **Текст** введите заголовок «Отклонение температуры от цели, °C». Справа выключите **Зона построения → Рамка** и откройте раздел **Цветовая шкала**.",
              "В списке **Градиент** выберите **Цветовая схема**, затем откройте **Схема**. Для перехода от малого к большому подходят **Последовательные** схемы, для отклонений в обе стороны — **Расходящиеся**."
            ],
            "csv": [
              [
                "День",
                "Грядка",
                "Разница"
              ],
              [
                "Пн",
                "Первая",
                -4
              ],
              [
                "Пн",
                "Вторая",
                1
              ],
              [
                "Вт",
                "Первая",
                0
              ],
              [
                "Вт",
                "Вторая",
                -2
              ],
              [
                "Ср",
                "Первая",
                2
              ],
              [
                "Ср",
                "Вторая",
                6
              ]
            ],
            "text": [
              "В новой вкладке редактора выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**."
            ]
          },
          {
            "title": "Закрепите цвет за нулём",
            "text": [
              "На первой грядке во вторник температура совпала с заданной. Как выделить эту ячейку светлым цветом? Выберите **Градиент → Свой градиент**. Оставьте три точки. Укажите для каждой значение и цвет из таблицы."
            ],
            "table": [
              [
                "Разница, °C",
                "Цвет",
                "Что значит"
              ],
              [
                "−4",
                "`#3972B5`",
                "Холоднее цели"
              ],
              [
                "0",
                "`#F5F5F1`",
                "Точно по плану"
              ],
              [
                "6",
                "`#C65B26`",
                "Теплее цели"
              ]
            ],
            "note": "Кнопка с плюсом добавляет точку, крестик удаляет. Оставьте минимум две. Между точками цвет меняется плавно."
          },
          {
            "title": "Сверьте границы",
            "text": [
              "**Из данных (min–max)** подгоняет точки к минимуму и максимуму таблицы, сохраняя цвета и число точек. Повторно проверьте положение нуля. Для сравнения двух теплиц оставьте одинаковые границы. Ширину полосы и крайние подписи меняйте в **Легенда → Легенда шкалы**."
            ]
          }
        ]
      },
      "en": {
        "title": "Color scale",
        "lead": "Each heatmap cell gets its color from the number where a row and a column meet.",
        "sections": [
          {
            "title": "Pick a preset",
            "steps": [
              "Choose **Charts → Chart type → Heatmap**. Under **Data → Field mapping**, select Day for **X axis / columns**, Bed for **Y axis / rows** and Difference for **Value (color)**. Choose **Text → Reset text** and confirm.",
              "Under **Text**, enter the title “Temperature difference from target, °C”. On the right, turn off **Plot area → Border** and open **Color scale**.",
              "Under **Gradient**, choose **Color scheme** and open **Scheme**. Try **Sequential** for low to high values or **Diverging** for changes in opposite directions."
            ],
            "csv": [
              [
                "Day",
                "Bed",
                "Difference"
              ],
              [
                "Mon",
                "First",
                -4
              ],
              [
                "Mon",
                "Second",
                1
              ],
              [
                "Tue",
                "First",
                0
              ],
              [
                "Tue",
                "Second",
                -2
              ],
              [
                "Wed",
                "First",
                2
              ],
              [
                "Wed",
                "Second",
                6
              ]
            ],
            "text": [
              "In a new editor tab, choose **Data journalist** and **Style template → Default**. Download the CSV for this example. Open it with **Data → Load CSV** and click **Apply**."
            ]
          },
          {
            "title": "Give zero a specific color",
            "text": [
              "The first bed was right on target on Tuesday. To give this cell a light color, choose **Gradient → Custom gradient**. Use three stops. Enter each value and color from the table."
            ],
            "table": [
              [
                "Difference, °C",
                "Color",
                "Meaning"
              ],
              [
                "−4",
                "`#3972B5`",
                "Below target"
              ],
              [
                "0",
                "`#F5F5F1`",
                "On target"
              ],
              [
                "6",
                "`#C65B26`",
                "Above target"
              ]
            ],
            "note": "Use the plus button to add a stop and the cross to remove one. Keep at least two. Colors blend smoothly between stops."
          },
          {
            "title": "Check the range",
            "text": [
              "**From data (min–max)** fits the stops to the lowest and highest values while preserving the number of stops and their colors. Recheck the position of zero. Use matching limits to compare two greenhouses. Set the bar width and endpoint labels under **Legend → Scale legend**."
            ]
          }
        ]
      },
      "related": [
        "heatmap",
        "colors",
        "legend",
        "format"
      ]
    },
    "shapes": {
      "id": "shapes",
      "ru": {
        "title": "Формы",
        "lead": "В разделе «Формы» можно менять ширину столбцов, толщину линий, размер точек и вид других знаков на диаграмме.",
        "sections": [
          {
            "title": "Откройте настройки для своего графика",
            "text": [
              "Для первого примера скачайте **Проект Vizdata** под таблицей. Выберите **Дата-журналист** и откройте файл через **Проект → Загрузить**. На столбчатой диаграмме сравните зазоры 0 и 10 пикселей.",
              "Выберите вид диаграммы слева. В роли **Дата-журналист** или **Информационный дизайнер** откройте справа **Формы**. Набор полей меняется вместе с видом графика. Если рядом с единицей есть стрелка, нажмите на неё для выбора пикселей или процентов."
            ],
            "table": [
              [
                "Диаграмма",
                "Что попробовать"
              ],
              [
                "Столбчатая или брусковая",
                "В блоке **Столбики и линейки** выберите **Зазор** в процентах или пикселях либо **Ширина** для постоянной толщины в пикселях."
              ],
              [
                "Гистограмма",
                "В поле **Зазор между столбиками** укажите 0 px. Соседние интервалы будут соприкасаться."
              ],
              [
                "Линейная или ступенчатая",
                "В поле **Толщина линий** укажите 2 px. Для точек на линии откройте **Подписи значений**."
              ],
              [
                "Площадная",
                "Настройте толщину линий и **Прозрачность области**. При 100% заливка непрозрачна."
              ],
              [
                "Тепловая карта",
                "**Зазор между ячейками** действует по обеим осям. **Радиус скругления** ограничен половиной меньшей стороны ячейки. Нули возвращают смежные прямоугольники."
              ]
            ],
            "sample": "barSimple"
          },
          {
            "title": "Выберите круг или штрих",
            "bullets": [
              "На точечной диаграмме в списке **Форма точки** выберите **Круг** и задайте диаметр либо выберите **Штрих** и настройте его толщину и ширину. При шаге категорий 50 px ширина 40% даст штрих длиной 20 px.",
              "Штрих идёт вдоль оси категорий. При двух числовых осях он направлен вдоль X, а после перестановки осей — вдоль Y.",
              "У леденцовой диаграммы есть поля **Толщина ножки** и **Форма головки**. Нулевая толщина скрывает ножку, нулевой диаметр скрывает круг. Штрих расположен поперёк ножки.",
              "У пузырьковой диаграммы задайте **Макс. диаметр круга** от 1 до 200 px. Значение передаёт площадь. При нехватке места круги диаграммы и легенды уменьшаются вместе."
            ]
          },
          {
            "title": "Сравните два ряда",
            "text": [
              "У диаграмм с наложением в блоке **Ширина полос** задайте первой полосе 70%, второй 25% от шага категории. Узкая окажется сверху. Можно указать ширину каждой полосы в пикселях.",
              "У гантельной диаграммы выберите круг или штрих для каждого ряда. При совпадении вторая точка окажется сверху. В блоке **Связующая линия** настройте толщину, непрозрачность и цвет. Цвет можно взять у первого, второго, большего или меньшего значения пары либо выбрать свой."
            ]
          },
          {
            "title": "Добавьте контур",
            "text": [
              "Если есть переключатель **Обводка форм**, включите его и задайте толщину, цвет и непрозрачность независимо от заливки. На маленьких фигурах начните с 0,5 px. Проверьте, остались ли видны цвет и просветы между соседними фигурами."
            ]
          }
        ]
      },
      "en": {
        "title": "Shapes",
        "lead": "Use Shapes to adjust column widths, line thickness, point sizes and other marks on the chart.",
        "sections": [
          {
            "title": "Find the controls for your chart",
            "text": [
              "For the first example, download the **Vizdata project** below the table. Choose **Data journalist** and open the file with **Project → Load**. Compare gaps of 0 and 10 pixels on the column chart.",
              "Choose the chart type on the left. As **Data journalist** or **Information designer**, open **Shapes** on the right. The controls change with the chart type. Click the arrow beside a unit to switch between pixels and percentages where available."
            ],
            "table": [
              [
                "Chart",
                "Try this"
              ],
              [
                "Column or bar",
                "Under **Columns and bars**, choose **Gap** in pixels or percent, or **Width** for a fixed thickness in pixels."
              ],
              [
                "Histogram",
                "Set **Gap between columns** to 0 px. Neighboring bins will touch."
              ],
              [
                "Line or step line",
                "Set **Line width** to 2 px. To add dots along the line, open **Value labels**."
              ],
              [
                "Stacked area",
                "Set the line width and **Area opacity**. At 100% the fill is solid."
              ],
              [
                "Heatmap",
                "**Cell gap** applies in both directions. **Corner radius** can reach half the shorter side of a cell. Set both to zero for rectangles that touch."
              ]
            ],
            "sample": "barSimple"
          },
          {
            "title": "Choose a circle or a tick",
            "bullets": [
              "On a scatter chart, set **Point shape** to **Circle** and choose a diameter, or choose **Tick** and adjust thickness and width. With categories 50 px apart, a width of 40% gives a 20 px tick.",
              "Ticks run parallel to the category axis. With two numeric axes they run along X, or along Y after you swap axes.",
              "On a lollipop chart, adjust **Stem width** and **Head shape**. Zero width hides the stem. Zero diameter hides a circular head. A tick runs across the stem.",
              "For bubbles, set **Max. circle diameter** from 1 to 200 px. Area represents the value. In a tight space, circles shrink together in the plot and legend."
            ]
          },
          {
            "title": "Compare two series",
            "text": [
              "On a bullet chart, open **Bar widths**. Set the first bar to 70% of the category spacing and the second to 25%. The narrower bar appears on top. You can also set each width in pixels.",
              "For a dumbbell chart, choose a circle or tick for each series. The second point appears on top when values match. Under **Connector**, set thickness, opacity and color. The color can follow the first or second series, the higher or lower value in each pair, or your own choice."
            ]
          },
          {
            "title": "Outline the marks",
            "text": [
              "Where available, turn on **Shape outline** and choose width, color and opacity independently of the fill. For small marks, start with 0.5 px. Check that you can still see the fill and the gaps between marks."
            ]
          }
        ]
      },
      "related": [
        "colors",
        "labels",
        "projection",
        "markers"
      ]
    },
    "projection": {
      "id": "projection",
      "ru": {
        "title": "Проекции на оси",
        "lead": "Проекция — тонкая линия от точки к оси, по которой удобно найти координату.",
        "sections": [
          {
            "title": "Проведите линии от точки",
            "steps": [
              "Выберите **Диаграммы → Вид графика → Точечная**. В разделе **Данные → Сопоставление полей** назначьте X — «Минуты», Y — «Высота». Оставьте **Ряд / серия (цвет)** пустым. Выберите **Текст → Сбросить тексты** и подтвердите сброс.",
              "Откройте **Проекции на оси**. Включите **Показывать** для обоих направлений. От каждой точки к осям протянутся две линии.",
              "Если проекции сливаются с сеткой, выберите для них другой **Цвет** или увеличьте **Толщину**. Эти настройки задаются отдельно для каждого направления."
            ],
            "csv": [
              [
                "Минуты",
                "Высота"
              ],
              [
                4,
                12
              ],
              [
                8,
                23
              ],
              [
                12,
                18
              ]
            ],
            "text": [
              "В новой вкладке редактора выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**."
            ]
          },
          {
            "title": "Прочитайте две координаты",
            "text": [
              "Точки показывают высоту воздушного змея в метрах через 4, 8 и 12 минут после запуска. Найдите самую высокую точку и проследите за обеими линиями."
            ],
            "table": [
              [
                "Направление",
                "Как читать"
              ],
              [
                "На ось X",
                "Вертикальная линия выходит на ось между 6 и 9 минутами, ближе к 9."
              ],
              [
                "На ось Y",
                "Горизонтальная линия выходит на ось между 20 и 25 метрами."
              ]
            ],
            "note": "Сверьтесь с **Данные → Таблица**. Самый высокий из трёх замеров — 23 метра через 8 минут после запуска."
          },
          {
            "title": "Если линии пересекаются",
            "text": [
              "Оставьте одно направление. Чтобы сравнить высоту полёта, достаточно горизонтальных линий. Попробуйте толщину 1 px и непрозрачность 40%."
            ],
            "note": "На числовой шкале проекция идёт к нулю. Если после ручного изменения диапазона ноль оказался за пределами графика, проверьте границы соответствующей оси."
          }
        ]
      },
      "en": {
        "title": "Axis projections",
        "lead": "A projection is a guide line from a point to an axis that helps you read a coordinate.",
        "sections": [
          {
            "title": "Draw guides from each point",
            "steps": [
              "Choose **Charts → Chart type → Scatter**. Under **Data → Field mapping**, set X to Minutes and Y to Height. Leave **Series (color)** empty. Choose **Text → Reset text** and confirm.",
              "Open **Axis projections**. Turn on **Show** for both directions. Two lines now connect each point to the axes.",
              "If the lines blend into the grid, change their **Color** or increase their **Thickness**. You can adjust each direction separately."
            ],
            "csv": [
              [
                "Minutes",
                "Height"
              ],
              [
                4,
                12
              ],
              [
                8,
                23
              ],
              [
                12,
                18
              ]
            ],
            "text": [
              "In a new editor tab, choose **Data journalist** and **Style template → Default**. Download the CSV for this example. Open it with **Data → Load CSV** and click **Apply**."
            ]
          },
          {
            "title": "Read both coordinates",
            "text": [
              "The points show a kite’s height in meters at 4, 8 and 12 minutes after launch. Find the highest point and follow both lines."
            ],
            "table": [
              [
                "Direction",
                "How to read it"
              ],
              [
                "To the X axis",
                "The vertical line meets the axis between 6 and 9 minutes, closer to 9."
              ],
              [
                "To the Y axis",
                "The horizontal line meets the axis between 20 and 25 meters."
              ]
            ],
            "note": "Check **Data → Table**. The highest of the three readings was 23 meters, 8 minutes after launch."
          },
          {
            "title": "If the lines cross",
            "text": [
              "Keep just one direction. Horizontal guides are enough to compare heights. Try a thickness of 1 px and 40% opacity."
            ],
            "note": "On a numeric scale, a projection runs toward zero. If you set a range that leaves zero outside the plot, check the limits on that axis."
          }
        ]
      },
      "related": [
        "point",
        "bubble",
        "axes",
        "labels"
      ]
    },
    "markers": {
      "id": "markers",
      "ru": {
        "title": "Концевые маркеры",
        "lead": "Круг на первом или последнем наблюдении помогает быстро увидеть, где начался или закончился каждый ряд.",
        "sections": [
          {
            "title": "Выберите конец линии",
            "text": [
              "Раздел доступен справа для линейного графика, обоих ступенчатых графиков и площадной диаграммы с накоплением.",
              "В новой вкладке редактора выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**."
            ],
            "steps": [
              "Выберите **Диаграммы → Вид графика → Линейный график**. В разделе **Данные → Сопоставление полей** назначьте X — «День», Y — «Книги». Оставьте **Ряд / серия (цвет)** пустым. Выберите **Текст → Сбросить тексты** и подтвердите сброс. Оставьте дни в порядке от понедельника до пятницы. Последнее значение в таблице пустое.",
              "Откройте **Концевые маркеры → Справа (конец линии)**. Включите **Показывать маркер** и задайте **Диаметр маркера** 8 px.",
              "В блоке **Слева (начало линии)** включите круг диаметром 5 px. Последняя точка станет заметнее первой."
            ],
            "csv": [
              [
                "День",
                "Книги"
              ],
              [
                "Пн",
                8
              ],
              [
                "Вт",
                11
              ],
              [
                "Ср",
                14
              ],
              [
                "Чт",
                19
              ],
              [
                "Пт",
                ""
              ]
            ]
          },
          {
            "title": "Отделите круг от линии",
            "text": [
              "Включите **Обводка маркера**. На белом фоне задайте белый **Цвет обводки**, непрозрачность 100% и толщину 1,5 px. У левого и правого кругов могут быть разные настройки. Диаметр задаётся от 0 до 40 px, толщина обводки — от 0 до 10 px."
            ]
          },
          {
            "title": "Проверьте последнюю дату",
            "text": [
              "Если у линии за среду, четверг и пятницу стоят 14, 19 и пропуск, правый маркер появится у 19. На площадной диаграмме маркер стоит на верхней границе слоя."
            ],
            "note": "Для точек на всех датах используйте **Подписи значений → Маркер (линии / области)**. **Концевые подписи** включаются отдельно."
          }
        ]
      },
      "en": {
        "title": "End markers",
        "lead": "A circle on the first or last observation helps readers spot where each series starts or ends.",
        "sections": [
          {
            "title": "Choose an end",
            "text": [
              "This section appears on the right for line charts, both step line charts and stacked areas.",
              "In a new editor tab, choose **Data journalist** and **Style template → Default**. Download the CSV for this example. Open it with **Data → Load CSV** and click **Apply**."
            ],
            "steps": [
              "Choose **Charts → Chart type → Line**. Under **Data → Field mapping**, set X to Day and Y to Books. Leave **Series (color)** empty. Choose **Text → Reset text** and confirm. Keep the days in order from Monday to Friday. The final value in the table is blank.",
              "Open **End markers → Right (line end)**. Turn on **Show marker** and set **Marker diameter** to 8 px.",
              "Under **Left (line start)**, turn on a 5 px circle. The last point now stands out more than the first."
            ],
            "csv": [
              [
                "Day",
                "Books"
              ],
              [
                "Mon",
                8
              ],
              [
                "Tue",
                11
              ],
              [
                "Wed",
                14
              ],
              [
                "Thu",
                19
              ],
              [
                "Fri",
                ""
              ]
            ]
          },
          {
            "title": "Separate the circle from the line",
            "text": [
              "Enable **Marker stroke**. On a white background, choose white for **Stroke color**, 100% opacity and a width of 1.5 px. You can style the two ends separately. Diameter ranges from 0 to 40 px and stroke width from 0 to 10 px."
            ]
          },
          {
            "title": "Check the last date",
            "text": [
              "If a line has 14 on Wednesday, 19 on Thursday and a blank on Friday, the right marker appears at 19. On a stacked area chart, each marker sits on the upper edge of its layer."
            ],
            "note": "For dots at every date, use **Value labels → Marker (lines / areas)**. Turn on **End labels** separately."
          }
        ]
      },
      "related": [
        "ends",
        "labels",
        "shapes",
        "axes"
      ]
    },
    "ends": {
      "id": "ends",
      "ru": {
        "title": "Концевые подписи",
        "lead": "Напишите название ряда и значение прямо у края линии, чтобы читатель сразу увидел результат.",
        "sections": [
          {
            "title": "Что показать у конца линии",
            "text": [
              "Концевые подписи доступны у линейного, обоих ступенчатых графиков и площадной диаграммы с накоплением.",
              "В новой вкладке редактора выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**.",
              "Выберите **Диаграммы → Вид графика → Линейный график**. В разделе **Данные → Сопоставление полей** назначьте X — «День», Y — «Страницы». Оставьте **Ряд / серия (цвет)** пустым. Выберите **Текст → Сбросить тексты** и подтвердите сброс."
            ],
            "steps": [
              "Откройте справа **Концевые подписи**. Включите **Справа (конец линии)**. При необходимости включите и **Слева (начало линии)**.",
              "В группе **Содержание подписи** выберите **Подпись ряда** и **Подпись значения** вместе или по отдельности. Маркеры можно оставить выключенными.",
              "Настройте смещения названия и числа отдельно. В поле **По горизонтали** положительное число отодвигает текст от конца линии наружу. В поле **По вертикали** положительное число опускает текст."
            ],
            "csv": [
              [
                "День",
                "Страницы"
              ],
              [
                "Пн",
                15
              ],
              [
                "Вт",
                28
              ],
              [
                "Ср",
                47
              ],
              [
                "Чт",
                64
              ]
            ]
          },
          {
            "title": "Замените текст одного ряда",
            "text": [
              "Пусть последняя строка столбца «Страницы» содержит 64. Без поля ряда редактор подпишет линию «Страницы» и покажет 64."
            ],
            "steps": [
              "Если включены обе стороны, в списке **Конец линии** выберите правую.",
              "Введите «Прочитано» в **Свой текст ряда** и «64 стр.» в **Свой текст значения**. Число в таблице сохранится.",
              "Очистите поля, чтобы вернуть автоматические подписи. При нескольких рядах исправляйте исходные названия в таблице."
            ]
          },
          {
            "title": "Проверьте смысл числа",
            "text": [
              "У площадной диаграммы на конце слоя показана сумма до его верхней границы. У точки вне заданного диапазона оси подпись исчезает. Чтобы у новых значений автоматически появлялась единица измерения, добавьте суффикс в **Числовой формат → Настроить → Концевые значения**."
            ]
          }
        ]
      },
      "en": {
        "title": "End labels",
        "lead": "Put a series name and its value next to a line so readers can see the result at a glance.",
        "sections": [
          {
            "title": "Choose what to show",
            "text": [
              "End labels are available for lines, both step line charts and stacked areas.",
              "In a new editor tab, choose **Data journalist** and **Style template → Default**. Download the CSV for this example. Open it with **Data → Load CSV** and click **Apply**.",
              "Choose **Charts → Chart type → Line**. Under **Data → Field mapping**, set X to Day and Y to Pages. Leave **Series (color)** empty. Choose **Text → Reset text** and confirm."
            ],
            "steps": [
              "Open **End labels** on the right. Turn on **Right (line end)**. Optionally, enable **Left (line start)** too.",
              "Under **Label content**, enable **Series label** and **Value label** together or separately. Markers can stay off.",
              "Adjust the name and number offsets separately. A positive **Horizontal** offset moves text outward from either end. A positive **Vertical** offset moves it down."
            ],
            "csv": [
              [
                "Day",
                "Pages"
              ],
              [
                "Mon",
                15
              ],
              [
                "Tue",
                28
              ],
              [
                "Wed",
                47
              ],
              [
                "Thu",
                64
              ]
            ]
          },
          {
            "title": "Customize one series",
            "text": [
              "Suppose the final entry under “Pages” is 64. Without a series field, the editor labels the line “Pages” and shows 64."
            ],
            "steps": [
              "If both sides are enabled, pick the right end under **Line end**.",
              "Enter “Read” in **Custom series text** and “64 pages” in **Custom value text**. The number in the table stays the same.",
              "Clear the fields to restore automatic labels. For multiple series, edit the original names in the table."
            ]
          },
          {
            "title": "Check what the number means",
            "text": [
              "A stacked area end label shows the total up to the top of that layer. A point outside a manual axis range loses its label. To keep units with changing numbers, use **Number format → Settings for → End values**."
            ]
          }
        ]
      },
      "related": [
        "markers",
        "labels",
        "style",
        "format"
      ]
    },
    "legend": {
      "id": "legend",
      "ru": {
        "title": "Легенда",
        "lead": "Легенда объясняет, что означают разные цвета, значки или размеры кругов.",
        "sections": [
          {
            "title": "Свяжите цвета с данными",
            "text": [
              "Раздел **Легенда** справа доступен во всех ролях, когда диаграмме нужна легенда. В примере две линии показывают, сколько билетов купили ученики и взрослые.",
              "В новой вкладке редактора выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV к этому примеру. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**."
            ],
            "steps": [
              "Выберите **Диаграммы → Вид графика → Линейный график**. В разделе **Данные → Сопоставление полей** назначьте X — «День», Y — «Билеты». В поле **Ряд / серия (цвет)** выберите «Зрители». Выберите **Текст → Сбросить тексты** и подтвердите сброс. Справа откройте **Легенда**.",
              "Включите **Показывать легенду**. Найдите оба названия и проверьте, что цвет каждого значка совпадает с линией.",
              "Включите **Заголовок легенды** и введите «Кто купил билет». Кнопка **Вернуть имя столбца** восстановит «Зрители». Если выключить заголовок, обозначения останутся."
            ],
            "note": "Для одного ряда без групп обозначения цветов не нужны. У диаграмм с наложением и гантельных с двумя отдельными столбцами заголовок может объединять имена обоих столбцов.",
            "csv": [
              [
                "День",
                "Зрители",
                "Билеты"
              ],
              [
                "Пн",
                "Ученики",
                16
              ],
              [
                "Пн",
                "Взрослые",
                12
              ],
              [
                "Вт",
                "Ученики",
                24
              ],
              [
                "Вт",
                "Взрослые",
                18
              ],
              [
                "Ср",
                "Ученики",
                39
              ],
              [
                "Ср",
                "Взрослые",
                31
              ]
            ]
          },
          {
            "title": "Подберите значок",
            "table": [
              [
                "Настройка",
                "Результат"
              ],
              [
                "**Маркер в легенде**",
                "Для круга или квадрата **Высота маркера** задаёт диаметр или сторону. Для линии задайте длину и толщину. У гантельной диаграммы и диаграммы с наложением символы подбираются автоматически."
              ],
              [
                "**Между элементами**",
                "Промежуток между соседними значками с подписями. При 0 px дополнительного зазора нет."
              ],
              [
                "**Подпись у маркера**",
                "Текст выравнивается по верхнему краю, центру или низу значка."
              ]
            ]
          },
          {
            "title": "Объясните размер пузырьков",
            "text": [
              "У пузырьковой диаграммы включите **Легенда цветов** и **Легенда размеров** по отдельности. Для цветов нужен ряд. Для поля **Заголовок шкалы размеров** предусмотрены отдельный переключатель, текст и сброс."
            ],
            "bullets": [
              "В списке **Расположение легенд** выберите **Друг над другом** или **Горизонтально**. В поле **Между легендами** задайте расстояние, по умолчанию 20 px. При нехватке ширины легенды временно встанут одна под другой.",
              "В поле **Число кругов в легенде** задайте от 2 до 12. При одинаковых размерах останется один круг. Числа показывают минимум и максимум."
            ]
          },
          {
            "title": "Разместите подписи шкалы",
            "text": [
              "Для тепловой карты откройте блок **Легенда шкалы** и в поле **Ширина градиента** укажите от 40 до 800 px. В списке **Крайние значения шкалы** выберите **Под шкалой**, **Над шкалой** или **По бокам**. У пузырьков есть такой же отдельный выбор. Если сбоку для шкалы останется меньше 40 px, числа перейдут вниз."
            ]
          }
        ]
      },
      "en": {
        "title": "Legend",
        "lead": "A legend tells readers what colors, symbols or circle sizes mean.",
        "sections": [
          {
            "title": "Match colors to data",
            "text": [
              "All roles can open **Legend** on the right when the chart supports a legend. The two lines in this example show how many tickets students and adults bought.",
              "In a new editor tab, choose **Data journalist** and **Style template → Default**. Download the CSV for this example. Open it with **Data → Load CSV** and click **Apply**."
            ],
            "steps": [
              "Choose **Charts → Chart type → Line**. Under **Data → Field mapping**, set X to Day and Y to Tickets. Set **Series (color)** to Audience. Choose **Text → Reset text** and confirm. Open **Legend** on the right.",
              "Turn on **Show legend**. Find both names and check that each symbol matches the color of its line.",
              "Turn on **Legend title** and type “Who bought tickets”. **Reset to column name** brings back “Audience”. You can hide the title and keep the items."
            ],
            "note": "A single line without groups has no color key. For bullet and dumbbell charts using two separate columns, the title can combine both column names.",
            "csv": [
              [
                "Day",
                "Audience",
                "Tickets"
              ],
              [
                "Mon",
                "Students",
                16
              ],
              [
                "Mon",
                "Adults",
                12
              ],
              [
                "Tue",
                "Students",
                24
              ],
              [
                "Tue",
                "Adults",
                18
              ],
              [
                "Wed",
                "Students",
                39
              ],
              [
                "Wed",
                "Adults",
                31
              ]
            ]
          },
          {
            "title": "Choose a symbol",
            "table": [
              [
                "Setting",
                "Result"
              ],
              [
                "**Legend marker**",
                "For a circle or square, **Marker height** sets the diameter or side length. For a line, choose length and thickness. Bullet and dumbbell charts pick symbols automatically."
              ],
              [
                "**Item spacing**",
                "The gap between adjacent marker and label pairs. Zero removes the extra space."
              ],
              [
                "**Label alignment**",
                "Text aligns with the top, center or bottom of a marker."
              ]
            ]
          },
          {
            "title": "Explain bubble sizes",
            "text": [
              "On a bubble chart, switch **Color legend** and **Size legend** on separately. Color needs a series field. **Size legend title** has its own switch, text and reset button."
            ],
            "bullets": [
              "Under **Legend layout**, choose **Stacked** or **Horizontal**. Set **Gap between legends**, which starts at 20 px. If space runs short, the legends temporarily stack.",
              "Set **Circles in size legend** to a number from 2 to 12. Equal values produce one circle. The labels show the smallest and largest values."
            ]
          },
          {
            "title": "Place scale labels",
            "text": [
              "For a heatmap, open **Scale legend** and set **Gradient width** from 40 to 800 px. Under **Scale endpoint labels**, choose **Below the scale**, **Above the scale** or **On either side**. Bubble charts have a separate choice. If side labels leave less than 40 px for the scale, the labels move below it."
            ]
          }
        ]
      },
      "related": [
        "mapping",
        "colors",
        "scale",
        "style"
      ]
    },
    "barSimple": {
      "id": "barSimple",
      "ru": {
        "title": "Столбчатая",
        "lead": "Сравните по одному числу для каждой категории. Здесь видно, сколько поездок на велосипеде совершили в каждый день недели.",
        "sections": [
          {
            "title": "Что показывает высота",
            "text": [
              "Каждый столбец показывает поездки за один день. Найдите «Ср» внизу. Верхушка столбца чуть выше отметки 100. Значит, в среду было чуть больше ста поездок.",
              "В таблице можно узнать точное число — 102. Сравните с четвергом. Столбец выше, но на сколько поездок? По таблице получаем 148 − 102 = 46."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 7 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Столбчатая**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «День», для оси Y — «Поездки».",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Поездки за неделю»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Чтобы показать точные числа, включите **Подписи значений → Показывать**.",
              "Если сравниваете прирост и убыль, в разделе **Заливка и палитра** включите **Подсвечивать отрицательные значения**. Ноль сохранит обычный цвет.",
              "Оставьте одну строку на день. Дни должны идти от понедельника до воскресенья. У этого типа нет поля для цвета ряда."
            ]
          },
          {
            "title": "Подходит ли столбчатая диаграмма?",
            "bullets": [
              "Длинные названия налезают друг на друга? Перейдите к брусковой диаграмме.",
              "Если хотите показать по два числа за день, например поездки с двух станций, выберите вариант с группировкой."
            ],
            "note": "Если у вас есть отдельные измерения и нужно узнать, в какие интервалы попало больше всего значений, выберите гистограмму."
          }
        ]
      },
      "en": {
        "title": "Column",
        "lead": "Compare one number per category. Here each column shows how many bike rides people made that day.",
        "sections": [
          {
            "title": "What height tells you",
            "text": [
              "Each column shows rides for one day. Find Wed at the bottom. The column ends just above 100, so there were a little over a hundred rides on Wednesday.",
              "The table gives the exact count, 102. Thursday’s column is taller. How many more rides were there? The table gives us 148 − 102 = 46."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 7 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Column**. Open **Data → Field mapping**.",
              "Choose “Day” for the X axis and “Rides” for the Y axis.",
              "Choose **Text → Reset text** and confirm. Enter “Bike rides in one week” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Turn on **Value labels → Show** to display exact counts.",
              "For gains and losses, turn on **Fill and palette → Highlight negative values**. Zero keeps its usual color.",
              "Keep one row per day in order from Monday to Sunday. This chart has no series color field."
            ]
          },
          {
            "title": "Is a column chart right for you?",
            "bullets": [
              "Long names running into one another? Use a horizontal bar chart.",
              "For two numbers per day, such as rides from two stations, choose grouped columns."
            ],
            "note": "Use a histogram to see which intervals contain the most observations."
          }
        ]
      },
      "related": [
        "barhSimple",
        "bar",
        "histogram",
        "axes"
      ],
      "example": "barSimple"
    },
    "bar": {
      "id": "bar",
      "ru": {
        "title": "Столбчатая с группировкой",
        "lead": "Сравните, сколько книг выдавали два филиала библиотеки в одни и те же дни.",
        "sections": [
          {
            "title": "Что сравнить внутри группы",
            "text": [
              "Один день — одна категория. В ней два столбца, по одному на филиал. Числа одного филиала за все дни образуют ряд. У каждого ряда свой цвет.",
              "Сверьтесь с таблицей. В понедельник «Север» выдал 34 книги, а «Юг» — 28. Теперь проследите за цветом «Юга». Самый высокий столбец этого цвета приходится на пятницу."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 10 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Столбчатая с группировкой**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «День», для оси Y — «Книги». В поле **Ряд / серия (цвет)** выберите «Филиал».",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Книги из двух библиотек»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Выберите различимые цвета в разделе **Заливка и палитра**. Сверьте каждый цвет с названием филиала в легенде.",
              "Если столбцы перекрываются, уменьшите их ширину в разделе **Формы** или увеличьте ширину диаграммы.",
              "На каждый день нужны две строки, по одной на филиал. Если в вашей таблице каждый филиал занимает свой столбец, используйте **Данные → Таблица → В плоскую таблицу…**."
            ]
          },
          {
            "title": "Что делать, если сравнивать трудно?",
            "bullets": [
              "Оба столбца должны показывать один показатель. Число книг и число посетителей по высоте сравнивать нельзя.",
              "Если филиалов много, попробуйте сделать отдельный график для каждого с общей шкалой."
            ],
            "note": "Если важно увидеть, как несколько частей складываются в общий итог, выберите вариант с накоплением."
          }
        ]
      },
      "en": {
        "title": "Grouped column",
        "lead": "Compare the numbers of books borrowed from two library branches on the same days.",
        "sections": [
          {
            "title": "How to read a group",
            "text": [
              "One day is one category with two columns, one per branch. The counts for one branch across all days form a series. Each series has its own color.",
              "Check the table for exact values. On Monday North lent 34 books and South lent 28. Now follow the color for South. Its tallest column appears on Friday."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 10 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Grouped column**. Open **Data → Field mapping**.",
              "Choose “Day” for the X axis and “Books” for the Y axis. Set **Series (color)** to “Branch”.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Books borrowed from two libraries” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Choose distinct colors under **Fill and palette**. Match each color to its branch in the legend.",
              "If columns overlap, reduce their width under **Shapes** or make the chart wider.",
              "Use two rows per day, one for each branch. If you have a separate column per branch, use **Data → Table → Unpivot table…** first."
            ]
          },
          {
            "title": "What if the groups are hard to read?",
            "bullets": [
              "Use the same measure for both columns. Comparing books with visitors by height would be misleading.",
              "For many branches, try one chart per branch with a shared scale."
            ],
            "note": "To show how parts add up to a total, choose stacked columns."
          }
        ]
      },
      "related": [
        "barSimple",
        "barh",
        "barStack",
        "legend"
      ],
      "example": "bar"
    },
    "barStack": {
      "id": "barStack",
      "ru": {
        "title": "Столбчатая с накоплением",
        "lead": "Покажите, сколько билетов продал планетарий за каждый день и сколько среди них детских и взрослых.",
        "sections": [
          {
            "title": "Как разобрать столбец на части",
            "text": [
              "Сверьтесь с таблицей. Во вторник продали 25 детских и 15 взрослых билетов. Верх столбца находится на отметке 40, потому что 25 + 15 = 40. Цвет каждой части указан в легенде.",
              "Чтобы сравнить участки одного цвета, смотрите на расстояние от нижнего края участка до верхнего. Верхний край сам по себе учитывает и то, что лежит ниже."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 10 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Столбчатая с накоплением**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «День», для оси Y — «Продано». В поле **Ряд / серия (цвет)** выберите «Билет».",
              "В разделе **Ось Y** задайте **Шаг значений** 10. Тогда у сумм за вторник и среду будут свои отметки — 40 и 50.",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Билеты в планетарий»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Включите **Подписи значений** и попробуйте положение **По центру**. Внутри участков будут числа из таблицы.",
              "Для маленьких участков лучше оставить подписи на шкале и понятную легенду, чем накладывать числа друг на друга.",
              "Для каждого дня оставьте по строке на каждый вид билета. Удалите строку «Итого», если она есть. Иначе в столбец дважды попадут одни и те же билеты."
            ]
          },
          {
            "title": "Когда сумма имеет смысл?",
            "bullets": [
              "Складывайте значения в одинаковых единицах. Число билетов и выручку в рублях сложить нельзя.",
              "Для состава целого используйте части без пересечений и отрицательных значений."
            ],
            "note": "Для сравнения долей при разных итогах выберите нормированные столбцы. Для точного сравнения каждой части удобнее группировка."
          }
        ]
      },
      "en": {
        "title": "Stacked column",
        "lead": "Show daily ticket sales at a planetarium and how many tickets were for children and adults.",
        "sections": [
          {
            "title": "Read a column in layers",
            "text": [
              "Check the table for exact values. On Tuesday the planetarium sold 25 child tickets and 15 adult tickets. The column reaches 40 because 25 + 15 = 40. Use the legend to identify each part.",
              "Compare the distance from the bottom to the top of each colored section. The height of the top edge alone includes everything below that section."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 10 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Stacked column**. Open **Data → Field mapping**.",
              "Choose “Day” for the X axis and “Sold” for the Y axis. Set **Series (color)** to “Ticket”.",
              "Under **Y axis**, set **Value step** to 10. The totals for Tuesday and Wednesday now line up with the ticks at 40 and 50.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Planetarium tickets” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Enable **Value labels** and try the **Center** position. The numbers inside the sections come from your table.",
              "For tiny sections, keep the axis labels and a clear legend if numbers would overlap.",
              "Keep one row per ticket type for each day. Remove any total row or you will count the tickets twice."
            ]
          },
          {
            "title": "When is a total meaningful?",
            "bullets": [
              "Add values in the same unit. You cannot add a ticket count to the money earned.",
              "Use nonnegative parts that do not overlap when showing how a whole breaks down."
            ],
            "note": "Choose 100% stacked columns to compare shares when totals differ. Grouped columns make individual parts easier to compare precisely."
          }
        ]
      },
      "related": [
        "bar",
        "barStackNorm",
        "barhStack",
        "area"
      ],
      "example": "barStack"
    },
    "barStackNorm": {
      "id": "barStackNorm",
      "ru": {
        "title": "Столбчатая нормированная",
        "lead": "Сравните, какая доля учеников в каждом классе ходит в школу пешком, а какая приезжает на автобусе.",
        "sections": [
          {
            "title": "Почему высота везде одинаковая",
            "text": [
              "Сверьтесь с таблицей. Нормировать здесь значит разделить каждую часть на итог своего столбца. В 8B пешком пришли 16 человек из 32. Делим 16 на 32 и умножаем на 100. Получается 50 %. Остальную половину занимают те, кто приехал на автобусе.",
              "Одинаковая высота цветных участков означает одинаковую долю. Узнать численность группы по такой диаграмме нельзя."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 8 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Столбчатая нормированная**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Класс», для оси Y — «Ученики». В поле **Ряд / серия (цвет)** выберите «Способ».",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Как добирались до школы». В поле **Заголовок оси Y** напишите «Доля учеников»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Включите **Подписи значений** и выберите **По центру**, чтобы читать проценты внутри столбца.",
              "Чтобы увидеть на шкале половину класса, в разделе **Ось Y** в поле **Шаг, п. п.** введите 25. На шкале появится отметка 50 %.",
              "Запишите число учеников для каждого способа. Не включайте итог класса в список способов. Проверьте, что в таблице по две строки на класс. Vizdata рассчитает доли."
            ]
          },
          {
            "title": "Как проверить доли",
            "bullets": [
              "Проверьте, что итог положительный и все части не меньше нуля. На ноль делить нельзя.",
              "Если пропустить одну часть, остальные займут её место. Если каждый мог выбрать несколько вариантов, укажите, что вы считаете долю от числа ответов, а не от числа людей."
            ],
            "note": "Чтобы сравнить ещё и число людей в группах, используйте обычные столбцы с накоплением."
          }
        ]
      },
      "en": {
        "title": "100% stacked column",
        "lead": "Compare the shares of students who walk to school or take the bus in each class.",
        "sections": [
          {
            "title": "Why every column has the same height",
            "text": [
              "Check the table for exact values. Each part is divided by its own column total. In 8B, 16 out of 32 students walked. Divide 16 by 32 and multiply by 100 to get 50%. The other half took the bus.",
              "Equal section heights mean equal shares. You cannot read the size of a group from the column height."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 8 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **100% stacked column**. Open **Data → Field mapping**.",
              "Choose “Class” for the X axis and “Students” for the Y axis. Set **Series (color)** to “Mode”.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Travel to school” as the title. Set **Y axis title** to “Share of students”."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Enable **Value labels** and choose **Center** to read percentages inside each column.",
              "To mark half of each class, open **Y axis** and set **Step, percentage points** to 25. The scale will include 50%.",
              "Enter the headcount for each travel mode. Leave out class totals. Check for two rows per class. Vizdata calculates the shares."
            ]
          },
          {
            "title": "Check the shares",
            "bullets": [
              "Use a positive total and parts of zero or more. You cannot divide by zero.",
              "Leaving out one part inflates the others. If people can choose several answers, make it clear that you are counting shares of responses."
            ],
            "note": "Choose regular stacked columns to compare group sizes as well."
          }
        ]
      },
      "related": [
        "barStack",
        "barhStackNorm",
        "bar",
        "format"
      ],
      "example": "barStackNorm"
    },
    "bullet": {
      "id": "bullet",
      "ru": {
        "title": "Столбчатая с наложением (Bullet)",
        "lead": "Сравните план сбора макулатуры с тем, сколько килограммов удалось собрать за каждую неделю.",
        "sections": [
          {
            "title": "Как узнать, выполнен ли план",
            "text": [
              "Широкая полоса показывает план, узкая поверх неё — результат. Сверьте цвета с легендой. Если узкая полоса выше широкой, план перевыполнен.",
              "Сверьтесь с таблицей. В первую неделю широкая полоса дошла до 40 кг, а узкая — до 32 кг. Разница между их вершинами показывает, сколько не хватило. Из 40 вычитаем 32 и получаем 8 кг."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 4 строки данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Столбчатая с наложением (Bullet)**. Откройте **Данные → Сопоставление полей**.",
              "В поле **Где находятся ряды** выберите **В отдельных столбцах**. Для оси X укажите «Неделя».",
              "Первым рядом назначьте «План», вторым — «Собрали». Порядок определяет, какой цвет получит каждый ряд.",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Сбор макулатуры, кг». Название оси Y «План / Собрали» появится автоматически."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Откройте **Формы → Ширина полос**. Попробуйте 60 % для плана и 30 % для результата. Эти проценты задают ширину полосы в пределах категории.",
              "Более узкая полоса всегда на переднем плане. Подберите контрастные цвета в разделе **Заливка и палитра**.",
              "Для другой таблицы, где оба числа записаны в одном столбце на разных строках, выберите **В одном столбце**. В поле **Ось Y / значение** укажите вес макулатуры в килограммах. В поле **Столбец с названиями рядов** укажите, где записаны названия двух рядов."
            ]
          },
          {
            "title": "Почему видна одна полоса?",
            "bullets": [
              "Проверьте, есть ли оба числа. При пропуске Vizdata рисует оставшееся значение.",
              "Убедитесь, что ширина и цвет рядов различаются. Одинаковые полосы могут полностью закрыть друг друга."
            ],
            "note": "Если важнее отыскать самый большой разрыв между двумя результатами, попробуйте вертикальную гантельную диаграмму."
          }
        ]
      },
      "en": {
        "title": "Vertical bullet",
        "lead": "Compare the weekly target for collecting paper with the amount collected in kilograms.",
        "sections": [
          {
            "title": "Did the team reach its target?",
            "text": [
              "The wide bar shows the target and the narrow bar in front shows the result. Check the colors in the legend. When the narrow bar extends higher, the team beat its target.",
              "Check the table for exact values. In week 1 the wide bar reaches 40 kg and the narrow bar reaches 32 kg. The gap between their tops shows the shortfall. Subtract 32 from 40 to get 8 kg."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 4 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Vertical bullet**. Open **Data → Field mapping**.",
              "Set **Series location** to **In separate columns**. Set X to Week.",
              "Set **First series** to Target and **Second series** to Collected. The order determines which color each series gets.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Paper collected, kg” as the title. Vizdata labels the Y axis “Target / Collected” automatically."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Open **Shapes → Bar widths**. Try 60% for the target and 30% for the result. These percentages set the width within each category.",
              "The thinner bar is always in front. Choose contrasting colors in **Fill and palette**.",
              "For other tables where both numbers share a column on different rows, choose **In one column**. Choose the weight of paper in kilograms for **Y axis / value** and the field containing the two series names for **Series name column**."
            ]
          },
          {
            "title": "Why can I see only one bar?",
            "bullets": [
              "Check that you have both numbers. If one is missing, Vizdata draws the remaining value.",
              "Check that the series differ in width and color. Identical bars can hide each other completely."
            ],
            "note": "Try a vertical dumbbell chart to find the biggest gap between two results."
          }
        ]
      },
      "related": [
        "bulletH",
        "dumbbell",
        "bar",
        "shapes"
      ],
      "example": "bullet"
    },
    "barhSimple": {
      "id": "barhSimple",
      "ru": {
        "title": "Брусковая",
        "lead": "Сравните число заявок в мастерские. Названия остаются слева, где даже длинное имя удобно читать.",
        "sections": [
          {
            "title": "Где искать самое большое значение",
            "text": [
              "Найдите самый длинный брусок. Он показывает, в какую мастерскую подали больше всего заявок. У «Гончарного дела» брусок заканчивается на отметке 24, у «Переплёта книг» чуть правее 16. В таблице можно проверить точное число заявок на переплёт книг. Их 17.",
              "Здесь мастерские расположены по убыванию числа заявок. Чтобы узнать место мастерской, достаточно найти её название и посчитать строки сверху."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 5 строк данных. Нажмите **Применить**. Мастерские уже идут по убыванию заявок.",
              "В разделе **Диаграммы → Вид графика** выберите **Брусковая**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Заявки», для оси Y — «Мастерская».",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Записи в мастерские»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Оставьте ноль на числовой шкале. Если спрятать начало брусков, разница между ними покажется больше, чем в таблице.",
              "Для подписей на концах брусков откройте **Подписи значений**, включите **Показывать** и попробуйте **У вершины снаружи**. Если места мало, выберите **У вершины внутри**."
            ]
          },
          {
            "title": "Почему отсутствует выбор ряда?",
            "bullets": [
              "У этого типа один брусок на категорию. Для нескольких брусков рядом выберите группировку.",
              "Для длинного списка с близкими значениями попробуйте горизонтальную леденцовую диаграмму. Там легче разглядеть положение каждой точки."
            ],
            "note": "Если захочется сравнить число заявок по дням недели, попробуйте вертикальные столбцы. Время удобно читать слева направо."
          }
        ]
      },
      "en": {
        "title": "Bar",
        "lead": "Compare workshop sign-ups. The names stay on the left, with room for longer labels.",
        "sections": [
          {
            "title": "Find the largest value",
            "text": [
              "The longest bar shows which workshop had the most sign-ups. Pottery ends at 24 and Bookbinding ends just past 16. Check the table for the exact number of Bookbinding sign-ups. There were 17.",
              "The workshops are sorted by sign-ups, highest first. To find a workshop’s rank, count the rows from the top."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 5 data rows. Click **Apply**. The workshops are already sorted by sign-ups, highest first.",
              "Under **Charts → Chart type**, choose **Bar**. Open **Data → Field mapping**.",
              "Choose “Sign-ups” for the X axis and “Workshop” for the Y axis.",
              "Choose **Text → Reset text** and confirm. Enter “Workshop registrations” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Keep zero on the numeric scale. Cutting it off exaggerates differences in length.",
              "Under **Value labels**, enable **Show** and try **Outside the end**. If space is tight, try **Inside the end**."
            ]
          },
          {
            "title": "Why is the series selector missing?",
            "bullets": [
              "This chart has one bar per category. Choose grouped bars for several values per category.",
              "For many close values, try a horizontal lollipop chart. Individual dots can be easier to locate."
            ],
            "note": "To compare sign-ups by weekday, try vertical columns. Time is easy to follow from left to right."
          }
        ]
      },
      "related": [
        "barSimple",
        "barh",
        "lollipopH",
        "axes"
      ],
      "example": "barhSimple"
    },
    "barh": {
      "id": "barh",
      "ru": {
        "title": "Брусковая с группировкой",
        "lead": "Сравните число посещений каждого кружка в марте и апреле.",
        "sections": [
          {
            "title": "Как читать строки",
            "text": [
              "Рядом с названием кружка расположены два бруска. Каждый цвет соответствует одному месяцу. Все значения марта образуют один ряд, значения апреля — другой. Бруски начинаются от нуля.",
              "Сверьтесь с таблицей. Например, у шахматного кружка 35 посещений в марте и 43 в апреле. Второй брусок длиннее на 8 посещений. Затем сравните бруски одного цвета у разных кружков."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 8 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Брусковая с группировкой**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Визиты», для оси Y — «Кружок». В поле **Ряд / серия (цвет)** выберите «Месяц».",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Посещения кружков»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "В разделе **Заливка и палитра** задайте хорошо различимые цвета рядов.",
              "Если подписи соседних брусков касаются друг друга, увеличьте высоту диаграммы. Для нескольких длинных списков попробуйте фасеты с общей шкалой.",
              "На каждую пару «кружок и месяц» нужна отдельная строка. Если у вас два столбца «Март» и «Апрель», сначала выберите **В плоскую таблицу…**."
            ]
          },
          {
            "title": "Как избежать неверного вывода",
            "bullets": [
              "Одни и те же ребята могли прийти несколько раз. Сравнивайте число визитов, а не число разных участников.",
              "Если за месяц нет записей, проверьте, вели ли подсчёт. Пропущенное наблюдение не равно нулю."
            ],
            "note": "Для сравнения разницы между мартом и апрелем попробуйте горизонтальную гантельную диаграмму."
          }
        ]
      },
      "en": {
        "title": "Grouped bar",
        "lead": "Compare visits to each club in March and April.",
        "sections": [
          {
            "title": "Read the rows",
            "text": [
              "Two bars sit next to each club name. Each color identifies one month. All the March values form one series and all the April values form another. The bars start at zero.",
              "Check the table for exact values. For example, Chess had 35 visits in March and 43 in April. Its second bar is longer by 8 visits. Then compare bars of the same color across clubs."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 8 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Grouped bar**. Open **Data → Field mapping**.",
              "Choose “Visits” for the X axis and “Club” for the Y axis. Set **Series (color)** to “Month”.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Club visits” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Give the series distinct colors in **Fill and palette**.",
              "Increase the chart height if labels on neighboring bars touch. For several long lists, try small multiples with a shared scale.",
              "Use a separate row for each combination of club and month. If March and April have separate columns, use **Unpivot table…** first."
            ]
          },
          {
            "title": "Avoid a misleading comparison",
            "bullets": [
              "The same person can visit several times. A visit count cannot tell you how many different people attended.",
              "If a month has no entries, check whether anyone counted the visits. A missing count is different from zero."
            ],
            "note": "Try a horizontal dumbbell chart to highlight the difference between March and April."
          }
        ]
      },
      "related": [
        "bar",
        "barhSimple",
        "dumbbellH",
        "facets"
      ],
      "example": "barh"
    },
    "barhStack": {
      "id": "barhStack",
      "ru": {
        "title": "Брусковая с накоплением",
        "lead": "Узнайте, сколько времени каждая группа потратила на спектакль и как это время разделилось между подготовкой и репетициями.",
        "sections": [
          {
            "title": "Где итог, а где вклад",
            "text": [
              "Найдите слева группу «Свет». Участки двух цветов показывают часы подготовки и репетиций. Правый край всего бруска находится между отметками 12 и 14.",
              "Сверьте длины участков с таблицей. У группы «Свет» на подготовку ушло 7 часов, а на репетиции 6. Вместе это 13 часов."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 8 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Брусковая с накоплением**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Часы», для оси Y — «Группа». В поле **Ряд / серия (цвет)** выберите «Работа».",
              "В разделе **Ось X** задайте **Шаг значений** 2. Деления через два часа помогут сравнить продолжительность работ.",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Подготовка спектакля, ч»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Откройте **Подписи значений** и попробуйте **По центру**. Проверьте, помещаются ли числа в коротких участках.",
              "В разделе **Заливка и палитра** подберите цвета, которые различимы и на соседних участках, и в легенде.",
              "Для каждой группы оставьте по строке на каждый вид работы. Не добавляйте общий итог третьей строкой, иначе число часов удвоится."
            ]
          },
          {
            "title": "Как проверить итог",
            "bullets": [
              "По таблице у группы «Звук» на подготовку ушло 6 часов, на репетиции — 5. Всего 11 часов. Правый край бруска находится посередине между отметками 10 и 12.",
              "Проверьте единицы. Если кто-то записал время в минутах, переведите его в часы до построения."
            ],
            "note": "Для сравнения долей времени в разных группах выберите нормированную брусковую диаграмму."
          }
        ]
      },
      "en": {
        "title": "Stacked bar",
        "lead": "See how much time each team spent on the play and how it split that time between setup and rehearsal.",
        "sections": [
          {
            "title": "Find the total and the parts",
            "text": [
              "Find Lighting on the left. The two colors show hours of setup and rehearsal. The right edge of the whole bar lies between 12 and 14.",
              "Check the two lengths against the table. Lighting spent 7 hours on setup and 6 on rehearsal, for a total of 13 hours."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 8 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Stacked bar**. Open **Data → Field mapping**.",
              "Choose “Hours” for the X axis and “Team” for the Y axis. Set **Series (color)** to “Task”.",
              "Under **X axis**, set **Value step** to 2. Ticks two hours apart make it easier to compare the time spent on each task.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Preparing a play, hours” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Open **Value labels** and try **Center**. Check that numbers fit inside short sections.",
              "Use **Fill and palette** to select colors that stand out from each other in adjacent sections and in the legend.",
              "Keep one row per task for each team. A third row for the total would double the hours."
            ]
          },
          {
            "title": "Verify a total",
            "bullets": [
              "The table shows 6 hours of setup and 5 hours of rehearsal for Sound. The total is 11 hours, halfway between 10 and 12 on the scale.",
              "Check the units. Convert any times in minutes to hours before plotting."
            ],
            "note": "Choose a 100% stacked bar chart to compare shares of time across teams."
          }
        ]
      },
      "related": [
        "barhStackNorm",
        "barStack",
        "barh",
        "legend"
      ],
      "example": "barhStack"
    },
    "barhStackNorm": {
      "id": "barhStackNorm",
      "ru": {
        "title": "Брусковая нормированная",
        "lead": "Сравните доли заказов в зале и с собой в разные смены школьного кафе.",
        "sections": [
          {
            "title": "Как читать проценты",
            "text": [
              "Сверьтесь с таблицей. Каждый брусок занимает всю шкалу от 0 до 100 %. Днём было 75 заказов, из них 45 в зале. Делим 45 на 75 и умножаем на 100. Получаем 60 %.",
              "Участок может начинаться не с нуля. Например, между отметками 40 и 100 % он занимает 100 − 40 = 60 % бруска. Доля и количество заказов измеряются по-разному."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 6 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Брусковая нормированная**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Заказы», для оси Y — «Смена». В поле **Ряд / серия (цвет)** выберите «Способ».",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Заказы в школьном кафе». В поле **Заголовок оси X** напишите «Доля заказов»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Включите **Подписи значений** и выберите **По центру**. Если из-за округления сумма вышла чуть больше или меньше 100 %, проверьте исходные количества.",
              "На оси X задавайте шаг в процентных пунктах. Шаг 25 разделит шкалу на четверти.",
              "Каждая смена занимает две строки. В одной записаны заказы в зале, в другой — с собой. Не включайте в расчёт строку с суммой."
            ]
          },
          {
            "title": "Что входит в 100 %?",
            "bullets": [
              "Каждый заказ должен попасть только в одну группу. Проверьте, что заказы в зале и с собой вместе дают итог смены.",
              "Если в смену не было заказов, напишите об этом отдельно. На ноль делить нельзя."
            ],
            "note": "Чтобы показать ещё и количество заказов за смену, выберите бруски с обычным накоплением."
          }
        ]
      },
      "en": {
        "title": "100% stacked bar",
        "lead": "Compare the shares of eat-in and takeaway orders on each school café shift.",
        "sections": [
          {
            "title": "Read the percentages",
            "text": [
              "Check the table for exact values. Each bar spans the full scale from 0 to 100%. At midday, 45 of 75 orders were eaten in. Divide 45 by 75 and multiply by 100 to get 60%.",
              "A section may start away from zero. For instance, a section spanning 40% to 100% takes up 100 − 40 = 60% of the bar. A percentage tells you the share, while a count tells you how many orders there were."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 6 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **100% stacked bar**. Open **Data → Field mapping**.",
              "Choose “Orders” for the X axis and “Shift” for the Y axis. Set **Series (color)** to “Order type”.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Orders at the school café” as the title. Set **X axis title** to “Share of orders”."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Turn on **Value labels** and choose **Center**. If rounding leaves the sum just above or below 100%, check the original counts.",
              "Set the X axis step in percentage points. A step of 25 divides the scale into quarters.",
              "Use two rows for each shift, one for eat-in and one for takeaway orders. Leave out any total row."
            ]
          },
          {
            "title": "What counts towards 100%?",
            "bullets": [
              "Each order must belong to just one group. Check that eat-in and takeaway counts add up to the shift total.",
              "Mention shifts without orders separately. You cannot divide by zero."
            ],
            "note": "Use regular stacked bars to show the number of orders per shift as well."
          }
        ]
      },
      "related": [
        "barhStack",
        "barStackNorm",
        "barh",
        "labels"
      ],
      "example": "barhStackNorm"
    },
    "bulletH": {
      "id": "bulletH",
      "ru": {
        "title": "Брусковая с наложением (Bullet)",
        "lead": "Сопоставьте план посадки деревьев с тем, сколько саженцев каждого вида появилось в школьном саду.",
        "sections": [
          {
            "title": "Что выступает за край",
            "text": [
              "В каждой строке широкий брусок показывает план посадки, узкий — результат. Сравните их правые концы. Если узкий выступает за широкий, деревьев посадили больше, чем хотели.",
              "Сверьтесь с таблицей. У лип широкий брусок доходит до 32, а узкий — до 28. До цели не хватило четырёх саженцев. Если оба бруска заканчиваются на одной отметке, план выполнен точно."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 4 строки данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Брусковая с наложением (Bullet)**. Откройте **Данные → Сопоставление полей**.",
              "В поле **Где находятся ряды** выберите **В отдельных столбцах**. Для оси Y укажите «Дерево».",
              "Первым рядом назначьте «План», вторым — «Посадили». Порядок определяет, какой цвет получит каждый ряд.",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Саженцы для школьного сада». Название оси X «План / Посадили» появится автоматически."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "В разделе **Формы → Ширина полос** выберите толщину двух брусков в пикселях или процентах от места, выделенного строке. Тонкий брусок рисуется поверх толстого.",
              "Чтобы поменять значения на переднем и заднем плане, нажмите слева **Поменять ряды местами** и проверьте легенду.",
              "Для другой таблицы, где оба числа записаны в одном столбце на разных строках, выберите **В одном столбце**. В поле **Ось X / значение** укажите количество. В поле **Столбец с названиями рядов** укажите, где записаны названия двух рядов."
            ]
          },
          {
            "title": "Что проверить перед публикацией",
            "bullets": [
              "Для каждого вида деревьев нужно одно число на ряд. Если сажали несколько дней, сложите числа по дням и сравните с планом за тот же период.",
              "Если в таблице больше двух рядов, на графике и в легенде остаются только выбранные два. Остальные строки сохраняются в таблице."
            ],
            "note": "Когда на одном уровне нужно сравнить сразу три или четыре результата, выберите бруски с группировкой."
          }
        ]
      },
      "en": {
        "title": "Horizontal bullet",
        "lead": "Compare the planting target with the number of saplings planted for each kind of tree in the school garden.",
        "sections": [
          {
            "title": "Which bar extends farther?",
            "text": [
              "In each row, the wide bar shows the planting target and the narrow bar shows the result. Compare their right ends. If the narrow bar extends beyond the wide one, the team planted more trees than planned.",
              "Check the table for exact values. For linden trees the wide bar reaches 32 and the narrow one reaches 28. The team fell short by four saplings. If the ends line up, the team met its target exactly."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 4 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Horizontal bullet**. Open **Data → Field mapping**.",
              "Set **Series location** to **In separate columns**. Set Y to Tree.",
              "Set **First series** to Target and **Second series** to Planted. The order determines which color each series gets.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Saplings for the school garden” as the title. Vizdata labels the X axis “Target / Planted” automatically."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "In **Shapes → Bar widths**, set the thickness of each bar in pixels or as a percentage of the space for that row. The thinner bar appears in front.",
              "To exchange the values in front and behind, click **Swap series** on the left and check the legend.",
              "For other tables where both numbers share a column on different rows, choose **In one column**. Choose the count for **X axis / value** and the field containing the two series names for **Series name column**."
            ]
          },
          {
            "title": "Before sharing",
            "bullets": [
              "Use one number per series for each kind of tree. If planting took several days, add daily counts and compare that sum with the target for the same period.",
              "With more than two series, only the selected pair appears on the chart and in the legend. The full table stays intact."
            ],
            "note": "Choose grouped bars to compare three or four results at once."
          }
        ]
      },
      "related": [
        "bullet",
        "dumbbellH",
        "barh",
        "colors"
      ],
      "example": "bulletH"
    },
    "dumbbellH": {
      "id": "dumbbellH",
      "ru": {
        "title": "Гантельная горизонтальная",
        "lead": "Найдите маршрут до школы, на котором время в пути изменилось сильнее всего.",
        "sections": [
          {
            "title": "Как читать две точки",
            "text": [
              "В каждой строке одна точка показывает, сколько минут занимала дорога раньше, а вторая — сколько занимает теперь. Проверьте по легенде, какой цвет соответствует каждому замеру. Чем правее точка, тем дольше путь.",
              "Сверьтесь с таблицей. Длина отрезка показывает величину разницы. У парка было 26 минут, стало 18. Точка «После» левее точки «До», значит путь сократился на 8 минут."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 4 строки данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Гантельная горизонтальная**. Откройте **Данные → Сопоставление полей**.",
              "В поле **Где находятся ряды** выберите **В отдельных столбцах**. Для оси Y укажите «Маршрут».",
              "Первым рядом назначьте «До», вторым — «После». Порядок определяет, какой цвет получит каждый ряд.",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Дорога до школы, мин». Название оси X «До / После» появится автоматически."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "В разделе **Формы** откройте **Второй ряд → Форма точки** и попробуйте **Штрих**. Он будет вертикальным. Оставьте для первого ряда круг. Так их можно различить даже без цвета.",
              "В блоке **Связующая линия** выберите **Цвет линии → По максимуму в паре**. Тогда линия примет цвет более долгой поездки в каждой строке.",
              "Для другой таблицы, где оба числа записаны в одном столбце на разных строках, выберите **В одном столбце**. В поле **Ось X / значение** укажите время в минутах. В поле **Столбец с названиями рядов** укажите, где записаны названия двух рядов."
            ]
          },
          {
            "title": "Куда делся отрезок?",
            "bullets": [
              "При равных значениях точки совпадут. Точка второго ряда окажется сверху. Сверьте оба числа с таблицей.",
              "Если один замер пропущен, останется одна точка без соединителя. Не считайте пропуск нулевым временем."
            ],
            "note": "Если вы замеряли время каждый день и хотите проследить изменения от дня ко дню, выберите линейный график."
          }
        ]
      },
      "en": {
        "title": "Horizontal dumbbell",
        "lead": "Find the route to school where travel time changed most.",
        "sections": [
          {
            "title": "Read the two dots",
            "text": [
              "In each row one dot shows the earlier travel time and the other shows the current time. Use the legend to identify the two colors. Farther right means a longer trip.",
              "Check the table for exact values. The connector shows the size of the difference. On the Park route the time changed from 26 to 18 minutes. The After dot lies left of Before, so the trip got 8 minutes shorter."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 4 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Horizontal dumbbell**. Open **Data → Field mapping**.",
              "Set **Series location** to **In separate columns**. Set Y to Route.",
              "Set **First series** to Before and **Second series** to After. The order determines which color each series gets.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Travel time to school, min” as the title. Vizdata labels the X axis “Before / After” automatically."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "In **Shapes**, open **Second series → Point shape** and try **Tick**. It will be vertical. Leave a circle for the first series so readers can tell them apart without color.",
              "Under **Connector**, choose **Line color → Higher value in each pair**. Each line will take the color of the longer journey in its row.",
              "For other tables where both numbers share a column on different rows, choose **In one column**. Choose travel time in minutes for **X axis / value** and the field containing the two series names for **Series name column**."
            ]
          },
          {
            "title": "Where did the connector go?",
            "bullets": [
              "Equal values put both dots in one place. The second dot is on top. Check the two numbers in the table.",
              "If a reading is missing, a single dot remains without a connector. A missing time does not mean zero."
            ],
            "note": "If you measured travel times every day and want to follow daily changes, choose a line chart."
          }
        ]
      },
      "related": [
        "dumbbell",
        "bulletH",
        "barh",
        "shapes"
      ],
      "example": "dumbbellH"
    },
    "dumbbell": {
      "id": "dumbbell",
      "ru": {
        "title": "Гантельная вертикальная",
        "lead": "Сравните температуру в теплице утром и в полдень каждого дня.",
        "sections": [
          {
            "title": "Как заметить рост и спад",
            "text": [
              "У каждого названия внизу есть пара точек над ним. Чем выше точка, тем больше число. Длина соединяющего отрезка показывает, на сколько единиц различаются два измерения.",
              "Сверьтесь с таблицей. В понедельник утром было 14 °C, а в полдень 20 °C. Разница составила 6 °C. Между этими замерами показаний нет. По отрезку нельзя узнать, какой была температура за час до полудня."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 5 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Гантельная вертикальная**. Откройте **Данные → Сопоставление полей**.",
              "В поле **Где находятся ряды** выберите **В отдельных столбцах**. Для оси X укажите «День».",
              "Первым рядом назначьте «Утро», вторым — «Полдень». Порядок определяет, какой цвет получит каждый ряд.",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Температура в теплице, °C». Название оси Y «Утро / Полдень» появится автоматически."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Откройте **Формы → Первый ряд → Форма точки**. Для утра выберите **Штрих**. На этом графике он горизонтальный. Для полудня оставьте **Круг**.",
              "Если линия отвлекает от точек, уменьшите её толщину или непрозрачность в блоке **Связующая линия**.",
              "Для другой таблицы, где оба числа записаны в одном столбце на разных строках, выберите **В одном столбце**. В поле **Ось Y / значение** укажите температуру в градусах Цельсия. В поле **Столбец с названиями рядов** укажите, где записаны названия двух рядов."
            ]
          },
          {
            "title": "Что проверить в таблице",
            "bullets": [
              "Оба замера должны относиться к одному и тому же дню. Проверьте, что при сортировке утренние и дневные числа остались в своих строках.",
              "При повторе значения одного ряда в одной категории редактор укажет на ошибку. Проверьте, не попала ли одна строка в таблицу дважды."
            ],
            "note": "Если сравниваете теплицы с длинными названиями, вместо дней укажите названия теплиц и выберите горизонтальную гантельную диаграмму."
          }
        ]
      },
      "en": {
        "title": "Vertical dumbbell",
        "lead": "Compare morning and noon temperatures in a greenhouse for each day.",
        "sections": [
          {
            "title": "Spot increases and decreases",
            "text": [
              "Look above each name at the bottom to find a pair of dots. A higher dot means a larger value. The vertical distance between them measures the difference in the units on the axis.",
              "Check the table for exact values. On Monday morning the temperature was 14 °C. At noon it was 20 °C. The difference was 6 °C. There are no readings between those times, so the connector cannot tell you the temperature an hour before noon."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 5 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Vertical dumbbell**. Open **Data → Field mapping**.",
              "Set **Series location** to **In separate columns**. Set X to Day.",
              "Set **First series** to Morning and **Second series** to Noon. The order determines which color each series gets.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Greenhouse temperature, °C” as the title. Vizdata labels the Y axis “Morning / Noon” automatically."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Open **Shapes → First series → Point shape**. Choose **Tick** for the morning reading. It runs horizontally. Leave **Circle** for noon.",
              "If the line distracts from the dots, lower its thickness or opacity under **Connector**.",
              "For other tables where both numbers share a column on different rows, choose **In one column**. Choose the temperature in degrees Celsius for **Y axis / value** and the field containing the two series names for **Series name column**."
            ]
          },
          {
            "title": "Check the table",
            "bullets": [
              "Both readings should belong to the same day. Check that sorting kept the morning and noon values in their original pairs.",
              "Vizdata warns you when a series has more than one value in a category. Check for duplicate rows."
            ],
            "note": "To compare greenhouses with long names, replace weekdays with greenhouse names and choose a horizontal dumbbell chart."
          }
        ]
      },
      "related": [
        "dumbbellH",
        "bullet",
        "line",
        "labels"
      ],
      "example": "dumbbell"
    },
    "lollipopH": {
      "id": "lollipopH",
      "ru": {
        "title": "Леденцовая горизонтальная",
        "lead": "Сравните баллы команд за викторину по положению точек в рейтинге.",
        "sections": [
          {
            "title": "Что означают ножка и головка",
            "text": [
              "Линия от нуля называется ножкой, метка на её конце — головкой. Число показывает центр метки. Чем правее центр, тем больше значение. Край большого круга может выходить за нужную отметку.",
              "Сверьтесь с таблицей. У «Волны» 39 баллов, у «Искры» 35. Точка «Волны» правее на четыре балла. Для поиска ближайших соперников сравнивайте соседние строки рейтинга."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 6 строк данных. Нажмите **Применить**. Сохраните порядок команд в файле.",
              "В разделе **Диаграммы → Вид графика** выберите **Леденцовая горизонтальная**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Баллы», для оси Y — «Команда».",
              "Оставьте поле **Ряд / серия (цвет)** пустым.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Баллы за викторину»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Откройте **Формы → Форма головки**. Попробуйте **Штрих**. Вместо кружка появится короткая вертикальная черта.",
              "В разделе **Заливка и палитра** проверьте переключатель **Подсвечивать отрицательные значения**. При включённой подсветке у отрицательных значений меняется цвет и ножки, и головки."
            ]
          },
          {
            "title": "Почему исчезла ножка?",
            "bullets": [
              "У нулевого значения ножка не имеет длины. Точка лежит на нуле.",
              "Если пропали все ножки, проверьте **Формы → Толщина ножки**. При 0 пикселей остаются головки."
            ],
            "note": "Для двух результатов, которые нужно соединить друг с другом, выберите горизонтальную гантельную диаграмму."
          }
        ]
      },
      "en": {
        "title": "Lollipop horizontal",
        "lead": "Compare quiz teams by the positions of their dots in the ranking.",
        "sections": [
          {
            "title": "Read the stem and the head",
            "text": [
              "The line from zero is the stem. The mark at the end is the head. Read the value at the center of the mark. Farther right means a higher value. The edge of a large circle can extend past its value.",
              "Check the table for exact values. Wave has 39 points and Spark has 35. Wave’s dot sits four points farther right. Compare neighboring rows in the ranking to spot close rivals."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 6 data rows. Click **Apply**. Keep the teams in their original order.",
              "Under **Charts → Chart type**, choose **Lollipop horizontal**. Open **Data → Field mapping**.",
              "Choose “Points” for the X axis and “Team” for the Y axis.",
              "Leave **Series (color)** empty.",
              "Choose **Text → Reset text** and confirm. Enter “Quiz scores” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Open **Shapes → Head shape** and try **Tick**. A short vertical line replaces the circle.",
              "Check **Highlight negative values** under **Fill and palette**. When enabled, the negative color overrides the series color on both the stem and the head for negative values."
            ]
          },
          {
            "title": "Why is a stem missing?",
            "bullets": [
              "At zero the stem has no length. The dot sits on zero.",
              "If all stems are missing, check **Shapes → Stem width**. At 0 pixels only heads remain."
            ],
            "note": "Choose a horizontal dumbbell chart to connect two results directly to each other."
          }
        ]
      },
      "related": [
        "barhSimple",
        "lollipop",
        "dumbbellH",
        "colors"
      ],
      "example": "lollipopH"
    },
    "lollipop": {
      "id": "lollipop",
      "ru": {
        "title": "Леденцовая вертикальная",
        "lead": "Посмотрите, в какие дни запас мячей увеличился, а в какие уменьшился.",
        "sections": [
          {
            "title": "Как отличить пополнение от убыли",
            "text": [
              "У каждого дня линия идёт от нуля к точке. Значение над нулём означает пополнение, под нулём — убыль. Самая высокая точка приходится на пятницу. В этот день запас вырос на восемь мячей.",
              "Эти числа показывают изменения. Чтобы узнать запас к концу недели, к числу мячей в начале недели нужно прибавить все изменения с учётом знака. Начальное количество в файле не указано."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 7 строк данных. Нажмите **Применить**. Сохраните знаки минус и порядок дней.",
              "В разделе **Диаграммы → Вид графика** выберите **Леденцовая вертикальная**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «День», для оси Y — «Изменение».",
              "Оставьте поле **Ряд / серия (цвет)** пустым.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Изменение запаса мячей»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Чтобы соседние круги не касались друг друга, уменьшите **Диаметр окружности** в разделе **Формы**.",
              "Для более точного чтения высоты выберите **Форма головки → Штрих**. Штрих будет горизонтальным. При ширине 100 % он займёт всё место категории или одного ряда в группе."
            ]
          },
          {
            "title": "Не потерялись ли значения?",
            "bullets": [
              "Если видны только ножки без кругов, задайте диаметр больше нуля.",
              "Если важно сравнить отклонения от нуля, оставьте видимой нулевую отметку и проверьте цвет отрицательных значений."
            ],
            "note": "Для непрерывных изменений во времени выберите линейный график. Для длинных названий подойдёт горизонтальная леденцовая диаграмма."
          }
        ]
      },
      "en": {
        "title": "Lollipop vertical",
        "lead": "See which days the number of balls in storage increased or decreased.",
        "sections": [
          {
            "title": "Tell gains from losses",
            "text": [
              "For each day a stem runs from zero to a dot. Above zero means a gain, below zero means a loss. The highest dot falls on Friday. The stock grew by eight balls that day.",
              "The numbers show changes. To find the stock at the end of the week, add all seven signed changes to the starting stock. The file does not give that starting count."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 7 data rows. Click **Apply**. Keep the minus signs and the order of the days.",
              "Under **Charts → Chart type**, choose **Lollipop vertical**. Open **Data → Field mapping**.",
              "Choose “Day” for the X axis and “Change” for the Y axis.",
              "Leave **Series (color)** empty.",
              "Choose **Text → Reset text** and confirm. Enter “Change in ball inventory” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Under **Shapes**, reduce **Head diameter** if neighboring circles touch.",
              "For a sharper reading of height, choose **Head shape → Tick**. The tick runs horizontally. At 100% width, it spans the space for one category or one series in a group."
            ]
          },
          {
            "title": "Can you see every value?",
            "bullets": [
              "If stems appear without circles, set the diameter above zero.",
              "To compare deviations from zero, keep the zero mark visible and check the color used for negative values."
            ],
            "note": "Choose a line chart for continuous change over time. Try a horizontal lollipop chart for long names."
          }
        ]
      },
      "related": [
        "barSimple",
        "lollipopH",
        "point",
        "shapes"
      ],
      "example": "lollipop"
    },
    "line": {
      "id": "line",
      "ru": {
        "title": "Линейный график",
        "lead": "Проследите, как менялась высота побега по неделям, и найдите участки быстрого и медленного роста.",
        "sections": [
          {
            "title": "Что можно узнать по наклону",
            "text": [
              "Читайте график слева направо. Идущий вверх отрезок показывает рост, вниз — снижение. Горизонтальный отрезок соединяет одинаковые значения.",
              "Сверьтесь с таблицей. Между второй и третьей неделями побег вырос с 4 до 5 см, всего на сантиметр. В начале и конце недели есть замеры. По линии между ними нельзя узнать, сколько сантиметров прибавилось за каждый день."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 7 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Линейный график**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Неделя», для оси Y — «Высота».",
              "Оставьте поле **Ряд / серия (цвет)** пустым.",
              "В разделе **Ось X** задайте минимум 0,5, максимум 7,5 и шаг значений 1. По краям останется место для маркеров.",
              "Включите **Подписи значений → Маркер (линии / области)**. Точки показывают, где были замеры.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Рост побега, см»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Измените настройку **Формы → Толщина линий** так, чтобы соседние линии можно было различить.",
              "Откройте раздел **Концевые подписи**, чтобы показать названия линий у последних точек. Если линий слишком много, разнесите их по фасетам с общей шкалой."
            ]
          },
          {
            "title": "Что делать с пропущенным измерением",
            "bullets": [
              "Оставьте номер недели в таблице, а ячейку высоты — пустой. В разделе **Данные → Пропуски в линии** выберите **Разрывать линию**. Если удалить всю строку, соседние недели могут соединиться.",
              "Вариант **Соединять соседние точки** проводит линию через пропуск. Упомяните пропуск в примечании. Ноль оставляйте только для настоящего нулевого измерения."
            ],
            "note": "Если величина менялась только по команде и сохранялась до следующей команды, выберите ступенчатый график."
          }
        ]
      },
      "en": {
        "title": "Line",
        "lead": "Follow a plant’s height week by week and spot periods of faster and slower growth.",
        "sections": [
          {
            "title": "What the slope tells you",
            "text": [
              "Read from left to right. An upward segment shows an increase and a downward segment shows a decrease. A horizontal segment connects equal readings.",
              "Check the table for exact values. Between weeks 2 and 3 the shoot grew from 4 to 5 cm, a gain of just one centimeter. We have measurements at both ends of that week. The line between them cannot tell us how much it grew on each day."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 7 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Line**. Open **Data → Field mapping**.",
              "Choose “Week” for the X axis and “Height” for the Y axis.",
              "Leave **Series (color)** empty.",
              "Under **X axis**, set **Minimum** to 0.5, **Maximum** to 7.5 and **Value step** to 1. This leaves room for markers at both ends.",
              "Turn on **Value labels → Marker (lines / areas)** to mark the recorded observations.",
              "Choose **Text → Reset text** and confirm. Enter “Shoot height, cm” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "In **Shapes**, adjust **Line width** until you can tell neighboring lines apart.",
              "Use **End labels** to identify lines at their last points. If there are too many lines, try small multiples with a shared scale."
            ]
          },
          {
            "title": "Handle missing measurements",
            "bullets": [
              "Keep the week in the table and leave the height blank. Choose **Data → Missing line values → Break the line**. Removing the entire row may connect neighboring weeks.",
              "**Connect adjacent points** draws through a gap. Mention that gap in a note. Enter zero only for an actual reading of zero."
            ],
            "note": "If a value changes only when someone adjusts a setting and stays there until the next adjustment, choose a step line."
          }
        ]
      },
      "related": [
        "lineStepBefore",
        "lineStepAfter",
        "area",
        "ends"
      ],
      "example": "line"
    },
    "lineStepBefore": {
      "id": "lineStepBefore",
      "ru": {
        "title": "Ступенчатый график (до значения)",
        "lead": "Покажите мощность лампы за каждый час, если время в таблице отмечает конец этого часа.",
        "sections": [
          {
            "title": "Почему ступень идёт влево",
            "text": [
              "Рассмотрим промежуток с 9 до 14 часов. Найдите время на оси X. Уровень в строке с таким временем идёт влево от этой отметки до предыдущей. Уровень измеряется в ваттах. Чем выше ступень, тем больше мощность.",
              "В строке с отметкой 12 записано 30 Вт. Между 11 и 12 лампа работала на мощности 30 Вт. У отметки 13 стоит то же число, поэтому в полдень скачка нет."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 6 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Ступенчатый график (до значения)**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Конец часа», для оси Y — «Мощность».",
              "Оставьте поле **Ряд / серия (цвет)** пустым.",
              "В разделе **Ось X** задайте минимум 8,5, максимум 14,5 и шаг значений 1. По краям останется место для маркеров.",
              "В разделе **Ось Y** задайте **Максимум** 50. Тогда ступень на уровне 40 Вт и её маркеры будут видны целиком.",
              "Включите **Подписи значений → Маркер (линии / области)**. Точки показывают, где были замеры.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Мощность лампы, Вт»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "В разделе **Концевые маркеры** выделите крайние измерения, чтобы видны были границы наблюдения."
            ]
          },
          {
            "title": "Как проверить направление",
            "bullets": [
              "Выберите два соседних момента с разными уровнями. Между ними должно стоять число из более поздней строки.",
              "Без предыдущей отметки неизвестно, сколько длился первый уровень. Проверьте, есть ли в таблице время начала наблюдений."
            ],
            "note": "Если в журнал сразу записывают новый режим в момент включения, нужен график «после значения»."
          }
        ]
      },
      "en": {
        "title": "Step line (before)",
        "lead": "Show the lamp power for each hour when the table records the end of that hour.",
        "sections": [
          {
            "title": "Why the step extends left",
            "text": [
              "Look at the interval from 9 to 14 on the chart. Find a time on the X axis. The level in the row for that time extends left to the previous time. The unit is watts. A higher step means more power.",
              "The entry at 12 says 30 W. From 11 to 12 the lamp ran at 30 W. The entry at 13 gives the same number, so there is no jump at noon."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 6 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Step line (before)**. Open **Data → Field mapping**.",
              "Choose “Hour ending” for the X axis and “Power” for the Y axis.",
              "Leave **Series (color)** empty.",
              "Under **X axis**, set **Minimum** to 8.5, **Maximum** to 14.5 and **Value step** to 1. This leaves room for markers at both ends.",
              "Under **Y axis**, set **Maximum** to 50 so the step at 40 W and its markers are fully visible.",
              "Turn on **Value labels → Marker (lines / areas)** to mark the recorded observations.",
              "Choose **Text → Reset text** and confirm. Enter “Lamp power, W” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Use **End markers** to distinguish the first and last readings."
            ]
          },
          {
            "title": "Check the direction",
            "bullets": [
              "Pick two neighboring times with different levels. The step between them should use the value in the later row.",
              "The first level has no known duration without an earlier time. Check whether your table includes the start of the observation."
            ],
            "note": "If the log records a new setting when it starts, choose Step line (after)."
          }
        ]
      },
      "related": [
        "lineStepAfter",
        "line",
        "format",
        "markers"
      ],
      "example": "lineStepBefore"
    },
    "lineStepAfter": {
      "id": "lineStepAfter",
      "ru": {
        "title": "Ступенчатый график (после значения)",
        "lead": "Узнайте, сколько велосипедов можно взять напрокат в течение каждого часа после обновления счётчика.",
        "sections": [
          {
            "title": "Почему ступень идёт вправо",
            "text": [
              "Каждая запись задаёт уровень от указанного момента до следующего изменения. Горизонтальный участок справа от точки показывает, как долго действовало значение. Вертикальный участок означает резкую смену уровня.",
              "Сверьтесь с таблицей. В 9 часов было 18 свободных велосипедов. До 10 часов уровень остаётся на отметке 18, а в 10 опускается до 13. Значит, свободных велосипедов стало на пять меньше."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 6 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Ступенчатый график (после значения)**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Час», для оси Y — «Свободно».",
              "Оставьте поле **Ряд / серия (цвет)** пустым.",
              "В разделе **Ось X** задайте минимум 8,5, максимум 14,5 и шаг значений 1. По краям останется место для маркеров.",
              "Включите **Подписи значений → Маркер (линии / области)**. Точки показывают, где были замеры.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Свободные велосипеды»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Настройте **Формы → Толщина линий**, чтобы различать короткие ступени.",
              "Используйте **Концевые подписи**, чтобы показать начальный и конечный уровни без чисел у каждого поворота.",
              "В файле последняя запись относится к 14 часам. Если вы знаете, как долго оставались свободны 14 велосипедов, добавьте время конца наблюдения с тем же числом."
            ]
          },
          {
            "title": "Сверьте один промежуток",
            "bullets": [
              "Посмотрите в середину любого промежутка. Уровень берётся из строки с более ранним временем.",
              "Если в журнале нет данных за часть дня, не продлевайте старый уровень наугад. Добавьте отметку с пустым значением и выберите **Пропуски в линии → Разрывать линию**."
            ],
            "note": "Если отметка показывает, когда число перестало действовать, выберите вариант «до значения». Для плавных изменений лучше обычная линия."
          }
        ]
      },
      "en": {
        "title": "Step line (after)",
        "lead": "See how many bikes are available in each hour after the counter updates.",
        "sections": [
          {
            "title": "Why the step extends right",
            "text": [
              "Each entry sets the level from that time until the next change. The horizontal segment to the right of a point shows how long its value lasted. The vertical segment shows a sudden change.",
              "Check the table for exact values. At 9 there were 18 bikes available. The step stays at 18 until 10, when it drops to 13. That means five fewer bikes are available."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 6 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Step line (after)**. Open **Data → Field mapping**.",
              "Choose “Hour” for the X axis and “Available” for the Y axis.",
              "Leave **Series (color)** empty.",
              "Under **X axis**, set **Minimum** to 8.5, **Maximum** to 14.5 and **Value step** to 1. This leaves room for markers at both ends.",
              "Turn on **Value labels → Marker (lines / areas)** to mark the recorded observations.",
              "Choose **Text → Reset text** and confirm. Enter “Available bikes” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Adjust **Shapes → Line width** so that short steps are easy to see.",
              "Use **End labels** to show the first and last levels without labeling every turn.",
              "The last reading is at 14. If you know how long the count stayed at 14 bikes, add the end time with the same count."
            ]
          },
          {
            "title": "Verify one interval",
            "bullets": [
              "Look halfway between two times. The level should come from the earlier row.",
              "If part of the day is unknown, avoid extending the previous level by guesswork. Insert a time with an empty value and select **Missing line values → Break the line**."
            ],
            "note": "If the time marks the end of the period, choose Step line (before). For gradual changes, use a regular line."
          }
        ]
      },
      "related": [
        "lineStepBefore",
        "line",
        "ends",
        "axes"
      ],
      "example": "lineStepAfter"
    },
    "area": {
      "id": "area",
      "ru": {
        "title": "Площадная с накоплением",
        "lead": "Проследите, как менялось число читателей в двух залах библиотеки и в каждом по отдельности.",
        "sections": [
          {
            "title": "Как читать слои",
            "text": [
              "Сверьтесь с таблицей. В первую неделю в синем зале было 40 читателей, в зелёном — 25. Верхняя граница всей области на этой неделе показывает 65 человек. Толщина слоя по вертикали показывает число читателей одного зала.",
              "Если верхняя граница слоя поднялась, это ещё не значит, что в этом зале стало больше читателей. Возможно, стал толще слой под ним. Сравните расстояние между двумя границами одного цвета."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 12 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Площадная с накоплением**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Неделя», для оси Y — «Читатели». В поле **Ряд / серия (цвет)** выберите «Зал».",
              "В разделе **Заливка и палитра → Цвета рядов** выберите **Свои цвета**. Откройте список цветов рядов и введите для зала «Синий» код `#4167C1`, для зала «Зелёный» — `#2C9070`.",
              "В разделе **Ось X** задайте **Минимум** 1. Так график начнётся с первой недели наблюдений.",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Читатели двух залов»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "В разделе **Заливка и палитра** подберите цвета, границы между которыми хорошо видны.",
              "В разделе **Формы** проверьте настройки **Толщина линий** и **Прозрачность области**. Слишком толстая граница способна закрыть тонкий слой.",
              "Для каждой недели нужны две строки, по одной на зал. Уберите строки с суммами. Проверьте, что недели идут от 1 до 6."
            ]
          },
          {
            "title": "Можно ли складывать эти данные?",
            "bullets": [
              "Складывайте только неотрицательные величины. Проверьте, что за неделю каждого читателя учли один раз и только в одном зале.",
              "Отличайте ноль от пропуска. Если за неделю посетителей не посчитали, сообщите об этом в примечании."
            ],
            "note": "Чтобы сравнить рост посещаемости каждого зала отдельно, выберите линии. Для сравнения долей по неделям подойдут нормированные столбцы."
          }
        ]
      },
      "en": {
        "title": "Stacked area",
        "lead": "Follow the total readership of two library rooms and the contribution of each room.",
        "sections": [
          {
            "title": "Read the layers",
            "text": [
              "Check the table for exact values. In week 1 the Blue room had 40 readers and the Green room had 25. The top edge marks 65 people that week. The vertical thickness of each layer gives the number in that room.",
              "A rising upper edge does not always mean that a room gained readers. The layer below may have grown thicker. Compare the distance between the two edges of the same color."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 12 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Stacked area**. Open **Data → Field mapping**.",
              "Choose “Week” for the X axis and “Readers” for the Y axis. Set **Series (color)** to “Room”.",
              "Under **Fill and palette → Series colors**, select **Custom colors**. Expand the series colors and enter `#4167C1` for Blue and `#2C9070` for Green.",
              "Under **X axis**, set **Minimum** to 1 so the chart starts at the first week of observations.",
              "Under **Legend**, set **Marker height** to 8 pixels.",
              "Choose **Text → Reset text** and confirm. Enter “Readers in two rooms” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "Use **Fill and palette** to choose colors with clear boundaries.",
              "Check **Line width** and **Area opacity** in **Shapes**. A thick boundary can hide a thin layer.",
              "Use two rows per week, one per room. Remove total rows and check that weeks run from 1 to 6."
            ]
          },
          {
            "title": "Can these values be added?",
            "bullets": [
              "Use nonnegative amounts for parts of a whole. Check that each reader was counted just once per week and in one room only.",
              "Distinguish a count of zero from a missing count. If the library did not count readers one week, mention that in a note."
            ],
            "note": "Choose lines to compare changes in each room separately. Use 100% stacked columns to compare weekly shares."
          }
        ]
      },
      "related": [
        "line",
        "barStack",
        "barStackNorm",
        "legend"
      ],
      "example": "area"
    },
    "point": {
      "id": "point",
      "ru": {
        "title": "Точечная",
        "lead": "Сопоставьте время тренировки и число попаданий из 12 бросков для каждого игрока.",
        "sections": [
          {
            "title": "Как расшифровать одну точку",
            "text": [
              "Сверьтесь с таблицей. Одна точка — один игрок. От центра точки опустите взгляд к горизонтальной оси, чтобы узнать время тренировки. Посмотрите на вертикальную шкалу, чтобы узнать число попаданий. Например, после 15 минут тренировки один игрок попал 7 раз из 12.",
              "Облако точек в целом поднимается слева направо. В этой группе игроки, которые тренировались дольше, обычно попадали чаще. Есть и исключения. Например, после 27 минут тренировки у игрока было 10 попаданий, а после 31 минуты у другого — 8."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 12 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Точечная**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Минуты», для оси Y — «Попадания».",
              "Оставьте поля **Ряд / серия (цвет)** и **Подпись точки (имя)** пустыми.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Тренировки и попадания»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Чтобы прочитать координаты, включите **Подписи значений → Показывать**, затем **Значение X** и **Значение Y**. Если добавите в таблицу имена игроков, для них есть настройка **Имя точки**.",
              "В разделе **Формы** уменьшите **Диаметр точки**, когда соседние круги перекрываются. Для нескольких точек можно включить **Проекции на оси**, чтобы легче считывать координаты.",
              "Чтобы посмотреть на те же пары чисел с другой стороны, нажмите **Поменять оси X и Y**. Повторное нажатие вернёт исходные оси."
            ]
          },
          {
            "title": "Какие выводы допустимы?",
            "bullets": [
              "Совпавшие точки могут скрывать друг друга. Сверьте число наблюдений с таблицей.",
              "Даже заметная связь не доказывает причину. Игроки могли отличаться по опыту ещё до тренировки."
            ],
            "note": "Если добавите третий показатель, например число тренировок за месяц, попробуйте пузырьковую диаграмму. Для результатов по датам выберите линию."
          }
        ]
      },
      "en": {
        "title": "Scatter",
        "lead": "Compare practice time and hits out of 12 shots for each player.",
        "sections": [
          {
            "title": "Read a single dot",
            "text": [
              "Check the table for exact values. Each point represents one player. Look down to the horizontal axis for practice time and across to the vertical axis for the number of hits. One player practised for 15 minutes and scored 7 hits out of 12.",
              "The dots tend to rise from left to right. In this group players who practised longer tended to score more hits. There are exceptions. One player scored 10 after 27 minutes, another scored 8 after 31 minutes."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 12 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Scatter**. Open **Data → Field mapping**.",
              "Choose “Minutes” for the X axis and “Hits” for the Y axis.",
              "Leave **Series (color)** and **Point label (name)** empty.",
              "Choose **Text → Reset text** and confirm. Enter “Practice and shots on target” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "To see coordinates, turn on **Value labels → Show**, then **X value** and **Y value**. If you add player names to the table, you can show **Point name** as well.",
              "In **Shapes**, reduce **Point diameter** if neighboring circles overlap. For a few points, try **Axis projections** to help readers locate the coordinates.",
              "Use **Swap X and Y axes** to see the same pairs from a different angle. Click again to restore the original axes."
            ]
          },
          {
            "title": "What can you conclude?",
            "bullets": [
              "Overlapping dots can hide each other. Check the number of observations in the table.",
              "Even a strong relationship cannot prove cause. Players could have had different levels of experience before practice."
            ],
            "note": "Try a bubble chart for a third measure, such as practice sessions per month. Choose a line for results over time."
          }
        ]
      },
      "related": [
        "bubble",
        "line",
        "projection",
        "labels"
      ],
      "example": "point"
    },
    "bubble": {
      "id": "bubble",
      "ru": {
        "title": "Пузырьковая",
        "lead": "Сравните длительность фильма, оценку и число зрителей на каждом показе в школьном кинотеатре.",
        "sections": [
          {
            "title": "Что показывает размер",
            "text": [
              "Один круг — один показ. Положение центра по горизонтали показывает длительность в минутах, по вертикали — оценку из 10. Число зрителей задаёт площадь круга.",
              "Сверьтесь с таблицей. На 25-минутный фильм пришло 30 человек, на 75-минутный — 60. Площадь второго круга вдвое больше. Диаметр, то есть расстояние от края до края через центр, удвоится только при увеличении площади в четыре раза."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 480 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 6 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Пузырьковая**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «Минуты», для оси Y — «Оценка». В поле **Размер (площадь круга)** выберите «Зрители».",
              "Оставьте поля **Ряд / серия (цвет)** и **Подпись точки (имя)** пустыми.",
              "Чтобы крайние круги поместились целиком, задайте **Максимум** 90 для оси X и 12 для оси Y. На оси Y установите **Шаг значений** 2.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Показы школьного кинотеатра»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "В разделе **Формы** уменьшите **Макс. диаметр круга**, если круги перекрываются. Для точных чисел включите **Подписи значений → Показывать** и **Значение размера**.",
              "Проверьте **Легенда → Легенда размеров**. Можно выбрать от 2 до 12 кругов. Числа стоят у крайних размеров. Для одинаковых значений останется один круг. Шкала размеров общая для всех фасетов."
            ]
          },
          {
            "title": "Почему кругов меньше, чем строк?",
            "bullets": [
              "Vizdata пропускает строки без одной из координат и строки с пустым, нулевым или отрицательным размером. Проверьте предупреждение редактора.",
              "У двух объектов могут совпасть координаты. Тогда меньший круг окажется поверх большего."
            ],
            "note": "Если размеры часто равны нулю или нужно точно сравнить близкие значения, покажите третий показатель на отдельной диаграмме, а для первых двух выберите точечную."
          }
        ]
      },
      "en": {
        "title": "Bubble",
        "lead": "Compare running time, rating and audience size for each school cinema screening.",
        "sections": [
          {
            "title": "What the size means",
            "text": [
              "Each circle stands for a screening. Its horizontal position shows minutes and its vertical position gives a rating out of 10. The area represents audience size.",
              "Check the table for exact values. The 25-minute film had 30 viewers and the 75-minute film had 60. The second circle has twice the area. Its diameter, the distance across the circle through the center, would only double if its area quadrupled."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 480 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 6 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Bubble**. Open **Data → Field mapping**.",
              "Choose “Minutes” for the X axis and “Rating” for the Y axis. Set **Size (circle area)** to “Viewers”.",
              "Leave **Series (color)** and **Point label (name)** empty.",
              "To keep the outer circles fully visible, set **Maximum** to 90 for the X axis and 12 for the Y axis. Set **Value step** to 2 for the Y axis.",
              "Choose **Text → Reset text** and confirm. Enter “School cinema screenings” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "If bubbles overlap, reduce **Max. circle diameter** in **Shapes**. For exact counts, turn on **Value labels → Show** and **Size value**.",
              "Check **Legend → Size legend**. You can select 2 to 12 circles. Only the smallest and largest sizes have numbers. Equal values give a single circle. All small multiples share one size scale."
            ]
          },
          {
            "title": "Why are there fewer circles than rows?",
            "bullets": [
              "Vizdata skips rows with a missing coordinate or a blank, zero or negative size. Check the editor warning.",
              "Two items can share the same coordinates. The smaller circle then appears over the larger one."
            ],
            "note": "If sizes are often zero or close values need precise comparison, put the third measure on a separate chart and use a scatter chart for the first two."
          }
        ]
      },
      "related": [
        "point",
        "legend",
        "shapes",
        "facets"
      ],
      "example": "bubble"
    },
    "heatmap": {
      "id": "heatmap",
      "ru": {
        "title": "Тепловая карта",
        "lead": "Найдите дни и время суток, когда в читальный зал приходило больше всего посетителей.",
        "sections": [
          {
            "title": "Как читать клетку",
            "text": [
              "Внизу подписаны дни недели, слева — время суток. Найдите «Пн» и «День». По цвету ячейки можно примерно оценить число посещений. В таблице указано точное число, 17.",
              "Сначала изучите легенду. Здесь фиолетовый означает мало посещений, жёлтый — много. Дневная строка светлее утренней и вечерней. При другой цветовой схеме самым большим числам могут соответствовать тёмные оттенки."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 15 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Тепловая карта**. Откройте **Данные → Сопоставление полей**.",
              "Для оси X выберите «День», для оси Y — «Время». В поле **Значение (цвет)** выберите «Визиты».",
              "В разделе **Цветовая шкала** оставьте схему Viridis. В разделе **Формы → Зазор между ячейками** укажите 2 пикселя.",
              "На панели справа выключите **Зона построения → Рамка**. Промежутки между ячейками уже отделяют строки и столбцы.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Посещения читального зала»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "В разделе **Цветовая шкала** выберите цветовую схему с постепенным переходом от светлого к тёмному. Для отклонений выше и ниже нуля попробуйте **Свой градиент** с отдельным цветом у нуля.",
              "В разделе **Формы** настройте **Зазор между ячейками**. При небольшом числе клеток включите **Подписи значений** и проверьте контраст чисел на разных оттенках.",
              "Нужна одна строка на каждую пару «день недели и время суток». Если дни записаны в отдельных столбцах, используйте **Данные → Таблица → В плоскую таблицу…**."
            ]
          },
          {
            "title": "Когда цвет вводит в заблуждение",
            "bullets": [
              "Если наблюдения нет, не подставляйте ноль. Пустое место и измеренный ноль означают разные вещи. Укажите смысл пустых клеток в примечании.",
              "При сравнении двух карт проверьте, что одному оттенку соответствует одно и то же число на обеих шкалах."
            ],
            "note": "Чтобы точно сравнить близкие значения за одно время суток, выберите брусковую диаграмму."
          }
        ]
      },
      "en": {
        "title": "Heatmap",
        "lead": "Find the busiest weekdays and times of day in the reading room.",
        "sections": [
          {
            "title": "Read a cell",
            "text": [
              "Weekdays run along the bottom and times of day down the left. Find Mon and Midday. The color gives a rough idea of the number of visits. The table gives the exact count of 17.",
              "Check the legend first. Here purple means fewer visits and yellow means more. The midday row is lighter than the morning and evening rows. In other color schemes darker shades may represent higher values."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 15 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Heatmap**. Open **Data → Field mapping**.",
              "Choose “Day” for the X axis and “Period” for the Y axis. Set **Value (color)** to “Visits”.",
              "Under **Color scale**, keep the Viridis scheme. Under **Shapes → Cell gap**, enter 2 pixels.",
              "In the right panel, turn off **Plot area → Border**. The gaps between cells already separate the rows and columns.",
              "Choose **Text → Reset text** and confirm. Enter “Reading room visits” as the title."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "In **Color scale**, choose a scheme that gradually changes from light to dark. For deviations above and below zero, try a **Custom gradient** with a separate color at zero.",
              "Adjust **Cell gap** under **Shapes**. For a small number of cells, turn on **Value labels**. Check that the numbers are readable against every shade.",
              "Use one row per weekday and time of day. If weekdays have separate columns, use **Data → Table → Unpivot table…** first."
            ]
          },
          {
            "title": "When color can mislead",
            "bullets": [
              "Keep missing observations separate from measured zeros. Explain any empty cells in a note.",
              "When comparing two maps, check that the same shade stands for the same number on both scales."
            ],
            "note": "Use a bar chart to compare similar values for one time of day more precisely."
          }
        ]
      },
      "related": [
        "scale",
        "labels",
        "csv",
        "barh"
      ],
      "example": "heatmap"
    },
    "histogram": {
      "id": "histogram",
      "ru": {
        "title": "Гистограмма",
        "lead": "Посмотрите, как часто встречалось разное время ожидания автобуса в 18 замерах.",
        "sections": [
          {
            "title": "Что такое интервал",
            "text": [
              "Одно наблюдение — это один замер. Интервал — участок числовой шкалы, например от 5 до 10 минут. Редактор сам считает, сколько замеров попало в каждый интервал.",
              "При равных интервалах самый высокий столбец показывает самый частый диапазон. Он не сообщает, какое отдельное значение встречалось чаще других."
            ]
          },
          {
            "title": "Как повторить пример",
            "text": [
              "Скачайте CSV к этой диаграмме. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей."
            ],
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. В таблице 18 строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Гистограмма**. Откройте **Данные → Сопоставление полей**.",
              "В поле **Столбец с наблюдениями** выберите «Минуты». Сохраните обе пятёрки. Это два разных замера по пять минут.",
              "В списке **Как задать интервалы** выберите **Вручную**. В поле **Границы интервалов** введите 0, 5, 10, 15 и 20, по одному числу на строку. Оставьте **Учитывать ширину при расчёте высоты** выключенным. Получится 4 интервала.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Ожидание автобуса, мин». В поле **Заголовок оси Y** напишите «Число замеров»."
            ]
          },
          {
            "title": "Дополнительные настройки",
            "text": [
              "Диаграмма из примера готова. Для других данных могут пригодиться следующие настройки."
            ],
            "bullets": [
              "Чтобы столбцы соприкасались, в разделе **Формы** задайте **Зазор между столбиками** равным 0 пикселей.",
              "Для сравнения нескольких маршрутов используйте **Фасеты**. Границы интервалов будут одинаковыми. Оставьте общую шкалу Y для сравнения количества замеров.",
              "Попробуйте **По количеству**. По умолчанию отрезок от наименьшего до наибольшего значения делится на 10 равных частей. Если все числа одинаковые, получится один интервал.",
              "Вариант **По ширине** ставит границы на числах, кратных выбранному шагу. При шаге 5 эта таблица даёт границы 0, 5, 10, 15 и 20 минут."
            ]
          },
          {
            "title": "Как посчитать пограничное значение",
            "bullets": [
              "При границах 0, 5, 10, 15 и 20 ровно 5 минут относится ко второму интервалу. Последний интервал включает и правую границу, значит 20 минут попадает в четвёртый интервал.",
              "Сверьте число пропусков и значений за пределами границ. Сумма частот должна совпасть с числом учтённых замеров.",
              "Если зададите интервалы разной ширины, включите **Учитывать ширину при расчёте высоты**. Тогда для 7 замеров в интервале от 5 до 10 минут высота равна 7 ÷ 5 = 1,4 замера на минуту. Число замеров показывает площадь столбца."
            ],
            "note": "Если в таблице уже записано количество по каждой группе, выберите столбчатую диаграмму. Иначе редактор примет готовые количества за отдельные замеры."
          }
        ]
      },
      "en": {
        "title": "Histogram",
        "lead": "See how often different bus waiting times occurred in 18 readings.",
        "sections": [
          {
            "title": "What is a bin?",
            "text": [
              "One observation is one reading. A bin is a range on a numeric scale, such as 5 to 10 minutes. Vizdata counts how many readings fall in each bin.",
              "With equal bin widths, the tallest column shows the most common range. It cannot tell you which exact value occurred most often."
            ]
          },
          {
            "title": "Recreate the example",
            "text": [
              "Download the CSV for this chart. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels."
            ],
            "steps": [
              "Choose **Data → Load CSV** and open the file. The table has 18 data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Histogram**. Open **Data → Field mapping**.",
              "Set **Observation column** to “Minutes”. Keep both readings of 5 minutes. Each is a separate wait.",
              "In **Define bins**, choose **Manually**. Under **Bin edges**, enter 0, 5, 10, 15 and 20 on separate lines. Leave **Adjust height for bin width** off. You should see 4 bins.",
              "Choose **Text → Reset text** and confirm. Enter “Bus waiting time, min” as the title. Set **Y axis title** to “Waits”."
            ]
          },
          {
            "title": "Optional adjustments",
            "text": [
              "The example is complete. These options may help with other data."
            ],
            "bullets": [
              "For columns that touch, set **Shapes → Gap between columns** to 0 pixels.",
              "Use **Small multiples** to compare bus routes. The bins stay the same across charts. Keep a shared Y scale to compare counts.",
              "Try **By number of bins**. By default, the range from the smallest to the largest value is split into 10 equal parts. Identical values give one bin.",
              "**By bin width** places edges at multiples of the step. With these readings, a step of 5 gives edges at 0, 5, 10, 15 and 20 minutes."
            ]
          },
          {
            "title": "Which bin gets a boundary value?",
            "bullets": [
              "With edges at 0, 5, 10, 15 and 20, a wait of exactly 5 minutes belongs to the second bin. The last bin includes its right edge, so 20 minutes goes in the fourth bin.",
              "Check the number of missing readings and values outside the edges. The counts across bins should add up to the number of included observations.",
              "For unequal bin widths, enable **Adjust height for bin width**. For 7 waits in the 5 to 10 minute bin the height becomes 7 ÷ 5 = 1.4 readings per minute. Column area now represents the count."
            ],
            "note": "If your table already gives the count for each group, choose a column chart. A histogram would treat those counts as individual readings."
          }
        ]
      },
      "related": [
        "barSimple",
        "facets",
        "axes",
        "format"
      ],
      "example": "histogram"
    },
    "lesson": {
      "id": "lesson",
      "reading": "https://clauswilke.com/dataviz/visualizing-amounts.html",
      "related": [
        "interface",
        "csv",
        "mapping",
        "export"
      ],
      "example": "lesson-01",
      "ru": {
        "title": "Первая диаграмма за 5 минут",
        "lead": "Соберите из семи строк график велопроката за неделю. Дайте ему заголовок для новостной ленты и сохраните картинку для публикации.",
        "sections": [
          {
            "title": "Откройте редактор",
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей.",
              "CSV — текстовый файл с таблицей. Первая строка содержит названия колонок. Следующая строка «Пн,84» означает 84 поездки в понедельник. Один человек мог прокатиться несколько раз."
            ]
          },
          {
            "title": "Из таблицы в столбцы",
            "steps": [
              "Слева выберите **Данные → Загрузить CSV** и укажите скачанный файл. В окне появятся два столбца и семь строк данных. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Столбчатая**.",
              "Откройте **Данные → Сопоставление полей**. Для X выберите «День», для Y — «Поездки». Дни идут слева направо. Чем больше число поездок, тем выше столбец."
            ],
            "note": "Сохраните календарный порядок дней. Если расположить их по высоте столбцов, читатель потеряет переход от будней к выходным."
          },
          {
            "title": "Оформите результат",
            "steps": [
              "Включите **Подписи значений → Показывать**. Над каждым столбцом появится число поездок. Больше всего поездок было в субботу — 238.",
              "В разделах **Ось X** и **Ось Y** выключите **Сетка → Показывать**. Затем выберите **Ось Y → Расположение → Убрать ось**.",
              "На панели справа выключите **Зона построения → Рамка**. Под столбцами останется ось с днями недели.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс.",
              "В поле **Заголовок** введите «Пик недели — 238 поездок в субботу». В поле **Подзаголовок** укажите «Прокат велосипедов за одну неделю». В поле **Источники в футере** напишите «Вымышленные данные»."
            ],
            "note": "Для слов «по субботам» нужны данные за несколько недель. Одна неделя позволяет рассказать только об этой субботе."
          },
          {
            "title": "Сохраните два файла",
            "steps": [
              "Нажмите **Экспорт → PNG 2×**. Браузер скачает готовую картинку.",
              "Нажмите **Проект → Сохранить**. Полученный JSON хранит таблицу и настройки. Завтра его можно открыть через **Проект → Загрузить** и изменить число поездок."
            ]
          }
        ]
      },
      "en": {
        "title": "Your first chart in 5 minutes",
        "lead": "Turn seven rows of bike rentals into a chart for the week. Write a headline for a news feed and save an image for publication.",
        "sections": [
          {
            "title": "Open the editor",
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels.",
              "A CSV is a text file that stores a table. The first row contains the column names. The next row, “Mon,84”, means riders made 84 trips on Monday. One person could have taken several trips."
            ]
          },
          {
            "title": "Turn rows into columns",
            "steps": [
              "On the left, choose **Data → Load CSV** and select the file. The window shows two columns and seven data rows. Click **Apply**.",
              "Under **Charts → Chart type**, choose **Column**.",
              "Go to **Data → Field mapping**. Set X to Day and Y to Rides. Days run from left to right. A larger count makes a taller column."
            ],
            "note": "Keep the days in calendar order. Sorting by column height would hide the transition from weekdays to the weekend."
          },
          {
            "title": "Give the chart a title",
            "steps": [
              "Turn on **Value labels → Show**. Each column now shows the ride count. Saturday leads with 238 rides.",
              "Turn off **Grid → Show** under both **X axis** and **Y axis**. Then choose **Y axis → Position → Hide axis**.",
              "In the right panel, turn off **Plot area → Border**. The bottom axis still shows the days of the week.",
              "Choose **Text → Reset text** and confirm.",
              "Enter “Saturday led with 238 rides” as the **Title** and “Bike rentals over one week” as the **Subtitle**. Type “Fictional data” in **Footer sources**."
            ],
            "note": "To claim that Saturdays usually lead, you would need several weeks of data. One week supports a headline about this Saturday."
          },
          {
            "title": "Save two files",
            "steps": [
              "Choose **Export → PNG 2×** to download the finished image.",
              "Select **Project → Save**. The JSON file keeps your table and settings. Tomorrow, use **Project → Load** to reopen it and edit the ride counts."
            ]
          }
        ]
      }
    },
    "basics": {
      "id": "basics",
      "reading": "https://clauswilke.com/dataviz/introduction.html",
      "related": [
        "lesson",
        "compare",
        "timeline",
        "select"
      ],
      "example": null,
      "ru": {
        "title": "Как читать диаграмму",
        "lead": "Сначала определите задачу читателя. Для поиска лидера удобно сравнивать длины брусков. Чтобы проследить изменения, нужен порядок событий.",
        "sections": [
          {
            "title": "Найдите единицу измерения",
            "text": [
              "Число 12 может означать 12 книг, 12 минут или 12 процентов. Посмотрите на заголовок и подпись оси. Проверьте, за какой период собраны данные и к кому они относятся."
            ]
          },
          {
            "title": "Сравните два столбца",
            "steps": [
              "Чтобы узнать разницу, скачайте **Проект Vizdata** под графиком. В новой вкладке редактора выберите **Дата-журналист** и откройте файл через **Проект → Загрузить**.",
              "Включите **Подписи значений → Показывать**. Во вторник пришли 25 человек, в четверг — 24. Разница — один посетитель. Точные числа также есть в разделе **Данные → Таблица**."
            ],
            "sample": "basics-2",
            "showChart": true,
            "text": [
              "В какой день пришло больше людей, во вторник или в четверг? Сравните высоту столбцов «Вт» и «Чт». Вершина первого доходит до отметки 25, а второго чуть ниже."
            ],
            "note": "Если начинаете с CSV, выберите **Шаблон оформления → Стандартный** и размер 640 × 340 пикселей. Загрузите файл через **Данные → Загрузить CSV → Применить**. Выберите **Столбчатая**, X — «День», Y — «Посетители». Сбросьте тексты и введите заголовок «Посетители по дням». Выключите **Ось X → Сетка → Показывать**, чтобы остались только горизонтальные линии."
          },
          {
            "title": "Подписи или сетка?",
            "text": [
              "Числа над столбцами уже показывают, сколько было посетителей. Дни недели под столбцами по-прежнему нужны.",
              "Выключите **Ось Y → Сетка → Показывать** и выберите **Ось Y → Расположение → Убрать ось**.",
              "Когда обе сетки выключены, рамка вокруг столбцов лишняя. Она не помогает сравнить их высоту. Справа выключите **Зона построения → Рамка**. Нижняя ось с днями недели останется на месте."
            ],
            "table": [
              [
                "Задача",
                "Что оставить"
              ],
              [
                "Прочитать несколько точных чисел",
                "Подпишите значения. Единицу измерения укажите в заголовке или рядом с числами."
              ],
              [
                "Сравнить высоту многих столбцов",
                "Если числа сливаются, выключите подписи. Верните ось Y слева и включите **Ось Y → Сетка → Показывать**. У брусков нужна ось X с вертикальной сеткой."
              ],
              [
                "Проследить за линией",
                "Если подписаны только концы линий, оставьте шкалу и лёгкую сетку для промежуточных значений."
              ]
            ],
            "note": "Скрыть ось и обрезать шкалу — разные действия. Столбцы и бруски по-прежнему должны начинаться с нуля."
          },
          {
            "title": "Сравните честно",
            "table": [
              [
                "Что проверять",
                "Как заметить ошибку"
              ],
              [
                "Начало шкалы",
                "Если начать шкалу с 90, столбец для 100 будет вдвое выше столбца для 95. Чтобы сравнить величины по высоте столбцов, начните шкалу с нуля."
              ],
              [
                "Знаменатель",
                "На занятие пришли 8 из 10 учеников первой группы и 12 из 20 второй. Во второй группе пришло больше человек, но посещаемость выше в первой (80 % против 60 %)."
              ],
              [
                "Период",
                "Если за эту неделю есть данные только с понедельника по четверг, возьмите те же четыре дня прошлой недели."
              ],
              [
                "Пропуск",
                "«Не измерили» и «измерили ноль» означают разное. Пустую ячейку не стоит заполнять нулём без проверки."
              ]
            ]
          },
          {
            "title": "Сформулируйте вывод",
            "text": [
              "В среду пришли 18 человек, в четверг 24. Разница — 6 человек. Рост — 6 ÷ 18 × 100 ≈ 33 %. Делим на первоначальное количество. Если оно равно нулю, такой процент посчитать нельзя.",
              "В поле **Текст → Заголовок** запишите «В четверг пришло на 6 человек больше, чем в среду». Данных о том, что людей привела хорошая погода, в этой таблице нет."
            ]
          },
          {
            "title": "Как показать ноль без оси Y",
            "sample": "zero",
            "showChart": true,
            "text": [
              "Покажем, как менялось число подписчиков за день. В понедельник их стало на 5 меньше, в пятницу — на 10 больше. В среду число подписчиков не изменилось. Нулевая линия разделяет прирост и убыль."
            ],
            "steps": [
              "Скачайте CSV к этому графику. В новой вкладке редактора выберите **Дата-журналист** и **Шаблон оформления → Стандартный**. В разделе **Размер** задайте 640 × 380 пикселей.",
              "Выберите **Данные → Загрузить CSV** и нажмите **Применить**. Выберите **Столбчатая**. В разделе **Сопоставление полей** назначьте X — «День», Y — «Изменение».",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Изменение числа подписчиков». Включите **Подписи значений → Показывать**.",
              "В разделах **Ось X** и **Ось Y** выключите **Сетка → Показывать**. Затем выберите **Ось Y → Расположение → Убрать ось**.",
              "На панели справа выключите **Зона построения → Рамка**.",
              "Откройте **Ось Y → Опорные линии** и включите **Ноль**. Оставьте включённым **Показывать подписи линий**. Справа у линии появится 0."
            ],
            "note": "Смотрите, откуда начинаются столбцы. Прирост идёт от нуля вверх, убыль — вниз. Над средой стоит 0, поэтому у этого дня нет видимого столбца."
          }
        ]
      },
      "en": {
        "title": "Read a chart",
        "lead": "Start with the reader’s task. Bar lengths make it easy to spot a leader. To follow a change, readers need to see events in order.",
        "sections": [
          {
            "title": "Look for the unit",
            "text": [
              "The number 12 could mean 12 books, 12 minutes or 12 percent. Read the title and the axis label. Check who is included and which period the chart covers."
            ]
          },
          {
            "title": "Compare two columns",
            "steps": [
              "To find the difference, download the **Vizdata project** below the chart. In a new editor tab, choose **Data journalist** and open the file with **Project → Load**.",
              "Turn on **Value labels → Show**. Tuesday had 25 visitors and Thursday had 24, a difference of one visitor. You can also check the counts under **Data → Table**."
            ],
            "sample": "basics-2",
            "showChart": true,
            "text": [
              "Which day had more visitors, Tuesday or Thursday? Compare the columns for Tue and Thu. Tuesday’s reaches 25, while Thursday’s falls just short."
            ],
            "note": "To start from CSV, select **Style template → Default** and set the size to 640 × 340 pixels. Choose **Data → Load CSV → Apply**. Select **Column**, with Day on X and Visitors on Y. Reset the text and enter “Visitors by day” as the title. Turn off **X axis → Grid → Show** to keep only horizontal lines."
          },
          {
            "title": "Value labels or gridlines?",
            "text": [
              "The labels above the columns give the visitor counts. Readers still need the days of the week below the columns.",
              "Turn off **Y axis → Grid → Show** and choose **Y axis → Position → Hide axis**.",
              "Once both grids are off, remove the border too. It adds clutter without helping readers compare column heights. On the right, turn off **Plot area → Border**. The bottom axis still shows the days of the week."
            ],
            "table": [
              [
                "Task",
                "What to keep"
              ],
              [
                "Read a few exact values",
                "Label the values. Put the unit in the title or next to each number."
              ],
              [
                "Compare many column heights",
                "If labels run together, turn them off. Restore the Y axis on the left and turn on **Y axis → Grid → Show**. Horizontal bars use the X axis and vertical gridlines."
              ],
              [
                "Follow a line",
                "If only the endpoints are labeled, keep a scale and light gridlines to read the values in between."
              ]
            ],
            "note": "Hiding an axis leaves the scale intact. Bars and columns should still start at zero."
          },
          {
            "title": "Make a fair comparison",
            "table": [
              [
                "Check",
                "Spot a problem"
              ],
              [
                "Scale origin",
                "If the scale starts at 90, the column for 100 looks twice as tall as the column for 95. Start at zero to compare values by column height."
              ],
              [
                "Denominator",
                "In one group, 8 of 10 students attended. In another, 12 of 20 attended. The second group had more attendees, but the first had a higher attendance rate (80% versus 60%)."
              ],
              [
                "Period",
                "If you only have figures for Monday through Thursday this week, compare them with the same four days last week."
              ],
              [
                "Missing data",
                "“Not measured” and “measured zero” mean different things. Check before filling a blank with zero."
              ]
            ]
          },
          {
            "title": "State what the data shows",
            "text": [
              "There were 18 visitors on Wednesday and 24 on Thursday. That is 6 more visitors. Growth is 6 ÷ 18 × 100 ≈ 33%. Use the starting value as the denominator. You cannot calculate this percentage if the starting value is zero.",
              "In **Text → Title**, enter “Six more people came on Thursday than on Wednesday”. The table provides no evidence that good weather brought them in."
            ]
          },
          {
            "title": "Show zero without a Y axis",
            "sample": "zero",
            "showChart": true,
            "text": [
              "Plot the daily change in subscribers. The count fell by 5 on Monday, rose by 10 on Friday and stayed the same on Wednesday. The zero line separates gains from losses."
            ],
            "steps": [
              "Download the CSV for this chart. In a new editor tab, choose **Data journalist** and **Style template → Default**. Set **Size** to 640 × 380 pixels.",
              "Choose **Data → Load CSV** and click **Apply**. Select **Column**. Under **Field mapping**, set X to Day and Y to Change.",
              "Choose **Text → Reset text** and confirm. Enter “Daily change in subscribers” as the title. Turn on **Value labels → Show**.",
              "Turn off **Grid → Show** under both **X axis** and **Y axis**. Then choose **Y axis → Position → Hide axis**.",
              "In the right panel, turn off **Plot area → Border**.",
              "Open **Y axis → Reference lines** and turn on **Zero**. Keep **Show reference line labels** on. A 0 appears at the right end of the line."
            ],
            "note": "Look at where the columns start. Gains extend up from zero and losses extend down. Wednesday has a 0 label and no visible column."
          }
        ]
      }
    },
    "compare": {
      "id": "compare",
      "reading": "https://clauswilke.com/dataviz/proportional-ink.html",
      "related": [
        "barhSimple",
        "barh",
        "table",
        "axes"
      ],
      "example": "lesson-02",
      "ru": {
        "title": "Рейтинг и сравнение двух месяцев",
        "lead": "Для заметки о кружках нужны два рисунка. Первый покажет лидера апреля, второй — как изменилось число посещений с марта.",
        "sections": [
          {
            "title": "Разделите данные по задачам",
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей.",
              "В файле восемь строк. Для рейтинга нужны четыре строки апреля. Для диаграммы в начале урока понадобятся все восемь, поэтому сохраните исходный CSV."
            ]
          },
          {
            "title": "Составьте рейтинг за апрель",
            "steps": [
              "Откройте файл через **Данные → Загрузить CSV**. Слева отметьте строки марта (1, 3, 5 и 7) и нажмите **Удалить выбранное**. Дважды нажмите стрелку в заголовке «Визиты». Числа должны идти по убыванию от 80 до 43. Нажмите **Применить**.",
              "Выберите тип **Брусковая**. В разделе **Сопоставление полей** назначьте X — «Визиты», Y — «Кружок». Длинные названия помещаются слева, а соседние значения легко сравнить по длине.",
              "Включите **Подписи значений → Показывать**. Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Посещения кружков в апреле».",
              "Проверьте, что бруски начинаются с нуля. У театра 55 визитов, у фотокружка 54. Их бруски почти одинаковой длины, а по подписям видно, что театр впереди на один визит.",
              "В разделах **Ось X** и **Ось Y** выключите **Сетка → Показывать**. Затем выберите **Ось X → Расположение → Убрать ось**. У брусковой диаграммы числа идут по оси X.",
              "На панели справа выключите **Зона построения → Рамка**. Названия кружков слева останутся на месте."
            ],
            "note": "В рейтинге первое место заняли «Роботы», второе — театр. Бруски на общей шкале позволяют быстро прочитать порядок мест. Линейный график создал бы впечатление связи между соседними кружками."
          },
          {
            "title": "Покажите изменение за месяц",
            "steps": [
              "Сохраните рейтинг через **Экспорт → PNG 2×**. Снова откройте исходный CSV через **Данные → Загрузить CSV** и нажмите **Применить**, оставив все восемь строк в исходном порядке.",
              "Выберите **Брусковая с группировкой**. По X укажите «Визиты», по Y — «Кружок», в поле **Ряд / серия (цвет)** — «Месяц». Оставьте подписи значений включёнными, а ось X, сетку и рамку — скрытыми. Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Посещения кружков в марте и апреле».",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Сравните пары. У «Роботов» было 68 визитов, стало 80. У фотокружка было 42, стало 54. Прибавка одна и та же, по 12 визитов."
            ],
            "note": "Для темпа роста делите прибавку на мартовское число. У «Роботов» рост на 18 %, у фотокружка на 29 % после округления."
          }
        ]
      },
      "en": {
        "title": "Rank clubs and compare two months",
        "lead": "The newsroom needs two charts. One will rank clubs in April. The other will show how visits changed since March.",
        "sections": [
          {
            "title": "Separate the two tasks",
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels.",
              "The file has eight rows. Use the four April rows for the ranking. Keep the original CSV because the chart at the top of the lesson needs all eight rows."
            ]
          },
          {
            "title": "Rank clubs in April",
            "steps": [
              "Choose **Data → Load CSV**. Tick the boxes for March (rows 1, 3, 5 and 7) and click **Delete selected**. Click the arrow in the Visits header twice. Counts should run from 80 down to 43. Click **Apply**.",
              "Choose **Bar**. In **Field mapping**, set X to Visits and Y to Club. There is room on the left for long names. Readers can compare nearby bars by length.",
              "Turn on **Value labels → Show**. Choose **Text → Reset text** and confirm. Enter “Club visits in April” as the title.",
              "Check that the bars start at zero. Drama had 55 visits and Photo had 54. The bars are nearly the same length. The labels show that Drama led by one visit.",
              "Turn off **Grid → Show** under both **X axis** and **Y axis**. Then choose **X axis → Position → Hide axis**. On a horizontal bar chart, X is the value axis.",
              "In the right panel, turn off **Plot area → Border**. The club names stay on the left."
            ],
            "note": "Robotics came first and Drama second. Ranked bars on a shared scale make this easy to see. A line would suggest a connection between neighboring clubs."
          },
          {
            "title": "Show the monthly change",
            "steps": [
              "Save the ranking via **Export → PNG 2×**. Use **Data → Load CSV** to reopen the original file. Keep all eight rows in their original order and click **Apply**.",
              "Choose **Grouped bar**. Set X to Visits, Y to Club and **Series (color)** to Month. Keep the value labels on and the X axis, gridlines and border hidden. Choose **Text → Reset text** and confirm. Set the title to “Club visits in March and April”.",
              "In **Legend**, set **Marker height** to 8 pixels.",
              "Compare the pairs. Robotics went from 68 visits to 80. Photo went from 42 to 54. Each club gained 12 visits."
            ],
            "note": "For percentage growth, divide the gain by March visits. Rounded to whole percentages, Robotics grew by 18% and Photo by 29%."
          }
        ]
      }
    },
    "timeline": {
      "id": "timeline",
      "example": "lesson-03",
      "reading": "https://clauswilke.com/dataviz/time-series.html",
      "related": [
        "line",
        "dates",
        "mapping",
        "table"
      ],
      "ru": {
        "title": "Время и пропуски на линии",
        "lead": "Редакция выдаёт голубям пропуска на балкон. Охранник записывает общее число выданных пропусков с начала месяца. Дни наблюдений идут с разным шагом.",
        "sections": [
          {
            "title": "Разместите наблюдения во времени",
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей.",
              "На дни с 3-го по 5-й замеры не планировали. На седьмой день охранник собирался записать показания, но голубь унёс журнал. Сохраните строку с пустой ячейкой."
            ],
            "table": [
              [
                "День",
                "Пропуска"
              ],
              [
                "1",
                "10"
              ],
              [
                "2",
                "14"
              ],
              [
                "6",
                "18"
              ],
              [
                "7",
                ""
              ],
              [
                "8",
                "20"
              ],
              [
                "9",
                "21"
              ]
            ]
          },
          {
            "title": "Передайте длительность промежутков",
            "steps": [
              "Слева выберите **Данные → Загрузить CSV**, откройте файл и нажмите **Применить**.",
              "Выберите **Линейный график**. По X укажите «День», по Y — «Пропуска». Оставьте дни числами, без слова «день» в ячейках.",
              "Оставьте поле ряда пустым. Выберите **Данные → Пропуски в линии → Разрывать линию**. В разделе **Ось X** задайте минимум 0,5, максимум 9,5 и шаг 1. Так крайние точки поместятся целиком. Включите **Подписи значений → Маркер (линии / области)**.",
              "От второго до шестого дня прошло вчетверо больше времени, чем от первого до второго. На числовой оси второй промежуток вчетверо шире. Равный шаг между подписями категорий скрыл бы это различие."
            ]
          },
          {
            "title": "Отделите темп от прибавки",
            "text": [
              "За первый промежуток выдали 4 пропуска за день. За второй тоже 4, но за четыре дня. Средний темп снизился до одного пропуска в день, поэтому второй отрезок более пологий. Распределение выдач по дням с 3-го по 5-й неизвестно.",
              "Седьмой день отмечен на оси, но точки над ним нет. Ноль на месте пропуска означал бы, что счётчик обнулился."
            ],
            "note": "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Пропуска для голубей с начала месяца». В поле **Комментарий под диаграммой** напишите «В дни с 3-го по 5-й замеры не планировали. Запись за седьмой день потеряна»."
          }
        ]
      },
      "en": {
        "title": "Time and gaps in a line chart",
        "lead": "The newsroom issues balcony passes to pigeons. A guard logs the cumulative number of passes issued since the start of the month. Readings are unevenly spaced.",
        "sections": [
          {
            "title": "Place observations in time",
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels.",
              "No readings were scheduled on days 3–5. On day 7 a reading was due, but a pigeon stole the logbook. Keep the row with an empty cell."
            ],
            "table": [
              [
                "Day",
                "Passes"
              ],
              [
                "1",
                "10"
              ],
              [
                "2",
                "14"
              ],
              [
                "6",
                "18"
              ],
              [
                "7",
                ""
              ],
              [
                "8",
                "20"
              ],
              [
                "9",
                "21"
              ]
            ]
          },
          {
            "title": "Preserve elapsed time",
            "steps": [
              "On the left, choose **Data → Load CSV**, open the file and click **Apply**.",
              "Choose **Line**. Set X to Day and Y to Passes. Keep the days numeric by leaving the word “day” out of the cells.",
              "Leave Series empty. Select **Data → Missing line values → Break the line**. Under **X axis**, set the minimum to 0.5, maximum to 9.5 and value step to 1. This keeps both end points in view. Turn on **Value labels → Marker (lines / areas)**.",
              "Four times as much time passed between days 2 and 6 as between days 1 and 2. On a numeric axis the second gap is four times as wide. Equally spaced categories would hide this distinction."
            ]
          },
          {
            "title": "Separate the rate from the gain",
            "text": [
              "The guard issued four passes in one day, then four over the next four days. The average rate fell to one pass per day, so the second segment is flatter. The readings cannot tell us how many passes were issued on each of days 3–5.",
              "Day 7 appears on the axis with no point above it. A zero would imply the counter had reset."
            ],
            "note": "Choose **Text → Reset text** and confirm. Enter “Pigeon passes issued since the start of the month” as the title. In **Comment below the chart**, enter “No readings were scheduled on days 3–5. The reading for day 7 was lost.”"
          }
        ]
      }
    },
    "shares": {
      "id": "shares",
      "reading": "https://clauswilke.com/dataviz/visualizing-proportions.html",
      "related": [
        "barStack",
        "barStackNorm",
        "rates"
      ],
      "example": "lesson-04",
      "ru": {
        "title": "Сравните доли",
        "lead": "В четырёх классах разное число учеников. Сначала покажите, сколько ребят ходят пешком и сколько ездят на автобусе. Затем сравните доли, как на диаграмме в начале урока.",
        "sections": [
          {
            "title": "Определите, что значит 100 %",
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 440 пикселей.",
              "В примере каждый ученик выбрал один способ добраться до школы. Сумма двух способов — все ученики одного класса. Если бы разрешили отмечать сразу два ответа, эти числа нельзя было бы складывать как части класса."
            ]
          },
          {
            "title": "Сначала покажите количество",
            "steps": [
              "Слева выберите **Данные → Загрузить CSV**, откройте файл и нажмите **Применить**. Выберите **Столбчатая с накоплением**.",
              "Назначьте X — «Класс», Y — «Ученики», ряд — «Способ». Выберите **Текст → Сбросить тексты** и подтвердите сброс.",
              "Включите **Подписи значений → Показывать** и выберите положение **По центру**. Сложите числа на двух участках каждого столбца. В 7A учатся 12 + 8 = 20 человек, в 8A — 15 + 10 = 25.",
              "В разделах **Ось X** и **Ось Y** выключите **Сетка → Показывать**. Затем выберите **Ось Y → Расположение → Убрать ось**.",
              "На панели справа выключите **Зона построения → Рамка**."
            ]
          },
          {
            "title": "Покажите доли",
            "steps": [
              "Смените тип на **Столбчатая нормированная**. Оставьте те же поля. Теперь каждый столбец доходит до 100 %, а его цветные части показывают доли учеников. Знак процента появится автоматически.",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей.",
              "Введите заголовок «Как добирались до школы». В поле **Комментарий под диаграммой** напишите «В 7A учатся 20 человек, в 7B — 30, в 8A — 25, в 8B — 32»."
            ]
          },
          {
            "title": "Переведите числа в доли",
            "text": [
              "У 7A получается 12 ÷ 20 = 0,6. У 8A получается 15 ÷ 25 = 0,6. Умножаем каждую долю на 100 и получаем одинаковые 60 %. Высота цветных частей совпадает, хотя пешком пришло разное число учеников.",
              "В 8B пешком пришли 16 из 32 учеников, то есть 50 %. Здесь пешеходов больше, чем в 7A, а их доля ниже на 10 процентных пунктов. Так называют разность двух долей, выраженных в процентах. Короткая запись — 10 п. п."
            ],
            "note": "Не добавляйте строку «Всего» в качестве третьего способа. Иначе редактор прибавит итог ещё раз и доли уменьшатся вдвое."
          }
        ]
      },
      "en": {
        "title": "Compare shares",
        "lead": "Four classes have different numbers of students. First show how many walk and how many take the bus. Then compare shares as in the chart above the instructions.",
        "sections": [
          {
            "title": "Decide what 100% means",
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 440 pixels.",
              "Each student chose one way of getting to school. The two counts add up to the class size. If people could choose two answers, adding up those answers would count some people twice."
            ]
          },
          {
            "title": "Show counts first",
            "steps": [
              "On the left, choose **Data → Load CSV**, open the file and click **Apply**. Choose **Stacked column**.",
              "Map X to Class, Y to Students and series to Mode. Choose **Text → Reset text** and confirm.",
              "Under **Value labels**, turn on **Show** and choose **Center**. Add the two counts in each column. Class 7A has 12 + 8 = 20 students. Class 8A has 15 + 10 = 25.",
              "Turn off **Grid → Show** under both **X axis** and **Y axis**. Then choose **Y axis → Position → Hide axis**.",
              "In the right panel, turn off **Plot area → Border**."
            ]
          },
          {
            "title": "Show shares",
            "steps": [
              "Switch to **100% stacked column**. Keep the same fields. Each column now reaches 100%, and its segments show the share of students using each travel mode. The percent sign appears automatically.",
              "In **Legend**, set **Marker height** to 8 pixels.",
              "Set the title to “Travel to school”. In **Comment below the chart**, enter “There are 20 students in 7A, 30 in 7B, 25 in 8A and 32 in 8B.”"
            ]
          },
          {
            "title": "Convert counts to shares",
            "text": [
              "For 7A, 12 ÷ 20 = 0.6. For 8A, 15 ÷ 25 = 0.6. Multiply each by 100 to get 60%. The segments match even though the counts differ.",
              "In 8B, 16 out of 32 students walked, or 50%. More students walked than in 7A, but the share was 10 percentage points lower. Subtracting two percentages gives a difference in percentage points, abbreviated pp."
            ],
            "note": "Leave the total out of the list of travel modes. Adding it as a third mode would double the denominator and halve each real share."
          }
        ]
      }
    },
    "accessible": {
      "id": "accessible",
      "example": "lesson-05",
      "reading": "https://clauswilke.com/dataviz/redundant-coding.html",
      "related": [
        "ends",
        "colors",
        "legend",
        "markers"
      ],
      "ru": {
        "title": "График, понятный без цвета",
        "lead": "Лифт и принтер присылают жалобы в редакцию. В чёрно-белой газете читателю нужно сразу отличить пятничное число жалоб лифта от числа жалоб принтера.",
        "sections": [
          {
            "title": "Нарисуйте два ряда",
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей.",
              "Слева выберите **Данные → Загрузить CSV**, откройте файл и нажмите **Применить**. В таблице по пять дней для каждого автора жалоб."
            ],
            "table": [
              [
                "День",
                "Автор",
                "Жалобы"
              ],
              [
                "Пн",
                "Лифт",
                "2"
              ],
              [
                "Вт",
                "Лифт",
                "5"
              ],
              [
                "Ср",
                "Лифт",
                "9"
              ],
              [
                "Чт",
                "Лифт",
                "8"
              ],
              [
                "Пт",
                "Лифт",
                "11"
              ],
              [
                "Пн",
                "Принтер",
                "8"
              ],
              [
                "Вт",
                "Принтер",
                "6"
              ],
              [
                "Ср",
                "Принтер",
                "4"
              ],
              [
                "Чт",
                "Принтер",
                "7"
              ],
              [
                "Пт",
                "Принтер",
                "3"
              ]
            ]
          },
          {
            "title": "Поместите названия рядом с линиями",
            "steps": [
              "Выберите **Линейный график**. По X укажите «День», по Y — «Жалобы». В поле **Ряд / серия (цвет)** выберите «Автор».",
              "У двух сплошных линий есть пересечение. Чтобы подписать пятничные значения, в разделе **Концевые подписи** включите **Справа (конец линии)**, **Подпись ряда** и **Подпись значения**.",
              "Справа у верхней линии теперь стоят «Лифт» и 11, у нижней — «Принтер» и 3. Эти подписи читаются и без цвета."
            ]
          },
          {
            "title": "Уберите повтор",
            "text": [
              "Откройте **Легенда** и выключите **Показывать легенду**. Названия останутся у пятничных значений.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Жалобы лифта и принтера»."
            ]
          }
        ]
      },
      "en": {
        "title": "A chart that works without color",
        "lead": "The elevator and printer send complaints to the newsroom. Readers of a black-and-white newspaper need to tell their Friday totals apart at a glance.",
        "sections": [
          {
            "title": "Plot two series",
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels.",
              "On the left, choose **Data → Load CSV**, open the file and click **Apply**. The table has five days for each sender."
            ],
            "table": [
              [
                "Day",
                "Sender",
                "Complaints"
              ],
              [
                "Mon",
                "Elevator",
                "2"
              ],
              [
                "Tue",
                "Elevator",
                "5"
              ],
              [
                "Wed",
                "Elevator",
                "9"
              ],
              [
                "Thu",
                "Elevator",
                "8"
              ],
              [
                "Fri",
                "Elevator",
                "11"
              ],
              [
                "Mon",
                "Printer",
                "8"
              ],
              [
                "Tue",
                "Printer",
                "6"
              ],
              [
                "Wed",
                "Printer",
                "4"
              ],
              [
                "Thu",
                "Printer",
                "7"
              ],
              [
                "Fri",
                "Printer",
                "3"
              ]
            ]
          },
          {
            "title": "Put names beside the lines",
            "steps": [
              "Choose **Line**. Set X to Day, Y to Complaints and **Series (color)** to Sender.",
              "The two solid lines cross. To label Friday’s values, go to **End labels** and turn on **Right (line end)**, **Series label** and **Value label**.",
              "On the right, the upper line now reads Elevator and 11. The lower line reads Printer and 3. Readers can identify both without relying on color."
            ]
          },
          {
            "title": "Remove the repetition",
            "text": [
              "Under **Legend**, turn off **Show legend**. The names stay beside the Friday values.",
              "Choose **Text → Reset text** and confirm. Set the title to “Complaints from the elevator and printer”."
            ]
          }
        ]
      }
    },
    "intervals": {
      "id": "intervals",
      "reading": "https://clauswilke.com/dataviz/histograms-density-plots.html",
      "related": [
        "histogram",
        "barSimple",
        "panels"
      ],
      "example": "lesson-06",
      "ru": {
        "title": "Как распределено время ожидания",
        "lead": "На остановке автобуса провели 18 замеров. Среднее время ожидания составило 9,6 минуты. Для заметки о долгих ожиданиях нужно знать ещё и то, как часто они случались.",
        "sections": [
          {
            "title": "Начните с отдельных замеров",
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 400 пикселей.",
              "В CSV один столбец «Минуты». Две пятёрки означают два разных ожидания по пять минут. Оставьте обе строки. Гистограмма сама разложит замеры по числовым интервалам. Для готовых итогов по отдельным маршрутам подошла бы столбчатая диаграмма."
            ]
          },
          {
            "title": "Задайте четыре интервала",
            "steps": [
              "Слева выберите **Данные → Загрузить CSV**, откройте файл и нажмите **Применить**. Выберите **Диаграммы → Вид графика → Гистограмма**.",
              "В поле **Столбец с наблюдениями** выберите «Минуты». В списке **Как задать интервалы** выберите **Вручную**.",
              "Введите границы 0, 5, 10, 15 и 20, каждую с новой строки. Оставьте переключатель **Учитывать ширину при расчёте высоты** выключенным, чтобы высота показывала количество замеров.",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «В четырёх случаях из 18 автобус ждали не меньше 15 минут». В поле **Заголовок оси Y** укажите «Число замеров»."
            ]
          },
          {
            "title": "Прочитайте распределение",
            "table": [
              [
                "Минуты",
                "Замеры",
                "Всего"
              ],
              [
                "От 0 до 5, без 5",
                "2, 3, 4",
                "3"
              ],
              [
                "От 5 до 10, без 10",
                "5, 5, 6, 7, 8, 8, 9",
                "7"
              ],
              [
                "От 10 до 15, без 15",
                "10, 11, 12, 14",
                "4"
              ],
              [
                "От 15 до 20 включительно",
                "15, 16, 18, 20",
                "4"
              ]
            ],
            "note": "Чаще всего автобус ждали от 5 минут включительно до 10 минут не включительно. Ожидание заняло не меньше 15 минут в 4 случаях из 18, то есть примерно в 22 %. Диаграмма из примера готова."
          },
          {
            "title": "Дополнительно. Сравните интервалы разной ширины",
            "text": [
              "Сначала сохраните диаграмму через **Проект → Сохранить**. Затем уберите границу 15. В интервале от 10 до 20 минут теперь восемь замеров. Он вдвое шире соседнего интервала от 5 до 10 с семью замерами.",
              "Включите **Учитывать ширину при расчёте высоты**. Получится 8 ÷ 10 = 0,8 и 7 ÷ 5 = 1,4 замера на минуту. Число наблюдений теперь показывает площадь столбца.",
              "В разделе **Текст** замените заголовок оси Y на «Замеров в минуту». Чтобы вернуться к исходному примеру, откройте сохранённый файл через **Проект → Загрузить**."
            ]
          }
        ]
      },
      "en": {
        "title": "The distribution of waiting times",
        "lead": "At a bus stop, 18 recorded waits averaged 9.6 minutes. A story about long waits also needs to show how often they occurred.",
        "sections": [
          {
            "title": "Start with individual observations",
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 400 pixels.",
              "The CSV has one column, Minutes. The two fives represent two separate waits. Keep both. A histogram groups individual values into numeric ranges. For totals already counted by route, use a column chart."
            ]
          },
          {
            "title": "Set four intervals",
            "steps": [
              "On the left, choose **Data → Load CSV**, open the file and click **Apply**. Choose **Charts → Chart type → Histogram**.",
              "Set **Observation column** to Minutes. Under **Define bins**, choose **Manually**.",
              "Enter 0, 5, 10, 15 and 20, one boundary per line. Leave **Adjust height for bin width** off so height represents the number of waits.",
              "Choose **Text → Reset text** and confirm. Enter “Four of 18 bus waits lasted at least 15 minutes” as the title. Set **Y axis title** to “Waits”."
            ]
          },
          {
            "title": "Read the distribution",
            "table": [
              [
                "Minutes",
                "Observations",
                "Total"
              ],
              [
                "0 to under 5",
                "2, 3, 4",
                "3"
              ],
              [
                "5 to under 10",
                "5, 5, 6, 7, 8, 8, 9",
                "7"
              ],
              [
                "10 to under 15",
                "10, 11, 12, 14",
                "4"
              ],
              [
                "15 to 20 inclusive",
                "15, 16, 18, 20",
                "4"
              ]
            ],
            "note": "The most frequent wait was 5 to under 10 minutes. Four waits out of 18 lasted at least 15 minutes, about 22%. This is the chart shown at the start."
          },
          {
            "title": "Optional exercise with unequal bins",
            "text": [
              "Save the chart via **Project → Save**. Now remove the boundary at 15. The 10–20 minute bin contains eight waits and is twice as wide as the previous bin, which holds seven.",
              "Turn on **Adjust height for bin width**. The heights become 8 ÷ 10 = 0.8 and 7 ÷ 5 = 1.4 observations per minute. Each bar’s area now shows the count.",
              "Under **Text**, change the Y axis title to “Waits per minute”. To return to the example, open the saved file via **Project → Load**."
            ]
          }
        ]
      }
    },
    "relations": {
      "id": "relations",
      "reading": "https://clauswilke.com/dataviz/visualizing-associations.html",
      "related": [
        "point",
        "bubble",
        "legend"
      ],
      "example": "lesson-07",
      "ru": {
        "title": "Связь между двумя показателями",
        "lead": "Киноклуб показал шесть фильмов. Покажите связь между длительностью сеанса и оценкой зрителей, сохранив каждую пару значений.",
        "sections": [
          {
            "title": "Начните с двух чисел",
            "steps": [
              "Загрузите таблицу показов через **Данные → Загрузить CSV** и нажмите **Применить**. В каждой строке рядом стоят длительность одного сеанса, оценка и число зрителей.",
              "Выберите **Точечная**. Укажите по X «Минуты», по Y «Оценка». Оставьте ряд пустым. Выберите **Текст → Сбросить тексты** и подтвердите сброс. По таблице найдите показ длиной 55 минут с оценкой 9 из 10. Ему соответствует точка (55, 9)."
            ],
            "note": "На уровне оценки 8 видны две точки. Один фильм длился 36 минут, другой 75. Среднее время в 55,5 минуты скрыло бы этот разброс. Одна точка на каждый сеанс сохраняет обе пары чисел.",
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 500 пикселей."
            ]
          },
          {
            "title": "Добавьте размер",
            "steps": [
              "Выберите **Пузырьковая**. Сохраните обе оси и оставьте ряд пустым. В поле **Размер (площадь круга)** выберите «Зрители».",
              "Чтобы крайние круги поместились целиком, справа задайте **Максимум** 90 для оси X и 12 для оси Y. Для оси Y задайте **Шаг значений** 2.",
              "Сверьте с таблицей. Самый крупный пузырёк находится в точке (55, 9). На этом показе было 90 зрителей. У самого длинного фильма, 75 минут, было 60 зрителей."
            ]
          },
          {
            "title": "Сделайте осторожный вывод",
            "text": [
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Больше всего зрителей у фильма с оценкой 9 из 10». В поле **Подзаголовок** укажите «Шесть показов киноклуба».",
              "По этим данным рано говорить, что высокая оценка привлекла зрителей. На посещаемость могли повлиять время сеанса и размер зала."
            ]
          }
        ]
      },
      "en": {
        "title": "How two measures relate",
        "lead": "A film club held six screenings. Show how running time relates to audience ratings while keeping each pair of measurements together.",
        "sections": [
          {
            "title": "Start with two numbers",
            "steps": [
              "Load the screenings table with **Data → Load CSV** and click **Apply**. Each row keeps the running time, rating and audience size for one screening together.",
              "Choose **Scatter**. Set X to Minutes and Y to Rating. Leave Series empty. Choose **Text → Reset text** and confirm. Find the 55-minute film rated 9 out of 10 in the table. It appears at (55, 9)."
            ],
            "note": "Two points lie at a rating of 8. One film lasted 36 minutes and the other 75. The average of 55.5 minutes would hide that spread. One point per screening preserves both pairs of values.",
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 500 pixels."
            ]
          },
          {
            "title": "Add size",
            "steps": [
              "Switch to **Bubble**. Keep the same axes and leave Series empty. Set **Size (circle area)** to Viewers.",
              "To keep the bubbles inside the plot, set **Maximum** to 90 on the X axis and 12 on the Y axis. Set **Value step** to 2 on the Y axis.",
              "Use the table to read exact counts. The largest bubble is at (55, 9). That screening drew 90 viewers. The longest film, at 75 minutes, drew 60."
            ]
          },
          {
            "title": "Draw a careful conclusion",
            "text": [
              "Choose **Text → Reset text** and confirm. In **Text → Title**, enter “The film rated 9 out of 10 drew the largest audience”. Set **Subtitle** to “Six film club screenings”.",
              "These figures cannot establish that the high rating attracted viewers. Start time and seating capacity could both affect attendance."
            ]
          }
        ]
      }
    },
    "panels": {
      "id": "panels",
      "reading": "https://clauswilke.com/dataviz/multi-panel-figures.html",
      "related": [
        "facets",
        "line",
        "axes",
        "accessible"
      ],
      "example": "lesson-08",
      "ru": {
        "title": "Общая или индивидуальная шкала",
        "lead": "Подготовьте графики для двух материалов о велопрокате. Для первого важна нагрузка на станции. Для второго — ритм поездок на каждой станции.",
        "sections": [
          {
            "title": "Разделите линии по станциям",
            "steps": [
              "Слева выберите **Данные → Загрузить CSV**, откройте файл и нажмите **Применить**. Каждая строка описывает одну станцию за один день.",
              "Выберите **Линейный график**. В **Данные → Сопоставление полей** назначьте X — «День», Y — «Поездки». Оставьте ряд пустым.",
              "Выберите **Фасетирование → Одномерное**, укажите поле «Станция». Справа в разделе **Фасеты** задайте три столбца. Дни во всех панелях должны идти в одном порядке.",
              "В разделе **Подписи значений** включите **Маркер (линии / области)**. Выберите **Текст → Сбросить тексты** и подтвердите сброс. Над графиками останутся названия станций."
            ],
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 880 и высоту 320 пикселей."
            ]
          },
          {
            "title": "Сравните нагрузку в один день",
            "text": [
              "В разделе **Фасеты → Ось Y** выберите **Шкала → Общая** и **Подписи делений → У каждого фасета**. Для точных значений откройте **Данные → Таблица**. В пятницу на станции «Вокзал» было 154 поездки, на станции «Парк» 86, на станции «Кампус» 30. Разница между «Вокзалом» и «Кампусом» составила 124 поездки.",
              "При одинаковой высоте панелей и общей шкале равное расстояние по вертикали означает одинаковую разницу в числе поездок."
            ]
          },
          {
            "title": "Выделите рисунок недели",
            "text": [
              "Закройте таблицу. В разделе **Фасеты → Ось Y → Шкала** выберите **Индивидуальная**. Сравните график со вторым вариантом в начале урока. На станции «Кампус» теперь заметнее спад с 30 поездок в пятницу до 6 в воскресенье.",
              "Сравнивайте форму линий. Высота пиков на разных панелях теперь несопоставима. Чтобы снова сравнить число поездок, верните общую шкалу."
            ]
          }
        ]
      },
      "en": {
        "title": "Shared or independent scales",
        "lead": "Prepare two bike rental stories. The first compares demand across stations. The second follows the weekly pattern at each station.",
        "sections": [
          {
            "title": "Split the lines by station",
            "steps": [
              "On the left, choose **Data → Load CSV**, open the file and click **Apply**. One row represents one station on one day.",
              "Choose **Line**. In **Data → Field mapping**, set X to Day and Y to Rides. Leave the series empty.",
              "Choose **Faceting → One-dimensional** and set the field to Station. On the right, set **Small multiples** to three columns. Keep days in the same order across panels.",
              "Under **Value labels**, turn on **Marker (lines / areas)**. Choose **Text → Reset text** and confirm. The station names stay above the charts."
            ],
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 880 and the height to 320 pixels."
            ]
          },
          {
            "title": "Compare demand on one day",
            "text": [
              "Under **Small multiples → Y axis**, select **Scale → Shared** and **Tick labels → Each facet**. Open **Data → Table** for the exact counts. On Friday, Central had 154 rides, Park had 86 and Campus had 30. The gap between Central and Campus was 124 rides.",
              "With equally tall panels and a shared scale, the same vertical distance represents the same difference in rides."
            ]
          },
          {
            "title": "Bring out the weekly pattern",
            "text": [
              "Close the table. Under **Small multiples → Y axis → Scale**, select **Independent**. Compare your chart with the second view at the top. The drop at Campus from 30 rides on Friday to 6 on Sunday is easier to see.",
              "Compare the shapes of the lines. Peak heights can no longer be compared across panels. To compare ride counts again, switch back to a shared scale."
            ]
          }
        ]
      }
    },
    "rates": {
      "id": "rates",
      "example": "lesson-09",
      "reading": "https://clauswilke.com/dataviz/nested-proportions.html",
      "related": [
        "shares",
        "compare",
        "panels",
        "uncertainty"
      ],
      "ru": {
        "title": "Почему доли растут, а итог падает",
        "lead": "Редакция разослала прогноз сезонной миграции офисных кресел. Доля открытых писем выросла и у утреннего, и у вечернего выпуска. Общий показатель снизился.",
        "sections": [
          {
            "title": "Определите единицу подсчёта",
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 480 пикселей.",
              "В таблице уже есть готовые доли. Каждое доставленное письмо входит в подсчёт один раз, даже если его открывали несколько раз. Разберём, откуда берутся проценты и как читать итог. Вводить формулы в Vizdata не нужно."
            ],
            "table": [
              [
                "Месяц",
                "Выпуск",
                "Доставлено",
                "Открыто",
                "Доля (%)"
              ],
              [
                "Январь",
                "Утро",
                "80",
                "48",
                "60"
              ],
              [
                "Январь",
                "Вечер",
                "20",
                "4",
                "20"
              ],
              [
                "Февраль",
                "Утро",
                "20",
                "14",
                "70"
              ],
              [
                "Февраль",
                "Вечер",
                "80",
                "24",
                "30"
              ]
            ]
          },
          {
            "title": "Разберитесь в общей доле",
            "text": [
              "Для общей доли нужны все открытые письма и все доставленные. В январе открыли 48 + 4 = 52 письма из 80 + 20 = 100. Это 52 %. В феврале открыли 14 + 24 = 38 писем из 100. Доля упала на 14 процентных пунктов.",
              "Простое среднее январских долей, (60 % + 20 %) ÷ 2 = 40 %, придаёт обоим выпускам одинаковый вес. В общей доле вес выпуска зависит от числа доставленных писем. На утро в январе пришлось 80 % писем, в феврале только 20 %."
            ]
          },
          {
            "title": "Покажите выпуски отдельно",
            "steps": [
              "Слева выберите **Данные → Загрузить CSV**, откройте файл и нажмите **Применить**.",
              "Выберите тип **Столбчатая с группировкой**. Назначьте X — «Выпуск», Y — «Доля (%)», ряд — «Месяц». Сравните январский и февральский столбцы в каждой паре.",
              "Включите **Подписи значений → Показывать**. В разделе **Числовой формат → Настроить** выберите **Подписи значений**. В поле **Суффикс** введите пробел и знак %.",
              "В разделах **Ось X** и **Ось Y** выключите **Сетка → Показывать**. Затем выберите **Ось Y → Расположение → Убрать ось**.",
              "На панели справа выключите **Зона построения → Рамка**. Над столбцами уже указаны проценты.",
              "В разделе **Легенда** задайте высоту маркера 8 пикселей."
            ],
            "note": "В обоих выпусках доля открытий выросла на 10 п. п., а общая доля снизилась. В феврале 80 писем из 100 доставили вечером. Из вечерних писем открыли 30 %, из утренних — 70 %. Это пример парадокса Симпсона."
          },
          {
            "title": "Покажите обе стороны истории",
            "text": [
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Доля открытий упала с 52 до 38 %». В поле **Подзаголовок** напишите «У обоих выпусков доля выросла, но больше писем стало уходить вечером».",
              "В поле **Комментарий под диаграммой** укажите объём доставки. Введите «В январе утром доставили 80 писем, вечером 20. В феврале утром доставили 20 писем, вечером 80»."
            ]
          }
        ]
      },
      "en": {
        "title": "Why two gains can add up to a fall",
        "lead": "The newsroom emailed a forecast of the seasonal migration of office chairs. Open rates rose for both morning and evening editions. The overall rate fell.",
        "sections": [
          {
            "title": "Define what counts",
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 480 pixels.",
              "The table includes the calculated rates. Count each delivered email once, even if it was opened several times. The arithmetic below explains how to read the figures. No formulas are needed in Vizdata."
            ],
            "table": [
              [
                "Month",
                "Edition",
                "Delivered",
                "Opened",
                "Rate (%)"
              ],
              [
                "January",
                "Morning",
                "80",
                "48",
                "60"
              ],
              [
                "January",
                "Evening",
                "20",
                "4",
                "20"
              ],
              [
                "February",
                "Morning",
                "20",
                "14",
                "70"
              ],
              [
                "February",
                "Evening",
                "80",
                "24",
                "30"
              ]
            ]
          },
          {
            "title": "Read the overall rate",
            "text": [
              "The overall rate uses all opened emails and all deliveries. January had 48 + 4 = 52 opens out of 80 + 20 = 100 emails, or 52%. February had 14 + 24 = 38 opens out of 100. The rate fell by 14 percentage points.",
              "A simple average of January rates, (60% + 20%) ÷ 2 = 40%, gives both editions equal weight. For the overall rate, each edition’s weight depends on its deliveries. Mornings accounted for 80% of emails in January and just 20% in February."
            ]
          },
          {
            "title": "Show each edition separately",
            "steps": [
              "On the left, choose **Data → Load CSV**, open the file and click **Apply**.",
              "Choose **Grouped column**. Set X to Edition, Y to “Rate (%)” and the series to Month. Compare the January and February columns in each pair.",
              "Turn on **Value labels → Show**. Under **Number format → Settings for**, choose **Value labels**. Enter % in **Suffix**.",
              "Turn off **Grid → Show** under both **X axis** and **Y axis**. Then choose **Y axis → Position → Hide axis**.",
              "In the right panel, turn off **Plot area → Border**. The labels above the columns already show the percentages.",
              "In **Legend**, set **Marker height** to 8 pixels."
            ],
            "note": "The open rate rose by 10 percentage points for each edition, yet the overall rate fell. In February, 80 of the 100 emails went out in the evening, when the open rate was 30% compared with 70% in the morning. This is an example of Simpson’s paradox."
          },
          {
            "title": "Tell both sides of the story",
            "text": [
              "Choose **Text → Reset text** and confirm. Enter “Overall open rate fell from 52% to 38%” as the title and “Rates rose for both editions, but more messages went out in the evening” as the subtitle.",
              "In **Comment below the chart**, enter “In January, 80 emails went out in the morning and 20 in the evening. In February the counts were 20 and 80.”"
            ]
          }
        ]
      }
    },
    "uncertainty": {
      "id": "uncertainty",
      "example": "lesson-10",
      "reading": "https://clauswilke.com/dataviz/visualizing-uncertainty.html",
      "related": [
        "rates",
        "shares",
        "text",
        "review"
      ],
      "ru": {
        "title": "Как написать точный заголовок",
        "lead": "В редакции новый руководитель. Для новости выбрали два заголовка. Вариант А — «Назначен новый главный редактор», вариант Б — «Редакцию возглавил лифт».",
        "sections": [
          {
            "title": "Прочитайте данные эксперимента",
            "text": [
              "Скачайте CSV к уроку. Откройте редактор в новой вкладке и выберите роль **Дата-журналист**. Справа выберите **Шаблон оформления → Стандартный**. В разделе **Размер** задайте ширину 640 и высоту 540 пикселей.",
              "Тысячу читателей случайно разделили на две равные группы. Каждый увидел только один заголовок. В таблице даны готовые доли читателей, открывших статью."
            ],
            "table": [
              [
                "Вариант",
                "Увидели",
                "Открыли",
                "Доля (%)"
              ],
              [
                "А",
                "500",
                "175",
                "35"
              ],
              [
                "Б",
                "500",
                "195",
                "39"
              ]
            ],
            "note": "В отчёте редакции уже указана разница долей. Для Б минус А она равна +4 п. п. Её 95%-й доверительный интервал — от −2 до +10 п. п. Все данные вымышлены."
          },
          {
            "title": "Постройте два столбца от нуля",
            "steps": [
              "Слева выберите **Данные → Загрузить CSV**, откройте файл и нажмите **Применить**.",
              "Выберите тип **Столбчатая**. Назначьте X — «Вариант», Y — «Доля (%)». Выберите **Текст → Сбросить тексты** и подтвердите сброс.",
              "Включите **Подписи значений → Показывать**. В разделе **Числовой формат → Настроить** выберите **Подписи значений**. В поле **Суффикс** введите пробел и знак %.",
              "В разделах **Ось X** и **Ось Y** выключите **Сетка → Показывать**. Затем выберите **Ось Y → Расположение → Убрать ось**.",
              "На панели справа выключите **Зона построения → Рамка**. Оба столбца начинаются от нулевой линии. Над ними видны 35 % и 39 %."
            ]
          },
          {
            "title": "Отделите наблюдение от вывода",
            "text": [
              "Заголовок «Лифт повысил долю переходов» звучит уверенно. Но высота столбцов показывает только результат этой выборки. Чтобы судить о преимуществе, возьмите из отчёта интервал для разницы долей.",
              "Ноль попадает в промежуток от −2 до +10 п. п. Данные допускают снижение доли, отсутствие эффекта и рост. Нельзя уверенно объявить победителя или утверждать, что варианты одинаково эффективны."
            ]
          },
          {
            "title": "Перенесите вывод в раздел «Текст»",
            "steps": [
              "В поле **Заголовок** введите «У заголовка про лифт 39 % переходов против 35 %. Ясного победителя нет».",
              "В поле **Подзаголовок** укажите «А — сообщение о назначении, Б — заголовок про лифт. По 500 читателей в каждой группе».",
              "В поле **Комментарий под диаграммой** напишите «Разница Б минус А составляет +4 п. п. По данным отчёта, 95%-й доверительный интервал разницы — от −2 до +10 п. п.». В поле **Источники в футере** укажите «Учебный эксперимент редакции, вымышленные данные»."
            ]
          }
        ]
      },
      "en": {
        "title": "Write a headline the data supports",
        "lead": "The newsroom has a new boss. Headline A reads “New editor-in-chief appointed”. Headline B reads “Elevator takes charge of newsroom”.",
        "sections": [
          {
            "title": "Read the experiment report",
            "text": [
              "Download the lesson CSV. Open the editor in a new tab and choose **Data journalist**. On the right, select **Style template → Default**. Under **Size**, set the width to 640 and the height to 540 pixels.",
              "The newsroom randomly split 1,000 readers into two equal groups. Each reader saw one headline. The table gives the percentage of each group who opened the article."
            ],
            "table": [
              [
                "Version",
                "Saw headline",
                "Opened",
                "Rate (%)"
              ],
              [
                "A",
                "500",
                "175",
                "35"
              ],
              [
                "B",
                "500",
                "195",
                "39"
              ]
            ],
            "note": "The report includes the estimated difference in click rates. B minus A is +4 percentage points. The 95% confidence interval for that difference runs from −2 to +10 percentage points. All figures are fictional."
          },
          {
            "title": "Start both columns at zero",
            "steps": [
              "On the left, choose **Data → Load CSV**, open the file and click **Apply**.",
              "Choose **Column**. Set X to Version and Y to “Rate (%)”. Choose **Text → Reset text** and confirm.",
              "Turn on **Value labels → Show**. Under **Number format → Settings for**, choose **Value labels**. Enter % in **Suffix**.",
              "Turn off **Grid → Show** under both **X axis** and **Y axis**. Then choose **Y axis → Position → Hide axis**.",
              "In the right panel, turn off **Plot area → Border**. Both columns start at zero. The labels above them show 35% and 39%."
            ]
          },
          {
            "title": "Separate the observation from the claim",
            "text": [
              "“Elevator headline boosted the click rate” sounds decisive. The column heights show only what happened in this sample. To assess the evidence for a gain, use the interval for the difference in rates from the report.",
              "Zero is inside the range from −2 to +10 percentage points. A decrease, no effect and an increase are all compatible with the data. There is too little evidence to declare a winner or to conclude the headlines are equally effective."
            ]
          },
          {
            "title": "Put the finding into the Text panel",
            "steps": [
              "Set **Title** to “Elevator headline drew a 39% click rate versus 35%. No clear winner yet.”",
              "Set **Subtitle** to “A announced an appointment. B named the elevator. Each group had 500 readers.”",
              "In **Comment below the chart**, enter “The difference, B minus A, was +4 percentage points. The reported 95% confidence interval for the difference was −2 to +10 percentage points.” Set **Footer sources** to “Newsroom experiment with fictional data”."
            ]
          }
        ]
      }
    },
    "facets": {
      "id": "facets",
      "related": [
        "mapping",
        "line",
        "axes",
        "size"
      ],
      "example": "facets",
      "ru": {
        "title": "Фасеты",
        "lead": "Фасеты делят данные на группы и показывают каждую на отдельном графике. В примере поездки сгруппированы по станциям велопроката.",
        "sections": [
          {
            "title": "Как повторить пример",
            "steps": [
              "Скачайте CSV и загрузите его через **Данные → Загрузить CSV**. Проверьте 21 строку и нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Линейный график**. В **Данные → Сопоставление полей** назначьте X — «День», Y — «Поездки». Оставьте ряд пустым.",
              "Выберите **Фасетирование → Одномерное**. В списке **Поле фасетирования** укажите «Станция». Получится отдельная линия для каждой из трёх станций.",
              "Справа в разделе **Фасеты** задайте 3 столбца. В этом же разделе откройте **Ось Y**, выберите **Шкала → Общая** и **Подписи делений → У каждого фасета**.",
              "Включите **Подписи значений → Маркер (линии / области)**. Выберите **Текст → Сбросить тексты** и подтвердите сброс. Оставьте заголовок пустым. Названия станций появятся автоматически. Чтобы увидеть все три графика, нажмите **Вписать в экран**.",
              "Для второго варианта измените только **Фасеты → Ось Y → Шкала** на **Индивидуальная**. Чтобы скачать готовый проект нужного варианта, сначала переключите шкалу над примером в справке."
            ],
            "note": "В роли «Автор» можно включить фасетирование и изменить заголовки. Для настройки расположения и шкал выберите «Дата-журналист» или «Информационный дизайнер». Для узкой версии задайте размер 380 × 780 пикселей и один столбец.",
            "text": [
              "Откройте редактор в новой вкладке. Выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Справа в разделе **Размер** задайте ширину 880 и высоту 320 пикселей."
            ]
          },
          {
            "title": "Одно или два поля",
            "text": [
              "При разбивке по одному полю каждый новый вариант в столбце создаёт график. Станции идут в порядке первого появления в таблице. Пустое значение может создать отдельную группу."
            ],
            "steps": [
              "Скачайте CSV под этим разделом. В нём 35 строк и дополнительное поле «Вид велосипеда». В новой вкладке выберите **Дата-журналист** и шаблон **Стандартный**. Загрузите файл через **Данные → Загрузить CSV → Применить**.",
              "Выберите **Линейный график**. По X укажите «День», по Y — «Поездки». Оставьте поле ряда пустым.",
              "Выберите **Фасетирование → Двумерное**. В поле **Фасеты по столбцам** укажите «Станция», в **Фасеты по строкам** — «Вид велосипеда». Кнопка **Поменять местами** меняет строки и столбцы.",
              "В разделе **Размер** задайте 960 × 560 пикселей. Нажмите **Текст → Сбросить тексты** и подтвердите сброс. Если графики не помещаются на экране, нажмите **Вписать в экран**."
            ],
            "note": "Три станции и два вида дают шесть ячеек. Для «Парка» нет строк с электровелосипедами, поэтому одна ячейка пуста. Продолжите в первой вкладке с тремя графиками.",
            "csv": [
              [
                "Станция",
                "Вид велосипеда",
                "День",
                "Поездки"
              ],
              [
                "Парк",
                "Обычный",
                "Пн",
                42
              ],
              [
                "Парк",
                "Обычный",
                "Вт",
                54
              ],
              [
                "Парк",
                "Обычный",
                "Ср",
                48
              ],
              [
                "Парк",
                "Обычный",
                "Чт",
                68
              ],
              [
                "Парк",
                "Обычный",
                "Пт",
                86
              ],
              [
                "Парк",
                "Обычный",
                "Сб",
                152
              ],
              [
                "Парк",
                "Обычный",
                "Вс",
                134
              ],
              [
                "Вокзал",
                "Обычный",
                "Пн",
                76
              ],
              [
                "Вокзал",
                "Электровелосипед",
                "Пн",
                38
              ],
              [
                "Вокзал",
                "Обычный",
                "Вт",
                91
              ],
              [
                "Вокзал",
                "Электровелосипед",
                "Вт",
                45
              ],
              [
                "Вокзал",
                "Обычный",
                "Ср",
                86
              ],
              [
                "Вокзал",
                "Электровелосипед",
                "Ср",
                42
              ],
              [
                "Вокзал",
                "Обычный",
                "Чт",
                97
              ],
              [
                "Вокзал",
                "Электровелосипед",
                "Чт",
                48
              ],
              [
                "Вокзал",
                "Обычный",
                "Пт",
                103
              ],
              [
                "Вокзал",
                "Электровелосипед",
                "Пт",
                51
              ],
              [
                "Вокзал",
                "Обычный",
                "Сб",
                61
              ],
              [
                "Вокзал",
                "Электровелосипед",
                "Сб",
                30
              ],
              [
                "Вокзал",
                "Обычный",
                "Вс",
                47
              ],
              [
                "Вокзал",
                "Электровелосипед",
                "Вс",
                23
              ],
              [
                "Кампус",
                "Обычный",
                "Пн",
                18
              ],
              [
                "Кампус",
                "Электровелосипед",
                "Пн",
                8
              ],
              [
                "Кампус",
                "Обычный",
                "Вт",
                25
              ],
              [
                "Кампус",
                "Электровелосипед",
                "Вт",
                12
              ],
              [
                "Кампус",
                "Обычный",
                "Ср",
                19
              ],
              [
                "Кампус",
                "Электровелосипед",
                "Ср",
                9
              ],
              [
                "Кампус",
                "Обычный",
                "Чт",
                24
              ],
              [
                "Кампус",
                "Электровелосипед",
                "Чт",
                11
              ],
              [
                "Кампус",
                "Обычный",
                "Пт",
                20
              ],
              [
                "Кампус",
                "Электровелосипед",
                "Пт",
                10
              ],
              [
                "Кампус",
                "Обычный",
                "Сб",
                8
              ],
              [
                "Кампус",
                "Электровелосипед",
                "Сб",
                3
              ],
              [
                "Кампус",
                "Обычный",
                "Вс",
                4
              ],
              [
                "Кампус",
                "Электровелосипед",
                "Вс",
                2
              ]
            ]
          },
          {
            "title": "Расположение графиков",
            "table": [
              [
                "Настройка",
                "Что изменится"
              ],
              [
                "Столбцы",
                "При одном поле нажмите кнопку с числом или введите число вручную. При двух полях размер сетки задают сами данные."
              ],
              [
                "Последний ряд",
                "Поставьте три станции в два столбца. Теперь «Кампус» можно выровнять слева, по центру или справа в нижнем ряду."
              ],
              [
                "Между столбцами и между рядами",
                "Два расстояния в пикселях. Если графики не помещаются, уменьшите их или сделайте документ больше."
              ]
            ]
          },
          {
            "title": "Шкалы и подписи",
            "text": [
              "Выберите шкалу для каждой оси отдельно. **Общая** даёт одинаковые значения на одной высоте. Удобно сравнить число поездок на разных станциях. **Индивидуальная** подбирает диапазон для каждой станции. Так лучше видны изменения внутри недели. Сравнивая разные графики, читайте числа на осях.",
              "Заголовок оси можно повторить, сделать общим или скрыть. Для общей шкалы экономит место вариант **Подписи делений → По внешнему краю**. Для индивидуальных лучше выбрать **У каждого фасета**.",
              "Чтобы соединить совпадающие линии сетки, откройте **Ось X** или **Ось Y**, затем **Сетка → Непрерывная сетка в фасетах**. У гистограммы интервалы общие для всех ячеек. У пузырьковой диаграммы общей остаётся шкала размеров."
            ]
          },
          {
            "title": "Заголовки фасетов",
            "steps": [
              "Слева в разделе **Текст → Заголовок и подзаголовок** найдите **Формат заголовка фасета**. Введите `Станция «{value}»`. Вместо `{value}` появится «Парк», «Вокзал» или «Кампус». В двумерной сетке есть отдельные форматы для строк и столбцов.",
              "Чтобы изменить одно название, нажмите **Редактировать заголовки…**, введите «Северный вокзал» и нажмите **Применить**. Для возврата к общему формату очистите поле и примените снова.",
              "Справа в разделе **Фасеты** можно скрыть заголовки или перенести их вниз. В двумерной сетке переместятся заголовки столбцов. Названия строк останутся слева."
            ]
          },
          {
            "title": "Если раздел не появился",
            "text": [
              "Проверьте роль, режим и поля. Для двумерной сетки нужны два разных столбца. Для возврата к одному графику выберите **Данные → Сопоставление полей → Фасетирование → Отключено**."
            ]
          }
        ]
      },
      "en": {
        "title": "Small multiples",
        "lead": "Small multiples split the data into groups and show each group in its own chart. The example groups bike rides by rental station.",
        "sections": [
          {
            "title": "Recreate the example",
            "steps": [
              "Download the CSV and open it with **Data → Load CSV**. Check for 21 rows, then click **Apply**.",
              "In **Charts → Chart type**, choose **Line**. In **Data → Field mapping**, set X to Day and Y to Rides. Leave the series empty.",
              "Choose **Faceting → One-dimensional**. Select Station under **Facet field**. You will see a separate line for each of the three stations.",
              "Under **Small multiples** on the right, set **Columns** to 3. In the same section, open **Y axis** and choose **Scale → Shared** and **Tick labels → Each facet**.",
              "Enable **Value labels → Marker (lines / areas)**. Choose **Text → Reset text** and confirm. Leave the title blank. Station names appear automatically. Click **Fit to Screen** to see all three charts.",
              "For the second version, change only **Small multiples → Y axis → Scale** to **Independent**. To download that project, switch the scale above the example in Help before choosing **Vizdata project**."
            ],
            "note": "Authors can turn on faceting and edit titles. To change the layout and scales, choose Data journalist or Information designer. For the narrow version, use 380 × 780 pixels and one column.",
            "text": [
              "Open the editor in a new tab. Choose **Data journalist** and **Style template → Default**. Under **Size** on the right, set the width to 880 and the height to 320 pixels."
            ]
          },
          {
            "title": "One or two fields",
            "text": [
              "With one field, each distinct value creates a chart. Stations appear in the order they first occur in the table. A blank entry can create a group of its own."
            ],
            "steps": [
              "Download the CSV below this section. It has 35 rows and an extra Bike type column. In a new editor tab, choose **Data journalist** and the **Default** template. Import the file with **Data → Load CSV → Apply**.",
              "Choose **Line**. Set X to Day and Y to Rides. Leave the series empty.",
              "Choose **Faceting → Two-dimensional**. Set **Facet columns** to Station and **Facet rows** to Bike type. Use **Swap rows and columns** to switch the two fields.",
              "Under **Size**, enter 960 × 560 pixels. Choose **Text → Reset text** and confirm. If the panels extend beyond the canvas, click **Fit to Screen**."
            ],
            "note": "Three stations and two bike types give six cells. Park has no rows for e-bikes, so one cell is empty. Continue in the first tab with the three charts.",
            "csv": [
              [
                "Station",
                "Bike type",
                "Day",
                "Rides"
              ],
              [
                "Park",
                "Standard",
                "Mon",
                42
              ],
              [
                "Park",
                "Standard",
                "Tue",
                54
              ],
              [
                "Park",
                "Standard",
                "Wed",
                48
              ],
              [
                "Park",
                "Standard",
                "Thu",
                68
              ],
              [
                "Park",
                "Standard",
                "Fri",
                86
              ],
              [
                "Park",
                "Standard",
                "Sat",
                152
              ],
              [
                "Park",
                "Standard",
                "Sun",
                134
              ],
              [
                "Central",
                "Standard",
                "Mon",
                76
              ],
              [
                "Central",
                "E-bike",
                "Mon",
                38
              ],
              [
                "Central",
                "Standard",
                "Tue",
                91
              ],
              [
                "Central",
                "E-bike",
                "Tue",
                45
              ],
              [
                "Central",
                "Standard",
                "Wed",
                86
              ],
              [
                "Central",
                "E-bike",
                "Wed",
                42
              ],
              [
                "Central",
                "Standard",
                "Thu",
                97
              ],
              [
                "Central",
                "E-bike",
                "Thu",
                48
              ],
              [
                "Central",
                "Standard",
                "Fri",
                103
              ],
              [
                "Central",
                "E-bike",
                "Fri",
                51
              ],
              [
                "Central",
                "Standard",
                "Sat",
                61
              ],
              [
                "Central",
                "E-bike",
                "Sat",
                30
              ],
              [
                "Central",
                "Standard",
                "Sun",
                47
              ],
              [
                "Central",
                "E-bike",
                "Sun",
                23
              ],
              [
                "Campus",
                "Standard",
                "Mon",
                18
              ],
              [
                "Campus",
                "E-bike",
                "Mon",
                8
              ],
              [
                "Campus",
                "Standard",
                "Tue",
                25
              ],
              [
                "Campus",
                "E-bike",
                "Tue",
                12
              ],
              [
                "Campus",
                "Standard",
                "Wed",
                19
              ],
              [
                "Campus",
                "E-bike",
                "Wed",
                9
              ],
              [
                "Campus",
                "Standard",
                "Thu",
                24
              ],
              [
                "Campus",
                "E-bike",
                "Thu",
                11
              ],
              [
                "Campus",
                "Standard",
                "Fri",
                20
              ],
              [
                "Campus",
                "E-bike",
                "Fri",
                10
              ],
              [
                "Campus",
                "Standard",
                "Sat",
                8
              ],
              [
                "Campus",
                "E-bike",
                "Sat",
                3
              ],
              [
                "Campus",
                "Standard",
                "Sun",
                4
              ],
              [
                "Campus",
                "E-bike",
                "Sun",
                2
              ]
            ]
          },
          {
            "title": "Chart layout",
            "table": [
              [
                "Setting",
                "What changes"
              ],
              [
                "Columns",
                "With one field, click a number or type it. With two fields the data sets the grid size."
              ],
              [
                "Last row",
                "Use two columns for three stations. Campus can now sit on the left, in the centre or on the right of the bottom row."
              ],
              [
                "Column gap and row gap",
                "These are distances in pixels. Reduce them or enlarge the document if the charts do not fit."
              ]
            ]
          },
          {
            "title": "Scales and labels",
            "text": [
              "Set each axis separately. With a **Shared** scale, the same height means the same number. Use it to compare stations. An **Independent** scale fits each station’s data. It makes changes during the week easier to see. Check the axis numbers when comparing panels.",
              "Repeat the axis title, share it or hide it. With a shared scale, **Tick labels → Outer edge** saves space. With independent scales keep **Each facet**.",
              "To connect matching gridlines, open **X axis** or **Y axis**, then **Grid → Continuous grid across facets**. Histogram bins remain the same for every panel. Bubbles share one size scale."
            ]
          },
          {
            "title": "Facet titles",
            "steps": [
              "Under **Text → Title and subtitle**, find **Facet title format**. Type `{value} station`. The editor inserts Park, Central or Campus in place of `{value}`. A two-dimensional grid has separate formats for rows and columns.",
              "To rename one title, click **Edit titles…**, enter “North Station” and click **Apply**. Clear the field and apply again to restore the shared format.",
              "In **Small multiples** on the right, hide titles or move them below the charts. In a two-dimensional grid, the position setting moves column titles. Row labels stay on the left."
            ]
          },
          {
            "title": "If the section is missing",
            "text": [
              "Check the role, mode and fields. A two-dimensional grid needs two different columns. To return to a single chart, choose **Data → Field mapping → Faceting → Off**."
            ]
          }
        ]
      }
    },
    "glossary": {
      "id": "glossary",
      "related": [
        "basics",
        "mapping",
        "format"
      ],
      "example": null,
      "ru": {
        "title": "Словарь",
        "lead": "Здесь собраны слова из редактора. Каждое можно проверить на маленьком примере.",
        "sections": [
          {
            "title": "В таблице",
            "table": [
              [
                "Слово",
                "Что означает"
              ],
              [
                "Данные",
                "То, что вы записали. Например, число поездок по дням."
              ],
              [
                "Строка, наблюдение",
                "Одна запись поперёк таблицы. Например, «Пн, 84»."
              ],
              [
                "Столбец, поле",
                "Один признак сверху вниз. В столбце «День» записаны дни недели."
              ],
              [
                "Ячейка",
                "Одно место в таблице на пересечении строки и столбца."
              ],
              [
                "Категория",
                "Название группы, например «Театр» или «Шахматы»."
              ],
              [
                "Показатель",
                "Величина, которую сравнивают. Например, время в минутах."
              ],
              [
                "Пропуск",
                "Результат неизвестен. Ноль — известный результат."
              ],
              [
                "Сопоставление полей",
                "Выбор столбца для каждого элемента диаграммы. Например, из «Поездок» получаются высоты столбцов."
              ],
              [
                "Локаль",
                "Правила записи дат, чисел и времени. Выберите **Данные → Локаль данных**. Например, в режиме «Автор» половина отображается как 0,5 в русской локали и как 0.5 в английской."
              ]
            ]
          },
          {
            "title": "На диаграмме",
            "table": [
              [
                "Слово",
                "Что означает"
              ],
              [
                "Оси X и Y",
                "X идёт по горизонтали, Y по вертикали. У точки (3, 5) значение X равно 3, Y равно 5."
              ],
              [
                "Шкала",
                "Правило, которое превращает число в высоту, положение, площадь или цвет."
              ],
              [
                "Диапазон",
                "От какого до какого значения идёт шкала. Например, от 0 до 200."
              ],
              [
                "Засечка и шаг",
                "Засечка — метка на оси. Шаг — расстояние между соседними значениями, например 10, 20, 30 с шагом 10."
              ],
              [
                "Ряд данных",
                "Связанные значения. Посещения одного кружка по месяцам образуют ряд."
              ],
              [
                "Легенда",
                "Ключ к цветам и знакам. Например, синий обозначает март, жёлтый — апрель."
              ],
              [
                "Маркер",
                "Знак в месте измерения, например кружок на линии."
              ],
              [
                "Фасет",
                "Одна из нескольких диаграмм для разных групп. Включите **Данные → Фасетирование**, чтобы разбить график, например, по филиалам."
              ],
              [
                "Холст",
                "Рабочее место в центре редактора. На нём расположен документ."
              ]
            ]
          },
          {
            "title": "В расчётах",
            "table": [
              [
                "Слово",
                "Пример"
              ],
              [
                "Доля",
                "3 красных шара из 12. Доля красных равна 3 ÷ 12 = 0,25 = 25 %."
              ],
              [
                "Процентный пункт",
                "Рост с 20 % до 30 % равен 10 процентным пунктам. Относительно прежних 20 % это рост на 50 %."
              ],
              [
                "Среднее",
                "Сложите 2, 4 и 12, затем разделите на 3. Получится 6."
              ],
              [
                "Медиана",
                "Середина упорядоченного списка. У 2, 4, 12 это 4. При чётном числе значений берут среднее двух центральных."
              ],
              [
                "Интервал и частота",
                "Интервал объединяет близкие значения. Частота показывает, сколько наблюдений в него попало."
              ]
            ]
          },
          {
            "title": "В файлах",
            "table": [
              [
                "Формат",
                "Что внутри"
              ],
              [
                "CSV",
                "Таблица в текстовом виде. Значения разделяют, например, запятыми."
              ],
              [
                "JSON",
                "Файл с данными и настройками проекта или только правилами оформления шаблона. При загрузке важен вид файла."
              ],
              [
                "PNG",
                "Картинка из точек — пикселей. Подходит для слайдов и сообщений."
              ],
              [
                "SVG",
                "Рисунок из фигур, линий и текста. Можно увеличить без размытия линий."
              ]
            ]
          }
        ]
      },
      "en": {
        "title": "Glossary",
        "lead": "Here are terms you will see in the editor. Each has a small example.",
        "sections": [
          {
            "title": "In a table",
            "table": [
              [
                "Term",
                "What it means"
              ],
              [
                "Data",
                "Recorded information, such as a ride count for each day."
              ],
              [
                "Row, observation",
                "One record across a table, such as “Mon, 84”."
              ],
              [
                "Column, field",
                "One property down the table. The Day column contains weekdays."
              ],
              [
                "Cell",
                "A single place where a row meets a column."
              ],
              [
                "Category",
                "A group name, such as Drama or Chess."
              ],
              [
                "Measure",
                "A quantity to compare, such as time in minutes."
              ],
              [
                "Missing value",
                "An unknown result. Zero is a known result."
              ],
              [
                "Field mapping",
                "Choosing a table column for each part of a chart. Rides might set column heights."
              ],
              [
                "Locale",
                "Conventions for numbers, dates and times. Choose **Data → Data locale**. For example, in Author mode a half appears as 0.5 in the US locale and 0,5 in the Russian locale."
              ]
            ]
          },
          {
            "title": "On a chart",
            "table": [
              [
                "Term",
                "What it means"
              ],
              [
                "X and Y axes",
                "X runs horizontally and Y vertically. The point (3, 5) has X equal to 3 and Y equal to 5."
              ],
              [
                "Scale",
                "A rule that turns a number into height, position, area or colour."
              ],
              [
                "Range",
                "The span of the scale, for example 0 to 200."
              ],
              [
                "Tick and step",
                "A tick is a mark on an axis. The step is the difference between neighbouring values. The step in 10, 20, 30 is 10."
              ],
              [
                "Series",
                "Related values. Visits to a single club across several months form a series."
              ],
              [
                "Legend",
                "A key to colours and symbols. For example, blue means March and yellow means April."
              ],
              [
                "Marker",
                "A symbol at a measurement, such as a dot on a line."
              ],
              [
                "Small multiple (facet)",
                "One of several charts drawn in the same way for different groups. Use **Data → Faceting** to split a chart by branch, for example."
              ],
              [
                "Canvas",
                "The workspace in the middle of the editor that holds your document."
              ]
            ]
          },
          {
            "title": "In calculations",
            "table": [
              [
                "Term",
                "Example"
              ],
              [
                "Share",
                "3 red balls out of 12. The red share is 3 ÷ 12 = 0.25 = 25%."
              ],
              [
                "Percentage point",
                "An increase from 20% to 30% is 10 percentage points. Relative to the original 20%, this is 50% growth."
              ],
              [
                "Mean",
                "Add 2, 4 and 12 and divide by 3. The result is 6."
              ],
              [
                "Median",
                "The middle of a sorted list. For 2, 4, 12 it is 4. For an even count, average the two middle values."
              ],
              [
                "Bin and frequency",
                "A bin groups nearby values. Frequency is the number of observations in that bin."
              ]
            ]
          },
          {
            "title": "In files",
            "table": [
              [
                "Format",
                "What it holds"
              ],
              [
                "CSV",
                "A plain text table. A character such as a comma separates values."
              ],
              [
                "JSON",
                "A file holding project data and settings, or template styling alone. Load it using the matching command."
              ],
              [
                "PNG",
                "An image made of pixels, useful for slides and messages."
              ],
              [
                "SVG",
                "A drawing of shapes, lines and text. Lines stay sharp as you zoom in."
              ]
            ]
          }
        ]
      }
    },
    "review": {
      "id": "review",
      "reading": "https://clauswilke.com/dataviz/figure-titles-captions.html",
      "related": [
        "text",
        "axes",
        "colors",
        "export"
      ],
      "ru": {
        "title": "Проверка перед публикацией",
        "lead": "Перед выпуском сопоставьте таблицу, диаграмму и заголовок. Весь материал можно подготовить в редакторе.",
        "sections": [
          {
            "title": "Проверьте данные",
            "bullets": [
              "Откройте **Данные → Таблица**. Найдите строки с самым большим и самым маленьким значениями и сверьте их с диаграммой.",
              "Убедитесь, что в таблице нет лишней строки с итогом. Для сравнения частей проверьте, что каждая часть посчитана ровно раз.",
              "Сверьте единицы измерения в заголовках столбцов и на осях. У процентов уточните, от какого общего числа считали.",
              "Различайте отсутствие данных и ноль. Поясните важные пропуски в поле **Текст → Комментарий под диаграммой**."
            ]
          },
          {
            "title": "Проверьте рисунок",
            "bullets": [
              "Прочитайте шкалу. Одинаковая длина столбцов должна означать одинаковые величины. При сравнении длин покажите ноль.",
              "Если у каждого столбца или бруска уже стоит число, уберите сетку и числовую ось. Выключите **Зона построения → Рамка**. Если подписи теснятся, замените их шкалой и лёгкой сеткой. Проверьте, что единицы измерения видны.",
              "Сверьте первую и последнюю подписи, легенду, источник и самые длинные названия в окне предпросмотра.",
              "Если на линейном графике два ряда, выберите роль **Дата-журналист**. Откройте **Концевые подписи**, включите **Справа (конец линии)** и проверьте, что в группе **Содержание подписи** включена **Подпись ряда**. Так линии можно различить по названиям."
            ]
          },
          {
            "title": "Проверьте слова",
            "text": [
              "Во вторник было 10 поездок, в среду 15, в четверг 11. Заголовок «Число поездок растёт» скроет спад в четверг. Точнее будет «После пика в среду число поездок снизилось с 15 до 11». В подзаголовке назовите период, внизу — источник. Если данные вымышлены, укажите это.",
              "Для опроса назовите участников, даты, размер выборки и способ отбора. Для сравнения групп укажите знаменатели и неопределённость разницы. Отделяйте наблюдаемую связь от утверждения о причине."
            ]
          },
          {
            "title": "Передайте подходящий файл",
            "text": [
              "Для публикации выберите **Экспорт → PNG 2×**. Для правок в Vizdata нажмите **Проект → Сохранить**. В JSON попадут все столбцы загруженной таблицы, даже если на графике видны только два. Перед отправкой проверьте их через **Данные → Таблица**."
            ]
          }
        ]
      },
      "en": {
        "title": "Before you publish",
        "lead": "Before publishing, compare the table, chart and headline in the editor.",
        "sections": [
          {
            "title": "Check the data",
            "bullets": [
              "Open **Data → Table**. Find the largest and smallest values and compare them with the chart.",
              "Look for an extra total row. For a parts-of-a-whole comparison, make sure each part is counted exactly once.",
              "Compare the units in the column headers and axis titles. For a percentage, identify the total it refers to.",
              "Keep missing values distinct from zero. Explain important gaps under **Text → Comment below the chart**."
            ]
          },
          {
            "title": "Check the drawing",
            "bullets": [
              "Read the scale. Equal bar lengths should stand for equal values. Show zero when comparing lengths.",
              "If every bar or column has a value label, hide the grid and value axis. Turn off **Plot area → Border**. If the labels crowd each other, use a scale with light gridlines instead. Check that the units are still clear.",
              "In the preview, read the first and last labels, legend, source and longest names.",
              "For a line chart with two series, choose **Data journalist**. Open **End labels** and turn on **Right (line end)**. Under **Label content**, turn on **Series label** so readers can tell the lines apart by name."
            ]
          },
          {
            "title": "Check the wording",
            "text": [
              "There were 10 rides on Tuesday, 15 on Wednesday and 11 on Thursday. “Rides keep climbing” hides Thursday’s drop. Try “Rides fell from 15 to 11 after Wednesday’s peak”. Put the time period in the subtitle and the source at the bottom. Say when the data is fictional.",
              "For a survey, identify the participants, dates, sample size and selection method. For groups, give the denominators and the uncertainty in the difference. Distinguish an observed association from a causal claim."
            ]
          },
          {
            "title": "Share the right file",
            "text": [
              "For publication, choose **Export → PNG 2×**. For further edits in Vizdata, select **Project → Save**. The JSON includes every column of your imported table, even if the chart shows just two. Review them under **Data → Table** before sharing."
            ]
          }
        ]
      }
    },
    "practice": {
      "id": "practice",
      "targets": ["barSimple", "barStackNorm", "line", "dumbbellH", "facets", "dumbbellH"],
      "related": [
        "download",
        "lesson",
        "basics",
        "select",
        "review"
      ],
      "ru": {
        "title": "Практикум с ответами",
        "lead": "Откройте каждое задание в новой вкладке редактора. Выберите роль **Дата-журналист** и **Шаблон оформления → Стандартный**. Скачайте CSV под заданием. В разделе **Данные** нажмите **Загрузить CSV**, откройте файл и нажмите **Применить**. После выбора полей сбросьте старые заголовки через **Текст → Сбросить тексты**. Все данные вымышлены.",
        "sections": [
          {
            "title": "1. Начало недели и выходные",
            "csv": "barSimple",
            "text": [
              "Выберите **Столбчатая**. По оси X укажите «День», по оси Y — «Поездки». Включите **Подписи значений → Показывать**. Выключите сетку на обеих осях и выберите **Ось Y → Расположение → Убрать ось**. Справа выключите **Зона построения → Рамка**.",
              "Когда поездок было больше, за понедельник и вторник вместе или за субботу и воскресенье вместе? По подписям столбцов найдите обе суммы и разницу между ними."
            ],
            "note": "За понедельник и вторник было 84 + 126 = 210 поездок, за субботу и воскресенье — 238 + 196 = 434. В выходные было на 434 − 210 = 224 поездки больше."
          },
          {
            "title": "2. Число участников и их доля",
            "csv": [
              [
                "Класс",
                "Участие в кружках",
                "Ученики"
              ],
              [
                "A",
                "Ходят",
                18
              ],
              [
                "A",
                "Не ходят",
                12
              ],
              [
                "B",
                "Ходят",
                15
              ],
              [
                "B",
                "Не ходят",
                5
              ]
            ],
            "text": [
              "Выберите **Столбчатая с группировкой**. По X укажите «Класс», по Y — «Ученики», в поле ряда — «Участие в кружках». Сравните столбцы «Ходят». В каком классе в кружки ходит больше учеников? Для точного сравнения включите **Подписи значений → Показывать**. Уберите ось Y и сетку на обеих осях. Справа выключите **Зона построения → Рамка**.",
              "Смените тип на **Столбчатая нормированная**. В разделе **Подписи значений** выберите **По центру**. В каком классе выше доля участников?"
            ],
            "note": "В классе A в кружки ходят 18 учеников, а в классе B — 15. Чтобы сравнить доли, разделите число участников на число учеников в каждом классе. В классе A это 18 из 30 (60 %), в классе B — 15 из 20 (75 %). Доля выше в классе B."
          },
          {
            "title": "3. Пропущенный замер",
            "csv": [
              [
                "День",
                "Высота (см)"
              ],
              [
                "Вт",
                4
              ],
              [
                "Ср",
                5
              ],
              [
                "Чт",
                ""
              ],
              [
                "Пт",
                9
              ],
              [
                "Сб",
                10
              ]
            ],
            "text": [
              "Выберите **Линейный график**. По X укажите «День», по Y — «Высота (см)». Оставьте поле ряда пустым. В четверг росток не измеряли. Сохраните строку «Чт» с пустой ячейкой высоты.",
              "Какой вариант в меню **Данные → Пропуски в линии** покажет пропуск? Почему нельзя вписать ноль?"
            ],
            "note": "Выберите **Разрывать линию**. Четверг останется на оси X. На графике будут два отрезка, от вторника до среды и от пятницы до субботы. Ноль означал бы, что в четверг измерили высоту и получили 0 см."
          },
          {
            "title": "4. Время в пути до и после",
            "csv": "dumbbellH",
            "text": [
              "В таблице указано время в пути до и после изменения маршрутов, в минутах. Выберите **Гантельная горизонтальная**. В поле **Где находятся ряды** выберите **В отдельных столбцах**. По Y укажите «Маршрут», первым рядом назначьте «До», вторым — «После».",
              "На каком маршруте время в пути изменилось сильнее всего? На сколько минут и в какую сторону? Где поездка стала дольше? Сравните расстояния между точками, затем сверьте точные числа в **Данные → Таблица**."
            ],
            "note": "Самый длинный отрезок у маршрута «У моста». Точка «После» левее точки «До». Время сократилось с 34 до 19 минут, то есть на 15 минут. На маршруте «У реки» время выросло с 17 до 21 минуты, то есть на 4 минуты."
          },
          {
            "title": "5. Два способа прочитать неделю",
            "csv": "facets",
            "text": [
              "Выберите **Линейный график**. По X укажите «День», по Y — «Поездки». Оставьте поле ряда пустым. В разделе **Данные** выберите **Фасетирование → Одномерное**, поле «Станция». Оставьте числовую шкалу и горизонтальную сетку. Подписи у каждой точки здесь будут мешать сравнению линий.",
              "Справа откройте **Фасеты → Ось Y → Шкала**. Выберите **Индивидуальная**. В какой день на станции «Кампус» было больше всего поездок? Переключитесь на общую шкалу. Какая станция лидировала в этот день?"
            ],
            "note": "На станции «Кампус» больше всего поездок было во вторник (37). В этот день лидировал «Вокзал» со 136 поездками. У станции «Парк» было 54 поездки. На общей шкале одна и та же высота означает одно и то же число поездок."
          },
          {
            "title": "6. Мини-проект о двух турах",
            "csv": [
              [
                "Команда",
                "Тур",
                "Баллы"
              ],
              [
                "Маяк",
                "Тур 1",
                12
              ],
              [
                "Маяк",
                "Тур 2",
                16
              ],
              [
                "Искра",
                "Тур 1",
                8
              ],
              [
                "Искра",
                "Тур 2",
                15
              ],
              [
                "Ветер",
                "Тур 1",
                14
              ],
              [
                "Ветер",
                "Тур 2",
                13
              ]
            ],
            "text": [
              "Выберите **Гантельная горизонтальная**. В поле **Где находятся ряды** выберите **В одном столбце**. По X укажите «Баллы», по Y — «Команда». В поле **Столбец с названиями рядов** выберите «Тур». Первый ряд — «Тур 1», второй — «Тур 2».",
              "По исходным данным определите, кто прибавил больше всего, а кто набрал больше всего баллов во втором туре. Для точного расчёта откройте **Данные → Таблица**.",
              "В разделе **Текст** укажите «Баллы» в заголовке оси X и «Данные вымышлены» в комментарии. Сохраните PNG через **Экспорт → PNG 2×** и JSON через **Проект → Сохранить**. После проверки можете изменить баллы в разделе **Данные → Таблица**, нажать **Применить** и повторить сравнение."
            ],
            "note": "Вычтите из баллов второго тура баллы первого. «Искра» прибавила 7 баллов (15 − 8), «Маяк» прибавил 4 (16 − 12), «Ветер» потерял 1 (13 − 14). Больше всех прибавила «Искра», а во втором туре победил «Маяк» с 16 баллами."
          }
        ]
      },
      "en": {
        "title": "Practice with answers",
        "lead": "Start each task in a new editor tab. Choose **Data journalist** and **Style template → Default**. Download the CSV below the task. Select **Data → Load CSV**, open the file and click **Apply**. After mapping the fields, choose **Text → Reset text** to clear the old titles. All data is fictional.",
        "sections": [
          {
            "title": "1. Start of the week or weekend?",
            "csv": "barSimple",
            "text": [
              "Choose **Column**. Set X to Day and Y to Rides. Turn on **Value labels → Show**. Turn off the grid on both axes and choose **Y axis → Position → Hide axis**. On the right, turn off **Plot area → Border**.",
              "Which pair of days had more rides in total, Monday and Tuesday or Saturday and Sunday? Use the labels above the columns to find the difference between the two totals."
            ],
            "note": "The weekend had 224 more rides. Monday and Tuesday had 84 + 126 = 210 rides. Saturday and Sunday had 238 + 196 = 434. The difference is 434 − 210 = 224."
          },
          {
            "title": "2. Club members and their share",
            "csv": [
              [
                "Class",
                "Club membership",
                "Students"
              ],
              [
                "A",
                "Members",
                18
              ],
              [
                "A",
                "Non-members",
                12
              ],
              [
                "B",
                "Members",
                15
              ],
              [
                "B",
                "Non-members",
                5
              ]
            ],
            "text": [
              "Choose **Grouped column**. Set X to Class, Y to Students and Series to Club membership. Compare the Members columns. Which class has more club members? For exact counts, turn on **Value labels → Show**. Hide the Y axis and both grids. On the right, turn off **Plot area → Border**.",
              "Switch to **100% stacked column**. Under **Value labels**, select **Center**. Which class has the larger share of members?"
            ],
            "note": "Class A has more members, 18 versus 15. Class B has the larger share. Divide the number of members by the total for each class. In B, 15 out of 20 students are members (75%). In A, 18 out of 30 are members (60%)."
          },
          {
            "title": "3. A missing measurement",
            "csv": [
              [
                "Day",
                "Height (cm)"
              ],
              [
                "Tue",
                4
              ],
              [
                "Wed",
                5
              ],
              [
                "Thu",
                ""
              ],
              [
                "Fri",
                9
              ],
              [
                "Sat",
                10
              ]
            ],
            "text": [
              "Choose **Line**. Set X to Day and Y to Height (cm). Leave Series empty. Nobody measured the shoot on Thursday. Keep the Thu row and leave the height blank.",
              "Which setting under **Data → Missing line values** shows the gap? Why would entering zero be misleading?"
            ],
            "note": "Choose **Break the line**. Thursday stays on the X axis. One segment runs from Tuesday to Wednesday and another from Friday to Saturday. Zero would mean someone measured the shoot and recorded a height of 0 cm."
          },
          {
            "title": "4. Travel time before and after",
            "csv": "dumbbellH",
            "text": [
              "The table shows travel times in minutes before and after the routes changed. Choose **Horizontal dumbbell**. Set **Series location** to **In separate columns**. Set Y to Route, the first series to Before and the second to After.",
              "Which route had the largest change in travel time? Was that trip faster or slower, and by how many minutes? On which route did travel time increase? Compare the gaps between the dots, then check the exact times under **Data → Table**."
            ],
            "note": "Bridge has the longest segment. Its After dot is to the left of its Before dot. The trip took 19 minutes instead of 34, saving 15 minutes. On the River route, travel time rose from 17 to 21 minutes, an increase of 4 minutes."
          },
          {
            "title": "5. Read a week two ways",
            "csv": "facets",
            "text": [
              "Choose **Line**. Set X to Day and Y to Rides. Leave Series empty. Under **Data**, choose **Faceting → One-dimensional** and set the facet field to Station. Keep the numeric scale and horizontal gridlines. Labeling every point would make the lines harder to compare.",
              "On the right, go to **Small multiples → Y axis → Scale**. Choose **Independent**. On which day did Campus have the most rides? Switch to **Shared**. Which station led on that day?"
            ],
            "note": "Campus peaked on Tuesday with 37 rides. Central led that day with 136 rides. Park had 54. A shared scale lets you compare the heights of the points across all three charts."
          },
          {
            "title": "6. A two-round mini project",
            "csv": [
              [
                "Team",
                "Round",
                "Score"
              ],
              [
                "Beacon",
                "Round 1",
                12
              ],
              [
                "Beacon",
                "Round 2",
                16
              ],
              [
                "Spark",
                "Round 1",
                8
              ],
              [
                "Spark",
                "Round 2",
                15
              ],
              [
                "Wind",
                "Round 1",
                14
              ],
              [
                "Wind",
                "Round 2",
                13
              ]
            ],
            "text": [
              "Choose **Horizontal dumbbell**. Set **Series location** to **In one column**. Set X to Score, Y to Team and **Series name column** to Round. Choose Round 1 for the first series and Round 2 for the second.",
              "Use the original scores. Which team improved the most? Which team scored the most points in the second round? For the exact scores, open **Data → Table**.",
              "Under **Text**, enter “Points” as the X axis title and “Fictional data” as the comment. Save a PNG via **Export → PNG 2×** and an editable JSON file via **Project → Save**. After checking your answer, try changing the scores under **Data → Table**. Click **Apply** and compare the teams again."
            ],
            "note": "Subtract each team’s first score from its second. Spark gained 7 points (15 − 8), Beacon gained 4 (16 − 12) and Wind lost 1 (13 − 14). Spark improved the most, while Beacon won round 2 with 16 points."
          }
        ]
      }
    },
    "faq": {
      "id": "faq",
      "related": [
        "interface",
        "table",
        "export",
        "project"
      ],
      "ru": {
        "title": "Частые вопросы",
        "lead": "Найдите признак проблемы. Сначала проверьте самый простой вариант и сохраните копию работы перед сменой данных.",
        "sections": [
          {
            "title": "Почему на телефоне нет редактора?",
            "text": [
              "Справку можно читать на телефоне. Для построения диаграмм откройте Vizdata на ноутбуке или настольном компьютере. Если на компьютере видна только заставка, разверните окно браузера."
            ]
          },
          {
            "title": "Не вижу нужную настройку. Где она?",
            "text": [
              "Проверьте роль над левой панелью. Для доступа ко всем настройкам выберите «Информационный дизайнер». Некоторые разделы появляются только у подходящего типа графика. Например, цветовая шкала нужна тепловой карте."
            ]
          },
          {
            "title": "Как открыть таблицу из Excel?",
            "text": [
              "Скопируйте ячейки вместе с заголовками. Выберите **Данные → Таблица → Вставить из буфера**. Если браузер запретил доступ, вставьте данные в появившееся поле через `Ctrl+V` или `⌘V`. Проверьте столбцы и нажмите **Применить**. Можно также сохранить лист в CSV с кодировкой UTF-8 и выбрать **Данные → Загрузить CSV**."
            ]
          },
          {
            "title": "Вся строка попала в одну ячейку",
            "text": [
              "Загрузите файл через **Данные → Загрузить CSV**. До правки ячеек в блоке **Формат исходных данных** проверьте **Разделитель полей**. Для строки «Май,12» выберите запятую. Убедитесь, что «Май» и 12 попали в разные столбцы, и нажмите **Применить**."
            ]
          },
          {
            "title": "Число выглядит как текст",
            "text": [
              "При загрузке CSV проверьте **Формат исходных данных → Десятичный знак** и **Разделитель разрядов**. Распознанные числа выровнены вправо. Уберите «кг» из ячеек и напишите единицы в названии оси."
            ]
          },
          {
            "title": "День и месяц поменялись местами",
            "text": [
              "При загрузке CSV откройте **Формат исходных данных → Дата** и выберите порядок, как в файле. Проверьте строку с днём больше 12. Для обмена удобно писать дату в виде 2026-04-23. Если вы уже нажали **Применить**, загрузите исходный CSV заново."
            ]
          },
          {
            "title": "У категории несколько значений",
            "text": [
              "Если для каждого кружка есть отдельная строка на каждый месяц, выберите **Диаграммы → Вид графика → Столбчатая с группировкой**. В разделе **Данные** по оси X укажите кружок, по Y — число посещений. В поле **Ряд / серия (цвет)** выберите месяц. Для сравнения итогов сначала сложите посещения по каждому кружку."
            ]
          },
          {
            "title": "Почему все столбцы одинаковой высоты?",
            "text": [
              "На нормированной диаграмме каждый столбец равен 100 %. Для сравнения итогов выберите вариант с накоплением. Если у категории одно число, выберите простую столбчатую."
            ]
          },
          {
            "title": "Почему нет раздела «Фасеты»?",
            "text": [
              "Выберите роль **Дата-журналист** или **Информационный дизайнер**. Слева в разделе **Данные** выберите **Фасетирование → Одномерное**, затем укажите **Поле фасетирования**. Справа появится раздел **Фасеты**. Для режима **Двумерное** укажите два разных поля, для столбцов и для строк."
            ]
          },
          {
            "title": "Что делать, если текст не помещается?",
            "text": [
              "Сократите длинные подписи или выберите горизонтальные бруски. Попробуйте увеличить ширину документа, уменьшить число подписей на оси или перенести легенду. Увеличение масштаба просмотра меняет только вид на экране."
            ]
          },
          {
            "title": "После загрузки CSV остался чужой заголовок",
            "text": [
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Это очистит и другие подписи, а оси получат имена столбцов. Введите новый заголовок и источник. Если меняете только заголовок, отредактируйте поле **Текст → Заголовок**."
            ]
          },
          {
            "title": "Как продолжить работу завтра?",
            "text": [
              "Нажмите «Проект → Сохранить». Проверьте, что скачался JSON проекта. Откройте его через «Проект → Загрузить». Шаблон хранит оформление, а PNG — только готовую картинку."
            ]
          },
          {
            "title": "Как отменить неудачную правку?",
            "text": [
              "Завершите ввод в текстовом поле. На панели истории нажмите стрелку отмены. Если ошиблись в окне таблицы и ещё ничего не применили, закройте окно без применения. Перед большими изменениями сохраните копию проекта."
            ]
          },
          {
            "title": "Почему в SVG другой шрифт?",
            "text": [
              "В разделе **Экспорт** отключите **Упростить SVG**, включите **Встраивать шрифты в SVG** и снова нажмите **SVG**. Для упрощённого SVG шрифты нужно установить на другом компьютере. Для слайда можно взять **PNG 2×**."
            ]
          },
          {
            "title": "Как сообщить об ошибке?",
            "text": [
              "Нажмите «Сообщить о баге» внизу редактора. Укажите версию, браузер, роль, тип диаграммы и шаги, после которых возникает проблема. Приведите короткий вымышленный пример и опишите ожидаемый результат. Уберите из вложений личные данные."
            ]
          }
        ]
      },
      "en": {
        "title": "Frequently asked questions",
        "lead": "Find the symptom that matches your problem. Try the simplest check first and save a copy before replacing your data.",
        "sections": [
          {
            "title": "Why can’t I edit on a phone?",
            "text": [
              "You can read the help on a phone. To make charts, open Vizdata on a laptop or desktop. If you see only the introduction on a computer, maximise your browser window."
            ]
          },
          {
            "title": "Why is a control missing?",
            "text": [
              "Check the role above the left panel. Choose Information designer for the full set of controls. Some sections only appear for matching charts. A heatmap, for instance, uses a colour scale."
            ]
          },
          {
            "title": "How do I use an Excel sheet?",
            "text": [
              "Copy the cells including headers. Choose **Data → Table → Paste from clipboard**. If the browser blocks clipboard access, press `Ctrl+V` or `⌘V` in the field that appears. Check the columns and click **Apply**. Alternatively, save the sheet as a UTF-8 CSV and choose **Data → Load CSV**."
            ]
          },
          {
            "title": "A whole row is in one cell",
            "text": [
              "Choose **Data → Load CSV**. Before editing any cells, check **Source format → Field delimiter**. For a row such as “May,12”, choose the comma. Check that May and 12 are in separate columns, then click **Apply**."
            ]
          },
          {
            "title": "A number looks like text",
            "text": [
              "When you load a CSV, check **Decimal separator** and **Thousands separator** under **Source format**. The editor aligns recognized numbers to the right. Remove “kg” from cells and put units in the axis title."
            ]
          },
          {
            "title": "Day and month are reversed",
            "text": [
              "When you load a CSV, choose the order used in the file under **Source format → Date**. Check a date with a day above 12. To share data, use a date such as 2026-04-23. If you have already clicked **Apply**, reload the original CSV."
            ]
          },
          {
            "title": "A category has several values",
            "text": [
              "If each row represents a club and a month, choose **Charts → Chart type → Grouped column**. In **Data**, set the X axis to the club, the Y axis to the visit count and **Series (color)** to the month. To compare totals, add up the visits for each club first."
            ]
          },
          {
            "title": "Why are all columns equally high?",
            "text": [
              "Each column in a 100% stacked chart totals 100%. Choose a stacked chart to compare totals. If each category has just one number, use a simple column chart."
            ]
          },
          {
            "title": "Why is Small multiples missing?",
            "text": [
              "Choose **Data journalist** or **Information designer**. Under **Data** on the left, choose **Faceting → One-dimensional** and select a **Facet field**. The **Small multiples** section appears on the right. In **Two-dimensional** mode, choose two different fields for **Facet columns** and **Facet rows**."
            ]
          },
          {
            "title": "What if text does not fit?",
            "text": [
              "Shorten labels or choose horizontal bars. Try a wider document, fewer axis labels or a different legend layout. Zoom changes only the view on screen."
            ]
          },
          {
            "title": "The previous title is still there after loading a CSV",
            "text": [
              "Choose **Text → Reset text** and confirm. This also clears other captions and restores the column names as axis titles. Enter your title and source. If only the title needs changing, edit **Text → Title** directly."
            ]
          },
          {
            "title": "How do I continue tomorrow?",
            "text": [
              "Choose Project → Save and check that the project JSON downloaded. Reopen it with Project → Load. A template stores styling and a PNG holds only an image."
            ]
          },
          {
            "title": "How do I undo an edit?",
            "text": [
              "Finish editing the text field. Use the undo arrow in the history controls. If a table change has not been applied yet, close the table without applying it. Save a project copy before large changes."
            ]
          },
          {
            "title": "Why does an SVG show a different font?",
            "text": [
              "Under **Export**, turn off **Simplify SVG**, turn on **Embed fonts in SVG** and click **SVG** again. Simplified SVG needs the fonts installed on the other computer. For slides, you can also use **PNG 2×**."
            ]
          },
          {
            "title": "How can I report a bug?",
            "text": [
              "Use Report a bug in the editor footer. Include the version, browser, role, chart type and the steps that trigger the problem. Use a short fictional example and describe what you expected. Remove personal data from attachments."
            ]
          }
        ]
      },
      "targets": [
        "interface",
        "roles",
        "csv",
        "csv",
        "format",
        "dates",
        "mapping",
        "barStackNorm",
        "facets",
        "size",
        "text",
        "project",
        "history",
        "export",
        "interface"
      ]
    },
    "dataStart": {
      "id": "dataStart",
      "related": [
        "csv",
        "table",
        "mapping",
        "select"
      ],
      "ru": {
        "title": "Данные",
        "lead": "Данные — это то, что вы узнали или измерили. Начните с вопроса. От него зависит, что попадёт в каждую строку таблицы.",
        "sections": [
          {
            "title": "Что считать одной строкой",
            "text": [
              "В понедельник библиотека выдала 12 комиксов утром и 9 после обеда. Во вторник выдали 15 утром и 8 после обеда. В какой день взяли больше комиксов?",
              "Для ответа нужна одна строка на день. Складываем 12 и 9, затем 15 и 8. Получается такая таблица."
            ],
            "table": [
              [
                "День",
                "Комиксы"
              ],
              [
                "Пн",
                "21"
              ],
              [
                "Вт",
                "23"
              ]
            ],
            "note": "Вторник опередил понедельник на 2 комикса. Если захотите сравнить утро и день отдельно, сохраните исходные четыре числа.",
            "csv": true
          },
          {
            "title": "Как перенести данные в редактор",
            "steps": [
              "Скачайте CSV к примеру. В редакторе откройте **Данные → Загрузить CSV** и выберите файл. Если работаете со своей электронной таблицей, можно скопировать ячейки вместе с заголовками и выбрать **Данные → Таблица → Вставить из буфера**.",
              "Проверьте заголовки и числа. В примере выше должно быть два столбца и две строки под заголовками. Нажмите **Применить**.",
              "В разделе **Диаграммы → Вид графика** выберите **Столбчатая**. В разделе **Данные → Сопоставление полей** для оси X укажите «День», для оси Y — «Комиксы».",
              "Выберите **Текст → Сбросить тексты**, подтвердите сброс и введите заголовок «Выдача комиксов». Второй столбец должен быть чуть выше первого."
            ]
          },
          {
            "title": "Три проверки перед построением",
            "bullets": [
              "Подпишите каждый столбец по-своему. Так проще отличить, например, число книг от числа читателей.",
              "Пишите в ячейках 21 и 23. Название единицы достаточно указать в заголовке.",
              "Уберите строку «Итого». Иначе на графике появится третий столбец высотой 44, хотя вы сравниваете всего два дня."
            ]
          }
        ]
      },
      "en": {
        "title": "Data",
        "lead": "Data is what you find out or measure. Start with a question. Your question helps you decide what each row in the table should represent.",
        "sections": [
          {
            "title": "Choose what one row means",
            "text": [
              "On Monday, the library lent 12 comics in the morning and 9 in the afternoon. On Tuesday it lent 15 in the morning and 8 in the afternoon. Which day was busier?",
              "You need one row per day. Add 12 and 9, then add 15 and 8. Here is the table."
            ],
            "table": [
              [
                "Day",
                "Comics"
              ],
              [
                "Mon",
                "21"
              ],
              [
                "Tue",
                "23"
              ]
            ],
            "note": "The library lent 2 more comics on Tuesday. Keep the four original numbers if you want to compare mornings with afternoons later.",
            "csv": true
          },
          {
            "title": "Bring your data into the editor",
            "steps": [
              "Download the sample CSV. In the editor, choose **Data → Load CSV** and open the file. If you have your own spreadsheet, you can copy the cells with their headers and choose **Data → Table → Paste from clipboard**.",
              "Check the headings and numbers. In this example you should have two columns and two rows below the headings. Click **Apply**.",
              "Choose **Charts → Chart type → Column**. Under **Data → Field mapping**, set the X axis to Day and the Y axis to Comics.",
              "Choose **Text → Reset text**, confirm and enter “Comics lent” as the title. The second column should be slightly taller."
            ]
          },
          {
            "title": "Three quick checks",
            "bullets": [
              "Give each column a different heading. This helps you tell the number of books from the number of readers.",
              "Enter 21 and 23 as numbers. Put the unit in the heading.",
              "Leave out the Total row. Otherwise you will see a third column reaching 44 even though you are comparing just two days."
            ]
          }
        ]
      }
    },
    "axisX": {
      "id": "axisX",
      "related": [
        "axes",
        "axisY",
        "barSimple",
        "dates"
      ],
      "ru": {
        "title": "Ось X",
        "lead": "Ось X идёт слева направо. На графике поездок по дням недели она помогает найти нужный день. На другом графике по той же оси можно отложить числа или даты.",
        "sections": [
          {
            "title": "Как повторить пример",
            "text": [
              "Для готового графика скачайте **Проект Vizdata** под диаграммой и откройте его через **Проект → Загрузить** в роли **Дата-журналист**. Чтобы построить график самостоятельно, начните с CSV."
            ],
            "steps": [
              "Откройте новую вкладку редактора, выберите **Дата-журналист** и **Шаблон оформления → Стандартный**. Справа в разделе **Размер** задайте 640 × 400 пикселей.",
              "Скачайте CSV под диаграммой. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**. Выберите **Диаграммы → Вид графика → Столбчатая**. В **Данные → Сопоставление полей** назначьте X — «День», Y — «Поездки».",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Поездки за неделю». Оставьте **Подписи значений → Показывать** выключенным.",
              "Найдите на оси X подпись «Сб». Над ней стоит самый высокий столбец."
            ]
          },
          {
            "title": "Когда стоит пропускать подписи",
            "steps": [
              "Попробуйте сократить число подписей, как на узком графике. Справа откройте **Ось X → Засечки и подписи**.",
              "В поле **Пропускать подписей** введите 1. Останутся «Пн», «Ср», «Пт» и «Вс». Найдите самый высокий столбец. Легко ли теперь назвать день?",
              "Верните 0. Все семь подписей помещаются под графиком, и под самым высоким столбцом снова видно «Сб»."
            ],
            "note": "Семь столбцов оставались на месте. Мы скрыли часть надписей. Суббота по-прежнему шестая слева, даже когда название дня не видно."
          },
          {
            "title": "Если нужного поля нет",
            "text": [
              "Поле **Пропускать подписей** есть на оси с категориями. На числовой шкале вместо него появится **Шаг значений**. Например, шаг 5 даёт отметки через пять единиц. На непрерывной шкале дат используйте **Количество отрезков**."
            ]
          }
        ]
      },
      "en": {
        "title": "X axis",
        "lead": "The X axis runs from left to right. In the bike chart it helps you find a day of the week. Other charts can use this axis for numbers or dates.",
        "sections": [
          {
            "title": "Recreate the example",
            "text": [
              "For the finished chart, download the **Vizdata project** below the example and open it with **Project → Load** as a **Data journalist**. To build it yourself, start with the CSV."
            ],
            "steps": [
              "Open a fresh editor tab. Choose **Data journalist** and **Style template → Default**. Under **Size** on the right, set 640 × 400 pixels.",
              "Download the CSV below the chart. Choose **Data → Load CSV** and click **Apply**. Select **Charts → Chart type → Column**. In **Data → Field mapping**, set X to Day and Y to Rides.",
              "Choose **Text → Reset text** and confirm. Enter “Bike rides in one week” as the title. Leave **Value labels → Show** off.",
              "Find Sat on the X axis. The tallest column is directly above it."
            ]
          },
          {
            "title": "When to skip labels",
            "steps": [
              "Try reducing the number of labels as you might on a narrow chart. On the right, go to **X axis → Ticks and labels**.",
              "Enter 1 under **Labels to skip**. Only Mon, Wed, Fri and Sun remain. Find the tallest column. How easy is it to name the day now?",
              "Set it back to 0. All seven labels fit, and Sat is visible again under the tallest column."
            ],
            "note": "All seven columns stayed in place. You hid some labels. Saturday is still sixth from the left even when the name is hidden."
          },
          {
            "title": "If you see a different setting",
            "text": [
              "Look for **Labels to skip** on a category axis. On a numeric scale, use **Value step** instead. A step of 5 means adjacent marks are five units apart. On a continuous date scale, use **Number of intervals**."
            ]
          }
        ]
      },
      "example": "barSimple"
    },
    "axisY": {
      "id": "axisY",
      "related": [
        "axes",
        "axisX",
        "barSimple",
        "labels"
      ],
      "ru": {
        "title": "Ось Y",
        "lead": "Ось Y идёт по вертикали. У столбчатой диаграммы она помогает оценить высоту столбца. Давайте прочитаем число поездок без подписи над столбцом.",
        "sections": [
          {
            "title": "Посмотрите на шкалу слева",
            "steps": [
              "Откройте новую вкладку редактора, выберите **Дата-журналист** и **Шаблон оформления → Стандартный**. Справа в разделе **Размер** задайте 640 × 400 пикселей.",
              "Скачайте CSV под диаграммой. Откройте его через **Данные → Загрузить CSV** и нажмите **Применить**. Выберите **Диаграммы → Вид графика → Столбчатая**. В **Данные → Сопоставление полей** назначьте X — «День», Y — «Поездки».",
              "Выберите **Текст → Сбросить тексты** и подтвердите сброс. Введите заголовок «Поездки за неделю». Оставьте **Подписи значений → Показывать** выключенным.",
              "На оси Y отметки идут от 0 до 250. Между соседними отметками 50 поездок."
            ],
            "text": [
              "Для готового графика скачайте **Проект Vizdata** под диаграммой и откройте его через **Проект → Загрузить** в роли **Дата-журналист**. Чтобы построить график самостоятельно, начните с CSV."
            ]
          },
          {
            "title": "Сколько поездок было в пятницу?",
            "text": [
              "Найдите «Пт» внизу. Верхушка столбца примерно посередине между отметками 150 и 200. Половина шага равна 25. Получается около 175 поездок.",
              "В разделе **Данные → Таблица** для пятницы указано ровно 175 поездок. Если нужны точные числа над всеми столбцами, включите **Подписи значений → Показывать**. Тогда уберите сетку на обеих осях, скройте ось Y и выключите **Зона построения → Рамка**."
            ]
          },
          {
            "title": "Почему важны границы",
            "text": [
              "Если оставили шкалу вместо подписей и хотите видеть на ней 175, в **Ось Y → Засечки и подписи → Шаг значений** введите 25. У пятничного столбца появится своя отметка. Высота столбцов останется прежней.",
              "Если поставить максимум 200, верхушка субботнего столбца с 238 поездками выйдет за пределы шкалы. Если поднять минимум выше нуля, разница высот покажется больше. Для сравнения длин начинайте с нуля."
            ],
            "note": "Чтобы вернуть автоматическую шкалу, очистите минимум, максимум и шаг. Если вместо чисел видите названия, проверьте тип диаграммы. У брусковой диаграммы числа идут по X."
          }
        ]
      },
      "en": {
        "title": "Y axis",
        "lead": "The Y axis runs vertically. On a column chart it helps you read the height of each column. Try finding the number of rides without a label above the column.",
        "sections": [
          {
            "title": "Read the scale on the left",
            "steps": [
              "Open a fresh editor tab. Choose **Data journalist** and **Style template → Default**. Under **Size** on the right, set 640 × 400 pixels.",
              "Download the CSV below the chart. Choose **Data → Load CSV** and click **Apply**. Select **Charts → Chart type → Column**. In **Data → Field mapping**, set X to Day and Y to Rides.",
              "Choose **Text → Reset text** and confirm. Enter “Bike rides in one week” as the title. Leave **Value labels → Show** off.",
              "The Y axis runs from 0 to 250. Each step represents 50 rides."
            ],
            "text": [
              "For the finished chart, download the **Vizdata project** below the example and open it with **Project → Load** as a **Data journalist**. To build it yourself, start with the CSV."
            ]
          },
          {
            "title": "How many rides were there on Friday?",
            "text": [
              "Find Fri at the bottom. The column ends about halfway between 150 and 200. Half a step is 25, so the estimate is about 175 rides.",
              "Check **Data → Table**. Friday’s exact count was 175 rides. To print every count above its column, turn on **Value labels → Show**. Then hide the gridlines on both axes, hide the Y axis and turn off **Plot area → Border**."
            ]
          },
          {
            "title": "Why the limits matter",
            "text": [
              "If you kept the scale instead of labeling each column, try entering 25 under **Y axis → Ticks and labels → Value step**. Friday’s value now has its own tick at 175. The column heights stay the same.",
              "Set a maximum of 200 and the top of Saturday’s column, at 238 rides, falls outside the scale. Raise the minimum above zero and differences in height look bigger. Start at zero when comparing lengths."
            ],
            "note": "Clear the minimum, maximum and step to return to automatic settings. If you see names instead of numbers, check the chart type. Bar charts put numbers on X."
          }
        ]
      },
      "example": "barSimple"
    }
  }
};
