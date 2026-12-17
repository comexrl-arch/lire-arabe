/* Reconnaissance d'écriture arabe, hors ligne.
   Le tracé et les modèles (lettres rendues dans plusieurs polices) sont ramenés à une petite grille,
   amincis en squelette, puis comparés par distance de chanfrein. Le plus proche gagne. */
window.HW = (() => {
  const N = 48, PAD = 4;
  const FONTS = ['HW Naskh', 'HW Ruqaa', 'HW Scheh', 'HW Amiri', 'HW Lateef'];
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const small = mk(N, N), sctx = small.getContext('2d', { willReadFrequently: true });
  const big = mk(260, 200), bctx = big.getContext('2d', { willReadFrequently: true });
  let ready = null, ASP = 0;
  const DOTS = { 'ب': [0, 1], 'ت': [2, 0], 'ث': [3, 0], 'ج': [0, 1], 'خ': [1, 0], 'ذ': [1, 0], 'ز': [1, 0], 'ش': [3, 0], 'ض': [1, 0], 'ظ': [1, 0], 'غ': [1, 0], 'ف': [1, 0], 'ق': [2, 0], 'ن': [1, 0], 'ي': [0, 2] };
  function load() {
    if (!ready) ready = Promise.all(FONTS.map(f => document.fonts.load(`80px "${f}"`, 'بسم').catch(() => {}))).then(() => document.fonts.ready);
    return ready;
  }
  function grid() { const d = sctx.getImageData(0, 0, N, N).data, g = new Uint8Array(N * N); for (let i = 0; i < N * N; i++) g[i] = d[i * 4 + 3] > 90 ? 1 : 0; return g; }
  /* amincissement Zhang-Suen */
  function thin(g) {
    g = g.slice(); const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? 0 : g[y * N + x]; let ch = true;
    while (ch) { ch = false;
      for (let pass = 0; pass < 2; pass++) { const del = [];
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (!g[y * N + x]) continue;
          const p = [at(x, y - 1), at(x + 1, y - 1), at(x + 1, y), at(x + 1, y + 1), at(x, y + 1), at(x - 1, y + 1), at(x - 1, y), at(x - 1, y - 1)];
          const b = p.reduce((a, v) => a + v, 0); if (b < 2 || b > 6) continue;
          let a = 0; for (let i = 0; i < 8; i++) if (!p[i] && p[(i + 1) % 8]) a++; if (a !== 1) continue;
          if (pass === 0 ? (p[0] * p[2] * p[4] || p[2] * p[4] * p[6]) : (p[0] * p[2] * p[6] || p[0] * p[4] * p[6])) continue;
          del.push(y * N + x); }
        if (del.length) { ch = true; del.forEach(i => g[i] = 0); } } }
    return g;
  }
  function dt(g) { const INF = 1e4, d = new Float32Array(N * N); for (let i = 0; i < N * N; i++) d[i] = g[i] ? 0 : INF;
    const f = (x, y) => d[y * N + x];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = f(x, y); if (x) v = Math.min(v, f(x - 1, y) + 1); if (y) { v = Math.min(v, f(x, y - 1) + 1); if (x) v = Math.min(v, f(x - 1, y - 1) + 1.4); if (x < N - 1) v = Math.min(v, f(x + 1, y - 1) + 1.4); } d[y * N + x] = v; }
    for (let y = N - 1; y >= 0; y--) for (let x = N - 1; x >= 0; x--) { let v = f(x, y); if (x < N - 1) v = Math.min(v, f(x + 1, y) + 1); if (y < N - 1) { v = Math.min(v, f(x, y + 1) + 1); if (x < N - 1) v = Math.min(v, f(x + 1, y + 1) + 1.4); if (x) v = Math.min(v, f(x - 1, y + 1) + 1.4); } d[y * N + x] = v; }
    return d; }
  function label(g) { const lab = new Int32Array(N * N), sizes = [0]; let n = 0;
    for (let i = 0; i < N * N; i++) { if (!g[i] || lab[i]) continue; n++; let st = [i], sz = 0; lab[i] = n;
      while (st.length) { const j = st.pop(); sz++; const x = j % N, y = (j / N) | 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= N || Y >= N) continue; const k = Y * N + X; if (g[k] && !lab[k]) { lab[k] = n; st.push(k); } } }
      sizes.push(sz); }
    return { lab, sizes, n }; }
  /* corps de la lettre (gros morceaux) et points (petits morceaux) séparés */
  function feat(g) {
    const L = label(g), mx = Math.max(0, ...L.sizes), body = new Uint8Array(N * N), dots = new Uint8Array(N * N); let nd = 0;
    const isBody = L.sizes.map(sz => sz >= 0.3 * mx);
    for (let k = 1; k <= L.n; k++) if (!isBody[k]) nd++;
    for (let i = 0; i < N * N; i++) if (g[i]) (isBody[L.lab[i]] ? body : dots)[i] = 1;
    const s = thin(body), pts = [], dp = []; for (let i = 0; i < N * N; i++) { if (s[i]) pts.push(i); if (dots[i]) dp.push(i); }
    return { pts, d: dt(s), dp, dd: dt(dots), nd };
  }
  /* place une zone (x,y,w,h) d'une image dans la grille en gardant les proportions */
  function fit(w, h) { const k = (N - 2 * PAD) / Math.max(w, h, 1); return { k, ox: (N - w * k) / 2, oy: (N - h * k) / 2 }; }
  function fromText(text, font) {
    bctx.clearRect(0, 0, big.width, big.height); bctx.fillStyle = '#000'; bctx.font = `110px "${font}"`; bctx.textAlign = 'center'; bctx.textBaseline = 'middle'; bctx.direction = 'rtl';
    bctx.fillText(text, big.width / 2, big.height / 2);
    const d = bctx.getImageData(0, 0, big.width, big.height).data; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (let y = 0; y < big.height; y++) for (let x = 0; x < big.width; x++) if (d[(y * big.width + x) * 4 + 3] > 120) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null; const w = x1 - x0 + 1, h = y1 - y0 + 1, f = fit(w, h); ASP = Math.log(w / h);
    sctx.clearRect(0, 0, N, N); sctx.imageSmoothingEnabled = true; sctx.drawImage(big, x0, y0, w, h, f.ox, f.oy, w * f.k, h * f.k);
    const F = feat(grid()); F.asp = ASP; return F;
  }
  function fromStrokes(strokes) {
    const all = strokes.flat(); if (!all.length) return null;
    let x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0])), y0 = Math.min(...all.map(p => p[1])), y1 = Math.max(...all.map(p => p[1]));
    const size = Math.max(x1 - x0, y1 - y0, 1), f = fit(x1 - x0 + 1, y1 - y0 + 1); sctx.clearRect(0, 0, N, N); sctx.strokeStyle = sctx.fillStyle = '#000'; sctx.lineWidth = 2.6; sctx.lineCap = sctx.lineJoin = 'round';
    const P = p => [f.ox + (p[0] - x0) * f.k, f.oy + (p[1] - y0) * f.k];
    for (const s of strokes) { const q = s.map(P);
      const len = q.reduce((a, p, i) => i ? a + Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]) : 0, 0);
      if (len < 2.5) { const m = q[Math.floor(q.length / 2)]; sctx.beginPath(); sctx.arc(m[0], m[1], 1.8, 0, 7); sctx.fill(); continue; }
      sctx.beginPath(); sctx.moveTo(...q[0]); q.slice(1).forEach(p => sctx.lineTo(...p)); sctx.stroke(); }
    const F = feat(grid()); F.asp = Math.log((x1 - x0 + 1) / (y1 - y0 + 1));
    /* points estimés : petits traits (un tapotement = 1 point, un petit tiret = 2, un petit chapeau = 3), au-dessus ou au-dessous du corps */
    const info = strokes.map(st => { const xs = st.map(p => p[0]), ys = st.map(p => p[1]); const ext = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
      const len = st.reduce((a, p, i) => i ? a + Math.hypot(p[0] - st[i - 1][0], p[1] - st[i - 1][1]) : 0, 0); return { ext, len, cy: (Math.max(...ys) + Math.min(...ys)) / 2, ys }; });
    const body = info.filter(x => x.ext >= 0.22 * size), dotsS = info.filter(x => x.ext < 0.22 * size);
    if (body.length) { const by0 = Math.min(...body.flatMap(x => x.ys)), by1 = Math.max(...body.flatMap(x => x.ys)), mid = (by0 + by1) / 2;
      F.dots = { a: 0, b: 0 }; for (const d of dotsS) { const n = d.len < 0.06 * size ? 1 : d.len < 0.16 * size ? 2 : 3; if (d.cy < mid) F.dots.a += n; else F.dots.b += n; } }
    return F;
  }
  const cache = {};
  function tpl(text) { if (!cache[text]) cache[text] = FONTS.map(f => fromText(text, f)).filter(Boolean); return cache[text]; }
  const cham = (A, dB, B, dA, cap) => { if (!A.length || !B.length) return 99; let s1 = 0; for (const i of A) s1 += Math.min(dB[i], cap); let s2 = 0; for (const i of B) s2 += Math.min(dA[i], cap); return s1 / A.length + s2 / B.length; };
  function dist(u, m) {
    const body = cham(u.pts, m.d, m.pts, u.d, 8);
    let dots = 0; if (u.dots) return body + 0.15 * (u.dp.length && m.dp.length ? cham(u.dp, m.dd, m.dp, u.dd, 12) : 0);
    if (u.dp.length || m.dp.length) dots = (!u.dp.length || !m.dp.length) ? 6 : cham(u.dp, m.dd, m.dp, u.dd, 12);
    return body + W.dot * dots;
  }
  const W = { dot: 0.6, asp: 0.8, cnt: 3 };
  function rank(u, cands) {
    return cands.map(t => { let best = 99; for (const m of tpl(t)) best = Math.min(best, dist(u, m) + W.asp * Math.abs((u.asp || 0) - (m.asp || 0)));
      if (u.dots && t.length === 1) { const e = DOTS[t] || [0, 0]; if (t !== 'ج' || u.dots.a) best += W.cnt * (Math.abs(u.dots.a - e[0]) + Math.abs(u.dots.b - e[1])); else best += W.cnt * Math.abs(u.dots.b - 1) * 0.6; }
      return { t, s: best }; }).sort((a, b) => a.s - b.s);
  }
  const strip = s => s.replace(/[\u064B-\u065F\u0670\u06E1\u0640\u06DF]/g, '').replace(/[ٱ]/g, 'ا');
  return { load, fromStrokes, fromText, rank, strip, N, FONTS, W, _tpl: tpl, _cache: cache };
})();
