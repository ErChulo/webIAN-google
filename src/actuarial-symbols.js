import { getSheet } from './styles.js';
import { escapeHtml, renderTex, hasCapPrincipal } from './parser.js';
import { loadFonts, fontsSettled } from './fonts.js';

// R7.5: import-safe on Node/SSR — no HTMLElement outside the browser.
const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;

class BaseActuarialElement extends Base {
  constructor() {
    super();
    if (typeof this.attachShadow === 'function') {
      const root = this.attachShadow({ mode: 'open' });
      const sheet = getSheet();
      if (sheet) root.adoptedStyleSheets = [sheet];
    }
  }
  static get observedAttributes() { return ['mono']; }
  connectedCallback() {
    const ready = () => {
      if (!this.isConnected) return;
      this.render();
      this.setAttribute('data-font-ready', '');
    };
    if (fontsSettled()) ready();
    else loadFonts().then(ready);
  }
  attributeChangedCallback() {
    if (this.hasAttribute('data-font-ready')) this.render();
  }
}

// Two small helpers for Web IDL-style attribute-reflecting properties.
// They must mirror the declarations in index.d.ts exactly.

/** String property: reads the attribute (or ''), writes set the attribute,
 *  and `''` / null / undefined remove it. */
function defineStringProps(proto, names) {
  for (const name of names) {
    Object.defineProperty(proto, name, {
      configurable: true,
      enumerable: true,
      get() {
        return this.getAttribute(name) ?? '';
      },
      set(value) {
        if (value === '' || value == null) this.removeAttribute(name);
        else this.setAttribute(name, String(value));
      },
    });
  }
}

/** Boolean property: reads via hasAttribute, writes toggle the attribute. */
function defineBooleanProps(proto, names) {
  for (const name of names) {
    Object.defineProperty(proto, name, {
      configurable: true,
      enumerable: true,
      get() {
        return this.hasAttribute(name);
      },
      set(value) {
        if (value) this.setAttribute(name, '');
        else this.removeAttribute(name);
      },
    });
  }
}

/**
 * <act-angl>n</act-angl>
 */
export class ActAngl extends BaseActuarialElement {
  render() {
    this.shadowRoot.innerHTML = `<span class="angl"><slot></slot></span>`;
  }
}

/**
 * <act-roof>xy</act-roof> (\overanglebracket / \group)
 */
export class ActRoof extends BaseActuarialElement {
  render() {
    this.shadowRoot.innerHTML = `<span class="roof"><slot></slot></span>`;
  }
}

/**
 * <act-preced pos="top|bottom" num="1">x</act-preced>
 */
export class ActPreced extends BaseActuarialElement {
  static get observedAttributes() { return ['pos', 'num', 'mono']; }
  render() {
    const pos = this.getAttribute('pos') || 'top';
    const num = escapeHtml(this.getAttribute('num') || '');
    const numEl = `<span class="preced-num">${num}</span>`;
    this.shadowRoot.innerHTML = pos === 'bottom'
      ? `<span class="preced-wrap"><slot></slot>${numEl}</span>`
      : `<span class="preced-wrap">${numEl}<slot></slot></span>`;
  }
}

/**
 * <act-twolet first="I" second="A" accent="bar|due"></act-twolet>
 */
export class ActTwoLet extends BaseActuarialElement {
  static get observedAttributes() { return ['first', 'second', 'accent', 'mono']; }
  render() {
    const first = escapeHtml(this.getAttribute('first') || 'I');
    const second = escapeHtml(this.getAttribute('second') || 'A');
    const accent = this.getAttribute('accent') || '';
    let secondHtml = second;
    if (accent === 'bar') secondHtml = `<span class="accent-wrap${hasCapPrincipal(second) ? ' cap' : ''}"><span class="accent-bar"></span>${second}</span>`;
    if (accent === 'due') secondHtml = `<span class="accent-wrap"><span class="accent-due" aria-hidden="true"></span>${second}</span>`;
    this.shadowRoot.innerHTML = `<span class="twolet">(${first}<span class="twolet-second">${secondHtml}</span>)</span>`;
  }
}

/**
 * <act-symb principal="A" ul="1" ll="x" ur="(m)" lr="\angln" accent="due|bar|tilde|ring" prefix="P"></act-symb>
 */
