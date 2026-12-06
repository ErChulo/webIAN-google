// R3 parser test suite: README/site coverage, output whitelist, XSS,
// seeded fuzz and version consistency. Run with `npm test`
// (node --test test/). Imports the source parser directly — no DOM needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { renderTex } from '../src/parser.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Assert `html` contains nothing but balanced <span> tags whose attributes
 *  are limited to class/part/title, with no raw < or > left in the text. */
function assertOnlySpans(html, label = '') {
  const where = label ? ` (${label})` : '';
  const tags = html.match(/<[^>]*>/g) || [];
  let open = 0;
  let close = 0;
  for (const tag of tags) {
    assert.match(tag, /^<\/?span(\s[^<>]*)?>$/, `non-span tag ${JSON.stringify(tag)}${where}`);
    if (tag.startsWith('</')) {
      close += 1;
      continue;
    }
    open += 1;
    // Attribute whitelist: class / part / title and decorative aria-hidden.
    const inner = tag.replace(/^<span/, '').replace(/>$/, '');
    const leftover = inner
      .replace(/\s*(class|part|title)\s*=\s*"[^"]*"/g, '')
      .replace(/\s*aria-hidden="true"/g, '');
    assert.match(leftover.trim(), /^$/, `disallowed attribute in ${JSON.stringify(tag)}${where}`);
  }
  assert.equal(open, close, `unbalanced span tags (open ${open}, close ${close})${where}`);
  const text = html.replace(/<[^>]*>/g, '');
  assert.ok(!text.includes('<') && !text.includes('>'),
    `raw angle bracket escaped into text: ${JSON.stringify(text.slice(0, 120))}${where}`);
}

