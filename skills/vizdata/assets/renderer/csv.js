/* CSV parsing is independent of editor state and the DOM.
 * Inject Vega's reader and the current translator when creating a parser.
 * Classic scripts preserve support for opening index.html through file://.
 */
const CsvParser = (() => {
  function normalizeDate(val, american = false){
    if (typeof val !== "string") return null;
    const text = val.trim();
    const iso = /^(\d{4})-(\d{2})(?:-(\d{2})([T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?)?$/.exec(text);
    let year, month, day, time;
    if (iso) {
      [, year, month, day, time] = iso;
    } else {
      const local = /^(\d{1,2})([./])(\d{1,2})\2(\d{4})([T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)?$/.exec(text);
      if (!local) return null;
      const [, first, sep, second, localYear, localTime] = local;
      if (american && sep !== "/") return null;
      year = localYear;
      time = localTime;
      month = (american ? first : second).padStart(2, "0");
      day = (american ? second : first).padStart(2, "0");
    }
    const date = `${year}-${month}-${day || "01"}`;
    const calendar = new Date(date);
    if (!Number.isFinite(+calendar) || !calendar.toISOString().startsWith(date + "T")) return null;
    if (!time) return day ? date : date.slice(0, 7);
    const timestamp = date + time.replace(/^ /, "T") + (/(?:Z|[+-]\d{2}:?\d{2})$/.test(time) ? "" : "Z");
    const instant = new Date(timestamp);
    return Number.isFinite(+instant) ? instant.toISOString() : null;
  }

  function normalizeNumber(val, decimalSep){
    if (val == null || val === "") return val;
    if (typeof val === "number") return val;
    const s = String(val).trim().replace(/\s/g, "");
    if (decimalSep === ",") {
      if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))
        return parseFloat(s.replace(/\./g, "").replace(",", "."));
      if (/^[+-]?\d+(,\d+)?(?:e[+-]?\d+)?$/i.test(s))
        return parseFloat(s.replace(",", "."));
    } else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) {
      return Number(s.replace(/,/g, ""));
    }
    const n = Number(s);
    if (s && Number.isFinite(n)) return n;
    return val;
  }

  function stringify(rows, { delimiter = ",", decimal = "." } = {}){
    const fields = new Set();
    for (const row of rows) for (const key of Object.keys(row)) fields.add(key);
    if (!fields.size) return "";
    const columns = [...fields];
    const escape = value => {
      const text = typeof value === "number" && decimal !== "." ? String(value).replace(".", decimal) : String(value ?? "");
      return text.includes(delimiter) || /["\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
    };
    const records = [columns.map(escape).join(delimiter)];
    for (const row of rows) records.push(columns.map(field => escape(row[field])).join(delimiter));
    return records.join("\r\n") + "\r\n";
  }

  function create({ read, translate = text => text } = {}) {
    function stripCsvBom(text){
      return String(text || "").replace(/^\uFEFF/, "");
    }
    function readRecords(text, delimiter, limit = Infinity){
      const records = [];
      let row = [], cell = "", quoted = false;
      const finishRow = () => {
        row.push(cell.trim());
        if (row.length > 1 || row[0]) records.push(row);
        row = [];
        cell = "";
      };
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (quoted) {
          if (ch === '"') {
            if (text[i + 1] === '"') { cell += '"'; i++; }
            else quoted = false;
          } else cell += ch;
        } else if (ch === delimiter) {
          row.push(cell.trim());
          cell = "";
        } else if (ch === "\r" || ch === "\n") {
          finishRow();
          if (records.length === limit) return records;
          if (ch === "\r" && text[i + 1] === "\n") i++;
        } else if (ch === '"' && !cell.trim()) quoted = true;
        else cell += ch;
      }
      finishRow();
      return records;
    }
    function detectCsvDelimiter(text, sampleSize = 1){
      const candidates = [";", "\t", "|", ","];
      let best = ",", bestN = 1;
      for (const d of candidates) {
        const n = readRecords(text, d, sampleSize).reduce((width, row) => Math.max(width, row.length), 0);
        if (n > bestN) { bestN = n; best = d; }
      }
      return best;
    }
    function parseDelimitedRows(text, delimiter){
      const [header, ...records] = readRecords(text, delimiter);
      if (!header) return [];
      if (header.length < 2) throw new Error(translate("нужно не меньше двух столбцов"));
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
      const decimal = opts.decimal || ".";
      let delimiter = opts.delimiter != null ? opts.delimiter : ",";
      if (opts.autoDelimiter !== false) delimiter = detectCsvDelimiter(src);
      const rawRows = readCsvRows(src, delimiter);
      if (!rawRows.length) throw new Error(translate("пустой файл"));
      const keys = Object.keys(rawRows[0]);
      const keyMap = Object.fromEntries(uniqueColumnNames(keys).map((name, i) => [keys[i], name]));
      const rows = rawRows.map(row => {
        const out = {};
        for (const [k, v] of Object.entries(row))
          out[keyMap[k] || k] = normalizeNumber(v, decimal);
        return out;
      });
      const american = new Intl.Locale(opts.locale || "en-US").maximize().region === "US";
      for (const field of Object.values(keyMap)) {
        const dates = rows.map(row => row[field] == null || row[field] === "" ? "" : normalizeDate(row[field], american));
        if (dates.every(date => date !== null)) dates.forEach((date, i) => { if (date) rows[i][field] = date; });
      }
      return { rows, delimiter };
    }
    // Безопасные имена колонок (без «.», «[», «]»), с устранением дублей.
    function uniqueColumnNames(keys){
      const used = new Set(["__proto__"]);
      return keys.map((k, i) => {
        const name = String(k).replace(/[.\[\]]/g, "").replace(/\s+/g, " ").trim() || `col${i + 1}`;
        let n = name, j = 2;
        while (used.has(n)) n = `${name} ${j++}`;
        used.add(n);
        return n;
      });
    }

    function readMatrix(text, delimiter){
      const src = stripCsvBom(text);
      const separator = delimiter ?? detectCsvDelimiter(src, 8);
      const records = readRecords(src, separator);
      const width = records.reduce((max, row) => Math.max(max, row.length), 0);
      if (records.length < 2 || width < 2) {
        throw new Error(translate("Для преобразования нужны как минимум две строки и два столбца."));
      }
      return { records, width, delimiter: separator };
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

    function matrixHeaderField(headers, name, decimal, american){
      const numberKey = label => String(normalizeNumber(label, decimal));
      for (let level = headers[0].length - 1; level >= 0; level--) {
        const labels = headers.map(levels => levels[level]);
        if (!labels.every(Boolean)) continue;
        const dates = labels.map(label => normalizeDate(label, american));
        const keys = dates.every(Boolean) ? dates : labels.map(numberKey);
        if (new Set(keys).size === headers.length) return { level };
      }
      const used = new Set();
      const labels = headers.map((levels, i) => {
        const base = levels.filter(Boolean).join(" · ") || `${name} ${i + 1}`;
        let label = base, suffix = 2;
        while (used.has(numberKey(label))) label = `${base} (${suffix++})`;
        used.add(numberKey(label));
        return label;
      });
      return { name, labels };
    }

    function flattenMatrix(matrix, {
      headerRows, headerColumns, limit = Infinity, decimal = ".", locale = "en-US", columnName, valueName
    }){
      const { records, width } = matrix;
      if (!Number.isInteger(headerRows) || headerRows < 1 || headerRows >= records.length
        || !Number.isInteger(headerColumns) || headerColumns < 1 || headerColumns >= width) {
        throw new Error(translate("Оставьте хотя бы одну строку и один столбец для значений."));
      }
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
      const american = new Intl.Locale(locale).maximize().region === "US";
      const rowField = matrixHeaderField(rowHeaders, translate("Заголовок строки"), decimal, american);
      const columnField = matrixHeaderField(columnHeaders, translate("Заголовок столбца"), decimal, american);
      const names = [...rowNames, ...columnNames];
      const rowIndex = rowField.labels ? names.push(rowField.name) - 1 : rowField.level;
      const columnIndex = columnField.labels ? names.push(columnField.name) - 1 : headerColumns + columnField.level;
      const columns = uniqueColumnNames([...names, valueName ?? translate("Значение")]);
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
      return { columns, fields, rows, rowCount: rowHeaders.length * columnHeaders.length };
    }

    return { parse, readMatrix, flattenMatrix };
  }
  return { create, normalizeDate, normalizeNumber, stringify };
})();
