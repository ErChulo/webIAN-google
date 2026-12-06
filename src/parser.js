export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Rendering depth cap: past this, the remaining input is escaped into an
 *  .err span instead of recursing further (keeps pathological nesting from
 *  blowing the stack or the CPU). */
const MAX_DEPTH = 100;

function errSpan(content, title) {
  return `<span class="err" title="${escapeHtml(title)}">${escapeHtml(content)}</span>`;
}

/**
 * Reads a balanced { ... } argument starting at index `pos`.
 * Returns { value, nextPos } or null if not at '{'.
 */
function readBrace(str, pos) {
  while (pos < str.length && /\s/.test(str[pos])) pos++;
  if (str[pos] !== '{') return null;
  let depth = 0;
  let start = pos + 1;
  // Fast path: no closing brace anywhere in the remainder — the loop below
  // could never balance, so return the unclosed argument directly. Keeps
  // pathological nesting (R7.4's 20k \group{) well under the time limit.
  if (str.indexOf('}', start) === -1) {
    return { value: str.slice(start), nextPos: str.length };
  }
  for (let i = pos; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) {
        return { value: str.slice(start, i), nextPos: i + 1 };
      }
    }
  }
  return { value: str.slice(start), nextPos: str.length };
}

/**
 * Reads an optional [ ... ] argument starting at index `pos`.
 */
function readBracket(str, pos) {
  let scan = pos;
  while (scan < str.length && /\s/.test(str[scan])) scan++;
  if (str[scan] !== '[') return null;
  let depth = 0;
  let start = scan + 1;
  // Same unclosed fast path as readBrace.
  if (str.indexOf(']', start) === -1) return null;
  for (let i = scan; i < str.length; i++) {
    if (str[i] === '[') depth++;
    else if (str[i] === ']') {
      depth--;
      if (depth === 0) {
        return { value: str.slice(start, i), nextPos: i + 1 };
      }
    }
  }
  return null;
}

/**
 * Reads star modifiers: '' | '*' | '**'
 */
function readStars(str, pos) {
  if (str.startsWith('**', pos)) return { stars: '**', nextPos: pos + 2 };
  if (str[pos] === '*') return { stars: '*', nextPos: pos + 1 };
  return { stars: '', nextPos: pos };
}

export function hasCapPrincipal(principal) {
  return /^[A-Z]/.test(principal.replace(/<[^>]*>/g, '').trim());
}

export function renderSymbolGrid({ prefix = '', ul = '', ll = '', principal = '', ur = '', lr = '', accent = '', prefixAccent = '' }, depth = 0) {
  let accentHtml = '';
  if (accent === 'due') accentHtml = `<span class="accent-due" aria-hidden="true"></span>`;
  else if (accent === 'bar') accentHtml = `<span class="accent-bar"></span>`;
  else if (accent === 'tilde') accentHtml = `<span class="accent-mark">&tilde;</span>`;
  else if (accent === 'ring') accentHtml = `<span class="accent-ring">&deg;</span>`;

  // prefixAccent === 'bar' draws the overline on the prefix character only
  // (e.g. P̄ for \premium*), never on the inner benefit.
  const prefixHtml = prefixAccent === 'bar'
    ? `<span class="accent-wrap${hasCapPrincipal(prefix) ? ' cap' : ''}"><span class="accent-bar"></span>${renderTex(prefix, depth + 1)}</span>`
    : renderTex(prefix, depth + 1);

  const principalHtml = `<span class="accent-wrap${hasCapPrincipal(principal) ? ' cap' : ''}">${accentHtml}${principal}</span>`;
  const lrHtml = renderTex(lr, depth + 1);
  const gridClass = `grid${ul || ur ? ' has-sup' : ''}${lrHtml.includes('class="angl"') ? ' has-angle' : ''}${/class="angl"[^>]*>\s*[bdfhklt]/i.test(lrHtml) ? ' has-tall-angle' : ''}`;
  const core = `
    <span class="${gridClass}" part="grid">
      <span class="script ul" part="ul">${renderTex(ul, depth + 1)}</span>
      <span class="script ll" part="ll">${renderTex(ll, depth + 1)}</span>
      <span class="principal" part="principal">
        ${prefix ? `<span class="prefix-char">${prefixHtml}</span>` : principalHtml}
      </span>
      <span class="script ur" part="ur">${renderTex(ur, depth + 1)}</span>
      <span class="script lr" part="lr">${lrHtml}</span>
    </span>
  `;

  if (prefix) {
    return `<span class="prefix-wrap">${core}(${principalHtml})</span>`;
  }
  return core;
}

