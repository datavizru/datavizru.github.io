# Vizdata — Visual design system / Визуальная дизайн-система

[English](#english) · [Русский](#русский)

## English

Open `dataviz-ui.figcraft` in FigCraft. It’s an editable snapshot of an early version of Vizdata. All figures below refer to the saved design. The current editor has additional settings.

| Design page | Contents |
| --- | --- |
| **01 · Tokens and controls** | 16 original CSS variables and the states of the controls |
| **02 · All panel sections** | 25 sections, including settings that the editor can hide. The 344 controls extracted from HTML and JavaScript include settings for 17 typography blocks, axes and end markers |
| **03 · App and chart components** | Shared parts of the app and 14 sample charts with editable shapes |
| **04 · Key screens** | 6 screens at 1440 × 900 showing a column chart, a line chart, a scatter plot, a heatmap, typography settings and export settings |
| **05 · Mobile** | A 390 px wide information screen and its components |

The design contains 71 main components. The screens and panel controls use instances of these components. Fills use color variables. Each element has a fixed size and position. Check the responsive layout and editor behavior in a browser.

### Apply design changes to the code

Run commands from the `vizdata/` editor folder, which contains `index.html` and the `design-system/` folder. On Windows, you can use `py -3` in place of `python3`.

1. Edit a main component to change all its instances, or edit a single instance for a local change. Keep component names, `#htmlId` and `[state.path]` intact so you can match design elements to the code.
2. Save the file in place (**⌘S** on macOS).
3. Run `python3 -X utf8 design-system/inspect-changes.py` to compare the design with `baseline.figcraft`. In the report, `changes` lists layer edits, `variablesChanged` tells you whether any variables changed, and `sourceDrift` lists source files that have changed since the design was built. The script only reads files.
4. Check the changes against `source-map.json` and apply them to the HTML, CSS and JavaScript. You can ask an assistant to compare `design-system/dataviz-ui.figcraft` with the baseline, check the edits against the source files and update the code.
5. Check the site in a browser. Leave `baseline.figcraft` unchanged until you have completed this check.

Changes do not sync automatically. Implement the structure, behavior and new elements in code. To control FigCraft through an assistant on macOS, follow the [MCP setup guide](mcp/README.md#english).

### Accuracy and limitations

The panels come from HTML and JavaScript templates. The design preserves labels, identifiers, options and available default values. For easier review, the screens show settings together even when the editor displays them under different conditions.

The screens approximate the editor’s appearance. The chart shapes and scales are illustrative, as are the data for the scatter plot, heatmap and normalized charts. The app uses Vega to render the actual charts. The mobile design does not yet include a preview image.

If **PT Root UI** is missing, FigCraft uses a fallback font. To match the editor, install `Fonts/pt-root-ui_regular.otf`, `Fonts/pt-root-ui_medium.otf` and `Fonts/pt-root-ui_bold.otf`, then reopen FigCraft.

### Rebuild the design

For a test build, you need Node.js and Python 3. Copy the entire editor folder and run the commands from that copy, alongside `index.html`.

**Save your edits separately before building.** Back up `dataviz-ui.figcraft`, `baseline.figcraft` and `source-map.json`. The following commands overwrite files in `design-system/`.

```sh
node design-system/extract-ui.cjs
python3 -X utf8 design-system/build.py
```

The first command overwrites `design-system/ui-source.json`. It extracts default values and Russian interface markup for text, axes, ticks, end markers and labels from the editor code. The second command builds `dataviz-ui.figma.json` and overwrites `source-map.json` and `baseline.json`.

To update the design, open `dataviz-ui.figma.json` in FigCraft using **REST JSON import** and save it as `design-system/dataviz-ui.figcraft`.

**Run `finalize.py` only once after a fresh import.** The script overwrites `dataviz-ui.figcraft`, `baseline.figcraft` and `source-map.json`. Running it again on a finished design duplicates the logo layers.

```sh
python3 -X utf8 design-system/finalize.py
```

After this step, `source-map.json` contains source file paths, file hashes and FigCraft component IDs. The original REST document is in `baseline.json`. Use `baseline.figcraft` as the reference for comparisons in FigCraft format. Rebuilding the design leaves the editor code unchanged.

---

## Русский

Откройте `dataviz-ui.figcraft` в FigCraft. Это редактируемый снимок ранней версии Vizdata. Все числа ниже относятся к сохранённому макету. В текущем интерфейсе есть дополнительные настройки.

| Страница макета | Что на ней |
| --- | --- |
| **01 · Tokens and controls** | 16 исходных переменных CSS и состояния элементов управления |
| **02 · All panel sections** | 25 разделов, в том числе скрываемые настройки. Из HTML и JavaScript извлечены 344 элемента управления, включая настройки 17 блоков типографики, осей и концевых маркеров |
| **03 · App and chart components** | Общие части приложения и 14 примеров диаграмм с редактируемой геометрией |
| **04 · Key screens** | 6 экранов 1440 × 900 со столбчатой, линейной, точечной диаграммами, тепловой картой, настройками типографики и экспорта |
| **05 · Mobile** | Информационный экран шириной 390 px и его компоненты |

В макете 71 основной компонент. Экраны и элементы управления в разделах используют экземпляры этих компонентов. Цветовые переменные связаны с заливками. Размеры и расположение заданы явно. Адаптивную вёрстку и работу редактора проверяйте в браузере.

### Как возвращать изменения в код

Выполняйте команды из папки редактора `vizdata/`, где лежат `index.html` и папка `design-system/`. В Windows вместо `python3` можно использовать `py -3`.

1. Для общих изменений отредактируйте основной компонент, для локальных — отдельный экземпляр. Сохраните имена компонентов, `#htmlId` и `[state.path]`, чтобы сопоставить макет с кодом.
2. Сохраните файл в том же месте (**⌘S** на macOS).
3. Сравните макет с `baseline.figcraft` командой `python3 -X utf8 design-system/inspect-changes.py`. В отчёте `changes` перечисляет правки слоёв, `variablesChanged` показывает, изменились ли переменные, а `sourceDrift` указывает, какие исходники изменились с момента сборки макета. Скрипт только читает файлы.
4. Сверьте изменения с `source-map.json` и перенесите их в HTML, CSS и JavaScript. Можно попросить ассистента сравнить `design-system/dataviz-ui.figcraft` с базовой версией, сверить правки с исходниками и применить их в коде.
5. Проверьте сайт в браузере. До этой проверки оставьте `baseline.figcraft` без изменений.

Фоновой синхронизации нет. Структуру, поведение и новые элементы нужно реализовать в коде. Для управления FigCraft через ассистента на macOS есть [инструкция по настройке MCP](mcp/README.md#русский).

### Точность и ограничения

Панели собраны из HTML и шаблонов JavaScript. В макете сохранены подписи, идентификаторы, варианты выбора и доступные значения по умолчанию. Для удобства на экранах одновременно видны настройки, которые редактор показывает при разных условиях.

Экраны примерно передают вид редактора. Геометрия и шкалы диаграмм условные, как и данные для точечной диаграммы, тепловой карты и нормированных диаграмм. Точную отрисовку выполняет Vega в приложении. В мобильном макете пока нет иллюстрации предпросмотра.

Если **PT Root UI** не установлен, FigCraft покажет запасной шрифт. Для совпадения с интерфейсом установите `Fonts/pt-root-ui_regular.otf`, `Fonts/pt-root-ui_medium.otf` и `Fonts/pt-root-ui_bold.otf`, затем заново откройте FigCraft.

### Воспроизведение

Для пробной сборки нужны Node.js и Python 3. Сделайте копию всей папки редактора и выполняйте команды в ней, рядом с `index.html`.

**Перед сборкой сохраните отдельно все свои правки.** Сделайте резервные копии `dataviz-ui.figcraft`, `baseline.figcraft` и `source-map.json`. Следующие команды заменят файлы в папке `design-system/`.

```sh
node design-system/extract-ui.cjs
python3 -X utf8 design-system/build.py
```

Первая команда перезаписывает `design-system/ui-source.json`. Она извлекает из кода редактора значения по умолчанию и русскую разметку настроек текста, осей, засечек, концевых маркеров и подписей. Вторая команда собирает `dataviz-ui.figma.json` и заменяет `source-map.json` и `baseline.json`.

Чтобы обновить макет, откройте `dataviz-ui.figma.json` в FigCraft через **REST JSON import** и сохраните как `design-system/dataviz-ui.figcraft`.

**Запустите `finalize.py` только один раз после свежего импорта.** Скрипт перезапишет `dataviz-ui.figcraft`, `baseline.figcraft` и `source-map.json`. При повторном запуске на готовом макете появятся дубликаты слоёв логотипа.

```sh
python3 -X utf8 design-system/finalize.py
```

После этого `source-map.json` содержит пути к исходникам, их хеши и идентификаторы компонентов FigCraft. В `baseline.json` хранится исходный REST-документ, в `baseline.figcraft` — версия для сравнения в формате FigCraft. Сборка макета оставляет код редактора без изменений.
