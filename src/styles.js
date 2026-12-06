const css = `
  :host {
    display: inline-flex;
    align-items: baseline;
    vertical-align: baseline;
    font-family: var(--act-font, 'Act Sans', Arimo, Arial, Helvetica, sans-serif);
    font-size: inherit;
    line-height: 1;
    white-space: nowrap;
    --act-script-scale: 0.7;
    --act-sub-shift: 0.15em;
    --act-angle-sub-shift: 0.24em;
    --act-sup-sub-shift: 0.33em;
    --act-tall-angle-sub-shift: 0.35em;
    --act-prefix-sub-shift: 0.25em;
    --act-sup-shift: 0.42em;
    --act-script-gap: 0.04em;
    --act-stroke: max(1px, 0.065em);
    --act-twolet-kern: -0.07em;
  }

  :host([mono]) {
    font-family: var(--act-font, 'Act Mono', Cousine, 'Courier New', monospace);
  }
  :host(:not([data-font-ready])) { visibility: hidden; }

  /* 4-corner script grid (\actsymb) */
  .grid {
    display: inline-grid;
    grid-template-columns: auto auto auto;
    grid-template-rows: auto;
    align-items: baseline;
  }

  .principal {
    grid-column: 2;
    grid-row: 1;
    align-self: baseline;
    padding: 0 var(--act-script-gap);
  }

  .script {
    font-size: calc(var(--act-script-scale) * 1em);
    line-height: 1;
    align-self: baseline;
    position: relative;
  }

  /* All cells share the principal's baseline; visual offsets do not move it. */
  .ul, .ll { grid-column: 1; grid-row: 1; text-align: right; }
  .ur, .lr { grid-column: 3; grid-row: 1; text-align: left; }
  .ul, .ur { top: calc(-1 * var(--act-sup-shift) / var(--act-script-scale)); }
  .ll, .lr { top: calc(var(--act-sub-shift) / var(--act-script-scale)); }

  .has-angle > .ll, .has-angle > .lr { top: calc(var(--act-angle-sub-shift) / var(--act-script-scale)); }
  .has-tall-angle > .ll, .has-tall-angle > .lr { top: calc(var(--act-tall-angle-sub-shift) / var(--act-script-scale)); }
  .prefix-wrap > .grid > .ll { top: calc(var(--act-prefix-sub-shift) / var(--act-script-scale)); }
  .has-sup > .ll, .has-sup > .lr { top: calc(var(--act-sup-sub-shift) / var(--act-script-scale)); }

  /* Extended \actsymb prefix for \premium, \reserve, \paidup */
  .prefix-wrap {
    display: inline-flex;
    align-items: baseline;
  }
  .prefix-char {
    margin-right: 0.03em;
  }

  /* Two-letter symbols \twoletsymb e.g. (IA), (DA) */
  .twolet {
    display: inline-flex;
    align-items: baseline;
  }
  .twolet-second {
    margin-left: var(--act-twolet-kern);
  }

  /* Actuarial Angle (\angl) */
  .angl {
    display: inline-block;
    border-top: var(--act-stroke) solid currentColor;
    border-right: var(--act-stroke) solid currentColor;
    padding: 0.08em 0.14em 0 0.05em;
    margin-left: 0.04em;
    line-height: 0.92;
  }

  /* Joint status roof (\overanglebracket / \group) */
  .roof {
    display: inline-block;
    border-top: var(--act-stroke) solid currentColor;
    border-left: var(--act-stroke) solid currentColor;
    border-right: var(--act-stroke) solid currentColor;
    padding: 0.08em 0.08em 0 0.08em;
    line-height: 0.92;
  }

  /* Joint overline (\joint) */
  .overline {
    display: inline-block;
    border-top: var(--act-stroke) solid currentColor;
    padding-top: 0.06em;
    line-height: 0.94;
  }

  /* Precedence Stacking (\nthtop / \nthbottom) */
  .preced-wrap {
    position: relative;
    display: inline-block;
    vertical-align: baseline;
    line-height: inherit;
  }
  .preced-num {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.72em;
    line-height: 1;
  }
  .preced-num:first-child { bottom: calc(100% + 0.3em); }
  .preced-num:last-child { top: 100%; }

  /* Top accents (due ¨, continuous ¯, paid-up ~, ring °) */
  .accent-wrap {
    position: relative;
    display: inline-block;
  }
  /* Draw the due dots inside the letter's own box, without a spacing glyph. */
  .accent-due {
    position: absolute;
    left: 50%;
    top: 0.06em;
    width: 0.36em;
    height: 0.1em;
    transform: translateX(-50%);
    pointer-events: none;
  }
  .accent-due::before, .accent-due::after {
    content: '';
    position: absolute;
    width: 0.1em;
    height: 0.1em;
    border-radius: 50%;
    background: currentColor;
  }
  .accent-due::before { left: 0; }
  .accent-due::after { right: 0; }
  .accent-mark {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 0.72em;
    font-size: 0.85em;
    line-height: 1;
    pointer-events: none;
  }
  .accent-ring {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 0.44em;
    font-size: 0.78em;
    line-height: 1;
    pointer-events: none;
  }
  .cap > .accent-bar { bottom: 0.935em; }
  .cap > .accent-ring { margin-bottom: 0.18em; }
  .accent-bar {
    position: absolute;
    left: 0.02em;
    right: 0.02em;
    bottom: 0.785em;
    border-top: var(--act-stroke) solid currentColor;
    pointer-events: none;
  }
  /* Unsupported macro / nesting overflow — visible, not alarming. */
  .err {
    color: #c9504a;
    text-decoration: underline dotted;
    text-underline-offset: 2px;
  }
`;

/**
 * Lazily create the adopted stylesheet the first time a DOM asks for it.
 * R7.5: must be import-safe on Node/SSR — no top-level CSSStyleSheet.
 */
let sheet = null;
export function getSheet() {
  if (sheet) return sheet;
  if (typeof CSSStyleSheet === 'undefined'
    || typeof CSSStyleSheet.prototype.replaceSync !== 'function') {
    return null;
  }
  sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  return sheet;
}
