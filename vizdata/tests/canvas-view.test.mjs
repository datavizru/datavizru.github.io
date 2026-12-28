import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function canvas(width, height) {
  const content = { clientWidth: width, clientHeight: height };
  const viewport = { style: {} };
  const nodes = {
    '.content': content,
    '.viewport': viewport,
    '.zoom-controls': { offsetTop: 14, offsetHeight: 36 },
    '#zoomLabel': {}
  };
  const context = vm.createContext({ document: { querySelector: name => nodes[name] } });
  vm.runInContext(readFileSync(new URL('../js/canvas-view.js', import.meta.url), 'utf8'), context);
  return {
    content,
    open: (w, h) => context.fitCanvas({ w, h }, { onOpen: true }),
    label: () => nodes['#zoomLabel'].textContent,
    transform: () => viewport.style.transform,
    reset: context.resetView,
    setZoom: context.setZoom
  };
}

test('opening a document shrinks only a clipped page and centers it below the toolbar', () => {
  const view = canvas(790, 544);
  assert.equal(view.open(640, 640), true);
  assert.equal(view.label(), '73%');
  assert.equal(view.transform(), 'translate(0px, 25px) scale(0.728125)');
  view.setZoom(1.5);
  assert.equal(view.label(), '150%');
  view.open(320, 320);
  assert.equal(view.transform(), 'translate(0px, 0px) scale(1)');
  view.content.clientHeight = 662;
  view.open(640, 640);
  assert.equal(view.label(), '100%');
  view.open(1524, 240);
  assert.equal(view.label(), '50%');
  view.reset();
  assert.equal(view.transform(), 'translate(0px, 0px) scale(1)');
});

test('a hidden mobile workspace defers initial positioning until it has a size', () => {
  const view = canvas(0, 0);
  assert.equal(view.open(640, 640), false);
  assert.equal(view.transform(), undefined);
  Object.assign(view.content, { clientWidth: 790, clientHeight: 544 });
  assert.equal(view.open(640, 640), true);
  assert.equal(view.label(), '73%');
});
