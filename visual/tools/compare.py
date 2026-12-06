#!/usr/bin/env python3
"""Gated metrics (exit 1 if outside tol): drop_em, accent_gap_em, accent_h_em. width_em and rise_em depend on the principal font (reference = Computer Modern) and are informational (WARN when far off).
compare.py ref_metrics.json web_metrics.json  -> table, exit 1 if any metric outside tolerance (default 0.04 em)"""
import json, sys
tol = float(sys.argv[3]) if len(sys.argv) > 3 else 0.04
R = json.load(open(sys.argv[1]))['cases']; W = json.load(open(sys.argv[2]))['cases']
bad = 0
GATED = {'drop_em', 'accent_gap_em', 'accent_h_em'}
print(f"{'case':16}{'metric':16}{'ref':>8}{'web':>8}{'diff':>8}  ok")
for n, r in R.items():
    for k, v in r.items():
        if k == 'tex': continue
        w = W[n].get(k)
        if w is None: print(f'{n:16}{k:16}{v:8.3f}{"-":>8}{"-":>8}  FAIL(missing)'); bad += 1; continue
        d = w - v
        if k in GATED:
            ok = abs(d) <= tol; bad += (not ok); tag = 'ok' if ok else 'FAIL'
        else:  # font-dependent (reference font is Computer Modern): informational
            tag = 'info' if abs(d) <= (0.15 if k == 'rise_em' else max(0.15, 0.15 * v)) else 'WARN'
        print(f'{n:16}{k:16}{v:8.3f}{w:8.3f}{d:+8.3f}  {tag}')
print('FAILS:', bad); sys.exit(1 if bad else 0)
