const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Load the editor as in tests/editor.test.mjs, without starting the browser UI.
const panels = { endMarkers: {}, endLabels: {} };
const editor = vm.createContext({
  document: {
    getElementById: id => panels[id] ?? null,
    createElement: () => ({ getContext: () => ({}) }),
    addEventListener() {}
  }
});
function load(file) {
  const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  vm.runInContext(source, editor, { filename: file });
}

load('i18n.js');
editor.i18nSetLang('ru');
load('js/csv.js');
load('js/facets.js');
load('js/editor.js');

// Keep generated markup but skip bindings that require a live DOM.
editor.refreshPanelSubGroups = editor.bindEndLabelControls = editor.bindGeneric = () => {};
editor.buildEndMarkers();
const texts = vm.runInContext('TEXTS', editor);
const html = {
  textStyles: texts.map(({ key, label }) => editor.textStyleRow(key, label)).join(''),
  axisX: editor.axisBlock('x'),
  axisY: editor.axisBlock('y'),
  'axisTickControls-x': editor.axisTickControls('x'),
  'axisTickControls-y': editor.axisTickControls('y'),
  endMarkers: panels.endMarkers.innerHTML,
  endLabels: panels.endLabels.innerHTML
};
const defaults = vm.runInContext('defaultState()', editor);
fs.writeFileSync(path.join(__dirname, 'ui-source.json'), JSON.stringify({ html, defaults, texts }));
console.log('Extracted', Object.keys(html), texts.length, 'text styles');
