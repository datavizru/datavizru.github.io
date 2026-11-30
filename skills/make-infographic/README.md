# Vizdata · make-infographic

[Русский](#русский) · [English](#english)

## Русский

Навык строит диаграммы по JSON-шаблонам Vizdata и сохраняет PNG и редактируемый SVG. Генерация выполняется локально. Шрифты, пять шаблонов и движок Vizdata входят в комплект.

### В чате Codex

Откройте проект и приложите CSV, Excel, таблицу текстом или ТЗ. Если значения и требования лежат в разных файлах, приложите оба. Пример запроса для проектной копии:

> Используй навык из skills/make-infographic/SKILL.md. По приложенным таблице и ТЗ сделай диаграмму в шаблоне «Антиква», 600×600 px, экспорт 4×. Сохрани PNG и редактируемый SVG.

Если навык уже установлен в Codex, его можно вызвать по имени `$make-infographic`. Укажите тип диаграммы или оставьте выбор по данным. Доступны **Стандартный**, **Гротеск**, **Антиква**, **Golos** и **Public Types**. Можно приложить собственный JSON-шаблон Vizdata.

По умолчанию навык использует «Стандартный», холст **600×600 px**, масштаб **1×** и PNG. Размер холста определяет компоновку. Масштаб экспорта увеличивает готовую диаграмму целиком. При 600×600 и 4× оба файла имеют размер **2400×2400 px**, а система координат SVG остаётся 600×600.

В заголовок навык выносит вывод из данных. Подзаголовок уточняет, что и за какой период сравнивается. При экспорте генератор связывает служебные слова и междометия со следующим словом в заголовке, подзаголовке, комментарии и футере.

### Из командной строки

1. Понадобятся Node.js, Playwright и Chromium или Google Chrome. В среде Codex генератор также умеет использовать комплектный Playwright. Если готовой среды нет, откройте терминал в этой папке и выполните команды из блока [Setup / Установка](#setup--установка).
2. Сохраните [пример задания](#jobjson) как `job.json`. Для своего CSV замените массив `rows` на `"csv": "data.csv"` и укажите имена столбцов в `fields`. Для горизонтальных полос `fields.x` — категория, `fields.y` — числовое значение. Для нескольких рядов используйте `fields.series`.
3. Из папки навыка выполните `node scripts/generate.cjs job.json`. Генератор выведет размеры и пути к файлам. Пути к CSV, собственному шаблону и результатам отсчитываются от папки **job.json**. В `outputs` можно оставить только нужный формат.

В примере используются условные числа. Для изменения размеров задайте `size.width` и `size.height` в пикселях, для масштаба — положительное целое `exportScale`. Список типов диаграмм, параметры CSV и текстовые поля приведены в [SKILL.md](SKILL.md).

## English

This skill renders charts from Vizdata JSON templates and exports PNG and editable SVG files. Rendering runs locally. The package includes the Vizdata renderer, fonts and five templates.

### In Codex chat

Open the project and attach a CSV, an Excel workbook, a pasted table or a brief. Attach both the data and the brief if they are separate files. To use the project copy, try this prompt:

> Use the skill in skills/make-infographic/SKILL.md. Turn the attached table and brief into a chart using the Antiqua template. Use a 600×600 px canvas and export at 4×. Save a PNG and an editable SVG.

If the skill is already installed in Codex, invoke it as `$make-infographic`. Specify a chart type or let Codex choose one based on the data. Available presets are **Standard**, **Grotesk**, **Antiqua**, **Golos** and **Public Types**. You can also attach a custom Vizdata JSON template.

The chat defaults are Standard, a **600×600 px** canvas, **1×** export and PNG. Canvas size determines the layout. Export scale magnifies the entire chart. A 600×600 canvas exported at 4× produces **2400×2400 px** files and preserves the 600×600 coordinate system in the SVG.

The headline leads with a finding from the data. The subtitle gives the measure and period. During export, the generator inserts nonbreaking spaces after common prepositions, conjunctions and interjections in the headline, subtitle, comment and footer.

### From the command line

1. You need Node.js, Playwright and Chromium or Google Chrome. The generator can also use the Playwright runtime bundled with Codex. For a fresh setup, open a terminal in this folder and run the commands under [Setup / Установка](#setup--установка).
2. Save the [sample job](#jobjson) as `job.json`. To use your own CSV, replace the `rows` array with `"csv": "data.csv"` and set `fields` to your column names. For horizontal bars, `fields.x` is the category and `fields.y` is the numeric value. Use `fields.series` for multiple series.
3. From the skill folder, run `node scripts/generate.cjs job.json`. The command prints the dimensions and file paths. CSV, custom template and output paths are relative to **job.json**. Keep only the format you need in `outputs`.

The sample uses illustrative data. Set `size.width` and `size.height` in pixels and `exportScale` to a positive integer. The generator supports bars, stacked bars, lines, areas, scatter plots, lollipop charts and heatmaps. Supported chart identifiers and additional CSV and text options are listed in [SKILL.md](SKILL.md).

## Setup / Установка

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
```

Для уже установленного браузера можно указать путь к исполняемому файлу через переменную окружения `CHROME_PATH`.  
To use an existing Chrome or Chromium installation, set `CHROME_PATH` to the browser executable.

## job.json

```json
{
  "template": "antiqua",
  "chartType": "barh",
  "lang": "en",
  "size": { "width": 600, "height": 600 },
  "exportScale": 4,
  "rows": [
    { "Department": "Box office", "Visitors": 34 },
    { "Department": "Fitting room", "Visitors": 18 }
  ],
  "fields": { "x": "Department", "y": "Visitors", "series": "" },
  "texts": { "title": "The box office drew nearly twice as many visitors as the fitting room", "footerSources": "Illustrative data" },
  "outputs": { "png": "out/visitors.png", "svg": "out/visitors.svg" }
}
```
