# R8 v2 blocked: no reference available

Step 0 is implemented with bundled Arimo and Cousine subsets. The geometry has
not been calibrated, and the notices and runtime checks required by step 6 are
not implemented; the draft is not release-ready.

Step 1 sources were tried in order:

1. `visual/ref/user/` does not exist and no PDF was attached.
2. Neither `lualatex` nor `xelatex` nor `pdftoppm` is installed. Debian
   package-index refresh could not connect to the Debian repositories, so TeX
   Live could not be installed through apt.
3. The CTAN documentation request
   `https://mirrors.ctan.org/macros/latex/contrib/actuarialsymbol/actuarialsymbol.pdf`
   failed with curl error 35 (TLS connection failure). A third-party GitHub
   TeX Live snapshot lists a PDF with that filename, but its identity against
   the CTAN copy has not been verified and it was not used as ground truth.

Per step 1D, R8 stopped here. No reference metrics, tolerance comparisons,
geometry calibration, R8 geometry regression matrix, or calibrated-font
claims were created. The pre-existing layout patch predates R8 and remains
unverified against LaTeX.
