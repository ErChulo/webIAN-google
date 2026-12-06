// R3 browser test suite (Playwright). Runs only with `npm run test:browser`
// (--browser); under plain `npm test` discovery every test is skipped so the
// suite stays green in environments without a browser binary.
//
// Browser resolution: Playwright's managed Chromium when installed (CI runs
// `npx playwright install --with-deps chromium`); otherwise falls back to the
// Chromium that ships inside the @sparticuz/chromium npm tarball.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, access, mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { brotliDecompressSync } from 'node:zlib';
import { join, extname, normalize, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { chromium, webkit } from 'playwright';

const RUN = process.argv.includes('--browser');
const ROOT = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]+$/, '');
const TAGS = [
  'act-angl', 'act-roof', 'act-preced', 'act-twolet', 'act-symb',
  'act-ax', 'act-annuity', 'act-sx', 'act-ex', 'act-px', 'act-qx',
  'act-lx', 'act-dx', 'act-vx', 'act-wx', 'act-math',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

let browser;
let server;
let base;

async function ensureSparticuzLibs() {
  const libDir = join(tmpdir(), 'al2023', 'lib');
  try {
    await access(join(libDir, 'libnspr4.so'));
    return libDir;
  } catch { /* extract below */ }
  await mkdir(join(tmpdir(), 'al2023'), { recursive: true });
  // Locate the package root (it ships bin/al2023.tar.br).
  let dir = dirname(fileURLToPath(import.meta.resolve('@sparticuz/chromium')));
  for (let i = 0; i < 6; i += 1) {
    try {
      await access(join(dir, 'bin', 'al2023.tar.br'));
      break;
    } catch { dir = dirname(dir); }
  }
  const tarball = join(dir, 'bin', 'al2023.tar.br');
  const tarPath = join(tmpdir(), `al2023-${process.pid}.tar`);
  await writeFile(tarPath, brotliDecompressSync(await readFile(tarball)));
  execFileSync('tar', ['-xf', tarPath, '-C', join(tmpdir(), 'al2023')]);
  return libDir;
}

async function launchBrowser() {
  if (process.env.BROWSER === 'webkit') return webkit.launch();
  try {
    return await chromium.launch(); // Playwright-managed browser (CI)
  } catch {
    const { default: spart } = await import('@sparticuz/chromium');
    const libDir = await ensureSparticuzLibs();
    process.env.LD_LIBRARY_PATH = [libDir, process.env.LD_LIBRARY_PATH]
      .filter(Boolean).join(':');
    return chromium.launch({ executablePath: await spart.executablePath() });
  }
}

before(async () => {
  if (!RUN) return;
  server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      let rel = normalize(pathname).replace(/^[/\\]+/, '');
      if (rel === '' || rel === '.') rel = 'index.html';
      const file = join(ROOT, rel);
      if (!file.startsWith(ROOT + sep) && file !== ROOT) throw new Error('traversal');
      const data = await readFile(file);
      res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' });
      res.end(data);
    } catch (err) {
      if (process.env.DEBUG_SERVER) console.error('server error:', err.message);
      res.writeHead(404, { 'content-type': 'text/plain' });
      res.end('not found');
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await launchBrowser();
});

after(async () => {
  if (!RUN) return;
  await browser?.close();
  await new Promise((resolve) => (server ? server.close(resolve) : resolve()));
});

/** Open a page and collect every kind of load-time failure. */
async function openPage(path, { initScript } = {}) {
  const context = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  if (initScript) await context.addInitScript(initScript);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  page.on('requestfailed', (req) => {
    errors.push(`requestfailed: ${req.url()} (${req.failure()?.errorText})`);
  });
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(`http ${res.status()}: ${res.url()}`);
  });
  await page.goto(base + path, { waitUntil: 'load' });
  return { context, page, errors };
}

const skip = RUN ? false : 'browser tests only run under npm run test:browser';

test('test.html loads clean and all 16 tags are registered', { skip }, async () => {
  const { page, errors, context } = await openPage('/test.html');
  const registered = await page.evaluate(
    (tags) => tags.filter((t) => !!customElements.get(t)),
    TAGS,
  );
  assert.deepEqual(errors, []);
  assert.equal(registered.length, 16, `registered: ${registered.join(',')}`);
  await context.close();
});

