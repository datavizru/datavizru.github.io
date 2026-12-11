# vizdata

[Русский](#русский) · [English](#english)

## Русский

Версия комплекта — **0.1.7**. Автономный генератор использует тот же движок, что редактор. Для числовых осей, подписей значений и концевых подписей можно выбрать готовый формат или задать свой, с префиксом и суффиксом. В комплекте пять шаблонов. Холст по умолчанию — 640×640 px, шаг модульной сетки — 10 px.

Навык строит диаграммы по JSON-шаблонам Vizdata и сохраняет PNG и редактируемый SVG. Генерация выполняется локально. Шрифты, пять шаблонов и движок Vizdata входят в комплект.

[Codex](#установка-навыка-в-codex) · [Другие агенты](#другие-агенты-с-поддержкой-навыков) · [Веб-чаты и API](#веб-чаты-и-api) · [Локальные модели](#локальные-модели) · [Bionic и Qwen](#bionic-с-локальной-моделью-qwen)

### Установка навыка в Codex

**Из локальной копии проекта.** На macOS или Linux откройте терминал в корне репозитория и выполните команды ниже. Они скопируют навык целиком, включая шаблоны, шрифты и генератор. Повторный запуск обновляет одноимённые файлы установленной копии.

```sh
skill_dir="${CODEX_HOME:-$HOME/.codex}/skills/vizdata"
mkdir -p "$skill_dir" && cp -R skills/vizdata/. "$skill_dir/"
```

**С GitHub.** Когда папка навыка опубликована в ветке `main`, установку можно выполнить прямо в чате Codex. Отправьте сообщение:

> $skill-installer Установи навык vizdata из https://github.com/datavizru/datavizru.github.io/tree/main/skills/vizdata

**Проверка.** Следующим сообщением в Codex введите `$vizdata` и попросите: «Покажи, какие шаблоны доступны». В ответе должны появиться «Стандартный», «Гротеск», «Антиква», Golos и Public Types. Для первого экспорта также нужны Node.js, Playwright и браузер. Если их ещё нет, установите Node.js и выполните [команды подготовки генератора](#generator-dependencies) в папке установленного навыка.

### В чате Codex

Откройте проект и приложите CSV, Excel, таблицу текстом или ТЗ. Если значения и требования лежат в разных файлах, приложите оба. Пример запроса для проектной копии:

> Используй навык из skills/vizdata/SKILL.md. По приложенным таблице и ТЗ сделай диаграмму в шаблоне «Антиква», 640×640 px, экспорт 4×. Сохрани PNG и редактируемый SVG.

Если навык уже установлен в Codex, его можно вызвать по имени `$vizdata`. Укажите тип диаграммы или оставьте выбор по данным. Доступны **Стандартный**, **Гротеск**, **Антиква**, **Golos** и **Public Types**. Можно приложить собственный JSON-шаблон Vizdata.

По умолчанию навык использует «Стандартный», холст **640×640 px**, масштаб **1×** и PNG. Размер холста определяет компоновку. Масштаб экспорта увеличивает готовую диаграмму целиком. При 640×640 и 4× оба файла имеют размер **2560×2560 px**, а система координат SVG остаётся 640×640.

Заголовок называет тему или вывод. Подзаголовок уточняет показатель и период, если они ещё не указаны. После правки навык возвращает файл и одну строку об изменении. При экспорте генератор связывает служебные слова и междометия со следующим словом в заголовке, подзаголовке, комментарии и футере.

### Другие агенты с поддержкой навыков

Выберите клиент, в котором ведёте чат. Модель читает задание, а PNG и SVG создаёт один и тот же локальный генератор. Для автоматического экспорта агенту нужны доступ к файлам, запуск команд и [зависимости генератора](#generator-dependencies) в той среде, где он выполняет команды.

| Клиент | Каталог для папки навыка | Вызов или проверка | Документация |
|---|---|---|---|
| Claude Code | `.claude/skills/` | `/vizdata` | [Руководство](https://code.claude.com/docs/en/skills) |
| Gemini CLI | `.gemini/skills/` | `/skills list` | [Руководство](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md) |
| GitHub Copilot (VS Code) | `.github/skills/` | `/vizdata` | [Руководство](https://code.visualstudio.com/docs/agent-customization/agent-skills) |
| Cursor Agent | `.cursor/skills/` | `/vizdata` | [Руководство](https://cursor.com/docs/skills) |
| Qwen Code | `.qwen/skills/` | `/vizdata` | [Руководство](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) |
| Mistral Vibe Code | `.vibe/skills/` | `/vizdata` | [Руководство](https://docs.mistral.ai/vibe/code/cli/skills) |
| OpenCode | `.opencode/skills/` | Попросите применить `vizdata` | [Руководство](https://opencode.ai/docs/skills/) |
| DeepSeek-TUI | `~/.deepseek/skills/` | `/skill vizdata` | [Руководство](https://github.com/deepseek-ai/awesome-deepseek-agent/blob/main/docs/deepseek-tui.md) |
| OpenClaw | `skills/` | Попросите применить `vizdata` | [Руководство](https://docs.openclaw.ai/skills) |

Из корня репозитория скопируйте **всю** папку `skills/vizdata` в каталог из таблицы. После копирования в папке `vizdata/` должны лежать `SKILL.md`, `assets/` и `scripts/`. Установите зависимости в этой копии, если среда агента ещё не готова. Ниже пример для Claude Code, в других клиентах замените путь назначения. Пути с точкой относятся к проекту, `~` обозначает домашнюю папку пользователя. Для OpenClaw каталог отсчитывается от рабочей папки агента. Если это корень данного репозитория, навык уже на месте.

```sh
mkdir -p .claude/skills
cp -R skills/vizdata .claude/skills/
```

Windows PowerShell:

```powershell
New-Item -ItemType Directory -Force .claude/skills | Out-Null
Copy-Item -Recurse -Force skills/vizdata .claude/skills/
```

В новом сеансе откройте проект и вызовите навык. Для проверки попросите: «Используй vizdata. Построй горизонтальные полосы по данным: Север 34, Юг 18. Шаблон Антиква, холст 640×640, масштаб 2×, PNG и SVG. Верни оба файла». Ожидаемый результат: PNG 1280×1280 и редактируемый SVG с `viewBox="0 0 640 640"`.

### Веб-чаты и API

- **Claude.ai.** Создайте ZIP, в корне которого находится папка `vizdata/` со всем содержимым. В разделе **Customize → Skills** выберите **Create skill → Upload a skill**, загрузите архив и включите навык и выполнение кода. Проверьте экспорт запросом выше: доступность Chromium и Playwright зависит от среды исполнения. [Инструкция Anthropic](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- **ChatGPT.** Если в рабочей области доступен раздел **Plugins → Skills**, откройте **Add → Upload from your computer** и следуйте подсказкам формы. После установки попросите выполнить проверочный экспорт. Доступность загрузки зависит от аккаунта и настроек организации. [Инструкция OpenAI](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
- **Любой текстовый чат**, в том числе Gemini, DeepSeek, Le Chat, Grok, Kimi, Perplexity и ChatGPT без среды запуска. Передайте модели таблицу и [пример job.json](#jobjson). Попросите: «Верни только валидный JSON по этому примеру. Мои строки данных помести в `rows`, используй имена полей из таблицы, запиши пути к PNG и SVG в `outputs`». Сохраните ответ как `job.json` и из папки навыка выполните `node scripts/generate.cjs job.json`. Получатся файлы по путям из задания. Этот способ подходит и для новых моделей, которые умеют составить JSON.
- **Собственное приложение с API.** Передайте модели тот же пример. Приложение принимает и проверяет JSON, сохраняет его в рабочую папку запроса и запускает генератор на своём сервере с Node.js, Playwright и Chromium. Верните пользователю файлы из `outputs`. Если приложение обслуживает других пользователей, задавайте пути входа и выхода на стороне приложения.

### Локальные модели

Для Qwen, Llama, Gemma, Mistral, DeepSeek и других локальных семейств выберите установленную инструктивную или чат-версию модели. Для работы через агента модель и сервер должны поддерживать вызовы инструментов. Для варианта с ручным запуском достаточно текстового ответа с JSON.

1. **Ollama + OpenCode.** Установите Ollama и OpenCode, скачайте нужную локальную модель и поместите навык в `.opencode/skills/vizdata/`. Из корня проекта запустите `ollama launch opencode`, выберите скачанную модель и отправьте проверочный запрос выше. [Ollama и OpenCode](https://docs.ollama.com/integrations/opencode)
2. **LM Studio + OpenCode.** Загрузите модель в LM Studio и запустите сервер командой `lms server start`. В OpenCode откройте `/models`, выберите модель провайдера `lmstudio` и вызовите навык из той же папки OpenCode. Стандартный адрес сервера LM Studio: `http://localhost:1234`. [Локальный сервер](https://lmstudio.ai/docs/developer/rest/quickstart) · [Выбор модели](https://opencode.ai/docs/models)
3. **llama.cpp, vLLM и другие локальные серверы.** Если ваш агент уже подключён к серверу, положите навык в каталог этого агента. Для llama.cpp можно также открыть локальный чат командой `llama-server -m /путь/к/модели.gguf`, перейти в браузере на `http://localhost:8080` и выполнить сценарий с `job.json`. Он же работает в обычном чате LM Studio или Ollama. После загрузки модели и установки зависимостей локальный сценарий с локальными данными работает без сети. [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) · [Локальные провайдеры OpenCode](https://opencode.ai/docs/models)

### Bionic с локальной моделью Qwen

Откройте новый чат в проекте Bionic, выберите локальную модель Qwen 3.5 9B, прикрепите таблицу и выберите навык через `@vizdata`. В запросе ниже достаточно поменять значения после двоеточий в блоке «Параметры». Пример использует CSV с оценками IMDb по эпизодам «Звёздных войн».

```text
Подготовь задания Vizdata по приложенной таблице. Используй данные только из вложения.

Параметры
Имя результата: автоматически
Тип диаграммы: линейная
Шаблон оформления: Стандартный
Столбец для сортировки: Episode Number
Порядок сортировки: по возрастанию
Столбец для оси X: Episode
Подпись оси X: Эпизод
Столбец для оси Y: Rating
Подпись оси Y: Рейтинг IMDb
Заголовок: Рейтинг IMDb эпизодов «Звёздных войн»
Подзаголовок: Оценки зрителей от эпизода I до IX
Источник: IMDb
Размер холста: 640 × 640 пикселей
Масштаб PNG: 4×
Масштаб SVG: 1×
Локаль: русский (Россия)
Подписи значений: по шаблону

Преобразуй параметры в JSON-задание по правилам навыка Vizdata. Отсортируй строки по указанному столбцу. Сохрани подписи X как в таблице, а значения Y запиши числами. Собери rows, используй подписи осей как имена полей и укажи их в fields.x и fields.y.

Сохрани видимость элементов выбранного шаблона Vizdata. При значении «по шаблону» опусти showValueLabels. При явном запросе «включить» или «выключить» укажи showValueLabels true или false.

Если имя результата задано как «автоматически», придумай короткое имя по заголовку из латинских букв, цифр и дефисов. Если имя уже используется, добавь номер. Используй одно итоговое имя для всех файлов.

Сохрани два задания с одинаковыми данными и оформлением:
- .scratchpad/{имя}.job.json — числовой exportScale из параметра «Масштаб PNG», outputs.png со значением ../exports/{имя}.png и outputs.project со значением ../exports/{имя}.json.
- .scratchpad/{имя}.svg.job.json — числовой exportScale из параметра «Масштаб SVG» и outputs.svg со значением ../exports/{имя}.svg.

Используй встроенный редактор файлов Bionic. Оставь исходную таблицу на месте. Перечитай оба задания и сверь данные, масштаб каждого формата и все три пути в outputs. Сообщи пути к двум заданиям и число строк. Экспорт выполняется отдельно через Vizdata.
```

Передайте генератору по очереди оба сохранённых задания. Для холста 640×640 получится PNG 2560×2560 и SVG 640×640. Третий файл — редактируемый проект JSON, который открывается в Vizdata через **Проект → Загрузить**. [Команда запуска генератора](#из-командной-строки)

### Из командной строки

1. Понадобятся Node.js, Playwright и Chromium или Google Chrome. В среде Codex генератор также умеет использовать комплектный Playwright. Если готовой среды нет, откройте терминал в этой папке и выполните команды из блока [Зависимости генератора](#generator-dependencies).
2. Сохраните [пример задания](#jobjson) как `job.json`. Для своего CSV замените массив `rows` на `"csv": "data.csv"` и укажите имена столбцов в `fields`. Для горизонтальных полос `fields.x` — категория, `fields.y` — числовое значение. Для нескольких рядов используйте `fields.series`.
3. Из папки навыка выполните `node scripts/generate.cjs job.json`. Генератор выведет размеры и пути к файлам. Пути к CSV, собственному шаблону и результатам отсчитываются от папки **job.json**. Оставьте в `outputs` нужные форматы. Для редактируемого проекта укажите `"project": "chart-project.json"` и откройте этот файл на сайте через «Проект → Загрузить».

Поле `numberLocale` задаёт региональный формат чисел на осях и у отметок, например `ru-RU` или `en-GB`. Параметр `showValueLabels` включает или выключает подписи значений.

В примере используются условные числа. Для изменения размеров задайте `size.width` и `size.height` в пикселях, для масштаба — положительное целое `exportScale`. Список типов диаграмм, параметры CSV и текстовые поля приведены в [SKILL.md](SKILL.md).

## English

Bundle version **0.1.7** uses the same engine as the editor. Numeric axes, value labels, and line end labels support preset and custom number formats, with optional prefixes and suffixes. The bundle includes five templates. The default canvas is 640×640 px with a 10 px document grid.

This skill renders charts from Vizdata JSON templates and exports PNG and editable SVG files. Rendering runs locally. The package includes the Vizdata renderer, fonts and five templates.

[Codex](#install-the-skill-in-codex) · [Other agents](#other-agents-with-skill-support) · [Web chats and APIs](#web-chats-and-apis) · [Local models](#local-models) · [Bionic and Qwen](#bionic-with-local-qwen)

### Install the skill in Codex

**From a local copy of the project.** On macOS or Linux, open a terminal at the repository root and run the commands below. They copy the complete skill, including the templates, fonts and generator. Running them again updates matching files in the installed copy.

```sh
skill_dir="${CODEX_HOME:-$HOME/.codex}/skills/vizdata"
mkdir -p "$skill_dir" && cp -R skills/vizdata/. "$skill_dir/"
```

**From GitHub.** Once the skill folder is published on the `main` branch, you can install it directly from a Codex chat. Send this message:

> $skill-installer Install vizdata from https://github.com/datavizru/datavizru.github.io/tree/main/skills/vizdata

**Verify the installation.** In your next Codex message, type `$vizdata` and ask “Which templates are available?” The response should list Standard, Grotesk, Antiqua, Golos and Public Types. Exporting your first chart also requires Node.js, Playwright and a browser. If needed, install Node.js and run the [generator setup commands](#generator-dependencies) in the installed skill folder.

### In Codex chat

Open the project and attach a CSV, an Excel workbook, a pasted table or a brief. Attach both the data and the brief if they are separate files. To use the project copy, try this prompt:

> Use the skill in skills/vizdata/SKILL.md. Turn the attached table and brief into a chart using the Antiqua template. Use a 640×640 px canvas and export at 4×. Save a PNG and an editable SVG.

If the skill is already installed in Codex, invoke it as `$vizdata`. Specify a chart type or let Codex choose one based on the data. Available presets are **Standard**, **Grotesk**, **Antiqua**, **Golos** and **Public Types**. You can also attach a custom Vizdata JSON template.

The chat defaults are Standard, a **640×640 px** canvas, **1×** export and PNG. Canvas size determines the layout. Export scale magnifies the entire chart. A 640×640 canvas exported at 4× produces **2560×2560 px** files and preserves the 640×640 coordinate system in the SVG.

The headline states the topic or finding. The subtitle supplies the measure and period when needed. After a revision, the skill returns the file and one line describing the change. During export, the generator inserts nonbreaking spaces after common prepositions, conjunctions and interjections in the headline, subtitle, comment and footer.

### Other agents with skill support

Choose the client where you chat. The model prepares the job and the same local renderer creates the PNG and SVG. For automatic export, the agent needs file access, shell execution and the [generator dependencies](#generator-dependencies) in its execution environment.

| Client | Parent folder for the skill | Invoke or verify | Documentation |
|---|---|---|---|
| Claude Code | `.claude/skills/` | `/vizdata` | [Guide](https://code.claude.com/docs/en/skills) |
| Gemini CLI | `.gemini/skills/` | `/skills list` | [Guide](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md) |
| GitHub Copilot (VS Code) | `.github/skills/` | `/vizdata` | [Guide](https://code.visualstudio.com/docs/agent-customization/agent-skills) |
| Cursor Agent | `.cursor/skills/` | `/vizdata` | [Guide](https://cursor.com/docs/skills) |
| Qwen Code | `.qwen/skills/` | `/vizdata` | [Guide](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) |
| Mistral Vibe Code | `.vibe/skills/` | `/vizdata` | [Guide](https://docs.mistral.ai/vibe/code/cli/skills) |
| OpenCode | `.opencode/skills/` | Ask to use `vizdata` | [Guide](https://opencode.ai/docs/skills/) |
| DeepSeek-TUI | `~/.deepseek/skills/` | `/skill vizdata` | [Guide](https://github.com/deepseek-ai/awesome-deepseek-agent/blob/main/docs/deepseek-tui.md) |
| OpenClaw | `skills/` | Ask to use `vizdata` | [Guide](https://docs.openclaw.ai/skills) |

From the repository root, copy the **entire** `skills/vizdata` folder into the parent folder listed above. The installed `vizdata/` folder should directly contain `SKILL.md`, `assets/` and `scripts/`. Set up the dependencies in that copy if the agent environment needs them. The example uses Claude Code. Substitute the destination for your client. Dot-prefixed paths are project-relative and `~` is your home directory. OpenClaw uses the agent workspace as its root. If this repository is the workspace, the skill is already in place.

```sh
mkdir -p .claude/skills
cp -R skills/vizdata .claude/skills/
```

Windows PowerShell:

```powershell
New-Item -ItemType Directory -Force .claude/skills | Out-Null
Copy-Item -Recurse -Force skills/vizdata .claude/skills/
```

Open the project in a new session and invoke the skill. Try “Use vizdata to draw horizontal bars for North 34 and South 18. Use Antiqua, a 640×640 canvas and 2× export. Return both PNG and SVG.” Expect a 1280×1280 PNG and an editable SVG with `viewBox="0 0 640 640"`.

### Web chats and APIs

- **Claude.ai.** Create a ZIP containing the complete `vizdata/` folder at its root. Go to **Customize → Skills → Create skill → Upload a skill**. Upload the ZIP and enable the skill and code execution. Try the export prompt above. Chromium and Playwright availability depends on the execution environment. [Anthropic guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- **ChatGPT.** If your workspace offers **Plugins → Skills**, select **Add → Upload from your computer** and follow the upload form. After installation, run the export check. Availability depends on the account and workspace settings. [OpenAI guide](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
- **Any text chat**, including Gemini, DeepSeek, Le Chat, Grok, Kimi, Perplexity and ChatGPT without an execution environment. Provide the table and the [sample job.json](#jobjson). Ask “Return only valid JSON following this example. Put my data in `rows`, use the table’s field names, and set the PNG and SVG paths in `outputs`.” Save the reply as `job.json`. From the skill folder, run `node scripts/generate.cjs job.json`. The files appear at the paths in the job. This also covers new models that can produce JSON.
- **Your own API application.** Give the model the same example. Have your application validate the returned JSON, save it in the request’s working directory and invoke the generator on a host with Node.js, Playwright and Chromium. Return the files from `outputs`. For a multi-user application, assign input and output paths in the application.

### Local models

For Qwen, Llama, Gemma, Mistral, DeepSeek and other local families, choose an installed chat or instruction-tuned model. Automatic export through an agent requires tool calling in both the model and the server. The manual route only requires a text reply containing JSON.

1. **Ollama + OpenCode.** Install Ollama and OpenCode, download the local model you want, and place the skill in `.opencode/skills/vizdata/`. From the project root, run `ollama launch opencode`, select the downloaded model, then try the export prompt above. [Ollama and OpenCode](https://docs.ollama.com/integrations/opencode)
2. **LM Studio + OpenCode.** Load a model in LM Studio and run `lms server start`. In OpenCode, open `/models`, choose the discovered `lmstudio` model and invoke the skill from the same OpenCode skill folder. The default LM Studio server address is `http://localhost:1234`. [Local server](https://lmstudio.ai/docs/developer/rest/quickstart) · [Model selection](https://opencode.ai/docs/models)
3. **llama.cpp, vLLM and other local servers.** If your agent already connects to the server, install the skill in that agent’s skill folder. With llama.cpp, you can also start `llama-server -m /path/to/model.gguf`, visit `http://localhost:8080` in a browser and follow the manual `job.json` route. The same workflow works in a plain LM Studio or Ollama chat. Once the model and dependencies are installed, this local workflow can render local data offline. [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) · [OpenCode local providers](https://opencode.ai/docs/models)

### Bionic with local Qwen

Open a new chat in a Bionic project, select the local Qwen 3.5 9B model, attach the table, and select the skill via `@vizdata`. In the prompt below, change only the values after the colons in the Parameters block. The example uses a CSV of IMDb ratings by Star Wars episode.

```text
Prepare Vizdata jobs from the attached table. Use data only from the attachment.

Parameters
Output name: automatic
Chart type: line
Design template: Standard
Sort column: Episode Number
Sort order: ascending
X-axis column: Episode
X-axis label: Episode
Y-axis column: Rating
Y-axis label: IMDb rating
Title: IMDb ratings of the Star Wars episodes
Subtitle: Audience ratings from Episode I to IX
Source: IMDb
Canvas size: 640 × 640 pixels
PNG scale: 4×
SVG scale: 1×
Locale: English (United States)
Value labels: use template

Convert the parameters into a JSON job using the Vizdata skill. Sort the rows by the chosen column. Keep X labels as written in the table and store Y values as numbers. Populate rows using the axis labels as field names and set fields.x and fields.y to those names.

Keep the visibility settings of the selected Vizdata template. For “use template,” omit showValueLabels. For an explicit “on” or “off,” set showValueLabels to true or false.

If the output name is automatic, derive a short name from the title using Latin letters, digits, and hyphens. If the name is already in use, add a number. Use the same resulting name for all files.

Save two jobs with identical data and styling:
- .scratchpad/{name}.job.json — numeric exportScale from PNG scale, outputs.png set to ../exports/{name}.png, and outputs.project set to ../exports/{name}.json.
- .scratchpad/{name}.svg.job.json — numeric exportScale from SVG scale and outputs.svg set to ../exports/{name}.svg.

Use Bionic's built-in file editor. Leave the source table in place. Reread both jobs and verify the data, scale for each format, and all three paths in outputs. Report both job paths and the row count. Run the export separately with Vizdata.
```

Run the generator once for each saved job. A 640×640 canvas yields a 2560×2560 PNG and a 640×640 SVG. The third file is the editable project JSON, which opens in Vizdata under **Project → Load**. [Generator command](#from-the-command-line)

### From the command line

1. You need Node.js, Playwright and Chromium or Google Chrome. The generator can also use the Playwright runtime bundled with Codex. For a fresh setup, open a terminal in this folder and run the commands under [Generator dependencies](#generator-dependencies).
2. Save the [sample job](#jobjson) as `job.json`. To use your own CSV, replace the `rows` array with `"csv": "data.csv"` and set `fields` to your column names. For horizontal bars, `fields.x` is the category and `fields.y` is the numeric value. Use `fields.series` for multiple series.
3. From the skill folder, run `node scripts/generate.cjs job.json`. The command prints the dimensions and file paths. CSV, custom template and output paths are relative to **job.json**. Keep only the requested formats in `outputs`. For an editable project, set `"project": "chart-project.json"` and open that file under **Project → Load** on the site.

Set `numberLocale` to the output number locale, such as `en-GB` or `de-DE`, for axis ticks and value labels. Set `showValueLabels` to show or hide value labels.

The sample uses illustrative data. Set `size.width` and `size.height` in pixels and `exportScale` to a positive integer. The generator supports bars, stacked bars, lines, areas, scatter plots, lollipop charts and heatmaps. Supported chart identifiers and additional CSV and text options are listed in [SKILL.md](SKILL.md).

<a id="generator-dependencies"></a>

## Зависимости генератора / Generator dependencies

Первая команда устанавливает модуль Playwright, вторая загружает его браузер Chromium. Выполните команды для недостающих компонентов.

The first command installs the Playwright module. The second downloads its Chromium browser. Run the commands for the components you need.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
```

На macOS генератор использует Google Chrome из `/Applications`, если браузер там установлен. При отсутствии браузера Playwright генератор ищет установленный Google Chrome в стандартных папках Windows, а на Linux, включая Ubuntu, ищет Google Chrome или Chromium. Генератор сам запускает браузер без окна, даже если тот закрыт. Для нестандартной установки или явного выбора браузера укажите путь к его исполняемому файлу в `CHROME_PATH`.

Если генератор не находит CSV, проверьте путь в `csv` относительно папки `job.json`. Например, для задания в `.scratchpad` и файла `data.csv` в корне проекта укажите `"csv": "../data.csv"`. Оставьте исходный CSV на месте. Если ошибка указывает на временную папку браузера, проверьте, может ли процесс создавать в ней файлы.

On macOS, the generator uses Google Chrome from `/Applications` when available. If the Playwright browser is missing, the generator checks standard installation paths for Google Chrome on Windows and for Google Chrome or Chromium on Linux, including Ubuntu. It starts the browser headlessly even if it is closed. For a custom installation path or to select a specific browser, set `CHROME_PATH` to its executable.

If the generator cannot find the CSV, check the `csv` path relative to the folder containing `job.json`. For a job in `.scratchpad` and `data.csv` in the project root, use `"csv": "../data.csv"`. Leave the original CSV in place. If the error points to the browser's temporary directory, check whether the process can write to it.

## job.json

В линейных и ступенчатых графиках `"lineMissingValues": "gap"` разрывает линию на пустых значениях, а `"connect"` соединяет соседние точки. По умолчанию используется `"gap"`.

For line and step charts, `"lineMissingValues": "gap"` leaves breaks at blank values and `"connect"` joins adjacent points. The default is `"gap"`.

```json
{
  "template": "antiqua",
  "chartType": "barh",
  "lang": "en",
  "dataLocale": "en-US",
  "size": { "width": 640, "height": 640 },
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
