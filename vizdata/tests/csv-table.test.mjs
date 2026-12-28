import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../js/csv.js', import.meta.url), 'utf8');
const CsvParser = vm.runInNewContext(source + '\nCsvParser', { TextEncoder });
const parser = CsvParser.create();
const read = (text, delimiter) => parser.readMatrix(text, delimiter, { checkLimits: true });

const editorSource = readFileSync(new URL('../js/csv-editor.js', import.meta.url), 'utf8');
const { createCsvDraft, pasteCsvCells, previewAlignRight } = vm.runInNewContext(
  editorSource + '\n({ createCsvDraft, pasteCsvCells, previewAlignRight })', { Set, CsvParser }
);
function draftWithRows(metadata = {}){
  return createCsvDraft({
    records: [
      ['A', 'A', '', 'D', 'E'],
      ...[1, 2, 3, 4].map(n => ['a', 'b', 'c', 'd', 'e'].map(key => key + n))
    ],
    delimiter: ';', width: 5, ...metadata
  });
}

test('the selection label omits empty dimensions in both interface languages', () => {
  const i18n = readFileSync(new URL('../i18n.js', import.meta.url), 'utf8');
  const { i18nSetLang, csvSelectionLabel } = vm.runInNewContext(
    i18n + '\n' + editorSource + '\n({ i18nSetLang, csvSelectionLabel })'
  );
  for (const [lang, rows, columns, both] of [
    ['ru', 'Выбрано строк 2', 'Выбрано столбцов 1', 'Выбрано строк 2, столбцов 1'],
    ['en', 'Selected rows 2', 'Selected columns 1', 'Selected rows 2, columns 1']
  ]) {
    i18nSetLang(lang);
    const label = (r, c) => csvSelectionLabel(r, c).replace(/\s+/g, ' ');
    assert.equal(label(0, 0), '');
    assert.equal(label(2, 0), rows);
    assert.equal(label(0, 1), columns);
    assert.equal(label(2, 1), both);
  }
});

test('CSV preview right-aligns individual numbers and valid dates using the active locale', () => {
  for (const [decimal, american, right, left] of [
    [',', false, ['-1 234,5', '1.234,56', '1,2e-7', '29.02.2024', '31/12/2026'], ['1,234.56', '12/31/2026']],
    ['.', true, ['-1,234.56', '1.2e-7', '12/31/2026'], ['1,25', '1.234,56', '31/12/2026', '29.02.2024']]
  ]) {
    for (const value of [...right, '0', ' 42 ', '2026-03', '2024-02-29', '2026-03-08T14:35:12.500Z', '2026-03-08T14:35+03:00']) {
      assert.equal(previewAlignRight(value, decimal, american), true, value);
    }
    for (const value of [...left, '', ' \t ', 'Москва', '12 кг', '2025-02-29', '2026-04-31', '2026-03-08T25:35Z']) {
      assert.equal(previewAlignRight(value, decimal, american), false, value);
    }
  }
});

test('table and CSV download share the data locale without changing raw values or headings', () => {
  const records = [
    ['2026-03-16', 'Time', 'Stamp', 'Period', 'Mixed', 'Time', 'Value'],
    ['2024-02-29', '00:01', '2026-03-16T00:15:12.250+03:00', '2026-03', '2026-03-16', '12:00', '001'],
    ['', '', '', '', 'ID', '', '1,250'],
    ['2026-03-04', '14:30:05', '2026-03-16 00:00', '2026-05', '2026-02-29', '09:15', '0']
  ];
  for (const locale of ['ru-RU', 'en-US']) {
    const us = locale === 'en-US';
    const draft = createCsvDraft({ records, width: 7, delimiter: ';' }, locale);
    const formatted = draft.snapshot({ localized: true }).records;
    assert.deepEqual(structuredClone(formatted[0]), records[0]);
    assert.deepEqual(structuredClone(formatted[1]), us
      ? ['02/29/2024', '12:01 AM', '03/15/2026 9:15:12.250 PM', '2026-03', '2026-03-16', '12:00 PM', '001']
      : ['29.02.2024', '00:01', '15.03.2026 21:15:12.250', '2026-03', '2026-03-16', '12:00', '001']);
    assert.deepEqual(structuredClone(formatted[2]), records[2]);
    assert.deepEqual(structuredClone(formatted[3]), us
      ? ['03/04/2026', '2:30:05 PM', '03/16/2026 12:00 AM', '2026-05', '2026-02-29', '9:15 AM', '0']
      : ['04.03.2026', '14:30:05', '16.03.2026 00:00', '2026-05', '2026-02-29', '09:15', '0']);
    assert.equal(draft.display(1, 0), formatted[1][0]);
    assert.equal(draft.dirty, false);
    assert.deepEqual(structuredClone(draft.snapshot().records), records);
    const downloaded = CsvParser.stringifyRecords(formatted, ';');
    const parsed = read(downloaded, ';').records;
    CsvParser.normalizeTemporalColumns(parsed.slice(1), parsed[0].keys(), locale);
    assert.equal(parsed[1][2], '2026-03-15T21:15:12.250Z');
    assert.equal(parsed[3][0], '2026-03-04');
    assert.equal(parsed[3][1], '14:30:05');
    assert.equal(parsed[3][2], '2026-03-16T00:00:00.000Z');
  }
});

