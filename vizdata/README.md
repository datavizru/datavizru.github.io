# Vizdata — Chart editor / Редактор диаграмм

**English** · [Quick Start](#quick-start) · [Open editor](https://datavizru.github.io/vizdata/) · [Help](help/index.html#en/home) · [Download PDF](help/pdf/Vizdata-EN.pdf) · [Learn](#lessons-and-practice)

**Русский** · [Быстрый старт](#быстрый-старт) · [Открыть редактор](https://datavizru.github.io/vizdata/) · [Справка](help/index.html#ru/home) · [Скачать PDF](help/pdf/Vizdata-RU.pdf) · [Обучение](#обучение-и-практика)

---

# English

Load a CSV or paste data from a spreadsheet, choose a chart and edit the text and styling. Export a PNG or an editable SVG. Your data stays in your browser.

[Charts](#charts) · [Legend](#legend) · [Which JSON file do I need?](#which-json-file-do-i-need) · [Generator (online)](https://github.com/datavizru/datavizru.github.io/blob/main/skills/vizdata/README.md#english) · [Development checks](#development-checks)

## Quick Start

### 1. Open the editor and choose a role

Open Vizdata on a desktop or laptop. If only the introductory page appears, make the browser window wider than 900 px. Touchscreen devices may need more than 1,100 px. The interface starts in English. Use **ENG** or **RUS** to change the language.

To work offline, [download and unzip the editor](help/index.html#en/download), then open [index.html](index.html). Keep the other files and folders alongside it. Vega, fonts and templates load locally. No installation or sign-in is required. To run a local server, see [Development checks](#development-checks).

On your first visit, choose a role in the welcome dialog. Closing it or pressing **Esc** starts you as an **Author**.

- **Author** lets you build and export a chart, save your project and use **Style template**, **Size** and **Legend** in the right panel. Numbers, dates and times follow the data locale automatically.
- **Data journalist** adds **Number format**, **Date and time format**, **Fill and palette**, **Color scale**, value labels, axes, small multiples, plot area, axis projections, end markers, end labels and shapes.
- **Information designer** gives you every tool, including **Chart margins**, **Inner margins**, **Text spacing**, **Text styles**, **Local fonts**, **Document grid** and **Canvas background**. Under **Charts → Examples**, the icon beside each project shows which chart type it opens.

In **Data journalist** and **Information designer** modes, choose a section from **Find a section** at the top of the right panel to open it and scroll to its settings.

Click a bird above **Charts** to switch roles, or click **?** next to the role name to compare them again. Your browser remembers the role. Switching roles preserves your data and styling. Some settings depend on the chart type.

### 2. Build your first chart in six steps

1. **Pick a chart type** under **Charts** in the left panel. Try **Column** for one value per category or open **Help me choose**.
2. **Choose data** — the editor opens with **Star Wars 1**. Select **Data → Load CSV** to open a file in the table editor, or **Data → Table → Paste from clipboard** to paste data. Check the column headers and values, edit any cell, then click **Apply**.
3. **Map the columns** under **Data → Field mapping**. For **Column**, choose the category on X and the value on Y. For **Bar**, choose the value on X and the category on Y. To show several values side by side for each category, choose **Grouped column** or **Grouped bar** and set **Series (color)**.
4. **Write the text.** Under **Text**, enter the title, subtitle, axis titles, comment, sources and copyright. Edit legend titles under **[Legend](#legend)** in the right panel.
5. **Style your chart.** Pick a **Style template** in the right panel, then check the document width and height under **Size**.
6. **Export** as PNG 2×, PNG 4× or SVG. Use **Project → Save** to keep an editable JSON file. Reopen it with **Project → Load**.

### 3. Useful things to know from the start

When you open a project or example, the editor starts at 100% or zooms out to fit a larger document. Editing the chart preserves the zoom level you choose.

- **Side panels.** Press **Alt+↑** to collapse all sections and subsections on both sides or **Alt+↓** to expand them. On Mac, use **⌥↑** and **⌥↓**. These shortcuts work outside input fields, dropdowns and dialogs. General shortcuts are listed below **Project**. In the table editor and chart guide, use the keyboard icon at the top right to see shortcuts for that window. **Esc** closes the shortcut list first.
- **Undo and redo.** Use the arrows in the upper-left corner of the workspace or press **Ctrl+Z** to undo and **Ctrl+Y** or **Ctrl+Shift+Z** to redo. On a Mac, use **⌘Z** and **⌘Shift+Z**. In a text field the shortcuts edit the current text. The editor keeps up to 50 project changes in memory, fewer for large tables. Opening a JSON project or refreshing the page starts a new history. Saving a project keeps the current history in the tab and writes only the current state to the file.
- **Zoom and pan.** Use **Fit to Screen** in the upper-right corner of the workspace to center the entire chart below the controls. Click the percentage or `⟲` to return to 100%. The `−` and `+` buttons change zoom by 10 percentage points. You can also pinch or use **Ctrl** (**⌘** on Mac) while scrolling. To pan, scroll or drag with the middle mouse button or while holding <kbd>Space</kbd>. Zoom does not change the exported size.
- **Nothing is uploaded anywhere.** CSV parsing, rendering and export all happen locally in the browser.
- **Sharing a project.** The JSON keeps settings, language and imported data. Built-in examples can refer to a dataset by name. Open them with a matching editor version. The recipient also needs any custom fonts.
- **Text → Bottom captions.** Click **©** to insert the symbol at the cursor or replace the selection in the copyright field.
- **Reset text** is at the bottom of **Text** and stays visible even when all subsections are collapsed. Once you confirm, it clears the title, subtitle, comment, sources and copyright notice. The X and Y axis titles revert to their current column names. The legend, facet titles and all axis and facet settings stay unchanged. One undo restores the previous text. Pale hints appear only in empty fields.
- **Special characters.** Expand **Text → Special characters**. This subsection is collapsed by default. Place the cursor in a chart text field or select some text. Click a row in the table to insert its code at the cursor or replace the selection. The codes are `{br}` (line break), `{nbsp}` (non-breaking space), `{shy}` (soft hyphen), `{zwsp}` (zero-width break opportunity) and `{nbhy}` (non-breaking hyphen). Recognized codes appear in gray in text fields. This color does not affect the chart or exports.
- **Text → Typography.** Choose **Format chart text** to apply your [typography rules](#formatting-chart-text). For a Russian data locale, use [**Restore ё**](#restore-ё) separately.
- **Practice.** Try six exercises in [Practice with answers](help/index.html#en/practice). The guides to the [CSV examples](Examples/README.md#english) and [17 assignments](Tasks/readme.md#english) are available in English. The source CSVs and DOCX briefs are in Russian.

## Features

### Data
- **Data → Load CSV** opens the file picker and then the table editor. The chart keeps its current data until you click **Apply**.
- **Data → Table** opens an editable draft of the current chart’s data, including data from a JSON project. Click a column header or cell to edit it. Large tables span several pages.
- **Load CSV…** opens a file in the same window. If the columns look wrong, change **Field delimiter** (`,`, `;`, tab or `|`) before editing the cells.
- **Source format** appears only after you load a CSV or replace the entire table from the clipboard. Pasting into a cell or range keeps the current settings. When you reopen the project table, the editor uses the saved settings and hides this section. To change the delimiter after clicking **Apply**, reopen the original file with **Data → Load CSV**.
- A new file or a whole-table paste starts with the project’s number, date and time settings. Match the examples in the menus to the source. Recognized values move to the right and appear in the data locale. Unrecognized text stays on the left as entered.
- Check both the **Decimal separator** (period or comma) and the **Thousands separator** (space, comma, period, apostrophe or none). Spaces include non-breaking spaces. A right-aligned `1,234` can mean 1234 or 1.234, so check which value the source intended.
- For **Date**, choose day, month or year first. Dates can use `.`, `/` or `-`. ISO dates always work. For **Time**, choose a 24-hour clock, a 12-hour clock with AM/PM or **Both formats**. Times without a date remain categories.
- **Data → Data locale** controls how numbers, dates and times appear in the chart guide, table and CSV download. In English (US), `12,50` and `16.03.2026 14:30` appear as `12.50` and `03/16/2026 2:30 PM`. Switching locales preserves the values and trailing zeros. When commas also separate fields, the editor quotes values such as `"12,50"`.
- Click the **arrows in a column header** to sort all rows across all pages in ascending order. Click again to sort in descending order. Sorting uses the source format for numbers, dates and times. Blank cells stay at the end and tied rows keep their relative order. Use **Undo** to restore the previous order.
- **Paste from clipboard** replaces the entire table and uses the first row as column headers. There’s no need to clear the table first. If the browser blocks clipboard access, right-click the field that appears and choose **Paste**. You can also press **Ctrl+V** (**⌘V** on Mac) outside a cell or header.
- To paste a range from Excel or Google Sheets, click its starting cell or header and press **Ctrl+V** or **⌘V**. The table adds rows and columns as needed.
- **Clear table** empties all cells and headers while keeping the same number of rows and columns. Pasting into the first header of a cleared table replaces the whole table.
- **Unpivot table…** turns each value cell into a separate row. Set the number of header rows at the top and header columns on the left, then click **Unpivot**. You can edit the result or return to the source table before applying changes.
- Select rows and columns with the checkboxes, then choose **Delete selected** or press **Delete** outside a text field. The top-left checkbox selects the page. Selections carry over between pages. Keep at least one data row and one column.
- Use the table window’s undo and redo arrows for cell edits, pastes, file loads, clearing, deleting and unpivoting. While typing in a cell, the shortcuts work on the text in it.
- **Download CSV** saves the entire draft in UTF-8, including changes you haven’t applied yet. To convert a project table to a different locale, select **Data → Data locale**, reopen **Table** and download the CSV.
- **Apply** saves the source format and updates the chart. The project history treats all changes in the draft as one step. **Cancel** or **Esc** discards the draft and leaves the chart unchanged.
- Imported, pasted and unpivoted tables must each fit all four limits — **10 MiB**, **10,000 data rows**, **100 columns** and **200,000 data cells**. The first header row is excluded from the row and cell counts. If a limit is exceeded, the editor reports an error without truncating the table.
- In **Data → Field mapping**, the X and Y selectors match the horizontal and vertical axes on the chart. All horizontal bar charts and horizontal lollipops use X for values and Y for categories. All column charts and vertical lollipops use X for categories and Y for values. Scatter plots also have a point-label field and an option to swap axes.
- Project JSON and generator jobs keep the same field names for both orientations of bars and lollipops. Set `fields.x` to the category and `fields.y` to the value, including for `barhSimple`, `barh`, `barhStack`, `barhStackNorm` and `lollipopH`.
- **Missing line values** in the Data section controls whether blank cells break a line or connect adjacent points. Numeric zero is plotted.

### Charts

Open **Charts → Help me choose** above the chart type menu. Pick the card closest to the way your table is organized. Check the sample table and choose the question you want to answer. For example, with paired values, a bullet chart shows progress toward a target and a dumbbell chart highlights the gap between the two figures.

The illustrations show the shape of the data without numbers or date labels. The sample tables use illustrative values and follow the project's date and time settings. Each suggestion explains how to read the chart and which columns it needs. Click a suggested chart to apply it, then check **Data → Field mapping**. The guide respects your system's reduced motion setting.

**All charts** opens the gallery. Select a filter to compare charts for a specific question and read tips on choosing between them. With a filter in focus, use the arrow keys to switch between tasks. **Back** returns to the previous step. Press **Esc** to leave without changing the chart, or undo a selection with **Ctrl+Z** (**⌘Z** on Mac). The guide draws on [Data Viz Project](https://datavizproject.com/) and the [FT Visual Vocabulary](https://ft-interactive.github.io/visual-vocabulary/). All previews are local SVGs.

In **Information designer** mode, **Charts → Examples** lists **Star Wars 1–3**, **Game of Thrones 1–5**, **Russia Inflation**, **U.S. Trade Deficit** and **Larry Ellison**. The Game of Thrones examples show episode ratings, vote counts, the relationship between the two, ratings by air date, and episode ratings grouped by season. **Star Wars 1** opens at startup.

| Code | Chart |
|------|-------|
| `barSimple` / `barhSimple` | Column / bar |
| `bar` / `barh` | Grouped column / grouped bar |
| `barStack` / `barhStack` | Stacked column / bar |
| `barStackNorm` / `barhStackNorm` | Normalized (100%) column / bar |
| `bullet` / `bulletH` | Overlaid bars (bullet), vertical / horizontal |
| `dumbbell` / `dumbbellH` | Dumbbell, vertical / horizontal |
| `lollipop` / `lollipopH` | Lollipop, vertical / horizontal |
| `line` | Line |
| `lineStepBefore` / `lineStepAfter` | Step line (step before / after the value) |
| `area` | Stacked area |
| `point` | Scatter |
| `bubble` | Bubble |
| `heatmap` | Heatmap |
| `histogram` | Histogram |

### One value per category

Choose **Column** for short labels or an ordered sequence such as months. Choose **Bar** for a ranking or long category names. Both types use one value per category in each facet, so the **Series (color)** field and series palette are hidden.

Open **Help me choose → Categories → Show gains and losses** to compare the two orientations. Try [monthly subscriber changes](Examples/21%20Столбчатая/01%20Изменение%20числа%20подписчиков.csv) or [differences from sales targets](Examples/22%20Брусковая/01%20Отклонение%20от%20плана.csv). Negative values extend down in **Column** and left in **Bar**. Zero receives no highlight.

### Highlighting negative values

**Column**, **Bar** and both lollipop charts share the same controls under **Fill and palette**. In the **Default** template, **Highlight negative values** is on. **Element color** is teal `#129A96` and **Negative value color** is coral red `#E05250`.

On a lollipop chart, the head and stem change color together. Try [changes in demand](Examples/11%20Леденцовая%20горизонтальная/02%20Изменение%20спроса.csv) with **Отдел** (department) as **Series (color)**. Only values below zero use the highlight color. Zero and positive values keep their department colors. Turn highlighting off to restore the usual series colors or the main color if no series is selected.

### Lollipop head shape

Lollipop heads are circles by default. Choose **Shapes → Head shape → Tick** to center a short line on the tip of each stem. Ticks are horizontal on vertical lollipops and vertical on horizontal lollipops.

Set thickness in pixels and width in pixels or as a percentage. A width of 100% spans one category step. When several series sit side by side, 100% spans the space for one series. These settings are independent of the scatter plot settings.

### Histograms

Choose **Histogram** under **Charts** or follow **Help me choose → Observations → Distribution**. Select one numeric column under **Data → Field mapping**. Each row represents one observation. For a table of counts by category, choose a column chart.

- **By number of bins** divides the observed range into equal parts. The default is 10 bins. A constant sample produces one bin.
- **By bin width** places the boundaries at multiples of the width you enter.
- **Manually** starts with the current edges. Enter increasing numbers separated by semicolons or line breaks, for example `0; 15; 30; 60; 90`. For unequal widths, **Adjust height for bin width** divides each count by its bin width.

The limit is 500 bins. Each bin includes its left boundary and the last bin includes both boundaries. The panel reports missing or non-numeric entries and values outside the chosen range. Facets share bin edges. **Shapes → Gap between columns** defaults to **1 px**. Set **0 px** for touching bars or use percentages of bin width.

### Comparing two series

Choose a bullet or dumbbell chart under **Charts**. Under **Data → Field mapping**, use **Series location** to select two values from one series column or two separate numeric columns. Two available series are selected automatically. Use **Swap series** to reverse the order. The chart, axes and legend only use the selected pair. The source table keeps every row.

Each category in each facet can contain one observation per selected series. A missing observation leaves its partner visible without a connector. Duplicate observations trigger a warning. Use **Fill and palette** to select a palette or custom colors and set each opacity separately.

- Under **Shapes**, set each bullet width independently in pixels or as a percentage of the category step. Defaults are 60% and 30%. The thinner bar always appears in front. Swapping the data preserves each bar’s appearance.
- For a dumbbell chart, open **Shapes** and set **Point shape** separately for **First series** and **Second series**. Both default to **Circle**. You can use a **Tick** for either or both points.

Set each circle’s diameter in pixels. For each tick, set thickness in pixels and width in pixels or as a percentage of the category step. Ticks run parallel to the category axis, so they are horizontal on vertical dumbbell charts and vertical on horizontal ones.

The second point appears on top when points overlap. Point colors follow their series when swapped. The connector can take either series color, the color of the larger or smaller value in each pair, or a custom color. Set its width and opacity separately.

### Scatter point shape

Scatter plots use circles by default. Choose **Shapes → Point shape → Tick** to mark each value with a short line. Ticks run parallel to the category axis and perpendicular to the value axis. With categories on X, ticks are horizontal. With categories on Y, they are vertical.

Set thickness in pixels and width in pixels or as a percentage of the category step. For example, at a 40 px step, 60% gives a 24 px tick. If both axes are numeric, ticks run along X by default and along Y after **Swap X and Y axes**. In that case, 100% is the length of that axis divided by the number of distinct values on it.

### Legend

Open **Legend** in the right panel and turn on **Show legend**. Bubble charts have separate switches for **Color legend** and **Size legend**.

For a color legend, use **Legend marker** to choose a circle, square or horizontal line. Bullet and dumbbell charts choose their own symbols automatically.

- **Marker height** sets the circle diameter or square side in pixels (default 8 px). For **Line**, set **Length** and **Thickness** separately (defaults 24 px and 2 px).
- **Item spacing** sets the gap between adjacent marker–label pairs in a row. The default is 15 px. Enter 0 to remove the gap.
- **Label alignment** aligns the label with the top, center (default) or bottom of its marker.

The bubble size scale and heatmap gradient have separate controls. When you open an older project, the editor converts saved marker sizes to pixels.

Use **Legend title** and **Size legend title** to show, hide or edit each title independently. Hiding a title keeps the legend labels visible. Click **↺ Reset to column name** next to a title to restore the text from the current field mapping. The other title stays unchanged.

| Legend | Title after reset |
|---|---|
| Series colors | Name of the **Series (color)** column |
| Heatmap gradient | Name of the **Value (color)** column |
| Bullet or dumbbell with separate columns | Both column names in order, for example `Target / Actual` |
| Bubble sizes | Name of the **Size (circle area)** column |

Under **Text styles → Legend title**, choose the font and color for both titles. **Text styles → Legend text** controls the labels in both legends, including the minimum and maximum on the size scale.

For a heatmap, open **Legend → Scale legend**. Set **Gradient width** in pixels and use **Scale endpoint labels** to place the minimum and maximum **Below the scale** (default), **Above the scale** or **On either side**. Choose the colors and gradient stops under **Color scale**.

To format both ends of a scale, switch to **Data journalist** or **Information designer** and open **Number format** in the right panel. Under **Settings for**, choose **Gradient legend** or **Bubble size scale**. For example, add ` °C` as a suffix to the gradient labels while keeping the heatmap cells free of units.

Bubble charts have their own **Legend → Scale endpoint labels** setting for the size scale. The editor remembers the two settings independently. If the side labels leave less than 40 px for the scale, the labels temporarily move below it.

### Bubble size

Select **Bubble** and choose a numeric size field. Each circle’s area is proportional to the value. Rows with missing coordinates or missing, zero or negative sizes are skipped with a warning. All facets share one size scale.

The size legend runs from left to right with labels at the two ends. Under **Legend → Circles in size legend**, choose 2–12 circles. The default is five. A constant size produces one circle. **Shapes** controls the maximum diameter. On narrow charts the chart and legend shrink the circles together.

With both legends on, use **Legend → Legend layout** to stack them or place color on the left and size on the right. **Gap between legends, px** sets the vertical or horizontal spacing. The default is **20 px**. Set it to **0** to remove the gap. Opening an existing project preserves its saved gap. If both legends cannot fit side by side, they stack automatically until there is enough room. A single legend uses no extra gap.

### Heatmap cells

Select **Heatmap** and open **Shapes**. **Cell gap, px** sets the space between adjacent cells in both directions. **Corner radius, px** rounds the corners of each cell. Both default to **0 px**, so the cells touch and have square corners. The radius is limited to half the shorter side of the cell.

### Small multiples

Under **Data → Field mapping → Faceting**, choose one field to wrap charts across columns or select two fields to build a row-by-column matrix. Groups follow their first appearance in the table. Empty combinations keep their axes and grid.

In **Small multiples**, set the gaps and axes. For wrapped charts, choose the number of columns and the alignment of the last row. Scales are shared by default. For each axis, you can give each chart its own range. If there is no room for the plots, increase the document size or reduce the gaps.

In **Text**, enter a title pattern such as `Season {value}` or rename individual facets. Use **Text styles → Facet title** and **Text spacing** to format the titles.

Choose **Tick labels → Outer edge** separately for each axis. Vizdata divides the space freed by hidden labels equally among the plots and keeps the configured gaps. In a partially filled grid, the plots above empty spaces can still show bottom labels. Facet titles wrap and align within the plot width, excluding the Y axis and its labels.

### Document layout
- Enter just the number. The field shows `px` after the value. Where a dropdown arrow appears next to the unit, choose `px` or `%` there.
- Set the file width and height in pixels and adjust chart margins. Use **Inner margins** to add space around the plot area. You can also adjust the spacing for the title, legend, comment and footer individually.
- Plot area fill and border; canvas background behind the frame (preview only, not exported); optional document grid with adjustable cell size.
- Separate alignment controls for the title, subtitle, axis titles, comment and footer. Both legend titles share one alignment setting.

### Typography
- In **Information designer** mode, use **Local fonts → Another folder…** to select `.woff`, `.woff2`, `.ttf` or `.otf` files for this session. To make fonts load on startup, [update the manifest](#adding-fonts-and-templates) for `Fonts/`.
- One font and one color for all labels at once, or individual font, size, weight, italic, color and line height per text block.
- The interface uses PT Root UI. **B** and **I** turn gray when the selected chart font lacks the corresponding style.
- **Export → Embed fonts in SVG** is on by default for bundled fonts and fonts from a selected folder. Turn it off for a smaller SVG with editable text and font names. Install the same fonts on the receiving computer to preserve the appearance. The browser remembers your choice. Preview and PNG export are unchanged.
- **Export → Simplify SVG** is off by default. Turn it on for graphics editors that shift the plot or lose grid transparency on import. The export uses a single SVG viewport and keeps each line of text editable. Font embedding is disabled until you turn simplification off, then your previous choice is restored.

#### Formatting chart text

In **Text → Typography**, choose **Change locale** or use **Data → Data locale**. **Number format** shares this setting in **Data journalist** and **Information designer** modes. Resetting typography preferences keeps the locale.

The interface language controls the names of the settings. The data locale controls the examples and formatting rules. English (US) keeps articles with the next word, spaces initials as in `J. R. R. Tolkien` and formats amounts as `$12,500.50`. Russian offers rules for particles, uses closed-up initials and places the currency after the amount, as in `12 500,50 ₽`. Quotation marks follow the locale by default. You can also match the text language or choose a specific style.

- **Number separators.** Measurements, percentages and optional currency formatting use the chart’s value label separators. Axis titles use the corresponding axis settings. Formatting preserves decimal precision and the original currency. It does not convert monetary values.
- **Format chart text** applies the rules to titles, notes, footers, custom axis and legend titles and facet title patterns. Changing the locale updates the examples. Your text changes only when you apply the rules. The table and automatic field names stay unchanged. One undo restores the previous text. Your browser remembers the preferences.
- **Non-breaking spaces.** You can keep prepositions, conjunctions and interjections with the next word independently. For an interjection followed by a comma, the space follows the comma. The editor records spaces inserted by these rules as `{nbsp}` in text fields and project files, as in `Oh,{nbsp}no`. The chart and exports show a space.

#### Restore ё

For a Russian data locale, choose **Text → Typography → Restore ё**. The first use loads the local [eyo-kernel 4.1.3 dictionaries](https://github.com/e2yo/eyo-kernel) ([MIT license](js/yo-dictionary.js)). The editor handles clear cases automatically and leaves unknown words unchanged.

Review ambiguous words one at a time in context. Choose **Yes, replace** or **No, keep “е”**. Use the back arrow to revisit a word. The last answer applies all changes together. Closing the dialog or pressing **Esc** discards the entire batch, including automatic corrections. One undo restores the original text.

### Axes and marks

See [Axis intervals](#axis-intervals) for tick spacing, grid placement and reference lines.

- In **X axis** or **Y axis**, use **Position → Both sides** to repeat the axis on opposite edges of the plot. **Hide axis** hides the line, ticks, labels and title. The grid and reference lines keep their own settings.
- Under **Axis title → Alignment**, place the X-axis title on the left, in the center or on the right, and the Y-axis title at the top, in the middle or at the bottom. These settings also apply to shared titles in small multiples.
- Axis position, axis line, ticks, tick labels (padding, category skipping, time intervals and anchor date, numeric step, orientation), grid, manual min/max range, axis title gap.
- Set the gap between bars in percent or pixels, or specify a fixed width. You can also adjust line thickness, point size, area opacity, and the stem and head of a lollipop.
- Under **Shapes**, set the outline color, width and opacity independently of the fill. Existing projects without an outline opacity setting use 100%.
- Scatter plots support projections onto the X and Y axes. At startup, each projection uses its color from the default template. Saved projects keep their own colors.
- **End markers** and **End labels** appear for line charts, both step charts and stacked area charts. Switching to another chart hides these sections and preserves their settings.

<a id="axis-intervals--разбиение-осей"></a>

#### Axis intervals

Category axes show every value by default. Set **Labels to skip** to 1 to show every other value. Column, bar and lollipop charts and heatmaps keep numeric and date categories equally spaced.

Continuous time axes default to five intervals (six ticks) anchored at the latest date. You can select the earliest date instead and set the number of intervals. For dates without a time, the editor rounds the step up to a whole number of days and expands the other end of the scale.

Most numeric axes default to five intervals. On a histogram, X ticks follow bin edges. Small counts can produce fewer than five intervals on Y.

For a regular numeric axis, the automatic step is a whole number chosen by multiplying 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8 or 10 by a power of ten. Automatic bounds are multiples of that step and cover the data. You can specify a fractional step. Clear the step field to return to automatic calculation. Manual bounds take priority. For 100% stacked charts, enter the step in percentage points.

Each axis has a **Ticks and labels** group with tick marks, label visibility,
spacing and orientation. Set the tick label typography in **Text styles**.
Set the color and opacity of the axis line under **Axis line** and those of
the tick marks under **Ticks and labels → Tick color**. Older projects start
with the same color and opacity for both.

**Tick label alignment** defaults to **Auto**. Choose **Left**, **Center** or
**Right** for each axis. Horizontal labels on Y share a column as wide as the
longest visible label. On X, each label aligns to its own tick. These settings
also apply to facets.
For date and time labels, see [Date and time format](#date-and-time-format).
The axis title and tick-label visibility persist when a CSV is reloaded.
Use **Reset to column names** to restore the titles of the current X and Y fields. Switching between vertical and horizontal charts moves the axis titles with their data and keeps your custom text.

#### Grid and custom ticks

Each axis has its own **Grid** settings, including in facets. **Line position**
defaults to **At ticks**. **Between ticks** draws one line halfway between each
pair of adjacent ticks. **Line extent** defaults to **Plot area only**.
Choose **To the outer edge of labels** to extend horizontal lines through the
Y tick label column or vertical lines through the X tick label row. If the
labels are hidden, the lines stop at the edge of the plot.

Turn on **Continuous grid across facets** for Y to connect horizontal grid
lines across columns, or for X to connect vertical lines across rows.
Only aligned lines in adjacent facets connect. The grid leaves space for
facet titles. This option is off by default and has no effect on a single plot.

**Custom tick positions** sets the tick and label positions used to place the
grid lines. For a numeric axis, enter values such as `0; 12.5; 25`. For a time axis,
enter dates or a range with a step, such as `12/01/2026 .. 12/31/2026 / 7d`
for English (US), or `01.12.2026 .. 31.12.2026 / 7d` for Russian. The time
axis also has separate scale start and end fields. Use the data locale or ISO.
Time without an offset is interpreted in UTC.

#### Reference lines

Each axis has a **Reference lines** group for minimum, maximum, mean, median
and zero. Set the color and opacity of the lines and choose whether to show
labels on the left or right, above, below, or to the side. The **Text styles**
section has separate typography for reference labels on X and Y.
The zero line is labeled `0`. Dates support the four
statistics. On 100% stacked charts, statistics use the displayed segment shares.
On numeric axes, **Add reference line** accepts a value and an optional label.
An empty label displays the formatted value. Enter percentages as percentage
points. Automatic numeric bounds expand to include the lines.
Only reference lines within the displayed range are drawn.
Labels can overlap when values are close. When you switch between vertical and horizontal charts, reference lines move with the value axis and keep their values, labels and styling.

### Number format

In **Data journalist** or **Information designer** mode, open **Number format** in the right panel. In the designer’s panel it follows **Text styles**. **Author** mode hides this section and formats numbers automatically using the data locale. Switching back to either of the other roles restores your custom formats.

1. In **Settings for**, choose **Global format**. Pick a preset or choose **Custom format**. Add a **Prefix** or **Suffix** if needed, including any spaces. The format applies to numeric labels. Dates, text and series names keep their original display.
2. To make an exception, choose an element and edit its format. The list shows only applicable elements. Tick labels appear for axes with numeric values. **Gradient legend** appears for heatmaps, **Bubble size scale** for bubble charts and **End values** for line, step and area charts. Individual settings survive chart changes.
3. Select **Use global format** to make the element follow the global settings again.

**Separators** applies to the global format or to the element selected in **Settings for**. Both separators follow the data locale by default. The editor shows only the controls used by the selected format. To display a year as `2026`, choose **Integer without digit grouping** in the format list.

| Format | Example (US English) | Controls under Separators |
|---|---|---|
| Integer without digit grouping | `2026` | Section hidden |
| Integer with digit grouping | `12,345` | Thousands separator |
| One decimal place | `12,345.6` | Thousands separator and Decimal mark |
| Percent with one decimal place | `12.5%` | Decimal mark |

**Custom format** uses [D3 syntax](https://d3js.org/d3-format). In `,.2f`, the comma groups digits and `.2f` fixes the number of decimal places at two. Keep the same code in every locale. The examples follow the data locale. With automatic separators, the result is `12,345.67` for English (US) or `12 345,67` for Russian. Use `.1%` to display a fraction such as 0.125 as `12.5%`. For a value already expressed as 12.5, add `%` as a suffix to keep the magnitude.

#### Numbers and dates

**Change locale** stays in sync with **Data → Data locale**. The locale sets the initial import options. The starter chart follows the interface language. You can change the data locale independently. Projects save the selected locale and the source format separately.

Under **Number format → Separators**, choose a space, non-breaking space, narrow non-breaking space, comma or period for digit grouping. The decimal mark can be a comma or a period. **Auto** follows the data locale. For example, 8 December 2026 appears as `12/08/2026` in English (US) and `08.12.2026` in Russian.

Column, bar and lollipop charts space numeric categories such as years evenly in data order. Line, area and scatter charts use continuous scales for numeric coordinates.

### Date and time format

In **Data journalist** or **Information designer** mode, look in the right panel just below **Number format**. **Date and time format** appears only when the X or Y axis uses dates or times, including category labels.

Choose a preset for each applicable axis or select **Custom format**. For example, `%-d %b %Y` shows the day, abbreviated month and year. Use `%H:%M` for hours and minutes. The project keeps the format for each axis. **Author** mode hides this section and formats dates and times automatically using the data locale. Switch back to **Data journalist** or **Information designer** to restore the saved formats.

Times without a date remain categories. The editor offers only time formats for that axis. Choose automatic formatting, hours and minutes (`14:30`), hours, minutes and seconds (`14:30:15`), a 12-hour clock (`2:30 PM`) or a custom format. The editor does not add a calendar date.

### Value labels
- Position for bars (outside/inside the tip, center, base), pixel offsets, marker with optional stroke.
- For scatter plots: name, series, X and Y on separate lines, with per-line styling.
- For a single series, open **End labels** to edit the name or value at either end. Clear the field to restore the automatic label. If no series field is set, the line uses the value column name. For multiple series, edit the names or values in the source table.

### Color
- Choose a Vega scheme or set colors per series. Observable 10 is the default series palette.
- Opacity ranges from 0% (fully transparent) to 100% (fully opaque). Project and template JSON files store opacity on a scale of 0 to 1.
- For a heatmap, use **Color scale** to choose a color scheme or set custom gradient stops across the data range. Adjust the gradient width and endpoint labels under **[Legend](#legend) → Scale legend**.
- [Legend markers](#legend) use layout pixels. PNG export scales markers with the rest of the chart. An 8 px circle in the layout becomes 16 px across at 2× and 32 px at 4×.

### Templates, export, sharing
- Built-in design templates (Default, Grotesque, Antiqua) plus JSON files from `templates/` (Golos, Public Types). All roles can choose a template and reset the design. **Data journalist** and **Information designer** can import templates. Only **Information designer** can save a new template.
- Choose **Simplify SVG** to keep text editable in a graphics editor. Simplified SVGs do not embed fonts. For a portable SVG, turn simplification off and leave font embedding on.
- The browser remembers the language and panel layout. After reloading, select your custom font folder again. Fonts listed in the `Fonts/` manifest load automatically.

### Which JSON file do I need?

| Goal | What to save | How to use it |
| --- | --- | --- |
| Continue editing the chart with its data and settings | **Project → Save** | **Project → Load** |
| Reuse the design with different data | **Style template → Save** | **Style template → Import…** in the right panel |
| Repeat an export from the command line | [Generator job `job.json` (online)](https://github.com/datavizru/datavizru.github.io/blob/main/skills/vizdata/README.md#jobjson) | Run the generator with this job. Include `outputs.project` to create a file for **Project → Load**. |

## Lessons and practice

**Help** opens the handbook in a new tab. Panel links open the relevant chapter or chart. Click the Vizdata logo in Help to open the editor in the current language. Use **ENG** or **RUS** before downloading the PDF. For offline reading, keep `help/` beside `index.html` and the rest of the editor.

- [Learn](help/index.html#en/learn) offers ten lessons in Data Visualization for Media based on [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/introduction.html) by [Claus O. Wilke](https://clauswilke.com/).
- [Practice with answers](help/index.html#en/practice) includes six exercises. Find the English tables in [CSV/practice/](CSV/practice/) under filenames starting with `en-`.
- In the [Stop the press! quiz](help/index.html#en/quiz), compare ten pairs of charts. Correct answers are worth 1 point for the first question, 3 for the second and so on up to 19 for the last, for a total of 100. Accuracy shows the percentage of correct answers. Select **Try again** to reset the score.

The quiz and PDF certificate work offline. Scores exist only in the open page’s memory. Both name fields are used only for the PDF and are cleared after generation. Help sends no results to a server. The downloaded certificate includes the name you entered and your score.

## Repository structure

[Source code on GitHub](https://github.com/datavizru/datavizru.github.io) · [Updating Help](#updating-help)

| Path | Purpose |
| --- | --- |
| [index.html](index.html), [i18n.js](i18n.js), `css/` | Page, language switch, editor and chart guide styles |
| `js/editor.js`, `js/facets.js`, `js/histogram.js` | Chart state, rendering, small multiples and histogram bins |
| `js/csv.js`, `js/csv-editor.js` | CSV parsing, table editing and unpivoting |
| `js/chart-guide.js`, `js/chart-guide-art.js` | Chart recommendations and previews |
| `js/project-history.js`, `js/canvas-view.js`, `js/export.js` | Undo, zoom and export |
| [Examples](Examples/README.md#english), [CSV](CSV/), [Practice](CSV/practice/) | 50 tables in 22 numbered folders, 9 standalone examples, 5 tables in `CSV/` and 12 practice tables (6 per language) |
| [Tasks](Tasks/readme.md#english), [projects](Tasks/projects/) | 17 pairs of DOCX briefs and CSVs, 3 editable projects |
| [templates](templates/), [Fonts](Fonts/), `assets/`, `vendor/` | Templates, [local fonts](Fonts/README.txt), bundled webfonts and Vega |
| [design-system](design-system/README.md#english), [infographics](infographics/) | FigCraft source files and previous exports |
| [tests](tests/) | Node tests and the browser export check |

## Adding fonts and templates

<!-- maintainer-en -->
Run the commands from the folder containing [index.html](index.html). The scripts overwrite generated files. Save custom settings first.

```sh
node gen-fonts-manifest.mjs       # Fonts/fonts.json and Fonts/fonts-manifest.js
node gen-templates-manifest.mjs   # templates/manifest.json and templates/templates-manifest.js
```

The Python equivalents are `gen-fonts-manifest.py` and `gen-templates-manifest.py`. Reload the page after updating the manifests. To use a template on reset, mark one JSON template with `"default": true` and rebuild its manifest.

Use Node.js 22+ for the sample scripts. `node gen-starter-project.mjs` updates the offline example from `Tasks/projects/star-wars.json`. `node gen-examples-csv.mjs` replaces the nine standalone CSVs in `Examples/`. `node gen-tasks-examples.mjs` generates 30 extra tasks in `Examples/Tasks/` and may remove other `task-*` folders there. Keep your work outside that output folder.
<!-- /maintainer-en -->

## Development checks

1. Run `node --test` from the directory containing `index.html`. Use Node.js 22 or later. These tests use built-in Node modules and bundled files.
2. Run `python -m http.server 8080 --bind 127.0.0.1` there and open [the export check](http://127.0.0.1:8080/tests/renderer-check.html). Click **Compare Canvas and SVG exports**. Check the reported SVG and PNG comparisons, including paired charts, bubbles and histograms.
3. If you changed chart types or export, use the full repository. The generator is in `skills/vizdata/` and is distributed separately from the offline editor. Run the [sample job (online)](https://github.com/datavizru/datavizru.github.io/blob/main/skills/vizdata/README.md#jobjson) and load the resulting project with **Project → Load**.

The browser report compares Canvas and SVG previews. Look for `svgEqual: true`, `simplifiedSvg: true` and zero `changedChannels` in both PNG sizes. If only a few PNG channels differ at 4×, repeat the check in a separate Chrome session with `--disable-gpu --disable-accelerated-2d-canvas`. Record any differences that persist.

Styles live in `css/editor.css`; application logic lives in `js/editor.js`, with grid layout and Vega groups in `js/facets.js`.
`js/csv.js` exposes `CsvParser.create({ read, translate })`: the editor supplies Vega's
reader and a translator, then passes the current CSV settings to `parse(text, options)`.
The parser falls back to its built-in reader if Vega cannot read the input.
Load the classic scripts in the order shown in `index.html` to preserve direct `file://` use without a build step.
Both the browser editor and the standalone generator load `export.js` before `editor.js`. Only the editor needs `canvas-view.js`.
Edits to text outside the plot reuse the existing Vega view when the plot dimensions stay the same. A change to an axis title or a line wrap that changes the plot height triggers a full render.
Asset paths for fonts and templates remain relative to `index.html`.

### Project history

[`createProjectHistory`](js/project-history.js) keeps the current state and up to 50 earlier states. Consecutive input events on one control less than 700 ms apart share a step until the edit ends. A new edit after undo discards the redo branch.

On each change, the editor counts backwards from the current state. Each state costs an estimated two bytes per UTF-16 code unit in its settings JSON. The first occurrence of each consecutive version of the table adds two bytes per UTF-16 code unit in the CSV text and 16 bytes per data cell. Style edits share the same data array. When the estimate exceeds 64 MiB, the editor drops the state that would exceed the budget and all older states. It always keeps the current state and its immediate predecessor. Actual browser memory usage varies.

## Tech stack

- [Vega 5](https://vega.github.io/vega/), [Vega-Lite 5](https://vega.github.io/vega-lite/), and [Vega-Embed 6](https://github.com/vega/vega-embed) are bundled in `vendor/`.
- The editor loads the bundled webfonts in `assets/webfonts/` as needed.
- No framework, no bundler, no dependencies to install: one HTML file and static assets next to it.

## License and feedback

**[Alexey Novichkov](https://novichkovnet.github.io/)** developed Vizdata with the help of artificial intelligence (AI).

[MIT License](LICENSE). Version **0.2.0** (beta).

Font sources and licenses are listed in [assets/webfonts/](assets/webfonts/). Files in `Fonts/` are governed by their own licenses.

Issues and pull requests are welcome — CSV import bugs, ideas for new chart types, layout improvements.

---

# Русский

Загрузите CSV или вставьте данные из электронной таблицы, выберите диаграмму, добавьте текст и настройте оформление. Сохраните результат в PNG или редактируемом SVG. Все данные остаются в браузере.

[Диаграммы](#диаграммы) · [Легенда](#легенда) · [Какой JSON выбрать](#какой-json-выбрать) · [Генератор (нужен интернет)](https://github.com/datavizru/datavizru.github.io/blob/main/skills/vizdata/README.md#русский) · [Проверки](#проверки-при-разработке)

## Быстрый старт

### 1. Откройте редактор и выберите роль

Откройте Vizdata на компьютере. Если вместо редактора видна только заставка, расширьте окно браузера так, чтобы его ширина превысила 900 px. Для устройств с сенсорным управлением может потребоваться ширина больше 1100 px. По умолчанию интерфейс откроется на английском. Для русского языка нажмите **RUS**, для английского — **ENG**.

Чтобы работать без интернета, [скачайте и распакуйте архив](help/index.html#ru/download), затем откройте [index.html](index.html). Оставьте рядом с файлом остальные папки комплекта. Vega, шрифты и шаблоны загрузятся с диска. Установка и регистрация не нужны. Для запуска по HTTP см. [проверки при разработке](#проверки-при-разработке).

При первом запуске выберите роль в окне приветствия. Если закрыть окно или нажать **Esc**, редактор откроется в режиме **«Автор»**.

- **Автор** может собрать и экспортировать диаграмму, сохранить проект и работать с разделами **Шаблон оформления**, **Размер** и **Легенда** на правой панели. Числа, даты и время автоматически оформляются по локали данных.
- **Дата-журналист** может дополнительно настроить **Числовой формат**, **Формат даты и времени**, заливку и палитру, цветовую шкалу, подписи значений, оси, фасеты, зону построения, проекции на оси, концевые маркеры и подписи, а также формы.
- **Информационный дизайнер** может пользоваться всеми функциями редактора, включая разделы **Поля диаграммы**, **Внутренние границы**, **Отступы текстов**, **Надписи**, **Локальные шрифты**, **Сетка документа** и **Фон холста**. В списке **Диаграммы → Примеры** пиктограмма перед названием проекта показывает, какая диаграмма откроется.

В режимах **«Дата-журналист»** и **«Информационный дизайнер»** выберите раздел из списка **«Найти раздел»** вверху правой панели. Редактор раскроет раздел и прокрутит панель к его настройкам.

Чтобы сменить роль, нажмите на птицу над разделом **Диаграммы**. Кнопка **?** рядом с названием роли снова откроет окно приветствия. Браузер запоминает выбор. При смене роли данные и оформление сохраняются. Набор настроек зависит от типа диаграммы.

### 2. Первый график за шесть шагов

1. **Выберите тип диаграммы** в разделе **Диаграммы** на левой панели. Для одного значения на категорию подойдёт **Столбчатая**. Чтобы сравнить варианты, откройте **Помощь с выбором**.
2. **Выберите данные** — редактор открывается с примером **«Звёздные войны 1»**. Выберите **Данные → Загрузить CSV**, чтобы открыть файл в редакторе таблицы, или **Данные → Таблица → Вставить из буфера**. Проверьте заголовки столбцов и значения, при необходимости исправьте их и нажмите **Применить**.
3. **Сопоставьте столбцы** в разделе **Данные → Сопоставление полей**. Для столбчатой диаграммы выберите категорию по X и значение по Y, для брусковой — значение по X и категорию по Y. Чтобы показать рядом несколько значений в каждой категории, выберите **Столбчатая с группировкой** или **Брусковая с группировкой** и укажите поле **Ряд / серия (цвет)**.
4. **Напишите текст.** В разделе **Текст** укажите заголовок, подзаголовок, заголовки осей, комментарий, источник и копирайт. Заголовки легенд редактируются в разделе **[Легенда](#легенда)** на правой панели.
5. **Настройте оформление.** Выберите **Шаблон оформления** на правой панели, затем проверьте ширину и высоту документа в разделе **Размер**.
6. **Экспортируйте** результат в PNG 2×, PNG 4× или SVG. Нажмите **Проект → Сохранить**, чтобы продолжить работу позже. Загружайте сохранённый JSON через **Проект → Загрузить**.

### 3. Что полезно знать сразу

При открытии проекта или примера редактор показывает документ в масштабе 100% или уменьшает его, если он не помещается в окне. При дальнейших правках сохраняется выбранный вами масштаб.

- **Боковые панели.** Нажмите **Alt+↑**, чтобы свернуть все разделы и подразделы обеих панелей, или **Alt+↓**, чтобы их развернуть. На Mac используйте **⌥↑** и **⌥↓**. Команды работают вне полей ввода, списков и диалоговых окон. Общие сочетания клавиш находятся под разделом **Проект**. В таблице и в помощнике по выбору диаграммы нажмите на значок клавиатуры в правом верхнем углу, чтобы увидеть команды для этого окна. Первое нажатие **Esc** закрывает памятку.
- **Отмена и повтор.** Используйте стрелки в левом верхнем углу рабочей области или нажмите **Ctrl+Z** для отмены и **Ctrl+Y** либо **Ctrl+Shift+Z** для повтора. На Mac действуют **⌘Z** и **⌘Shift+Z**. В текстовом поле сочетания работают с вводимым текстом. Редактор хранит в памяти до 50 изменений проекта. Для больших таблиц история может быть короче. При открытии проекта из JSON и обновлении страницы история начинается заново. Сохранение проекта оставляет историю во вкладке, в файл попадает только текущее состояние.
- **Масштаб и перемещение.** Кнопка **Вписать в экран** в правом верхнем углу рабочей области целиком помещает диаграмму под панелями кнопок. Нажмите на процент или `⟲`, чтобы вернуться к 100%. Кнопки `−` и `+` меняют масштаб на 10 процентных пунктов. Можно также свести или развести пальцы на трекпаде либо прокручивать колесо с зажатой клавишей **Ctrl** (**⌘** на Mac). Для перемещения прокручивайте колесо или перетаскивайте диаграмму средней кнопкой мыши либо с зажатым <kbd>Пробелом</kbd>. Масштаб предпросмотра не влияет на размеры экспорта.
- **Ничего не загружается на сервер.** Разбор CSV, отрисовка и экспорт происходят локально в браузере.
- **Передача проекта.** В JSON сохраняются настройки, язык и загруженные данные. Для встроенного примера файл может содержать имя набора данных. Открывайте его в совместимой версии редактора. Если вы использовали собственные шрифты, они понадобятся и получателю.
- **Текст → Подписи внизу.** Кнопка **©** вставляет знак в поле копирайта на месте курсора или заменяет выделенный фрагмент.
- Кнопка **Сбросить тексты** находится внизу раздела **Текст** и видна, даже когда все подразделы свёрнуты. После подтверждения она очищает заголовок, подзаголовок, комментарий, источники и копирайт. В заголовки осей X и Y возвращаются имена выбранных столбцов. Легенда, заголовки фасетов и все настройки осей и фасетов сохраняются. Сброс можно отменить одним действием. Светло-серые подсказки видны только в пустых полях.
- **Специальные символы.** Откройте **Текст → Специальные символы**. По умолчанию этот подраздел свёрнут. Поставьте курсор в текстовое поле диаграммы или выделите фрагмент. Нажмите на строку таблицы, чтобы вставить код в позицию курсора или заменить выделение. Доступны `{br}` (перенос строки), `{nbsp}` (неразрывный пробел), `{shy}` (мягкий перенос), `{zwsp}` (место переноса нулевой ширины) и `{nbhy}` (неразрывный дефис). Распознанные коды отображаются серым цветом только в полях ввода. Цвет текста на диаграмме и при экспорте не меняется.
- **Текст → Типограф.** Нажмите **Применить к текстам**, чтобы использовать [правила типографа](#правила-типографа). Для восстановления «ё» при русской локали есть отдельная кнопка [**Ёфикатор**](#ёфикатор).
- **Практика.** Попробуйте [шесть упражнений с ответами](help/index.html#ru/practice), [таблицы с подсказками по полям](Examples/README.md#русский) или [17 заданий с ТЗ](Tasks/readme.md#русский).

## Возможности

### Данные
- **Данные → Загрузить CSV** открывает окно выбора файла. Выбранный файл сразу откроется в редакторе таблицы. Данные диаграммы изменятся только после нажатия **Применить**.
- **Данные → Таблица** открывает черновик с данными текущей диаграммы, в том числе из проекта JSON. Нажмите на заголовок столбца или ячейку, чтобы изменить текст. Большие таблицы разбиты на страницы.
- **Загрузить CSV…** открывает файл в этом же окне. Если столбцы разбиты неверно, до правки ячеек смените **Разделитель полей** (`,`, `;`, табуляция или `|`).
- Блок **Формат исходных данных** появляется только после загрузки CSV или вставки таблицы целиком из буфера обмена. Вставка в ячейку или диапазон сохраняет текущие настройки. При повторном открытии таблицы проекта редактор использует сохранённые настройки и скрывает этот блок. Если вы уже нажали **Применить** и хотите сменить разделитель, снова откройте исходный файл через **Данные → Загрузить CSV**.
- При загрузке файла или вставке целой таблицы редактор сначала читает числа, даты и время по локали проекта. Выберите в меню примеры, которые совпадают с записью в источнике. Распознанные значения сразу появятся справа в формате проекта. Нераспознанные останутся слева в исходном виде.
- Проверьте **Десятичный знак** (точка или запятая) и **Разделитель разрядов** (пробел, запятая, точка, апостроф или без разделителя). Подходят и неразрывные пробелы. Запись `1,234` может означать и 1234, и дробное число 1,234. Даже если ячейка выровнена вправо, сверьте величину с источником.
- В поле **Дата** укажите, что в источнике стоит первым — день, месяц или год. Части даты можно разделять точкой, косой чертой или дефисом. Даты ISO распознаются всегда. В поле **Время** выберите 24-часовой формат, 12-часовой с AM/PM или **Оба формата**. Время без даты остаётся категорией.
- Настройка **Данные → Локаль данных** определяет вид чисел, дат и времени в «Помощи с выбором», таблице и скачанном CSV. В русской локали `12.50` и `03/16/2026 2:30 PM` выглядят как `12,50` и `16.03.2026 14:30`. При смене локали сохраняются сами значения и конечные нули. Если запятая также разделяет поля, редактор заключает число в кавычки — `"12,50"`.
- Нажмите **стрелки в заголовке столбца**, чтобы отсортировать строки на всех страницах по возрастанию. Повторное нажатие меняет порядок на убывающий. Сортировка чисел, дат и времени учитывает формат исходных данных. Пустые ячейки остаются в конце, строки с одинаковыми значениями сохраняют взаимный порядок. Кнопка **Отменить действие** возвращает прежний порядок строк.
- **Вставить из буфера** заменяет всю таблицу. Предварительно очищать её не нужно. Первая строка становится заголовками столбцов. Если браузер запретил доступ к буферу, нажмите правой кнопкой мыши в появившемся поле и выберите **Вставить**. Вне ячеек и заголовков также работает **Ctrl+V** (**⌘V** на Mac).
- Чтобы вставить диапазон из Excel или Google Таблиц, выберите первую ячейку диапазона в редакторе и нажмите **Ctrl+V** или **⌘V**. Начать можно и с заголовка столбца. Редактор добавит недостающие строки и столбцы.
- **Очистить таблицу** удаляет содержимое всех ячеек и заголовков, сохраняя число строк и столбцов. Если после очистки вставить данные в первый заголовок, они заменят всю таблицу.
- Команда **В плоскую таблицу…** превращает каждую ячейку со значением в отдельную строку. Укажите, сколько строк сверху и столбцов слева занимают заголовки, и нажмите **Преобразовать**. До применения изменений можно отредактировать результат или вернуться к исходной таблице.
- Отметьте строки и столбцы флажками, затем нажмите **Удалить выбранное** или клавишу **Delete** вне поля ввода. Флажок в левом верхнем углу выбирает строки на текущей странице. Выделение сохраняется между страницами. Оставьте хотя бы одну строку данных и один столбец.
- Стрелки в окне таблицы позволяют отменить и повторить правку ячейки, вставку, загрузку файла, очистку, удаление строк или столбцов и преобразование таблицы. Пока курсор в ячейке, сочетания клавиш работают с её текстом.
- **Скачать CSV** сохраняет весь черновик в UTF-8, включая ещё не применённые правки. Чтобы выгрузить таблицу проекта в другой локали, выберите её в разделе **Данные → Локаль данных**, снова откройте **Таблицу** и скачайте CSV.
- **Применить** сохраняет формат исходных данных и обновляет диаграмму. Все правки таблицы можно отменить одним шагом в истории проекта. Чтобы отбросить черновик и оставить диаграмму без изменений, нажмите **Отмена** или **Esc**.
- При загрузке, вставке и преобразовании таблицы одновременно действуют четыре ограничения — **10 МиБ**, **10 000 строк данных**, **100 столбцов** и **200 000 ячеек данных**. Первая строка с заголовками не входит в число строк и ячеек данных. При превышении любого лимита редактор сообщает об ошибке и не обрезает таблицу.
- В разделе **Данные → Сопоставление полей** списки X и Y соответствуют горизонтальной и вертикальной осям диаграммы. Во всех брусковых диаграммах и горизонтальной леденцовой по X идут значения, по Y — категории. Во всех столбчатых диаграммах и вертикальной леденцовой по X идут категории, по Y — значения. Для точечной диаграммы можно выбрать подпись точки и поменять оси местами.
- В JSON проекта и заданиях генератора для обеих ориентаций столбчатых и леденцовых диаграмм сохраняется прежний формат. В `fields.x` указывайте категорию, в `fields.y` — значение, в том числе для `barhSimple`, `barh`, `barhStack`, `barhStackNorm` и `lollipopH`.
- В поле **Пропуски в линии** можно разрывать линию на пустых ячейках или соединять соседние точки. Числовой ноль остаётся точкой на графике.

### Диаграммы

В разделе **Диаграммы** над списком типов нажмите **Помощь с выбором**. Выберите карточку, которая ближе всего к структуре вашей таблицы. Сверьтесь с примером и укажите, на какой вопрос должна ответить диаграмма. Например, если у вас есть план и факт, наложенные полосы покажут выполнение плана, а гантельная диаграмма поможет найти самый большой разрыв.

На схемах нет чисел и дат. В примерах таблиц приведены условные значения, даты и время показаны в формате проекта. Подсказки объясняют, как читать график и какие столбцы подготовить. Нажмите на подходящую диаграмму, затем проверьте **Данные → Сопоставление полей**. Если в системе включено уменьшение движения, мастер работает без анимации.

Кнопка **Все диаграммы** открывает галерею. Выберите задачу в фильтре, чтобы увидеть подходящие варианты и подсказку о различиях между ними. Когда фильтр в фокусе, переключайте задачи стрелками на клавиатуре. Кнопка **Назад** возвращает к предыдущему шагу. Нажмите **Esc**, чтобы закрыть окно без изменений. Уже сделанный выбор можно отменить через **Ctrl+Z** или **⌘Z** на Mac. При разработке помощника использованы идеи [Data Viz Project](https://datavizproject.com/) и [FT Visual Vocabulary](https://ft-interactive.github.io/visual-vocabulary/). Все схемы рисуются прямо в браузере без обращения к внешним сайтам.

В режиме **Информационный дизайнер** в списке **Диаграммы → Примеры** доступны **«Звёздные войны 1–3»**, **«Игра престолов 1–5»**, **«Инфляция в России»**, **«Торговый дефицит США»** и **«Ларри Эллисон»**. Примеры «Игры престолов» показывают рейтинг эпизодов, число голосов, связь между этими показателями, рейтинги по датам выхода и по сезонам. При запуске открываются **«Звёздные войны 1»**.

| Код | Диаграмма |
|-----|-----------|
| `barSimple` / `barhSimple` | Столбчатая / брусковая |
| `bar` / `barh` | Столбчатая с группировкой / брусковая с группировкой |
| `barStack` / `barhStack` | С накоплением |
| `barStackNorm` / `barhStackNorm` | Нормированная (100%) |
| `bullet` / `bulletH` | Столбчатая / брусковая с наложением (Bullet) |
| `dumbbell` / `dumbbellH` | Гантельная, вертикальная / горизонтальная |
| `lollipop` / `lollipopH` | Леденцовая, вертикальная / горизонтальная |
| `line` | Линейный график |
| `lineStepBefore` / `lineStepAfter` | Ступенчатый (ступень до / после значения) |
| `area` | Площадная с накоплением |
| `point` | Точечная |
| `bubble` | Пузырьковая |
| `heatmap` | Тепловая карта |
| `histogram` | Гистограмма |

### Одно значение на категорию

Для коротких названий или последовательности месяцев выберите **Столбчатая**. Для рейтинга или длинных названий подойдёт **Брусковая**. В каждом фасете у категории одно значение, поэтому у этих двух типов скрыты поле **Ряд / серия (цвет)** и палитра рядов.

Сравните оба варианта в разделе **Помощь с выбором → Категории → Показать рост и спад**. Попробуйте примеры [изменения числа подписчиков](Examples/21%20Столбчатая/01%20Изменение%20числа%20подписчиков.csv) и [отклонений от плана](Examples/22%20Брусковая/01%20Отклонение%20от%20плана.csv). Отрицательные столбцы направлены вниз, бруски — влево. Нулевые значения не подсвечиваются.

### Подсветка отрицательных значений

У типов **Столбчатая**, **Брусковая** и обеих леденцовых диаграмм общие настройки в разделе **Заливка и палитра**. В шаблоне **Стандартный** включён переключатель **Подсвечивать отрицательные значения**. **Цвет элементов** — бирюзовый `#129A96`, **Цвет отрицательных значений** — кораллово-красный `#E05250`.

В леденцовой диаграмме головка и ножка меняют цвет вместе. Откройте пример [«Изменение спроса»](Examples/11%20Леденцовая%20горизонтальная/02%20Изменение%20спроса.csv) и выберите **Отдел** в поле **Ряд / серия (цвет)**. Подсветка заменит цвет отдела только у значений ниже нуля. Ноль и положительные значения сохранят цвет отдела. Если отключить подсветку, все значения получат цвет своего ряда, а без рядов — основной цвет.

### Форма головки леденцовой диаграммы

По умолчанию на конце каждой ножки стоит круг. Выберите **Формы → Форма головки → Штрих**. Середина штриха совпадает с концом ножки. У вертикальной диаграммы штрихи горизонтальные, у горизонтальной — вертикальные.

Толщину задайте в пикселях, ширину — в пикселях или процентах. Ширина 100% равна шагу категории. При группировке за 100% берётся ширина, отведённая одному ряду внутри категории. Настройки штрихов у леденцовой и точечной диаграмм независимы.

### Гистограммы

В разделе **Диаграммы** выберите **Гистограмма** или откройте **Помощь с выбором → Наблюдения → Распределение**. В разделе **Данные → Сопоставление полей** выберите один числовой столбец. Каждая строка представляет одно наблюдение. Если в таблице уже посчитаны частоты по категориям, выберите столбчатую диаграмму.

- **По количеству** делит диапазон от минимума до максимума на равные части. По умолчанию их 10. Для одинаковых значений строится один интервал.
- **По ширине** располагает границы на числах, кратных заданному шагу.
- **Вручную** позволяет отредактировать текущие границы. Введите числа по возрастанию через точку с запятой или с новой строки, например `0; 15; 30; 60; 90`. Для интервалов разной ширины можно включить **Учитывать ширину при расчёте высоты**. Тогда высота равна числу наблюдений, делённому на ширину интервала.

Максимум — 500 интервалов. Каждый включает левую границу, последний включает обе. Панель показывает, сколько значений пропущено, сколько вышло за границы. Фасеты используют общие интервалы. В разделе **Формы → Зазор между столбиками** по умолчанию задан **1 px**. При **0 px** столбцы соприкасаются. В процентах зазор рассчитывается от ширины каждого интервала.

### Сравнение двух рядов

В разделе **Диаграммы** выберите диаграмму с наложением или гантельную диаграмму. В разделе **Данные → Сопоставление полей** укажите, где находятся ряды.

- **В одном столбце**. Для таблицы «Отдел, Год, Продажи» укажите «Отдел» как категорию, «Продажи» как значение и «Год» как столбец с названиями рядов. Выберите два года.
- **В отдельных столбцах**. Для таблицы «Отдел, План, Факт» укажите «Отдел» как категорию, а в списках рядов выберите «План» и «Факт».

Если вариантов ровно два, редактор выбирает оба. Порядок меняет кнопка **Поменять ряды местами**. Шкалы, статистика и легенда учитывают только выбранную пару. Таблица сохраняется целиком. В каждой категории внутри фасета допустимо одно число на ряд. При пропуске видна оставшаяся фигура без соединителя, при повторе редактор указывает проблемную категорию.

В разделе **Заливка и палитра** выберите цветовую схему или **Свои цвета**. Непрозрачность каждой фигуры задаётся отдельно. Геометрия настраивается в разделе **Формы**.

- У двух полос независимая ширина в пикселях или процентах от шага категории. По умолчанию ширина составляет 60% и 30%. Узкая полоса всегда сверху. При обмене рядов каждая полоса сохраняет оформление.
- У гантельной диаграммы в блоках **Первый ряд** и **Второй ряд** есть отдельные списки **Форма точки**. По умолчанию в обоих выбран **Круг**. Чтобы заменить круг на одном или обоих концах соединителя, выберите **Штрих** в нужном списке.

Для каждого круга задайте диаметр в пикселях. Для каждого штриха задайте толщину в пикселях и ширину в пикселях или процентах от шага категории. Штрих параллелен оси категорий. У вертикальной гантельной диаграммы он горизонтальный, у горизонтальной — вертикальный.

Если точки совпадают, вторая рисуется поверх первой. При обмене рядов цвет остаётся у своего ряда. Для соединителя можно выбрать цвет первого или второго ряда, большего или меньшего значения в каждой паре либо свой цвет. Толщина и непрозрачность линии задаются отдельно.

### Форма точки

По умолчанию на точечной диаграмме значения отмечены кругами. Выберите **Формы → Форма точки → Штрих**, чтобы отмечать их короткими линиями. Штрих параллелен оси категорий и перпендикулярен оси значений. Если категории на оси X, штрих горизонтальный, если на оси Y — вертикальный.

Толщину задайте в пикселях, ширину — в пикселях или процентах от шага категории. Например, при шаге 40 px ширина 60% даст штрих длиной 24 px. Если обе оси числовые, штрихи идут вдоль X, а после включения **Поменять оси X и Y** — вдоль Y. В этом случае 100% — длина соответствующей оси, делённая на число уникальных значений на ней.

### Легенда

Откройте раздел **Легенда** справа и включите **Показывать легенду**. У пузырьковой диаграммы есть два отдельных переключателя **Легенда цветов** и **Легенда размеров**.

В поле **Маркер в легенде** выберите круг, квадрат или горизонтальную линию для обозначения цвета ряда. Для диаграмм с наложением и гантельных диаграмм редактор подбирает символы автоматически.

- **Высота маркера** задаёт диаметр круга или сторону квадрата в пикселях (по умолчанию 8 px). Для варианта **Линия** отдельно задаются **Длина** и **Толщина** (по умолчанию 24 и 2 px).
- **Между элементами** задаёт расстояние между соседними парами «маркер и подпись» в одной строке. По умолчанию это 15 px. Чтобы убрать зазор, введите 0.
- **Подпись у маркера** позволяет выровнять текст по верхнему краю, центру (по умолчанию) или нижнему краю маркера.

У шкалы размеров пузырьков и градиента тепловой карты свои настройки. При открытии старого проекта редактор пересчитает сохранённые размеры маркеров в пиксели.

У полей **Заголовок легенды** и **Заголовок шкалы размеров** есть свои переключатели. Можно ввести свой текст или скрыть любой заголовок, сохранив подписи. Нажмите **↺ Вернуть имя столбца** рядом с нужным полем, чтобы вернуть название из таблицы. Второй заголовок при этом не изменится.

| Легенда | Что появится после сброса |
|---|---|
| Цвета рядов | Имя столбца, выбранного в поле **Ряд / серия (цвет)** |
| Градиент тепловой карты | Имя столбца **Значение (цвет)** |
| Диаграмма с наложением или гантельная с рядами в отдельных столбцах | Имена обоих столбцов в выбранном порядке, например `План / Факт` |
| Размеры пузырьков | Имя столбца **Размер (площадь круга)** |

В разделе **Надписи → Заголовок легенды** выберите общий шрифт и цвет для обоих заголовков. В **Надписи → Текст легенды** настройте подписи обеих легенд, включая минимум и максимум шкалы размеров.

Для тепловой карты откройте **Легенда → Легенда шкалы**. В поле **Ширина градиента** укажите ширину цветной полосы в пикселях. В списке **Крайние значения шкалы** выберите, где показать минимум и максимум. Доступны варианты **Под шкалой** (по умолчанию), **Над шкалой** и **По бокам**. Цвета и точки перехода настраиваются в разделе **Цветовая шкала**.

Чтобы изменить запись минимума и максимума, в режиме **Дата-журналист** или **Информационный дизайнер** откройте **Числовой формат** в правой панели. В списке **Настроить** выберите **Легенда градиента** или **Шкала размеров пузырьков**. Например, можно добавить суффикс ` °C` к обоим концам градиента, а в ячейках тепловой карты оставить только числа.

У пузырьковой диаграммы в разделе **Легенда** есть свой список **Крайние значения шкалы** для шкалы размеров. Выбор сохраняется отдельно для каждого типа диаграммы. Если между боковыми подписями для шкалы остаётся меньше 40 px, подписи временно перемещаются вниз.

### Размер пузырьков

Выберите **Пузырьковая** и укажите числовой столбец **Размер (площадь круга)**. Площадь круга пропорциональна значению. Строки с пропусками координат, пустым, нулевым или отрицательным размером редактор пропустит с предупреждением. У всех фасетов общая шкала размеров.

Круги располагаются в ряд от маленького к большому. Подписаны только минимум и максимум. В разделе **Легенда → Число кругов в легенде** можно выбрать от 2 до 12 кругов. По умолчанию их пять. При одинаковых значениях показывается один круг. Максимальный диаметр задаётся в разделе **Формы**. Если места мало, редактор уменьшает круги на графике и в легенде в одинаковой пропорции.

Когда включены обе легенды, в разделе **Легенда → Расположение легенд** можно поставить их **Друг над другом** или **Горизонтально**. В первом случае сверху будут цвета, во втором — слева. В поле **Между легендами, px** задайте расстояние по вертикали или горизонтали. По умолчанию оно равно **20 px**. Чтобы убрать отступ, укажите **0**. При открытии проекта редактор сохраняет заданный в нём интервал. Если ширины не хватает, редактор временно расположит легенды друг над другом. Когда видна одна легенда, дополнительного отступа нет.

### Ячейки тепловой карты

Выберите **Тепловая карта** и откройте раздел **Формы**. Поле **Зазор между ячейками, px** задаёт расстояние между соседними ячейками по горизонтали и вертикали. В поле **Радиус скругления, px** укажите, насколько скруглить углы каждой ячейки. По умолчанию оба значения равны **0 px**. Ячейки соприкасаются, углы прямые. Радиус не может превышать половину меньшей стороны ячейки.

### Фасеты

В разделе **Данные → Сопоставление полей → Фасетирование** выберите режим. Для одного поля задайте количество столбцов и выравнивание последнего ряда в разделе **Фасеты** справа. Для двух полей выберите столбцы и строки матрицы. Порядок задаётся первым появлением значений в таблице. Для отсутствующих сочетаний сохраняются пустые фасеты с осями и сеткой.

Шкалы по умолчанию общие. Для каждой оси можно выбрать индивидуальный диапазон, задать расположение заголовка и подписей делений. В разделе **Текст** укажите формат, например `Сезон {value}`, или переименуйте отдельные фасеты. Оформление задаётся в **Надписи → Заголовок фасета** и **Отступы текстов**. Если места для графиков не осталось, увеличьте документ или уменьшите интервалы.

Для каждой оси можно выбрать **Подписи делений → По внешнему краю**. Vizdata поровну распределит освободившееся место между графиками и сохранит заданные интервалы. Если последний ряд неполный, у графиков над пустыми местами останутся нижние подписи. Заголовки фасетов выравниваются и переносятся по ширине области построения без учёта оси Y и её подписей.

### Макет документа
- Вводите только число. Обозначение `px` отображается после него внутри поля. Если рядом с единицей есть стрелка, нажмите на неё, чтобы выбрать `px` или `%`.
- Задайте ширину и высоту файла в пикселях и настройте поля диаграммы. Раздел **Внутренние границы** задаёт дополнительные отступы от краёв области построения. Для заголовка, легенды, комментария и футера есть отдельный раздел **Отступы текстов**.
- Заливка и рамка зоны построения; фон холста за фреймом (только предпросмотр, в экспорт не попадает); модульная сетка документа с настраиваемым шагом.
- Заголовок, подзаголовок, заголовки осей, комментарий и футер можно выровнять по отдельности. У обоих заголовков легенд общее выравнивание.

### Типографика
- Чтобы подключить шрифты `.woff`, `.woff2`, `.ttf` или `.otf` на время работы, в режиме **Информационный дизайнер** выберите **Локальные шрифты → Другая папка…**. Для автоматической загрузки при запуске [обновите манифест](#как-добавить-шрифты-и-шаблоны) папки `Fonts/`.
- Один шрифт и один цвет сразу для всех надписей — либо индивидуальные шрифт, кегль, насыщенность, курсив, цвет и интерлиньяж для каждого блока.
- В интерфейсе используется PT Root UI. Если у выбранного шрифта диаграммы нет нужного начертания, соответствующая кнопка **Ж** или **К** становится серой и неактивной.
- **Экспорт → Встраивать шрифты в SVG** по умолчанию включено для шрифтов из комплекта редактора и выбранной папки. Отключите встраивание, чтобы уменьшить файл. Текст останется редактируемым, названия шрифтов сохранятся. Для точного отображения установите те же шрифты на компьютере, где открываете SVG. Браузер запоминает выбор. Предпросмотр и экспорт PNG не меняются.
- **Экспорт → Упростить SVG** по умолчанию выключено. Включите эту настройку, если при импорте в графический редактор диаграмма сдвигается или сетка теряет прозрачность. В файле будет один общий холст, а каждую строку текста можно будет редактировать отдельно. Встраивание шрифтов временно отключается. Когда вы выключите упрощение, прежняя настройка восстановится.

#### Правила типографа

В разделе **Текст → Типограф** нажмите **Изменить локаль** или выберите **Данные → Локаль данных**. В режимах **Дата-журналист** и **Информационный дизайнер** эта же локаль доступна в разделе **Числовой формат**. Сброс настроек «Типографа» сохраняет выбранную локаль.

Язык интерфейса определяет названия настроек, локаль данных — правила и примеры. Для английской локали США можно привязать артикли к следующему слову. Инициалы разделяются пробелами (`J. R. R. Tolkien`), знак валюты ставится перед суммой (`$12,500.50`). Для русской локали доступны правила для частиц, инициалы пишутся слитно (`А.С. Пушкин`), знак валюты ставится после суммы (`12 500,50 ₽`). Кавычки по умолчанию зависят от локали. Можно выбрать определение по языку текста или задать вид кавычек вручную.

- **Разделители чисел.** Для чисел с единицами измерения, процентов и денежных сумм действуют настройки подписей значений. Заголовки осей используют разделители соответствующих осей. Оформление сумм включается отдельно. Точность и валюта сохраняются, пересчёта по курсу нет.
- **Применить к текстам** исправляет заголовок, подзаголовок, комментарий, нижние подписи, заданные вручную заголовки осей и легенд, форматы заголовков фасетов. Все замены отменяются одним действием. Браузер запоминает настройки локально. Смена локали обновляет примеры. Тексты меняются только по кнопке. Данные таблицы и автоматические названия полей сохраняются.
- **Неразрывные пробелы.** Можно отдельно включить привязку предлогов, союзов и междометий к следующему слову. Если после междометия стоит запятая, пробел ставится после неё. В полях и файле проекта редактор записывает такие пробелы как `{nbsp}`, например `Увы,{nbsp}в{nbsp}мае`. На диаграмме, в PNG и SVG остаётся пробел.

#### Ёфикатор

При русской локали данных выберите **Текст → Типограф → Ёфикатор**. При первом нажатии загрузятся локальные [словари eyo-kernel 4.1.3](https://github.com/e2yo/eyo-kernel) ([лицензия MIT](js/yo-dictionary.js)). Редактор автоматически восстановит «ё» в однозначных случаях. Слова вне словаря останутся без изменений.

Спорные слова появляются по одному. В предложении подсвечен вариант с «ё». Нажмите **Да, заменить** или **Нет, оставить «е»**. Стрелка возвращает к предыдущему слову. После последнего ответа все правки применяются вместе. Крестик и **Esc** закрывают окно без изменений, включая автоматические замены. Все правки можно отменить одним действием.

### Оси и формы

О том, как разместить засечки, сетку и опорные линии, читайте в разделе [Разбиение осей](#разбиение-осей).

- В разделе **Ось X** или **Ось Y** выберите **Расположение → С обеих сторон**, чтобы повторить ось на противоположных краях области построения. **Убрать ось** скрывает линию, засечки, подписи и заголовок. Сетка и опорные линии настраиваются отдельно.
- В разделе **Заголовок оси → Выравнивание** выберите положение заголовка. Для оси X доступны варианты слева, по центру и справа, для оси Y — сверху, по центру и снизу. Эти настройки действуют и для общих заголовков осей в фасетах.
- Расположение оси, линия оси, засечки, подписи засечек (отступ, пропуск категорий, временные отрезки и опорная дата, числовой шаг, ориентация), сетка, ручной диапазон мин/макс, отступ заголовка оси.
- Задайте зазор между столбиками в процентах или пикселях либо укажите фиксированную ширину. Здесь же можно настроить толщину линий, размер точек, прозрачность области, ножку и головку «леденца».
- В разделе **Формы** цвет, толщина и прозрачность обводки настраиваются отдельно от заливки. Если в старом проекте прозрачность обводки не задана, используется 100 %.
- Для точечных диаграмм можно настроить проекции точек на оси X и Y. При запуске редактор берёт цвет каждой проекции из шаблона по умолчанию. При загрузке проекта сохраняются его цвета.
- Разделы **Концевые маркеры** и **Концевые подписи** доступны для линейного графика, обоих ступенчатых графиков и площадной диаграммы с накоплением. При выборе другого типа разделы скрываются, а настройки сохраняются.

#### Разбиение осей

Категориальная ось по умолчанию показывает все значения. Укажите 1 в поле **Пропускать подписей**, чтобы показать каждое второе значение. Столбчатые, брусковые, леденцовые диаграммы и тепловые карты сохраняют равномерные интервалы между категориями, включая числа и даты.

Временная ось по умолчанию делится на пять отрезков (шесть отметок) с опорой на последнюю дату. Можно выбрать первую дату и другое число отрезков. Для дат без времени шаг округляется вверх до целых дней, свободная граница шкалы расширяется.

Для большинства числовых осей редактор автоматически выбирает пять отрезков. У гистограммы отметки X привязаны к границам интервалов. При малых частотах на оси Y может быть меньше пяти отрезков.

Для обычной числовой оси редактор умножает один из коэффициентов (`1`, `1,5`, `2`, `2,5`, `3`, `4`, `5`, `6`, `8`, `10`) на степень десяти и выбирает целый шаг. Возможны, например, шаги 15, 150 и 1500 или 60, 600 и 6000. Автоматические границы кратны шагу и охватывают все данные. При отсчёте от нуля максимум 290 даёт шкалу 0–300 с шагом 60, максимум 101 — шкалу 0–125 с шагом 25, а максимум 1002 — шкалу 0–1250 с шагом 250.

Вручную можно задать и дробный шаг. Чтобы вернуться к автоматическому расчёту, очистите поле шага. Ручные границы имеют приоритет. На нормированных диаграммах шаг указывается в процентных пунктах.

Для каждой оси цвет и прозрачность линии задаются в подразделе **Линия оси**,
а для засечек — в **Засечки и подписи → Цвет засечек**. При открытии старого
проекта засечки сохраняют цвет и прозрачность линии. Дальше их можно менять независимо.

В подразделе **Засечки и подписи** каждой оси собраны настройки отметок,
видимости подписей, отступа и ориентации. Шрифт и цвет подписей задаются
в разделе **Надписи**. В поле **Выравнивание подписей** по умолчанию выбрано
**Авто**. Для каждой оси можно выбрать **По левому краю**, **По центру** или
**По правому краю**. На оси Y горизонтальные подписи выравниваются в колонке
по ширине самой длинной видимой подписи. На оси X каждая подпись выравнивается
относительно своей засечки. Настройки действуют и в фасетах.

Вид дат и времени на осях можно изменить в разделе [Формат даты и времени](#формат-даты-и-времени).
Перезагрузка CSV сохраняет видимость заголовка оси и подписей засечек.
Кнопка **Вернуть имена столбцов** подставляет в заголовки имена столбцов,
которые сейчас показаны на осях X и Y.
При переходе на горизонтальную диаграмму и обратно заголовки X и Y меняются
местами вместе с данными. Введённый текст сохраняется.

#### Сетка и ручные отметки

В подразделе **Сетка** можно настроить каждую ось отдельно, в том числе в фасетах.
В поле **Положение линий** по умолчанию выбрано **По засечкам**. В режиме
**Между засечками** линия проходит посередине между каждой парой соседних засечек.
В поле **Протяжённость линий** по умолчанию выбрано **В области построения**.
Выберите **До внешнего края подписей**, чтобы продлить горизонтальные линии
через колонку подписей оси Y или вертикальные через ряд подписей оси X.
Если подписи скрыты, линии заканчиваются на границе области построения.

Включите параметр **Непрерывная сетка в фасетах** на оси Y, чтобы соединить горизонтальные
линии между столбцами, или на оси X, чтобы соединить вертикальные линии между
рядами. Соединяются только совпадающие по положению линии соседних фасетов.
Сетка оставляет место для заголовков. По умолчанию переключатель выключен.
На диаграммы без фасетов он не влияет.

Поле **Ручные отметки** задаёт позиции засечек и подписей, по которым строится сетка.
Числа и даты разделяйте новой строкой или точкой с запятой, например `0; 12,5; 25`.
Для ряда дат с шагом используйте `01.12.2026 .. 31.12.2026 / 7d` в русской локали
или `12/01/2026 .. 12/31/2026 / 7d` в английской (США). Даты в полях **Начало шкалы**
и **Конец шкалы** можно записать в выбранной локали или в формате ISO.
Время без указанного часового пояса считается UTC.

#### Опорные линии

В подразделе **Опорные линии** можно включить минимум, максимум, среднее, медиану
и ноль. Цвет и прозрачность линий, видимость и положение подписей
задаются отдельно для X и Y. Для вертикальных линий укажите сторону и высоту
подписи. Для горизонтальных выберите конец линии и положение относительно
него. Шрифт и цвет подписей линий настраиваются отдельно для каждой оси
в разделе **Надписи**.
Все подписи используют выбранное положение относительно своих линий, поэтому
при близких значениях текст может перекрываться.
У нулевой линии подпись `0`. На временной оси доступны
четыре статистики. На диаграммах с накоплением 100% статистики рассчитываются
по долям сегментов. Линии рисуются в пределах видимого диапазона оси.
На числовой оси кнопка **Добавить опорную линию** создаёт линию на заданном
значении. При пустой подписи выводится число в формате оси. На нормированных
диаграммах вводите значения в процентных пунктах. Автоматический диапазон
числовой оси расширяется до добавленных линий.
При переходе на горизонтальную диаграмму и обратно опорные линии переходят
вместе с осью значений, сохраняя значения, подписи и их оформление.

### Числовой формат

Раздел **Числовой формат** доступен в правой панели в режимах **Дата-журналист** и **Информационный дизайнер**. У дизайнера он находится сразу под разделом **Надписи**. В режиме **Автор** раздел скрыт, числа автоматически оформляются по локали данных. При возврате к любой из двух других ролей снова действуют сохранённые настройки.

1. В списке **Настроить** выберите **Общий формат**. Выберите готовый вариант или **Свой формат**. При необходимости заполните поля **Префикс** и **Суффикс** с нужными пробелами. Формат применяется к числам. Даты, текст и названия рядов сохраняют свой вид.
2. Для исключения выберите элемент и измените его формат. Список зависит от вида диаграммы и данных. Засечки доступны для осей с числами. **Легенда градиента** появляется у тепловой карты, **Шкала размеров пузырьков** у пузырьковой диаграммы, **Концевые значения** у линейных, ступенчатых и площадных графиков. Индивидуальные настройки сохраняются при смене диаграммы.
3. Чтобы элемент снова следовал общим настройкам, нажмите **Вернуть общий формат**.

Подраздел **Разделители** относится к общему формату или к элементу, выбранному в списке **Настроить**. По умолчанию оба знака зависят от локали данных. Видны только поля, которые используются в выбранном формате. Чтобы записать год как `2026`, в списке форматов выберите **Целое число без разделителей**.

| Формат записи | Пример для России | Поля в подразделе «Разделители» |
|---|---|---|
| Целое число без разделителей | `2026` | Подраздел скрыт |
| Целое число с разделителем | `12 345` | Разделитель разрядов |
| Один знак после запятой | `12 345,6` | Разделитель разрядов и Дробная часть |
| Проценты с одним десятичным знаком | `12,5%` | Дробная часть |

В режиме **Свой формат** введите [формат D3](https://d3js.org/d3-format). В записи `,.2f` запятая включает группировку разрядов, а `.2f` задаёт два знака после запятой. Код одинаков для всех локалей, примеры меняются вместе с локалью данных. С автоматическими разделителями результат для России — `12 345,67`, для США — `12,345.67`. Запись `.1%` покажет долю 0,125 как `12,5%`. Если в таблице уже записано 12,5, укажите `%` в поле **Суффикс**, чтобы сохранить само число.

#### Числа и даты

В разделе **Числовой формат → Разделители** для группировки разрядов можно выбрать обычный, неразрывный или узкий неразрывный пробел, запятую или точку. Для дробной части доступны запятая и точка. Режим **Авто** следует настройке **Данные → Локаль данных**. Например, 8 декабря 2026 года в английской локали США отображается как `12/08/2026`, в русской — как `08.12.2026`.

Локаль определяет начальные настройки импорта. При первом запуске она соответствует языку интерфейса. Её можно менять отдельно. Проект сохраняет локаль и формат исходных данных независимо друг от друга.

Числовые категории столбчатых, брусковых и леденцовых диаграмм размещаются равномерно в порядке данных. Настройки зазоров работают и для годов. У линейных, площадных и точечных диаграмм числовые координаты сохраняют непрерывную шкалу.

### Формат даты и времени

В режиме **Дата-журналист** или **Информационный дизайнер** откройте **Формат даты и времени** в правой панели сразу под разделом **Числовой формат**. Раздел появляется, только если на оси X или Y есть даты или время, в том числе в подписях категорий.

Для каждой подходящей оси выберите готовый вариант или **Свой формат**. Например, `%-d %b %Y` выводит день, сокращённое название месяца и год, а `%H:%M` — часы и минуты. Проект сохраняет формат каждой оси. В режиме **Автор** раздел скрыт, даты и время автоматически оформляются по локали данных. При возврате в режим **Дата-журналист** или **Информационный дизайнер** снова действуют сохранённые форматы.

Время без даты остаётся категорией. Для такой оси доступны только форматы времени. Выберите автоматическую запись, часы и минуты (`14:30`), часы, минуты и секунды (`14:30:15`), 12-часовую запись с AM/PM (`2:30 PM`) или свой формат. Редактор не добавляет календарную дату.

### Подписи значений
- Положение для столбиков (у вершины снаружи/внутри, по центру, у основания), сдвиги в пикселях, маркер с необязательной обводкой.
- Для одного ряда в разделе **Концевые подписи** можно задать свой текст ряда или значения отдельно для каждого включённого конца. Пустое поле возвращает автоматический текст. У линии без отдельного поля ряда используется имя столбца значений. Для нескольких рядов меняйте имена и значения в исходной таблице.
- Для точечной: имя, ряд, X и Y отдельными строками, каждая со своим оформлением.

### Цвет
- Выберите цветовую схему Vega или задайте свой цвет для каждого ряда. Палитра рядов по умолчанию — Observable 10.
- При 0 % элемент полностью прозрачен, при 100 % полностью непрозрачен. В JSON-файлах проектов и шаблонов эти значения хранятся в диапазоне от 0 до 1.
- Для тепловой карты в разделе **Цветовая шкала** выберите готовую схему или задайте свои точки перехода от минимума до максимума данных. Ширину градиента и положение крайних значений настройте в разделе **[Легенда](#легенда) → Легенда шкалы**.
- Размер [маркеров легенды](#легенда) задаётся в пикселях макета. При экспорте PNG маркер увеличивается вместе со всей диаграммой. Круг диаметром 8 px при экспорте 2× будет иметь диаметр 16 px, при 4× — 32 px.

### Шаблоны, экспорт, обмен
- Встроенные шаблоны оформления («Стандартный», «Гротеск», «Антиква») и JSON-файлы из `templates/` (Golos, Public Types). Выбор шаблона и сброс оформления доступны всем. Дата-журналист и информационный дизайнер могут импортировать шаблоны. Сохранить новый шаблон может только информационный дизайнер.
- Для правки текста в графическом редакторе включите **Упростить SVG**. В этом режиме шрифты нужно установить отдельно. Для передачи SVG со шрифтами выключите упрощение и оставьте включённым **Встраивать шрифты в SVG**.
- Браузер запоминает язык и состояние панелей. После перезагрузки снова выберите внешнюю папку со шрифтами. Шрифты из `Fonts/` подключаются автоматически по манифесту.

### Какой JSON выбрать

| Задача | Что сохранить | Где открыть |
| --- | --- | --- |
| Вернуться к диаграмме с данными и настройками | **Проект → Сохранить** | **Проект → Загрузить** |
| Использовать оформление для других данных | **Шаблон оформления → Сохранить** | **Шаблон оформления → Импорт…** на правой панели |
| Повторить экспорт из командной строки | [Задание `job.json` (нужен интернет)](https://github.com/datavizru/datavizru.github.io/blob/main/skills/vizdata/README.md#jobjson-ru) | Передайте задание генератору. Добавьте `outputs.project`, чтобы получить файл для команды **Проект → Загрузить**. |

## Обучение и практика

Ссылка **Справка** в шапке открывает руководство в новой вкладке. Ссылки в панелях ведут к описанию раздела и выбранной диаграммы. Нажмите на логотип Vizdata в справке, чтобы открыть редактор на языке справки. Перед скачиванием PDF выберите **RUS** или **ENG**. Для чтения без интернета сохраните папку `help/` рядом с `index.html` и остальными файлами редактора.

- [Обучение](help/index.html#ru/learn) включает десять уроков курса «Визуализация данных для медиа» по книге [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/introduction.html) [Клауса О. Вильке](https://clauswilke.com/).
- В [практикуме с ответами](help/index.html#ru/practice) шесть заданий. В папке [CSV/practice/](CSV/practice/) имена таблиц на русском языке начинаются с `ru-`.
- В [тесте «Срочно в номер!»](help/index.html#ru/quiz) сравните десять пар диаграмм. Первый вопрос приносит 1 балл, каждый следующий — на 2 балла больше, последний — 19. Всего можно набрать 100 баллов. Точность показывает долю верных ответов. Кнопка **Пройти ещё раз** сбрасывает результат.

Тест и создание сертификата работают без интернета. Счётчики существуют только в памяти открытой страницы. Имя и фамилия нужны только для PDF. После его создания оба поля очищаются. Справка не отправляет результаты на сервер. Скачанный сертификат содержит введённое имя и результат.

## Структура репозитория

[Исходный код на GitHub](https://github.com/datavizru/datavizru.github.io) · [Обновление справки](#обновление-справки)

| Путь | Назначение |
| --- | --- |
| [index.html](index.html), [i18n.js](i18n.js), `css/` | Страница, перевод, стили редактора и подсказок |
| `js/editor.js`, `js/facets.js`, `js/histogram.js` | Состояние и отрисовка диаграмм, фасеты и интервалы гистограмм |
| `js/csv.js`, `js/csv-editor.js` | Загрузка, редактирование и преобразование таблиц |
| `js/chart-guide.js`, `js/chart-guide-art.js` | Подбор диаграммы и схемы для сравнения |
| `js/project-history.js`, `js/canvas-view.js`, `js/export.js` | История изменений, управление холстом и экспорт |
| [Examples](Examples/README.md#русский), [CSV](CSV/), [Практикум](CSV/practice/) | 50 таблиц в 22 пронумерованных папках, 9 отдельных примеров, 5 таблиц в `CSV/` и 12 таблиц практикума (по 6 на каждом языке) |
| [Tasks](Tasks/readme.md#русский), [проекты](Tasks/projects/) | 17 пар ТЗ в DOCX и таблиц CSV, 3 редактируемых проекта |
| [templates](templates/), [Fonts](Fonts/), `assets/`, `vendor/` | Шаблоны, [локальные шрифты](Fonts/README.txt), встроенные шрифты и библиотеки Vega |
| [design-system](design-system/README.md#русский), [infographics](infographics/) | Исходники FigCraft и ранее созданная инфографика |
| [tests](tests/) | Тесты Node.js и проверка экспорта в браузере |

## Как добавить шрифты и шаблоны

<!-- maintainer-ru -->
Выполняйте команды из папки с [index.html](index.html). Скрипты перезаписывают манифесты. Сохраните ручные настройки перед обновлением.

```sh
node gen-fonts-manifest.mjs       # после изменения файлов в Fonts/
node gen-templates-manifest.mjs   # после изменения JSON в templates/
```

Вместо Node.js можно запустить `gen-fonts-manifest.py` и `gen-templates-manifest.py` через Python 3. После обновления перезагрузите страницу сочетанием **Ctrl+Shift+R** или **⌘Shift+R**. Чтобы выбрать шаблон при сбросе оформления, добавьте `"default": true` в корень одного JSON-шаблона и обновите манифест.

Для обновления примеров используйте Node.js 22 или новее.

| Команда | Какие файлы изменятся |
| --- | --- |
| `node gen-starter-project.mjs` | Пересобирает `Examples/star-wars-project.js` из `Tasks/projects/star-wars.json` |
| `node gen-examples-csv.mjs` | Перезаписывает девять отдельных CSV в `Examples/`. Пронумерованные папки сохраняются |
| `node gen-tasks-examples.mjs` | Создаёт 30 дополнительных заданий в `Examples/Tasks/`. Может удалить посторонние папки `task-*` внутри неё. Сохраняйте свои решения отдельно |
<!-- /maintainer-ru -->

## Проверки при разработке

1. В папке с `index.html` выполните `node --test`. Подойдёт Node.js 22 или новее. Тесты используют встроенные модули и файлы комплекта.
2. Из той же папки запустите `python -m http.server 8080 --bind 127.0.0.1` (в macOS и Linux — `python3`). Откройте [проверку экспорта](http://127.0.0.1:8080/tests/renderer-check.html) и нажмите **Compare Canvas and SVG exports**. Проверьте совпадение SVG и пикселей PNG, в том числе для парных диаграмм, пузырьков и гистограмм.
3. Если меняли типы диаграмм или экспорт, используйте полную копию репозитория. Генератор находится в `skills/vizdata/` и поставляется отдельно от офлайн-редактора. Выполните [пример задания (нужен интернет)](https://github.com/datavizru/datavizru.github.io/blob/main/skills/vizdata/README.md#jobjson-ru) и откройте полученный проект через **Проект → Загрузить**.

В отчёте сравниваются результаты для предпросмотра в Canvas и SVG. При совпадении `svgEqual` и `simplifiedSvg` равны `true`, а `changedChannels` у обоих PNG равен нулю. Если различаются только отдельные пиксели PNG 4×, повторите проверку в отдельном сеансе Chrome с параметрами `--disable-gpu --disable-accelerated-2d-canvas`. Зафиксируйте расхождения, которые сохранились при программной отрисовке.

Стили находятся в `css/editor.css`, логика редактора — в `js/editor.js`.
`js/csv.js` предоставляет `CsvParser.create({ read, translate })`: редактор передаёт
функцию чтения Vega и переводчик, затем текущие настройки CSV в `parse(text, options)`.
При ошибке чтения Vega парсер использует встроенный обработчик.
Для открытия через `file://` сохраняйте порядок подключения обычных скриптов из `index.html`. Редактор и автономный генератор подключают `export.js` перед `editor.js`. Модуль `canvas-view.js` нужен только редактору.
При правке текста вокруг графика редактор сохраняет представление Vega, пока размер области построения прежний. Правка заголовка оси или перенос текста с изменением высоты графика запускают полную перерисовку.
Пути к шрифтам и шаблонам по-прежнему отсчитываются от `index.html`.

### Как хранится история проекта

Функция [`createProjectHistory`](js/project-history.js) хранит текущее состояние и до 50 предыдущих. Пока пользователь редактирует одно поле, события ввода с интервалом меньше 700 мс объединяются в один шаг. Новая правка после отмены сбрасывает возможность повтора.

После каждой правки редактор просматривает состояния от новых к старым. Для каждого состояния он учитывает по 2 байта на единицу UTF-16 в JSON настроек. При встрече новой версии таблицы добавляет по 2 байта на единицу UTF-16 исходного текста CSV и по 16 байт на ячейку данных. Если соседние состояния используют один массив данных, например при смене цвета, таблица учитывается один раз.

Если очередное состояние увеличивает оценку сверх 64 МиБ, редактор удаляет его и все более старые состояния. Текущее и предыдущее состояния всегда остаются, чтобы можно было отменить последнюю правку. Реальный расход памяти браузера может отличаться от расчёта.

Например, при 200 000 ячеек, длине CSV 1 000 000 и длине настроек 20 000 одна версия занимает по оценке 5 240 000 байт. При последовательной замене данных помещается 12 таких состояний, то есть 11 шагов отмены. Если менять только оформление, помещаются все 50 шагов.

## Технологии

- [Vega 5](https://vega.github.io/vega/), [Vega-Lite 5](https://vega.github.io/vega-lite/) и [Vega-Embed 6](https://github.com/vega/vega-embed) подключаются из `vendor/`.
- Редактор загружает подключаемые шрифты из `assets/webfonts/` по мере использования.
- Ни фреймворка, ни сборщика, ни зависимостей: один HTML-файл и статические ресурсы рядом.

## Лицензия и обратная связь

**[Алексей Новичков](https://novichkovnet.github.io/)** разработал Vizdata с помощью искусственного интеллекта (ИИ).

[MIT License](LICENSE). Версия **0.2.0** (бета).

Источники и лицензии шрифтов перечислены в [assets/webfonts/](assets/webfonts/). Для файлов в `Fonts/` действуют их собственные лицензии.

Issues и pull requests приветствуются: баги импорта CSV, идеи новых типов графиков, улучшения вёрстки документа.

<a id="обновление-справки"></a>
<a id="updating-help"></a>

## Обновление справки / Updating Help

Вопросы и пары SVG с типами диаграмм находятся в `help/quiz-charts.js`, логика теста в `help/quiz.js`, оформление в `help/quiz.css`, генератор сертификатов в `help/quiz-certificate.js`. Поле `topic` ведёт к уроку с нужным приёмом. Оба значения в `types` должны соответствовать меню редактора. Проверки в `tests/learning.test.mjs` перебирают все 1 024 варианта прохождения.

Edit questions and SVG pairs in `help/quiz-charts.js`, scoring and interactions in `help/quiz.js`, styles in `help/quiz.css` and PDF generation in `help/quiz-certificate.js`. Each `topic` links to its lesson and both `types` must match editor menu IDs. The tests in `tests/learning.test.mjs` cover all 1,024 possible answer sequences.

В `help/topics.js` главы связаны по идентификаторам. Правьте обе языковые версии вместе и сохраняйте порядок соответствующих подразделов. В `help/examples.js` лежат учебные данные, проекты и иллюстрации для разных экранов. Для ссылки из панели укажите идентификатор главы в `data-help`. Идентификаторы атласа совпадают со значениями `chartType`.

У десяти пошаговых уроков свои примеры `lesson-01` … `lesson-10`. При изменении урока или главы атласа загрузите CSV примера в новой вкладке редактора, пройдите шаги в шаблоне «Стандартный» и обновите проект и обе иллюстрации для каждого языка в `help/examples.js`. Для фасетов сохраните оба варианта шкалы.

В разделе статьи `sections[i]` задайте `csv: true`, чтобы скачать показанную таблицу. Для отдельных данных укажите в `csv` массив строк с заголовками или идентификатор примера. Поле `sample` с идентификатором примера добавляет и CSV, и редактируемый проект. Генератор вкладывает в PDF те же CSV, что и в справке. При повторном использовании файла вложение сохраняется один раз.

Для каждого задания практикума поле `csv` в `help/topics.js` содержит идентификатор примера или таблицу с заголовками. Одна и та же таблица скачивается в справке, лежит в `CSV/practice/` и вложена в PDF. Первые две буквы имени файла обозначают язык, последние две цифры — номер задания.

После правки из папки редактора запустите `node gen-help-pdf.cjs`, затем `node --test`. Генератор обновляет CSV и оба PDF. Ему нужны Node.js, Playwright с Chromium и Python с PyMuPDF. Для установленного Chrome можно задать переменную `CHROME_PATH`, для Python — `PYTHON`. Читателям достаточно браузера.

В публичном репозитории генератор PDF также обновляет `vizdata.zip` в корне сайта. После других изменений редактора запустите из корня репозитория `python scripts/build-vizdata-zip.py`. Перед публикацией проверьте архив командой `python scripts/build-vizdata-zip.py --check`. Ссылки в PDF ведут к этому архиву и к файлам `vizdata/CSV/practice/` в ветке `main`.

Edit both languages together in `help/topics.js`, keeping matching sections in the same order. Examples and chart illustrations live in `help/examples.js`. Each panel’s `data-help` points to a chapter ID. Chart IDs match `chartType`.

The ten step-by-step lessons use their own examples, `lesson-01` through `lesson-10`. When editing a lesson or chart atlas entry, load its CSV in a fresh editor tab, follow the steps with the Default template and update the project and both chart sizes for each language in `help/examples.js`. For small multiples, include both scale settings.

In an article section (`sections[i]`), use `csv: true` to make the displayed table downloadable. For separate data, set `csv` to an array of rows including headers or an example ID. Set `sample` to an example ID to offer both the CSV and the editable project. The PDF generator embeds the same CSV files as Help, once per filename.

Each practice task in `help/topics.js` has a `csv` field containing either an example ID or a table with a header row. The same data is available as a Help download, a file in `CSV/practice/` and a PDF attachment. The filename starts with the language code and ends with the two-digit task number.

From the editor directory run `node gen-help-pdf.cjs` to rebuild the CSV files and both PDFs, then `node --test`. Rebuilding requires Node.js, Playwright with Chromium, and Python with PyMuPDF. Set `CHROME_PATH` or `PYTHON` to choose an installed executable. Readers only need a browser.

In the public repository, the PDF generator also updates `vizdata.zip` at the site root. After other editor changes, run `python scripts/build-vizdata-zip.py` from the repository root. Before publishing, run `python scripts/build-vizdata-zip.py --check`. The PDFs link to this archive and to the `vizdata/CSV/practice/` files on the `main` branch.
