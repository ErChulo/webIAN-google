// R7.5: the built package must import cleanly in plain Node (no DOM).
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('R7.5: dist ESM bundle imports without a DOM and renders', async () => {
  const m = await import('../dist/actuarial-symbols.esm.js');
  assert.equal(typeof m.renderTex, 'function');
  for (const name of ['ActSymb', 'ActShorthand', 'ActPreced', 'ActTwoLet',
    'ActMath', 'ActAngl', 'ActRoof']) {
    assert.equal(typeof m[name], 'function', `${name} export`);
  }
  const html = m.renderTex('\\Ax{x:\\angln}');
  assert.match(html, /class="grid(?: [^"]*)?"/, 'renders in plain Node');
  assert.ok(!html.includes('\\'), 'no leaked backslash');
});

test('R7.5: package self-import (import { renderTex } from \'actuarial-symbols\') works', async () => {
  const m = await import('actuarial-symbols');
  assert.equal(typeof m.renderTex, 'function');
  assert.ok(m.renderTex('\\premium*[t]{A}').includes('accent-bar'));
});
