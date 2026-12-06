# actuarial-symbols

> **Work in progress:** embedded Arimo and Cousine font support is being added,
> but glyph geometry has not yet been calibrated against an independent
> reference. The font warnings and full visual-fidelity tests are not complete.

A zero-dependency Web Components library that implements the macros listed below from **`actuarialsymbol.dtx`** and **`actuarialangle.sty`** for sans-serif and monospace web fonts. Macro-by-macro status against the dtx is tracked in [COVERAGE.md](./COVERAGE.md).

Designed for direct CDN delivery via ESM or `<script>` tags—no server calls and no MathJax/KaTeX overhead.

---

## Table of Contents

- [Installation & CDN Usage](#installation--cdn-usage)
- [Quick Start](#quick-start)
- [Authoring recipes](#authoring-recipes)
- [Custom Elements & Attributes](#custom-elements--attributes)
  - [`<act-math>`](#act-math)
  - [`<act-symb>`](#act-symb)
  - [Shorthand Elements (`<act-ax>`, `<act-annuity>`, etc.)](#shorthand-elements)
  - [`<act-angl>`](#act-angl)
  - [`<act-roof>`](#act-roof)
  - [`<act-preced>`](#act-preced)
  - [`<act-twolet>`](#act-twolet)
- [Supported LaTeX Macros](#supported-latex-macros)
  - [Core Commands & Angles](#core-commands--angles)
  - [Joint-Life Status & Precedence](#joint-life-status--precedence)
  - [Standard Life Contingencies & Star (`*`) Variants](#standard-life-contingencies--star--variants)
  - [Two-Letter Increasing & Decreasing Shortcuts](#two-letter-increasing--decreasing-shortcuts)
  - [Premium, Reserve & Paid-Up Shortcuts](#premium-reserve--paid-up-shortcuts)
- [Styling & CSS Custom Properties](#styling--css-custom-properties)
- [JavaScript API & TypeScript Support](#javascript-api--typescript-support)
- [License](#license)

---

## Installation & CDN Usage

### Via jsDelivr CDN (ES Module)

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/ErChulo/webIAN-google@v1.1.0/dist/actuarial-symbols.esm.js"></script>
```

### Via jsDelivr CDN (Classic IIFE Script)

```html
<script src="https://cdn.jsdelivr.net/gh/ErChulo/webIAN-google@v1.1.0/dist/actuarial-symbols.min.js"></script>
```

### Via npm / Local Build

```bash
npm install actuarial-symbols
```

```javascript
import 'actuarial-symbols';
```

Release candidates are tagged `vX.Y.Z-rc.N`, published to the npm `rc` tag, and available on the CDN with the same pattern: `https://cdn.jsdelivr.net/gh/ErChulo/webIAN-google@vX.Y.Z-rc.N/dist/actuarial-symbols.esm.js`.

---

## Quick Start

Use `<act-math>` to write inline LaTeX macros directly from `actuarialsymbol.dtx`, or use semantic HTML custom elements for reactive data binding:

```html
<p>
  Endowment identity:
  <act-math>\Ax{\termxn} + \Ax{\pureendowxn} = \Ax{\endowxn}</act-math>
</p>

<p>
  Continuous joint annuity:
  <act-annuity x="xy" n="n" continuous></act-annuity>
</p>

<p>
  Reserve notation:
  <act-math>\reserve*[t]{\Ax{x:\angln}}</act-math>
</p>
```

---

## Authoring recipes

Copy-paste recipes for everyday actuarial work. Each block is a complete payload for `<act-math>` (or the playground code pane on the demo site) — one formula per line.

### Insurance, pure endowments & endowments

```html
<act-math>\Ax{\termxn}</act-math>
<act-math>\Ax{\pureendowxn}</act-math>
<act-math>\Ax{\endowxn}</act-math>
<act-math>\Ax*{\group{xy}:\angln}</act-math>
```

### Annuities: due, continuous & complete

```html
<act-math>\ax**{x:\angln}</act-math>
<act-math>\ax*{x:\angln}</act-math>
<act-math>\sx**{x:\angln}</act-math>
<act-math>\eringx{x}</act-math>
```

### Joint lives & precedence

```html
<act-math>\Ax*{\group{xy}:\angln}</act-math>
<act-math>\qx{\firsttop{x}\secondbottom{y}}</act-math>
<act-math>\ax**{\nthtop[2]{1}{x}\nthbottom{2}{2}{y}}</act-math>
```

### Premiums, reserves & paid-up

```html
<act-math>\premium[t]{\Ax{\endowxn}}</act-math>
<act-math>\reserve*[t]{\Ax{x:\angln}}</act-math>
<act-math>\paidup[t]{\Ax{x:\anglk}}</act-math>
```

### Increasing & decreasing

```html
<act-math>\Ia**{x:\angln}</act-math>
<act-math>\IA*{x:\angln}</act-math>
<act-math>\Ds{x:\angln}</act-math>
```

---

## Custom Elements & Attributes

### JavaScript properties

Every attribute has a matching reflected property (declared in `index.d.ts`).
Setting a property updates the attribute and re-renders through the same
reactive pipeline as markup changes:

```html
<script type="module">
  import 'actuarial-symbols';
  const ann = document.createElement('act-annuity');
  ann.x = 'x';
  ann.n = 'n';
  ann.due = true;          // boolean properties toggle their attribute
  console.log(ann.due);    // true
  document.body.append(ann);
</script>
```

### `<act-math>`

Compiles any `actuarialsymbol` or `actuarialangle` LaTeX macro string on the client side. Automatically re-renders via `MutationObserver` when its text content changes dynamically.

```html
<act-math>\actsymb[1][t]{q}{\firsttop{x}\secondbottom{y}}</act-math>
```

---

### `<act-symb>`

The core 4-corner script grid component mirroring `\actsymb`.

| Attribute | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `principal` | `string` | `""` | Core actuarial symbol (e.g., `A`, `a`, `P`, `V`). Supports nested TeX macros. |
| `ul` | `string` | `""` | Upper-left script (e.g., deferral period or precedence). |
| `ll` | `string` | `""` | Lower-left script (e.g., duration `t` or deferral `m`). |
| `ur` | `string` | `""` | Upper-right script (e.g., payment frequency `(m)` or `1`). |
| `lr` | `string` | `""` | Lower-right script (e.g., status `x:\angln`). Supports nested TeX macros. |
| `accent` | `'due' \| 'bar' \| 'tilde' \| 'ring' \| ''` | `""` | Top diacritic mark (`¨`, `¯`, `~`, or `°`). |
| `prefix` | `string` | `""` | Optional prefix symbol wrapped around the core grid (e.g., `P`, `V`, `W`). |

**Example:**

```html
<act-symb principal="A" ll="t" lr="x:\angln" ur="(m)" accent="bar"></act-symb>
```

---

### Shorthand Elements

All shorthand components inherit from `<act-symb>` and pre-populate the `principal` character while mapping semantic attributes (`x`, `n`, `t`, etc.) into the 4-corner layout.

| Tag Name | Principal | Default Meaning |
| :--- | :---: | :--- |
| `<act-ax>` | `A` | Life insurance / present value of benefit |
| `<act-annuity>` | `a` | Life annuity present value |
| `<act-sx>` | `s` | Accumulated value of annuity |
| `<act-ex>` | `E` | Pure endowment factor |
| `<act-px>` | `p` | Survival probability |
| `<act-qx>` | `q` | Mortality / failure probability |
| `<act-lx>` | `l` | Number of lives surviving to age `x` |
| `<act-dx>` | `d` | Number of deaths between age `x` and `x + 1` |
| `<act-vx>` | `V` | Benefit reserve |
| `<act-wx>` | `W` | Paid-up insurance benefit |

#### Shorthand Attributes

| Attribute | Type | Description |
| :--- | :--- | :--- |
| `x` | `string` | Age or life status placed in lower-right (`lr`). |
| `n` | `string` | Term duration wrapped in an actuarial angle (`\angl{n}`) in lower-right (`lr`). |
| `t` | `string` | Duration / time parameter placed in lower-left (`ll`). |
| `m` | `string` | Deferral period placed in lower-left (`ll`) when `t` is omitted. |
| `top` | `string` | Upper-left (`ul`) script. |
| `ur` | `string` | Upper-right (`ur`) script. |
| `prefix` | `string` | Optional outer prefix (e.g., `P`, `V`, `W`). |
| `due` | `boolean` | Adds diaeresis (`¨`) above the principal symbol (annuity-due). |
| `continuous` | `boolean` | Adds overbar (`¯`) above the principal symbol (continuous payment/benefit). |
| `paidup` | `boolean` | Adds tilde (`~`) above the principal symbol. |
| `ring` | `boolean` | Adds ring (`°`) above the principal symbol (complete expectation). |

**Example:**

```html
<act-annuity x="x" n="n" due ur="(12)"></act-annuity>
<act-qx x="x" t="t"></act-qx>
```

---

### `<act-angl>`

Renders an actuarial angle (`actuarialangle.sty`) around its inner content using crisp, pixel-snapped CSS borders.

```html
<act-angl>n</act-angl>
```

---

### `<act-roof>`

Renders a square roof (`\overanglebracket` / `\group`) over joint-life statuses.

```html
<act-roof>xy</act-roof>
```

---

### `<act-preced>`

Stacks a precedence number directly above or below a life status (`\nthtop` / `\nthbottom`).

| Attribute | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `pos` | `'top' \| 'bottom'` | `'top'` | Places the precedence number above (`top`) or below (`bottom`) the status. |
| `num` | `string` | `""` | Precedence number (e.g., `1`, `2`, `3`). |

```html
<act-preced pos="top" num="1">x</act-preced><act-preced pos="bottom" num="2">y</act-preced>
```

---

### `<act-twolet>`

Renders parenthesized two-letter symbols (`\twoletsymb`) with optical kerning between letters.

| Attribute | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `first` | `string` | `'I'` | First letter (e.g., `I` for increasing, `D` for decreasing). |
| `second` | `string` | `'A'` | Second letter (e.g., `A`, `a`, `s`). |
| `accent` | `'' \| 'bar' \| 'due'` | `""` | Optional accent (`¯` or `¨`) applied to the second letter. |

```html
<act-twolet first="I" second="a" accent="due"></act-twolet>
```

---

## Supported LaTeX Macros

All macros below can be used inside `<act-math>...</act-math>` or passed to `renderTex()`.

### Core Commands & Angles

| LaTeX Macro | Syntax | Description |
| :--- | :--- | :--- |
| `\actsymb` | `\actsymb[ll][ul][prefix]{sym}{lr}[ur]` | General 4-corner actuarial symbol with optional outer prefix. |
| `\twoletsymb` | `\twoletsymb[kern]{sym1}{sym2}` | Parenthesized two-letter symbol with tightened kerning. |
| `\angl` | `\angl{dur}` | Actuarial angle around `dur`. |
| `\actuarialangle` | `\actuarialangle{dur}` | Alias for `\angl{dur}`. |
| `\angln` | `\angln` | Shorthand for `\angl{n}`. |
| `\anglr` | `\anglr` | Shorthand for `\angl{r}`. |
| `\anglk` | `\anglk` | Shorthand for `\angl{k}`. |

---

### Joint-Life Status & Precedence

| LaTeX Macro | Syntax | Description |
| :--- | :--- | :--- |
| `\overanglebracket` | `\overanglebracket{status}` | Draws a top-and-sides square roof over `status`. |
| `\group` | `\group{status}` | Alias for `\overanglebracket{status}`. |
| `\joint` | `\joint{status}` | Draws a top overline bar over `status`. |
| `\nthtop` | `\nthtop[len]{num}{status}` | Places `num` directly above `status`. |
| `\nthbottom` | `\nthbottom[len]{num}{status}` | Places `num` directly below `status`. |
| `\firsttop` | `\firsttop{status}` | Places `1` above `status`. |
| `\secondtop` | `\secondtop{status}` | Places `2` above `status`. |
| `\thirdtop` | `\thirdtop{status}` | Places `3` above `status`. |
| `\firstbottom` | `\firstbottom{status}` | Places `1` below `status`. |
| `\secondbottom` | `\secondbottom{status}` | Places `2` below `status`. |
| `\thirdbottom` | `\thirdbottom{status}` | Places `3` below `status`. |
| `\term` | `\term{x}{n}` | Formats term status (`1` over `x` followed by `:\angl{n}`). |
| `\termxn` | `\termxn` | Shorthand for `\term{x}{n}`. |
| `\pureendow` | `\pureendow{x}{n}` | Formats pure endowment status (`x:` followed by `1` over `\angl{n}`). |
| `\pureendowxn` | `\pureendowxn` | Shorthand for `\pureendow{x}{n}`. |
| `\endow` | `\endow{x}{n}` | Formats endowment status `x:\angl{n}`. |
| `\endowxn` | `\endowxn` | Shorthand for `\endow{x}{n}`. |

---

### Standard Life Contingencies & Star (`*`) Variants

All standard shortcuts accept `[ll][ul]{lr}[ur]`.

| LaTeX Macro | Star Variants | Description |
| :--- | :--- | :--- |
| `\lx`, `\Lx` | — | Life table survivorship functions `l` and `L`. |
| `\dx`, `\Dx` | — | Life table decrement `d` and commutation function `D`. |
| `\px`, `\qx` | — | Survival probability `p` and mortality probability `q`. |
| `\Ax` | `\Ax*` (`Ā`) | Life insurance present value (`*` = continuous). |
| `\Ex` | `\Ex*` (`Ē`) | Pure endowment factor (`*` = continuous). |
| `\ax` | `\ax*` (`ā`), `\ax**` (`ä`) | Life annuity present value (`*` = continuous, `**` = due). |
| `\sx` | `\sx*` (`s̄`), `\sx**` (`s̈`) | Accumulated annuity value (`*` = continuous, `**` = due). |
| `\aringx` | — | Complete annuity (`å`). |
| `\eringx` | — | Complete expectation of life (`e̊`). |
| `\Px`, `\Vx`, `\Wx` | — | Direct single-letter `P`, `V`, and `W` grid shortcuts. |

---

### Two-Letter Increasing & Decreasing Shortcuts

All two-letter shortcuts accept `[ll][ul]{lr}[ur]`.

| LaTeX Macro | Star Variants | Output | Description |
| :--- | :--- | :--- | :--- |
| `\IA` | `\IA*` | `(IA)`, `(IĀ)` | Increasing life insurance. |
| `\DA` | `\DA*` | `(DA)`, `(DĀ)` | Decreasing life insurance. |
| `\Ia` | `\Ia*`, `\Ia**` | `(Ia)`, `(Iā)`, `(Iä)` | Increasing life annuity. |
| `\Is` | `\Is*`, `\Is**` | `(Is)`, `(Is̄)`, `(Is̈)` | Increasing accumulated annuity. |
| `\Da` | `\Da*`, `\Da**` | `(Da)`, `(Dā)`, `(Dä)` | Decreasing life annuity. |
| `\Ds` | `\Ds*`, `\Ds**` | `(Ds)`, `(Ds̄)`, `(Ds̈)` | Decreasing accumulated annuity. |

---

### Premium, Reserve & Paid-Up Shortcuts

Accept `[ll][ul]{benefit}[ur]`.

| LaTeX Macro | Star Variant | Prefix | Description |
| :--- | :--- | :---: | :--- |
| `\premium` | `\premium*` (`P̄`) | `P` | Net/gross premium for a given benefit symbol. |
| `\reserve` | `\reserve*` (`V̄`) | `V` | Benefit reserve for a given benefit symbol. |
| `\paidup` | `\paidup*` (`W̄`) | `W` | Paid-up insurance benefit for a given benefit symbol. |

---

## Limitations

**Known notation defects (not release-ready):**

- Life-table shortcuts `\lx` / `<act-lx>` use a plain `l` instead of TeX's
  `\ell`; `\Lx` and `\Dx` use plain capitals instead of calligraphic
  `\mathcal{L}` and `\mathcal{D}`.
- Premium, reserve, and paid-up mark placement has only been checked for the
  supplied examples; other script combinations remain unverified and may be
  misplaced.


This library is a structural re-implementation of the macro set documented in
`actuarialsymbol.dtx`; it does not reproduce LaTeX's exact box metrics. The
macro-by-macro status (supported / partial / missing, with mismatches listed
explicitly) lives in [COVERAGE.md](./COVERAGE.md).

- The optional `[kern]` argument of `\twoletsymb` and `[len]` of
  `\nthtop`/`\nthbottom` are parsed but **ignored** — no TeX length
  arithmetic (the default `\twoletkern = 0.1em` is not reproduced).
- `_` (subscript) and `^` (superscript) are **not supported**; express
  scripts through macro arguments (the corner positions of
  `\actsymb`/`<act-symb>`) instead.

---

## Styling & CSS Custom Properties

Components inherit `font-size` and `color`. The default font is the bundled Arimo subset; use the `mono` attribute for the bundled Cousine subset. `--act-font` overrides the font stack, but other fonts are unsupported. Visual calibration and the corresponding warnings remain incomplete. Override the CSS custom properties below on `:root` or individual tags to adjust spacing:

| CSS Variable | Default | Description |
| :--- | :--- | :--- |
| `--act-script-scale` | `0.7` | Font size multiplier for corner scripts (`ul`, `ll`, `ur`, `lr`). |
| `--act-script-gap` | `0.04em` | Horizontal padding between the principal symbol and corner scripts. |
| `--act-sub-shift` | `0.15em` | Lower script baseline displacement. |
| `--act-angle-sub-shift` | `0.24em` | Lower script displacement when a duration angle is present. |
| `--act-tall-angle-sub-shift` | `0.35em` | Lower shift when the angle contains a tall glyph. |
| `--act-prefix-sub-shift` | `0.25em` | Lower shift for a left prefix script. |
| `--act-sup-sub-shift` | `0.33em` | Lower script displacement when an upper script is present. |
| `--act-sup-shift` | `0.42em` | Upper script baseline displacement. |
| `--act-stroke` | `max(1px, 0.065em)` | Line thickness for actuarial angles, roofs, overlines, and continuous bars. |
| `--act-twolet-kern` | `-0.07em` | Horizontal kerning between letters inside `\twoletsymb` (e.g., `(IA)`). |

### Shadow Parts

`<act-symb>` and all shorthand elements expose CSS `::part()` selectors for direct styling:

- `::part(grid)` — The outer `inline-grid` container
- `::part(principal)` — The central principal symbol cell
- `::part(ul)` — Upper-left script cell
- `::part(ll)` — Lower-left script cell
- `::part(ur)` — Upper-right script cell
- `::part(lr)` — Lower-right script cell

---

## JavaScript API & TypeScript Support

The package exports `renderTex(input: string): string` alongside all custom element classes (`ActSymb`, `ActMath`, `ActAngl`, `ActRoof`, `ActPreced`, `ActTwoLet`, and `ActShorthand`), with full `HTMLElementTagNameMap` declarations included in `index.d.ts`.

```javascript
import { renderTex } from 'actuarial-symbols';

const htmlString = renderTex('\\Ax*{\\endowxn}');
```

---

## License

MIT
