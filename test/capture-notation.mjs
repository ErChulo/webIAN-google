// Capture the same fixture against the base bundle and the current build.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const which = process.argv[2] || 'after';
if (!['before', 'after'].includes(which)) throw new Error('Use before or after');
const bundle = which === 'before'
  ? execFileSync('git', ['show', 'c036528:dist/actuarial-symbols.esm.js'], { cwd: root })
  : readFileSync(root + '/dist/actuarial-symbols.esm.js');
const html = `<!doctype html><style>body{background:white;color:#111;margin:30px} .row{margin:24px 0;line-height:2} .label{font:14px sans-serif;color:#555} act-math,act-annuity {margin:0 8px}</style><script type="module" src="/dist/actuarial-symbols.esm.js"></script><h3>Inline notation — browser output</h3><div id="rows"></div><script>const values=['\\\\ax{x:\\\\angln}','\\\\ax**{x:\\\\angln}','\\\\ax**{\\\\endowxn}','\\\\Ax{\\\\termxn}','\\\\Ax{\\\\pureendowxn}']; for(const font of ['sans-serif','monospace'])for(const size of [16,24]){let r=document.createElement('div');r.className='row';r.style='font-family:'+font+';font-size:'+size+'px';r.innerHTML='<div class="label">'+font+' '+size+'px — plain, due, endowment, term, pure endowment; public component</div> Text '+values.map(v=>'<act-math>'+v+'</act-math>').join(' ')+' <act-annuity x="x" n="n" due></act-annuity> text';document.querySelector('#rows').append(r)}</script>`;
const server = createServer((req, res) => {
  if (req.url === '/dist/actuarial-symbols.esm.js') {
    res.setHeader('Content-Type', 'text/javascript');
    res.end(bundle);
  } else {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(html);
  }
}).listen(0, '127.0.0.1');
await new Promise(resolve => server.once('listening', resolve));
let browser;
try {
  try {
    browser = await chromium.launch();
  } catch {
    // The npm-packaged Chromium supplies an offline Linux fallback.
    const { default: spart } = await import('@sparticuz/chromium');
    mkdirSync('/tmp/al2023', { recursive: true });
    writeFileSync('/tmp/al2023libs.tar', brotliDecompressSync(readFileSync(root + '/node_modules/@sparticuz/chromium/bin/al2023.tar.br')));
    execFileSync('tar', ['-xf', '/tmp/al2023libs.tar', '-C', '/tmp/al2023']);
    process.env.LD_LIBRARY_PATH = ['/tmp/al2023/lib', process.env.LD_LIBRARY_PATH].filter(Boolean).join(':');
    browser = await chromium.launch({ executablePath: await spart.executablePath() });
  }
  const page = await browser.newPage({ viewport: { width: 1200, height: 700 }, deviceScaleFactor: 2 });
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForFunction(() => customElements.get('act-math'));
  await page.screenshot({ path: root + '/test/artifacts/' + which + '.png', fullPage: true });
} finally {
  await browser?.close();
  server.close();
}