test('CSV preview and download localize numeric cells without rounding or modifying the source', () => {
  const us = ['1.234', '0.125', '12.50', '-0.00', '+1.20e-7', ' 0012.30 ', '123456789012345678.123456'];
  const ru = ['1,234', '0,125', '12,50', '-0,00', '+1,20e-7', ' 0012,30 ', '123456789012345678,123456'];
  const unchanged = ['001', '0', '', '  ', 'rev 2.5', '12,5 кг', 'v1.234', '31.02.2026', 'A,B'];
  for (const [locale, input, source, expected] of [['ru-RU', '.', us, ru], ['en-US', ',', ru, us]]) {
    const records = [['1.234', '1.234'], ...[...source, ...unchanged].map(value => [value, 'code'])];
    const draft = createCsvDraft({ records, width: 2, delimiter: ',' }, locale, input);
    const displayed = draft.snapshot({ localized: true }).records;
    assert.deepEqual(Array.from(displayed, row => row[0]), ['1.234', ...expected, ...unchanged]);
    assert.equal(draft.dirty, false);
    assert.deepEqual(structuredClone(draft.snapshot().records), records);
    for (const delimiter of [',', ';', '|', '\t']) {
      const csv = CsvParser.stringifyRecords(displayed, delimiter);
      if (locale === 'ru-RU' && delimiter === ',') assert.match(csv, /"12,50",code/);
      assert.deepEqual(structuredClone(read(csv, delimiter).records), structuredClone(displayed));
    }
    const text = CsvParser.stringifyRecords([['n'], ...expected.map(n => [n])]);
    const rows = parser.parse(text, { locale }).rows;
    assert.deepEqual(Array.from(rows, r => r.n), us.map(Number));
  }
});

test('local decimals coexist with grouping, opposite input formats and unambiguous fractions', () => {
  for (const [raw, source, target, visible, number] of [
    ['1,234.50', '.', ',', '1234,50', 1234.5],
    ['1.234,50', ',', '.', '1234.50', 1234.5],
    ['1.234', ',', '.', '1234', 1234],
    ['1,234', '.', ',', '1234', 1234],
    ['1.234', '.', ',', '1,234', 1.234],
    ['1,234', ',', '.', '1.234', 1.234],
    ['1\u202f234,50', ',', '.', '1\u202f234.50', 1234.5],
    ['0.125', ',', ',', '0,125', 0.125],
    ['0,125', '.', '.', '0.125', 0.125],
    ['.25', ',', ',', ',25', 0.25],
    ['-0,50', '.', '.', '-0.50', -0.5]
  ]) {
    assert.equal(CsvParser.numberText(raw, source, target), visible, raw);
    assert.equal(CsvParser.csvNumber(raw, source), number, raw);
    assert.equal(CsvParser.csvNumber(visible, target), number, visible);
  }
});

test('explicit source separator keeps localized edits, pasted ranges, sorting and undo consistent', () => {
  const draft = createCsvDraft(read('Value;ID\n1.234;A\n0.25;B\n12.50;C'), 'ru-RU', '.');
  const displayed = () => Array.from(draft.snapshot({ localized: true }).records.slice(1), row => row[0]);
  assert.deepEqual(displayed(), ['1,234', '0,25', '12,50']);
  draft.set('1', '0', '4,375', {});
  assert.equal(draft.get(1, 0), '4.375');
  const paste = pasteCsvCells(draft, '7,125\n-0,50', { row: 2, column: 0 }, '.', parser);
  draft.replace(paste.matrix);
  assert.deepEqual(displayed(), ['4,375', '7,125', '-0,50']);
  draft.sort(0, 'asc', { decimal: draft.inputDecimal, locale: 'ru-RU' });
  assert.deepEqual(displayed(), ['-0,50', '4,375', '7,125']);
  draft.undo();
  draft.undo();
  draft.undo();
  assert.deepEqual(displayed(), ['1,234', '0,25', '12,50']);
  draft.redo();
  assert.equal(draft.display(1, 0), '4,375');
});

test('a saved grid keeps its input format across edits while a fresh paste uses the current locale', () => {
  const matrix = read('Value;ID\n1,234.50;A\n0.125;B');
  matrix.sourceDecimal = '.';
  const draft = createCsvDraft(matrix, 'ru-RU');
  assert.equal(draft.display(1, 0), '1234,50');
  draft.set(2, 0, '4,375', {});
  assert.equal(draft.get(1, 0), '1,234.50');
  assert.equal(draft.get(2, 0), '4.375');
  const saved = draft.snapshot();
  assert.equal(saved.sourceDecimal, '.');
  assert.equal(createCsvDraft(saved, 'en-US').display(2, 0), '4.375');
  const pasted = pasteCsvCells(draft, 'Amount\n1,234\n0,125', null, ',', parser);
  draft.replace(pasted.matrix);
  assert.equal(draft.inputDecimal, ',');
  assert.equal(draft.display(1, 0), '1,234');
  draft.undo();
  assert.equal(draft.inputDecimal, '.');
  assert.equal(draft.display(2, 0), '4,375');
});

test('time categories stay in chronological order across paste, edits, sort and undo', () => {
  const draft = createCsvDraft(read('Time\n2:00 PM\n9:00 AM\n12:00 AM\n12:00 PM'), 'ru-RU');
  const displayed = () => Array.from(draft.snapshot({ localized: true }).records.slice(1), row => row[0]);
  assert.deepEqual(displayed(), ['14:00', '09:00', '00:00', '12:00']);
  draft.sort(0, 'asc', { decimal: ',', locale: 'ru-RU' });
  assert.deepEqual(displayed(), ['00:00', '09:00', '12:00', '14:00']);
  draft.set('2', '0', '13:00 PM', {});
  assert.deepEqual(displayed(), ['12:00 AM', '13:00 PM', '12:00 PM', '2:00 PM']);
  draft.undo();
  assert.equal(draft.display(2, 0), '09:00');
  const pasted = pasteCsvCells(draft, 'Дата\n2026-03-16\n2026-04-04', null, ',', parser);
  draft.replace(pasted.matrix);
  assert.deepEqual(displayed(), ['16.03.2026', '04.04.2026']);
  draft.undo();
  draft.remove(new Set([1]), new Set());
  assert.deepEqual(displayed(), ['09:00', '12:00', '14:00']);
  draft.undo();
  draft.redo();
  assert.equal(draft.display(1, 0), '09:00');
  for (const invalid of ['24:01', '09:60', '00:15 AM', '13:00 PM', '12:00:60', '3:1']) {
    assert.equal(CsvParser.normalizeTime(invalid), null, invalid);
  }
});

