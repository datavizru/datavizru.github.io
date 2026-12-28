import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../js/typograph.js', import.meta.url), 'utf8');
const { format, formatField, defaults } = runInNewContext(source + '\nVizTypograph');
const nb = '\u00a0';

test('typograph chooses quote pairs from the text and supports overriding them', () => {
  assert.equal(format('Он сказал: "Роман "Дым""'), 'Он сказал: «Роман „Дым“»');
  assert.equal(format('He said "read "Smoke""'), 'He said “read ‘Smoke’”');
  assert.equal(format('"London"', {quotes:'ru'}), '«London»');
  assert.equal(format('"Москва"', {quotes:'en'}), '“Москва”');
  assert.equal(format('"Москва"', {quotes:'keep'}), '"Москва"');
  assert.equal(format('Экран 15", "незакрытая'), 'Экран 15", "незакрытая');
});

test('typograph distinguishes dashes, ranges, negative numbers and identifiers', () => {
  assert.equal(format('Рост - 5-10 %, спад - -3 %'), 'Рост' + nb + '— 5–10%, спад' + nb + '— −3%');
  assert.equal(format('2019 - 2025, XI-XII, май-июль, среда - пятница'), '2019–2025, XI–XII, май–июль, среда–пятница');
  assert.equal(format('- Начало'), '—' + nb + 'Начало');
  const raw = 'X-20, COVID-19, северо-запад, 2026-12-17, 17.12.2026, 5 - 2 = 3';
  assert.equal(format(raw), raw);
  assert.equal(format('Рост - 5-10%, -1', {dash:false, ranges:false, minus:false}), 'Рост - 5-10%, -1');
});

test('typograph keeps special characters, facet templates, links and contact details intact', () => {
  const text = '{value}{nbsp}{zwsp}{shy}{nbhy}{br}x\\n&' +
    'nbsp;\\t\nhttps://a.example.com/2019-2025?q=-1&k=abc, v2.0.1, info+5-7@example.org, +7 (495) 123-45-67\uE000';
  assert.equal(format(text), text);
  assert.equal(format('  По   годам  {br}  - Москва  \r\n  12  %  '), 'По' + nb + 'годам{br}—' + nb + 'Москва\r\n12%');
});

test('typograph binds initials, short words, particles, numbers and units', () => {
  const raw = 'А. С. Пушкин в мае и в июне, было бы 10 км, №2';
  assert.equal(format(raw), 'А.С. Пушкин в мае и в июне, было бы 10 км, № 2');
  assert.equal(format(raw, {initials:false,shortWords:false,units:false}), raw);
  assert.equal(format('Growth in May, 4 km'), 'Growth in May, 4 km');
});

test('typograph normalizes punctuation and ordinary spaces separately', () => {
  assert.equal(format('  Готово  !?  ( тест ) ...   Да!!!  '), 'Готово?! (тест)… Да!');
  assert.equal(format('  Да!!!  ', {punctuation:false}), 'Да!!!');
  assert.equal(format('  Да!!!  ', {spaces:false}), '  Да!  ');
});

test('amount formatting is opt-in and does not change bare numbers', () => {
  assert.equal(format('12345.60 USD'), '12345.60 USD');
  assert.equal(format('12345.60 USD, 2300eur, 1 234 567 руб., 12345.60', {currency:true}),
    '12 345,60 $, 2 300 €, 1 234 567 ₽, 12345.60');
});

test('editor fields show codes for non-breaking spaces, including previously formatted text', () => {
  const raw = 'А. С. Пушкин в мае - 10 км, №2{br}Увы, 12000 руб. и 5%';
  const field = 'А.С.{nbsp}Пушкин в{nbsp}мае{nbsp}— 10{nbsp}км, №{nbsp}2{br}Увы,{nbsp}12{nbsp}000{nbsp}₽ и{nbsp}5%';
  assert.equal(formatField(raw, {currency:true}), field);
  assert.equal(formatField(field, {currency:true}), field);
  assert.equal(formatField('в{nbsp}"Москве"'), 'в{nbsp}«Москве»');
  assert.equal(formatField('В {value}{br}a{shy}b{zwsp}c{nbhy}d'), 'В{nbsp}{value}{br}a{shy}b{zwsp}c{nbhy}d');
});

test('word groups can be enabled independently and keep old preferences', () => {
  const text = 'Увы, в мае и в июне';
  assert.equal(formatField(text), 'Увы,{nbsp}в{nbsp}мае и{nbsp}в{nbsp}июне');
  assert.equal(formatField(text, {prepositions:false}), 'Увы,{nbsp}в мае и{nbsp}в июне');
  assert.equal(formatField(text, {conjunctions:false}), 'Увы,{nbsp}в{nbsp}мае и в{nbsp}июне');
  assert.equal(formatField(text, {interjections:false}), 'Увы, в{nbsp}мае и{nbsp}в{nbsp}июне');
  assert.equal(formatField(text, {shortWords:false}), text);
  assert.equal(formatField(text, {shortWords:false, interjections:true}), 'Увы,{nbsp}в мае и в июне');
  assert.equal(formatField('Ого! Из-за дождя{br}Oh, in April'), 'Ого!{nbsp}Из-за{nbsp}дождя{br}Oh,{nbsp}in{nbsp}April');
  assert.equal(formatField('слово-ах, дача и{br}в\nсезон'), 'слово-ах, дача и{br}в\nсезон');
});

