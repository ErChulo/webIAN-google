# Notation layout evidence

`before.png` renders the unmodified `c036528` bundle; `after.png` renders the
working-tree built bundle. Both are Chromium screenshots from the same fixture,
with 16px and 24px sans-serif and monospace inline samples and an
`<act-annuity>` public component. Generate with:

```sh
npm ci
npm run build
node test/capture-notation.mjs before
node test/capture-notation.mjs after
```

The images are browser output, **not** an independent LaTeX reference.
`../notation-reference.tex` is a separate reference source using the CTAN
packages. On a machine with TeX Live (including `actuarialsymbol`,
`actuarialangle`) and Poppler installed, generate a reference with:

```sh
pdflatex -interaction=nonstopmode -halt-on-error -output-directory=test/artifacts test/notation-reference.tex
pdftoppm -png -r 144 -singlefile test/artifacts/notation-reference.pdf test/artifacts/notation-reference
```

The reference image and its comparison were not generated here: CTAN and
Debian package hosts were unreachable and no LaTeX engine was installed.
Similarly, WebKit could not be installed from the blocked Playwright CDN. CI
is configured to run the browser suite against both engines.