test('date columns ignore whitespace gaps and preserve sub-millisecond precision across CSV export', () => {
  const raw = 'Stamp\n2026-03-16T00:15:12.123456+03:00\n"  "\n2026-03-16T13:15:00.000001Z';
  for (const [locale, first] of [
    ['ru-RU', '15.03.2026 21:15:12.123456'],
    ['en-US', '03/15/2026 9:15:12.123456 PM'],
    ['en-GB', '15/03/2026 21:15:12.123456']
  ]) {
    const draft = createCsvDraft(read(raw), locale);
    assert.equal(draft.display(1, 0), first);
    const exported = CsvParser.stringifyRecords(draft.snapshot({ localized: true }).records);
    assert.deepEqual(Array.from(parser.parse(exported, { locale }).rows, row => row.Stamp),
      ['2026-03-15T21:15:12.123456Z', '2026-03-16T13:15:00.000001Z']);
  }
});

test('unpivoting equivalent 12-hour and 24-hour headings keeps the categories distinct', () => {
  const result = parser.flattenMatrix(read('X;1:30 PM;13:30\nA;3;5'), { headerRows: 1, headerColumns: 1 });
  const labels = result.rows.map(row => row[result.fields.column]);
  assert.equal(new Set(CsvParser.temporalColumn(labels, true) ?? labels).size, 2);
});

test('editable records round-trip without type coercion, trimming or merging repeated headers', () => {
  for (const delimiter of [',', ';', '|', '\t']) {
    const records = [
      [' Год ', 'A', 'A', '', '__proto__'],
      [' 001 ', '0', 'x' + delimiter + 'y', 'a "quote"\r\nand a line', ''],
      ['', '', '', '', ''],
      ['\n', '\r', '  ', '1,23', '"""'],
      ['short', ''],
      ['']
    ];
    const csv = CsvParser.stringifyRecords(records, delimiter);
    const matrix = read('\uFEFF\n' + csv);
    assert.equal(matrix.delimiter, delimiter);
    assert.equal(matrix.width, 5);
    assert.deepEqual(structuredClone(matrix.records), records);
  }
  assert.equal(CsvParser.stringifyRecords([]), '');
  assert.equal(read(CsvParser.stringifyRecords([['\uFEFFa', 'b'], [1, 0]])).records[0][0], '\uFEFFa');
});

test('one-column CSV keeps grouped values in one cell before the input format is selected', () => {
  for (const token of ['1,234.56', '1,234,567', '1.234,56', '1 234,56']) {
    const table = read('Amount\n' + token);
    assert.equal(table.width, 1, token);
    assert.equal(table.records[1][0], token);
  }
});

test('source format determines cell alignment and display independently, even within mixed columns', () => {
  const raw = 'Date;Value;Time\n03/16/2026;1,234.50;2:30 PM\n03/04/2026;12.50;12:00 AM\nn/a;ref 2.5;24:01';
  const matrix = read(raw);
  matrix.format = CsvParser.sourceFormat('ru-RU');
  const draft = createCsvDraft(matrix, 'ru-RU');
  for (const col of [0, 1, 2]) {
    assert.equal(draft.cell(1, col).kind, 'text');
    assert.equal(draft.display(1, col), matrix.records[1][col]);
  }
  assert.equal(draft.display(2, 0), '03.04.2026');
  draft.changeFormat({ ...draft.format, decimal: '.' }, 'decimal');
  assert.equal(draft.display(2, 1), '12,50');
  assert.equal(draft.cell(1, 1).kind, 'text');
  draft.changeFormat(CsvParser.sourceFormat('en-US'), 'US');
  assert.deepEqual([0, 1, 2].map(c => draft.cell(1, c).kind), ['date', 'number', 'time']);
  assert.deepEqual(structuredClone(draft.snapshot({ localized: true }).records), [
    ['Date', 'Value', 'Time'], ['16.03.2026', '1 234,50', '14:30'],
    ['04.03.2026', '12,50', '00:00'], ['n/a', 'ref 2.5', '24:01']
  ]);
  assert.deepEqual(structuredClone(draft.snapshot().records), structuredClone(read(raw).records));
  assert.equal(draft.editedInPlace, false);
  assert.equal(draft.undo(), 'US');
  assert.equal(draft.cell(1, 0).kind, 'text');
  assert.equal(draft.display(2, 1), '12,50');
  assert.equal(draft.undo(), 'decimal');
  assert.equal(draft.dirty, false);
  draft.redo();
  draft.redo();
  assert.equal(draft.display(1, 1), '1 234,50');
});

test('explicit grouping is strict and reuses the original digit strings for download', () => {
  const display = CsvParser.sourceFormat('en-US');
  const local = CsvParser.sourceFormat('ru-RU');
  for (const mark of [' ', '\u00a0', '\u202f', '\u2009', '.', "'", '’']) {
    const grouping = mark.trim() ? (mark === '.' ? '.' : "'") : 'space';
    const readCell = CsvParser.cellReader({ ...local, grouping }, display);
    const result = readCell('-1' + mark + '234' + mark + '567,800');
    assert.equal(result.value, -1234567.8);
    assert.equal(result.text, '-1,234,567.800');
    for (const bad of ['12' + mark + '34,5', '1' + mark + '23' + mark + '456', '1 2 3', '1,234.50', '0xFF', '1e500']) {
      assert.equal(readCell(bad).kind, 'text', bad);
      assert.equal(readCell(bad).text, bad);
    }
  }
  const none = CsvParser.cellReader({ ...display, grouping:'none' }, local);
  assert.equal(none('1,234').kind, 'text');
  assert.equal(none('  +001.250e-6 ').text, '  +001,250e-6 ');
  assert.equal(none('123456789012345678.123456').text, '123456789012345678,123456');
  assert.equal(CsvParser.cellReader(display, local)('1,234').value, 1234);
  assert.equal(CsvParser.cellReader(local, display)('1,234').value, 1.234);
});

