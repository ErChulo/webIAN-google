import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('R8 step 0: bundled subsets, licenses, and ESM size budget', async () => {
  const esm = await readFile(new URL('../dist/actuarial-symbols.esm.js', import.meta.url));
  const iife = await readFile(new URL('../dist/actuarial-symbols.min.js', import.meta.url));
  assert.ok(esm.length <= 70000, `ESM bundle is ${esm.length} bytes`);
  for (const name of ['Arimo', 'Cousine']) {
    const font = await readFile(new URL(`../src/fonts/${name}.woff2`, import.meta.url));
    const license = await readFile(new URL(`../dist/fonts/LICENSE-${name}.txt`, import.meta.url), 'utf8');
    assert.ok(esm.includes(font.toString('base64')), `${name} in ESM`);
    assert.ok(iife.includes(font.toString('base64')), `${name} in IIFE`);
    assert.match(license, /SIL OPEN FONT LICENSE Version 1\.1/);
  }
});
