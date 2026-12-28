import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../js/histogram.js', import.meta.url), 'utf8');
const histogramBins = vm.runInNewContext(source + '\nhistogramBins');
const bins = (...args) => structuredClone(histogramBins(...args));

test('count uses the observed extent, including empty bins and the maximum', () => {
  const values = [-4, -2, -2, 0, 0, 0, 6];
  assert.deepEqual(bins(values, { mode: 'count', count: 5 }), {
    edges: [-4, -2, 0, 2, 4, 6], counts: [1, 2, 3, 0, 1], invalid: 0, outside: 0, error: ''
  });
  assert.equal(bins(values).counts.length, 10);
  assert.deepEqual(bins([5, 5, 5]).edges, [4.5, 5.5]);
  assert.deepEqual(bins([5, 5, 5]).counts, [3]);
  assert.deepEqual(bins(values, { count: 1 }).counts, [7]);
});

test('width aligns edges on multiples of the step, including negative data', () => {
  const settings = { mode: 'width', width: 5 };
  const result = bins([-7, -5, 0, 1, 5, 10], settings);
  assert.deepEqual(result.edges, [-10, -5, 0, 5, 10]);
  assert.deepEqual(result.counts, [1, 1, 2, 2]);
  assert.deepEqual(bins([3, 7, 11], settings).edges, [0, 5, 10, 15]);
  assert.deepEqual(bins([-5], settings).edges, [-5, 0]);
  assert.deepEqual(bins([2, 2], settings).counts, [2]);
});

test('decimal steps do not introduce extra bins or lose observations on boundaries', () => {
  const settings = { mode: 'width', width: .1 };
  const positive = bins([.3, .1 + .2, .4, .5, .6], settings);
  assert.deepEqual(positive.edges, [.3, .4, .5, .6]);
  assert.deepEqual(positive.counts, [2, 1, 2]);
  const mixed = bins([-.3, -.2, -.1, 0, .1, .2, .1 + .2], settings);
  assert.deepEqual(mixed.edges, [-.3, -.2, -.1, 0, .1, .2, .3]);
  assert.deepEqual(mixed.counts, [1, 1, 1, 1, 1, 2]);
  assert.deepEqual(bins([-.3, 0, .1], {count: 4}).edges, [-.3, -.2, -.1, 0, .1]);
  assert.deepEqual(bins([.1, .2, .3, .4], {count: 3}).counts, [1, 1, 2]);
  assert.deepEqual(bins([-.5, 0, .2], {mode:'width', width:'0,25'}, ',').counts, [1, 0, 2]);
});

test('manual bounds parse both locales, variable widths, missing cells and outliers', () => {
  const values = [-20, '−5', '0', 2, 2.5, '2,5', 8, 10, 11, null, '', '  ', false, NaN, Infinity, 'absent'];
  const settings = { mode: 'manual', bounds: '-5; 0\n2,5  10' };
  const result = bins(values, settings, ',');
  assert.deepEqual(result, {
    edges: [-5, 0, 2.5, 10], counts: [1, 2, 4], outside: 2, invalid: 7, error: ''
  });
  const en = bins([-5, 0, 2.5, 10], {mode: 'manual', bounds:'-5,0,2.5,10'});
  assert.deepEqual(en.edges, result.edges);
  assert.deepEqual(en.counts, [1, 1, 2]);
  assert.deepEqual(bins([1, 20], {mode: 'manual', bounds:[2, 5, 17]}).counts, [0, 0]);
});

test('manual edges can be reused for a shared scale across populated and empty facets', () => {
  const rows = [[1, 2, 4], [], [10, 2, 5]];
  const overall = bins(rows.flat(), {mode:'width', width:2});
  const settings = {mode:'manual', bounds: Object.freeze(overall.edges)};
  const groups = rows.map(row => bins(row, settings));
  for (const result of groups) {
    assert.equal(result.error, '');
    assert.deepEqual(result.edges, overall.edges);
  }
  assert.deepEqual(groups[1].counts, [0, 0, 0, 0, 0]);
  assert.deepEqual(overall.counts, overall.counts.map((_, i) => groups.reduce((s, g) => s + g.counts[i], 0)));
});

test('invalid input, precision loss and excessively large allocations are reported', () => {
  const values = [0, 1];
  for (const count of [0, -1, 1.5, '', NaN]) assert.equal(bins(values, {count}).error, 'count');
  for (const width of [0, -1, NaN, '', Infinity]) assert.equal(bins(values, {mode:'width', width}).error, 'width');
  for (const bounds of [[], [0], '', '0;foo;10', '0;;10', [1, null], [NaN, 0]]) {
    assert.equal(bins(values, {mode:'manual', bounds}).error, 'bounds');
  }
  for (const bounds of [[0, 0], [1, 4, 2]]) assert.equal(bins(values, {mode:'manual', bounds}).error, 'order');
  assert.deepEqual(bins([null, 'none', ' ']), {edges: [], counts: [], invalid: 3, outside: 0, error: 'empty'});
  assert.equal(bins(values, {count:500}).counts.length, 500);
  assert.equal(bins(values, {count:501}).error, 'limit');
  assert.equal(bins(values, {mode:'width', width:1e-30}).error, 'limit');
  assert.equal(bins(values, {mode:'manual', bounds:Array.from({length:502}, (_, i) => i)}).error, 'limit');
  assert.equal(bins([1e16, 1e16 + 2], {count:4}).error, 'precision');
});