/**
 * Recursively compiles any actuarialsymbol / actuarialangle TeX string to HTML.
 * `depth` counts brace-argument nesting; past MAX_DEPTH the remaining text is
 * escaped into an .err span instead of recursing.
 */
export function renderTex(input, depth = 0) {
  if (!input) return '';
  if (depth > MAX_DEPTH) return errSpan(input, 'Nesting too deep');
  let out = '';
  let i = 0;

  while (i < input.length) {
    if (input[i] !== '\\') {
      if (input[i] !== '{' && input[i] !== '}') {
        out += escapeHtml(input[i]);
      }
      i++;
      continue;
    }

    // Match macro name
    const cmdMatch = input.slice(i + 1).match(/^[a-zA-Z]+/);
    if (!cmdMatch) {
      out += escapeHtml(input[i]);
      i++;
      continue;
    }

    const cmd = cmdMatch[0];
    i += 1 + cmd.length;

    // 1. \actsymb[ll][ul][prefix]{symbol}{lr}[ur]
    if (cmd === 'actsymb') {
      const opt1 = readBracket(input, i);
      if (opt1) i = opt1.nextPos;
      const opt2 = opt1 ? readBracket(input, i) : null;
      if (opt2) i = opt2.nextPos;
      const opt3 = opt2 ? readBracket(input, i) : null;
      if (opt3) i = opt3.nextPos;

      const symArg = readBrace(input, i);
      const principal = symArg ? renderTex(symArg.value, depth + 1) : '';
      if (symArg) i = symArg.nextPos;

      const lrArg = readBrace(input, i);
      const lr = lrArg ? lrArg.value : '';
      if (lrArg) i = lrArg.nextPos;

      const urOpt = readBracket(input, i);
      const ur = urOpt ? urOpt.value : '';
      if (urOpt) i = urOpt.nextPos;

      out += renderSymbolGrid({
        ll: opt1?.value || '',
        ul: opt2?.value || '',
        prefix: opt3?.value || '',
        principal,
        lr,
        ur
      }, depth);
      continue;
    }

    // 2. \twoletsymb[kern]{sym1}{sym2}
    if (cmd === 'twoletsymb') {
      const kernOpt = readBracket(input, i);
      if (kernOpt) i = kernOpt.nextPos;
      const s1 = readBrace(input, i);
      if (s1) i = s1.nextPos;
      const s2 = readBrace(input, i);
      if (s2) i = s2.nextPos;
      out += `<span class="twolet">(${renderTex(s1?.value || '', depth + 1)}<span class="twolet-second">${renderTex(s2?.value || '', depth + 1)}</span>)</span>`;
      continue;
    }

    // 3. Angles: \angl{dur}, \angln, \anglr, \anglk, \actuarialangle{dur}
    if (cmd === 'angl' || cmd === 'actuarialangle') {
      const arg = readBrace(input, i);
      if (arg) i = arg.nextPos;
      out += `<span class="angl">${renderTex(arg?.value || '', depth + 1)}</span>`;
      continue;
    }
    if (cmd === 'angln' || cmd === 'anglr' || cmd === 'anglk') {
      out += `<span class="angl">${cmd.slice(-1)}</span>`;
      continue;
    }

    // 4. Joint status roof & overline: \overanglebracket{s}, \group{s}, \joint{s}, \overline{s}, \bar{s}
    if (cmd === 'overanglebracket' || cmd === 'group') {
      const arg = readBrace(input, i);
      if (arg) i = arg.nextPos;
      out += `<span class="roof">${renderTex(arg?.value || '', depth + 1)}</span>`;
      continue;
    }
    if (cmd === 'joint' || cmd === 'overline' || cmd === 'bar') {
      const arg = readBrace(input, i);
      if (arg) i = arg.nextPos;
      out += `<span class="overline">${renderTex(arg?.value || '', depth + 1)}</span>`;
      continue;
    }

    // 5. Precedence numbers: \nthtop[len]{num}{status}, \nthbottom[len]{num}{status}
    if (cmd === 'nthtop' || cmd === 'nthbottom') {
      // dtx: the star selects the variable-skip spacing variant — spacing
      // only. Consume it so no literal '*' leaks into the output.
      i = readStars(input, i).nextPos;
      const lenOpt = readBracket(input, i);
      if (lenOpt) i = lenOpt.nextPos;
      const numArg = readBrace(input, i);
      if (numArg) i = numArg.nextPos;
      const stArg = readBrace(input, i);
      if (stArg) i = stArg.nextPos;
      const numHtml = `<span class="preced-num">${renderTex(numArg?.value || '', depth + 1)}</span>`;
      const stHtml = `<span>${renderTex(stArg?.value || '', depth + 1)}</span>`;
      out += cmd === 'nthtop'
        ? `<span class="preced-wrap">${numHtml}${stHtml}</span>`
        : `<span class="preced-wrap">${stHtml}${numHtml}</span>`;
      continue;
    }

    // Precedence shortcuts: \firsttop, \secondtop, \thirdtop, \firstbottom, \secondbottom, \thirdbottom
    const ordMap = { first: '1', second: '2', third: '3' };
    const ordMatch = cmd.match(/^(first|second|third)(top|bottom)$/);
    if (ordMatch) {
      // dtx: \firsttop* etc. select the variable-skip spacing variant.
      i = readStars(input, i).nextPos;
      const stArg = readBrace(input, i);
      if (stArg) i = stArg.nextPos;
      const numHtml = `<span class="preced-num">${ordMap[ordMatch[1]]}</span>`;
      const stHtml = `<span>${renderTex(stArg?.value || '', depth + 1)}</span>`;
      out += ordMatch[2] === 'top'
        ? `<span class="preced-wrap">${numHtml}${stHtml}</span>`
        : `<span class="preced-wrap">${stHtml}${numHtml}</span>`;
      continue;
    }

    // 6. Status composition helpers: \term{x}{n}, \termxn, \pureendow{x}{n}, \pureendowxn, \endow{x}{n}, \endowxn
    if (cmd === 'term' || cmd === 'pureendow' || cmd === 'endow') {
      const a1 = readBrace(input, i);
      if (a1) i = a1.nextPos;
      const a2 = readBrace(input, i);
      if (a2) i = a2.nextPos;
      const x = renderTex(a1?.value || '', depth + 1);
      const n = renderTex(a2?.value || '', depth + 1);
      if (cmd === 'term') out += `<span class="preced-wrap"><span class="preced-num">1</span><span>${x}</span></span>:<span class="angl">${n}</span>`;
      if (cmd === 'pureendow') out += `${x}:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">${n}</span></span>`;
      if (cmd === 'endow') out += `${x}:<span class="angl">${n}</span>`;
      continue;
    }
    if (cmd === 'termxn') {
      out += `<span class="preced-wrap"><span class="preced-num">1</span><span>x</span></span>:<span class="angl">n</span>`;
      continue;
    }
    if (cmd === 'pureendowxn') {
      out += `x:<span class="preced-wrap"><span class="preced-num">1</span><span class="angl">n</span></span>`;
      continue;
    }
    if (cmd === 'endowxn') {
      out += `x:<span class="angl">n</span>`;
      continue;
    }

    // 7. Standard life-table, insurance, annuity, and reserve shortcuts:
    // \lx, \Lx, \dx, \Dx, \px, \qx, \Ax, \Ex, \ax, \sx, \aringx, \eringx, \Px, \Vx, \Wx
    const standardShortcuts = {
      lx: { sym: 'l', type: 'other' },
      Lx: { sym: 'L', type: 'other' },
      dx: { sym: 'd', type: 'other' },
      Dx: { sym: 'D', type: 'other' },
      px: { sym: 'p', type: 'other' },
      qx: { sym: 'q', type: 'other' },
      Ax: { sym: 'A', type: 'ins' },
      Ex: { sym: 'E', type: 'ins' },
      ax: { sym: 'a', type: 'ann' },
      sx: { sym: 's', type: 'ann' },
      aringx: { sym: 'a', accent: 'ring', type: 'other' },
      eringx: { sym: 'e', accent: 'ring', type: 'other' },
      Px: { sym: 'P', type: 'other' },
      Vx: { sym: 'V', type: 'other' },
      Wx: { sym: 'W', type: 'other' }
    };

    if (standardShortcuts[cmd]) {
      const spec = standardShortcuts[cmd];
      const { stars, nextPos } = readStars(input, i);
      i = nextPos;

      let accent = spec.accent || '';
      if (spec.type === 'ins' && stars === '*') accent = 'bar';
      if (spec.type === 'ann') {
        if (stars === '*') accent = 'bar';
        if (stars === '**') accent = 'due';
      }

      const opt1 = readBracket(input, i);
      if (opt1) i = opt1.nextPos;
      const opt2 = opt1 ? readBracket(input, i) : null;
      if (opt2) i = opt2.nextPos;

      const lrArg = readBrace(input, i);
      if (lrArg) i = lrArg.nextPos;
      const urOpt = readBracket(input, i);
      if (urOpt) i = urOpt.nextPos;

      out += renderSymbolGrid({
        ll: opt1?.value || '',
        ul: opt2?.value || '',
        principal: spec.sym,
        lr: lrArg?.value || '',
        ur: urOpt?.value || '',
        accent
      }, depth);
      continue;
    }

    // 8. Two-letter increasing/decreasing shortcuts: \IA, \DA, \Ia, \Is, \Da, \Ds
    const twoLetShortcuts = {
      IA: { first: 'I', second: 'A', type: 'ins' },
      DA: { first: 'D', second: 'A', type: 'ins' },
      Ia: { first: 'I', second: 'a', type: 'ann' },
      Is: { first: 'I', second: 's', type: 'ann' },
      Da: { first: 'D', second: 'a', type: 'ann' },
      Ds: { first: 'D', second: 's', type: 'ann' }
    };

    if (twoLetShortcuts[cmd]) {
      const spec = twoLetShortcuts[cmd];
      const { stars, nextPos } = readStars(input, i);
      i = nextPos;

      let accent = '';
      if (spec.type === 'ins' && stars === '*') accent = 'bar';
      if (spec.type === 'ann') {
        if (stars === '*') accent = 'bar';
        if (stars === '**') accent = 'due';
      }

      const opt1 = readBracket(input, i);
      if (opt1) i = opt1.nextPos;
      const opt2 = opt1 ? readBracket(input, i) : null;
      if (opt2) i = opt2.nextPos;

      const lrArg = readBrace(input, i);
      if (lrArg) i = lrArg.nextPos;
      const urOpt = readBracket(input, i);
      if (urOpt) i = urOpt.nextPos;

      let secondHtml = spec.second;
      if (accent === 'bar') secondHtml = `<span class="accent-wrap${hasCapPrincipal(spec.second) ? ' cap' : ''}"><span class="accent-bar"></span>${spec.second}</span>`;
      if (accent === 'due') secondHtml = `<span class="accent-wrap"><span class="accent-due" aria-hidden="true"></span>${spec.second}</span>`;

      const twoLetHtml = `<span class="twolet">(${spec.first}<span class="twolet-second">${secondHtml}</span>)</span>`;
      out += renderSymbolGrid({
        ll: opt1?.value || '',
        ul: opt2?.value || '',
        principal: twoLetHtml,
        lr: lrArg?.value || '',
        ur: urOpt?.value || ''
      }, depth);
      continue;
    }

    // 9. Premium, Reserve, Paid-Up extended shortcuts: \premium, \reserve, \paidup
    const premResMap = { premium: 'P', reserve: 'V', paidup: 'W' };
    if (premResMap[cmd]) {
      const prefixChar = premResMap[cmd];
      const { stars, nextPos } = readStars(input, i);
      i = nextPos;
      const accent = stars === '*' ? 'bar' : '';

      const opt1 = readBracket(input, i);
      if (opt1) i = opt1.nextPos;
      const opt2 = opt1 ? readBracket(input, i) : null;
      if (opt2) i = opt2.nextPos;

      const symArg = readBrace(input, i);
      if (symArg) i = symArg.nextPos;
      const urOpt = readBracket(input, i);
      if (urOpt) i = urOpt.nextPos;

      // \premium* / \reserve* / \paidup* bar the prefix character (P̄, Ṽ, W̄).
      // The inner benefit keeps its own accent (from e.g. \Ax{x:}); the star
      // must never add a bar to it.
      out += renderSymbolGrid({
        prefix: prefixChar,
        ll: opt1?.value || '',
        ul: opt2?.value || '',
        principal: renderTex(symArg?.value || '', depth + 1),
        lr: '',
        ur: urOpt?.value || '',
        accent: '',
        prefixAccent: accent
      }, depth);
      continue;
    }

    if (cmd === 'infty') {
      out += '&infin;';
      continue;
    }

    // R7.1: unknown macro — surface it as an .err span (title + raw name)
    // followed by its rendered argument content, if any.
    const arg = readBrace(input, i);
    if (arg) i = arg.nextPos;
    out += errSpan(`\\${cmd}`, `Unsupported macro \\${cmd}`);
    if (arg) out += renderTex(arg.value, depth + 1);
    continue;
  }

  return out;
}