test('localized edits, pasted ranges and sorting use the selected source order and clock', () => {
  const matrix = read('Date;Amount;Time\n12/16/2025;1,234.50;2:30 PM\n03/04/2026;100.00;9:30 AM');
  matrix.format = CsvParser.sourceFormat('en-US');
  const draft = createCsvDraft(matrix, 'ru-RU');
  draft.sort(0, 'desc', { locale: 'ru-RU' });
  assert.equal(draft.display(1, 0), '04.03.2026');
  draft.sort(1, 'desc', { locale: 'ru-RU' });
  assert.equal(draft.display(1, 1), '1 234,50');
  draft.set(1, 1, '5 432,10', {});
  assert.equal(draft.get(1, 1), '5,432.10');
  const block = pasteCsvCells(draft, '17.04.2026 14:30\t0,012\t00:05', { row: 2, column: 0 }, ',', parser);
  draft.replace(block.matrix);
  assert.equal(draft.display(2, 0), '17.04.2026 14:30');
  assert.equal(draft.display(2, 1), '0,012');
  assert.equal(draft.display(2, 2), '00:05');
  assert.equal(draft.get(2, 2), '12:05 AM');
  draft.undo();
  assert.equal(draft.display(2, 2), '09:30');
  const other = createCsvDraft(draft.snapshot(), 'en-US');
  assert.equal(other.display(1, 1), '5,432.10');
  assert.equal(other.display(2, 0), '03/04/2026');
});

test('header detection skips titles and ignores quoted separators and decimal commas', () => {
  const csv = 'Отчёт\nРегион;"Месяц, квартал, год";Доля\nA;1,2;2,3';
  assert.equal(read(csv).delimiter, ';');
  assert.equal(read('A;B\n1,2;3,4').delimiter, ';');
  assert.equal(read('A,B;C\nX,Y;Z', ',').delimiter, ',');
  assert.equal(read('A;B\n x ;0').records[1][0], ' x ');
  assert.equal(parser.readMatrix('A;B\n x ;0').records[1][0], 'x');
  assert.throws(() => read('A;B\n"open;1'), /кавычки/);
  assert.throws(() => read('A;B\n'), /строка данных/);
  assert.throws(() => read('A\n'), /строка данных/);
  assert.throws(() => parser.readMatrix('A\nB'), /Для преобразования/);
});

test('one-column observations open as a table and parse without splitting decimal commas', () => {
  for (const [text, decimal] of [
    ['\uFEFFБалл\r\n-1,5\r\n0\r\n2,5\r\n2,5\r\n', ','],
    ['Балл\n-1.5\n0\n2.5\n2.5', '.'],
    ['Балл\n-1,5\n0\n2,5\n2,5', ','],
  ]) {
    const table = read(text);
    assert.equal(table.width, 1);
    assert.equal(table.records.length, 5);
    const expected = [-1.5, 0, 2.5, 2.5].map(Балл => ({ Балл }));
    assert.deepEqual(structuredClone(parser.parse(text, { decimal }).rows), expected);
    assert.deepEqual(structuredClone(parser.parse(text, { decimal, delimiter: table.delimiter, autoDelimiter: false }).rows), expected);
    assert.throws(() => parser.flattenMatrix(table, {headerRows: 1, headerColumns: 1}));
  }
  assert.equal(read('Балл\n1\n0,5').width, 1);
  assert.equal(read('Балл\n0,5').width, 1);
  assert.equal(read('Балл\n0,5', ',').width, 2);
  assert.equal(read('Балл,Вес\n0,5').width, 2);
  assert.equal(read('Балл\n' + '1\n'.repeat(10000)).records.length, 10001);
  assert.throws(() => read('Балл\n' + '1\n'.repeat(10001)), /10 000 строк/);
});

test('single-column exports preserve punctuation in the header and empty records on reimport', () => {
  const records = [['Температура, °C'], ['-1,5'], [''], ['0']];
  const rows = records.slice(1).map(([v]) => ({ [records[0][0]]: v || null }));
  for (const delimiter of [',', ';', '|', '\t']) {
    const csv = CsvParser.stringifyRecords(records, delimiter);
    assert.deepEqual(structuredClone(read(csv).records), records);
    assert.deepEqual(structuredClone(read(CsvParser.stringify(rows, { delimiter })).records), records);
  }
});

test('safe column names remain unique after cleaning and filling empty headers', () => {
  const headers = ['A.B', 'A[B]', ' ', 'col3', '__proto__', '  x   y  ', 'AB', ''];
  assert.deepEqual([...parser.uniqueColumnNames(headers)],
    ['AB', 'AB 2', 'col3', 'col3 2', '__proto__ 2', 'x y', 'AB 3', 'col8']);
});

test('table limits exclude the header, count ragged rows at full width and never truncate', () => {
  assert.deepEqual({ ...CsvParser.limits }, { rows: 10000, columns: 100, cells: 200000, bytes: 10485760 });
  const wide = Array(100).fill('X').join(',');
  const exact = wide + '\n' + 'a,b\n'.repeat(2000);
  assert.equal(read(exact).records.length, 2001);
  assert.throws(() => read(exact + 'a,b'), /200 000 ячеек/);
  assert.throws(() => read('a,b\n'.repeat(2001) + wide), /200 000 ячеек/);
  assert.throws(() => read(wide + ',X\n1,2'), /100 столбцов/);
  const tall = 'a,b\n' + '"x\ny",0\n'.repeat(10000);
  assert.equal(read(tall).records.length, 10001);
  assert.throws(() => read(tall + 'a,b'), /10 000 строк/);
  assert.doesNotThrow(() => parser.checkSize(10000, 20));
  assert.throws(() => parser.checkSize(10000, 21), /200 000 ячеек/);
  assert.throws(() => read('a,b\n1,' + 'ю'.repeat(CsvParser.limits.bytes / 2)), /10 МиБ/);
  const localized = CsvParser.create({ translate: key => 'translated ' + key });
  assert.throws(() => localized.checkSize(10001, 2), { message: 'translated В таблице больше 10 000 строк данных.' });
});

