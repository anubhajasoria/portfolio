#!/usr/bin/env node
// scale-px: rewrites every pixel length in a stylesheet as calc(N*var(--u)).
// --u is "one design pixel". While it is 1px the page renders exactly as before.
// On big screens --u grows, and every size grows with it.
// Sizes inside scalable drawings (SVG internals) are left alone, because the drawing already scales as a whole.
// Usage: node scale.js in.css [out.css]      (writes to stdout without out.css)

// Rules whose subject is one of these live inside an SVG drawing. Their px are drawing units, not screen pixels.
const SVG_SUBJECTS = [/\.leaf[LR]\b/, /\.toran\b/, /\.gl\b/, /\.grd-(top|shears|sa|sb|seg)\b/, /\.go-kite\b/, /\.st-(kite|leg|dup|fig|tread|door)\b/,
  /\.mp-lab\b/, /\.mp-rose\s+text\b/, /\.mp-auto(-in)?\b/, /\.mp-route\b/, /\.mp-hint\b/];
// Animations that run on SVG internals
const SVG_KEYFRAMES = new Set(['sway', 'grdSway', 'grdShears', 'grdSnipA', 'grdSnipB', 'grdFall']);
// Properties that are always in drawing units, and the unit itself
const SKIP_PROPS = new Set(['stroke-width', 'stroke-dasharray', 'stroke-dashoffset', 'r', 'rx', 'ry', 'cx', 'cy', 'x', 'y', 'd', '--u']);

function scaleValue(v) {
  // protect strings and url(...) so nothing inside them changes
  const keep = [];
  v = v.replace(/url\((?:[^)"']|"[^"]*"|'[^']*')*\)|"[^"]*"|'[^']*'/g, m => { keep.push(m); return '\u0001' + (keep.length - 1) + '\u0002'; });
  v = v.replace(/(^|[^\w.#%-])(-?(?:\d+\.?\d*|\.\d+))px\b/g, (m, pre, n) => (parseFloat(n) === 0 ? pre + '0px' : pre + 'calc(' + n + '*var(--u))'));
  return v.replace(/\u0001(\d+)\u0002/g, (m, i) => keep[+i]);
}
function scaleDecls(body) {
  // split on ; outside strings and brackets
  const out = []; let depth = 0, q = null, cur = '';
  for (let i = 0; i < body.length; i++) { const c = body[i];
    if (q) { cur += c; if (c === q && body[i - 1] !== '\\') q = null; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if (c === '/' && body[i + 1] === '*') { const e = body.indexOf('*/', i + 2); const end = e < 0 ? body.length : e + 2; cur += body.slice(i, end); i = end - 1; continue; }
    if (c === '(') depth++; if (c === ')') depth--;
    if (c === ';' && depth === 0) { out.push(cur); cur = ''; continue; }
    cur += c; }
  out.push(cur);
  return out.map(d => { const k = d.indexOf(':'); if (k < 0) return d; const prop = d.slice(0, k).replace(/\/\*[\s\S]*?\*\//g, '').trim().toLowerCase();
    return SKIP_PROPS.has(prop) ? d : d.slice(0, k + 1) + scaleValue(d.slice(k + 1)); }).join(';');
}
const subjectOf = sel => { const parts = sel.trim().split(/\s*[>+~]\s*|\s+/); return parts.slice(-2).join(' '); };
const isSvgRule = prelude => prelude.split(/,(?![^(]*\))/).every(s => SVG_SUBJECTS.some(re => re.test(subjectOf(s))));

function convert(css) {
  let i = 0, out = '';
  const readTo = stops => { // read a prelude up to one of the stop chars, skipping strings, comments and brackets
    let s = '', depth = 0; while (i < css.length) { const c = css[i];
      if (c === '/' && css[i + 1] === '*') { const e = css.indexOf('*/', i + 2); const end = e < 0 ? css.length : e + 2; s += css.slice(i, end); i = end; continue; }
      if (c === '"' || c === "'") { const e = css.indexOf(c, i + 1); s += css.slice(i, e + 1); i = e + 1; continue; }
      if (c === '(') depth++; if (c === ')') depth--;
      if (depth === 0 && stops.includes(c)) return s; s += c; i++; } return s; };
  const readBlock = () => { // css[i] is '{'. Returns the inside, leaves i after the matching '}'
    let depth = 0, start = i + 1; while (i < css.length) { const c = css[i];
      if (c === '/' && css[i + 1] === '*') { const e = css.indexOf('*/', i + 2); i = e < 0 ? css.length : e + 2; continue; }
      if (c === '"' || c === "'") { i = css.indexOf(c, i + 1) + 1; continue; }
      if (c === '{') depth++; if (c === '}') { depth--; if (depth === 0) { const inner = css.slice(start, i); i++; return inner; } } i++; } return css.slice(start); };
  while (i < css.length) {
    const pre = readTo('{;}');
    if (i >= css.length) { out += pre; break; }
    if (css[i] === ';') { out += pre + ';'; i++; continue; }
    if (css[i] === '}') { out += pre + '}'; i++; continue; }
    const head = pre.replace(/\/\*[\s\S]*?\*\//g, '').trim();
    const inner = readBlock();
    if (head.startsWith('@')) { const name = head.slice(1).split(/[\s(]/)[0].toLowerCase();
      if (['media', 'supports', 'layer', 'container'].includes(name)) out += pre + '{' + convert(inner) + '}';
      else if (name === 'keyframes' || name === '-webkit-keyframes') out += pre + '{' + (SVG_KEYFRAMES.has(head.split(/\s+/)[1]) ? inner : convert(inner)) + '}';
      else out += pre + '{' + inner + '}';            // @property, @font-face and friends stay as written
    } else out += pre + '{' + (isSvgRule(head) ? inner : scaleDecls(inner)) + '}';
  }
  return out;
}
module.exports = { convert, scaleValue };
if (require.main === module) { const fs = require('fs'); const [inp, outp] = process.argv.slice(2); if (!inp) { console.error('usage: node scale.js in.css [out.css]'); process.exit(1); }
  const res = convert(fs.readFileSync(inp, 'utf8')); if (outp) fs.writeFileSync(outp, `/* GENERATED by docs/scale-px.js from ${inp}. Do not edit this file: edit ${inp}, then run npm run css. */\n` + res); else process.stdout.write(res); }