test('index.html loads clean and all 16 tags are registered', { skip }, async () => {
  const { page, errors, context } = await openPage('/index.html');
  const registered = await page.evaluate(
    (tags) => tags.filter((t) => !!customElements.get(t)),
    TAGS,
  );
  assert.deepEqual(errors, []);
  assert.equal(registered.length, 16, `registered: ${registered.join(',')}`);
  await context.close();
});

test('playground: typing updates the preview; chips insert; Clear empties', { skip }, async () => {
  const { page, errors, context } = await openPage('/index.html');
  await page.fill('#code-input', '\\Ax{x:\\angln}');
  await page.waitForFunction(() => {
    const math = document.querySelector('#preview-pane act-math');
    return math && math.shadowRoot && math.shadowRoot.querySelector('.grid');
  });

  const before = await page.inputValue('#code-input');
  await page.click('button.chip[data-code*="term"]');
  const after = await page.inputValue('#code-input');
  assert.notEqual(after, before, 'chip should insert its macro');

  await page.click('#btn-clear');
  assert.equal(await page.inputValue('#code-input'), '', 'Clear empties the editor');
  assert.deepEqual(errors, []);
  await context.close();
});

test('docs tab renders the README with a heading TOC', { skip }, async () => {
  const { page, errors, context } = await openPage('/index.html');
  await page.click('#tab-docs');
  await page.waitForSelector('#docs-toc a');
  const headingCount = await page.$$eval('#docs-content h2', (els) => els.length);
  assert.ok(headingCount >= 5, `expected README h2s, found ${headingCount}`);
  const tocCount = await page.$$eval('#docs-toc a', (els) => els.length);
  assert.ok(tocCount >= 5, `expected TOC entries, found ${tocCount}`);
  assert.deepEqual(errors, []);
  await context.close();
});

test('macro panel opens, has rows, and Escape closes it', { skip }, async () => {
  const { page, errors, context } = await openPage('/index.html');
  await page.click('#btn-widget');
  await page.waitForSelector('.widget.open .macro-row');
  const rows = await page.$$eval('.widget.open .macro-row', (els) => els.length);
  assert.ok(rows >= 40, `expected widget rows, found ${rows}`);
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('.widget.open'));
  assert.deepEqual(errors, []);
  await context.close();
});

test('R1: browser renderTex bars the prefix of \\premium* only', { skip }, async () => {
  const { page, context } = await openPage('/index.html');
  const out = await page.evaluate(async () => {
    const m = await import('/dist/actuarial-symbols.esm.js');
    return {
      star: m.renderTex('\\premium*[t]{\\Ax{x}}'),
      plain: m.renderTex('\\premium[t]{\\Ax{x}}'),
      symb: m.renderTex('\\actsymb[1][2]{A}{3}'),
    };
  });
  assert.equal((out.star.match(/accent-bar/g) || []).length, 1);
  assert.match(out.star,
    /<span class="prefix-char"><span class="accent-wrap cap"><span class="accent-bar">/);
  const grid = out.star.split('(<span class="accent-wrap')[1] || '';
  assert.ok(!grid.includes('accent-bar'), 'no bar on the inner benefit');
  assert.equal((out.plain.match(/accent-bar/g) || []).length, 0, 'no star, no bar');
  assert.equal((out.symb.match(/accent-bar/g) || []).length, 0, 'actsymb without accent has no bar');
  await context.close();
});

