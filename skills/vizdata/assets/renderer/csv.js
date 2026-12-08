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
    function splitCsvLine(line, delimiter){
      const out = [];
      let cur = "", inQ = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (inQ) {
          if (ch === '"') {
            if (line[i + 1] === '"') { cur += '"'; i++; }
            else inQ = false;
          } else cur += ch;
        } else if (ch === '"') inQ = true;
        else if (ch === delimiter) { out.push(cur); cur = ""; }
        else cur += ch;
      }
      out.push(cur);
      return out.map(s => s.trim());
    }
    function detectCsvDelimiter(headerLine){
      const candidates = [";", "\t", "|", ","];
      let best = ",", bestN = 0;
      for (const d of candidates) {
        const n = splitCsvLine(headerLine, d).length;
        if (n > bestN) { bestN = n; best = d; }
      }
      return bestN > 1 ? best : ",";
    }
    function parseDelimitedRows(text, delimiter){
      const lines = stripCsvBom(text).split(/\r?\n/).filter(l => l.trim() !== "");
      if (!lines.length) return [];
      const header = splitCsvLine(lines[0], delimiter);
      if (header.length < 2) throw new Error(translate("нужно не меньше двух столбцов"));
      const rows = [];
      for (let i = 1; i < lines.length; i++) {
        const cells = splitCsvLine(lines[i], delimiter);
        if (!cells.some(c => c !== "")) continue;
        const row = {};
        header.forEach((h, j) => { row[h] = cells[j] != null ? cells[j] : ""; });
        rows.push(row);
      }
      return rows;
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
      const firstLine = src.split(/\r?\n/).find(l => l.trim() !== "") || "";
      if (opts.autoDelimiter !== false && firstLine)
        delimiter = detectCsvDelimiter(firstLine);
      const rawRows = readCsvRows(src, delimiter);
      if (!rawRows.length) throw new Error(translate("пустой файл"));
      const keyMap = sanitizeKeys(Object.keys(rawRows[0]));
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
    function sanitizeKeys(keys){
      const map = {}, used = new Set();
      keys.forEach((k, i) => {
        let name = String(k).replace(/[.\[\]]/g, "").replace(/\s+/g, " ").trim() || `col${i + 1}`;
        let n = name, j = 2;
        while (used.has(n)) n = `${name} ${j++}`;
        used.add(n); map[k] = n;
      });
      return map;
    }

    return { parse };
  }
  return { create, normalizeDate, normalizeNumber, stringify };
})();
