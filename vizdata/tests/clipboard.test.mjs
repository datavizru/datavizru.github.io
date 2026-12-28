import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../js/csv.js', import.meta.url), 'utf8');
const CsvParser = vm.runInNewContext(source + '\nCsvParser', { TextEncoder });
const parser = CsvParser.create();
const paste = (text, options) => structuredClone(parser.readClipboard(text, options));
const whole = { wholeTable: true };

const editor = readFileSync(new URL('../js/csv-editor.js', import.meta.url), 'utf8');
const readCsvClipboard = vm.runInNewContext(editor + '\nreadCsvClipboard');

test('one click reads the clipboard immediately and distinguishes empty text from an unavailable API', async () => {
  let calls = 0;
  const text = 'City\tUnits\nLondon\t4';
  const result = readCsvClipboard({ readText(){ calls++; return Promise.resolve(text); } });
  assert.equal(calls, 1);
  assert.equal(await result, text);
  assert.equal(await readCsvClipboard({ readText: async () => '' }), '');
  assert.equal(await readCsvClipboard(undefined), null);
});

test('a clipboard without readText can supply a plain text table without reading unrelated formats', async () => {
  const text = 'A\tB\n1\t2';
  const clipboard = { read: async () => [
    { types: ['image/png'] },
    { types: ['text/html', 'text/plain'], getType: async type => {
      assert.equal(type, 'text/plain');
      return new Blob([text]);
    } }
  ] };
  assert.equal(await readCsvClipboard(clipboard), text);
  assert.equal(await readCsvClipboard({ read: async () => [] }), '');
});

test('a denied clipboard request is not retried through another API', async () => {
  const denied = new DOMException('Denied', 'NotAllowedError');
  await assert.rejects(readCsvClipboard({
    readText: async () => { throw denied; },
    read: () => assert.fail('Unexpected second prompt')
  }), { name: 'NotAllowedError' });
});

test('pasting spreadsheet ranges preserves quoted line breaks, tabs, whitespace and empty cells', () => {
  const text = '\uFEFF Город \t0\t\t\r\n"Север\r\n""Юг"""\t"до\tпосле"\t12,34\t \r\n\r\n\t\t01\t';
  for (const options of [{}, whole]) {
    assert.deepEqual(paste(text, options), {
      delimiter: '\t', width: 4, records: [
        [' Город ', '0', '', ''],
        ['Север\r\n"Юг"', 'до\tпосле', '12,34', ' '],
        ['', '', '', ''],
        ['', '', '01', '']
      ]
    });
  }
});

test('one row or one column can be pasted with or without a terminating line break', () => {
  for (const lineBreak of ['\n', '\r', '\r\n']) {
    for (const end of ['', lineBreak]) {
      assert.deepEqual(paste('a\t\t0\t' + end).records, [['a', '', '0', '']]);
      assert.deepEqual(paste(['', 'x', '', 'y'].join(lineBreak) + end).records, [[''], ['x'], [''], ['y']]);
    }
    assert.deepEqual(paste('x' + lineBreak + lineBreak).records, [['x'], ['']]);
  }
  assert.deepEqual(paste(''), { records: [], width: 0, delimiter: '\t' });
  assert.deepEqual(paste('""').records, [['']]);
  assert.deepEqual(paste('a\tb\nc').records, [['a', 'b'], ['c', '']]);
});

test('cell pastes keep punctuation and numbers literal, even across a column of values', () => {
  for (const text of ['Иванов, Иван', '1,234', '1,25', 'a;b|c', ' 0 ']) {
    assert.deepEqual(paste(text).records, [[text]]);
    assert.deepEqual(paste(text + '\r\n', whole).records, [[text]]);
  }
  assert.deepEqual(paste('А,Б\nВ,Г').records, [['А,Б'], ['В,Г']]);
  assert.deepEqual(paste('1,25\n-2,50', { ...whole, decimal: ',' }).records, [['1,25'], ['-2,50']]);
  assert.deepEqual(paste('Сумма\n1,25\n2,50', whole).records, [['Сумма'], ['1,25'], ['2,50']]);
});

test('whole-table paste recognizes CSV and DSV and gives unquoted tabs priority', () => {
  assert.deepEqual(paste('Name,Note\n"X, Y","one\ttwo"\n', whole), {
    delimiter: ',', width: 2, records: [['Name', 'Note'], ['X, Y', 'one\ttwo']]
  });
  assert.deepEqual(paste('Name,Note,Tag\tScore\nA,B,C\t3,4', whole).records,
    [['Name,Note,Tag', 'Score'], ['A,B,C', '3,4']]);
  assert.deepEqual(paste('a|b\r\n\r\nx|y\r\n', whole), {
    delimiter: '|', width: 2, records: [['a', 'b'], ['', ''], ['x', 'y']]
  });
  assert.deepEqual(paste('1,25;3,75\n4,2;0,1', { ...whole, decimal: ',' }).records,
    [['1,25', '3,75'], ['4,2', '0,1']]);
  assert.deepEqual(paste('Name,Value\nx,"1,25"', { ...whole, decimal: ',' }).records,
    [['Name', 'Value'], ['x', '1,25']]);
});

test('clipboard ranges respect table limits, count blank rows and reject unclosed quotes', () => {
  const column = 'Name\n' + '\n'.repeat(10000);
  assert.equal(paste(column).records.length, 10001);
  assert.throws(() => paste(column + 'x'), /10 000 строк/);
  assert.throws(() => paste('\t'.repeat(100)), /100 столбцов/);
  assert.throws(() => paste('X,'.repeat(100) + 'X\nx,y', whole), /100 столбцов/);
  assert.throws(() => paste('\t'.repeat(99) + '\n'.repeat(2002)), /200 000 ячеек/);
  assert.throws(() => paste('Я'.repeat(CsvParser.limits.bytes / 2 + 1)), /10 МиБ/);
  assert.throws(() => paste('a\t"open\nline'), /кавычки/);
});
