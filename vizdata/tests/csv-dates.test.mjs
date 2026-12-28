import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../js/csv.js', import.meta.url), 'utf8');
const csv = vm.runInNewContext(source + '\nCsvParser');

test('CSV source order resolves ambiguous dates independently of the display locale', () => {
  for (const [locale, order] of [['ru-RU', 'dmy'], ['en-GB', 'dmy'], ['en-US', 'mdy'], ['ja-JP', 'ymd']]) {
    assert.equal(csv.dateOrder(locale), order);
    const format = csv.temporalFormatter(locale);
    const stamp = '2026-03-04T14:30:12.123456Z';
    assert.equal(csv.normalizeDate(format(stamp), order), stamp);
  }
  for (const sep of ['.', '/', '-']) {
    assert.equal(csv.normalizeDate(['3', '04', '2026'].join(sep), 'mdy'), '2026-03-04');
    assert.equal(csv.normalizeDate(['3', '04', '2026'].join(sep), 'dmy'), '2026-04-03');
    assert.equal(csv.normalizeDate(['2026', '3', '04'].join(sep), 'ymd'), '2026-03-04');
  }
  assert.equal(csv.normalizeDate('03/16/2026, 2:30 PM', 'mdy', '12'), '2026-03-16T14:30:00.000Z');
  assert.equal(csv.normalizeDate('16.03.2026 14:30', 'dmy', '24'), '2026-03-16T14:30:00.000Z');
});

test('CSV ordering and clock overrides reject mismatches without rolling over the calendar', () => {
  for (const [raw, order] of [
    ['03/16/2026', 'dmy'], ['16.03.2026', 'mdy'], ['16/03/2026', 'ymd'], ['2026/03/16', 'dmy'],
    ['31.04.2026', 'dmy'], ['2025/2/29', 'ymd'], ['03/04-2026', 'mdy'], ['03/04/26', 'mdy'],
    ['003/04/2026', 'mdy'], ['2026/04/003', 'ymd'], ['2026-04-01T24:00Z', 'ymd']
  ]) assert.equal(csv.normalizeDate(raw, order), null, raw);
  for (const [time, clock] of [['2:30 PM', '24'], ['14:30', '12'], ['2:30', '12'], ['13:30 PM', '12']]) {
    assert.equal(csv.normalizeTime(time, clock), null, time);
    assert.equal(csv.normalizeDate('4-3-2026 ' + time, 'dmy', clock), null, time);
  }
  assert.equal(csv.normalizeTime('12:00 AM', '12'), '00:00');
  assert.equal(csv.normalizeTime('12:00 PM', '12'), '12:00');
  assert.equal(csv.normalizeTime('2:01:02.30', '24'), '02:01:02.30');
  assert.equal(csv.normalizeDate('2026-03-16T00:15:12.123456+03:00', 'dmy', '12'),
    '2026-03-15T21:15:12.123456Z');
});

test('source formats apply consistently to complete columns, ignoring empty cells', () => {
  const rows = [
    ['03/16/2026', '2:30 PM', '03/16/2026 2:30 PM', '12:00 AM'],
    ['', '', '', ''],
    ['03/04/2026', '9:15 AM', '03/04/2026 9:15 AM', '22:30']
  ];
  assert.equal(csv.normalizeTemporalColumns(rows, rows[0].keys(), 'ru-RU', 'mdy', '12'), true);
  assert.deepEqual(rows, [
    ['2026-03-16', '14:30', '2026-03-16T14:30:00.000Z', '12:00 AM'],
    ['', '', '', ''],
    ['2026-03-04', '09:15', '2026-03-04T09:15:00.000Z', '22:30']
  ]);
});
