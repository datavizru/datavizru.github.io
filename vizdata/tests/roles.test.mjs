import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const editor = new URL('../index.html', import.meta.url);
const html = readFileSync(editor, 'utf8');

test('number and date formats follow text styles on the right', () => {
  const sections = [...html.matchAll(/<div class="section" id="([^"]+)"/g)].map(match => match[1]);
  assert.equal(sections[sections.indexOf('rightSec-text-styles') + 1], 'rightSec-number-format');
  assert.equal(sections[sections.indexOf('rightSec-number-format') + 1], 'rightSec-time-format');
  assert.match(html, /id="rightSec-time-format" data-min-role="journalist" hidden/);
  assert.doesNotMatch(html, /id="leftSec-number-format"/);
  const options = html.match(/<select id="numberFormatThousands">([\s\S]*?)<\/select>/)[1];
  assert.doesNotMatch(options, /value="none"/);
});

test('roles limit sections, examples, template import and template saving', () => {
  const common = [
    'leftSec-chart-type', 'leftSec-data', 'leftSec-text', 'leftSec-export', 'leftSec-project',
    'rightSec-template', 'rightSec-size', 'rightSec-display'
  ];
  const journalist = [
    'rightSec-number-format', 'rightSec-time-format',
    'rightPanelJumpSection', 'rightSec-colors', 'rightSec-heatmap', 'rightSec-value-labels', 'rightSec-axis-x',
    'rightSec-axis-y', 'rightSec-facets', 'rightSec-plot-area', 'pointProjectionsSection',
    'rightSec-end-markers', 'rightSec-end-labels', 'rightSec-shapes'
  ];
  const designer = [
    'rightSec-chart-padding', 'rightSec-plot-padding', 'rightSec-text-padding',
    'rightSec-text-styles', 'localFontsSection', 'rightSec-doc-grid', 'rightSec-workspace-bg'
  ];

  const sections = { common: [], journalist: [], designer: [] };
  for (const [tag] of html.matchAll(/<div\b[^>]*>/g)) {
    const classes = tag.match(/\sclass="([^"]+)"/)?.[1].split(/\s+/);
    if (!classes?.includes('section')) continue;
    const id = tag.match(/\sid="([^"]+)"/)?.[1];
    const role = tag.match(/\sdata-min-role="([^"]+)"/)?.[1] ?? 'common';
    assert.ok(Object.hasOwn(sections, role), `Unexpected minimum role for ${id}: ${role}`);
    sections[role].push(id);
  }
  assert.deepEqual(sections.common.sort(), common.sort());
  assert.deepEqual(sections.journalist.sort(), journalist.sort());
  assert.deepEqual(sections.designer.sort(), designer.sort());
  const controls = { datasetField: 'designer', tplSave: 'designer', tplImport: 'journalist', tplImportHelp: 'journalist' };
  for (const [id, role] of Object.entries(controls)) {
    const tag = html.match(new RegExp(`<[^>]+ id="${id}"[^>]*>`))?.[0];
    assert.equal(tag?.match(/\sdata-min-role="([^"]+)"/)?.[1], role, id);
    assert.doesNotMatch(tag, /\shidden\b/, id);
  }
  assert.equal([...html.matchAll(/\sdata-min-role\s*=/g)].length,
    journalist.length + designer.length + Object.keys(controls).length);
});

test('welcome cards and sidebar avatars offer the same roles with resolvable artwork', () => {
  const dialog = html.match(/\sid="roleDialog"[^>]*>([\s\S]*?)<\/dialog>/)?.[1];
  const switcher = html.match(/\sid="roleSwitcher"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  for (const [name, block] of Object.entries({ dialog, switcher })) {
    assert.ok(block, name);
    const roles = [];
    for (const [, role, body] of block.matchAll(/<button\b[^>]*\sdata-role="([^"]+)"[^>]*>([\s\S]*?)<\/button>/g)) {
      roles.push(role);
      const art = body.match(/<use\b[^>]*\shref="#([^"]+)"/)?.[1];
      assert.ok(art && html.includes(`id="${art}"`), `Missing illustration for ${name} / ${role}`);
    }
    assert.deepEqual(roles.sort(), ['author', 'designer', 'journalist'], name);
  }
});
