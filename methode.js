/* Méthode : quand revoir un mot, dans quel verset, avec quels pièges.
   Calcul des intervalles : formules et réglages par défaut de FSRS 6 (py-fsrs, Open Spaced Repetition, licence MIT), visée 92 % de rappel. */
window.MEM = (() => {
  const W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
  const F = Math.pow(0.9, -1 / W[20]) - 1, OLD = [1, 2, 4, 8, 16, 32, 64], MAX = 240, KEEP = (Math.pow(0.92, -1 / W[20]) - 1) / F;
  const cl = (x, a, b) => Math.min(b, Math.max(a, x)), d0 = r => W[4] - Math.exp(W[5] * (r - 1)) + 1;
  const days = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const retr = (s, t) => Math.pow(1 + F * Math.max(0, t) / s, -W[20]);
  const plus = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  /* Une carte d'avant cette version garde son niveau : sa force de départ est l'intervalle qu'elle avait atteint */
  function state(c) { if (c.s) return { s: c.s, d: c.d || 5, l: c.l }; if (!c.box) return null; const iv = OLD[c.box] || 1; return { s: iv, d: 5, l: plus(c.due, -iv) }; }
  /* r : 1 oublié, 2 difficile, 3 je savais. Rend une nouvelle carte, sans toucher à l'ancienne */
  function grade(c, r, now, spread = 0) {
    if (c.l === now && c.s) return Object.assign({}, c, r === 1 ? { box: 0, due: plus(now, 1), t: Date.now() } : { due: c.due > now ? c.due : plus(now, 1), t: Date.now() });
    const st = state(c); let s, d;
    if (!st) { s = W[r - 1]; d = cl(d0(r), 1, 10); }
    else {
      const R = retr(st.s, st.l ? days(st.l, now) : st.s);
      s = r === 1 ? Math.min(W[11] * Math.pow(st.d, -W[12]) * (Math.pow(st.s + 1, W[13]) - 1) * Math.exp((1 - R) * W[14]), st.s / Math.exp(W[17] * W[18]))
        : st.s * (1 + Math.exp(W[8]) * (11 - st.d) * Math.pow(st.s, -W[9]) * (Math.exp((1 - R) * W[10]) - 1) * (r === 2 ? W[15] : 1));
      const dd = st.d + (10 - st.d) * -(W[6] * (r - 3)) / 9; d = cl(W[7] * d0(4) + (1 - W[7]) * dd, 1, 10);
    }
    s = cl(s, 0.05, 3650); let iv = r === 1 ? 1 : cl(Math.round(s * KEEP), 1, MAX); if (spread && iv > 6) iv = Math.round(iv * (1 + (Math.random() - .5) * .16));
    const lv = cl(Math.floor(Math.log2(Math.max(1, s))), 0, 6);
    return Object.assign({}, c, { s: +s.toFixed(3), d: +d.toFixed(2), l: now, n: (c.n || 0) + 1, due: plus(now, iv), box: r === 1 ? 0 : r === 2 ? Math.max(c.box || 0, lv) : Math.max(1, lv), t: Date.now() });
  }
  const wait = (c, r, now) => days(now, grade(c, r, now).due);
  const strength = (c, now) => { const st = state(c); return st ? retr(st.s, st.l ? days(st.l, now) : 0) : 0; };

  /* Versets de l'appli où un mot apparaît */
  let IX = null, ALL = null;
  function verses() { if (ALL) return ALL; ALL = {}; const Q = window.QURAN; if (!Q) return ALL; for (const s in Q.q) Q.q[s].forEach((v, i) => { ALL[s + ':' + (i + 1)] = v; }); Object.assign(ALL, Q.v || {}); return ALL; }
  function where(key) {
    if (!IX) { IX = new Map(); const A = verses(), Q = window.QURAN; for (const r in A) { if (A[r][0].length > 14) continue; A[r][0].forEach((w, i) => { const L = Q.lem[w[2]]; if (!L) return; let a = IX.get(L[0]); if (!a) IX.set(L[0], a = []); if (!a.some(x => x[0] === r)) a.push([r, i]); }); } }
    return IX.get(key) || [];
  }
  /* Un autre verset à chaque révision, en commençant par les plus faciles à lire */
  function context(key, n, known) {
    const o = where(key); if (!o.length) return null; const A = verses();
    const l = o.map(x => { const ws = A[x[0]][0]; return { r: x[0], i: x[1], c: ws.filter(w => !known(w)).length + ws.length * .15 + (ws.length < 3 ? 2 : 0) }; }).sort((a, b) => a.c - b.c).slice(0, 6);
    return l[n % l.length];
  }
  /* Verset à comprendre : presque tous les mots connus, un nouveau au plus deux */
  function pick(known, learning, seen, now) {
    const A = verses(), Q = window.QURAN, out = [];
    for (const r in A) {
      const ws = A[r][0], z = seen && seen[r]; if (ws.length < 3 || ws.length > 14) continue;
      if (z && days(z.d, now) < [3, 10, 45][z.g || 0]) continue;
      const nw = new Set(); let k = 0, le = 0, bad = 0;
      ws.forEach(w => { if (known(w)) k++; else { const L = Q.lem[w[2]]; if (!L || !L[1]) bad++; else if (learning(w)) le++; else nw.add(L[0]); } });
      if (bad || nw.size > 2 || k + le < ws.length * .5) continue;
      out.push({ r, nw: [...nw], c: [.3, 0, .7][nw.size] + le * .12 - Math.min(ws.length, 9) * .06 + (z ? .4 : 0) });
    }
    return out.sort((a, b) => a.c - b.c)[0] || null;
  }
  const readable = known => { const A = verses(); let n = 0, t = 0; for (const r in A) { t++; if (A[r][0].every(known)) n++; } return { n, t }; };

  /* Pièges utiles : des mots qui se ressemblent, jamais deux réponses justes */
  const sk = s => s.replace(/[\u064B-\u065F\u0670\u06E1\u0640]/g, '').replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/[^\u0621-\u064A ]/g, '').trim();
  const SH = { 'ب': 1, 'ت': 1, 'ث': 1, 'ن': 1, 'ي': 1, 'ج': 2, 'ح': 2, 'خ': 2, 'د': 3, 'ذ': 3, 'ر': 4, 'ز': 4, 'س': 5, 'ش': 5, 'ص': 6, 'ض': 6, 'ط': 7, 'ظ': 7, 'ع': 8, 'غ': 8, 'ف': 9, 'ق': 9 };
  const eq = (a, b) => a === b ? 0 : SH[a] && SH[a] === SH[b] ? .45 : 1;
  function dist(a, b) { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + eq(a[i - 1], b[j - 1])); p = q; } return p[b.length]; }
  const near = (a, b) => { const x = sk(a), y = sk(b); return 1 - dist(x, y) / Math.max(x.length, y.length, 1); };
  const sens = f => (f || '').toLowerCase().replace(/\([^)]*\)/g, '').split(/[,;:…]|\bou\b/).map(x => x.trim().replace(/^(le|la|les|un|une|des|l’|l'|se|s’)\s*/, '')).filter(Boolean);
  const clash = (a, b) => { const A = sens(a.fr), B = sens(b.fr); return sk(a.ar) === sk(b.ar) || A.some(x => B.includes(x)); };
  function traps(it, pool, field, n = 3) {
    const seen = new Set([it[field]]), c = pool.filter(p => p[field] && p.ar && !clash(it, p) && !seen.has(p[field]) && seen.add(p[field])).map(p => ({ p, v: near(it.ar, p.ar) + Math.random() * .12 })).sort((a, b) => b.v - a.v);
    const top = c.slice(0, n + 2).sort(() => Math.random() - .5).slice(0, n); return top.map(x => x.p);
  }
  const reset = () => { ALL = IX = null; };
  return { reset, grade, wait, strength, state, verses, where, context, pick, readable, traps, near, clash, plus };
})();