test('unpivot checks full output dimensions before emitting even a five-row sample', () => {
  const preview = (matrix, headerColumns = 1) => parser.flattenMatrix(matrix,
    { headerRows: 1, headerColumns, limit: 5, checkLimits: true });
  const matrix = read('Name,A,B\n' + 'x,0,1\n'.repeat(5000));
  const flat = preview(matrix);
  assert.equal(flat.rows.length, 5);
  assert.equal(flat.rowCount, 10000);
  matrix.records.push(['y', '0', '2']);
  assert.throws(() => preview(matrix), /10 000 строк/);
  // Extra labels for repeated headers contribute to both width and cell count.
  const repeated = (rows, width) => ({ records: Array(rows + 1).fill(Array(width).fill('x')), width });
  assert.throws(() => preview(repeated(2, 99), 98), /100 столбцов/);
  assert.throws(() => preview(repeated(5000, 20), 18), /200 000 ячеек/);
  const longHeader = read('Name,' + 'x'.repeat(11000) + '\n' + 'a,0\n'.repeat(1000));
  assert.throws(() => preview(longHeader), /10 МиБ/);
});

test('sorting moves whole records by numeric value, keeping equal and empty cells stable', () => {
  const draft = createCsvDraft(read('Код;Сумма\nА;1 000,5\nБ;\nВ;2,5\nГ;-1,25\nД;02,50\nЕ;0\nЖ;  '));
  const options = { decimal: ',', locale: 'ru-RU' };
  const original = structuredClone(draft.snapshot().records);
  const order = (...indices) => assert.deepEqual(structuredClone(draft.snapshot().records),
    [original[0], ...indices.map(i => original[i])]);
  assert.equal(draft.sort(1, 'asc', options, 'ascending'), true);
  order(4, 6, 3, 5, 1, 2, 7);
  assert.equal(draft.editedInPlace, true);
  assert.equal(draft.sort(1, 'desc', options, 'descending'), true);
  order(1, 3, 5, 6, 4, 2, 7);
  assert.equal(draft.undo(), 'descending');
  order(4, 6, 3, 5, 1, 2, 7);
  assert.equal(draft.sort(1, 'asc', options, 'unchanged'), false);
  assert.equal(draft.canRedo, true);
  assert.equal(draft.undo(), 'ascending');
  order(1, 2, 3, 4, 5, 6, 7);
  assert.equal(draft.dirty, false);
});

test('sorting uses the chosen decimal separator, local date order and natural text comparison', () => {
  const cases = [
    ['ru-RU', ',', ['1.200', '30', '2'], ['2', '30', '1.200']],
    ['en-US', '.', ['1.200', '30', '2'], ['1.200', '2', '30']],
    ['ru-RU', ',', ['01/12/2025', '20/12/2024', '09/01/2025'], ['20/12/2024', '09/01/2025', '01/12/2025']],
    ['en-US', '.', ['09/01/2025', '12/20/2024', '01/12/2025'], ['12/20/2024', '01/12/2025', '09/01/2025']],
    ['en-US', '.', ['03/16/2026 2:30:00.123456 PM', '2026-03-16T14:30:00.123Z'],
      ['2026-03-16T14:30:00.123Z', '03/16/2026 2:30:00.123456 PM']],
    ['ru-RU', ',', ['2', 'Ячейка 10', 'Акт', 'Ячейка 2'], ['2', 'Акт', 'Ячейка 2', 'Ячейка 10']]
  ];
  for (const [locale, decimal, values, expected] of cases) {
    const records = [['Key', 'ID'], ...values.map((v, i) => [v, String(i)])];
    const draft = createCsvDraft({ records, width: 2, delimiter: ';' });
    draft.sort(0, 'asc', { decimal, locale });
    assert.deepEqual(Array.from(draft.snapshot().records.slice(1), row => row[0]), expected);
  }
});

test('undoing a deletion restores rows in their sorted positions and keeps edits and column identities', () => {
  const draft = draftWithRows({ originalColumns: ['A', 'A 2', 'col3', 'D', 'E'] });
  const snapshot = () => structuredClone(draft.snapshot());
  const options = { decimal: '.', locale: 'en-US' };
  const initial = snapshot();
  draft.remove(new Set([2]), new Set([0, 2]), 'trim');
  const trimmed = snapshot();
  draft.set(2, 1, 'd9', 'edit');
  const edited = snapshot();
  draft.sort(1, 'desc', options, 'sort');
  const sorted = snapshot();
  assert.deepEqual(sorted.originalColumns, ['A 2', 'D', 'E']);
  assert.deepEqual(sorted.records, [
    ['A', 'D', 'E'], ['b3', 'd9', 'e3'], ['b4', 'd4', 'e4'], ['b1', 'd1', 'e1']
  ]);
  draft.remove(new Set([2]), new Set([0]), 'remove');
  const reduced = snapshot();
  assert.deepEqual(reduced.records, [['D', 'E'], ['d9', 'e3'], ['d1', 'e1']]);
  for (const [step, expected] of [['remove', sorted], ['sort', edited], ['edit', trimmed], ['trim', initial]]) {
    assert.equal(draft.undo(), step);
    assert.deepEqual(snapshot(), expected);
  }
  for (const [step, expected] of [['trim', trimmed], ['edit', edited], ['sort', sorted], ['remove', reduced]]) {
    assert.equal(draft.redo(), step);
    assert.deepEqual(snapshot(), expected);
  }
  draft.undo();
  draft.sort(0, 'asc', options, 'another sort');
  assert.equal(draft.canRedo, false);
});

