# COVERAGE — `actuarialsymbol.dtx` vs this library

**Source:** `actuarialsymbol.dtx` v1.1 (2019-06-13, David Beauchemin &
Vincent Goulet, LPPL), obtained as text. Direct CTAN access
(`mirrors.ctan.org`, `ctan.org`) was unavailable from this environment
(connection refused), so the file was read from a TeX Live mirror on GitHub:
`Ezharjan/LateX` → `texlive/2022/texmf-dist/source/latex/actuarialsymbol/actuarialsymbol.dtx`
(upstream repository: `latexstudio/actuarialsymbol`).

**Status values**

- **supported** — parses and renders the same structure as the dtx.
- **partial** — works, with an explicitly listed difference.
- **missing** — not implemented here.

**Test column** refers to `test/parser.test.js` cases (numbers `1`–`6` and
the named `R1` case) unless a browser test is named. Case `1` renders every
macro token that appears in the README tables, so it covers every macro
below marked supported.

## Argument order and star semantics (checked against the dtx)

| Macro | dtx definition | this library | verdict |
| :--- | :--- | :--- | :--- |
| `\actsymb` | `[ll][ul][P]{S}{lr}[ur]`, **no star** (`\new@ifnextchar` chain only — a `*` would typeset literally) | same order: `[ll][ul][prefix]{sym}{lr}[ur]`; a `*` passes through as literal text | match |
| `\twoletsymb` | `[kern]{sym1}{sym2}` → `(sym1⟨kern⟩sym2)`, **no star** | same order; `kern` is parsed and ignored (see README Limitations) | match (kern ignored) |
| `\premium` `\reserve` `\paidup` | **star → `\bar` on the prefix letter** (`\@ifstar{\acts@actpremres{\bar{#1}}}`), arguments `[ll][ul]{sym}[ur]`, principal passed with empty `lr` | star → `.accent-bar` over `.prefix-char` only (R1 fix); same argument order; empty `lr` | match (star semantics fixed in R1) |
| `\Ax` `\ax` … (shortcuts) | `*` → overline, `**` → diaeresis (annuities) | identical mapping in `standardShortcuts` | match |
| `\nthtop` `\firsttop` … | `*` selects the variable-skip spacing variant (spacing only) | star consumed, default spacing rendered | **partial** — see mismatch 3 |

## User-level macros defined by the dtx

| Macro | Status | Covering test |
| :--- | :--- | :--- |
| `\lx` | supported | parser 1 (README tables) |
| `\Lx` | supported | parser 1 |
| `\dx` | supported | parser 1 |
| `\Dx` | supported | parser 1 |
| `\px` | supported | parser 1 |
| `\qx` | supported | parser 1 |
| `\Ax` | supported | parser 1 |
| `\Ex` | supported | parser 1 |
| `\ax` | supported | parser 1 |
| `\sx` | supported | parser 1 |
| `\aringx` | supported | parser 1 |
| `\eringx` | supported | parser 1 |
| `\Px` | supported | parser 1 |
| `\Vx` | supported | parser 1 |
| `\Wx` | supported | parser 1 |
| `\IA` | supported | parser 1 |
| `\IbA` | **missing** | — (mismatch 1) |
| `\ImA` | **missing** | — (mismatch 1) |
| `\DA` | supported | parser 1 |
| `\DbA` | **missing** | — (mismatch 1) |
| `\DmA` | **missing** | — (mismatch 1) |
| `\Ia` | supported | parser 1 |
| `\Is` | supported | parser 1 |
| `\Da` | supported | parser 1 |
| `\Ds` | supported | parser 1 |
| `\premium` | supported | parser 1; parser R1 (star) |
| `\reserve` | supported | parser 1; parser R1 (star) |
| `\paidup` | supported | parser 1; parser R1 (star) |
| `\actsymb` | supported | parser 1 (order verified above) |
| `\twoletsymb` | partial | parser 1 (order verified; kern ignored) |
| `\nthtop` | partial | parser 1 (star spacing → default) |
| `\nthbottom` | partial | parser 1 (star spacing → default) |
| `\firsttop` | partial | parser 1 (star spacing → default) |
| `\secondtop` | partial | parser 1 (star spacing → default) |
| `\thirdtop` | partial | parser 1 (star spacing → default) |
| `\firstbottom` | partial | parser 1 (star spacing → default) |
| `\secondbottom` | partial | parser 1 (star spacing → default) |
| `\thirdbottom` | partial | parser 1 (star spacing → default) |
| `\itop` (=`\firsttop`) | **missing** | — (mismatch 2) |
| `\iitop` (=`\secondtop`) | **missing** | — (mismatch 2) |
| `\iiitop` (=`\thirdtop`) | **missing** | — (mismatch 2) |
| `\ibottom` (=`\firstbottom`) | **missing** | — (mismatch 2) |
| `\iibottom` (=`\secondbottom`) | **missing** | — (mismatch 2) |
| `\iiibottom` (=`\thirdbottom`) | **missing** | — (mismatch 2) |
| `\term` | supported | parser 1 |
| `\termxn` | supported | parser 1 |
| `\pureendow` | supported | parser 1 |
| `\pureendowxn` | supported | parser 1 |
| `\endow` | supported | parser 1 |
| `\endowxn` | supported | parser 1 |

`\Bx` is **not counted**: the dtx only shows it in a remark as an example of
a shortcut a *user* would define in their preamble
(`\newcommand{\Bx}{\@actinssc{B}}`); the package does not ship it.

## Macros documented by this dtx but defined in `actuarialangle.sty`

(That package is imported by `actuarialsymbol` at load time; the dtx uses
these in its examples.)

| Macro | Status | Covering test |
| :--- | :--- | :--- |
| `\angl` | supported | parser 1 |
| `\angln` | supported | parser 1 |
| `\anglr` | supported | parser 1 |
| `\anglk` | supported | parser 1 |
| `\actuarialangle` | supported | parser 1 |
| `\group` | supported | parser 1 |
| `\overanglebracket` | supported | parser 1 |
| `\joint` | supported | parser 1 |

## Explicit mismatches

1. **`\IbA`, `\ImA`, `\DbA`, `\DmA` are missing.** The dtx ships them
   (`\newcommand*{\IbA}{\@twoletinssc{\bar{I}}A}` etc.); this library
   implements only `\IA`, `\DA`, `\Ia`, `\Is`, `\Da`, `\Ds`. The bar-over-I
   and `I^{(m)}` forms are not rendered.
2. **Aliases `\itop`, `\iitop`, `\iiitop`, `\ibottom`, `\iibottom`,
   `\iiibottom` are missing.** The dtx defines them with `\let`; this
   library supports only the `firsttop`/`secondtop`/… names.
3. **Star on `\nthtop`/`\nthbottom`/`\firsttop`… is partial.** In the dtx
   the star selects the variable-skip spacing variant (`\@varnthtop`,
   default `\nthtopskip` instead of `\nthtopsep`) — a spacing difference
   only. This library consumes the star (so no literal `*` leaks) and
   renders the default spacing.
4. **`[kern]` of `\twoletsymb` and `[len]` of `\nthtop`/`\nthbottom` are
   parsed and ignored** — no TeX length arithmetic (default
   `\twoletkern = 0.1em` not reproduced). See README → Limitations.
5. **`_` and `^` (subscript/superscript) are unsupported**, so dtx showcase
   forms such as `\DA_{\termxn}` cannot be written. See README →
   Limitations.
6. **Visual metrics are structural, not typographic.** Exact box spacing,
   `\mathpalette` sizes and `\kern` adjustments from the dtx are not
   reproduced; rendering is CSS-grid based.
