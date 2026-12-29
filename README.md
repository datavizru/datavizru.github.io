# dataviz.ru — Projects and news / Проекты и новости

[English](#english) · [Русский](#русский)

## English

The [dataviz.ru home page](https://datavizru.github.io/) lists projects with a description, a preview and a link to each one. Visit [Project news](https://datavizru.github.io/news.html) for new projects and updates.

- [Vizdata AI Skill](skills/vizdata/README.md#english) lets an AI agent turn a spreadsheet and a prompt into a chart.
- [Vizdata](vizdata/README.md#quick-start) is a chart editor that runs in your browser.

### Updating the site

| What to change | Where to edit |
| --- | --- |
| Project cards on the home page | [index.html](index.html) |
| News posts and publication dates | [news.html](news.html) |
| Styles for both pages | [css/site.css](css/site.css) |
| Switching between English and Russian | [js/site-language.js](js/site-language.js) |
| English translations | [vizdata/i18n.js](vizdata/i18n.js) — the site and editor share this dictionary |

Add new posts at the top of the news feed. To link directly to a post, give its `<article>` element a unique `id` and append `#` followed by that ID to the page URL.

The [telegram/](telegram/) folder contains the text and images for Telegram posts.

### Previewing the site locally

Run a local server with Python 3 from the repository root. On macOS and Linux, you can use `python3` instead of `python`.

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Open the [home page](http://127.0.0.1:8080/) and [news feed](http://127.0.0.1:8080/news.html). Check the links between the two pages and switch languages with **ENG** and **RUS**. Press **Ctrl+C** to stop the server.

---

## Русский

На [главной странице dataviz.ru](https://datavizru.github.io/) собраны карточки проектов с описаниями, иллюстрациями и ссылками. В [ленте новостей](https://datavizru.github.io/news.html) можно узнать, какие проекты появились и что в них изменилось.

- [Vizdata AI Skill](skills/vizdata/README.md#русский) — навык для ИИ-агентов, который позволяет построить диаграмму по таблице и описанию задачи.
- [Vizdata](vizdata/README.md#быстрый-старт) — редактор диаграмм в браузере.

### Как обновить сайт

| Что изменить | Где редактировать |
| --- | --- |
| Карточки проектов на главной странице | [index.html](index.html) |
| Новости и даты публикаций | [news.html](news.html) |
| Оформление обеих страниц | [css/site.css](css/site.css) |
| Переключение между русским и английским языками | [js/site-language.js](js/site-language.js) |
| Английские переводы | [vizdata/i18n.js](vizdata/i18n.js) — общий словарь сайта и редактора |

Добавляйте свежие публикации в начало ленты. Чтобы на новость можно было сослаться напрямую, задайте элементу `<article>` уникальный `id` и добавьте его к адресу страницы после `#`.

Тексты и иллюстрации для Telegram хранятся отдельно в папке [telegram/](telegram/).

### Как проверить сайт локально

В корне репозитория запустите сервер с помощью Python 3. На macOS и Linux вместо `python` можно использовать `python3`.

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Откройте [главную страницу](http://127.0.0.1:8080/) и [ленту новостей](http://127.0.0.1:8080/news.html). Проверьте переходы между страницами и переключите язык кнопками **ENG** и **RUS**. Чтобы остановить сервер, нажмите **Ctrl+C**.
