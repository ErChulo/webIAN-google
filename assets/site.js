/**
 * actuarial-symbols demo site
 * — playground (code ⇄ preview), dark/light theme, LaTeX macro widget,
 *   and README-backed documentation view.
 */
import { marked } from './marked.esm.js';

const $ = (id) => document.getElementById(id);

/* ============================== theme toggle ============================== */

const SUN_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

const themeToggle = $('theme-toggle');

function setTheme(theme, persist = false) {
  document.documentElement.dataset.theme = theme;
  if (persist) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage blocked or full — theme still applies for this session */
    }
  }
  themeToggle.innerHTML = theme === 'dark' ? SUN_SVG : MOON_SVG;
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  );
}

themeToggle.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
});
setTheme(document.documentElement.dataset.theme || 'light');

/* ================================= tabs ================================== */

const tabs = [$('tab-playground'), $('tab-docs')];
const panels = { 'tab-playground': $('panel-playground'), 'tab-docs': $('panel-docs') };
let pendingScroll = null;

function selectTab(tabId, { updateHash = true } = {}) {
  for (const tab of tabs) {
    const selected = tab.id === tabId;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[tab.id].hidden = !selected;
  }
  if (updateHash) {
    history.replaceState(null, '', tabId === 'tab-docs' ? '#docs' : '#playground');
  }
  if (tabId === 'tab-docs') loadDocs();
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectTab(tab.id));
}

document.querySelector('.tabbar').addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  e.preventDefault();
  const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
  next.focus();
  next.click();
});

function routeFromHash() {
  const hash = location.hash;
  if (hash.startsWith('#docs/')) {
    selectTab('tab-docs', { updateHash: false });
    pendingScroll = hash.slice('#docs/'.length);
    scrollToPending();
  } else if (hash === '#docs') {
    selectTab('tab-docs', { updateHash: false });
  } else if (hash && hash !== '#playground' && hash !== '#playground/') {
    // A bare heading anchor (e.g. #license) — show docs, then jump to it.
    selectTab('tab-docs', { updateHash: false });
    pendingScroll = hash.slice(1);
    scrollToPending();
  } else {
    selectTab('tab-playground', { updateHash: false });
  }
}

function scrollToPending() {
  if (!pendingScroll || panels['tab-docs'].hidden) return;
  const target = document.getElementById(pendingScroll);
  if (target) {
    target.scrollIntoView({ block: 'start' });
    pendingScroll = null;
  }
}

window.addEventListener('hashchange', routeFromHash);

/* ============================== playground =============================== */

const codeInput = $('code-input');
const preview = $('preview');
let previewTimer = null;

function renderPreview() {
  const lines = codeInput.value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  preview.replaceChildren();

  if (!lines.length) {
    const empty = document.createElement('p');
    empty.className = 'preview-empty';
    empty.textContent = 'Type LaTeX on the left — the notation appears here.';
    preview.append(empty);
    return;
  }

  const stack = document.createElement('div');
  stack.className = 'preview-stack';
  for (const line of lines) {
    const el = document.createElement('act-math');
    el.textContent = line;
    stack.append(el);
  }
  preview.append(stack);
}

codeInput.addEventListener('input', () => {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(renderPreview, 90);
});

function setCode(text) {
  codeInput.value = text;
  renderPreview();
  codeInput.focus();
}

function insertAtCursor(text) {
  const { selectionStart: start, selectionEnd: end } = codeInput;
  const value = codeInput.value;
  codeInput.value = value.slice(0, start) + text + value.slice(end);
  const pos = start + text.length;
  codeInput.setSelectionRange(pos, pos);
  codeInput.focus();
  renderPreview();
}

for (const chip of document.querySelectorAll('.chip')) {
  chip.addEventListener('click', () => setCode(chip.dataset.code));
}

function flash(button, label) {
  const original = button.textContent;
  button.textContent = label;
  setTimeout(() => {
    button.textContent = original;
  }, 1200);
}

$('btn-copy').addEventListener('click', async (e) => {
  try {
    await navigator.clipboard.writeText(codeInput.value);
    flash(e.currentTarget, 'Copied!');
  } catch {
    flash(e.currentTarget, 'Copy failed');
  }
});

$('btn-clear').addEventListener('click', () => setCode(''));

/* =========================== LaTeX macro widget ========================== */

