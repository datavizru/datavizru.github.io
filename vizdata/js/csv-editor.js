// Classify each cell independently. Mixed columns still contain numbers and dates.
function previewAlignRight(value, decimal, american){
  return Number.isFinite(CsvParser.normalizeNumber(value, decimal))
    || CsvParser.normalizeDate(value, american) !== null || CsvParser.normalizeTime(value) !== null;
}

// Compare parsed keys, but leave the original cell text intact. Only treat
// a column as numeric or temporal if every nonblank value matches.
function sortedCsvRows(records, rows, column, direction, { decimal, locale }, readCell){
  const entries = [], blanks = [];
  for (const row of rows.slice(1)) {
    const text = String(records[row][column] ?? "").trim();
    if (!text) { blanks.push(row); continue; }
    const cell = readCell?.(text);
    entries.push({ row, text, key: cell ? cell.value : CsvParser.csvNumber(text, decimal), kind: cell?.kind });
  }
  const sign = direction === "asc" ? 1 : -1;
  if (!entries.every(item => Number.isFinite(item.key))) {
    const dates = readCell
      ? entries.every(item => item.kind !== "text" && item.kind === entries[0].kind) && entries.map(item => item.key)
      : CsvParser.temporalColumn(entries.map(item => item.text), CsvParser.americanDates(locale));
    if (!dates) {
      const collator = new Intl.Collator(locale, { numeric: true, sensitivity: "accent" });
      entries.sort((a, b) => sign * collator.compare(a.text, b.text));
    } else {
      // Avoid sorting .123Z after .123456Z when precision varies.
      entries.forEach((item, i) => { item.key = dates[i].replace(/Z$/, ""); });
      entries.sort((a, b) => a.key === b.key ? 0 : a.key < b.key ? -sign : sign);
    }
  } else {
    entries.sort((a, b) => sign * (a.key - b.key));
  }
  return [rows[0], ...entries.map(item => item.row), ...blanks];
}

/* CSV dialog. Only commitCsvTable changes the chart. The draft keeps the raw
 * strings, including duplicate headers, until the user applies the table. */