test('R2: property accessors change shadow text; due toggles the diaeresis', { skip }, async () => {
  const { page, errors, context } = await openPage('/index.html');
  const results = await page.evaluate(() => {
    const out = {};

    const symb = document.createElement('act-symb');
    document.body.append(symb);
    const before = symb.shadowRoot.textContent;
    symb.principal = 'Z';
    out.principal = symb.shadowRoot.textContent.includes('Z')
      && symb.getAttribute('principal') === 'Z';
    symb.ul = '2'; symb.ll = 'y'; symb.ur = '(m)'; symb.lr = 'x';
    out.scripts = ['2', 'y', '(m)', 'x'].every((v) => symb.shadowRoot.textContent.includes(v));
    symb.accent = 'bar';
    out.accent = !!symb.shadowRoot.querySelector('.accent-bar');
    symb.prefix = 'P';
    out.prefix = !!symb.shadowRoot.querySelector('.prefix-char');
    symb.prefix = '';
    out.prefixRemoved = symb.getAttribute('prefix') === null
      && !symb.shadowRoot.querySelector('.prefix-char');
    out.changed = before !== symb.shadowRoot.textContent;

    const ann = document.createElement('act-annuity');
    ann.x = 'x'; ann.n = 'n';
    document.body.append(ann);
    ann.due = true;
    out.dueOn = ann.due === true && !!ann.shadowRoot.querySelector('.accent-due');
    ann.due = false;
    out.dueOff = ann.due === false && !ann.shadowRoot.querySelector('.accent-due');

    const prec = document.createElement('act-preced');
    prec.num = '1'; prec.pos = 'bottom';
    document.body.append(prec);
    out.preced = prec.shadowRoot.textContent.includes('1') && prec.pos === 'bottom';

    const tl = document.createElement('act-twolet');
    tl.first = 'I'; tl.second = 'A'; tl.accent = 'bar';
    document.body.append(tl);
    out.twolet = tl.shadowRoot.textContent.includes('I')
      && !!tl.shadowRoot.querySelector('.accent-bar');

    return out;
  });
  for (const [name, ok] of Object.entries(results)) {
    assert.ok(ok, `R2 check failed: ${name}`);
  }
  assert.deepEqual(errors, []);
  await context.close();
});

// ---------------------------------------------------------------------------
// R5 light-theme defects: contrast, overflow, bounds, localStorage failures
// ---------------------------------------------------------------------------

async function measureTheme(page) {
  return page.evaluate(() => {
    const parse = (str) => {
      if (!str || str === 'transparent') return null;
      const nums = (str.match(/[\d.]+/g) || []).map(Number);
      if (nums.length < 3) return null;
      // color(srgb r g b / a) — components are 0..1 floats.
      if (str.startsWith('color(')) {
        const [r, g, b, a = 1] = nums;
        return [r * 255, g * 255, b * 255, a];
      }
      return nums;
    };
    const lum = ([r, g, b]) => {
      const f = (c) => {
        const v = c / 255;
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const ratio = (a, b) => {
      const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
      return (l1 + 0.05) / (l2 + 0.05);
    };
    const blend = (fg, bg) => {
      const a = fg.length > 3 && Number.isFinite(fg[3]) ? fg[3] : 1;
      return [0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a));
    };
    const effBg = (el) => {
      const stack = [];
      for (let e = el; e; e = e.parentElement) {
        const c = parse(getComputedStyle(e).backgroundColor);
        if (c && (c.length < 4 || c[3] > 0)) {
          stack.push(c);
          if (c.length < 4 || c[3] === 1) break;
        }
      }
      let out = parse(getComputedStyle(document.documentElement).backgroundColor);
      if (!out || (out.length > 3 && out[3] === 0)) out = [255, 255, 255];
      for (let i = stack.length - 1; i >= 0; i -= 1) out = blend(stack[i], out);
      return out;
    };

    const tab = document.getElementById('tab-playground');
    const tabCs = getComputedStyle(tab);
    const tabFg = parse(tabCs.color);
    const tabBg = effBg(tab);

    const icon = document.querySelector('#theme-toggle svg');
    const iconCs = getComputedStyle(icon);
    let stroke = parse(iconCs.stroke);
    if (!stroke || iconCs.stroke === 'currentcolor') stroke = parse(iconCs.color);
    const iconBg = effBg(document.getElementById('theme-toggle'));

    const titles = [...document.querySelectorAll('.pane-title')].map((title) => {
      const head = title.closest('.pane-head');
      const cs = getComputedStyle(head);
      const minLeft = head.getBoundingClientRect().left
        + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth);
      return { text: title.textContent, left: title.getBoundingClientRect().left, minLeft };
    });

    const widget = document.getElementById('widget');
    return {
      tabRatio: ratio(tabFg, tabBg),
      tabFg, tabBg,
      iconRatio: stroke ? ratio(stroke, iconBg) : null,
      stroke, iconBg,
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      bodyScrollW: document.body.scrollWidth,
      bodyClientW: document.body.clientWidth,
      widgetInert: widget.inert === true || widget.hasAttribute('inert'),
      widgetHidden: getComputedStyle(widget).visibility === 'hidden',
      titles,
    };
  });
}