/** Every macro token named in a README table row (code spans starting with \). */
async function readmeMacroTokens() {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const tokens = [];
  for (const line of readme.split('\n')) {
    if (!line.trimStart().startsWith('|')) continue;
    for (const [, code] of line.matchAll(/`([^`]+)`/g)) {
      if (code.startsWith('\\')) tokens.push(code);
    }
  }
  assert.ok(tokens.length > 30, `expected README table macros, found ${tokens.length}`);
  return tokens;
}

/** Every `i: String.raw\`…\`` sample in assets/site.js. */
async function siteSamples() {
  const site = await readFile(new URL('../assets/site.js', import.meta.url), 'utf8');
  const samples = [...site.matchAll(/i:\s*String\.raw`([^`]+)`/g)].map((m) => m[1]);
  assert.ok(samples.length > 40, `expected site.js samples, found ${samples.length}`);
  return samples;
}

/** Every <act-math>…</act-math> body in README.md and test.html. */
async function actMathCorpus() {
  const bodies = [];
  for (const file of ['../README.md', '../test.html']) {
    const text = await readFile(new URL(file, import.meta.url), 'utf8');
    for (const [, body] of text.matchAll(/<act-math>([^<]*)<\/act-math>/g)) {
      bodies.push({ file, body: body.trim() });
    }
  }
  assert.ok(bodies.length >= 10, `expected act-math samples, found ${bodies.length}`);
  return bodies;
}

function assertNoLeakedBackslash(html, label) {
  assert.ok(!html.includes('\\'),
    `leaked backslash in ${label}: ${JSON.stringify(html.slice(0, 200))}`);
}

// ---------------------------------------------------------------------------
// Checks 1–7 from the RC prompt, plus the R1 parser assertion
// ---------------------------------------------------------------------------

test('1: every macro named in README tables renders with no leaked backslash', async () => {
  const tokens = await readmeMacroTokens();
  for (const token of tokens) {
    const out = renderTex(token);
    assertNoLeakedBackslash(out, token);
    assertOnlySpans(out, token);
  }
});

test('2: every assets/site.js String.raw sample renders with no leaked backslash', async () => {
  for (const sample of await siteSamples()) {
    const out = renderTex(sample);
    assertNoLeakedBackslash(out, sample);
    assertOnlySpans(out, sample);
  }
});

test('3: every <act-math> body in README and test.html renders with no leaked backslash', async () => {
  for (const { file, body } of await actMathCorpus()) {
    const out = renderTex(body);
    assertNoLeakedBackslash(out, `${file}: ${body}`);
    assertOnlySpans(out, body);
  }
});

test('4: output whitelist — only balanced <span> tags with safe attributes', async () => {
  const corpus = [
    ...(await readmeMacroTokens()),
    ...(await siteSamples()),
    ...(await actMathCorpus()).map((c) => c.body),
    '\\actsymb[1][t]{q}{\\firsttop{x}\\secondbottom{y}}',
    '<b>not markup</b> & "quotes" \'here\'',
    'plain text',
  ];
  for (const input of corpus) {
    assertOnlySpans(renderTex(input), input);
  }
});

test('5: XSS payloads never escape into tags', async () => {
  const payloads = ['<img onerror=alert(1)>', '"><script>alert(1)</script>'];
  const tokens = await readmeMacroTokens();

  // Raw payloads and payloads in argument slots of every corpus macro.
  for (const payload of payloads) {
    assertOnlySpans(renderTex(payload), payload);
    assertOnlySpans(renderTex(`\\Ax{${payload}}`), `Ax arg ${payload}`);
    assertOnlySpans(renderTex(`\\ax{${payload}}${payload}`), `ax+text ${payload}`);
    assertOnlySpans(renderTex(`\\${payload}`), `cmd ${payload}`);
    for (const token of tokens) {
      const injected = token
        .replace(/\[[^\]]*\]/g, `[${payload}]`)
        .replace(/\{[^{}]*\}/g, `{${payload}}`);
      const out = renderTex(injected);
      assertOnlySpans(out, `${token} with ${payload}`);
      assert.ok(!/<img|<script/i.test(out), `tag leaked for ${token}: ${out.slice(0, 160)}`);
    }
  }
});

test('6: seeded fuzz — 30,000 inputs, no throw, structure valid', () => {
  // Deterministic PRNG so failures are reproducible.
  let seed = 0x5eed1234;
  const rand = () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const alphabet = ['\\', '{', '}', '[', ']', '*', '<', '>', '&', '"', "'", 'x', 'y', 'n', 'A', 'a'];
  const macros = ['Ax', 'ax', 'angl', 'group', 'joint', 'firsttop', 'secondbottom', 'premium',
    'reserve', 'paidup', 'IA', 'infty', 'twoletsymb', 'nthtop', 'actsymb', 'term', 'endow',
    'firstbottom', 'roof', 'infty', 'foo', 'x'];

  for (let i = 0; i < 30000; i += 1) {
    const target = 1 + Math.floor(rand() * 25);
    let input = '';
    while (input.length < target) {
      if (rand() < 0.35) {
        input += `\\${macros[Math.floor(rand() * macros.length)]}`;
      } else {
        input += alphabet[Math.floor(rand() * alphabet.length)];
      }
    }
    input = input.slice(0, target);
    let out;
    try {
      out = renderTex(input);
    } catch (err) {
      assert.fail(`renderTex threw on ${JSON.stringify(input)}: ${err && err.stack}`);
    }
    assertOnlySpans(out, `fuzz ${JSON.stringify(input)}`);
  }
});

test('7: package.json version matches the index.html label', async () => {
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const label = html.match(/<span class="version">v([^<]+)<\/span>/)?.[1];
  assert.ok(label, 'index.html version label not found');
  assert.equal(label, pkg.version,
    `index.html says v${label}, package.json says ${pkg.version}`);
});

test('R1: \\premium*/\\reserve*/\\paidup* bar the prefix only', () => {
  const star = renderTex('\\premium*[t]{\\Ax{x}}');
  assert.equal((star.match(/accent-bar/g) || []).length, 1,
    'exactly one bar for \\premium*');
  assert.match(star,
    /<span class="prefix-wrap"><span class="prefix-char"><span class="accent-wrap cap"><span class="accent-bar">/,
    'bar sits inside the prefix wrapper');
  const grid = star.split('<span class="grid"')[1] || '';
  assert.ok(!grid.includes('accent-bar'), 'no bar on the inner benefit');

  assert.equal((renderTex('\\premium[t]{\\Ax{x}}').match(/accent-bar/g) || []).length, 0,
    'no bar without the star');
  assert.equal((renderTex('\\reserve*[x]{V}').match(/accent-bar/g) || []).length, 1);
  assert.equal((renderTex('\\paidup*[x]{W}').match(/accent-bar/g) || []).length, 1);
});

test('R7.1: unknown macro renders an .err span with title and its argument', () => {
  const withArg = renderTex('\\foo{x}');
  assert.match(withArg,
    /<span class="err" title="Unsupported macro \\foo">\\foo<\/span>/,
    'err span with title and raw name');
  assert.ok(withArg.endsWith('x'), 'argument content rendered after the span');

  const bare = renderTex('\\foo');
  assert.match(bare, /class="err"/);

  const nested = renderTex('\\foo{\\Ax{x}}');
  assertOnlySpans(nested, 'unknown macro with nested argument');
  assert.match(nested, /class="err"/);
  assert.ok(nested.includes('class="grid"'), 'nested argument still renders');
});

test('R7.4: 20,000 nested \\group{ hit the depth limit — <100ms, no throw', () => {
  const input = '\\group{'.repeat(20000);
  const t0 = performance.now();
  const out = renderTex(input);
  const ms = performance.now() - t0;
  assert.ok(ms < 100, `rendering took ${ms.toFixed(1)}ms (limit 100ms)`);
  assertOnlySpans(out, 'deep nesting');
  assert.ok(out.includes('class="err"'), 'overflow lands in an .err span');
  assert.ok(out.includes('Nesting too deep'), 'err span explains the limit');
});

test('R8 starting patch: capital bars remain on their own characters', () => {
  const single = renderTex('\\Ax*{x}');
  assert.match(single, /class="accent-wrap cap"><span class="accent-bar"/);
  const nested = renderTex('\\premium*[t]{\\Ax*{x}}');
  assert.equal((nested.match(/class="accent-wrap cap"><span class="accent-bar"/g) || []).length, 2);
  const lower = renderTex('\\ax*{x}');
  assert.match(lower, /class="accent-wrap"><span class="accent-bar"/);
});
