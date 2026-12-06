// The two subsets are embedded by esbuild, not fetched at runtime.
import { arimo as sans, cousine as mono } from './fonts/data.js';

let promise;
let settled = false;

/** Load the shared font faces once. Failure resolves so fallback text can render. */
export function loadFonts() {
  if (promise) return promise;
  if (typeof document === 'undefined' || typeof FontFace === 'undefined' || !document.fonts) {
    settled = true;
    return promise = Promise.resolve();
  }
  promise = Promise.allSettled([
    ['Act Sans', sans], ['Act Mono', mono],
  ].map(async ([name, data]) => {
    const face = new FontFace(name, `url(data:font/woff2;base64,${data})`);
    await face.load();
    document.fonts.add(face);
  })).then(() => { settled = true; });
  return promise;
}

export function fontsSettled() { return settled; }
