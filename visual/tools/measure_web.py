#!/usr/bin/env python3
"""Render every case in the browser and measure with the same code as the reference.
Usage: measure_web.py BASE_URL_OF_REPO_ROOT FONT_CSS_FAMILY OUT.json  (needs: playwright, numpy, pillow)
The page must load the library bundle from /dist/actuarial-symbols.esm.js"""
import sys, json, os, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from measure import measure
from playwright.sync_api import sync_playwright
base, family, out = sys.argv[1], sys.argv[2], sys.argv[3]
EM = int(os.environ.get('EM', '100'))
cases = [l.rstrip('\n').split('|', 1) for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cases.txt'))]
res = {}
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'], executable_path=os.environ.get('CHROMIUM_EXECUTABLE'))
    pg = b.new_page(viewport={'width': 1400, 'height': 600}, device_scale_factor=1)
    for name, tex in cases:
        html = f'''<meta charset=utf-8><style>body{{margin:0;padding:200px 60px;font:{EM}px {family};background:#fff;color:#000;line-height:1}}
act-math{{--act-font:{family}}}
.m{{display:inline-block;width:6px;height:1px;background:#f00;margin-right:10px}}</style>
<script type=module src="/dist/actuarial-symbols.esm.js"></script>
<span class=m></span><act-math>{tex}</act-math>'''
        open('_case.html', 'w').write(html)
        pg.goto(base + '/_case.html?c=' + name)
        pg.wait_for_function("document.querySelector('act-math')?.hasAttribute('data-font-ready')")
        matched = pg.evaluate('''family => {
            const normalized = family.replace(/^['"]|['"]$/g, '');
            const faces = [...document.fonts];
            return document.fonts.check(`100px ${family}`) &&
              faces.some(f => f.family.replace(/^['"]|['"]$/g, '') === normalized && f.status === 'loaded') &&
              getComputedStyle(document.querySelector('act-math')).fontFamily.split(',')[0].replace(/^['"]|['"]$/g, '') === normalized;
        }''', family)
        if not matched: raise RuntimeError(f'bundled font not loaded or selected: {family}')
        png = os.path.join(tempfile.gettempdir(), name + '.png'); pg.screenshot(path=png)
        res[name] = {'tex': tex, **measure(png, EM)}
    b.close()
os.remove('_case.html')
json.dump({'em_px': EM, 'font': family, 'cases': res}, open(out, 'w'), indent=1)
