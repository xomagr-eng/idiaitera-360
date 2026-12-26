/* Απόδοση κειμένου μαθημάτων: markdown, μαθηματικά (TeX -> MathML), χημεία, γραφήματα. Χωρίς εξωτερικές βιβλιοθήκες. */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const RENDER_ERR = [];

/* ---------- TeX -> MathML ---------- */
const GR = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'θ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', omicron: 'ο', pi: 'π', rho: 'ρ', varrho: 'ρ', sigma: 'σ', varsigma: 'ς', tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', Alpha: 'Α', Beta: 'Β', Gamma: 'Γ', Delta: 'Δ', Epsilon: 'Ε', Zeta: 'Ζ', Eta: 'Η', Theta: 'Θ', Iota: 'Ι', Kappa: 'Κ', Lambda: 'Λ', Mu: 'Μ', Nu: 'Ν', Xi: 'Ξ', Omicron: 'Ο', Pi: 'Π', Rho: 'Ρ', Sigma: 'Σ', Tau: 'Τ', Upsilon: 'Υ', Phi: 'Φ', Chi: 'Χ', Psi: 'Ψ', Omega: 'Ω' };
const OPS = { cdot: '·', bullet: '•', otimes: '⊗', odot: '⊙', times: '×', div: '÷', pm: '±', mp: '∓', le: '≤', ge: '≥', ne: '≠', approx: '≈', equiv: '≡', sim: '∼', propto: '∝', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', cup: '∪', cap: '∩', to: '→', rightarrow: '→', leftarrow: '←', Rightarrow: '⇒', Leftrightarrow: '⇔', rightleftharpoons: '⇌', uparrow: '↑', downarrow: '↓', perp: '⊥', parallel: '∥', forall: '∀', exists: '∃', circ: '∘' };
const IDS = { ell: 'ℓ', hbar: 'ħ', emptyset: '∅', infty: '∞', angle: '∠', degree: '°', partial: '∂', nabla: '∇', dots: '…', cdots: '⋯' };
const FN = /^(ημ|συν|εφ|σφ|ln|log|max|min)/;

function tex(src, display) {
  try {
    const p = new Tex(src), body = p.row(() => p.end());
    return `<math${display ? ' display="block"' : ''} displaystyle="true">${body}</math>`;
  } catch (e) { RENDER_ERR.push(src + ' :: ' + e.message); return `<code>${esc(src)}</code>`; }
}
class Tex {
  constructor(s) {
    s = s.replace(/\{,\}/g, ',').replace(/\\eta\s*\\mu(?![A-Za-z])/g, ' ημ ').replace(/\\sigma\s*\\upsilon\s*\\nu(?![A-Za-z])/g, ' συν ').replace(/\\(var)?epsilon\s*\\(var)?phi(?![A-Za-z])/g, ' εφ ').replace(/\\sigma\s*\\(var)?phi(?![A-Za-z])/g, ' σφ ');
    this.t = []; let i = 0;
    while (i < s.length) {
      const r = s.slice(i); let m;
      if (m = /^\\ce\{/.exec(r)) { let d = 1, j = i + 4; while (d && j < s.length) { if (s[j] === '{') d++; if (s[j] === '}') d--; j++; } this.t.push({ k: 'raw', v: chem(s.slice(i + 4, j - 1)) }); i = j; continue; }
      if (m = /^\\(text|mathrm)\{([^{}]*)\}/.exec(r)) { this.t.push({ k: 'raw', v: `<mtext>${esc(m[2]).replace(/^ | $/g, '\u00a0')}</mtext>` }); i += m[0].length; continue; }
      if (m = /^\\(begin|end)\{(\w+)\}/.exec(r)) { this.t.push({ k: m[1], v: m[2] }); i += m[0].length; continue; }
      if (m = /^\\([A-Za-z]+)/.exec(r)) { this.t.push({ k: 'c', v: m[1] }); i += m[0].length; continue; }
      if (r.startsWith('\\\\')) { this.t.push({ k: 'nl' }); i += 2; continue; }
      if (m = /^\\([,;:! {}|%&#])/.exec(r)) { this.t.push(',;: '.includes(m[1]) ? { k: 'raw', v: '<mspace width=".17em"></mspace>' } : m[1] === '!' ? { k: 'sp' } : { k: 'o', v: m[1] }); i += 2; continue; }
      if (m = /^\s+/.exec(r)) { i += m[0].length; continue; }
      if (m = /^\d+[.,]\d+/.exec(r)) { if (/[\[(]$/.test(s.slice(0, i)) && /^[\])]/.test(r.slice(m[0].length))) m = /^\d+/.exec(r); this.t.push({ k: 'n', v: m[0] }); i += m[0].length; continue; }
      if (m = /^\d+/.exec(r)) { this.t.push({ k: 'n', v: m[0] }); i += m[0].length; continue; }
      if (m = FN.exec(r)) { this.t.push({ k: 'f', v: m[0] }); i += m[0].length; continue; }
      if (m = /^[\u0370-\u03ff\u1f00-\u1fff]{2,}/.exec(r)) { this.t.push({ k: 'w', v: m[0] }); i += m[0].length; continue; }
      if (/^[A-Za-z\u0370-\u03ff\u1f00-\u1fff]/.test(r)) { this.t.push({ k: 'i', v: r[0] }); i++; continue; }
      if (/^[{}^_&]/.test(r)) { this.t.push({ k: r[0] }); i++; continue; }
      const ch = String.fromCodePoint(s.codePointAt(i)); this.t.push({ k: 'o', v: ch }); i += ch.length;
    }
    this.i = 0;
  }
  end() { return this.i >= this.t.length; }
  peek() { return this.t[this.i] || {}; }
  row(stop) { let o = ''; while (!stop()) { if (this.end()) throw Error('απρόσμενο τέλος'); o += this.scripted(); } return `<mrow>${o}</mrow>`; }
  arg() {
    if (this.peek().k === '{') { this.i++; const r = this.row(() => this.peek().k === '}'); this.i++; return r; }
    return this.atom().h;
  }
  arg1() { const t = this.peek(); if (t.k === 'n' && t.v.length > 1) { const c = t.v[0]; this.t[this.i] = { k: 'n', v: t.v.slice(1).replace(/^[.,]/, '') }; return `<mn>${c}</mn>`; } return this.arg(); }
  scripted() {
    const a = this.atom(); let sub = '', sup = '', pr = '';
    for (;;) {
      const p = this.peek();
      if (p.k === 'o' && (p.v === "'" || p.v === '′')) { pr += '′'; this.i++; }
      else if (p.k === '_') { this.i++; sub = this.arg(); }
      else if (p.k === '^') { this.i++; const n = this.peek(); sup += n.k === 'c' && n.v === 'circ' ? (this.i++, '<mo>°</mo>') : this.arg(); }
      else break;
    }
        if (sup) sup = `<mrow>${sup}</mrow>`;
    let h = pr ? `<mrow>${a.h}<mo lspace="0" rspace=".04em">${pr}</mo></mrow>` : a.h;
    const L = a.lim, U = L ? 'munder' : 'msub', O = L ? 'mover' : 'msup', B = L ? 'munderover' : 'msubsup';
    if (sub && sup) h = `<${B}>${h}${sub}${sup}</${B}>`; else if (sub) h = `<${U}>${h}${sub}</${U}>`; else if (sup) h = `<${O}>${h}${sup}</${O}>`;
    if (a.fn && !(this.peek().k === 'o' && '()=,|'.includes(this.peek().v)) && !this.end() && this.peek().k !== '}') h += '<mspace width=".17em"></mspace>';
    return (a.fn ? '<mspace width=".1em"></mspace>' : '') + h;
  }
  fence(v) { return v === '.' ? '' : `<mo stretchy="true" lspace="0" rspace="0">${esc(v)}</mo>`; }
  atom() {
    const t = this.t[this.i++]; if (!t) throw Error('λείπει όρισμα');
    const h = x => ({ h: x });
    switch (t.k) {
      case 'raw': return h(t.v);
      case '^': case '_': this.i--; return h('<mrow></mrow>');
      case 'sp': return h('<mspace width="0"></mspace>');
      case 'n': return h(`<mn>${t.v}</mn>`);
      case 'i': return h(`<mi>${t.v}</mi>`);
      case 'w': return h(`<mtext>${t.v}</mtext>`);
      case 'f': return { h: `<mi mathvariant="normal">${t.v}</mi>`, fn: 1, lim: /max|min/.test(t.v) && 0 };
      case '{': { this.i--; return h(this.arg()); }
      case 'o': {
        let v = t.v; if (v === '-') v = '−'; if (v === '*') v = '·';
        if ('()[]{}|'.includes(v)) return h(`<mo stretchy="false" lspace="0" rspace="0">${v}</mo>`);
        if (v === ',' || v === ';') return h(`<mo lspace="0" rspace=".22em">${v}</mo>`);
        if (v === '/') return h('<mo lspace="0" rspace="0">/</mo>');
        if (/[°%…∞"]/.test(v)) return h(`<mi mathvariant="normal">${esc(v)}</mi>`);
        if ('−+'.includes(v)) { const q = this.t[this.i - 2]; if (!q || q.k === '{' || q.k === '^' || q.k === '_' || q.k === '&' || q.k === 'nl' || q.k === 'begin' || (q.k === 'o' && '([=<>≤≥,;+-−|'.includes(q.v) && q.v !== '|') || (q.k === 'c' && (OPS[q.v] && q.v !== 'circ' || q.v === 'left'))|| (q.k === 'o' && this.t[this.i - 3] && this.t[this.i - 3].k === 'c' && this.t[this.i - 3].v === 'left')) return h(`<mo lspace="0" rspace="0">${v}</mo>`); }
        return h(`<mo>${esc(v)}</mo>`);
      }
      case 'begin': return h(this.env(t.v));
      case 'c': {
        const c = t.v;
        if (GR[c]) return h(`<mi>${GR[c]}</mi>`);
        if (OPS[c]) return h(`<mo stretchy="false">${OPS[c]}</mo>`);
        if (IDS[c]) return h(`<mi mathvariant="normal">${IDS[c]}</mi>`);
        if (c === 'frac') { const a = this.arg1(), b = this.arg1(); return h(`<mfrac>${a}${b}</mfrac>`); }
        if (c === 'sqrt') {
          if (this.peek().k === 'o' && this.peek().v === '[') { this.i++; const n = this.row(() => this.peek().v === ']'); this.i++; return h(`<mroot>${this.arg()}${n}</mroot>`); }
          return h(`<msqrt>${this.arg()}</msqrt>`);
        }
        if (c === 'int') return h('<mo largeop="true" stretchy="false">∫</mo>');
        if (c === 'sum') return { h: '<mo largeop="true" movablelimits="false">∑</mo>', lim: 1 };
        if (c === 'lim') return { h: '<mi mathvariant="normal">lim</mi>', lim: 1, fn: 1 };
        if (/^(log|ln|max|min)$/.test(c)) return { h: `<mi mathvariant="normal">${c}</mi>`, fn: 1 };
        if (c === 'qquad') return h('<mspace width="2em"></mspace>');
        if (c === 'vert') return h('<mo stretchy="false" lspace="0" rspace="0">|</mo>');
        if (c === 'quad') return h('<mspace width="1em"></mspace>');
        if (c === 'mathbb') { const a = this.arg().replace(/<[^>]+>/g, ''); return h(`<mi mathvariant="normal">${{ R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ' }[a] || a}</mi>`); }
        if (c === 'text' || c === 'mathrm') return h(`<mstyle mathvariant="normal">${this.arg()}</mstyle>`);
        if (c === 'vec' || c === 'overrightarrow') return h(`<mover accent="true">${this.arg()}<mo stretchy="${c !== 'vec'}">→</mo></mover>`);
        if (c === 'bar' || c === 'overline') return h(`<mover accent="true">${this.arg()}<mo stretchy="true">‾</mo></mover>`);
        if (c === 'hat') return h(`<mover accent="true">${this.arg()}<mo stretchy="false">^</mo></mover>`);
        if (c === 'dot') return h(`<mover accent="true">${this.arg()}<mo stretchy="false">˙</mo></mover>`);
        if (c === 'left') {
          const a = this.delim(), b = this.row(() => this.peek().k === 'c' && this.peek().v === 'right'); this.i++;
          return h(`<mrow>${this.fence(a)}${b}${this.fence(this.delim())}</mrow>`);
        }
        throw Error('άγνωστο \\' + c);
      }
    }
    throw Error('απρόσμενο ' + t.k);
  }
  delim() { const t = this.t[this.i++]; return t.k === 'c' && t.v === 'vert' ? '|' : t.v; }
  env(name) {
    const rows = [[]], stop = () => ['&', 'nl', 'end'].includes(this.peek().k);
    for (;;) {
      rows[rows.length - 1].push(this.row(stop)); const t = this.t[this.i++];
      if (t.k === 'nl') { if (this.peek().k === 'end') { this.i++; break; } rows.push([]); } else if (t.k === 'end') break;
    }
    const al = name === 'aligned', cell = (c, j) => `<mtd style="text-align:${al && j % 2 === 0 ? 'right' : 'left'};padding:.2em ${al ? '.1em' : '.45em'}">${c}</mtd>`;
    const tb = `<mtable${al ? ' displaystyle="true"' : ''}>${rows.map(r => `<mtr>${r.map(cell).join('')}</mtr>`).join('')}</mtable>`;
    return name === 'cases' ? `<mrow><mo stretchy="true" symmetric="true">{</mo>${tb}</mrow>` : tb;
  }
}
/* Ετικέτα πάνω σε βέλος: λέξεις και τύποι ανάμεικτα, χωρίς αναδίπλωση */
const arrowText = x => '<mrow>' + x.trim().split(/([\s,]+)/).map(w => /^[A-Z][A-Za-z0-9()]*\d[A-Za-z0-9()]*$/.test(w) ? chem(w) : `<mtext>${esc(w).replace(/\s/g, '\u00a0')}</mtext>`).join('') + '</mrow>';
/* Χημικοί τύποι */
function chem(s) {
  const inner = x => { const p = new Tex(x); return p.row(() => p.end()); };
  s = s.trim(); let out = '', i = 0, start = true;
  const br = j => { let d = 1, k = j + 1; while (d && k < s.length) { if (s[k] === '{') d++; if (s[k] === '}') d--; k++; } return k; };
  while (i < s.length) {
    const r = s.slice(i); let m;
    if (m = /^\s*(<=>|->|→|⇌)(\[)?/.exec(r)) {
      let lab = ''; i += m[0].length;
      if (m[2]) { let d = 1, k = i; while (d && k < s.length) { if (s[k] === '[') d++; if (s[k] === ']') d--; k++; } const x = s.slice(i, k - 1); const tx = /^\s*\\text\{([^{}]*)\}\s*$/.exec(x); lab = tx ? arrowText(tx[1]) : /\\/.test(x) ? inner(x) : chem(x); i = k; }
      const a = /<=>|⇌/.test(m[1]) ? '⇌' : '→';
      out += lab ? `<mover><mo stretchy="true" lspace=".28em" rspace=".28em">${a}</mo><mrow><mspace width=".4em"></mspace>${lab}<mspace width=".4em"></mspace></mrow></mover>` : `<mo stretchy="false" lspace=".28em" rspace=".28em">${a}</mo>`;
      start = true; continue;
    }
    if (m = /^\s+(v|\^)(?=\s|$)/.exec(r)) { out += m[1] === 'v' ? '<mo>↓</mo>' : '<mo>↑</mo>'; i += m[0].length; continue; }
    if (m = /^\s+\+\s+/.exec(r)) { out += '<mo lspace=".22em" rspace=".22em">+</mo>'; i += m[0].length; start = true; continue; }
    if (m = /^\s+/.exec(r)) { if (!start) out += '<mspace width=".25em"></mspace>'; i += m[0].length; start = true; continue; }
    if (start && (m = /^(\d+)\/(\d+)\s*/.exec(r))) { out += `<mfrac><mn>${m[1]}</mn><mn>${m[2]}</mn></mfrac><mspace width=".1em"></mspace>`; i += m[0].length; continue; }
    if (start && (m = /^\d+([.,]\d+)?\s*/.exec(r))) { out += `<mn>${m[0].trim()}</mn><mspace width=".08em"></mspace>`; i += m[0].length; start = false; if (!s[i]) break; continue; }
    // βάση
    let base;
    if (m = /^\((aq|l|s|g)\)/.exec(r)) { base = `<mtext>${m[0]}</mtext>`; i += m[0].length; }
    else if (m = /^\\(text|mathrm)\{([^{}]*)\}/.exec(r)) { base = `<mtext>${esc(m[2])}</mtext>`; i += m[0].length; }
    else if (m = /^\\([A-Za-z]+)/.exec(r)) { base = inner(m[0]); i += m[0].length; }
    else if (m = /^\\[,;: ]/.exec(r)) { base = '<mspace width=".17em"></mspace>'; i += 2; }
    else if (m = /^[A-Z][a-z]?/.exec(r)) { base = `<mtext>${m[0]}</mtext>`; i += m[0].length; }
    else if (r[0] === '{') { const k = br(i); base = inner(s.slice(i + 1, k - 1)); i = k; }
    else if (r[0] === '^' || r[0] === '_') base = '<mrow></mrow>';
    else { const map = { '=': '=', '#': '≡', '-': '−', '*': '·' }; base = `<mtext>${esc(map[r[0]] || r[0])}</mtext>`; i++; }
    let sub = '', sup = ''; start = false;
    for (;;) {
      const q = s.slice(i); let n;
      if (!sub && base !== '<mrow></mrow>' && /[A-Za-zα-ω)\]>]/.test(s[i - 1] || '') && !/^<mtext>\((aq|l|s|g)\)/.test(base) && (n = /^\d+/.exec(q))) { sub = `<mn>${n[0]}</mn>`; i += n[0].length; }
      else if (q[0] === '_') { i++; if (s[i] === '{') { const k = br(i); sub = inner(s.slice(i + 1, k - 1)); i = k; } else sub = inner(s[i++]); }
      else if (q[0] === '^') { i++; if (s[i] === '{') { const k = br(i); sup = inner(s.slice(i + 1, k - 1)); i = k; } else { n = /^(\d*[+\-−]|\w+|\S)/.exec(s.slice(i)); sup = inner(n[0]); i += n[0].length; } }
      else if (!sup && (n = /^([+\-−])(?=$|\s|\(|\)|\]|,)/.exec(q)) && !/^<mtext>[=≡−·]<|^<mspace/.test(base)) { sup = `<mo lspace="0" rspace="0">${n[1] === '+' ? '+' : '−'}</mo>`; i++; }
      else break;
    }
    out += sub && sup ? `<msubsup>${base}${sub}${sup}</msubsup>` : sub ? `<msub>${base}${sub}</msub>` : sup ? `<msup>${base}${sup}</msup>` : base;
  }
  return `<mrow>${out}</mrow>`;
}

/* ---------- Γραφήματα ---------- */
function compile(src) {
  const s = src.replace(/\s+/g, ''); let i = 0;
  const F = { sqrt: Math.sqrt, abs: Math.abs, sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log10 };
  const sum = () => { let a = term(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], b = term(), c = a; a = o === '+' ? x => c(x) + b(x) : x => c(x) - b(x); } return a; };
  const term = () => { let a = un(); for (;;) { if (s[i] === '*' || s[i] === '/') { const o = s[i++], b = un(), c = a; a = o === '*' ? x => c(x) * b(x) : x => c(x) / b(x); } else if (i < s.length && /[A-Za-z(\d]/.test(s[i])) { const b = pow(), c = a; a = x => c(x) * b(x); } else return a; } };
  const un = () => { if (s[i] === '-') { i++; const a = un(); return x => -a(x); } if (s[i] === '+') i++; return pow(); };
  const pow = () => { const a = atom(); if (s[i] === '^') { i++; const b = un(); return x => { const u = a(x), v = b(x); return Math.pow(u, v); }; } return a; };
  const atom = () => {
    let m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (m) { i += m[0].length; const v = +m[0]; return () => v; }
    if (s[i] === '(') { i++; const a = sum(); if (s[i++] !== ')') throw Error('παρένθεση'); return a; }
    m = /^(sqrt|abs|sin|cos|tan|exp|ln|log)\(/.exec(s.slice(i)); if (m) { i += m[0].length; const a = sum(), f = F[m[1]]; if (s[i++] !== ')') throw Error('παρένθεση'); return x => f(a(x)); }
    if (s.startsWith('pi', i)) { i += 2; return () => Math.PI; }
    if (s[i] === 'e') { i++; return () => Math.E; }
    if (s[i] === 'x' || s[i] === 't') { i++; return x => x; }
    throw Error('σύμβολο ' + s[i]);
  };
  const f = sum(); if (i < s.length) throw Error('περίσσεια ' + s.slice(i)); return f;
}
const num = v => { v = v.trim(); if (/^-?[\d.]+$/.test(v)) return +v; return compile(v)(0); };
function plot(line) {
  try {
    let [spec, ...c] = line.replace(/^!plot\s*/, '').split('::'); const cap = c.join('::').trim(), parts = spec.split('|').map(x => x.trim());
    const mx = /x=(\S+?)\.\.(\S+)/.exec(parts[0]), my = /y=(\S+?)\.\.(\S+)/.exec(parts[0]); if (!mx || !my) throw Error('όρια');
    const x0 = num(mx[1]), x1 = num(mx[2]), y0 = num(my[1]), y1 = num(my[2]), W = 460, H = Math.max(200, Math.min(330, W * (y1 - y0) / (x1 - x0))), P = 16;
    const X = x => P + (x - x0) / (x1 - x0) * (W - 2 * P), Y = y => H - P - (y - y0) / (y1 - y0) * (H - 2 * P), f1 = v => v.toFixed(1);
    const step = r => { const p = 10 ** Math.floor(Math.log10(r / 5)), q = r / 5 / p; return p * (q > 5 ? 10 : q > 2 ? 5 : q > 1 ? 2 : 1); };
    const sx = step(x1 - x0), sy = step(y1 - y0), ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1), lab = v => String(+v.toPrecision(6)).replace('.', ',').replace('-', '−');
    let g = '', d = '', n = 0;
    for (let v = Math.ceil(x0 / sx) * sx; v <= x1 + 1e-9; v += sx) { g += `<path class="gr" d="M${f1(X(v))} ${P}V${H - P}"/>`; if (Math.abs(v) > 1e-9) g += `<text class="tk" x="${f1(X(v))}" y="${f1(Math.min(Y(ay) + 14, H - 2))}" text-anchor="middle">${lab(v)}</text>`; }
    for (let v = Math.ceil(y0 / sy) * sy; v <= y1 + 1e-9; v += sy) { g += `<path class="gr" d="M${P} ${f1(Y(v))}H${W - P}"/>`; if (Math.abs(v) > 1e-9) g += `<text class="tk" x="${f1(Math.max(X(ax) - 5, 14))}" y="${f1(Y(v) + 4)}" text-anchor="end">${lab(v)}</text>`; }
    g += `<path class="ax" d="M${P} ${f1(Y(ay))}H${W - P}M${f1(X(ax))} ${H - P}V${P}"/>`;
    const path = (f, a, b) => { let o = '', pen = false, last; for (let k = 0; k <= 400; k++) { const x = a + (b - a) * k / 400, y = f(x), ok = isFinite(y) && y > y0 - (y1 - y0) * .6 && y < y1 + (y1 - y0) * .6; if (ok && !(pen && Math.abs(y - last) > (y1 - y0) * .8)) { o += (pen ? 'L' : 'M') + f1(X(x)) + ' ' + f1(Y(y)); pen = true; } else pen = false; last = y; } return o; };
    for (let p of parts.slice(1)) {
      if (!p) continue; let m;
      if (m = /^pt\s+([^\s,]+)\s*,\s*(\S+)\s*(.*)$/.exec(p)) { const a = X(num(m[1])), b = Y(num(m[2])); d += `<circle class="pt" cx="${f1(a)}" cy="${f1(b)}" r="4.5"/>${m[3] ? `<text x="${f1(a > W - 60 ? a - 8 : a + 8)}" y="${f1(b < 24 ? b + 18 : b - 8)}"${a > W - 60 ? ' text-anchor="end"' : ''}>${esc(m[3])}</text>` : ''}`; continue; }
      if (m = /^vline\s+(\S+)/.exec(p)) { const a = f1(X(num(m[1]))); d += `<path class="d" d="M${a} ${P}V${H - P}"/>`; continue; }
      if (m = /^hline\s+(\S+)/.exec(p)) { const a = f1(Y(num(m[1]))); d += `<path class="d" d="M${P} ${a}H${W - P}"/>`; continue; }
      if (m = /^fill\s+(.+?)\s+(\S+?)\.\.(\S+)$/.exec(p)) { const a = num(m[2]), b = num(m[3]), q = path(compile(m[1]), a, b); g += `<path class="fl" d="${q}L${f1(X(b))} ${f1(Y(ay))}L${f1(X(a))} ${f1(Y(ay))}Z"/>`; continue; }
      const da = /\bdashed\b/.test(p); p = p.replace(/\bdashed\b/, ''); let a = x0, b = x1;
      if (m = /\{(.+?)\.\.(.+?)\}/.exec(p)) { a = Math.max(x0, num(m[1])); b = Math.min(x1, num(m[2])); p = p.replace(m[0], ''); }
      d += `<path class="${da ? 'd2' : n++ ? 'c2' : 'c1'}" d="${path(compile(p), a, b)}"/>`;
    }
    const id = 'k' + (plot.n = (plot.n || 0) + 1);
    return `<figure><svg class="plot" viewBox="0 0 ${W} ${Math.round(H)}" role="img" aria-label="${esc(cap.replace(/\$|\u0001\d+\u0001/g, '')) || 'Γραφική παράσταση'}"><clipPath id="${id}"><rect x="${P}" y="${P - 8}" width="${W - 2 * P}" height="${H - 2 * P + 16}"/></clipPath>${g}<g clip-path="url(#${id})">${d}</g></svg>${cap ? `<figcaption>${inl(cap)}</figcaption>` : ''}</figure>`;
  } catch (e) { RENDER_ERR.push(line + ' :: ' + e.message); return ''; }
}

/* ---------- Κείμενο ---------- */
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
const BOX = { def: 'Ορισμός', thm: 'Θεώρημα – Τύπος', proof: 'Απόδειξη', warn: 'Προσοχή', tip: 'Μέθοδος' };
function md(src) {
  const keep = [], put = h => `\u0001${keep.push(h) - 1}\u0001`;
  let s = String(src).replace(/<svg[\s\S]*?<\/svg>/g, m => put(`<figure>${m.replace('<svg', '<svg class="fig"')}</figure>`));
  s = s.replace(/^!plot.*$/gm, m => m.replace(/\$([^$]+)\$/g, (_, t) => put(tex(t)))).replace(/^!plot.*$/gm, m => put(plot(m)));
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => put(`<div class="mb">${tex(t, true)}</div>`)).replace(/\$([^$]+?)\$/g, (_, t) => put(`<span class="m">${tex(t)}</span>`));
  const L = s.split('\n'); let o = '', i = 0;
  const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => inl(c.trim()));
  while (i < L.length) {
    const l = L[i]; let m;
    if (!l.trim()) { if (o.endsWith('</p>')) o += '<div class="gap"></div>'; i++; continue; }
    if (m = /^!(def|thm|proof|warn|tip)\s*(.*)$/.exec(l)) {
      let [t, ...b] = m[2].split('::'); let body = b.join('::').trim(); if (!b.length) { body = t; t = ''; } const rest = []; i++;
      while (i < L.length && (/^ {2,}\S/.test(L[i]) || (!L[i].trim() && /^ {2,}\S/.test(L[i + 1] || '')))) { rest.push(L[i].replace(/^ {2}/, '')); i++; }
      o += `<div class="box ${m[1]}"><h4>${t.trim().startsWith(BOX[m[1]].split(' ')[0]) ? '' : `<span class="k">${BOX[m[1]]}</span>`}${inl(t.trim())}</h4>${blocks([body, ...rest])}</div>`; continue;
    }
    if (/^\s*\|/.test(l) && /^\s*\|[\s:|-]+\|?\s*$/.test(L[i + 1] || '')) {
      let t = `<div class="tw"><table><thead><tr>${cells(l).map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>`; i += 2;
      while (i < L.length && /^\s*\|/.test(L[i])) t += `<tr>${cells(L[i++]).map(c => `<td>${c}</td>`).join('')}</tr>`;
      o += t + '</tbody></table></div>'; continue;
    }
    const chunk = []; while (i < L.length && L[i].trim() && !/^!(def|thm|proof|warn|tip)/.test(L[i]) && !(/^\s*\|/.test(L[i]) && /^\s*\|[\s:|-]+\|?\s*$/.test(L[i + 1] || ''))) chunk.push(L[i++]);
    o += blocks(chunk);
  }
  for (let k = 0; k < 4 && /\u0001/.test(o); k++) o = o.replace(/\u0001(\d+)\u0001/g, (_, n) => keep[n]);
  return o.replace(/<p>(<(?:figure|div class="mb")[\s\S]*?<\/(?:figure|div)>)<\/p>/g, '$1');
}
function blocks(L) {
  let o = '', i = 0;
  while (i < L.length) {
    const l = L[i]; let m;
    if (!l.trim()) { i++; continue; }
    if (/^\s*[-•] /.test(l)) { o += '<ul>'; while (i < L.length && /^\s*[-•] /.test(L[i])) o += `<li>${inl(L[i++].replace(/^\s*[-•] /, ''))}</li>`; o += '</ul>'; continue; }
    if (m = /^\s*(\d+)[.)] /.exec(l)) { o += `<ol start="${m[1]}">`; while (i < L.length && /^\s*\d+[.)] /.test(L[i])) { o += `<li>${inl(L[i++].replace(/^\s*\d+[.)] /, ''))}`; const sub = []; while (i < L.length && /^\s+[-•] /.test(L[i])) sub.push(L[i++]); o += (sub.length ? blocks(sub) : '') + '</li>'; } o += '</ol>'; continue; }
    if (/^> ?/.test(l)) { const q = []; while (i < L.length && /^>/.test(L[i])) q.push(inl(L[i++].replace(/^> ?/, ''))); o += `<blockquote>${q.map(x => x || '').join('<br>')}</blockquote>`; continue; }
    if (m = /^#{2,5} (.+)/.exec(l)) { o += `<h4 class="sub">${inl(m[1])}</h4>`; i++; continue; }
    o += `<p>${inl(l.trim())}</p>`; i++;
  }
  return o;
}