for (const theme of ['light', 'dark']) {
  for (const width of [1200, 375, 320]) {
    test(`R5: ${theme} theme @${width}px — contrast ≥4.5/≥3, no overflow, titles in bounds`, { skip }, async () => {
      const { page, errors, context } = await openPage('/index.html');
      await page.evaluate((t) => {
        document.documentElement.dataset.theme = t;
      }, theme);
      await page.setViewportSize({ width, height: 900 });
      const m = await measureTheme(page);

      assert.ok(m.tabRatio >= 4.5,
        `active tab contrast ${m.tabRatio.toFixed(2)} (${m.tabFg} on ${m.tabBg})`);
      assert.ok(m.iconRatio !== null && m.iconRatio >= 3,
        `theme icon stroke contrast ${m.iconRatio} (${m.stroke} on ${m.iconBg})`);
      assert.ok(m.scrollW <= m.clientW,
        `document scrollWidth ${m.scrollW} > clientWidth ${m.clientW}`);
      assert.ok(m.bodyScrollW <= m.bodyClientW,
        `body scrollWidth ${m.bodyScrollW} > clientWidth ${m.bodyClientW}`);
      for (const t of m.titles) {
        assert.ok(t.left >= t.minLeft - 0.5,
          `pane title ${JSON.stringify(t.text)} at ${t.left} left of padding edge ${t.minLeft}`);
      }
      assert.ok(m.widgetInert, 'closed widget must be inert');
      assert.ok(m.widgetHidden, 'closed widget must be visibility:hidden');
      assert.deepEqual(errors, []);
      await context.close();
    });
  }
}

test('R5: page survives localStorage throwing', { skip }, async () => {
  const { page, errors, context } = await openPage('/index.html', {
    initScript: () => {
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        get() { throw new Error('storage disabled'); },
      });
    },
  });
  assert.deepEqual(errors, [],
    'no page error when localStorage reads/writes throw');
  // The page must still be interactive.
  await page.click('#tab-docs');
  await page.waitForSelector('#docs-toc a');
  await context.close();
});