test('sorting a flat table spans every page without changing matrix roles or delimiter', () => {
  const records = [['City', 'Year', 'Value'], ...Array.from({ length: 125 },
    (_, i) => ['City ' + i, '2026', String(125 - i)])];
  const matrixFields = { row: 0, column: 1, value: 2 };
  const draft = createCsvDraft({ records, width: 3, delimiter: '|', matrixFields });
  draft.sort(2, 'asc', { decimal: '.', locale: 'en-US' });
  const sorted = structuredClone(draft.snapshot());
  assert.deepEqual(sorted.matrixFields, matrixFields);
  assert.equal(sorted.delimiter, '|');
  assert.deepEqual(sorted.records, [records[0], ...records.slice(1).reverse()]);
});

test('invalid selections leave both the table and the deletion history intact', () => {
  const draft = draftWithRows();
  const original = structuredClone(draft.snapshot());
  for (const [rows, columns] of [
    [[], []], [[0], [1]], [[-1], []], [[2, 5], []], [[1], [-1]], [[], [2, 5]], [[1.5], []], [[], [NaN]],
    [[1, 2, 3, 4], [0]], [[1], [0, 1, 2, 3, 4]], [[], [0, 1, 2, 3, 4]]
  ]) {
    assert.equal(draft.remove(new Set(rows), new Set(columns)), false);
    assert.deepEqual(structuredClone(draft.snapshot()), original);
    assert.equal(draft.dirty, false);
    assert.equal(draft.canUndo, false);
  }
  const context = { page: 1 };
  assert.equal(draft.remove(new Set([1, 2, 4]), new Set([0, 2, 4]), context), true);
  assert.deepEqual([draft.rowCount, draft.width, draft.dirty, draft.canUndo], [1, 2, true, true]);
  assert.deepEqual(structuredClone(draft.snapshot().records), [['A', 'D'], ['b3', 'd3']]);
  assert.equal(draft.remove(new Set([1]), new Set()), false);
  assert.equal(draft.remove(new Set(), new Set([0, 1])), false);
  assert.deepEqual(draft.undo(), context);
  assert.deepEqual(structuredClone(draft.snapshot()), original);
  assert.deepEqual([draft.dirty, draft.canUndo], [false, false]);
});

test('deletions use visible indices and undo preserves edits and original field identities', () => {
  const names = ['A', 'A 2', 'col3', 'D', 'E'];
  const draft = draftWithRows({ originalColumns: [...names] });
  const first = { page: 2, scrollLeft: 35 }, second = { page: 0 };
  draft.set(3, 3, 'before');
  assert.equal(draft.remove(new Set([3, 1]), new Set([2, 0]), first), true);
  assert.deepEqual([draft.rowCount, draft.width, draft.get(1, 0), draft.get(2, 2)], [2, 3, 'b2', 'e4']);
  assert.equal(draft.remove(new Set([1]), new Set([1]), second), true);
  draft.set(0, 0, 'Renamed');
  draft.set(1, 1, 'after');
  const smallest = structuredClone(draft.snapshot());
  assert.deepEqual(smallest.records, [['Renamed', 'E'], ['b4', 'after']]);
  assert.deepEqual(smallest.originalColumns, ['A 2', 'E']);
  assert.equal(smallest.width, 2);
  assert.equal(smallest.delimiter, ';');
  assert.deepEqual(draft.undo(), second);
  assert.equal(draft.canUndo, true);
  assert.deepEqual([...draft.snapshot().originalColumns], ['A 2', 'D', 'E']);
  assert.deepEqual(structuredClone(draft.snapshot().records), [
    ['Renamed', 'D', 'E'], ['b2', 'd2', 'e2'], ['b4', 'd4', 'after']
  ]);
  draft.set(1, 1, 'between');
  assert.deepEqual(draft.undo(), first);
  assert.deepEqual([draft.rowCount, draft.width, draft.dirty, draft.canUndo], [4, 5, true, false]);
  assert.deepEqual([...draft.snapshot().originalColumns], names);
  assert.deepEqual([draft.get(0, 1), draft.get(2, 3), draft.get(3, 3), draft.get(4, 4)],
    ['Renamed', 'between', 'before', 'after']);
});

test('undo restores only deletions and retains later edits to surviving cells', () => {
  const draft = draftWithRows();
  assert.equal(draft.remove(new Set([2]), new Set()), true);
  draft.set(2, 1, '0');
  draft.undo();
  assert.equal(draft.get(2, 1), 'b2');
  assert.equal(draft.get(3, 1), '0');
  assert.equal(draft.dirty, true);
  assert.equal(draft.canUndo, false);
});

test('redo replays deletions in order and keeps edits attached to their original cells', () => {
  const draft = draftWithRows();
  const history = () => [draft.canUndo, draft.canRedo];
  assert.deepEqual(history(), [false, false]);
  assert.equal(draft.undo(), undefined);
  assert.equal(draft.redo(), undefined);
  assert.equal(draft.dirty, false);
  draft.remove(new Set([1, 3]), new Set([0]));
  draft.remove(new Set([1]), new Set([0, 1]));
  draft.set(1, 0, 'edited d4');
  const after = structuredClone(draft.snapshot());
  assert.deepEqual(history(), [true, false]);
  draft.undo();
  assert.deepEqual(history(), [true, true]);
  draft.undo();
  assert.deepEqual(history(), [false, true]);
  assert.equal(draft.get(4, 3), 'edited d4');
  assert.equal(draft.remove(new Set([0]), new Set()), false);
  assert.equal(draft.canRedo, true);
  draft.redo();
  assert.deepEqual(history(), [true, true]);
  assert.deepEqual([draft.rowCount, draft.width, draft.get(2, 2)], [2, 4, 'edited d4']);
  draft.redo();
  assert.deepEqual(history(), [true, false]);
  assert.equal(draft.redo(), undefined);
  assert.deepEqual(structuredClone(draft.snapshot()), after);
});

