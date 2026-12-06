# Visual reference pack
Run from repo root (needs `pip install numpy pillow playwright`, Chromium, and a static server on the repo root):
```
python3 -m http.server 8766 &
python3 visual/tools/measure_web.py http://127.0.0.1:8766 '"Arimo"' /tmp/web.json
python3 visual/tools/compare.py visual/ref/ref_metrics.json /tmp/web.json 0.04   # exit 1 = fail
```
`measure_web.py` writes `_case.html` into the CWD and deletes it. Run it from the repo root.
