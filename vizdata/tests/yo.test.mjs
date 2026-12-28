import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = ['yo-dictionary', 'yo'].map(file =>
  readFileSync(new URL('../js/' + file + '.js', import.meta.url), 'utf8')).join('\n');
const yo = runInNewContext(source + '\nVizYo');
const restore = text => yo.replace(text, yo.find(text));

test('restores safe forms, preserving case, punctuation and any existing ё', () => {
  const text = 'Ежик шел к елке. Расчет, ОТЧЕТ, еще, ее, ребенка и трехколёсный велосипед.';
  const result = 'Ёжик шёл к ёлке. Расчёт, ОТЧЁТ, ещё, её, ребёнка и трёхколёсный велосипед.';
  assert.equal(restore(text), result);
  assert.equal(yo.find(result).length, 0);
});

test('leaves ambiguous words unchanged unless the specific occurrence was accepted', () => {
  const text = 'Все отчеты готовы. Все еще ждем объем продаж.';
  const matches = yo.find(text);
  const choices = Array.from(matches).filter(m => m.review);
  assert.deepEqual(choices.map(m => m.after), ['Всё', 'Всё', 'объём']);
  assert.equal(yo.replace(text, matches), 'Все отчёты готовы. Все ещё ждём объем продаж.');
  choices[1].accepted = choices[2].accepted = true;
  assert.equal(yo.replace(text, matches), 'Все отчёты готовы. Всё ещё ждём объём продаж.');
});

test('review takes priority over an automatic spelling and respects proper names', () => {
  const text = 'Артемов, небо, села, осел, Петр';
  const matches = yo.find(text);
  assert.equal(matches.length, 5);
  assert.ok(matches.every(m => m.review));
  assert.equal(yo.replace(text, matches), text);
  assert.equal(restore('Киев, ЕС, мед. училище'), 'Киев, ЕС, мед. училище');
});

test('a long word with multiple proposed letters needs only one decision per occurrence', () => {
  const word = 'четырехвесельного';
  const text = word + '{nbsp}экипажа и ' + word + ' ялика';
  const matches = yo.find(text);
  assert.equal(matches.length, 2);
  assert.ok(matches.every(m => m.review && m.after === 'четырёхвёсельного'));
  matches[1].accepted = true;
  assert.equal(yo.replace(text, matches), word + '{nbsp}экипажа и четырёхвёсельного ялика');
});

test('preserves codes, identifiers, links, email addresses and other typography', () => {
  const prefix = 'https://пример.рф/отчет отчет@пример.рф {value} {елка} {shy}{nbhy}{zwsp} отчет_2025 20елка ';
  assert.equal(restore(prefix + '"Отчет"{br}еще{nbsp}один - 12.50 USD'),
    prefix + '"Отчёт"{br}ещё{nbsp}один - 12.50 USD');
});