test('applying typography twice is stable and all rules can be disabled', () => {
  const raw = '  "Продажи"  в мае - -15 %...{br}2020-2023: 234567.89 руб.  ';
  const once = format(raw, {currency:true});
  assert.equal(format(once, {currency:true}), once);
  const off = Object.fromEntries(Object.keys(defaults).map(key => [key, key === 'quotes' ? 'keep' : false]));
  assert.equal(format(raw, off), raw);
});

const en = { locale:'en-US', decimal:'.', thousands:',' };
const ru = { locale:'ru-RU', decimal:',', thousands:' ' };

test('English initials stay spaced and abbreviations stay intact', () => {
  const raw = 'J.R.R. Tolkien, U.S. GDP';
  const result = 'J.{nbsp}R.{nbsp}R.{nbsp}Tolkien, U.S. GDP';
  assert.equal(formatField(raw, {}, en), result);
  assert.equal(formatField(result, {}, en), result);
  assert.equal(formatField(raw, {initials:false}, en), raw);
  assert.equal(formatField('А. С. Пушкин', {}, ru), 'А.С.{nbsp}Пушкин');
});

test('English articles and Russian particles apply only in their own locale', () => {
  const raw = 'A book, an apple, the sun, всё же';
  const both = {articles:true, particles:true};
  assert.equal(formatField(raw, both, en), 'A{nbsp}book, an{nbsp}apple, the{nbsp}sun, всё же');
  assert.equal(formatField(raw, {articles:false}, en), raw);
  assert.equal(formatField(raw, both, ru), 'A book, an apple, the sun, всё{nbsp}же');
});

test('chart locale selects quotes and English dash spacing while keeping explicit quote choices', () => {
  assert.equal(format('May-July, Monday-Friday, then - now', {}, en), 'May–July, Monday–Friday, then—now');
  assert.equal(format('"Москва"', {}, en), '“Москва”');
  assert.equal(format('"London"', {}, ru), '«London»');
  assert.equal(format('"London"', {quotes:'ru'}, en), '«London»');
  assert.equal(format('"London"', {quotes:'keep'}, en), '"London"');
});

test('English units, percentages and minus signs work independently of currency formatting', () => {
  assert.equal(formatField('5 km, 7 %, 2 mi', {}, en), '5{nbsp}km, 7%, 2{nbsp}mi');
  assert.equal(format('-12345.60 USD', {currency:false}, en), '−12345.60 USD');
  assert.equal(format('-12345.60 USD', {currency:true}, en), '−$12,345.60');
});

test('currency uses chart separators and preserves trailing zeros on repeated formatting', () => {
  const rules = {currency:true};
  const result = '$12,345.60, £12,345.60, €1,234.50';
  assert.equal(format('12,345.60 USD, £12345.60, 1 234,50 EUR', rules, en), result);
  assert.equal(format(result, rules, en), result);
  assert.equal(format('12345,60 USD', rules, {...en, decimal:',', thousands:'.'}), '$12.345,60');
  assert.equal(formatField('12345.60 USD', rules, ru), '12{nbsp}345,60{nbsp}$');
});

test('amounts keep their magnitude across locales and explicit chart separators', () => {
  const rules = {currency:true};
  const us = formatField('1234 USD', rules, en);
  const russian = formatField(us, rules, ru);
  assert.equal(us, '$1,234');
  assert.equal(russian, '1{nbsp}234{nbsp}$');
  assert.equal(formatField(russian, rules, en), us);
  assert.equal(formatField(us, rules, {...en, thousands:''}), '$1234');
  assert.equal(formatField('12.345.678,90 EUR', rules, en), '€12,345,678.90');
  assert.equal(formatField('12345.60 EUR', rules, {...en, thousands:'\u202f'}), '€12\u202f345.60');
  assert.equal(formatField('0.005 %', rules, en), '0.005%');
});

test('English typography preserves phone numbers and formats both ends of a range', () => {
  const rules = {currency:true};
  const raw = '1,5-2,5 %, 12,5–15,5 kg, 12345-23456 USD, $12-$20';
  const expected = '1.5–2.5%, 12.5–15.5{nbsp}kg, $12,345–$23,456, $12–$20';
  assert.equal(formatField(raw, rules, en), expected);
  assert.equal(formatField(expected, rules, en), expected);
  const contacts = '2026-01-15, 12/31/2025, v2.1.3, +1 (555) 123-4567, sales@example.com, {value}';
  assert.equal(formatField(contacts, rules, en), contacts);
  assert.equal(formatField('"Москва"', {quotes:'text'}, en), '«Москва»');
});
