# vizdata ai skill

[English](#english) · [Русский](#русский)

## English

Vizdata helps your AI agent turn a table into a chart. Tell the agent what you want to show. It can choose a chart type for you.

**Set up the skill** · [Codex](#install-the-skill-in-codex) · [ChatGPT](#chatgpt) · [Claude.ai](#claudeai) · [Other agents](#other-agents-with-skill-support) · [Local models](#local-models)

### Your first chart

If the skill is ready, try this in chat. The data is in the message, so you can skip the attachment.

> Use Vizdata to draw a column chart of units sold per month. We sold 120 in January, 148 in February and 96 in March. Send me a PNG, an editable SVG and the Vizdata project.

- **PNG** is ready to drop into a slide or document.
- **SVG** lets you edit individual shapes in a vector graphics editor.
- **Vizdata project (JSON)** lets you update the data and labels later.

If the chat replies with text only, [ask for a job in JSON](#text-only-chats) and run the generator locally.

To make a change, continue in the same chat.

> Show the number above each column. Keep the colors, size and everything else the same.

For your own chart, attach a CSV or Excel file, or paste a table into the chat. If you have a separate brief, attach it too. You can specify one of the [22 chart types](#chart-types) and a [template](#templates) or leave both choices to the agent.

**Reference** · [Command line](#from-the-command-line) · [Sample job.json](#jobjson) · [Chart styling](#chart-styling) · [API](#using-an-api)

### Install the skill in Codex

To install from GitHub, send this message in Codex. You can skip the manual installation below.

> $skill-installer Install vizdata from https://github.com/datavizru/datavizru.github.io/tree/main/skills/vizdata

<a id="verify-codex-en"></a>

Type `$vizdata` in a new chat and ask “Which templates can I use?” Check the answer against the [five templates](#templates). If the skill is missing, restart Codex.

For your [first chart](#your-first-chart), start the request with `$vizdata`. If the files don’t appear, check the [generator setup](#generator-dependencies).

#### In Codex chat

If you have this repository open in Codex, point to [SKILL.md](SKILL.md) directly. For example, attach a table and a brief, then ask for the chart.

> Use the skill in skills/vizdata/SKILL.md. Turn the attached table and brief into a chart using the Antiqua template. Use a 640×640 px canvas and export at 4×. Save a PNG and an editable SVG.

#### Manual installation from a local copy

To use the skill in other projects, copy it once. Run the commands for your system at the repository root. They replace matching files, so back up any changes to your installed copy first.

The commands use `$CODEX_HOME/skills/vizdata` or `~/.codex/skills/vizdata` if `CODEX_HOME` is unset. You can also use `~/.agents/skills/vizdata` as described in the [OpenAI guide](https://learn.chatgpt.com/docs/build-skills).

<a id="codex-windows"></a>

<details>
<summary>Windows installation (PowerShell)</summary>

```powershell
$homeDir = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME '.codex' }
$skillDir = Join-Path $homeDir 'skills/vizdata'
New-Item -ItemType Directory -Force -Path $skillDir | Out-Null
Copy-Item -Path 'skills/vizdata/*' -Destination $skillDir -Recurse -Force
```

To install in `~/.agents`, replace the first two lines with `$skillDir = Join-Path $HOME '.agents/skills/vizdata'`.

</details>

<details>
<summary>macOS and Linux</summary>

```sh
skill_dir="${CODEX_HOME:-$HOME/.codex}/skills/vizdata"
mkdir -p "$skill_dir" && cp -R skills/vizdata/. "$skill_dir/"
```

To install in `~/.agents`, replace the first line with `skill_dir="$HOME/.agents/skills/vizdata"`.

</details>

[Verify the installation in Codex](#verify-codex-en)

### Web chats and APIs

If you need to upload the skill, download the [repository](https://github.com/datavizru/datavizru.github.io) with **Code → Download ZIP** and unzip it. The skill is in `skills/vizdata/`.

#### ChatGPT

If your workspace has **Plugins → Skills**, choose **Add → Upload from your computer** and follow the prompts to upload the skill from `skills/vizdata/`. Then try the [first chart](#your-first-chart). Availability depends on your account and workspace. [OpenAI guide](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

#### Claude.ai

1. Zip the entire `skills/vizdata/` folder. Check that the archive contains `vizdata/SKILL.md`. The `vizdata.zip` download on the website contains the editor.
2. Choose **Plugins → Add → Upload plugin**. If the sidebar shows **Customize**, use **Customize → Skills → + → Create skill → Upload a skill**.
3. Upload the ZIP, enable the skill and code execution, then try the [first chart](#your-first-chart). File export requires Playwright and a compatible browser in the chat environment. [Anthropic guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

#### Text-only chats

If you can't upload the skill or the chat can't create files, send your table and the [sample job](#jobjson) to any chat that can write JSON, such as ChatGPT, Gemini, DeepSeek, Le Chat, Grok, Kimi or Perplexity.

> Return only valid JSON following this example. Put my data in `rows`, use my column names in `fields` and set the PNG and SVG paths in `outputs`.

Save the reply as `job.json` and [run the generator locally](#from-the-command-line). From the repository root, enter the skill folder with `cd skills/vizdata` first. The generator creates the files listed in `outputs`.

#### Using an API

Give the model the same example. Have your application validate the JSON, save it in the request’s working directory and run the [generator](scripts/generate.cjs) on a host with the [required software](#generator-dependencies). Return the files from `outputs`. For a multi-user application, set input and output paths in the application.

### Other agents with skill support

Find your client below and copy the **entire** `skills/vizdata/` folder into the listed folder. For example, Claude Code should now have `.claude/skills/vizdata/SKILL.md` alongside `assets/`, `references/` and `scripts/`.

Paths starting with a dot are relative to the project root. `~` is your home directory. OpenClaw uses the agent workspace. If this repository is the workspace, the skill is already in place.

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

<details>
<summary>Copy commands for Claude Code</summary>

Run these at the repository root. For another client, change the destination folder.

**macOS and Linux**

```sh
mkdir -p .claude/skills
cp -R skills/vizdata .claude/skills/
```

**Windows PowerShell**

```powershell
New-Item -ItemType Directory -Force .claude/skills | Out-Null
Copy-Item -Recurse -Force skills/vizdata .claude/skills/
```

</details>

Open a new session, invoke the skill and try the [first chart](#your-first-chart). To export files, the agent needs permission to write files and run commands, plus the [generator dependencies](#generator-dependencies) in its environment.

### Local models

[Using Bionic with Qwen? Jump to the full prompt.](#bionic-with-local-qwen)

For Qwen, Llama, Gemma, Mistral or DeepSeek, use a chat or instruction-tuned model. For automatic export, both the model and the server must support tool calls. Otherwise, follow the [text-only instructions](#text-only-chats).

1. **Ollama + OpenCode.** Install Ollama and OpenCode, download the local model you want, and place the skill in `.opencode/skills/vizdata/`. From the project root, run `ollama launch opencode`, select the downloaded model, then try the [first chart](#your-first-chart). [Ollama and OpenCode](https://docs.ollama.com/integrations/opencode)
2. **LM Studio + OpenCode.** Load a model in LM Studio and run `lms server start`. In OpenCode, open `/models`, choose the discovered `lmstudio` model and invoke the skill from the same OpenCode skill folder. The default LM Studio server address is `http://localhost:1234`. [Local server](https://lmstudio.ai/docs/developer/rest/quickstart) · [Model selection](https://opencode.ai/docs/models)
3. **llama.cpp, vLLM and other local servers.** If your agent already connects to the server, install the skill in that agent’s skill folder. With llama.cpp, you can also start `llama-server -m /path/to/model.gguf`, visit `http://localhost:8080` in a browser and follow the [text-only instructions](#text-only-chats). The same workflow works in a plain LM Studio or Ollama chat. Once the model and dependencies are installed, this local workflow can render local data offline. [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) · [OpenCode local providers](https://opencode.ai/docs/models)

### Bionic with local Qwen

Open a new chat in a Bionic project, select the local Qwen 3.5 9B model, attach the table, and select the skill via `@vizdata`. In the prompt below, change only the values after the colons in the Parameters block. The example uses a CSV of IMDb ratings by Star Wars episode.

<details>
<summary>Show the full prompt for Bionic</summary>

```text
Prepare Vizdata jobs from the attached table. Use data only from the attachment.

Parameters
Output name: automatic
Chart type: line
Design template: Default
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

</details>

Run the [generator command](#from-the-command-line) once for each job. With these settings, a 640 × 640 px canvas yields a 2560 × 2560 px PNG, a 640 × 640 px SVG and an editable project JSON file.

<a id="templates"></a>

### Template names

Version **0.2.0** has five templates. The skill starts with **Default**. You can name another template in chat or attach a custom Vizdata JSON template. In `job.json`, use one of the values from the second column.

| Template | `template` (`job.json`) |
|---|---|
| Default | `"standard"` / `"default"` |
| Grotesque | `"grotesk"` |
| Antiqua | `"antiqua"` |
| Golos | `"Golos"` |
| Public Types | `"Public Types"` |

The default canvas is **640 × 640 px** with a 10 px grid. PNG exports at 4× (**2560 × 2560 px**) and SVG at 1×. To change the scale for both, ask for a different export scale in chat or set `exportScale` in the job. At 2×, both files are 1280 × 1280 px. The project canvas and SVG `viewBox` stay at 640 × 640.

<a id="generator-dependencies"></a>

### From the command line

Open a terminal in the skill folder, where `SKILL.md` and `scripts/` are side by side.

You need Node.js, Playwright and either Chromium or Google Chrome. The generator can also use the Playwright bundled with Codex. If everything is ready, go straight to the [sample job](#jobjson).

#### Install generator dependencies

Install Node.js with npm if you don't have it yet. The first command installs Playwright. The second downloads Chromium. Run only the commands you need.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
```

### job.json

A **job** tells the generator what to draw and where to save the files. This example compares visitor counts for two departments. The data is already in `rows`, so you can run it without a CSV.

Save the code below as `job.json` next to `SKILL.md`, using UTF-8 without a BOM. If a chat has already written a job for you, use that file instead.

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

Run this command in the skill folder.

```sh
node scripts/generate.cjs job.json
```

The generator prints the file paths and dimensions. For the sample, it creates three files in `out/`. Running the same job again replaces files with the same names.

| File | What you can do with it |
|---|---|
| `out/visitors.png` | Insert the 2560 × 2560 px image into a document or slide. |
| `out/visitors.svg` | Edit the 640 × 640 px vector graphic. |
| `out/visitors-project.json` | Reopen the chart to change its data, labels or styling. |

[Vizdata](https://datavizru.github.io/vizdata/) is a chart editor that runs in your browser. To edit the chart, choose **Project → Load** and open `out/visitors-project.json`. To repeat the export with the generator, keep `job.json` and your source data.

#### Use your own data

1. Replace the sample data in `rows`. To read a CSV instead, replace the entire `"rows": […]` entry with `"csv": "data.csv"`.
2. In `fields`, enter the column names exactly as they appear in your table. For horizontal bars, `x` is the category and `y` is its numeric value. Update the title and source in `texts`.
3. In `outputs`, keep the formats you want. Keep `outputs.project` if you want to edit the chart later. Paths to the CSV, custom template and results are relative to the folder containing `job.json`.

The sample uses `barhSimple`, which shows one value per department and ignores `fields.series`. To compare years, add a `Year` column, change `chartType` to `barh` and add `"series": "Year"` to `fields`. Use `barhStack` for stacked bars.

#### Troubleshooting

- **CSV file missing.** Check the path in `csv`. If the job is in `.scratchpad/` and `data.csv` is at the project root, use `"csv": "../data.csv"`. You can leave the original file in place.
- **Playwright is missing.** Run the [setup commands](#generator-dependencies) in the skill folder used by the agent.
- **Browser won't start.** Check that Chromium or Chrome is installed. For a custom location, set `CHROME_PATH` to the browser executable. If the error mentions the temporary directory, check that the generator can write there.

<details>
<summary>How the generator finds a browser</summary>

On macOS, the generator uses Google Chrome from `/Applications` when available. If the Playwright browser is missing, the generator checks standard installation paths for Google Chrome on Windows and for Google Chrome or Chromium on Linux, including Ubuntu. It starts the browser headlessly even if it is closed.

</details>

<a id="chart-types"></a>

### Chart types and fields

[Chart selection guide](references/chart-choice.md) · [Paired values](#paired-values) · [Styling](#chart-styling) · [Legend](#legend) · [Numbers](#number-format) · [Dates and times](#date-and-time-format)

Set `chartType` to a code from the table and map column names in `fields`. For horizontal bars and lollipops, `x` is the category and `y` is its value.

| Chart and `chartType` | What it shows | Columns in `fields` |
| --- | --- | --- |
| **Column**<br>`barSimple` | Column height compares one value per category, such as visits by day. | `x` — category, `y` — value. The generator ignores `series`. |
| **Grouped column**<br>`bar` | Side-by-side columns compare series within each category, such as orders by channel each month. | `x` — category, `y` — value, `series` — optional grouping column. |
| **Stacked column**<br>`barStack` | Column height shows the total. Colored segments show how much each part contributes. | `x` — category, `y` — value, `series` — segment. |
| **100% stacked column**<br>`barStackNorm` | Each column represents 100%. Compare the share of each segment across categories. | `x` — category, `y` — value, `series` — segment. |
| **Vertical bullet**<br>`bullet` | Two overlapping columns compare a pair of values, such as actual sales and a target. | `x` — category. [Choose two columns or two series](#paired-values). |
| **Bar**<br>`barhSimple` | Bar length compares one value per category. Long category names fit to the left. | `x` — category, `y` — value. The generator ignores `series`. |
| **Grouped bar**<br>`barh` | Bars for different series sit one above another within each category for easy comparison. | `x` — category, `y` — value, `series` — optional grouping column. |
| **Stacked bar**<br>`barhStack` | The full bar shows the total for a group. Each segment shows a contribution to that total. | `x` — category, `y` — value, `series` — segment. |
| **100% stacked bar**<br>`barhStackNorm` | Each bar spans 100%. Segment lengths compare shares even when group totals differ. | `x` — category, `y` — value, `series` — segment. |
| **Horizontal bullet**<br>`bulletH` | Two overlapping bars show how close a result is to a target in each row. | `x` — category. [Choose two columns or two series](#paired-values). |
| **Horizontal dumbbell**<br>`dumbbellH` | Two points on each row mark paired values. The horizontal distance shows the gap. | `x` — category. [Choose two columns or two series](#paired-values). |
| **Vertical dumbbell**<br>`dumbbell` | The vertical distance between two points shows the difference within each category. | `x` — category. [Choose two columns or two series](#paired-values). |
| **Lollipop horizontal**<br>`lollipopH` | A dot marks the value on a horizontal stem. Compare many categories or rank them by value. | `x` — category, `y` — value, `series` — optional grouping column. |
| **Lollipop vertical**<br>`lollipop` | The position of each dot above or below zero shows a category’s value. | `x` — category, `y` — value, `series` — optional grouping column. |
| **Line**<br>`line` | A line connects observations in order to show a trend, such as weekly orders. | `x` — time or position, `y` — value, `series` — optional line identifier. |
| **Step line (before)**<br>`lineStepBefore` | Each step extends left from its boundary. Use it for a rate that applies up to a weight limit. | `x` — interval boundary, `y` — value, `series` — optional line identifier. |
| **Step line (after)**<br>`lineStepAfter` | Each step extends right from its boundary. Use it for a discount that starts at a purchase threshold. | `x` — interval boundary, `y` — value, `series` — optional line identifier. |
| **Stacked area**<br>`area` | The top edge tracks the total over time. With multiple series, each layer shows one contribution. | `x` — time or position, `y` — value, `series` — layer to stack (optional). |
| **Scatter**<br>`point` | Each dot represents one observation. Look for relationships, clusters and outliers. | `x`, `y` — coordinates. Optional `series` for color and `pointLabel` for the label. |
| **Bubble**<br>`bubble` | Position shows two values for each item. Circle area represents a third value. | `x`, `y` — coordinates, `size` — positive value. Optional `series` for color and `pointLabel` for the label. |
| **Heatmap**<br>`heatmap` | Cell color shows the value at the intersection of a row and a column, such as visits by day and hour. | `x` — column, `series` — row, `y` — value. |
| **Histogram**<br>`histogram` | Groups measurements into bins to show a distribution, such as how often deliveries took 15 to 30 minutes. | `histogram` — numeric column with one observation per row. |

#### Paired values

For bullet and dumbbell charts, set `x` to the category column and choose one of two layouts in `fields`.

- **Two columns.** Set `"pairMode": "columns"`. Use the names of two numeric columns for `pairFirst` and `pairSecond`, such as `"Target"` and `"Actual"`.
- **Two series.** Set `"pairMode": "series"`. Use `y` for the numeric column and `series` for the column of series names. Set `pairFirst` and `pairSecond` to two values from that column, such as `"2024"` and `"2025"`.

See [SKILL.md](SKILL.md) for paired charts, bubbles, small multiples and histogram bins.

#### Data and export settings

For line and step charts, `"lineMissingValues": "gap"` leaves breaks at blank values and `"connect"` joins adjacent points. The default is `"gap"`.

In a job, use `dataLocale` for the display format and `csvOptions` for the source CSV. For example, to read `16.03.2026 14:30;1 234,50` with `"dataLocale": "en-US"`, set `"csvOptions": {"delimiter":";","autoDelimiter":false,"decimal":",","grouping":"space","dateOrder":"dmy","clock":"24"}`.

For `rows`, use ISO dates such as `2026-03-16T14:30:00Z`. The legacy name `numberLocale` is used when `dataLocale` is missing. Set `showValueLabels` to show or hide value labels.

Set `size.width` and `size.height` in pixels. Use a positive integer for `exportScale`. For a histogram, set `fields.histogram` to the column of observations and choose `count`, `width` or `manual` for `histogram.mode`.

#### Chart styling

Use `texts.title` for the topic or main finding. Add the measure and period to `texts.subtitle` if the chart needs that context.

Use `style.endMarkers` for end markers and labels on `line`, `lineStepBefore`, `lineStepAfter` and `area` charts.

Use values from 0 to 1 for opacity. For example, `"markOpacity": 0.65` in `style` gives 65% opacity.

Set the outline separately from the fill. For a 2 px black outline at 35% opacity, put `"markStroke": {"show": true, "color": "#000000", "width": 2, "opacity": 0.35}` inside `style`. The default outline opacity is 1.

Enter sizes as numbers without a suffix. If the setting supports different units, specify one in `unit`.

Choose a face available in the chart font. For example, PT Sans includes bold and italic, while PT Mono includes only regular. The generator uses `dataLocale` to insert nonbreaking spaces (U+00A0) in titles, subtitles, comments and footers. It preserves the spelling you supply.

Set `style.axes.x.position` to `bottom` or `top`, and `style.axes.y.position` to `left` or `right`. Both settings also accept `both` to show the axis on both sides and `none` to hide it. Grid and reference lines keep their own settings.

Set `color` and `opacity` independently for `line`, `ticks`, `grid` and `referenceLines` under `style.axes.x` and `style.axes.y`. Point projections use the template colors unless you override `style.pointProjections.x.color` or `style.pointProjections.y.color`.

#### Scatter point shape

Scatter plots (`point`) use circles (`circle`) by default. To draw ticks, set `style.pointShape` to `"tick"`. Each tick runs parallel to the category axis. Set thickness in pixels and width in pixels (`pixels`) or as a percentage of the category step (`percent`).

```json
{
  "chartType": "point",
  "style": {
    "pointShape": "tick",
    "pointTick": { "thickness": 2, "width": 60, "unit": "percent" }
  }
}
```

#### Lollipop head shape

Lollipops use circles (`circle`) by default. To draw ticks, set `style.lollipopHeadShape` to `"tick"`. The tick is horizontal for `lollipop` and vertical for `lollipopH`. In `style.lollipopTick`, set thickness in pixels and width in pixels (`pixels`) or as a percentage (`percent`). A width of 100% spans one category step or the space for one series in a group. Scatter plot settings are separate.

```json
{
  "chartType": "lollipop",
  "style": {
    "lollipopHeadShape": "tick",
    "lollipopTick": { "thickness": 2, "width": 60, "unit": "percent" }
  }
}
```

#### Dumbbell point shapes

Set the shapes of the two series separately in `style.dumbbell.first` and `style.dumbbell.second`. Both points default to circles (`circle`). Set each circle’s `diameter` in pixels. For a tick (`tick`), set thickness in pixels and width in pixels (`pixels`) or as a percentage of the category step (`percent`). Ticks are horizontal for `dumbbell` and vertical for `dumbbellH`.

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

#### Highlighting negative values

Use `style.negativeBars` with `barSimple`, `barhSimple`, `lollipop` and `lollipopH`.

In the job, `style.negativeBars.color` sets the color for values below zero, including both the head and stem of a lollipop. Zero and positive values keep their series color or the main color `style.markColor` if no series is set. Set `style.negativeBars.enabled` to `false` to use the usual colors for all values. The **Default** template uses the following settings.

```json
{
  "style": {
    "markColor": "#129A96",
    "negativeBars": { "enabled": true, "color": "#E05250" }
  }
}
```

#### Legend

To use the series column name as the color legend title, set `style.legend.titleShow` to `true` and leave `texts.legendTitle` empty. For the bubble size legend, set `style.bubble.legendTitleShow` to `true` and clear `style.bubble.legendTitle`. Both legends use `style.text.legendTitle` for titles and `style.text.legendLabel` for labels.

Set color legend markers and labels in `style.legend`. Bullet and dumbbell charts choose their marker shapes automatically.

| Field | Meaning | Default |
|---|---|---|
| `markerShape` | Circle, square or horizontal line (`circle`, `square`, `line`) | `circle` |
| `markerHeight` | Circle diameter or square side | 8 px |
| `lineLength` | Line length | 24 px |
| `lineThickness` | Line thickness | 2 px |
| `itemGap` | Gap between marker–label pairs in a row, including 0 | 15 px |
| `labelAlign` | Vertical label alignment relative to the marker (`top`, `center`, `bottom`) | `center` |

Set `style.bubble.legendGap` to change the space between the color and bubble size legends. The default is 20 px. Use 0 for no gap.

#### Number format

Set `style.globalNumberFormat` once for the whole chart. To override it for one element, use the corresponding job field below.

| Element | Job field |
|---|---|
| Global format | `style.globalNumberFormat` |
| Gradient legend | `style.heatmap.legendNumberFormat` |
| Bubble size scale | `style.bubble.legendNumberFormat` |
| X-axis ticks | `style.axes.x.labels.numberFormat` |
| Y-axis ticks | `style.axes.y.labels.numberFormat` |
| Value labels | `style.valueLabels.numberFormat` |
| End values | `style.endMarkers.value.numberFormat` |

Each format defaults to `{"preset":"auto","custom":"","prefix":"","suffix":""}`. A local preset other than `auto`, a nonempty prefix or a nonempty suffix makes the element independent. Use `{"preset":"auto","independent":true}` to keep automatic formatting even when the global format changes. Each legend format applies to both ends of its scale.

Available presets

`auto`, `integerPlain`, `integerGrouped`, `fixed1`, `fixed2`, `percent`, `percent1`, `compact`, `scientific`, `custom`.

With `"preset":"custom"`, the generator applies a D3 format using `dataLocale`. For example, `{"preset":"custom","custom":",.1f","suffix":" °C"}` produces `12.5 °C` for `en-US` and `12,5 °C` for `ru-RU`.

##### Separators

Add the optional `separators` object to a global or individual format. Both separators follow the data locale by default. For ungrouped integers, select the `integerPlain` preset.

| `preset` | Example | Applicable separators |
|---|---|---|
| `integerPlain` | `12345` | None |
| `integerGrouped` | `12 345` | Thousands separator |
| `fixed1` | `12 345,6` | Thousands separator and decimal mark |
| `percent1` | `12,5%` | Decimal mark |

| Field | Allowed values |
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

#### Date and time format

Set `timeFormat` under `style.axes.x.labels` or `style.axes.y.labels` in the job. For example, `{"timeFormat":"custom","customTimeFormat":"%-d %b %Y"}` shows the day, abbreviated month and year.

A time without a date stays a category. The following `timeFormat` values apply to time-only data.

| `timeFormat` | Time only |
|---|---|
| `auto` | Auto |
| `time` | Hours and minutes (`14:30`) |
| `timeSeconds` | Hours, minutes and seconds (`14:30:15`) |
| `time12` | 12-hour clock (`2:30 PM`) |
| `custom` | Custom format (`"customTimeFormat": "%H:%M:%S"`) |

#### Heatmap cells

Set the cell gap (`style.heatmap.cellGap`) and corner radius (`style.heatmap.cornerRadius`). Both default to 0 px. The gap applies in both directions.

---

## Русский

С навыком Vizdata ИИ-агент строит диаграммы по таблице. Расскажите, что хотите показать. Агент поможет выбрать подходящий тип диаграммы.

**Установка** · [Codex](#установка-навыка-в-codex) · [ChatGPT](#навык-в-chatgpt) · [Claude.ai](#навык-в-claudeai) · [Другие агенты](#другие-агенты-с-поддержкой-навыков) · [Локальные модели](#локальные-модели)

### Первая диаграмма

Если навык уже подключён, отправьте в чат этот запрос. Все данные есть в сообщении, прикреплять файл не нужно.

> Используй Vizdata. Покажи продажи по месяцам на столбчатой диаграмме. В январе продали 120 штук, в феврале — 148, в марте — 96. Пришли PNG, редактируемый SVG и проект Vizdata.

- **PNG** можно сразу вставить в презентацию или документ.
- **SVG** пригодится, если вы хотите изменить отдельные элементы в векторном редакторе.
- **Проект Vizdata (JSON)** позволит позже обновить данные и подписи.

Если чат отвечает только текстом, [попросите задание в формате JSON](#если-чат-отвечает-только-текстом) и запустите генератор у себя на компьютере.

Чтобы внести правку, продолжите в том же чате.

> Подпиши значение над каждым столбцом. Цвета, размер и всё остальное оставь как есть.

Для своей диаграммы прикрепите файл CSV или Excel либо вставьте таблицу в чат. Если задание в отдельном файле, приложите и его. Выберите один из [22 типов диаграмм](#chart-types-ru) и [шаблон](#templates-ru) или доверьте выбор агенту.

**Справка** · [Командная строка](#из-командной-строки) · [Пример job.json](#jobjson-ru) · [Оформление](#оформление-диаграммы) · [API](#работа-через-api)

### Установка навыка в Codex

Чтобы установить навык с GitHub, отправьте это сообщение в Codex. Копировать файлы вручную после этого не нужно.

> $skill-installer Установи навык vizdata из https://github.com/datavizru/datavizru.github.io/tree/main/skills/vizdata

<a id="verify-codex-ru"></a>

В новом чате введите `$vizdata` и спросите «Какие шаблоны доступны?». Сверьте ответ со [списком из пяти шаблонов](#templates-ru). Если навык не появился, перезапустите Codex.

Чтобы построить [первую диаграмму](#первая-диаграмма), начните запрос с `$vizdata`. Если Codex не смог сохранить файлы, проверьте [настройки генератора](#generator-dependencies-ru).

#### В чате Codex

Если в Codex открыт этот репозиторий, можно сразу сослаться на [SKILL.md](SKILL.md). Например, приложите таблицу и задание и отправьте такой запрос.

> Используй навык из skills/vizdata/SKILL.md. По приложенным таблице и ТЗ сделай диаграмму в шаблоне «Антиква», 640×640 px, экспорт 4×. Сохрани PNG и редактируемый SVG.

#### Установка вручную из локальной копии

Чтобы пользоваться навыком в других проектах, достаточно скопировать его один раз. В корне репозитория выполните команды для своей системы. Они заменят одноимённые файлы. Сохраните свои изменения в установленной копии заранее.

Команды используют `$CODEX_HOME/skills/vizdata`. Если переменная `CODEX_HOME` не задана, навык попадёт в `~/.codex/skills/vizdata`. Можно выбрать и путь `~/.agents/skills/vizdata` из [руководства OpenAI](https://learn.chatgpt.com/docs/build-skills).

<a id="codex-windows-ru"></a>

<details>
<summary>Установка в Windows (PowerShell)</summary>

```powershell
$homeDir = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME '.codex' }
$skillDir = Join-Path $homeDir 'skills/vizdata'
New-Item -ItemType Directory -Force -Path $skillDir | Out-Null
Copy-Item -Path 'skills/vizdata/*' -Destination $skillDir -Recurse -Force
```

Для установки в `~/.agents` замените первые две строки на `$skillDir = Join-Path $HOME '.agents/skills/vizdata'`.

</details>

<details>
<summary>macOS и Linux</summary>

```sh
skill_dir="${CODEX_HOME:-$HOME/.codex}/skills/vizdata"
mkdir -p "$skill_dir" && cp -R skills/vizdata/. "$skill_dir/"
```

Для установки в `~/.agents` замените первую строку на `skill_dir="$HOME/.agents/skills/vizdata"`.

</details>

[Проверить установку в Codex](#verify-codex-ru)

### Веб-чаты и API

Если нужно загрузить навык с компьютера, откройте [репозиторий](https://github.com/datavizru/datavizru.github.io), выберите **Code → Download ZIP** и распакуйте архив. Навык находится в папке `skills/vizdata/`.

#### Навык в ChatGPT

Если в рабочей области доступен раздел **Plugins → Skills**, выберите **Add → Upload from your computer**. По подсказкам загрузите навык из папки `skills/vizdata/` и попробуйте построить [первую диаграмму](#первая-диаграмма). Доступ к загрузке зависит от аккаунта и настроек организации. [Инструкция OpenAI](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

#### Навык в Claude.ai

1. Упакуйте папку `skills/vizdata/` целиком в ZIP. Проверьте, что внутри есть `vizdata/SKILL.md`. В архиве `vizdata.zip` на сайте лежит редактор.
2. Выберите **Plugins → Add → Upload plugin**. Если в боковой панели есть **Customize**, откройте **Customize → Skills → + → Create skill → Upload a skill**.
3. Загрузите архив, включите навык и выполнение кода. Попробуйте построить [первую диаграмму](#первая-диаграмма). Для экспорта файлов в среде чата нужны Playwright и совместимый браузер. [Инструкция Anthropic](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

#### Если чат отвечает только текстом

Если навык нельзя загрузить или чат не создаёт файлы, отправьте таблицу и [пример задания](#jobjson-ru) в любой чат, который умеет составлять JSON. Подойдут, например, ChatGPT, Gemini, DeepSeek, Le Chat, Grok, Kimi и Perplexity.

> Верни только JSON по этому примеру. Мои данные помести в `rows`, в `fields` укажи названия столбцов из моей таблицы, а в `outputs` — пути к PNG и SVG.

Сохраните ответ как `job.json` и [запустите генератор у себя на компьютере](#из-командной-строки). Если вы в корне репозитория, сначала перейдите в папку навыка командой `cd skills/vizdata`. Генератор создаст файлы по путям из `outputs`.

#### Работа через API

Передайте модели тот же пример. Приложение должно проверить JSON, сохранить его в рабочую папку запроса и запустить [генератор](scripts/generate.cjs) на сервере с [необходимыми программами](#generator-dependencies-ru). Верните пользователю файлы из `outputs`. Если у приложения несколько пользователей, задавайте пути к данным и результатам на стороне приложения.

### Другие агенты с поддержкой навыков

Найдите свою программу в таблице и скопируйте **всю** папку `skills/vizdata/` в указанный каталог. Например, для Claude Code получится `.claude/skills/vizdata/SKILL.md`. Рядом с файлом должны лежать папки `assets/`, `references/` и `scripts/`.

Пути с точкой начинаются в корне проекта. Знак `~` обозначает домашнюю папку. OpenClaw использует рабочую папку агента. Если это корень данного репозитория, навык уже на месте.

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

<details>
<summary>Команды копирования для Claude Code</summary>

Выполните команды в корне репозитория. Для другой программы замените путь назначения.

**macOS и Linux**

```sh
mkdir -p .claude/skills
cp -R skills/vizdata .claude/skills/
```

**Windows PowerShell**

```powershell
New-Item -ItemType Directory -Force .claude/skills | Out-Null
Copy-Item -Recurse -Force skills/vizdata .claude/skills/
```

</details>

Откройте новый сеанс, вызовите навык и попробуйте построить [первую диаграмму](#первая-диаграмма). Для экспорта агенту нужны права на запись файлов и запуск команд. В его среде должны быть установлены [зависимости генератора](#generator-dependencies-ru).

### Локальные модели

[Пример запроса для Bionic с моделью Qwen](#bionic-с-локальной-моделью-qwen)

Для Qwen, Llama, Gemma, Mistral или DeepSeek выберите модель для чата или выполнения инструкций. Для автоматического экспорта модель и сервер должны поддерживать вызов инструментов. Если такой возможности нет, используйте [инструкцию для текстового чата](#если-чат-отвечает-только-текстом).

1. **Ollama + OpenCode.** Установите Ollama и OpenCode, скачайте нужную локальную модель и поместите навык в `.opencode/skills/vizdata/`. Из корня проекта запустите `ollama launch opencode`, выберите скачанную модель и отправьте [первый запрос](#первая-диаграмма). [Ollama и OpenCode](https://docs.ollama.com/integrations/opencode)
2. **LM Studio + OpenCode.** Загрузите модель в LM Studio и запустите сервер командой `lms server start`. В OpenCode откройте `/models`, выберите модель провайдера `lmstudio` и вызовите навык из той же папки OpenCode. Стандартный адрес сервера LM Studio — `http://localhost:1234`. [Локальный сервер](https://lmstudio.ai/docs/developer/rest/quickstart) · [Выбор модели](https://opencode.ai/docs/models)
3. **llama.cpp, vLLM и другие локальные серверы.** Если ваш агент уже подключён к серверу, положите навык в каталог этого агента. Для llama.cpp можно также открыть локальный чат командой `llama-server -m /путь/к/модели.gguf`, перейти в браузере на `http://localhost:8080` и выполнить [инструкцию для текстового чата](#если-чат-отвечает-только-текстом). Она же работает в обычном чате LM Studio или Ollama. После загрузки модели и установки зависимостей локальный сценарий с локальными данными работает без сети. [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) · [Локальные провайдеры OpenCode](https://opencode.ai/docs/models)

### Bionic с локальной моделью Qwen

Откройте новый чат в проекте Bionic, выберите локальную модель Qwen 3.5 9B, прикрепите таблицу и выберите навык через `@vizdata`. В запросе ниже достаточно поменять значения после двоеточий в блоке «Параметры». Пример использует CSV с оценками IMDb по эпизодам «Звёздных войн».

<details>
<summary>Показать запрос для Bionic целиком</summary>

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

</details>

Для каждого задания выполните [команду запуска генератора](#из-командной-строки). С этими настройками из макета 640 × 640 px получатся PNG 2560 × 2560 px, SVG 640 × 640 px и редактируемый проект JSON.

<a id="templates-ru"></a>

### Названия шаблонов

В версии **0.2.0** пять шаблонов. По умолчанию выбран «Стандартный». Назовите другой шаблон в чате или прикрепите свой шаблон Vizdata в формате JSON. Для `job.json` выберите одно из значений во втором столбце.

| Шаблон | `template` (`job.json`) |
|---|---|
| Стандартный | `"standard"` / `"default"` |
| Гротеск | `"grotesk"` |
| Антиква | `"antiqua"` |
| Golos | `"Golos"` |
| Public Types | `"Public Types"` |

Стандартный размер холста — **640 × 640 px**, шаг сетки — 10 px. По умолчанию PNG сохраняется в масштабе 4× (**2560 × 2560 px**), SVG — 1×. Чтобы изменить масштаб обоих файлов, укажите его в чате или задайте `exportScale` в задании. При масштабе 2× оба файла будут размером 1280 × 1280 px. Холст проекта и `viewBox` в SVG останутся 640 × 640.

<a id="generator-dependencies-ru"></a>

### Из командной строки

Откройте терминал в папке навыка, где рядом с `SKILL.md` находится папка `scripts/`.

Понадобятся Node.js, Playwright и браузер Chromium или Google Chrome. Генератор может использовать и Playwright из комплекта Codex. Если всё уже установлено, переходите к [примеру задания](#jobjson-ru).

#### Зависимости генератора

Если у вас ещё нет Node.js, установите его вместе с npm. Первая команда устанавливает Playwright, вторая скачивает Chromium. Выполните только те команды, которые нужны.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
```

<a id="jobjson-ru"></a>

### Пример задания job.json

**Задание** сообщает генератору, что построить и куда сохранить файлы. В этом примере мы сравниваем число посетителей кассы и примерочной. Данные уже есть в `rows`, поэтому CSV не понадобится.

Скопируйте код в файл `job.json` и сохраните его рядом с `SKILL.md` в кодировке UTF-8 без BOM. Если чат уже подготовил для вас задание, используйте его.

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

Выполните команду в папке навыка.

```sh
node scripts/generate.cjs job.json
```

Генератор выведет пути к файлам и размеры изображений. Для этого примера в папке `out/` появятся три файла. При повторном запуске генератор заменит файлы с теми же именами.

| Файл | Что с ним делать |
|---|---|
| `out/visitors.png` | Вставить изображение 2560 × 2560 px в документ или презентацию. |
| `out/visitors.svg` | Отредактировать векторное изображение 640 × 640 px. |
| `out/visitors-project.json` | Открыть диаграмму, чтобы изменить данные, подписи или оформление. |

[Vizdata](https://datavizru.github.io/vizdata/) — редактор диаграмм, который работает в браузере. Чтобы доработать диаграмму, выберите **Проект → Загрузить** и откройте `out/visitors-project.json`. Чтобы повторить экспорт через генератор, сохраните `job.json` и исходные данные.

#### Как подставить свои данные

1. Замените данные в `rows`. Если данные в CSV, замените всю запись `"rows": […]` на `"csv": "data.csv"`.
2. В `fields` укажите названия столбцов в точности как в таблице. Для горизонтальных полос `x` — категория, `y` — её числовое значение. Обновите заголовок и источник в `texts`.
3. В `outputs` оставьте нужные форматы. Чтобы позже открыть диаграмму в редакторе, сохраните поле `outputs.project`. Пути к CSV, своему шаблону и результатам отсчитываются от папки с `job.json`.

В примере `barhSimple` показывает одно значение на отдел и игнорирует `fields.series`. Для сравнения по годам добавьте столбец `Year`, смените `chartType` на `barh` и укажите `"series": "Year"` в `fields`. Для накопления выберите `barhStack`.

#### Если что-то пошло не так

- **Генератор не находит CSV.** Проверьте путь в `csv`. Если задание лежит в `.scratchpad/`, а `data.csv` в корне проекта, укажите `"csv": "../data.csv"`. Перемещать исходный файл не нужно.
- **Не найден Playwright.** Выполните [команды установки](#generator-dependencies-ru) в той копии навыка, которую использует агент.
- **Браузер не запускается.** Проверьте, установлен ли Chromium или Chrome. Для нестандартной установки укажите путь к исполняемому файлу браузера в `CHROME_PATH`. Если в ошибке упоминается временная папка, проверьте права на запись в неё.

<details>
<summary>Как генератор ищет браузер</summary>

На macOS генератор использует Google Chrome из `/Applications`, если браузер там установлен. При отсутствии браузера Playwright генератор ищет установленный Google Chrome в стандартных папках Windows, а на Linux, включая Ubuntu, ищет Google Chrome или Chromium. Генератор сам запускает браузер без окна, даже если тот закрыт.

</details>

<a id="chart-types-ru"></a>

### Типы диаграмм и поля

[Как выбрать диаграмму](references/chart-choice.md) · [Пары значений](#пары-значений) · [Оформление](#оформление-диаграммы) · [Легенда](#легенда) · [Числа](#числовой-формат) · [Дата и время](#формат-даты-и-времени)

В `chartType` укажите код из таблицы, а в `fields` — имена столбцов. У брусковых и горизонтальных леденцовых диаграмм `x` обозначает категорию, а `y` — значение.

| Диаграмма и `chartType` | Что показывает | Столбцы в `fields` |
| --- | --- | --- |
| **Столбчатая**<br>`barSimple` | Высота каждого столбца показывает одно значение, например число посещений за день. | `x` — категория, `y` — значение. Генератор игнорирует `series`. |
| **Столбчатая с группировкой**<br>`bar` | Соседние столбцы позволяют сравнить ряды внутри категории, например заказы по каналам в каждом месяце. | `x` — категория, `y` — значение, `series` — ряд для группировки (необязательно). |
| **Столбчатая с накоплением**<br>`barStack` | Высота столбца показывает сумму, а цветные сегменты — вклад каждой части. | `x` — категория, `y` — значение, `series` — часть целого. |
| **Столбчатая нормированная**<br>`barStackNorm` | Каждый столбец принят за 100 %. По высоте сегментов можно сравнить доли в разных категориях. | `x` — категория, `y` — значение, `series` — часть целого. |
| **Столбчатая с наложением (Bullet)**<br>`bullet` | Два столбца разной ширины накладываются друг на друга. Так можно сравнить план и факт. | `x` — категория. [Укажите два столбца или два ряда](#пары-значений). |
| **Брусковая**<br>`barhSimple` | Длина бруска показывает одно значение для каждой категории. Слева помещаются длинные названия. | `x` — категория, `y` — значение. Генератор игнорирует `series`. |
| **Брусковая с группировкой**<br>`barh` | Бруски разных рядов расположены друг под другом. Их длину можно сравнить внутри каждой группы. | `x` — категория, `y` — значение, `series` — ряд для группировки (необязательно). |
| **Брусковая с накоплением**<br>`barhStack` | Длина бруска показывает итог по группе, а длина каждого сегмента — вклад в этот итог. | `x` — категория, `y` — значение, `series` — часть целого. |
| **Брусковая нормированная**<br>`barhStackNorm` | Каждый брусок соответствует 100 %. Длина сегмента показывает долю в группе. | `x` — категория, `y` — значение, `series` — часть целого. |
| **Брусковая с наложением (Bullet)**<br>`bulletH` | Два бруска разной толщины в одной строке показывают, насколько результат близок к цели. | `x` — категория. [Укажите два столбца или два ряда](#пары-значений). |
| **Гантельная горизонтальная**<br>`dumbbellH` | Две точки в строке отмечают значения пары. Чем больше расстояние между ними, тем больше разница. | `x` — категория. [Укажите два столбца или два ряда](#пары-значений). |
| **Гантельная вертикальная**<br>`dumbbell` | Расстояние по вертикали между двумя точками показывает разницу значений в каждой категории. | `x` — категория. [Укажите два столбца или два ряда](#пары-значений). |
| **Леденцовая горизонтальная**<br>`lollipopH` | Точка на конце горизонтального отрезка отмечает значение. Так удобно сравнивать показатели в длинном списке. | `x` — категория, `y` — значение, `series` — ряд для группировки (необязательно). |
| **Леденцовая вертикальная**<br>`lollipop` | Положение точки на конце вертикального отрезка показывает значение относительно нуля. | `x` — категория, `y` — значение, `series` — ряд для группировки (необязательно). |
| **Линейный график**<br>`line` | Линия показывает динамику, например как менялось число заказов от недели к неделе. | `x` — время или координата, `y` — значение, `series` — название ряда (необязательно). |
| **Ступенчатый график (до значения)**<br>`lineStepBefore` | Ступень идёт влево от отметки. Так показывают тариф доставки, который действует до указанного веса. | `x` — граница интервала, `y` — значение, `series` — название ряда (необязательно). |
| **Ступенчатый график (после значения)**<br>`lineStepAfter` | Ступень идёт вправо от отметки. Так показывают скидку, которая действует от указанной суммы покупки. | `x` — граница интервала, `y` — значение, `series` — название ряда (необязательно). |
| **Площадная с накоплением**<br>`area` | Верхняя граница показывает изменение общей величины во времени. При нескольких рядах каждый слой показывает вклад одного ряда. | `x` — время или координата, `y` — значение, `series` — слой для накопления (необязательно). |
| **Точечная**<br>`point` | Каждая точка обозначает одно наблюдение. По расположению точек видны связи между величинами, группы и выбросы. | `x`, `y` — координаты. Дополнительно можно указать `series` для цвета и `pointLabel` для подписи. |
| **Пузырьковая**<br>`bubble` | Положение круга показывает две величины для одного объекта, а площадь круга — третью. | `x`, `y` — координаты, `size` — положительное число. Дополнительно можно указать `series` для цвета и `pointLabel` для подписи. |
| **Тепловая карта**<br>`heatmap` | Цвет ячейки показывает значение на пересечении строки и столбца, например посещаемость по дням и часам. | `x` — столбец, `series` — строка, `y` — значение. |
| **Гистограмма**<br>`histogram` | Показывает распределение чисел по интервалам, например как часто доставка занимала от 15 до 30 минут. | `histogram` — числовой столбец с одним наблюдением в каждой строке. |

#### Пары значений

Для диаграмм с наложением и гантельных диаграмм укажите в `x` столбец категорий. Остальные поля в `fields` зависят от структуры таблицы.

- **Два столбца.** Задайте `"pairMode": "columns"`. В `pairFirst` и `pairSecond` укажите имена двух числовых столбцов, например `"План"` и `"Факт"`.
- **Два ряда.** Задайте `"pairMode": "series"`. В `y` укажите столбец чисел, в `series` — столбец с названиями рядов. В `pairFirst` и `pairSecond` передайте два значения из этого столбца, например `"2024"` и `"2025"`.

Подробнее о парных диаграммах, пузырьках, малых множествах и интервалах гистограммы читайте в [SKILL.md](SKILL.md).

#### Данные и параметры экспорта

В линейных и ступенчатых графиках `"lineMissingValues": "gap"` разрывает линию на пустых значениях, а `"connect"` соединяет соседние точки. По умолчанию используется `"gap"`.

В `dataLocale` укажите локаль публикации, а в `csvOptions` — формат исходного CSV. Например, для строки `03/16/2026 2:30 PM;1,234.50` при `"dataLocale": "ru-RU"` задайте `"csvOptions": {"delimiter":";","autoDelimiter":false,"decimal":".","grouping":",","dateOrder":"mdy","clock":"12"}`.

Для массива `rows` используйте даты ISO, например `2026-03-16T14:30:00Z`. Старое имя `numberLocale` учитывается, если `dataLocale` отсутствует. Параметр `showValueLabels` включает или выключает подписи значений.

Задайте `size.width` и `size.height` в пикселях, а `exportScale` — положительным целым числом. Для гистограммы укажите столбец наблюдений в `fields.histogram` и выберите режим `count`, `width` или `manual` в `histogram.mode`.

#### Оформление диаграммы

В заголовке `texts.title` назовите тему или главный вывод. Если из диаграммы неясно, что измеряли и за какой период, уточните это в подзаголовке `texts.subtitle`.

В `style.endMarkers` задайте концевые маркеры и подписи для `line`, `lineStepBefore`, `lineStepAfter` и `area`.

Непрозрачность задавайте числом от 0 до 1. Например, `"markOpacity": 0.65` в `style` задаёт непрозрачность 65 %.

Обводка задаётся отдельно от заливки. Например, `"markStroke": {"show": true, "color": "#000000", "width": 2, "opacity": 0.35}` внутри `style` задаёт чёрную обводку толщиной 2 px с непрозрачностью 35 %. По умолчанию `opacity` равна 1.

В размерах указывайте число без суффикса. Если параметр поддерживает несколько единиц измерения, укажите нужную в `unit`.

Для текста диаграммы выбирайте доступные начертания шрифта. Например, PT Sans поддерживает жирный и курсив, а PT Mono представлен только обычным начертанием. Генератор расставляет неразрывные пробелы (U+00A0) в заголовке, подзаголовке, комментарии и футере с учётом `dataLocale`. Написание «е» и «ё» сохраняется как в задании.

Для `style.axes.x.position` доступны `bottom` и `top`, для `style.axes.y.position` — `left` и `right`. На обеих осях `both` показывает ось с двух сторон, а `none` скрывает её. Сетка и опорные линии сохраняют свои настройки.

Цвет `color` и непрозрачность `opacity` настраиваются отдельно для `line`, `ticks`, `grid` и `referenceLines` в `style.axes.x` и `style.axes.y`. Цвета проекций точек на оси задают `style.pointProjections.x.color` и `style.pointProjections.y.color`. По умолчанию они берутся из шаблона.

#### Форма точки

У точечной диаграммы (`point`) форма по умолчанию — круг (`circle`). Для штриха задайте `style.pointShape` равным `"tick"`. Штрих параллелен оси категорий. Толщина задаётся в пикселях, ширина — в пикселях (`pixels`) или процентах от шага категории (`percent`).

```json
{
  "chartType": "point",
  "style": {
    "pointShape": "tick",
    "pointTick": { "thickness": 2, "width": 60, "unit": "percent" }
  }
}
```

#### Форма головки

У леденцовых диаграмм по умолчанию круглая головка (`circle`). Для штриха задайте `style.lollipopHeadShape` равным `"tick"`. В `lollipop` штрих горизонтальный, в `lollipopH` — вертикальный. В `style.lollipopTick` задайте толщину в пикселях, ширину — в пикселях (`pixels`) или процентах (`percent`). За 100% берётся шаг категории, при группировке — место одного ряда. Настройки точечной диаграммы хранятся отдельно.

```json
{
  "chartType": "lollipop",
  "style": {
    "lollipopHeadShape": "tick",
    "lollipopTick": { "thickness": 2, "width": 60, "unit": "percent" }
  }
}
```

#### Форма точек гантельной диаграммы

Задайте форму точек для каждого ряда отдельно в `style.dumbbell.first` и `style.dumbbell.second`. По умолчанию обе точки круглые (`circle`). Для круга задайте диаметр в пикселях (`diameter`). Для штриха (`tick`) задайте толщину в пикселях и ширину в пикселях (`pixels`) или процентах от шага категории (`percent`). В `dumbbell` штрихи горизонтальные, в `dumbbellH` — вертикальные.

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

#### Подсветка отрицательных значений

Для `barSimple`, `barhSimple`, `lollipop` и `lollipopH` настройте подсветку в `style.negativeBars`.

В задании `style.negativeBars.color` задаёт цвет для значений ниже нуля. У леденцовых диаграмм он применяется и к головке, и к ножке. Ноль и положительные значения сохраняют цвет ряда или основной цвет `style.markColor`, если ряд не задан. Задайте `style.negativeBars.enabled` равным `false`, чтобы использовать обычные цвета для всех значений. Ниже приведены настройки шаблона **Стандартный**.

```json
{
  "style": {
    "markColor": "#129A96",
    "negativeBars": { "enabled": true, "color": "#E05250" }
  }
}
```

#### Легенда

Чтобы в заголовке цветовой легенды появилось имя столбца рядов, задайте `style.legend.titleShow` равным `true` и оставьте `texts.legendTitle` пустым. Для легенды размеров пузырьков задайте `style.bubble.legendTitleShow` равным `true` и очистите `style.bubble.legendTitle`. Оба заголовка используют `style.text.legendTitle`, подписи обеих легенд — `style.text.legendLabel`.

Настройки маркеров и подписей цветовой легенды находятся в `style.legend`. Для диаграмм с наложением и гантельных диаграмм форма маркеров выбирается автоматически.

| Поле | Назначение | По умолчанию |
|---|---|---|
| `markerShape` | Круг, квадрат или горизонтальная линия (`circle`, `square`, `line`) | `circle` |
| `markerHeight` | Диаметр круга или сторона квадрата | 8 px |
| `lineLength` | Длина линии | 24 px |
| `lineThickness` | Толщина линии | 2 px |
| `itemGap` | Зазор между парами «маркер и подпись» в строке, включая 0 | 15 px |
| `labelAlign` | Выравнивание подписи по маркеру (`top`, `center`, `bottom`) | `center` |

Расстояние между легендами цвета и размера пузырьков задаёт `style.bubble.legendGap`. По умолчанию это 20 px. Чтобы убрать зазор, укажите 0.

#### Числовой формат

Задайте общий формат чисел в `style.globalNumberFormat`. Для отдельных элементов можно указать свой формат в соответствующем поле задания.

| Элемент | Поле задания |
|---|---|
| Общий формат | `style.globalNumberFormat` |
| Легенда градиента | `style.heatmap.legendNumberFormat` |
| Шкала размеров пузырьков | `style.bubble.legendNumberFormat` |
| Засечки оси X | `style.axes.x.labels.numberFormat` |
| Засечки оси Y | `style.axes.y.labels.numberFormat` |
| Подписи значений | `style.valueLabels.numberFormat` |
| Концевые значения | `style.endMarkers.value.numberFormat` |

Поля каждого формата по умолчанию — `{"preset":"auto","custom":"","prefix":"","suffix":""}`. В настройках элемента любой `preset`, кроме `auto`, либо непустой `prefix` или `suffix` задаёт исключение. Для независимого автоматического формата укажите `{"preset":"auto","independent":true}`. У шкал легенды формат действует на оба конца.

Допустимые значения `preset`

`auto`, `integerPlain`, `integerGrouped`, `fixed1`, `fixed2`, `percent`, `percent1`, `compact`, `scientific`, `custom`.

При `"preset":"custom"` генератор применяет формат D3 с учётом `dataLocale`. Запись `{"preset":"custom","custom":",.1f","suffix":" °C"}` выводит `12,5 °C` для `ru-RU` и `12.5 °C` для `en-US`.

##### Разделители

В объект общего или индивидуального формата можно добавить `separators`. По умолчанию оба знака следуют локали данных. Для целых без группировки выберите `integerPlain` в списке форматов.

| `preset` | Пример | Разделители |
|---|---|---|
| `integerPlain` | `12345` | Нет |
| `integerGrouped` | `12 345` | Разделитель разрядов |
| `fixed1` | `12 345,6` | Разделитель разрядов и десятичный знак |
| `percent1` | `12,5%` | Десятичный знак |

| Поле | Допустимые значения |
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

#### Формат даты и времени

В задании укажите `timeFormat` в `style.axes.x.labels` или `style.axes.y.labels`. Например, `{"timeFormat":"custom","customTimeFormat":"%-d %b %Y"}` выводит день, сокращённое название месяца и год.

Время без даты остаётся категорией. Для таких данных доступны следующие значения `timeFormat`.

| `timeFormat` | Время без даты |
|---|---|
| `auto` | Авто |
| `time` | Часы и минуты (`14:30`) |
| `timeSeconds` | Часы, минуты и секунды (`14:30:15`) |
| `time12` | 12-часовой формат (`2:30 PM`) |
| `custom` | Свой формат (`"customTimeFormat": "%H:%M:%S"`) |

#### Ячейки тепловой карты

Задайте зазор между ячейками (`style.heatmap.cellGap`) и радиус скругления углов (`style.heatmap.cornerRadius`). По умолчанию оба значения равны 0 px. Зазор действует по обеим осям.
