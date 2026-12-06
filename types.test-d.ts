// Compile-time test for index.d.ts: `npm run typecheck` (tsc --noEmit -p .).
// Exercises every property declared on the four classes with attribute
// reflection, plus the exported functions. Errors here fail the build.
import {
  renderTex,
  ActSymb,
  ActShorthand,
  ActPreced,
  ActTwoLet,
  ActMath,
  ActAngl,
  ActRoof,
} from './index';

// -- ActSymb: string properties ------------------------------------------
const symb: ActSymb = document.createElement('act-symb');
symb.principal = 'A';
symb.ul = '1';
symb.ll = 'x';
symb.ur = '(m)';
symb.lr = 'y';
symb.accent = 'bar';
symb.prefix = 'P';
const sPrincipal: string = symb.principal;
const sAccent: string = symb.accent;

// @ts-expect-error — numbers are not assignable to string properties
symb.principal = 42;
// @ts-expect-error — empty string is fine, but null must be rejected
symb.ul = null;

// -- ActPreced ------------------------------------------------------------
const prec: ActPreced = document.createElement('act-preced');
prec.pos = 'top';
prec.num = '1';
const pPos: string = prec.pos;

// @ts-expect-error — pos only accepts the declared union members
prec.pos = 'middle';

// -- ActTwoLet ------------------------------------------------------------
const twolet: ActTwoLet = document.createElement('act-twolet');
twolet.first = 'I';
twolet.second = 'A';
twolet.accent = 'due';
const tSecond: string = twolet.second;

// -- ActShorthand: strings + booleans ------------------------------------
const ax: ActShorthand = document.createElement('act-ax');
ax.x = 'x';
ax.n = 'n';
ax.t = 't';
ax.m = 'm';
ax.top = '1';
ax.due = true;
ax.continuous = false;
ax.paidup = true;
ax.ring = false;
const aX: string = ax.x;
const aDue: boolean = ax.due;

// @ts-expect-error — due is boolean
ax.due = 'yes';

// -- Elements and exports -------------------------------------------------
const math: ActMath = document.createElement('act-math');
const angl: ActAngl = document.createElement('act-angl');
const roof: ActRoof = document.createElement('act-roof');

math.mono = true; angl.mono = false; roof.mono = true; symb.mono = true;
// @ts-expect-error — mono is boolean
math.mono = 'yes';

const tex: string = renderTex('\\Ax{x:\\angln}');
// @ts-expect-error — renderTex returns a string
const notTex: number = renderTex('x');

// Reference everything so noUnusedLocals-style strictness stays quiet.
void [
  sPrincipal, sAccent, pPos, tSecond, aX, aDue,
  math, angl, roof, tex, notTex,
];
