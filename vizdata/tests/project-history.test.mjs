import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const api = vm.createContext({});
vm.runInContext(readFileSync(new URL('../js/project-history.js', import.meta.url), 'utf8'), api);
const { projectSnapshot, snapshotState, createProjectHistory } = api;
const snapshot = title => projectSnapshot({ texts: { title } }, 'ru');
const title = entry => snapshotState(entry).texts.title;

test('history owns mutable settings but shares the CSV across style edits', () => {
  const rows = [{ x: 'a', y: 1 }];
  const project = {
    csvValues: rows, csvRawText: 'x,y\na,1',
    fields: { x: 'x', y: 'y' }, style: { axes: { x: { ticks: { width: 1 } } } }
  };
  const initial = projectSnapshot(project, 'ru', 'first');
  const history = createProjectHistory(initial);
  project.style.axes.x.ticks.width = 3;
  history.record(projectSnapshot(project, 'en', 'second'));
  project.csvValues = [{ column: 'b', y: 2 }];
  project.csvRawText = 'column,y\nb,2';
  project.fields.x = 'column';
  history.record(projectSnapshot(project, 'en', 'second'));

  const styled = history.undo();
  assert.equal(styled.lang, 'en');
  assert.equal(styled.template, 'second');
  const restored = snapshotState(styled);
  assert.equal(restored.fields.x, 'x');
  assert.equal(restored.csvValues, rows);
  restored.style.axes.x.ticks.width = 42;
  const base = history.undo();
  assert.equal(base.lang, 'ru');
  assert.equal(base.csvValues, rows);
  assert.equal(snapshotState(base).style.axes.x.ticks.width, 1);
  assert.equal(history.canUndo, false);
  assert.equal(snapshotState(history.redo()).style.axes.x.ticks.width, 3);
  assert.equal(snapshotState(history.redo()).csvValues, project.csvValues);
  assert.equal(history.canRedo, false);
});

test('input merges by control until a pause or the end of the edit', () => {
  const history = createProjectHistory(snapshot(''));
  const first = {}, second = {};
  history.record(snapshot('a'), first, 10);
  history.record(snapshot('ab'), first, 200);
  history.record(snapshot('abc'), first, 1000);
  history.record(snapshot('abcd'), second, 1050);
  history.finish();
  history.record(snapshot('abcde'), second, 1100);
  assert.equal(title(history.undo()), 'abcd');
  assert.equal(title(history.undo()), 'abc');
  assert.equal(title(history.undo()), 'ab');
  assert.equal(title(history.undo()), '');
  assert.equal(history.undo(), undefined);
});

test('returning the input to its original value leaves no empty undo step', () => {
  const history = createProjectHistory(snapshot('a'));
  const field = {};
  history.record(snapshot('ab'), field, 0);
  history.record(snapshot('a'), field, 100);
  assert.equal(history.canUndo, false);
  history.record(snapshot('abc'), field, 200);
  assert.equal(title(history.undo()), 'a');
});

test('no-op preserves redo, a new change branches, and opening another file resets both stacks', () => {
  const history = createProjectHistory(snapshot('a'));
  history.record(snapshot('b'));
  history.undo();
  history.record(snapshot('a'));
  assert.equal(history.canRedo, true);
  history.record(snapshot('c'));
  assert.equal(history.canRedo, false);
  history.record(snapshot('d'));
  history.undo();
  history.reset(snapshot('opened'));
  assert.equal(history.canRedo, false);
  assert.equal(history.canUndo, false);
  history.record(snapshot('new'));
  assert.equal(title(history.undo()), 'opened');
});

test('bounded history evicts the oldest edits first', () => {
  const history = createProjectHistory(snapshot('a'), 2);
  for (const value of ['b', 'c', 'd']) history.record(snapshot(value));
  assert.equal(title(history.undo()), 'c');
  assert.equal(title(history.undo()), 'b');
  assert.equal(history.canUndo, false);
  assert.equal(title(history.redo()), 'c');
  assert.equal(title(history.redo()), 'd');
});

test('a large table only counts once for consecutive settings snapshots', () => {
  const table = () => ({
    csvValues: Array(10_000).fill(Object.fromEntries(Array.from({ length: 20 }, (_, i) => [i, 0]))),
    csvRawText: 'x'.repeat(10 * 1024 * 1024)
  });
  const project = table();
  const history = createProjectHistory(projectSnapshot(project, 'en'));
  for (let i = 1; i <= 5; i++) history.record(projectSnapshot({ ...project, n: i }, 'en'));
  for (let i = 4; i > 0; i--) assert.equal(snapshotState(history.undo()).n, i);
  assert.equal(history.canUndo, true);
  history.record(projectSnapshot({ ...table(), n: 6 }, 'en'));
  history.record(projectSnapshot({ ...table(), n: 7 }, 'en'));
  assert.equal(snapshotState(history.undo()).n, 6);
  assert.equal(history.canUndo, false);
});

test('200,000 cells allow 50 style steps or 11 table edits at the same estimated version size', () => {
  const row = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [i, 0]));
  const entry = (i, rows = Array(10_000).fill(row)) => ({
    settings: String(i).padStart(20_000, ' '),
    csvRawText: 'x'.repeat(1_000_000),
    csvValues: rows
  });
  const first = entry(0);
  const styles = createProjectHistory(first);
  const tables = createProjectHistory(first);
  for (let i = 1; i <= 55; i++) {
    styles.record(entry(i, first.csvValues));
    tables.record(entry(i));
  }
  const count = history => {
    let steps = 0;
    while (history.undo()) steps++;
    return steps;
  };
  assert.equal(count(styles), 50);
  assert.equal(count(tables), 11);
});