function createCsvDraft(table, locale = "en-US", decimal = ""){
  // Rows and columns refer to the same cells after sorting, deletion and undo.
  let rows = table.records.map((_, i) => i);
  let columns = Array.from({ length: table.width }, (_, i) => i);
  const history = [], future = [];
  const american = CsvParser.americanDates(locale);
  const formatTemporal = CsvParser.temporalFormatter(locale);
  const displayFormat = CsvParser.sourceFormat(locale);
  const displayDecimal = displayFormat.decimal;
  const temporal = new Map();
  let readCell, readEdit;
  function resetReaders(){
    temporal.clear();
    const format = table.format;
    readCell = format && CsvParser.cellReader(format, displayFormat, formatTemporal);
    // Edited dates can always be stored as ISO. A bare time has to match
    // the selected source clock, even when the user types it in local time.
    const clock12 = format?.clock === "12" && CsvParser.temporalFormatter("en-US");
    readEdit = format && CsvParser.cellReader(displayFormat, format,
      value => clock12 && !value.includes("-") ? clock12(value) : value);
  }
  resetReaders();
  let edited = false;
  // Bulk actions swap grids. Sorting, deletions and cell edits only need indices
  // and the old values. Limit the retained grids even during a long import.
  function remember(step){
    history.push(step);
    let budget = 64 * 1024 * 1024;
    for (let i = history.length - 1; i >= 0; i--) {
      budget -= history[i].bytes || 0;
      if (history.length - i > 50 || (budget < 0 && i < history.length - 1)) {
        history.splice(0, i + 1);
        edited = true;
        break;
      }
    }
  }
  function swap(step){
    if (step.grid) {
      const current = {table, rows, columns};
      ({table, rows, columns} = step.grid);
      step.grid = current;
    } else if ("format" in step) {
      [table.format, step.format] = [step.format, table.format];
    } else if (step.order) {
      const current = {rows, columns};
      ({rows, columns} = step.order);
      step.order = current;
    } else {
      const row = table.records[step.row];
      [row[step.column], step.value] = [step.value, row[step.column]];
    }
    resetReaders();
  }
  const inRange = (indices, min, max) => [...indices].every(i => Number.isInteger(i) && i >= min && i < max);
  function changeOrder(nextRows, nextColumns, context){
    temporal.clear();
    remember({ order: {rows, columns}, context, bytes: 8 * (rows.length + columns.length) });
    future.length = 0;
    rows = nextRows;
    columns = nextColumns;
    return true;
  }
  return {
    get delimiter(){ return table.delimiter; },
    set delimiter(value){ table.delimiter = value; },
    get inputDecimal(){ return table.format?.decimal || decimal || table.sourceDecimal || displayDecimal; },
    get format(){ return table.format ?? CsvParser.sourceFormat(locale, { decimal: this.inputDecimal, clock: "" }); },
    changeFormat(format, context){
      remember({ format: table.format, context });
      future.length = 0;
      table.format = format;
      resetReaders();
    },
    get flat(){ return !!table.matrixFields; },
    get empty(){ return rows.every(r => columns.every(c => (table.records[r][c] ?? "") === "")); },
    get rowCount(){ return rows.length - 1; },
    get width(){ return columns.length; },
    get dirty(){ return edited || this.canUndo; },
    get editedInPlace(){
      const last = history.findLast(step => !("format" in step));
      return edited || !!(last && !last.grid);
    },
    get canUndo(){ return history.length > 0; },
    get canRedo(){ return future.length > 0; },
    get(r, c){ return table.records[rows[r]][columns[c]] ?? ""; },
    cell(r, c){
      const raw = this.get(r, c);
      if (!r) return { text: raw, kind: "text" };
      if (readCell) return readCell(raw);
      // Older projects used a permissive numeric reader and detected dates
      // by column. Preserve their interpretation until a format is chosen.
      if (!temporal.has(c)) {
        const values = rows.slice(1).map(row => table.records[row][columns[c]]);
        temporal.set(c, CsvParser.temporalColumn(values, american));
      }
      const value = temporal.get(c)?.[r - 1];
      const text = value ? formatTemporal(value) : CsvParser.numberText(raw, this.inputDecimal, displayDecimal);
      return { text, kind: previewAlignRight(text, displayDecimal, american) ? "value" : "text" };
    },
    display(r, c){ return this.cell(r, c).text; },
    inputValue(r, value){
      // Cells are edited in the displayed locale, even when the file uses
      // a different decimal separator. Keep the draft in the input format.
      if (+r && readEdit) return readEdit(value).text;
      return +r && this.inputDecimal !== displayDecimal
        ? CsvParser.numberText(value, displayDecimal, this.inputDecimal) : value;
    },
    set(r, c, value, context){
      value = this.inputValue(r, value);
      const previous = this.get(r, c);
      if (previous === value) return;
      temporal.delete(+c);
      table.records[rows[r]][columns[c]] = value;
      future.length = 0;
      if (!context) {
        edited = true;
        return;
      }
      // One focus session is one edit. Native text undo can restore its
      // starting value while the user is still in the textarea.
      const last = history.at(-1);
      if (last?.context === context && last.row === rows[r] && last.column === columns[c]) {
        if (last.value === value) history.pop();
        return;
      }
      remember({row: rows[r], column: columns[c], value: previous, context, bytes: 2 * previous.length});
    },
    replace(matrix, context){
      let bytes = 2 * (context?.before?.sourceText?.length || 0);
      for (const row of table.records) for (const value of row) bytes += 16 + 2 * (value?.length || 0);
      remember({ grid: {table, rows, columns}, context, bytes });
      future.length = 0;
      table = matrix;
      resetReaders();
      rows = table.records.map((_, i) => i);
      columns = Array.from({ length: table.width }, (_, i) => i);
    },
    remove(rowSet, columnSet, context){
      if ((!rowSet.size && !columnSet.size) || rows.length - rowSet.size < 2 || columnSet.size >= columns.length
        || !inRange(rowSet, 1, rows.length) || !inRange(columnSet, 0, columns.length)) return false;
      return changeOrder(rows.filter((_, i) => !rowSet.has(i)), columns.filter((_, i) => !columnSet.has(i)), context);
    },
    sort(column, direction, options, context){
      if (!Number.isInteger(column) || column < 0 || column >= columns.length
        || !["asc", "desc"].includes(direction)) return false;
      const sorted = sortedCsvRows(table.records, rows, columns[column], direction, options, readCell);
      if (sorted.every((row, i) => row === rows[i])) return false;
      return changeOrder(sorted, columns, context);
    },
    redo(){
      const step = future.pop();
      if (!step) return;
      swap(step);
      remember(step);
      return step.context;
    },
    undo(){
      const last = history.pop();
      if (!last) return;
      swap(last);
      future.push(last);
      return last.context;
    },
    headers(){ return columns.map(c => table.records[0][c] ?? ""); },
    snapshot({ localized = false } = {}){
      const result = {
        records: rows.map((_, r) => columns.map((_, c) => localized ? this.display(r, c) : this.get(r, c))),
        width: columns.length, delimiter: this.delimiter
      };
      if (!localized && table.sourceDecimal) result.sourceDecimal = table.sourceDecimal;
      if (!localized && table.format) result.format = table.format;
      if (table.originalColumns) result.originalColumns = columns.map(c => table.originalColumns[c]);
      if (table.matrixFields) result.matrixFields = Object.fromEntries(
        Object.entries(table.matrixFields).map(([role, c]) => [role, columns.indexOf(c)])
      );
      return result;
    }
  };
}

