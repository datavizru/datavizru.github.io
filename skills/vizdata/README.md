# vizdata

[Русский](#русский) · [English](#english) · [Запуск / Run](#generator-dependencies) · [22 типа / Chart types](#chart-types) · [Пример / Sample job](#jobjson)

## Русский

В редакторе откройте **Справка** и выберите **Скачать PDF**, чтобы сохранить руководство. Ссылки под заголовками разделов ведут к их описаниям, а ссылка под видом графика открывает его главу в атласе.

Версия комплекта — **2.00**. Автономный генератор и редактор используют общий модуль экспорта PNG и SVG. Числовой формат можно задать для всей диаграммы и отдельно для шкал легенды, засечек осей, подписей значений и концевых значений. В комплекте пять шаблонов. Холст по умолчанию — 640×640 px, шаг модульной сетки — 10 px.

Навык создаёт PNG, редактируемый SVG и JSON проекта. Для работы в репозитории можно сразу использовать [SKILL.md](SKILL.md) и [генератор](scripts/generate.cjs) из этой папки. Для вызова из других проектов скопируйте навык целиком. В [руководстве по выбору диаграммы](references/chart-choice.md) есть примеры для всех 22 типов.

При открытии проекта в Vizdata выбрать роль можно по аватарам над разделом «Диаграммы». В режиме «Информационный дизайнер» доступны все настройки. Проект сохраняет настройки скрытых разделов. В режиме «Автор» редактор автоматически оформляет числа, даты и время по локали данных на диаграмме и при экспорте. Генератор использует все настройки независимо от роли в браузере.

[Codex](#установка-навыка-в-codex) · [Другие агенты](#другие-агенты-с-поддержкой-навыков) · [Веб-чаты и API](#веб-чаты-и-api) · [Локальные модели](#локальные-модели) · [Bionic и Qwen](#bionic-с-локальной-моделью-qwen)

### Установка навыка в Codex

**В Windows** откройте PowerShell в корне репозитория. При обновлении будут заменены одноимённые файлы. Сохраните локальные изменения отдельно.

```powershell
$homeDir = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME '.codex' }
$skillDir = Join-Path $homeDir 'skills/vizdata'
New-Item -ItemType Directory -Force -Path $skillDir | Out-Null
Copy-Item -Path 'skills/vizdata/*' -Destination $skillDir -Recurse -Force
```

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

По умолчанию навык использует «Стандартный», холст **640 × 640 px** и экспорт PNG в масштабе **4×**. Размер PNG составит **2560 × 2560 px**. SVG по умолчанию сохраняется в масштабе 1×. Явный `exportScale` меняет масштаб обоих форматов, сохраняя компоновку и размер холста проекта.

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

Выберите **Данные → Загрузить CSV**, чтобы открыть файл в редакторе таблицы. Для правки текущих данных или вставки из буфера нажмите **Данные → Таблица**. **Применить** обновляет диаграмму, а **Скачать CSV** сохраняет текущий черновик даже до применения правок.

В группе **Формат исходных данных** выберите примеры, совпадающие с записью в файле. Распознанные числа, даты и время видны справа в локали проекта. Если значение осталось слева, проверьте разделители, порядок дня и месяца, а также формат времени.

В `dataLocale` укажите локаль публикации, а в `csvOptions` — формат исходного CSV. Например, для строки `03/16/2026 2:30 PM;1,234.50` при `"dataLocale": "ru-RU"` задайте `"csvOptions": {"delimiter":";","autoDelimiter":false,"decimal":".","grouping":",","dateOrder":"mdy","clock":"12"}`. В таблице и скачанном CSV вы увидите `16.03.2026 14:30` и `1 234,50`.

Для массива `rows` используйте даты ISO, например `2026-03-16T14:30:00Z`. Старое имя `numberLocale` учитывается, если `dataLocale` отсутствует. Параметр `showValueLabels` включает или выключает подписи значений.

В примере используются условные числа. Для изменения размеров задайте `size.width` и `size.height` в пикселях, для масштаба — положительное целое `exportScale`. Для гистограммы укажите `chartType` со значением `histogram`, столбец наблюдений в `fields.histogram` и интервалы в `histogram`. Режимы интервалов, выбор пары для Bullet и Dumbbell, настройка легенды Bubble и параметры CSV описаны в [SKILL.md](SKILL.md).

## English

Choose **Help** in the chart editor, then **Download PDF** to save the handbook. Links under panel headings open the relevant chapters. The link below Chart type opens its atlas entry.

Bundle version **2.00** shares the PNG and SVG export module with the editor. You can set a global number format and override it for legend scales, axis ticks, value labels and end values. The bundle includes five templates. The default canvas is 640×640 px with a 10 px document grid.

This skill renders charts from Vizdata JSON templates and exports PNG and editable SVG files. Rendering runs locally. The package includes the Vizdata renderer, fonts and five templates.

[Codex](#install-the-skill-in-codex) · [Other agents](#other-agents-with-skill-support) · [Web chats and APIs](#web-chats-and-apis) · [Local models](#local-models) · [Bionic and Qwen](#bionic-with-local-qwen)

### Install the skill in Codex

**Windows.** Run the [PowerShell commands](#установка-навыка-в-codex) at the repository root. Back up any changes to the installed copy first.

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

The skill defaults to the Standard template, a **640 × 640 px** canvas and **4×** PNG export. The resulting PNG is **2560 × 2560 px**. SVG defaults to 1×. An explicit `exportScale` applies to both formats and preserves the layout and project canvas size.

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

Choose **Data → Load CSV** to open a file in the table editor. Choose **Data → Table** to edit current data or paste from the clipboard. **Apply** updates the chart. **Download CSV** saves the current draft even before you apply the changes.

Under **Source format**, match the examples to your file. Recognized numbers, dates and times appear on the right in the project locale. If a value stays on the left, check the separators, date order and clock format.

In a job, use `dataLocale` for the display format and `csvOptions` for the source CSV. For example, to read `16.03.2026 14:30;1 234,50` with `"dataLocale": "en-US"`, set `"csvOptions": {"delimiter":";","autoDelimiter":false,"decimal":",","grouping":"space","dateOrder":"dmy","clock":"24"}`. The table and downloaded CSV show `03/16/2026 2:30 PM` and `1,234.50`.

For `rows`, use ISO dates such as `2026-03-16T14:30:00Z`. The legacy name `numberLocale` is used when `dataLocale` is missing. Set `showValueLabels` to show or hide value labels.

The sample uses illustrative data. Set `size.width` and `size.height` in pixels and `exportScale` to a positive integer. The generator supports bars, stacked bars, lines, areas, scatter plots, lollipops, heatmaps, bullet, dumbbell and bubble charts, and histograms. Use `fields.pairFirst` and `fields.pairSecond` for two series, or two numeric column names with `fields.pairMode` set to `columns`. Use `fields.size` for bubble area. For histograms, set `fields.histogram` to the observation column and choose `count`, `width` or `manual` in `histogram.mode`. Chart identifiers, styling and CSV options are listed in [SKILL.md](SKILL.md).

<a id="generator-dependencies"></a>

## Зависимости генератора / Generator dependencies

Откройте терминал в папке с `SKILL.md`. Сохраните [пример](#jobjson) в файл `job.json` и выполните `node scripts/generate.cjs job.json`. Для этого нужны Node.js, Playwright и браузер на Chromium. Если они уже доступны, установка не требуется.

Open a terminal next to `SKILL.md`, save the [sample](#jobjson) as `job.json` and run `node scripts/generate.cjs job.json`. Skip setup if Node.js, Playwright and a Chromium browser are available.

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

<a id="chart-types"></a>

## Типы диаграмм и поля / Chart types and fields

В редакторе откройте **Диаграммы → Помощь с выбором**. Выберите структуру таблицы и задачу или откройте **Все диаграммы**. На схемах нет чисел. В примерах таблиц приведены условные значения. Для задания генератора возьмите код выбранной диаграммы из таблицы ниже и укажите свои поля.

In the editor, open **Charts → Help me choose**. Choose a table structure and a question, or browse **All charts**. The diagrams omit numbers and the tables use sample values. For a generator job, use the chart code below and map your own columns.

Задайте тип в `chartType`, а имена столбцов в `fields`. Ключи `x` и `y` у горизонтальных столбцов и леденцовых диаграмм обозначают категорию и число соответственно. В интерфейсе редактора оси X и Y соответствуют их положению на экране.

Set `chartType` and use column names in `fields`. For horizontal bars and lollipops the job still uses `x` for the category and `y` for its value. The editor labels the axes by screen direction.

| `chartType` | Поля / Fields |
| --- | --- |
| `barSimple`, `barhSimple` | `x` — категория / category, `y` — число / value, `series` — игнорируется / ignored |
| `bar`, `barh`, `lollipop`, `lollipopH` | `x` — категория / category, `y` — число / value, `series` — необязательно / optional |
| `barStack`, `barhStack`, `barStackNorm`, `barhStackNorm` | `x` — категория / category, `y` — число / value, `series` — часть / segment |
| `bullet`, `bulletH`, `dumbbell`, `dumbbellH` | `x` — категория / category. Для двух столбцов / for two columns use `"pairMode": "columns"`, `pairFirst`, `pairSecond`. Для двух рядов / for two series use `"pairMode": "series"`, `y`, `series`, `pairFirst`, `pairSecond` |
| `line`, `lineStepBefore`, `lineStepAfter`, `area` | `x` — время или координата / time or position, `y` — значение / value, `series` — ряд / series |
| `point`, `bubble` | `x`, `y` — координаты / coordinates. Для пузырьков / for bubbles add `size` > 0 |
| `heatmap` | `x` — столбец / column, `series` — строка / row, `y` — значение / value |
| `histogram` | `histogram` — числовой столбец с наблюдениями / numeric observations |

Настройки пар, пузырьков, фасетов и интервалов гистограммы описаны в [SKILL.md](SKILL.md). Для выбора типа используйте [справочник](references/chart-choice.md).

Разделы **Концевые маркеры** и **Концевые подписи** доступны для `line`, `lineStepBefore`, `lineStepAfter` и `area`. Настройки `style.endMarkers` сохраняются при смене типа диаграммы.

The editor shows **End markers** and **End labels** for `line`, `lineStepBefore`, `lineStepAfter` and `area`. Switching chart types preserves `style.endMarkers`.

Редактор показывает прозрачность в процентах. В заданиях, проектах и шаблонах задавайте её числом от 0 до 1. Например, `"markOpacity": 0.65` соответствует 65 % в редакторе.

В разделе **Формы** обводка задаётся отдельно от заливки. Например, `"markStroke": {"show": true, "color": "#000000", "width": 2, "opacity": 0.35}` внутри `style` задаёт чёрную обводку толщиной 2 px с непрозрачностью 35 %. По умолчанию `opacity` равна 1.

The editor displays opacity as a percentage. Use a value from 0 to 1 in jobs, projects and templates. For example, `"markOpacity": 0.65` corresponds to 65% in the editor.

Under **Shapes**, set the outline separately from the fill. For a 2 px black outline at 35% opacity, put `"markStroke": {"show": true, "color": "#000000", "width": 2, "opacity": 0.35}` inside `style`. The default outline opacity is 1.

В полях размеров редактор показывает `px` после числа. В JSON указывайте число без суффикса. Если единицу можно выбрать, задавайте её в отдельном поле `unit`.

Size fields display `px` after the number. Use a number without a suffix in JSON. For controls with a choice of units, specify the unit in the separate `unit` field.

Для текста диаграммы выбирайте доступные начертания шрифта. Например, PT Sans поддерживает жирный и курсив, а PT Mono представлен только обычным начертанием.

Choose a face available in the chart font. For example, PT Sans includes bold and italic, while PT Mono includes only regular.

Для `style.axes.x.position` доступны `bottom` и `top`, для `style.axes.y.position` — `left` и `right`. На обеих осях `both` показывает ось с двух сторон, а `none` скрывает её. Сетка и опорные линии сохраняют свои настройки.

Цвет `color` и непрозрачность `opacity` настраиваются отдельно для `line`, `ticks`, `grid` и `referenceLines` в `style.axes.x` и `style.axes.y`. Цвета проекций точек на оси задают `style.pointProjections.x.color` и `style.pointProjections.y.color`. По умолчанию они берутся из шаблона.

Set `style.axes.x.position` to `bottom` or `top`, and `style.axes.y.position` to `left` or `right`. Both settings also accept `both` to show the axis on both sides and `none` to hide it. Grid and reference lines keep their own settings.

Set `color` and `opacity` independently for `line`, `ticks`, `grid` and `referenceLines` under `style.axes.x` and `style.axes.y`. Point projections use the template colors unless you override `style.pointProjections.x.color` or `style.pointProjections.y.color`.

### Форма точки / Scatter point shape

У точечной диаграммы (`point`) форма по умолчанию — круг (`circle`). Выберите **Формы → Форма точки → Штрих** или задайте `style.pointShape` равным `"tick"`. Штрих параллелен оси категорий. Толщина задаётся в пикселях, ширина — в пикселях (`pixels`) или процентах от шага категории (`percent`).

Scatter plots (`point`) use circles (`circle`) by default. Choose **Shapes → Point shape → Tick** or set `style.pointShape` to `"tick"`. Each tick runs parallel to the category axis. Set thickness in pixels and width in pixels (`pixels`) or as a percentage of the category step (`percent`).

```json
{
  "chartType": "point",
  "style": {
    "pointShape": "tick",
    "pointTick": { "thickness": 2, "width": 60, "unit": "percent" }
  }
}
```

### Форма головки / Lollipop head shape

У леденцовых диаграмм по умолчанию круглая головка (`circle`). Выберите **Формы → Форма головки → Штрих** или задайте `style.lollipopHeadShape` равным `"tick"`. В `lollipop` штрих горизонтальный, в `lollipopH` — вертикальный. В `style.lollipopTick` задайте толщину в пикселях, ширину — в пикселях (`pixels`) или процентах (`percent`). За 100% берётся шаг категории, при группировке — место одного ряда. Настройки точечной диаграммы хранятся отдельно.

Lollipops use circles (`circle`) by default. Choose **Shapes → Head shape → Tick** or set `style.lollipopHeadShape` to `"tick"`. The tick is horizontal for `lollipop` and vertical for `lollipopH`. In `style.lollipopTick`, set thickness in pixels and width in pixels (`pixels`) or as a percentage (`percent`). A width of 100% spans one category step or the space for one series in a group. Scatter plot settings are separate.

```json
{
  "chartType": "lollipop",
  "style": {
    "lollipopHeadShape": "tick",
    "lollipopTick": { "thickness": 2, "width": 60, "unit": "percent" }
  }
}
```

### Форма точек гантельной диаграммы / Dumbbell point shapes

В разделе **Формы** настройте форму точки отдельно для первого и второго рядов. В задании им соответствуют `style.dumbbell.first` и `style.dumbbell.second`. По умолчанию обе точки круглые (`circle`). Для круга задайте диаметр в пикселях (`diameter`). Для штриха (`tick`) задайте толщину в пикселях и ширину в пикселях (`pixels`) или процентах от шага категории (`percent`). В `dumbbell` штрихи горизонтальные, в `dumbbellH` — вертикальные.

Under **Shapes**, set **Point shape** separately for the first and second series. In a job, use `style.dumbbell.first` and `style.dumbbell.second`. Both points default to circles (`circle`). Set each circle’s `diameter` in pixels. For a tick (`tick`), set thickness in pixels and width in pixels (`pixels`) or as a percentage of the category step (`percent`). Ticks are horizontal for `dumbbell` and vertical for `dumbbellH`.

```json
{
  "chartType": "dumbbellH",
  "style": {
    "dumbbell": {
      "first": {
        "shape": "tick",
        "tick": { "thickness": 2, "width": 60, "unit": "percent" }
      },
      "second": { "shape": "circle", "diameter": 10 }
    }
  }
}
```

### Подсветка отрицательных значений / Highlighting negative values

У столбцов (`barSimple`), брусков (`barhSimple`) и обеих леденцовых диаграмм (`lollipop`, `lollipopH`) в разделе **Заливка и палитра** доступны **Подсвечивать отрицательные значения** и **Цвет отрицательных значений**. В шаблоне **Стандартный** подсветка включена.

For columns (`barSimple`), bars (`barhSimple`) and both lollipop charts (`lollipop`, `lollipopH`), open **Fill and palette** to set **Highlight negative values** and **Negative value color**. The **Default** template has highlighting on.

В задании `style.negativeBars.color` задаёт цвет для значений ниже нуля. У леденцовых диаграмм он применяется и к головке, и к ножке. Ноль и положительные значения сохраняют цвет ряда или основной цвет `style.markColor`, если ряд не задан. Задайте `style.negativeBars.enabled` равным `false`, чтобы использовать обычные цвета для всех значений. Ниже приведены настройки шаблона **Стандартный**.

In the job, `style.negativeBars.color` sets the color for values below zero, including both the head and stem of a lollipop. Zero and positive values keep their series color or the main color `style.markColor` if no series is set. Set `style.negativeBars.enabled` to `false` to use the usual colors for all values. The **Default** template uses the following settings.

```json
{
  "style": {
    "markColor": "#129A96",
    "negativeBars": { "enabled": true, "color": "#E05250" }
  }
}
```

### Легенда / Legend

В редакторе раздел **Легенда** находится справа. У каждого заголовка свой переключатель и кнопка ↺ для возврата к имени столбца. В задании задайте видимость через `style.legend.titleShow` и `style.bubble.legendTitleShow`. Собственный текст хранится в `texts.legendTitle` и `style.bubble.legendTitle`. При включённом заголовке пустая строка возвращает имя столбца. Оба заголовка используют `style.text.legendTitle`, подписи обеих легенд — `style.text.legendLabel`.

The **Legend** section has independent title switches and reset buttons. Use `style.legend.titleShow` for the main title and `style.bubble.legendTitleShow` for the size title. Set `texts.legendTitle` or `style.bubble.legendTitle` to an empty string to follow the selected column name. Both legends share the **Legend title** and **Legend text** styles.

Настройки маркеров и подписей цветовой легенды находятся в `style.legend`. Для диаграмм с наложением и гантельных диаграмм форма маркеров выбирается автоматически. При открытии старых проектов редактор пересчитывает размеры в пиксели.

Set color legend markers and labels in `style.legend`. Bullet and dumbbell charts choose their marker shapes automatically. The editor converts saved marker sizes to pixels when opening older projects.

| Поле / Field | Назначение / Meaning | По умолчанию / Default |
|---|---|---|
| `markerShape` | Круг, квадрат или горизонтальная линия / Circle, square or horizontal line (`circle`, `square`, `line`) | `circle` |
| `markerHeight` | Диаметр круга или сторона квадрата / Circle diameter or square side | 8 px |
| `lineLength` | Длина линии / Line length | 24 px |
| `lineThickness` | Толщина линии / Line thickness | 2 px |
| `itemGap` | Зазор между парами «маркер и подпись» в строке, включая 0 / Gap between marker–label pairs in a row, including 0 | 15 px |
| `labelAlign` | Выравнивание подписи по маркеру / Vertical label alignment relative to the marker (`top`, `center`, `bottom`) | `center` |

Расстояние между легендами цвета и размера пузырьков задаёт `style.bubble.legendGap`. По умолчанию это 20 px. Если в проекте уже указан интервал, редактор использует его, включая 0.

Use `style.bubble.legendGap` to set the space between the color and bubble size legends. The default is 20 px. Projects keep their saved spacing, including 0.

### Числовой формат / Number format

В режимах **Дата-журналист** и **Информационный дизайнер** раздел **Числовой формат** доступен в правой панели. У дизайнера он находится сразу под разделом **Надписи**. В режиме **Автор** раздел скрыт, числа автоматически оформляются по локали данных. При возврате к любой из двух других ролей снова действуют сохранённые настройки. В списке **Настроить** выберите **Общий формат** для всех числовых подписей или измените настройки одного элемента. В списке видны только элементы выбранной диаграммы с учётом типа данных на осях. Нажмите **Вернуть общий формат**, чтобы снять исключение. Даты, текст и названия рядов сохраняют свой вид.

In **Data journalist** or **Information designer** mode, open **Number format** in the right panel. In the designer’s panel it follows **Text styles**. **Author** mode hides this section and formats numbers automatically using the data locale. Switching back to either of the other roles restores your custom formats. In **Settings for**, choose **Global format** for all numeric labels or edit an individual element. The list shows only the options that apply to the selected chart and its axis data types. Click **Use global format** to remove an override. Dates, text and series names keep their original display.

| Настроить / Settings for | Поле задания / Job field |
|---|---|
| Общий формат / Global format | `style.globalNumberFormat` |
| Легенда градиента / Gradient legend | `style.heatmap.legendNumberFormat` |
| Шкала размеров пузырьков / Bubble size scale | `style.bubble.legendNumberFormat` |
| Засечки оси X / X-axis ticks | `style.axes.x.labels.numberFormat` |
| Засечки оси Y / Y-axis ticks | `style.axes.y.labels.numberFormat` |
| Подписи значений / Value labels | `style.valueLabels.numberFormat` |
| Концевые значения / End values | `style.endMarkers.value.numberFormat` |

Поля каждого формата по умолчанию — `{"preset":"auto","custom":"","prefix":"","suffix":""}`. В настройках элемента любой `preset`, кроме `auto`, либо непустой `prefix` или `suffix` задаёт исключение. Для независимого автоматического формата укажите `{"preset":"auto","independent":true}`. У шкал легенды формат действует на оба конца.

Each format defaults to `{"preset":"auto","custom":"","prefix":"","suffix":""}`. A local preset other than `auto`, a nonempty prefix or a nonempty suffix makes the element independent. Use `{"preset":"auto","independent":true}` to keep automatic formatting even when the global format changes. Each legend format applies to both ends of its scale.

Допустимые значения `preset` / Available presets

`auto`, `integerPlain`, `integerGrouped`, `fixed1`, `fixed2`, `percent`, `percent1`, `compact`, `scientific`, `custom`.

В режиме **Свой формат** примеры D3 следуют локали данных `dataLocale`. Запись `{"preset":"custom","custom":",.1f","suffix":" °C"}` выводит `12,5 °C` для `ru-RU` и `12.5 °C` для `en-US`.

In **Custom format**, D3 examples follow the data locale `dataLocale`. The same code produces `12.5 °C` for `en-US` and `12,5 °C` for `ru-RU`.

#### Разделители / Separators

Подраздел **Разделители** относится к формату, выбранному в списке **Настроить**. В объект общего или индивидуального формата можно добавить `separators`. По умолчанию оба знака следуют локали данных. Для целых без группировки выберите `integerPlain` в списке форматов.

**Separators** applies to the format selected in **Settings for**. Add the optional `separators` object to a global or individual format. Both separators follow the data locale by default. For ungrouped integers, select the `integerPlain` preset.

| `preset` | Пример / Example | Поля / Controls |
|---|---|---|
| `integerPlain` | `12345` | Подраздел скрыт / Section hidden |
| `integerGrouped` | `12 345` | Разделитель разрядов / Thousands separator |
| `fixed1` | `12 345,6` | Оба поля / Both controls |
| `percent1` | `12,5%` | Дробная часть / Decimal mark |

| Поле / Field | Допустимые значения / Allowed values |
|---|---|
| `separators.thousands` | `auto`, `space`, `nbsp`, `narrow`, `comma`, `dot` |
| `separators.decimal` | `auto`, `,`, `.` |

```json
{
  "style": {
    "globalNumberFormat": {
      "preset": "fixed1",
      "separators": { "thousands": "space", "decimal": "," }
    }
  }
}
```

Для старых проектов сохраняется поддержка `integer`, `style.axisNumberFormat` и полей `separator` и `decimal` в `style.valueLabels.numberFormat`.

Older projects retain support for `integer`, `style.axisNumberFormat` and the `separator` and `decimal` fields in `style.valueLabels.numberFormat`.

### Формат даты и времени / Date and time format

В режимах **Дата-журналист** и **Информационный дизайнер** этот раздел появляется в правой панели сразу под **Числовым форматом**, если на оси X или Y есть даты или время. Формат можно задать отдельно для каждой такой оси, в том числе для подписей категорий. В режиме **Автор** даты и время автоматически оформляются по локали данных. При возврате в режим **Дата-журналист** или **Информационный дизайнер** снова действуют сохранённые форматы.

In **Data journalist** and **Information designer** modes, this section appears directly below **Number format** in the right panel when the X or Y axis uses dates or times. Set the format separately for each applicable axis, including category labels. **Author** mode formats dates and times automatically using the data locale. Switching back to **Data journalist** or **Information designer** restores the saved formats.

В задании укажите `timeFormat` в `style.axes.x.labels` или `style.axes.y.labels`. Например, `{"timeFormat":"custom","customTimeFormat":"%-d %b %Y"}` выводит день, сокращённое название месяца и год.

Set `timeFormat` under `style.axes.x.labels` or `style.axes.y.labels` in the job. For example, `{"timeFormat":"custom","customTimeFormat":"%-d %b %Y"}` shows the day, abbreviated month and year.

Время без даты остаётся категорией. Редактор не добавляет календарную дату и предлагает для такой оси только форматы времени. Для дат по-прежнему доступны все варианты записи даты.

Times without a date remain categories. The editor does not add a calendar date and offers only time formats for that axis. Axes with dates keep their existing date formats.

| `timeFormat` | Время без даты / Time only |
|---|---|
| `auto` | Авто / Auto |
| `time` | Часы и минуты / Hours and minutes (`14:30`) |
| `timeSeconds` | Часы, минуты и секунды / Hours, minutes and seconds (`14:30:15`) |
| `time12` | 12-часовой формат / 12-hour clock (`2:30 PM`) |
| `custom` | Свой формат / Custom format (`customTimeFormat`, например / e.g. `%H:%M:%S`) |

### Ячейки тепловой карты / Heatmap cells

В разделе **Формы** задайте зазор между ячейками (`style.heatmap.cellGap`) и радиус скругления углов (`style.heatmap.cornerRadius`). По умолчанию оба значения равны 0 px. Зазор действует по обеим осям.

In **Shapes**, set the cell gap (`style.heatmap.cellGap`) and corner radius (`style.heatmap.cornerRadius`). Both default to 0 px. The gap applies in both directions.

## Панели редактора / Editor panels

В режиме **Информационный дизайнер** откройте **Диаграммы → Примеры**. Пиктограммы перед названиями проектов совпадают со значками в списке **Вид графика**.

In **Information designer** mode, open **Charts → Examples**. Each project uses the icon for its chart in the **Chart type** list.

В разделе **Текст → Подписи внизу** кнопка **©** вставляет знак в поле копирайта.

Кнопка **Сбросить тексты** находится внизу раздела **Текст** и видна, даже когда все подразделы свёрнуты. После подтверждения она очищает пять полей в `texts` — `title`, `subtitle`, `comment`, `footerSources` и `footerCopyright`. В `axisTitleX` и `axisTitleY` возвращаются имена выбранных столбцов. Легенда, заголовки фасетов и все настройки осей и фасетов сохраняются. Сброс можно отменить одним действием.

In **Text → Bottom captions**, **©** inserts the copyright symbol.

The **Reset text** button sits at the bottom of **Text** and stays visible even when all subsections are collapsed. Once you confirm, it clears five fields in `texts` — `title`, `subtitle`, `comment`, `footerSources` and `footerCopyright`. The `axisTitleX` and `axisTitleY` fields revert to the current column names. The legend, facet titles and all axis and facet settings stay unchanged. One undo restores the previous text.

В режимах **«Дата-журналист»** и **«Информационный дизайнер»** список **«Найти раздел»** вверху правой панели открывает выбранный раздел и прокручивает панель к нему.

In **Data journalist** and **Information designer** modes, use **Find a section** at the top of the right panel to open a section and scroll to it.

В редакторе **Alt+↑** сворачивает разделы обеих панелей, **Alt+↓** разворачивает их. На Mac используйте **⌥↑** и **⌥↓**. Памятка находится под разделом **Проект**. Дополнительные отступы области построения настраиваются в разделе **Внутренние границы**.

In the editor, **Alt+↑** collapses all sections in both panels and **Alt+↓** expands them. On Mac, use **⌥↑** and **⌥↓**. The shortcut list appears below **Project**. Use **Inner margins** to adjust the insets of the plot area.

В редакторе **Текст → Типограф → Применить к текстам** исправляет тексты диаграммы за один шаг. Язык интерфейса `lang` определяет подписи настроек, а `dataLocale` — правила и примеры. Кнопка **Изменить локаль** в «Типографе» синхронизирована с **Данные → Локаль данных** и с разделом **Числовой формат** в режимах **Дата-журналист** и **Информационный дизайнер**. Для `en-US` примеры оформления — `J. R. R. Tolkien` и `$12,500.50`, для `ru-RU` — `А.С. Пушкин` и `12 500,50 ₽`. Разделители берутся из настроек подписей значений, а в заголовках осей — из настроек осей. В полях и JSON неразрывные пробелы видны как `{nbsp}`. Цветовая подсветка видна только в полях ввода. Настройки правил остаются в браузере. Генератор автоматически связывает предлоги, союзы, междометия и английские артикли со следующим словом с учётом локали. Остальное оформление подготовьте в задании.

При русской локали кнопка **Ёфикатор** отдельно восстанавливает «ё» по локальным словарям [eyo-kernel](https://github.com/e2yo/eyo-kernel). Спорные случаи показываются по одному на каждое вхождение. Генератор оставляет «е» и «ё» как в задании.

In the editor, **Text → Typography → Format chart text** applies the rules in one undoable action. The interface language `lang` controls the labels. **Change locale** in **Typography** stays in sync with **Data → Data locale** and with **Number format** in **Data journalist** and **Information designer** modes. The project’s `dataLocale` controls the rules and examples, such as `J. R. R. Tolkien` and `$12,500.50` for `en-US`, or `А.С. Пушкин` and `12 500,50 ₽` for `ru-RU`. Numbers use value label separators except in axis titles, which use axis settings. Fields and project JSON show non-breaking spaces as `{nbsp}`. Only the input fields highlight the codes. Rule preferences stay in the browser. The generator keeps prepositions, conjunctions, interjections and English articles with the next word according to the locale. Supply other typography in the job text.

With a Russian data locale, **Restore ё** checks chart text against the local [eyo-kernel](https://github.com/e2yo/eyo-kernel) dictionaries. The editor asks about each ambiguous occurrence. The generator preserves the spelling supplied in the job.

## job.json

Все пути считаются от папки задания. Укажите `rows` или путь в `csv`, затем оставьте в `outputs` нужные форматы. В редакторе откройте **Проект → Загрузить** и выберите `out/visitors-project.json`. Для повторного экспорта сохраните исходное задание и таблицу.

Paths are relative to the job file. Supply `rows` or a `csv` path and keep only the required `outputs`. Use **Project → Load** to open `out/visitors-project.json`. Keep the job and source data for repeat exports.

В линейных и ступенчатых графиках `"lineMissingValues": "gap"` разрывает линию на пустых значениях, а `"connect"` соединяет соседние точки. По умолчанию используется `"gap"`.

For line and step charts, `"lineMissingValues": "gap"` leaves breaks at blank values and `"connect"` joins adjacent points. The default is `"gap"`.

```json
{
  "template": "antiqua",
  "chartType": "barhSimple",
  "lang": "en",
  "dataLocale": "en-US",
  "size": { "width": 640, "height": 640 },
  "rows": [
    { "Department": "Box office", "Visitors": 34 },
    { "Department": "Fitting room", "Visitors": 18 }
  ],
  "fields": { "x": "Department", "y": "Visitors" },
  "texts": { "title": "The box office drew nearly twice as many visitors as the fitting room", "footerSources": "Illustrative data" },
  "outputs": {
    "png": "out/visitors.png",
    "svg": "out/visitors.svg",
    "project": "out/visitors-project.json"
  }
}
```
