// Math expression renderer following the token rules:
//   T(text)         -> plain text/numbers/operators
//   F(z, n)         -> stacked fraction (numerator over rule over denominator)
//   M(g, z, n)      -> mixed number: whole integer + stacked fraction
//   B               -> blank box (□) for fill-in-the-blank
// Returns innerHTML string.

function T(t)        { return { kind: 'T', t: String(t) }; }
function F(z, n)     { return { kind: 'F', z: String(z), n: String(n) }; }
function M(g, z, n)  { return { kind: 'M', g: String(g), z: String(z), n: String(n) }; }
function B(w)        { return { kind: 'B', w: w || 28 }; }

function renderTok(tok) {
  if (typeof tok === 'string') return `<span class="op">${tok}</span>`;
  if (tok.kind === 'T') {
    const isOp = /^[+\-=·:×÷,\.]+$/.test(tok.t.trim()) || tok.t === '·' || tok.t === ':';
    return `<span class="${isOp ? 'op' : 'num'}">${tok.t}</span>`;
  }
  if (tok.kind === 'F') {
    return `<span class="frac"><span class="top">${tok.z}</span><span class="rule"></span><span class="bot">${tok.n}</span></span>`;
  }
  if (tok.kind === 'M') {
    return `<span class="mixed"><span class="whole num">${tok.g}</span><span class="frac"><span class="top">${tok.z}</span><span class="rule"></span><span class="bot">${tok.n}</span></span></span>`;
  }
  if (tok.kind === 'B') {
    return `<span class="blank" style="display:inline-block;min-width:${tok.w}px;border-bottom:1.5px solid #888;height:1em;vertical-align:middle"></span>`;
  }
  return '';
}

function expr(tokens, opts = {}) {
  const cls = opts.small ? 'expr small' : 'expr';
  return `<span class="${cls}">${tokens.map(renderTok).join('')}</span>`;
}

// Hydrate any element marked with data-math="JSON-tokens"
// Actually we prefer to call expr() inline. Provide a tiny mount helper for safety.
window.M_ = M;
window.F_ = F;
window.T_ = T;
window.B_ = B;
window.expr = expr;