test('notation: inline baselines, scaled statuses, due dots and precedence', { skip }, async () => {
  const { page, context } = await openPage('/test/notation.html');
  await page.waitForFunction(() => customElements.get('act-math') &&
    [...document.querySelectorAll('act-math, act-annuity')].every(el => el.shadowRoot?.querySelector('.grid')));
  const rows = await page.evaluate(() => [...document.querySelectorAll('.row')].map(row => {
    const box = el => { const r = el.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom,right:r.right}; };
    const baseline = el => {
      const m = document.createElement('span');
      m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
      el.append(m); const b = m.getBoundingClientRect().top; m.remove(); return b;
    };
    const symbols = [...row.querySelectorAll('act-math, act-annuity')].map(el => {
      const root = el.shadowRoot, principal = root.querySelector('.accent-wrap');
      const status = root.querySelector('.lr'), angle = status.querySelector('.angl');
      const dot = principal.querySelector('.accent-due');
      const prec = status.querySelector('.preced-wrap');
      const result = {
        principal: box(principal), principalBaseline: baseline(principal),
        status: box(status), statusBaseline: baseline(status),
        angle: box(angle), angleBaseline: baseline(angle),
        statusSize: parseFloat(getComputedStyle(status).fontSize),
        angleSize: parseFloat(getComputedStyle(angle).fontSize),
        borderTop: parseFloat(getComputedStyle(angle).borderTopWidth),
        borderRight: parseFloat(getComputedStyle(angle).borderRightWidth),
        dot: dot && box(dot),
        dotContent: dot && dot.textContent,
        dotBefore: dot && getComputedStyle(dot, '::before').backgroundColor,
        dotAfter: dot && getComputedStyle(dot, '::after').backgroundColor,
        overflow: getComputedStyle(root.querySelector('.grid')).overflow,
        precNum: prec && box(prec.querySelector('.preced-num')),
        precTarget: prec && box(prec.children[1]),
        statusText: status.textContent.trim(),
      };
      return result;
    });
    return {font:row.dataset.font, size:Number(row.dataset.size), symbols};
  }));
  for (const { font, size, symbols } of rows) {
    const label = `${font} ${size}px`;
    const main = symbols[0].principalBaseline;
    for (const s of symbols) {
      assert.ok(Math.abs(s.principalBaseline - main) < 0.5, `${label}: main baselines ${JSON.stringify(s)}`);
      assert.ok(s.statusSize < size && Math.abs(s.statusSize - size * 0.7) < 0.1, `${label}: script scale`);
      assert.ok(Math.abs(s.statusSize - s.angleSize) < 0.1, `${label}: duration not scaled twice`);
      assert.ok(s.statusBaseline - s.principalBaseline > size * 0.05 && s.statusBaseline - s.principalBaseline < size * 0.3, `${label}: status baseline ${JSON.stringify(s)}`);
      assert.ok(Math.abs(s.angleBaseline - s.statusBaseline) < 1, `${label}: angle baseline`);
      assert.ok(s.borderTop >= 1 && s.borderRight >= 1, `${label}: angle stroke visible`);
      assert.ok(s.angle.width > 0 && s.angle.height > 0 && s.statusText.includes('x:') && s.statusText.includes('n'), `${label}: status content`);
      assert.ok(s.principal.right <= s.status.x + 0.5 && s.status.right >= s.angle.right - 0.5, `${label}: no principal/status overlap`);
      assert.equal(s.overflow, 'visible', `${label}: grid must not clip notation`);
    }
    for (const i of [1,2,5]) {
      const s = symbols[i];
      assert.ok(s.dot && s.dotContent === '' && s.dotBefore !== 'rgba(0, 0, 0, 0)' && s.dotAfter !== 'rgba(0, 0, 0, 0)', `${label}: due uses visible drawn dots`);
      assert.ok(Math.abs((s.dot.x + s.dot.width/2) - (s.principal.x + s.principal.width/2)) < 0.5, `${label}: dots centered over principal`);
      assert.ok(s.dot.y >= s.principal.y && s.dot.bottom < s.principal.bottom, `${label}: dots in principal box`);
    }
    for (const i of [3,4]) {
      const s = symbols[i];
      assert.ok(s.precNum.bottom <= s.precTarget.y + 0.5, `${label}: precedence above target ${JSON.stringify(s)}`);
      assert.ok(Math.abs(s.precNum.x + s.precNum.width/2 - s.precTarget.x - s.precTarget.width/2) < 0.5, `${label}: precedence centered`);
    }
    assert.ok(symbols[3].precTarget.right < symbols[3].angle.x + 0.5, `${label}: term precedence over x`);
    assert.ok(Math.abs(symbols[4].precTarget.x - symbols[4].angle.x) < 0.5, `${label}: pure endowment precedence over duration`);
  }
  await context.close();
});

test('notation: playground renders the built bundle for each requested expression', { skip }, async () => {
  const { page, context } = await openPage('/index.html');
  for (const expression of [String.raw`\ax{x:\angln}`, String.raw`\ax**{x:\angln}`,
    String.raw`\ax**{\endowxn}`, String.raw`\Ax{\termxn}`, String.raw`\Ax{\pureendowxn}`]) {
    await page.fill('#code-input', expression);
    await page.waitForFunction(value => {
      const m = document.querySelector('#preview-pane act-math');
      return m?.textContent.trim() === value && !!m.shadowRoot?.querySelector('.lr .angl');
    }, expression);
    const details = await page.locator('#preview-pane act-math').evaluate(el => ({
      dot: !!el.shadowRoot.querySelector('.accent-due'),
      precedent: !!el.shadowRoot.querySelector('.preced-num'),
    }));
    assert.equal(details.dot, expression.includes('**'));
    assert.equal(details.precedent, /termxn|pureendowxn/.test(expression));
  }
  await context.close();
});