test('a new deletion or cell edit after undo clears the redo branch', () => {
  for (const change of ['remove', 'set']) {
    const draft = draftWithRows();
    draft.remove(new Set([1]), new Set([1]));
    draft.undo();
    assert.equal(draft.canRedo, true);
    if (change === 'remove') draft.remove(new Set([4]), new Set([4]));
    else draft.set(1, 1, 'kept');
    assert.equal(draft.canRedo, false);
    const snapshot = structuredClone(draft.snapshot());
    draft.redo();
    assert.deepEqual(structuredClone(draft.snapshot()), snapshot);
    assert.equal(draft.get(1, 1), change === 'remove' ? 'b1' : 'kept');
  }
});

test('flat table roles track moved, removed and restored columns', () => {
  const draft = draftWithRows({ matrixFields: { row: 1, column: 3, value: 4 } });
  const fields = () => ({ ...draft.snapshot().matrixFields });
  assert.equal(draft.remove(new Set(), new Set([3, 0])), true);
  assert.deepEqual(fields(), { row: 0, column: -1, value: 2 });
  assert.equal(draft.remove(new Set(), new Set([2])), true);
  assert.deepEqual(fields(), { row: 0, column: -1, value: -1 });
  draft.undo();
  assert.deepEqual(fields(), { row: 0, column: -1, value: 2 });
  assert.equal(draft.remove(new Set(), new Set([0])), true);
  assert.deepEqual(fields(), { row: -1, column: -1, value: 1 });
  draft.undo();
  draft.undo();
  assert.deepEqual(fields(), { row: 1, column: 3, value: 4 });
});

test('pasting beyond the last visible cell grows the grid and preserves the remaining field identities', () => {
  const draft = draftWithRows({ originalColumns: ['A', 'A 2', 'col3', 'D', 'E'] });
  draft.remove(new Set([1, 3]), new Set([1, 2]));
  const original = structuredClone(draft.snapshot());
  const block = '0\t1,5\t\r\n"one\ttwo"\tX';
  const paste = pasteCsvCells(draft, block, { row: 2, column: 2 }, ',', parser);
  assert.equal(paste.wholeTable, false);
  assert.deepEqual(structuredClone(draft.snapshot()), original);
  const expected = {
    records: [
      ['A', 'D', 'E', '', ''],
      ['a2', 'd2', 'e2', '', ''],
      ['a4', 'd4', '0', '1,5', ''],
      ['', '', 'one\ttwo', 'X', '']
    ],
    width: 5, delimiter: ';', originalColumns: ['A', 'D', 'E', null, null]
  };
  const context = { before: { page: 0 }, after: { page: 1 } };
  draft.replace(paste.matrix, context);
  assert.deepEqual(structuredClone(draft.snapshot()), expected);
  assert.equal(draft.undo(), context);
  assert.deepEqual(structuredClone(draft.snapshot()), original);
  assert.equal(draft.redo(), context);
  assert.deepEqual(structuredClone(draft.snapshot()), expected);
});

test('pasting in the first header replaces the full grid only after clearing, and both steps undo', () => {
  const draft = draftWithRows({ originalColumns: ['A', 'A 2', 'col3', 'D', 'E'] });
  const original = structuredClone(draft.snapshot());
  const target = { row: 0, column: 0 };
  const inPlace = pasteCsvCells(draft, 'Name\tValue\nA\t3', target, '.', parser);
  assert.equal(inPlace.wholeTable, false);
  assert.equal(inPlace.matrix.records[4][4], 'e4');
  const empty = draft.snapshot();
  for (const row of empty.records) row.fill('');
  draft.replace(empty, 'clear');
  assert.equal(draft.empty, true);
  const paste = pasteCsvCells(draft, 'City;Amount\r\nParis;1,5\r\nNice;0', target, ',', parser);
  assert.equal(paste.wholeTable, true);
  draft.replace(paste.matrix, 'paste');
  const fresh = {
    records: [['City', 'Amount'], ['Paris', '1,5'], ['Nice', '0']], width: 2, delimiter: ';'
  };
  assert.deepEqual(structuredClone(draft.snapshot()), fresh);
  assert.equal(draft.undo(), 'paste');
  assert.deepEqual(structuredClone(draft.snapshot()), structuredClone(empty));
  assert.equal(draft.undo(), 'clear');
  assert.deepEqual(structuredClone(draft.snapshot()), original);
  assert.equal(draft.dirty, false);
  assert.equal(draft.redo(), 'clear');
  assert.equal(draft.empty, true);
  assert.equal(draft.redo(), 'paste');
  assert.deepEqual(structuredClone(draft.snapshot()), fresh);
});

test('whole-table paste works without a draft and pads a single cell to an editable grid', () => {
  const paste = pasteCsvCells(null, '1,25', null, ',', parser);
  assert.equal(paste.wholeTable, true);
  assert.deepEqual(structuredClone(paste.matrix), {
    records: [['1,25', ''], ['', '']], delimiter: ',', width: 2
  });
  const draft = draftWithRows({ matrixFields: { row: 0, column: 1, value: 2 } });
  assert.equal(pasteCsvCells(draft, '', null, '.', parser), null);
  const replacement = pasteCsvCells(draft, 'A,B\nX,1', null, '.', parser);
  assert.equal(replacement.wholeTable, true);
  assert.equal(replacement.matrix.matrixFields, undefined);
  assert.equal(draft.flat, true);
  assert.equal(draft.dirty, false);
});