// A paste outside a cell replaces the entire table, including its header.
// Validate the full rectangle before growing it, including any offset.
function pasteCsvCells(draft, text, target, decimal, parser){
  const wholeTable = !target || (!target.row && !target.column && draft.empty);
  const block = parser.readClipboard(text, { wholeTable, decimal });
  if (!block.records.length) return null;
  const { row, column } = wholeTable ? { row: 0, column: 0 } : target;
  const minWidth = block.records.length === 1 ? 2 : 1;
  const width = Math.max(wholeTable ? minWidth : draft.width, column + block.width);
  const count = Math.max(wholeTable ? 2 : draft.rowCount + 1, row + block.records.length);
  parser.checkSize(count - 1, width);
  const result = wholeTable ? {
    records: [], delimiter: block.width > 1 ? block.delimiter : draft?.delimiter || ","
  } : draft.snapshot();
  result.width = width;
  if (result.originalColumns) while (result.originalColumns.length < width) result.originalColumns.push(null);
  for (let r = 0; r < count; r++) {
    const cells = result.records[r] ??= [];
    while (cells.length < width) cells.push("");
    const values = block.records[r - row];
    if (values) for (let c = 0; c < block.width; c++) {
      cells[column + c] = wholeTable ? values[c] : draft.inputValue(r, values[c]);
    }
  }
  parser.checkTextSize(CsvParser.stringifyRecords(result.records, result.delimiter));
  return { matrix: result, wholeTable };
}

// Read within the button's user gesture. Never retry a denied request.
async function readCsvClipboard(clipboard){
  if (typeof clipboard?.readText === "function") return clipboard.readText();
  if (typeof clipboard?.read !== "function") return null;
  for (const item of await clipboard.read()) {
    const type = ["text/tab-separated-values", "text/plain", "text/csv"].find(t => item.types.includes(t));
    if (type) return (await item.getType(type)).text();
  }
  return "";
}

function csvSelectionLabel(rows, cols){
  if (rows && cols) return L("Выбрано строк {rows}, столбцов {cols}", {rows, cols});
  if (rows) return L("Выбрано строк  {rows}", {rows});
  if (cols) return L("Выбрано столбцов  {cols}", {cols});
  return "";
}