test('R8 step 0: shared bundled fonts gate rendering and mono reflects', { skip }, async () => {
  const { page, context } = await openPage('/test/notation.html', { initScript: () => {
    const NativeFontFace = window.FontFace;
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    window.releaseFonts = release;
    window.fontCreations = 0;
    window.fontErrors = [];
    window.FontFace = function (...args) {
      window.fontCreations++;
      const face = new NativeFontFace(...args);
      const original = face.load.bind(face);
      face.load = () => gate.then(original).catch(err => { window.fontErrors.push(String(err)); throw err; });
      return face;
    };
  }});
  const pending = await page.locator('act-math').first().evaluate(el => ({
    visibility: getComputedStyle(el).visibility,
    ready: el.hasAttribute('data-font-ready'),
    children: el.shadowRoot.childNodes.length,
  }));
  assert.deepEqual(pending, { visibility: 'hidden', ready: false, children: 0 });
  await page.evaluate(() => window.releaseFonts());
  await page.waitForFunction(() => [...document.querySelectorAll('act-math, act-annuity')]
    .every(el => el.hasAttribute('data-font-ready')));
  const info = await page.evaluate(() => {
    const sans = document.querySelector('.row[data-font="sans-serif"] act-math');
    const mono = document.querySelector('.row[data-font="monospace"] act-math');
    const styles = [getComputedStyle(sans).fontFamily, getComputedStyle(mono).fontFamily];
    const faces = [...document.fonts].map(f => [f.family.replace(/^"|"$/g, ''), f.status]);
    const before = mono.mono;
    mono.mono = false;
    const off = !mono.hasAttribute('mono');
    mono.mono = true;
    const on = mono.hasAttribute('mono');
    return { styles, faces, before, off, on, fontErrors: window.fontErrors, count: window.fontCreations,
      visible: getComputedStyle(sans).visibility, content: sans.shadowRoot.textContent };
  });
  assert.match(info.styles[0], /^"?Act Sans"?/);
  assert.match(info.styles[1], /^"?Act Mono"?/);
  assert.deepEqual(info.faces.sort(), [['Act Mono', 'loaded'], ['Act Sans', 'loaded']], JSON.stringify(info));
  assert.equal(info.count, 2, 'faces created once for all elements');
  assert.ok(info.before && info.off && info.on);
  assert.equal(info.visible, 'visible');
  assert.ok(info.content.includes('x'));
  await context.close();
});

test('R8 step 0: failed font loads release the fallback instead of hiding text', { skip }, async () => {
  const { page, context } = await openPage('/test/notation.html', { initScript: () => {
    window.FontFace = class { load() { return Promise.reject(new Error('blocked')); } };
  }});
  await page.waitForFunction(() => [...document.querySelectorAll('act-math, act-annuity')]
    .every(el => el.hasAttribute('data-font-ready')));
  const visible = await page.locator('act-math').first().evaluate(el => ({
    visibility: getComputedStyle(el).visibility,
    rendered: !!el.shadowRoot.querySelector('.grid'),
  }));
  assert.deepEqual(visible, { visibility: 'visible', rendered: true });
  await context.close();
});


test('demo uses the coqui logo and icons across themes and sizes', { skip: !RUN }, async () => {
  const context = await browser.newContext({ viewport: { width: 375, height: 800 } });
  const page = await context.newPage();
  await page.goto(base + '/index.html');
  const mark = page.locator('.brand-mark');
  await mark.waitFor({ state: 'visible' });
  assert.equal(await mark.getAttribute('src'), './assets/coqui-logo.jpg');
  assert.equal(await mark.getAttribute('alt'), '');
  assert.equal(await mark.evaluate(img => img.complete && img.naturalWidth > 0), true);
  assert.equal(await page.locator('.brand').getAttribute('href'), './index.html');
  for (const [selector, size] of [['link[rel="icon"]', 32], ['link[rel="apple-touch-icon"]', 180]]) {
    const url = await page.locator(selector).getAttribute('href');
    const response = await page.request.get(new URL(url, base).href);
    assert.equal(response.status(), 200);
    assert.match(response.headers()['content-type'], /^image\/png/);
    assert.equal(await page.locator(selector).getAttribute('sizes'), `${size}x${size}`);
  }
  await page.locator('#theme-toggle').click();
  assert.equal(await mark.isVisible(), true);
  assert.ok((await mark.boundingBox()).width > 0);
  await context.close();
});