test('a pasted column can be sorted and trimmed to one observation without adding a blank field', () => {
  const { matrix } = pasteCsvCells(null, 'Балл\n2,5\n-1,5\n0', null, ',', parser);
  assert.equal(matrix.width, 1);
  const draft = createCsvDraft(matrix);
  draft.sort(0, 'asc', { decimal: ',', locale: 'ru-RU' });
  assert.deepEqual(structuredClone(draft.snapshot().records), [['Балл'], ['-1,5'], ['0'], ['2,5']]);
  assert.equal(draft.remove(new Set([1, 3]), new Set(), 'trim'), true);
  assert.deepEqual(structuredClone(draft.snapshot().records), [['Балл'], ['0']]);
  assert.equal(draft.remove(new Set([1]), new Set()), false);
  assert.equal(draft.remove(new Set(), new Set([0])), false);
  assert.equal(draft.undo(), 'trim');
  assert.equal(draft.rowCount, 3);
  const wide = draftWithRows({ originalColumns: ['A', 'B', 'C', 'D', 'E'] });
  assert.equal(wide.remove(new Set(), new Set([0, 1, 2, 3]), 'narrow'), true);
  assert.deepEqual(structuredClone(wide.snapshot().originalColumns), ['E']);
  assert.equal(wide.undo(), 'narrow');
  assert.equal(wide.width, 5);
});

test('paste checks the combined rectangle and serialized byte size before modifying a draft', () => {
  const draft = draftWithRows();
  const target = { row: 4, column: 4 };
  const original = structuredClone(draft.snapshot());
  const paste = text => pasteCsvCells(draft, text, target, '.', parser);
  assert.equal(paste('\t'.repeat(95)).matrix.width, 100);
  assert.throws(() => paste('\t'.repeat(96)), /100 столбцов/);
  assert.throws(() => paste('x\n'.repeat(9998)), /10 000 строк/);
  assert.throws(() => paste('\t'.repeat(95) + '\n' + 'x\n'.repeat(1997)), /200 000 ячеек/);
  assert.deepEqual(structuredClone(draft.snapshot()), original);
  assert.equal(draft.canUndo, false);
  const nearLimit = createCsvDraft({
    records: [['A', 'B'], ['x'.repeat(CsvParser.limits.bytes - 12), '']], width: 2, delimiter: ';'
  });
  const bottomRight = { row: 1, column: 1 };
  assert.doesNotThrow(() => pasteCsvCells(nearLimit, 'юю', bottomRight, '.', parser));
  assert.throws(() => pasteCsvCells(nearLimit, 'ююю', bottomRight, '.', parser), /10 МиБ/);
  assert.equal(nearLimit.get(1, 1), '');
  assert.equal(nearLimit.dirty, false);
});

test('recorded cell edits follow deletions and grid replacements through undo and redo', () => {
  const draft = draftWithRows({ matrixFields: { row: 1, column: 3, value: 4 } });
  const snapshot = () => structuredClone(draft.snapshot());
  const original = snapshot();
  draft.set(1, 1, draft.get(1, 1), 'no change');
  assert.equal(draft.canUndo, false);
  draft.remove(new Set([1]), new Set([0, 2]), 'delete');
  const reduced = snapshot();
  const old = draft.get(1, 1);
  assert.equal(old, 'd2');
  draft.set(1, 1, 'edited', 'edit');
  const edited = snapshot();
  const context = { before: { sourceText: 'old' }, after: { sourceText: 'new' } };
  draft.replace(read('New|Count\nParis|0'), context);
  const imported = snapshot();
  assert.equal(draft.flat, false);
  assert.equal(draft.delimiter, '|');
  for (const [step, expected] of [[context, edited], ['edit', reduced], ['delete', original]]) {
    assert.equal(draft.undo(), step);
    assert.deepEqual(snapshot(), expected);
  }
  assert.equal(draft.flat, true);
  for (const [step, expected] of [['delete', reduced], ['edit', edited], [context, imported]]) {
    assert.equal(draft.redo(), step);
    assert.deepEqual(snapshot(), expected);
  }
  draft.undo();
  draft.replace(read('Area;Count\nWest;2'), 'another import');
  assert.equal(draft.canRedo, false);
  assert.equal(draft.get(1, 0), 'West');
  assert.equal(draft.undo(), 'another import');
  assert.deepEqual(snapshot(), edited);
});

test('one cell focus groups keystrokes and native undo can leave a clean draft', () => {
  const draft = draftWithRows();
  const first = {}, second = {};
  const start = draft.get(1, 1);
  draft.set(1, 1, 'a', first);
  draft.set(1, 1, 'ab', first);
  draft.set(1, 1, start, first);
  assert.equal(draft.canUndo, false);
  assert.equal(draft.dirty, false);
  draft.set(1, 1, 'c', first);
  draft.set(1, 1, 'cd', first);
  draft.set(1, 1, 'ef', second);
  assert.equal(draft.undo(), second);
  assert.equal(draft.get(1, 1), 'cd');
  assert.equal(draft.undo(), first);
  assert.equal(draft.get(1, 1), start);
  assert.equal(draft.dirty, false);
});

test('trimmed table history keeps the last 50 edits and the draft marked as changed', () => {
  const draft = draftWithRows();
  for (let i = 1; i <= 55; i++) draft.set(1, 1, String(i), { i });
  for (let i = 55; i > 5; i--) assert.equal(draft.undo().i, i);
  assert.equal(draft.canUndo, false);
  assert.equal(draft.get(1, 1), '5');
  assert.equal(draft.dirty, true);
});

test('unpivot joins header levels with a slash and preserves units in the source', () => {
  const matrix = read('Год;2025;;2026;\nМесяц;Май;Июнь;Май;Май\nкВт\u00b7ч;1;2;3;4', ';');
  const { rows, fields } = parser.flattenMatrix(matrix, { headerRows: 2, headerColumns: 1 });
  assert.deepEqual(Array.from(rows, row => row[fields.column]),
    ['2025 / Май', '2025 / Июнь', '2026 / Май', '2026 / Май (2)']);
  assert.equal(rows[0][fields.row], 'кВт\u00b7ч');
});