const MACROS = [
  // --- core & angles ---
  { g: 'Core & angles', m: String.raw`\actsymb[ll][ul][prefix]{sym}{lr}[ur]`, i: String.raw`\actsymb[n][t]{A}{x:\angln}[(m)]`, d: 'General 4-corner script grid' },
  { g: 'Core & angles', m: String.raw`\angl{dur}`, i: String.raw`\angl{n}`, d: 'Actuarial angle ⟨dur⟩' },
  { g: 'Core & angles', m: String.raw`\angln`, i: String.raw`\angln`, d: 'Shorthand for ⟨n⟩' },
  { g: 'Core & angles', m: String.raw`\anglr`, i: String.raw`\anglr`, d: 'Shorthand for ⟨r⟩' },
  { g: 'Core & angles', m: String.raw`\anglk`, i: String.raw`\anglk`, d: 'Shorthand for ⟨k⟩' },
  { g: 'Core & angles', m: String.raw`\actuarialangle{dur}`, i: String.raw`\actuarialangle{n}`, d: 'Alias of \\angl' },
  { g: 'Core & angles', m: String.raw`\overanglebracket{status}`, i: String.raw`\overanglebracket{xy}`, d: 'Square roof over a joint status' },
  { g: 'Core & angles', m: String.raw`\group{status}`, i: String.raw`\group{xy}`, d: 'Alias of \\overanglebracket' },
  { g: 'Core & angles', m: String.raw`\joint{status}`, i: String.raw`\joint{xy}`, d: 'Overline over a joint status' },
  { g: 'Core & angles', m: String.raw`\twoletsymb[kern]{sym1}{sym2}`, i: String.raw`\twoletsymb{I}{a}`, d: 'Parenthesized two-letter symbol' },

  // --- status & precedence ---
  { g: 'Status & precedence', m: String.raw`\nthtop[len]{num}{status}`, i: String.raw`\nthtop[2]{1}{xy}`, d: 'Stack a number above the status' },
  { g: 'Status & precedence', m: String.raw`\nthbottom[len]{num}{status}`, i: String.raw`\nthbottom[2]{2}{xy}`, d: 'Stack a number below the status' },
  { g: 'Status & precedence', m: String.raw`\firsttop{status}`, i: String.raw`\firsttop{x}`, d: 'Precedence 1 above' },
  { g: 'Status & precedence', m: String.raw`\secondtop{status}`, i: String.raw`\secondtop{x}`, d: 'Precedence 2 above' },
  { g: 'Status & precedence', m: String.raw`\thirdtop{status}`, i: String.raw`\thirdtop{x}`, d: 'Precedence 3 above' },
  { g: 'Status & precedence', m: String.raw`\firstbottom{status}`, i: String.raw`\firstbottom{y}`, d: 'Precedence 1 below' },
  { g: 'Status & precedence', m: String.raw`\secondbottom{status}`, i: String.raw`\secondbottom{y}`, d: 'Precedence 2 below' },
  { g: 'Status & precedence', m: String.raw`\thirdbottom{status}`, i: String.raw`\thirdbottom{y}`, d: 'Precedence 3 below' },
  { g: 'Status & precedence', m: String.raw`\term{x}{n}`, i: String.raw`\term{x}{n}`, d: 'Term status ¹⁄ₓ : ⟨n⟩' },
  { g: 'Status & precedence', m: String.raw`\termxn`, i: String.raw`\termxn`, d: 'Shorthand for \\term{x}{n}' },
  { g: 'Status & precedence', m: String.raw`\pureendow{x}{n}`, i: String.raw`\pureendow{x}{n}`, d: 'Pure endowment status' },
  { g: 'Status & precedence', m: String.raw`\pureendowxn`, i: String.raw`\pureendowxn`, d: 'Shorthand for \\pureendow{x}{n}' },
  { g: 'Status & precedence', m: String.raw`\endow{x}{n}`, i: String.raw`\endow{x}{n}`, d: 'Endowment status x : ⟨n⟩' },
  { g: 'Status & precedence', m: String.raw`\endowxn`, i: String.raw`\endowxn`, d: 'Shorthand for \\endow{x}{n}' },

  // --- life contingencies ---
  { g: 'Life contingencies', m: String.raw`\Ax{lr}`, i: String.raw`\Ax{x:\angln}`, d: 'Life insurance present value (A)' },
  { g: 'Life contingencies', m: String.raw`\Ax*{lr}`, i: String.raw`\Ax*{x:\angln}`, d: 'Continuous benefit (bar A)' },
  { g: 'Life contingencies', m: String.raw`\ax{lr}`, i: String.raw`\ax{x:\angln}`, d: 'Life annuity present value (a)' },
  { g: 'Life contingencies', m: String.raw`\ax*{lr}`, i: String.raw`\ax*{x:\angln}`, d: 'Continuous annuity (bar a)' },
  { g: 'Life contingencies', m: String.raw`\ax**{lr}`, i: String.raw`\ax**{x:\angln}`, d: 'Annuity-due (diaeresis a)' },
  { g: 'Life contingencies', m: String.raw`\sx{lr}`, i: String.raw`\sx{x:\angln}`, d: 'Accumulated annuity value (s)' },
  { g: 'Life contingencies', m: String.raw`\sx*{lr}`, i: String.raw`\sx*{x:\angln}`, d: 'Continuous accumulated (bar s)' },
  { g: 'Life contingencies', m: String.raw`\sx**{lr}`, i: String.raw`\sx**{x:\angln}`, d: 'Accumulated annuity-due (diaeresis s)' },
  { g: 'Life contingencies', m: String.raw`\Ex{lr}`, i: String.raw`\Ex{\endowxn}`, d: 'Pure endowment factor (E)' },
  { g: 'Life contingencies', m: String.raw`\Ex*{lr}`, i: String.raw`\Ex*{\endowxn}`, d: 'Continuous pure endowment (bar E)' },
  { g: 'Life contingencies', m: String.raw`\px{lr}`, i: String.raw`\px{x}`, d: 'Survival probability (p)' },
  { g: 'Life contingencies', m: String.raw`\qx{lr}`, i: String.raw`\qx{x}`, d: 'Mortality probability (q)' },
  { g: 'Life contingencies', m: String.raw`\lx{lr}`, i: String.raw`\lx{x}`, d: 'Lives surviving to age x (l)' },
  { g: 'Life contingencies', m: String.raw`\Lx{lr}`, i: String.raw`\Lx{x}`, d: 'Life-table L function' },
  { g: 'Life contingencies', m: String.raw`\dx{lr}`, i: String.raw`\dx{x}`, d: 'Deaths between x and x+1 (d)' },
  { g: 'Life contingencies', m: String.raw`\Dx{lr}`, i: String.raw`\Dx{x}`, d: 'Commutation function D' },
  { g: 'Life contingencies', m: String.raw`\aringx{x}`, i: String.raw`\aringx{x}`, d: 'Complete annuity (å)' },
  { g: 'Life contingencies', m: String.raw`\eringx{x}`, i: String.raw`\eringx{x}`, d: 'Complete expectation of life (e°)' },
  { g: 'Life contingencies', m: String.raw`\Px{lr}`, i: String.raw`\Px{x:\angln}`, d: 'Single-letter premium grid (P)' },
  { g: 'Life contingencies', m: String.raw`\Vx{lr}`, i: String.raw`\Vx{x:\angln}`, d: 'Single-letter reserve grid (V)' },
  { g: 'Life contingencies', m: String.raw`\Wx{lr}`, i: String.raw`\Wx{x:\angln}`, d: 'Single-letter paid-up grid (W)' },

  // --- increasing & decreasing ---
  { g: 'Increasing & decreasing', m: String.raw`\IA{lr}`, i: String.raw`\IA{x:\angln}`, d: 'Increasing life insurance (IA)' },
  { g: 'Increasing & decreasing', m: String.raw`\IA*{lr}`, i: String.raw`\IA*{x:\angln}`, d: 'Increasing, continuous (IĀ)' },
  { g: 'Increasing & decreasing', m: String.raw`\DA{lr}`, i: String.raw`\DA{x:\angln}`, d: 'Decreasing life insurance (DA)' },
  { g: 'Increasing & decreasing', m: String.raw`\DA*{lr}`, i: String.raw`\DA*{x:\angln}`, d: 'Decreasing, continuous (DĀ)' },
  { g: 'Increasing & decreasing', m: String.raw`\Ia{lr}`, i: String.raw`\Ia{x:\angln}`, d: 'Increasing life annuity (Ia)' },
  { g: 'Increasing & decreasing', m: String.raw`\Ia*{lr}`, i: String.raw`\Ia*{x:\angln}`, d: 'Increasing annuity, continuous (Iā)' },
  { g: 'Increasing & decreasing', m: String.raw`\Ia**{lr}`, i: String.raw`\Ia**{x:\angln}`, d: 'Increasing annuity-due (Iä)' },
  { g: 'Increasing & decreasing', m: String.raw`\Is{lr}`, i: String.raw`\Is{x:\angln}`, d: 'Increasing accumulated annuity (Is)' },
  { g: 'Increasing & decreasing', m: String.raw`\Is**{lr}`, i: String.raw`\Is**{x:\angln}`, d: 'Increasing accumulated due (Is̈)' },
  { g: 'Increasing & decreasing', m: String.raw`\Da{lr}`, i: String.raw`\Da{x:\angln}`, d: 'Decreasing life annuity (Da)' },
  { g: 'Increasing & decreasing', m: String.raw`\Da*{lr}`, i: String.raw`\Da*{x:\angln}`, d: 'Decreasing annuity, continuous (Dā)' },
  { g: 'Increasing & decreasing', m: String.raw`\Da**{lr}`, i: String.raw`\Da**{x:\angln}`, d: 'Decreasing annuity-due (Dä)' },
  { g: 'Increasing & decreasing', m: String.raw`\Ds{lr}`, i: String.raw`\Ds{x:\angln}`, d: 'Decreasing accumulated annuity (Ds)' },
  { g: 'Increasing & decreasing', m: String.raw`\Ds**{lr}`, i: String.raw`\Ds**{x:\angln}`, d: 'Decreasing accumulated due (Ds̈)' },

  // --- premiums, reserves & paid-up ---
  { g: 'Premiums & reserves', m: String.raw`\premium[ll]{benefit}`, i: String.raw`\premium[t]{\Ax{\endowxn}}`, d: 'Net premium P( benefit )' },
  { g: 'Premiums & reserves', m: String.raw`\premium*[ll]{benefit}`, i: String.raw`\premium*[t]{\Ax{\endowxn}}`, d: 'Barred premium P̄' },
  { g: 'Premiums & reserves', m: String.raw`\reserve[ll]{benefit}`, i: String.raw`\reserve[t]{\Ax{x:\angln}}`, d: 'Benefit reserve V( benefit )' },
  { g: 'Premiums & reserves', m: String.raw`\reserve*[ll]{benefit}`, i: String.raw`\reserve*[t]{\Ax{x:\angln}}`, d: 'Barred reserve V̄' },
  { g: 'Premiums & reserves', m: String.raw`\paidup[ll]{benefit}`, i: String.raw`\paidup[t]{\Ax{x:\anglk}}`, d: 'Paid-up benefit W( benefit )' },
  { g: 'Premiums & reserves', m: String.raw`\paidup*[ll]{benefit}`, i: String.raw`\paidup*[t]{\Ax{x:\anglk}}`, d: 'Barred paid-up W̄' },
  { g: 'Premiums & reserves', m: String.raw`\infty`, i: String.raw`\infty`, d: 'Infinity symbol ∞' },
];

