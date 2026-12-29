Local fonts in Vizdata / Локальные шрифты в Vizdata
===================================================

English first. Русская версия — во второй части файла.

English
========

The editor supports .woff2, .woff, .ttf and .otf files.

Use a font folder for the current session
----------------------------------------

1. Choose the Information designer role above Charts.
2. In the right panel, open Local fonts and click Another folder…
3. Select the folder that contains your fonts. Under Text styles,
   choose a font family and a face.

Select the folder again after you reload the page. The editor loads
the bundled fonts automatically from the manifest in Fonts/.

Add fonts to the editor package
-------------------------------

If you use a branded edition, update the fonts with its build tool.
It registers the font faces and embeds them for SVG export. Running
the manifest generator by hand will overwrite those settings.

Follow these steps in a source copy of the editor.

1. Add or remove files in the Fonts/ folder next to index.html.
   Back up any manual changes. The next step overwrites both lists,
   Fonts/fonts.json and Fonts/fonts-manifest.js.

2. Open a terminal in the folder that contains index.html and run
   one of the following commands.

   With Python 3

     python3 gen-fonts-manifest.py

   With Node.js

     node gen-fonts-manifest.mjs

3. Reload the editor without using the cache. Press Ctrl+Shift+R on
   Windows or ⌘Shift+R on macOS. The updated list also works when
   you open index.html directly from disk via file://.

If you use HTTP, you can click Local fonts → Reload from Fonts/ after
rebuilding the manifests. This button reads fonts.json again. As long
as the manifest has entries, the editor uses it as the list of files.

To start a local server, run this command in the folder with index.html.

  python3 -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080/ in your browser.

If a saved project still uses a font you removed, choose a replacement
under Text styles.

How the generator identifies font families and faces
---------------------------------------------------

The generator replaces hyphens and underscores in family names with
spaces. MyFont-Regular.woff2 belongs to the family “MyFont”. Use file
names like these for the family “My Font”.

  My-Font-Regular.woff2     → 400, upright
  My-Font-Bold.woff2        → 700, upright
  My-Font-LightItalic.woff2 → 300, italic

The file fonts.json lists the font families. Here is a sample entry
for Accia Sans.

{
  "fonts": [
    {
      "family": "Accia Sans",
      "label": "Accia Sans",
      "category": "sans-serif",
      "faces": [
        { "src": "Accia-Sans-Regular.woff2", "weight": 400, "style": "normal" },
        { "src": "Accia-Sans-Bold.woff2", "weight": 700, "style": "normal" }
      ]
    }
  ]
}

The generator determines the family and face from each file name.
The category field in this example was set manually.


Русский
========

Редактор поддерживает файлы .woff2, .woff, .ttf и .otf.

Подключить папку на время работы
--------------------------------

1. Выберите роль «Информационный дизайнер» над разделом «Диаграммы».
2. Справа откройте «Локальные шрифты» и нажмите «Другая папка…».
3. Выберите папку с файлами шрифтов. В разделе «Надписи» выберите
   нужное семейство и начертание.

После перезагрузки страницы выберите внешнюю папку заново.
Шрифты из комплекта загружаются автоматически по списку в Fonts/.

Добавить файлы в комплект
-------------------------

В готовом фирменном комплекте обновляйте шрифты через его сборщик.
Он добавляет начертания и встраивает их для SVG. Ручной запуск
генератора манифестов заменит эти настройки.

В исходной копии редактора выполните следующие шаги.

1. Добавьте или удалите файлы в папке Fonts/ рядом с index.html.
   Сохраните ручные настройки отдельно. Следующая команда перезапишет
   оба списка шрифтов — Fonts/fonts.json и Fonts/fonts-manifest.js.

2. Откройте терминал в папке с index.html и выполните одну из команд.

   Для Python 3

     python3 gen-fonts-manifest.py

   Для Node.js

     node gen-fonts-manifest.mjs

3. Перезагрузите страницу редактора без кэша. В Windows нажмите
   Ctrl+Shift+R, в macOS — ⌘Shift+R. Обновлённый список работает
   и при открытии index.html с диска по file://.

Если редактор открыт по HTTP, после обновления списков можно нажать
«Локальные шрифты → Обновить из Fonts/». Кнопка перечитывает fonts.json.
Пока в нём есть записи, редактор берёт список файлов из этого манифеста.
Локальный сервер можно запустить из папки с index.html командой

  python3 -m http.server 8080 --bind 127.0.0.1

Откройте http://127.0.0.1:8080/ в браузере.

Если в сохранённом проекте осталось имя удалённого шрифта, выберите
другой шрифт в разделе «Надписи».

Как генератор определяет семейство и начертание
----------------------------------------------

В названии семейства дефис или подчёркивание превращается в пробел.
Файл MyFont-Regular.woff2 относится к семейству «MyFont». Для семейства
«My Font» подойдут такие имена файлов.

  My-Font-Regular.woff2     → 400, прямое
  My-Font-Bold.woff2        → 700, прямое
  My-Font-LightItalic.woff2 → 300, курсив

В fonts.json хранится описание семейств. Пример записи для «Accia Sans»

{
  "fonts": [
    {
      "family": "Accia Sans",
      "label": "Accia Sans",
      "category": "sans-serif",
      "faces": [
        { "src": "Accia-Sans-Regular.woff2", "weight": 400, "style": "normal" },
        { "src": "Accia-Sans-Bold.woff2", "weight": 700, "style": "normal" }
      ]
    }
  ]
}

Генератор определяет семейство и начертания по именам файлов.
Поле category в этом примере задано вручную.