export class ActSymb extends BaseActuarialElement {
  static get observedAttributes() {
    return ['principal', 'ul', 'll', 'ur', 'lr', 'accent', 'prefix', 'mono'];
  }
  getConfig() {
    return {
      principal: this.getAttribute('principal') || '',
      ul: this.getAttribute('ul') || '',
      ll: this.getAttribute('ll') || '',
      ur: this.getAttribute('ur') || '',
      lr: this.getAttribute('lr') || '',
      accent: this.getAttribute('accent') || '',
      prefix: this.getAttribute('prefix') || ''
    };
  }
  render() {
    const { principal, ul, ll, ur, lr, accent, prefix } = this.getConfig();
    let accentHtml = '';
    if (accent === 'due') accentHtml = `<span class="accent-due" aria-hidden="true"></span>`;
    else if (accent === 'bar') accentHtml = `<span class="accent-bar"></span>`;
    else if (accent === 'tilde') accentHtml = `<span class="accent-mark">&tilde;</span>`;
    else if (accent === 'ring') accentHtml = `<span class="accent-ring">&deg;</span>`;

    const core = `
      <span class="grid" part="grid">
        <span class="script ul" part="ul">${renderTex(ul)}</span>
        <span class="script ll" part="ll">${renderTex(ll)}</span>
        <span class="principal" part="principal">
          <span class="accent-wrap${hasCapPrincipal(principal) ? ' cap' : ''}">${accentHtml}${renderTex(principal)}</span>
        </span>
        <span class="script ur" part="ur">${renderTex(ur)}</span>
        <span class="script lr" part="lr">${renderTex(lr)}</span>
      </span>
    `;

    this.shadowRoot.innerHTML = prefix
      ? `<span class="prefix-wrap"><span class="prefix-char">${renderTex(prefix)}</span>(${core})</span>`
      : core;
  }
}

/**
 * Base class for the shorthand elements (`<act-ax>`, `<act-annuity>`, ...).
 * Exported per the public API (index.d.ts / README); concrete tags are
 * produced by `createShorthand()` below and registered in the tag registry.
 */
export class ActShorthand extends ActSymb {
  static get observedAttributes() {
    return ['x', 'n', 't', 'm', 'top', 'ur', 'due', 'continuous', 'paidup', 'ring', 'prefix', 'mono'];
  }
  getConfig() {
    const principalChar = this.constructor.principalChar || '';
    const defaultAccent = this.constructor.defaultAccent || '';
    const x = this.getAttribute('x') || '';
    const n = this.getAttribute('n') || '';
    const t = this.getAttribute('t') || '';
    const m = this.getAttribute('m') || '';
    const top = this.getAttribute('top') || '';
    const ur = this.getAttribute('ur') || '';
    const prefix = this.getAttribute('prefix') || '';

    let accent = defaultAccent;
    if (this.hasAttribute('due')) accent = 'due';
    if (this.hasAttribute('continuous')) accent = 'bar';
    if (this.hasAttribute('paidup')) accent = 'tilde';
    if (this.hasAttribute('ring')) accent = 'ring';

    const anglePart = n ? `${x ? ':' : ''}\\angl{${n}}` : '';
    return {
      principal: principalChar,
      ul: top,
      ll: t || m,
      ur,
      lr: `${x}${anglePart}`,
      accent,
      prefix
    };
  }
}

// Apply the attribute-reflecting properties declared in index.d.ts.
defineBooleanProps(BaseActuarialElement.prototype, ['mono']);
defineStringProps(ActSymb.prototype, ['principal', 'ul', 'll', 'ur', 'lr', 'accent', 'prefix']);
defineStringProps(ActPreced.prototype, ['pos', 'num']);
defineStringProps(ActTwoLet.prototype, ['first', 'second', 'accent']);
defineStringProps(ActShorthand.prototype, ['x', 'n', 't', 'm', 'top']);
defineBooleanProps(ActShorthand.prototype, ['due', 'continuous', 'paidup', 'ring']);

function createShorthand(principalChar, defaultAccent = '') {
  return class extends ActShorthand {
    static get principalChar() { return principalChar; }
    static get defaultAccent() { return defaultAccent; }
  };
}

/**
 * <act-math>\Ax*{x:\angln} + \premium[t]{\Ax{x:\angln}}</act-math>
 */
export class ActMath extends BaseActuarialElement {
  connectedCallback() {
    super.connectedCallback();
    if (!this._observer) {
      this._observer = new MutationObserver(() => { if (this.hasAttribute('data-font-ready')) this.render(); });
    }
    this._observer.observe(this, { childList: true, characterData: true, subtree: true });
  }
  disconnectedCallback() {
    this._observer?.disconnect();
  }
  render() {
    this.shadowRoot.innerHTML = renderTex(this.textContent.trim());
  }
}

const registry = {
  'act-angl': ActAngl,
  'act-roof': ActRoof,
  'act-preced': ActPreced,
  'act-twolet': ActTwoLet,
  'act-symb': ActSymb,
  'act-ax': createShorthand('A'),
  'act-annuity': createShorthand('a'),
  'act-sx': createShorthand('s'),
  'act-ex': createShorthand('E'),
  'act-px': createShorthand('p'),
  'act-qx': createShorthand('q'),
  'act-lx': createShorthand('l'),
  'act-dx': createShorthand('d'),
  'act-vx': createShorthand('V'),
  'act-wx': createShorthand('W'),
  'act-math': ActMath
};

// R7.5: skip registration when there is no DOM (Node/SSR import).
if (typeof customElements !== 'undefined') {
  for (const [tag, ctor] of Object.entries(registry)) {
    if (!customElements.get(tag)) {
      customElements.define(tag, ctor);
    }
  }
}

export { renderTex };