const widget = $('widget');
const widgetBackdrop = $('widget-backdrop');
const macroList = $('macro-list');
const macroSearch = $('macro-search');
let widgetBuilt = false;

function buildWidget() {
  if (widgetBuilt) return;
  widgetBuilt = true;

  let group = null;
  for (const item of MACROS) {
    if (item.g !== group) {
      group = item.g;
      const head = document.createElement('p');
      head.className = 'macro-group';
      head.textContent = group;
      head.dataset.group = group;
      macroList.append(head);
    }

    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'macro-row';
    row.dataset.group = item.g;
    row.dataset.search = (item.m + ' ' + item.d).toLowerCase();

    const code = document.createElement('span');
    code.className = 'm';
    code.textContent = item.m;

    const desc = document.createElement('span');
    desc.className = 'd';
    desc.textContent = item.d;

    const sample = document.createElement('span');
    sample.className = 's';
    const math = document.createElement('act-math');
    math.textContent = item.i;
    sample.append(math);

    row.append(code, desc, sample);
    row.addEventListener('click', () => {
      insertAtCursor(item.i);
      closeWidget();
    });
    macroList.append(row);
  }

  const empty = document.createElement('p');
  empty.className = 'widget-empty';
  empty.hidden = true;
  empty.textContent = 'No macro matches your filter.';
  macroList.append(empty);
}