function bindCsvTableControls(){
  const dialog = $("#csvTablePreviewDialog"), grid = $("#csvTablePreview");
  const formats = $("#csvFormats");
  const file = $("#csvFile"), delimiter = $("#csvDelimiter"), decimal = $("#csvDecimal");
  const grouping = $("#csvGrouping");
  const formatFields = { decimal, grouping, dateOrder: $("#csvDateOrder"), clock: $("#csvClock") };
  const transform = $("#csvMatrixBtn"), options = $("#csvMatrixOptions");
  const top = $("#csvMatrixHeaderRows"), left = $("#csvMatrixHeaderColumns");
  const page = $("#csvPage"), previous = $("#csvPrev"), next = $("#csvNext");
  const apply = $("#csvTableApply"), error = $("#csvTableError");
  const remove = $("#csvDelete"), undo = $("#csvUndo"), redo = $("#csvRedo");
  const clear = $("#csvClearSelection"), selection = $("#csvSelection");
  const pasteButton = $("#csvPaste"), pasteHelp = $("#csvPasteHelp"), pasteTarget = $("#csvPasteTarget");
  const selectedRows = new Set(), selectedColumns = new Set();
  let source, draft, sourceText, fileName, sourceName, request = 0;
  let pageSize, pageIndex, openedWithData;
  let activeSort = null;

  function showCell(input, editing = false){
    const row = +input.dataset.row, column = +input.dataset.column;
    const cell = draft.cell(row, column);
    if (!editing) {
      input.value = cell.text;
      const source = draft.get(row, column);
      if (source !== cell.text) input.title = L("В источнике — {value}", { value: source });
      else input.removeAttribute("title");
    }
    input.classList.toggle("csv-value-right", cell.kind !== "text");
  }
  function syncFormatFields(){
    const format = draft?.format || CsvParser.sourceFormat(state.dataLocale);
    for (const [key, field] of Object.entries(formatFields)) {
      field.value = format[key];
      field.disabled = !draft;
    }
  }

  function checkbox(key, index, label){
    const box = document.createElement("input");
    box.type = "checkbox";
    box.dataset[key] = index;
    box.title = label;
    box.setAttribute("aria-label", label);
    return box;
  }

  function sortButton(column){
    const button = document.createElement("button");
    button.type = "button";
    button.className = "csv-sort";
    button.dataset.sortColumn = column;
    button.innerHTML = '<svg class="ui-icon" viewBox="0 0 18 18" aria-hidden="true">'
      + '<path d="M5.5 15.5v-13M2.25 5.75 5.5 2.5l3.25 3.25"/><path d="M12.5 2.5v13M9.25 12.25l3.25 3.25 3.25-3.25"/></svg>';
    return button;
  }
  function syncSortButtons(){
    for (const button of grid.querySelectorAll("[data-sort-column]")) {
      const column = +button.dataset.sortColumn;
      const direction = activeSort?.column === column ? activeSort.direction : null;
      const header = button.parentElement;
      if (direction) header.setAttribute("aria-sort", direction === "asc" ? "ascending" : "descending");
      else header.removeAttribute("aria-sort");
      const label = L(direction === "asc" ? "Сортировать столбец {n} по убыванию"
        : "Сортировать столбец {n} по возрастанию", { n: column + 1 });
      button.title = label;
      button.setAttribute("aria-label", label);
      button.disabled = !options.hidden || draft.rowCount < 2;
    }
  }

  function showPage(index){
    const { rowCount, width } = draft;
    const count = Math.ceil(rowCount / pageSize);
    pageIndex = Math.max(0, Math.min(count - 1, index));
    page.value = pageIndex + 1;
    page.max = count;
    previous.disabled = pageIndex === 0;
    next.disabled = pageIndex === count - 1;
    $("#csvPages").hidden = count === 1;
    $("#csvPageCount").textContent = L("из {n}", { n: count });
    const first = 1 + pageIndex * pageSize;
    const last = Math.min(rowCount + 1, first + pageSize);
    const table = document.createElement("table");
    const head = table.createTHead(), body = table.createTBody();
    const widths = Array(width).fill(14);
    function addRow(section, r){
      const row = section.insertRow();
      const number = document.createElement("th");
      number.scope = r ? "row" : "col";
      number.append(r ? checkbox("pickRow", r, L("Выбрать строку {n}", {n:r}))
        : checkbox("pickPage", 1, L("Выбрать строки на странице")), r || "№");
      row.append(number);
      for (let c = 0; c < width; c++) {
        const cell = document.createElement(r ? "td" : "th");
        if (!r) {
          cell.scope = "col";
          cell.append(checkbox("pickColumn", c, L("Выбрать столбец {n}", { n:c + 1 })));
        }
        const input = document.createElement("textarea");
        input.rows = 1;
        input.cols = 1;
        input.spellcheck = false;
        input.dataset.row = r;
        input.dataset.column = c;
        showCell(input);
        input.setAttribute("aria-label", L(r ? "Строка {row}, столбец {col}" : "Заголовок столбца {col}",
          { row: r, col: c + 1 }));
        widths[c] = Math.min(42, Math.max(widths[c], input.value.length + (r ? 4 : 11)));
        cell.append(input);
        if (!r) cell.append(sortButton(c));
        row.append(cell);
      }
    }
    addRow(head, 0);
    for (let r = first; r < last; r++) addRow(body, r);
    widths.forEach((width, i) => { head.rows[0].cells[i + 1].style.minWidth = width + "ch"; });
    grid.replaceChildren(table);
    grid.scrollTop = 0;
    syncSortButtons();
    highlightHeaders();
    showSelection();
  }

  function showSelection(){
    const rowBoxes = grid.querySelectorAll("[data-pick-row]");
    let checked = 0;
    for (const box of rowBoxes) {
      box.checked = selectedRows.has(+box.dataset.pickRow);
      box.closest("tr").classList.toggle("csv-selected", box.checked);
      if (box.checked) checked++;
    }
    const all = grid.querySelector("[data-pick-page]");
    all.checked = checked === rowBoxes.length;
    all.indeterminate = checked > 0 && !all.checked;
    for (const box of grid.querySelectorAll("[data-pick-column]")) {
      box.checked = selectedColumns.has(+box.dataset.pickColumn);
    }
    for (const input of grid.querySelectorAll("textarea")) {
      input.parentElement.classList.toggle("csv-selected", selectedColumns.has(+input.dataset.column));
    }
    const rows = selectedRows.size, cols = selectedColumns.size;
    const empty = !rows && !cols;
    const tooMany = rows >= draft.rowCount || cols >= draft.width;
    $("#csvTableHint").hidden = !empty;
    clear.hidden = empty;
    remove.disabled = empty || tooMany;
    selection.textContent = tooMany
      ? L("Оставьте хотя бы одну строку данных и один столбец.")
      : csvSelectionLabel(rows, cols);
  }

  function resetSelection(){
    selectedRows.clear();
    selectedColumns.clear();
  }
  grid.addEventListener("change", ({ target }) => {
    if (target.type !== "checkbox") return;
    const select = (set, i) => target.checked ? set.add(+i) : set.delete(+i);
    if (target.dataset.pickPage) {
      for (const box of grid.querySelectorAll("[data-pick-row]")) select(selectedRows, box.dataset.pickRow);
    } else if (target.dataset.pickRow) select(selectedRows, target.dataset.pickRow);
    else select(selectedColumns, target.dataset.pickColumn);
    showSelection();
  });
  clear.addEventListener("click", () => {
    resetSelection();
    showSelection();
  });

  function highlightHeaders(){
    const rows = options.hidden ? 0 : top.valueAsNumber;
    const cols = options.hidden ? 0 : left.valueAsNumber;
    for (const cell of grid.querySelectorAll("textarea")) {
      cell.parentElement.classList.toggle("csv-heading", +cell.dataset.row < rows || +cell.dataset.column < cols);
    }
  }

  function matrixOptions(){
    return {
      headerRows: top.valueAsNumber, headerColumns: left.valueAsNumber,
      decimal: draft.inputDecimal, locale: state.dataLocale, checkLimits: true
    };
  }

  function updateControls(){
    const configuring = !options.hidden;
    const flat = draft?.flat;
    $("#csvEditTools").hidden = !draft;
    $("#csvExportBtn").disabled = $("#csvClear").disabled = !draft;
    undo.disabled = !draft?.canUndo;
    redo.disabled = !draft?.canRedo;
    apply.disabled = !draft;
    transform.disabled = !draft || (!flat && draft.width < 2);
    delimiter.disabled = !draft || flat || configuring;
    transform.setAttribute("aria-expanded", String(configuring));
    transform.textContent = L(flat ? "Вернуть исходную таблицу" : configuring ? "Без преобразования" : "В плоскую таблицу…");
    apply.textContent = L(configuring ? "Преобразовать" : "Применить");
    const hint = $("#csvTableHint");
    hint.textContent = "";
    if (!draft) return;
    error.textContent = "";
    if (configuring) {
      hint.textContent = L("Выделены заголовки. Каждая ячейка за их пределами станет отдельной строкой.");
      const summary = $("#csvMatrixSummary");
      summary.textContent = "";
      try {
        const result = csvParser.flattenMatrix(draft.snapshot(), { ...matrixOptions(), limit: 0 });
        summary.textContent = L("После преобразования ({rows} × {cols})", { rows: result.rowCount, cols: result.columns.length });
      } catch (e) {
        error.textContent = e.message;
        apply.disabled = true;
      }
    } else {
      const headers = draft.headers();
      const names = csvParser.uniqueColumnNames(headers);
      const changed = names.filter((name, i) => name !== headers[i]);
      hint.textContent = draft.empty
        ? L("Вставьте таблицу с заголовками или введите данные вручную.")
        : changed.length
          ? L("Имена полей на диаграмме — {names}", { names: changed.join(", ") })
          : L("Нажмите на ячейку или заголовок для правки. Стрелки в заголовке сортируют всю таблицу.");
    }
  }

  function refreshTable(firstRow = 0){
    hidePasteHelp();
    resetSelection();
    syncFormatFields();
    $("#csvTablePreviewTitle").textContent = L(draft?.flat ? "Плоская таблица" : "Таблица");
    const name = $("#csvSourceName");
    name.textContent = name.title = sourceName;
    $("#csvTablePreviewSummary").textContent = draft
      ? L("Строки {rows} Столбцы {columns}", {
          rows: draft.rowCount.toLocaleString(i18nLang()), columns: draft.width
        }) : "";
    if (draft) {
      if (!draft.flat) {
        if (draft.width < 2) options.hidden = true;
        top.max = draft.rowCount;
        left.max = Math.max(1, draft.width - 1);
      }
      // Bound the number of live inputs even on wide tables.
      pageSize = Math.min(50, Math.floor(1000 / draft.width));
      showPage(Math.floor(firstRow / pageSize));
    } else {
      grid.replaceChildren();
      $("#csvPages").hidden = true;
    }
    updateControls();
  }

  function position(){
    return {
      sort: activeSort,
      top: top.valueAsNumber || 1, left: left.valueAsNumber || 1,
      firstRow: pageIndex * pageSize, scrollTop: grid.scrollTop, scrollLeft: grid.scrollLeft
    };
  }

  function restoreView(view){
    request++;
    activeSort = view.sort ?? null;
    if ("fileName" in view) {
      ({fileName, sourceName, sourceText, source} = view);
      formats.hidden = !view.importing;
      delimiter.value = draft.delimiter;
      options.hidden = true;
    }
    top.value = view.top;
    left.value = view.left;
    refreshTable(view.firstRow);
    grid.scrollTop = view.scrollTop;
    grid.scrollLeft = view.scrollLeft;
    (undo.disabled ? redo : undo).focus({preventScroll:true});
  }
  function replaceTable(matrix, changes){
    const before = {
      ...position(), fileName, sourceName, sourceText, source, importing: !formats.hidden
    };
    const after = { ...before, sort: null, sourceText: null, ...changes };
    if (draft) draft.replace(matrix, {before, after});
    else draft = createCsvDraft(matrix, state.dataLocale);
    restoreView(after);
  }
  const origin = { top: 1, left: 1, firstRow: 0, scrollTop: 0, scrollLeft: 0 };
  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-sort-column]");
    if (!button || button.disabled) return;
    const column = +button.dataset.sortColumn;
    const direction = activeSort?.column === column && activeSort.direction === "asc" ? "desc" : "asc";
    const before = position();
    const after = { ...before, firstRow: 0, scrollTop: 0, sort: { column, direction } };
    draft.sort(column, direction, {
      decimal: draft.inputDecimal, locale: state.dataLocale
    }, { before, after });
    // Even an already sorted column should toggle direction on the next click.
    restoreView(after);
    grid.querySelector(`[data-sort-column="${column}"]`).focus({preventScroll:true});
  });
  remove.addEventListener("click", () => {
    const before = position();
    const countBefore = (set, end) => [...set].filter(i => i < end).length;
    const after = {
      ...before, firstRow: before.firstRow - countBefore(selectedRows, before.firstRow + 1),
      sort: activeSort && !selectedColumns.has(activeSort.column)
        ? { ...activeSort, column: activeSort.column - countBefore(selectedColumns, activeSort.column) } : null,
      top: Math.max(1, Math.min(draft.rowCount - selectedRows.size, before.top - countBefore(selectedRows, before.top))),
      left: Math.max(1, Math.min(draft.width - selectedColumns.size - 1, before.left - countBefore(selectedColumns, before.left)))
    };
    if (draft.remove(selectedRows, selectedColumns, {before, after})) restoreView(after);
  });
  undo.addEventListener("click", () => restoreView(draft.undo().before));
  redo.addEventListener("click", () => restoreView(draft.redo().after));
  dialog.addEventListener("keydown", event => {
    if (!draft || event.altKey || event.isComposing || event.target.matches("textarea,input:not([type=checkbox])")) return;
    const mod = event.ctrlKey || event.metaKey;
    const button = !mod && event.key === "Delete" ? remove
      : mod && event.code === "KeyZ" ? (event.shiftKey ? redo : undo)
      : event.ctrlKey && !event.shiftKey && event.code === "KeyY" ? redo : null;
    if (!button) return;
    event.preventDefault();
    button.click();
  });

  function readTable(text, separator, format){
    const matrix = csvParser.readMatrix(text, separator, { checkLimits: true });
    for (const row of matrix.records) while (row.length < matrix.width) row.push("");
    if (format) matrix.format = format;
    return matrix;
  }

  function openCurrentTable(){
    request++;
    const csv = state.dataset === "__csv__";
    fileName = csv ? state.csvFileName || "" : "";
    sourceName = csv ? fileName : SAMPLES[state.dataset]?.name || "";
    source = sourceText = draft = activeSort = null;
    formats.hidden = true;
    options.hidden = true;
    top.value = left.value = 1;
    delimiter.value = state.csv.delimiter;
    error.textContent = "";
    try {
      const saved = csv && state.csvRawText;
      const format = !saved ? CsvParser.sourceFormat(state.dataLocale)
        : state.csv.grouping ? CsvParser.sourceFormat(state.dataLocale, state.csv) : null;
      const text = (csv && state.csvRawText) || CsvParser.stringify(currentValues(), {
        delimiter: state.csv.delimiter, decimal: dataFormats().decimal
      });
      const matrix = readTable(text, state.csv.delimiter, format);
      if (!format) matrix.sourceDecimal = state.csv.sourceDecimal || state.csv.decimal;
      matrix.originalColumns = csvParser.uniqueColumnNames(matrix.records[0]);
      draft = createCsvDraft(matrix, state.dataLocale);
    } catch (e) {
      // A legacy project may exceed today's limits. Keep import available.
      error.textContent = e.message;
    }
    openedWithData = !!draft;
    refreshTable();
    dialog.showModal();
    grid.scrollLeft = 0;
  }

  $("#csvTablePreviewBtn").addEventListener("click", openCurrentTable);
  $("#csvImportBtn").addEventListener("click", () => file.click());
  $("#csvBtn").addEventListener("click", () => file.click());
  file.addEventListener("change", async () => {
    const selected = file.files[0];
    file.value = "";
    if (!selected) return;
    const fromPanel = !dialog.open;
    const id = ++request;
    const isCurrent = () => id === request && (fromPanel || dialog.open);
    function showImportError(message){
      if (fromPanel) openCurrentTable();
      error.textContent = message;
    }
    if (selected.size > CsvParser.limits.bytes) {
      showImportError(L("Размер CSV превышает 10 МиБ."));
      return;
    }
    let text;
    try {
      text = await selected.text();
    } catch {
      if (isCurrent()) showImportError(L("Не удалось прочитать файл CSV."));
      return;
    }
    if (!isCurrent()) return;
    try {
      const matrix = readTable(text, undefined, CsvParser.sourceFormat(state.dataLocale));
      // The first Apply must commit a direct import even if no cells were edited.
      if (fromPanel) {
        draft = null;
        openedWithData = false;
      }
      replaceTable(matrix, {
        ...origin, importing: true, source: null, sourceText: text, fileName: selected.name, sourceName: selected.name
      });
      if (fromPanel) dialog.showModal();
    } catch (e) {
      showImportError(e.message);
    }
  });

  function exportName(){
    return draft.flat ? (fileName.replace(/\.csv$/i, "") || "table") + "-flat.csv" : fileName;
  }
  $("#csvExportBtn").addEventListener("click", () => {
    const csv = CsvParser.stringifyRecords(draft.snapshot({ localized: true }).records, delimiter.value);
    exportCSV(csv, exportName(), draft.rowCount);
  });
  $("#csvClear").addEventListener("click", () => {
    if (draft.empty) return;
    const records = Array.from({ length: draft.rowCount + 1 }, () => Array(draft.width).fill(""));
    replaceTable({ records, width: draft.width, delimiter: delimiter.value, format: CsvParser.sourceFormat(state.dataLocale) }, {
      ...origin, importing: false, source: null, fileName: "", sourceName: ""
    });
  });
  function paste(text, cell){
    const target = cell && { row: +cell.dataset.row, column: +cell.dataset.column };
    try {
      const result = pasteCsvCells(draft, text, target, dataFormats().decimal, csvParser);
      if (!result) {
        error.textContent = L("В буфере обмена нет текста.");
        return;
      }
      const { matrix, wholeTable } = result;
      if (wholeTable) matrix.format = CsvParser.sourceFormat(state.dataLocale);
      replaceTable(matrix, wholeTable ? {
        ...origin, importing: true, source: null, sourceText: text, fileName: "", sourceName: L("Буфер обмена")
      } : { firstRow: Math.max(0, target.row - 1) });
    } catch (e) {
      error.textContent = e.message;
    }
  }
  dialog.addEventListener("paste", event => {
    if (event.target.matches("input") || !event.clipboardData) return;
    event.preventDefault();
    request++;
    paste(event.clipboardData.getData("text/plain"), event.target.closest("#csvTablePreview textarea"));
  });
  function hidePasteHelp(){
    pasteHelp.hidden = true;
    pasteTarget.value = "";
  }
  function showPasteHelp(denied){
    error.textContent = "";
    $("#csvPasteMessage").textContent = L(denied
      ? "Браузер не разрешил доступ к буферу обмена."
      : "Прямая вставка в этом браузере недоступна.");
    pasteHelp.hidden = false;
    pasteTarget.focus();
  }
  $("#csvPasteClose").addEventListener("click", () => {
    hidePasteHelp();
    pasteButton.focus();
  });
  // Some browser menus insert text without a readable ClipboardEvent.
  pasteTarget.addEventListener("input", event => {
    const text = pasteTarget.value;
    pasteTarget.value = "";
    if (event.inputType === "insertFromPaste") {
      request++;
      paste(text);
    }
  });
  pasteButton.addEventListener("click", async () => {
    const id = ++request;
    hidePasteHelp();
    let text;
    try {
      text = await readCsvClipboard(navigator.clipboard);
    } catch (e) {
      if (dialog.open && id === request) showPasteHelp(e?.name === "NotAllowedError");
      return;
    }
    if (!dialog.open || id !== request) return;
    if (text == null) showPasteHelp(false);
    else paste(text);
  });

  delimiter.addEventListener("change", () => {
    if (!draft) return;
    // Reparse only a freshly loaded file. Once edited, changing the
    // delimiter for export must not bring back deleted rows or old values.
    if (!sourceText || draft.editedInPlace) {
      draft.delimiter = delimiter.value;
      updateControls();
      return;
    }
    try {
      replaceTable(readTable(sourceText, delimiter.value, draft.format), { ...origin, sourceText });
    } catch (e) {
      delimiter.value = draft.delimiter;
      error.textContent = e.message;
    }
  });
  for (const field of Object.values(formatFields)) field.addEventListener("change", () => {
    if (!draft) return;
    // When the two marks coincide, keep the user's last choice and move
    // the other mark to the opposite punctuation.
    if (decimal.value === grouping.value) {
      const other = field === decimal ? grouping : decimal;
      other.value = field.value === "." ? "," : ".";
    }
    const before = position();
    const format = Object.fromEntries(Object.entries(formatFields).map(([key, input]) => [key, input.value]));
    draft.changeFormat(format, { before, after: { ...before, sort: null } });
    activeSort = null;
    showPage(pageIndex);
    grid.scrollTop = before.scrollTop;
    grid.scrollLeft = before.scrollLeft;
    updateControls();
  });
  transform.addEventListener("click", () => {
    if (draft.flat) {
      replaceTable(createCsvDraft(source).snapshot(), { ...origin, source: null });
      return;
    }
    options.hidden = !options.hidden;
    syncSortButtons();
    highlightHeaders();
    updateControls();
    if (!options.hidden) top.focus();
  });
  options.addEventListener("input", () => {
    highlightHeaders();
    updateControls();
  });

  previous.addEventListener("click", () => showPage(pageIndex - 1));
  next.addEventListener("click", () => showPage(pageIndex + 1));
  page.addEventListener("change", () => showPage(Math.floor(page.valueAsNumber || 1) - 1));
  page.addEventListener("keydown", event => { if (event.key === "Enter") page.blur(); });

  function fitText(input){
    input.style.height = "";
    if (input.scrollHeight > input.clientHeight) input.style.height = input.scrollHeight + "px";
  }
  let editContext;
  grid.addEventListener("focusin", ({ target }) => {
    if (target.tagName !== "TEXTAREA") return;
    editContext = null;
    fitText(target);
  });
  grid.addEventListener("focusout", ({ target }) => {
    if (target.tagName !== "TEXTAREA") return;
    target.style.height = "";
    if (!editContext || !draft || target.dataset.row === "0") return;
    // Editing one value can turn the whole column into dates or back into text.
    const column = +target.dataset.column;
    for (const input of grid.querySelectorAll('tbody textarea[data-column="' + column + '"]')) {
      showCell(input);
    }
  });
  grid.addEventListener("input", ({ target }) => {
    if (target.tagName !== "TEXTAREA") return;
    const { row, column } = target.dataset;
    request++;
    if (!editContext) {
      const view = position();
      editContext = { before: view, after: view };
    }
    draft.set(row, column, target.value, editContext);
    showCell(target, true);
    if (row !== "0" && activeSort?.column === +column) {
      activeSort = null;
      editContext.after = position();
      syncSortButtons();
    }
    undo.disabled = !draft.canUndo;
    redo.disabled = !draft.canRedo;
    fitText(target);
    if (row === "0" || !options.hidden || error.textContent) updateControls();
  });
  grid.addEventListener("keydown", event => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.target.tagName !== "TEXTAREA") return;
    event.preventDefault();
    const { row, column } = event.target.dataset;
    const r = +row ? +row + 1 : pageIndex * pageSize + 1;
    if (r > draft.rowCount) return;
    if (+row && r > (pageIndex + 1) * pageSize) showPage(pageIndex + 1);
    grid.querySelector(`textarea[data-row="${r}"][data-column="${column}"]`)?.focus();
  });

  apply.addEventListener("click", () => {
    try {
      if (!options.hidden) {
        const matrix = draft.snapshot();
        const { columns, fields, rows } = csvParser.flattenMatrix(matrix, matrixOptions());
        const records = [columns, ...rows.map(row => columns.map(key => row[key]))];
        const indices = { row: columns.indexOf(fields.row), column: columns.indexOf(fields.column), value: columns.indexOf(fields.value) };
        replaceTable({ records, width: columns.length, matrixFields: indices, delimiter: delimiter.value,
          sourceDecimal: matrix.sourceDecimal, format: matrix.format },
          { ...origin, source: matrix });
        return;
      }
      if (openedWithData && !draft.dirty && draft.delimiter === state.csv.delimiter) {
        dialog.close();
        return;
      }
      commitCsvTable({
        ...draft.snapshot(), decimal: draft.inputDecimal, fileName: exportName()
      });
      dialog.close();
    } catch (e) {
      error.textContent = e.message;
    }
  });
  $("#csvTableCancel").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    request++;
    hidePasteHelp();
    source = draft = sourceText = null;
    grid.replaceChildren();
  });
}
