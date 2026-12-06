# Reference source
- Built with TeX Live pdflatex, package `actuarialsymbol` v1.1 (2019/06/13) + `actuarialangle`, `standalone`, `xcolor`.
- Font: Computer Modern (TeX default math). 12 pt. Rasterized at 600 dpi (`pdftoppm -r 600`). em = 12*600/72.27 = 99.63 px.
- Each `.tex` has a red rule on the baseline (bottom edge = baseline). `visual/tools/measure.py` reads it.
- `ref_metrics.json` = measured numbers. Regenerate only if you have TeX; the agent does not need to.
- Gated metrics (font-independent): `drop_em`, `accent_gap_em`, `accent_h_em`. `width_em`, `rise_em` are informational (CM vs Arimo/Cousine differ).
- License of reference sample images: output of LPPL software, made for this project's tests.