macroSearch.addEventListener('input', () => {
  const q = macroSearch.value.trim().toLowerCase();
  let visible = 0;
  for (const row of macroList.querySelectorAll('.macro-row')) {
    const hit = !q || row.dataset.search.includes(q);
    row.hidden = !hit;
    if (hit) visible++;
  }
  for (const head of macroList.querySelectorAll('.macro-group')) {
    let sibling = head.nextElementSibling;
    let any = false;
    while (sibling && !sibling.classList.contains('macro-group')) {
      if (sibling.classList.contains('macro-row') && !sibling.hidden) any = true;
      sibling = sibling.nextElementSibling;
    }
    head.hidden = !any;
  }
  macroList.querySelector('.widget-empty').hidden = visible > 0;
});

let widgetOpener = null;

function openWidget(opener) {
  buildWidget();
  widgetOpener = opener || $('btn-widget');
  widget.classList.add('open');
  widget.setAttribute('aria-hidden', 'false');
  widget.inert = false;
  widgetBackdrop.hidden = false;
  requestAnimationFrame(() => widgetBackdrop.classList.add('open'));
  $('btn-widget').setAttribute('aria-expanded', 'true');
  macroSearch.focus();
}

function closeWidget() {
  widget.classList.remove('open');
  widget.setAttribute('aria-hidden', 'true');
  widget.inert = true;
  widgetBackdrop.classList.remove('open');
  setTimeout(() => {
    widgetBackdrop.hidden = true;
  }, 220);
  $('btn-widget').setAttribute('aria-expanded', 'false');
  widgetOpener?.focus();
}

