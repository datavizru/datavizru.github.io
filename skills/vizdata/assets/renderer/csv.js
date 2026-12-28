/* CSV parsing is independent of editor state and the DOM.
 * Inject Vega's reader and the current translator when creating a parser.
 * Classic scripts preserve support for opening index.html through file://.
 */
const CsvParser = (() => {
  const limits = Object.freeze({ rows: 10000, columns: 100, cells: 200000, bytes: 10 * 1024 * 1024 });

  function americanDates(locale){
    return new Intl.Locale(locale || "en-US").maximize().region === "US";
  }

  function dateOrder(locale){
    const parts = dateFormatter(locale || "en-US").formatToParts(0);
    const first = parts.find(p => ["day", "month", "year"].includes(p.type)).type;
    return first === "year" ? "ymd" : first === "month" ? "mdy" : "dmy";
  }

  // A clock time is a category, not an instant on an invented calendar day.
  function normalizeTime(value, clock = ""){
    if (typeof value !== "string") return null;
    const match = /^(\d{1,2})(:[0-5]\d(?::[0-5]\d(?:\.\d+)?)?)(?:\s*([ap])m)?$/i.exec(value.trim());
    if (!match) return null;
    const [, hours, rest, period] = match;
    if ((clock === "12" && !period) || (clock === "24" && period)) return null;
    let hour = Number(hours);
    if (period) {
      if (hour < 1 || hour > 12) return null;
      hour = hour % 12 + (period.toLowerCase() === "p" ? 12 : 0);
    } else if (hour > 23) return null;
    return String(hour).padStart(2, "0") + rest;
  }

  function normalizeDate(val, order = false, clock = ""){
    if (typeof val !== "string") return null;
    const text = val.trim();
    const iso = /^(\d{4})-(\d{2})(?:-(\d{2})([T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?)?$/.exec(text);
    let year, month, day, time;
    if (iso) {
      [, year, month, day, time] = iso;
      // Date accepts 24:00 as the next day. Reject it like a standalone time.
      if (time && time.startsWith("24", 1)) return null;
    } else {
      const local = /^(\d{1,4})([./-])(\d{1,2})\2(\d{1,4})(?:(?:T|,?\s+)(\d.*))?$/.exec(text);
      if (!local) return null;
      const [, first, sep, second, last, localTime] = local;
      // Keep legacy boolean callers' punctuation rules. An explicit order
      // accepts any one separator, without guessing from the day or month.
      if ((order === true && sep !== "/") || (order === false && sep === "-")) return null;
      if (order === "ymd") [year, month, day] = [first, second, last];
      else if (order === "mdy" || order === true) [month, day, year] = [first, second, last];
      else [day, month, year] = [first, second, last];
      if (year.length !== 4 || month.length > 2 || day.length > 2) return null;
      month = month.padStart(2, "0");
      day = day.padStart(2, "0");
      if (localTime) {
        const normalized = normalizeTime(localTime, clock);
        if (!normalized) return null;
        time = "T" + normalized;
      }
    }
    const date = `${year}-${month}-${day || "01"}`;
    const calendar = new Date(date);
    if (!Number.isFinite(+calendar) || !calendar.toISOString().startsWith(date + "T")) return null;
    if (!time) return day ? date : date.slice(0, 7);
    const timestamp = date + time.replace(/^ /, "T") + (/(?:Z|[+-]\d{2}:?\d{2})$/.test(time) ? "" : "Z");
    const instant = new Date(timestamp);
    if (!Number.isFinite(+instant)) return null;
    // Date tracks milliseconds. Retain any finer precision in the table.
    const tail = /\.\d{3}(\d+)/.exec(time)?.[1] || "";
    return instant.toISOString().slice(0, -1) + tail + "Z";
  }

  function dateFormatter(locale){
    return new Intl.DateTimeFormat(locale, {
      timeZone: "UTC", calendar: "gregory", numberingSystem: "latn",
      day: "2-digit", month: "2-digit", year: "numeric"
    });
  }

  // Format the UTC calendar day, never the browser's local day. Keep
  // year-month periods and the precision of fractional seconds intact.
  function temporalFormatter(locale){
    const hour12 = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hour12;
    const date = dateFormatter(locale);
    // A project may specify a locale with a date pattern the CSV reader
    // cannot import. Keep ISO in that case so downloading is reversible.
    const sample = "2026-03-16";
    const localDate = normalizeDate(date.format(Date.parse(sample)), dateOrder(locale)) === sample;
    return value => {
      if (!value || /^\d{4}-\d{2}$/.test(value)) return value;
      let prefix = "", time = value;
      if (value.includes("-")) {
        if (!localDate || !/^[1-9]\d{3}-/.test(value)) return value;
        const day = value.slice(0, 10);
        prefix = date.format(Date.parse(day));
        if (value === day) return prefix;
        prefix += " ";
        time = value.slice(11, -1).replace(/\.000$/, "").replace(/^(\d\d:\d\d):00$/, "$1");
      }
      if (!hour12) return prefix + time;
      const hour = Number(time.slice(0, 2));
      return prefix + (hour % 12 || 12) + time.slice(2) + (hour < 12 ? " AM" : " PM");
    };
  }

  // Decide once per column, ignoring blanks. Never rewrite a date-like ID
  // in a text column or interpret a bare time as a date.
  function temporalColumn(values, order, clock = ""){
    const blank = v => v == null || (typeof v === "string" && !v.trim());
    const first = values.find(v => !blank(v));
    if (typeof first !== "string") return null;
    const timeOnly = normalizeTime(first, clock) !== null;
    const result = [];
    for (const value of values) {
      if (blank(value)) { result.push(value == null ? value : ""); continue; }
      const normalized = timeOnly ? normalizeTime(value, clock) : normalizeDate(value, order, clock);
      if (normalized === null) return null;
      result.push(normalized);
    }
    return result;
  }

  function normalizeTemporalColumns(rows, fields, locale, order = "", clock = ""){
    const sourceOrder = order || dateOrder(locale);
    let changed = false;
    for (const field of fields) {
      const values = temporalColumn(rows.map(row => row[field]), sourceOrder, clock);
      if (!values) continue;
      values.forEach((value, i) => {
        if (value !== rows[i][field]) {
          rows[i][field] = value;
          changed = true;
        }
      });
    }
    return changed;
  }

  function decimalSeparator(locale){
    return new Intl.NumberFormat(locale).formatToParts(1.5).find(p => p.type === "decimal").value;
  }

  // Resolve the source dialect once. Changing the project's display locale
  // later must never reinterpret an ambiguous number or calendar day.
  function sourceFormat(locale, options = {}){
    const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
    const decimal = options.decimal || parts.find(p => p.type === "decimal").value;
    const group = parts.find(p => p.type === "group")?.value;
    const grouping = options.grouping ?? (group === decimal ? (decimal === "." ? "," : ".")
      : group === "," || group === "." ? group : /['’]/.test(group) ? "'" : group ? "space" : "none");
    const clock = options.clock ?? (new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hour12 ? "12" : "24");
    return { decimal, grouping, dateOrder: options.dateOrder || dateOrder(locale), clock };
  }

  // Validate grouping before removing it. Replacing just the punctuation
  // preserves leading/trailing zeros, exponents and digits beyond IEEE 754.
  function cellReader(source, target = source, showTime = value => value){
    const separators = { space: "[ \u00a0\u2009\u202f]", ".": "[.]", ",": ",", "'": "['’]" };
    const group = separators[source.grouping];
    const whole = group ? "(?:[1-9]\\d{0,2}(?:" + group + "\\d{3})+|\\d*)" : "\\d*";
    const point = source.decimal === "," ? "," : "[.]";
    const numeric = new RegExp("^([+-]?)(" + whole + ")(?:" + point + "(\\d+))?([eE][+-]?\\d+)?$");
    const targetGroup = target.grouping === "space" ? " " : target.grouping === "none" ? "" : target.grouping;
    return raw => {
      if (typeof raw !== "string" || !raw) return { value: raw, text: raw, kind: "text" };
      const token = raw.trim();
      const match = numeric.exec(token);
      if (match && (match[2] || match[3])) {
        const [, sign, integer, fraction, exponent = ""] = match;
        const digits = integer.replace(/\D/g, "");
        const value = Number(sign + digits + (fraction ? "." + fraction : "") + exponent);
        if (Number.isFinite(value)) {
          const local = integer.replace(/\D/g, targetGroup) + (fraction ? target.decimal + fraction : "");
          const text = raw.replace(token, () => sign + local + exponent);
          return { value, text, kind: "number" };
        }
      }
      const date = normalizeDate(token, source.dateOrder, source.clock);
      if (date) return { value: date, text: showTime(date), kind: "date" };
      const time = normalizeTime(token, source.clock);
      if (time) return { value: time, text: showTime(time), kind: "time" };
      return { value: raw, text: raw, kind: "text" };
    };
  }

  const grouped = {
    ",": /^[+-]?[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?$/,
    ".": /^[+-]?[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?$/
  };
  // Change punctuation in the original token, without rounding it through
  // Number. Keep signs, zeros, exponents, whitespace and non-numeric text.
  function numberText(value, source, target){
    if (typeof value === "number") return String(value).replace(".", target);
    if (typeof value !== "string" || !/[.,]/.test(value)) return value;
    const text = value.trim().replace(/[ \u00a0\u202f]/g, "");
    // Both marks together are unambiguous. A single mark followed by
    // three digits, however, must follow the selected input format.
    if (text.includes(",") && text.includes(".")) {
      source = text.lastIndexOf(",") > text.lastIndexOf(".") ? "," : ".";
    }
    if (grouped[source]?.test(text)) {
      if (source === target) return value;
      const thousands = source === "," ? "." : ",";
      return value.replaceAll(thousands, "").replace(source, target);
    }
    if (/^[+-]?\d*[.,]\d+(?:e[+-]?\d+)?$/i.test(text)) return value.replace(/[.,]/, target);
    return value;
  }

  function normalizeNumber(val, decimalSep){
    if (val == null || val === "") return val;
    if (typeof val === "number") return val;
    const s = String(val).trim().replace(/\s/g, "");
    if (decimalSep === ",") {
      if (grouped[","].test(s))
        return parseFloat(s.replace(/\./g, "").replace(",", "."));
      if (/^[+-]?(?:\d+(?:,\d+)?|,\d+)(?:e[+-]?\d+)?$/i.test(s))
        return parseFloat(s.replace(",", "."));
    } else if (grouped["."].test(s)) {
      return Number(s.replace(/,/g, ""));
    }
    const n = Number(s);
    if (s && Number.isFinite(n)) return n;
    return val;
  }

  function csvNumber(value, decimal){
    return normalizeNumber(numberText(value, decimal, decimal), decimal);
  }

  function csvCell(value, delimiter, decimal = ".", singleColumn = false){
    const text = typeof value === "number" ? numberText(value, ".", decimal) : String(value ?? "");
    // A one-column file has no visible separator to disambiguate punctuation on reimport.
    const quote = text.includes(delimiter) || /["\r\n]|^\uFEFF/.test(text) || (singleColumn && (!text || /[;,\t|]/.test(text)));
    return quote ? `"${text.replace(/"/g, '""')}"` : text;
  }

  function stringifyRecords(records, delimiter = ","){
    return records.map(row => {
      const line = row.map(value => csvCell(value, delimiter, ".", row.length === 1)).join(delimiter);
      return (line || '""') + "\r\n";
    }).join("");
  }

  function stringify(rows, { delimiter = ",", decimal = "." } = {}){
    const fields = new Set();
    for (const row of rows) for (const key of Object.keys(row)) fields.add(key);
    if (!fields.size) return "";
    const columns = [...fields];
    const escape = value => csvCell(value, delimiter, decimal, columns.length === 1);
    const records = [columns.map(escape).join(delimiter)];
    for (const row of rows) records.push(columns.map(field => escape(row[field])).join(delimiter));
    return records.join("\r\n") + "\r\n";
  }

  function create({ read, translate = text => text } = {}) {
    function checkSize(rowCount, columnCount){
      if (rowCount > limits.rows) throw new Error(translate("В таблице больше 10 000 строк данных."));
      if (columnCount > limits.columns) throw new Error(translate("В таблице больше 100 столбцов."));
      if (rowCount * columnCount > limits.cells) throw new Error(translate("В таблице больше 200 000 ячеек данных."));
    }
    function checkBytes(size){
      if (size > limits.bytes) throw new Error(translate("Размер CSV превышает 10 МиБ."));
    }
    function checkTextSize(text){
      checkBytes(text.length);
      if (text.length * 3 > limits.bytes) checkBytes(new TextEncoder().encode(text).length);
    }
    function stripCsvBom(text){
      return String(text || "").replace(/^\uFEFF/, "");
    }
    function readRecords(text, delimiter, { limit = Infinity, checkLimits = false, keepEmptyRows = false } = {}){
      const records = [];
      let row = [], start = 0, width = 0, quoted = false, hadQuote = false, prefix = "";
      const finishCell = end => {
        const cell = prefix + text.slice(start, end);
        row.push(checkLimits ? cell : cell.trim());
        prefix = "";
        start = end + 1;
      };
      const finishRow = end => {
        finishCell(end);
        if (row.length > 1 || row[0] || (checkLimits && hadQuote) || (keepEmptyRows && end < text.length)) {
          width = Math.max(width, row.length);
          // records already includes the header when the first data row arrives.
          if (checkLimits) checkSize(records.length, width);
          records.push(row);
        }
        row = [];
        hadQuote = false;
      };
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (quoted) {
          if (ch === '"') {
            if (text[i + 1] === '"') { i++; continue; }
            prefix += text.slice(start, i).replace(/""/g, '"');
            quoted = false;
            start = i + 1;
          }
        } else if (ch === delimiter) {
          if (checkLimits && row.length + 2 > limits.columns) checkSize(records.length, row.length + 2);
          finishCell(i);
        } else if (ch === "\r" || ch === "\n") {
          finishRow(i);
          if (records.length === limit) return records;
          if (ch === "\r" && text[i + 1] === "\n") { i++; start++; }
        } else if (ch === '"' && !prefix.trim() && !text.slice(start, i).trim()) {
          prefix += text.slice(start, i);
          start = i + 1;
          quoted = hadQuote = true;
        }
      }
      if (quoted) {
        if (checkLimits) throw new Error(translate("В CSV не закрыты кавычки."));
        prefix += text.slice(start).replace(/""/g, '"');
        start = text.length;
      }
      finishRow(text.length);
      return records;
    }
    const candidates = [";", "\t", "|", ","];
    function detectCsvDelimiter(text, sampleSize = 1){
      // If the header has one field, leave decimal commas in the values intact.
      let best = ";", bestN = 1;
      for (const d of candidates) {
        const n = readRecords(text, d, { limit: sampleSize }).reduce((width, row) => Math.max(width, row.length), 0);
        if (n > bestN) { bestN = n; best = d; }
      }
      return best;
    }
    // Count delimiters outside quotes without allocating a row before the
    // size check. Skip single-cell titles above a multi-level header.
    function detectTableDelimiter(text, clipboardDecimal = null){
      const clipboard = clipboardDecimal !== null;
      const counts = new Map(candidates.map(d => [d, 0]));
      let quoted = false, atStart = true, found = false;
      let first, start = 0, i = 0;
      for (; i < text.length; i++) {
        const ch = text[i];
        if (quoted) {
          if (ch === '"' && text[i + 1] === '"') i++;
          else if (ch === '"') quoted = false;
        } else if (ch === '"' && atStart) {
          quoted = true;
          atStart = false;
        } else if (counts.has(ch)) {
          if (clipboard && ch === "\t") return ch;
          counts.set(ch, counts.get(ch) + 1);
          atStart = found = true;
        } else if (ch === "\r" || ch === "\n") {
          if (found) {
            if (!clipboard || first) break;
            first = new Map(counts);
            if (clipboardDecimal === "," && typeof normalizeNumber(text.slice(start, i), ",") === "number") {
              first.set(",", 0);
            }
            for (const d of candidates) counts.set(d, 0);
            found = false;
          } else if (clipboard && i > start) return "\t";
          start = i + 1;
          atStart = true;
        } else if (atStart && ch.trim()) atStart = false;
      }
      if (clipboard) {
        // A single pasted value may contain punctuation. Only infer CSV/DSV
        // when a separator appears in two records outside quoted fields.
        if (!first || !found) return "\t";
        const common = candidates.filter(d => first.get(d) && counts.get(d));
        if (!common.length) return "\t";
        const consistent = common.filter(d => counts.get(d) === first.get(d));
        const choices = consistent.length ? consistent : common;
        if (clipboardDecimal === ",") return choices[0];
        return choices.reduce((a, b) => first.get(b) > first.get(a) ? b : a);
      }
      // After a single-field header, a numeric record like -1,5 is one observation.
      if (counts.get(",") && start && text.slice(0, start).trim() &&
          [",", "."].some(mark => typeof normalizeNumber(text.slice(start, i), mark) === "number")) return ";";
      return found ? candidates.reduce((a, b) => counts.get(b) > counts.get(a) ? b : a) : ";";
    }
    function parseDelimitedRows(text, delimiter){
      const [header, ...records] = readRecords(text, delimiter);
      if (!header) return [];
      return records.filter(cells => cells.some(Boolean))
        .map(cells => Object.fromEntries(header.map((h, j) => [h, cells[j] ?? ""])));
    }
    function vegaCsvReadFormat(delimiter){
      if (delimiter === ",") return { type: "csv", parse: false };
      if (delimiter === "\t") return { type: "tsv", parse: false };
      return { type: "dsv", delimiter, parse: false };
    }
    function readCsvRows(src, delimiter){
      try {
        const rows = read(src, vegaCsvReadFormat(delimiter));
        if (rows?.length) return rows;
      } catch (e) { /* fallback ниже */ }
      return parseDelimitedRows(src, delimiter);
    }
    function parse(text, opts){
      opts = opts || {};
      const src = stripCsvBom(text);
      const decimal = opts.decimal || (opts.locale ? decimalSeparator(opts.locale) : ".");
      let delimiter = opts.delimiter != null ? opts.delimiter : ",";
      if (opts.autoDelimiter !== false) delimiter = detectCsvDelimiter(src);
      const rawRows = readCsvRows(src, delimiter);
      if (!rawRows.length) throw new Error(translate("пустой файл"));
      const keys = Object.keys(rawRows[0]);
      const keyMap = Object.fromEntries(uniqueColumnNames(keys).map((name, i) => [keys[i], name]));
      // Older jobs with only a decimal mark retain their permissive reader.
      const format = opts.grouping || opts.dateOrder || opts.clock ? sourceFormat(opts.locale, opts) : null;
      const readCell = format && cellReader(format);
      const rows = rawRows.map(row => {
        const out = {};
        for (const [k, v] of Object.entries(row))
          out[keyMap[k] || k] = readCell ? readCell(v).value : csvNumber(v, decimal);
        return out;
      });
      if (!format) normalizeTemporalColumns(rows, Object.values(keyMap), opts.locale);
      return { rows, delimiter, format };
    }
    // Безопасные имена колонок (без «.», «[», «]»), с устранением дублей.
    function uniqueColumnNames(keys){
      const used = new Set(["__proto__"]);
      return keys.map((k, i) => {
        const name = String(k ?? "").replace(/[.\[\]]/g, "").replace(/\s+/g, " ").trim() || `col${i + 1}`;
        let n = name, j = 2;
        while (used.has(n)) n = `${name} ${j++}`;
        used.add(n);
        return n;
      });
    }

    function readMatrix(text, delimiter, { checkLimits = false } = {}){
      if (checkLimits) checkTextSize(text);
      const src = stripCsvBom(text);
      const separator = delimiter ?? (checkLimits ? detectTableDelimiter(src) : detectCsvDelimiter(src, 8));
      const records = readRecords(src, separator, { checkLimits });
      const width = records.reduce((max, row) => Math.max(max, row.length), 0);
      if (records.length < 2 || (!checkLimits && width < 2)) {
        if (checkLimits) throw new Error(translate("Нужны строка заголовков и хотя бы одна строка данных."));
        throw new Error(translate("Для преобразования нужны как минимум две строки и два столбца."));
      }
      return { records, width, delimiter: separator };
    }

    function readClipboard(text, { wholeTable = false, decimal = "." } = {}){
      checkTextSize(text);
      const src = stripCsvBom(text);
      const delimiter = wholeTable ? detectTableDelimiter(src, decimal) : "\t";
      const records = readRecords(src, delimiter, { checkLimits: true, keepEmptyRows: true });
      const width = records.reduce((max, row) => Math.max(max, row.length), 0);
      for (const row of records) while (row.length < width) row.push("");
      return { records, width, delimiter };
    }

    // Уровень с пустой ячейкой продолжается в пределах той же родительской группы.
    function fillHeaderLevels(values, previous){
      let parentChanged = false;
      return values.map((value, i) => {
        const label = value || (!parentChanged ? previous[i] : "") || "";
        parentChanged ||= label !== previous[i];
        return label;
      });
    }

    function matrixHeaderField(headers, name, decimal, american, readCell){
      const keysFor = labels => readCell ? labels.map(label => String(readCell(label).value))
        : temporalColumn(labels, american) ?? labels.map(label => String(csvNumber(label, decimal)));
      for (let level = headers[0].length - 1; level >= 0; level--) {
        const labels = headers.map(levels => levels[level]);
        if (!labels.every(Boolean)) continue;
        const keys = keysFor(labels);
        if (new Set(keys).size === headers.length) return { level };
      }
      const used = new Set(), nextSuffix = new Map();
      const bases = headers.map((levels, i) => levels.filter(Boolean).join(" / ") || `${name} ${i + 1}`);
      const keys = keysFor(bases);
      const labels = bases.map((base, i) => {
        let label = base, key = keys[i], suffix = nextSuffix.get(base) || 2;
        while (used.has(key)) key = label = `${base} (${suffix++})`;
        nextSuffix.set(base, suffix);
        used.add(key);
        return label;
      });
      return { name, labels };
    }

    function flattenMatrix(matrix, {
      headerRows, headerColumns, limit = Infinity, decimal = ".", locale = "en-US", columnName, valueName,
      checkLimits = false
    }){
      const { records, width } = matrix;
      if (!Number.isInteger(headerRows) || headerRows < 1 || headerRows >= records.length
        || !Number.isInteger(headerColumns) || headerColumns < 1 || headerColumns >= width) {
        throw new Error(translate("Оставьте хотя бы одну строку и один столбец для значений."));
      }
      const rowCount = (records.length - headerRows) * (width - headerColumns);
      if (checkLimits) checkSize(rowCount, headerRows + headerColumns + 1);
      const headers = records.slice(0, headerRows);
      const rowNames = Array.from({ length: headerColumns }, (_, i) =>
        headers.map(row => row[i]).filter(Boolean).at(-1) || `${translate("Строка")} ${i + 1}`);
      const columnNames = Array.from({ length: headerRows }, (_, i) =>
        headerRows === 1 ? (columnName ?? translate("Столбец")) : `${translate("Столбец")} ${i + 1}`);
      const columnHeaders = [];
      for (let x = headerColumns; x < width; x++) {
        columnHeaders.push(fillHeaderLevels(headers.map(row => row[x]), columnHeaders.at(-1) || []));
      }
      const rowHeaders = [];
      for (let y = headerRows; y < records.length; y++) {
        const values = Array.from({ length: headerColumns }, (_, i) => records[y][i]);
        rowHeaders.push(fillHeaderLevels(values, rowHeaders.at(-1) || []));
      }
      // Check the whole result even for a short preview. Filled header cells
      // can repeat a long string thousands of times before serialization.
      let chars = 0;
      const countText = (values, copies = 1) => {
        for (const value of values) chars += (value?.length || 0) * copies;
        checkBytes(chars);
      };
      if (checkLimits) {
        for (const levels of rowHeaders) countText(levels, columnHeaders.length);
        for (const levels of columnHeaders) countText(levels, rowHeaders.length);
      }
      const american = americanDates(locale);
      const readCell = matrix.format && cellReader(matrix.format);
      const rowField = matrixHeaderField(rowHeaders, translate("Заголовок строки"), decimal, american, readCell);
      const columnField = matrixHeaderField(columnHeaders, translate("Заголовок столбца"), decimal, american, readCell);
      const names = [...rowNames, ...columnNames];
      const rowIndex = rowField.labels ? names.push(rowField.name) - 1 : rowField.level;
      const columnIndex = columnField.labels ? names.push(columnField.name) - 1 : headerColumns + columnField.level;
      const columns = uniqueColumnNames([...names, valueName ?? translate("Значение")]);
      if (checkLimits) {
        checkSize(rowCount, columns.length);
        chars += (rowCount + 1) * (columns.length + 1); // delimiters and CRLF
        countText(columns);
        if (rowField.labels) countText(rowField.labels, columnHeaders.length);
        if (columnField.labels) countText(columnField.labels, rowHeaders.length);
        for (let y = headerRows; y < records.length; y++) countText(records[y].slice(headerColumns));
      }
      const fields = { row: columns[rowIndex], column: columns[columnIndex], value: columns.at(-1) };
      const rows = [];
      for (let y = 0; y < rowHeaders.length && rows.length < limit; y++) {
        const record = records[y + headerRows];
        for (let x = 0; x < columnHeaders.length && rows.length < limit; x++) {
          const cells = [...rowHeaders[y], ...columnHeaders[x]];
          if (rowField.labels) cells.push(rowField.labels[y]);
          if (columnField.labels) cells.push(columnField.labels[x]);
          cells.push(record[x + headerColumns] ?? "");
          rows.push(Object.fromEntries(columns.map((name, i) => [name, cells[i]])));
        }
      }
      return { columns, fields, rows, rowCount };
    }

    return { parse, readMatrix, readClipboard, flattenMatrix, uniqueColumnNames, checkSize, checkTextSize };
  }
  return { create, sourceFormat, cellReader, dateOrder, americanDates, dateFormatter, temporalFormatter, normalizeDate, normalizeTime, temporalColumn, normalizeTemporalColumns,
    decimalSeparator, numberText, csvNumber, normalizeNumber, stringify, stringifyRecords, limits };
})();