$('btn-widget').addEventListener('click', (e) =>
  widget.classList.contains('open') ? closeWidget() : openWidget(e.currentTarget)
);
$('open-widget').addEventListener('click', (e) => openWidget(e.currentTarget));
$('widget-close').addEventListener('click', closeWidget);
widgetBackdrop.addEventListener('click', closeWidget);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && widget.classList.contains('open')) closeWidget();
});

/* ================================= docs ================================== */

const docsContent = $('docs-content');
const docsToc = $('docs-toc');
let docsLoaded = false;

/** GitHub-compatible heading slug: "Installation & CDN Usage" -> "installation--cdn-usage". */
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\- ]/g, '')
    .replace(/ /g, '-');
}

async function loadDocs() {
  if (docsLoaded) return;
  try {
    const res = await fetch('./README.md', { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const md = await res.text();
    // README is trusted, same-origin content.
    docsContent.innerHTML = marked.parse(md);

    // The site header already carries the package name.
    docsContent.querySelector('h1')?.remove();

    enhanceDocs();
    docsLoaded = true;
    scrollToPending();
  } catch (err) {
    docsContent.innerHTML = `
      <div class="docs-fallback">
        <p><strong>Documentation could not be loaded</strong> (${String(err)}).</p>
        <p>Read it directly on
        <a href="https://github.com/ErChulo/webIAN-google/blob/main/README.md">GitHub</a>.</p>
      </div>`;
  }
}

function enhanceDocs() {
  // Unique, GitHub-style ids on every heading.
  const seen = new Map();
  const headings = [...docsContent.querySelectorAll('h2, h3, h4')];
  for (const h of headings) {
    const base = slugify(h.textContent);
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    h.id = count === 0 ? base : `${base}-${count}`;
  }

  // Wrap tables so wide ones scroll horizontally without breaking layout.
  for (const table of docsContent.querySelectorAll('table')) {
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.replaceWith(wrap);
    wrap.append(table);
  }

  // Sticky section nav (top-level headings only).
  const h2s = [...docsContent.querySelectorAll('h2')];
  for (const h of h2s) {
    const link = document.createElement('a');
    link.href = `#docs/${h.id}`;
    link.textContent = h.textContent;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      h.scrollIntoView({ block: 'start', behavior: 'smooth' });
      history.replaceState(null, '', `#docs/${h.id}`);
      setActiveToc(h.id);
    });
    docsToc.append(link);
  }

  const setActiveToc = (id) => {
    for (const link of docsToc.querySelectorAll('a')) {
      link.classList.toggle('active', link.getAttribute('href') === `#docs/${id}`);
    }
  };

  // Scrollspy: highlight the section currently in view.
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActiveToc(entry.target.id);
      }
    },
    { rootMargin: '-15% 0px -70% 0px' }
  );
  for (const h of h2s) spy.observe(h);
}

/* ================================= init ================================== */

renderPreview();
routeFromHash();
