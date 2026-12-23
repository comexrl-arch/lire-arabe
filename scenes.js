/* Petites scènes dessinées (SVG) pour illustrer les phrases : un lieu + des personnages + des objets.
   Une scène s'écrit { bg:'cuisine', p:[['femme',x,{pose,mood,act}]], o:[['🍲',x,y,taille]] }. */
(() => {
  const SK = '#e0a77a', SKD = '#c98a5c', INK = '#3b2a20';
  const R = (x, y, w, h, f, r = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
  const C = (x, y, r, f, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
  const P = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
  const T = (s, x, y, z = 14) => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" dominant-baseline="central">${s}</text>`;

  /* ---------- personnages ---------- */
  const LOOK = {
    homme:    { top: '#3b82f6', bot: '#374151', hair: '#2b1d14', beard: 1 },
    jeune:    { top: '#0ea5e9', bot: '#334155', hair: '#2b1d14' },
    femme:    { top: '#8b5cf6', hijab: '#6d28d9', dress: 1 },
    femme2:   { top: '#14b8a6', hijab: '#0f766e', dress: 1 },
    garcon:   { top: '#f59e0b', bot: '#1e3a8a', hair: '#2b1d14', kid: 1 },
    fille:    { top: '#f472b6', hijab: '#db2777', dress: 1, kid: 1 },
    bebe:     { top: '#fde68a', bot: '#fde68a', hair: '#6b4a2f', kid: 2 },
    vieux:    { top: '#f5f5f4', bot: '#f5f5f4', hair: '#e7e5e4', beard: 2, thobe: 1, cane: 1 },
    imam:     { top: '#ffffff', bot: '#ffffff', hair: '#2b1d14', beard: 1, thobe: 1, kufi: '#fff' },
    prof:     { top: '#e5e7eb', bot: '#475569', hair: '#2b1d14', beard: 1, tie: '#b91c1c', glasses: 1 },
    profe:    { top: '#e11d48', hijab: '#9f1239', dress: 1, glasses: 1 },
    etudiant: { top: '#10b981', bot: '#1f2937', hair: '#2b1d14', bag: '#f97316' },
    etudiante:{ top: '#fb923c', hijab: '#c2410c', dress: 1, bag: '#0ea5e9' },
    medecin:  { top: '#ffffff', bot: '#1e40af', hair: '#2b1d14', coat: 1, beard: 1 },
    medecine: { top: '#ffffff', hijab: '#0284c7', dress: 1, coat: 1 },
    marchand: { top: '#f5efe0', bot: '#f5efe0', hair: '#2b1d14', beard: 1, thobe: 1, vest: '#92400e', ghutra: 1 },
    chauffeur:{ top: '#1f2937', bot: '#1f2937', hair: '#2b1d14', cap: '#111827' },
    ingenieur:{ top: '#f97316', bot: '#1e3a8a', hair: '#2b1d14', helmet: '#facc15' },
    soldat:   { top: '#4d7c0f', bot: '#3f6212', hair: '#2b1d14', helmet: '#365314' },
    directeur:{ top: '#1f2937', bot: '#1f2937', hair: '#2b1d14', tie: '#2563eb', beard: 1 },
    pauvre:   { top: '#a8a29e', bot: '#78716c', hair: '#57534e', beard: 1, patch: 1 }
  };

  function face(m, o) {
    let s = C(-3.4, -56, 1.25, INK) + C(3.4, -56, 1.25, INK);
    if (m === 'sleep') s = P('M-5 -56 h3 M2 -56 h3', 'none', `stroke="${INK}" stroke-width="1.2"`);
    if (m === 'angry') s += P('M-6 -60 l4 1.6 M6 -60 l-4 1.6', 'none', `stroke="${INK}" stroke-width="1.3"`);
    if (m === 'scared') s += P('M-6 -60.5 q2 -1.5 4 0 M2 -60.5 q2 -1.5 4 0', 'none', `stroke="${INK}" stroke-width="1"`);
    const mouth = {
      smile: P('M-3.2 -51.5 q3.2 3.2 6.4 0', 'none', `stroke="${INK}" stroke-width="1.2" stroke-linecap="round"`),
      laugh: P('M-4 -52 q4 6 8 0 z', '#9f1239'),
      sad: P('M-3 -50 q3 -2.6 6 0', 'none', `stroke="${INK}" stroke-width="1.2" stroke-linecap="round"`),
      cry: P('M-3 -50 q3 -2.6 6 0', 'none', `stroke="${INK}" stroke-width="1.2" stroke-linecap="round"`) + P('M-4 -54 q-1.4 3 0 4 q1.4 -1 0 -4z', '#38bdf8') + P('M4.5 -54 q-1.4 3 0 4 q1.4 -1 0 -4z', '#38bdf8'),
      angry: P('M-3 -50.5 h6', 'none', `stroke="${INK}" stroke-width="1.3" stroke-linecap="round"`),
      scared: C(0, -50.5, 1.8, INK),
      sick: P('M-3 -51 h6', 'none', `stroke="${INK}" stroke-width="1.2"`) + R(1, -51.6, 9, 1.4, '#e5e7eb', .6) + C(9.6, -50.9, .9, '#ef4444') + C(-5.5, -52.5, 2, '#f87171', 'opacity=".45"') + C(5.5, -52.5, 2, '#f87171', 'opacity=".45"'),
      sleep: P('M-2 -51 h4', 'none', `stroke="${INK}" stroke-width="1.1"`) + `<text x="10" y="-66" font-size="8" fill="#64748b" font-weight="700">z z</text>`,
      blush: P('M-3.2 -51.5 q3.2 3.2 6.4 0', 'none', `stroke="${INK}" stroke-width="1.2"`) + C(-5.6, -52.5, 2.3, '#ef4444', 'opacity=".55"') + C(5.6, -52.5, 2.3, '#ef4444', 'opacity=".55"'),
      neutral: P('M-2.2 -51 h4.4', 'none', `stroke="${INK}" stroke-width="1.2" stroke-linecap="round"`)
    };
    s += mouth[m] || mouth.smile;
    if (o.glasses) s += `<g fill="none" stroke="${INK}" stroke-width=".9">${C(-3.4, -56, 2.6, 'none')}${C(3.4, -56, 2.6, 'none')}<path d="M-.8 -56 h1.6"/></g>`;
    return s;
  }

  function person(kind, x, y, opt = {}) {
    const L = LOOK[kind] || LOOK.homme, pose = opt.pose || 'stand', act = opt.act || '', mood = opt.mood || 'smile';
    const sc = (opt.s || 1) * (L.kid === 2 ? .55 : L.kid ? .74 : 1);
    const top = opt.top || L.top, bot = L.dress ? top : (opt.bot || L.bot);
    let legs = '', body = '', arms = '', head = '', extra = '', extra2 = '', seat = '', dy = 0;
    if (pose === 'sujud') {
      const hd = L.kufi ? P('M12 -12 a8 8 0 0 1 14 -4 z', L.kufi) : L.hijab ? C(20, -9, 9.5, L.hijab) : P('M12 -12 a8 8 0 0 1 14 -4 z', L.hair);
      return `<g transform="translate(${x} ${y}) scale(${opt.flip ? -sc : sc} ${sc})">${R(-34, -6, 22, 6, bot, 3)}${R(-38, -3, 6, 3, '#1f2937', 1.5)}<path d="M-16 -30 L-22 -5" stroke="${bot}" stroke-width="11" stroke-linecap="round"/><path d="M-15 -29 L8 -14" stroke="${top}" stroke-width="15" stroke-linecap="round"/><path d="M6 -16 L18 -2" stroke="${L.coat ? '#fff' : top}" stroke-width="5" stroke-linecap="round"/>${C(19, -2, 3, SK)}${hd}${C(20, -8, 7.5, SK)}</g>`;
    }
    if (pose === 'sit') {
      dy = 10;
      if (opt.seat !== 0) seat = R(-12, -5, 4, 5, '#78350f') + R(-12, -32, 4, 28, '#92400e', 1.5) + R(-12, -6, 26, 3.4, '#b45309', 1.5) + R(10, -5, 3.4, 5, '#78350f');
      legs = R(-7, -16, 21, 8, bot, 3) + R(8, -12, 6, 12, bot, 2.5) + R(7, -2, 9, 3, '#1f2937', 1.5);
    } else if (pose === 'walk') {
      legs = `<g transform="rotate(14 -3 -21)">${R(-7, -22, 6, 22, bot, 2.5)}${R(-8, -2, 8, 3, '#1f2937', 1.5)}</g><g transform="rotate(-14 3 -21)">${R(1, -22, 6, 22, bot, 2.5)}${R(1, -2, 8, 3, '#1f2937', 1.5)}</g>`;
    } else if (pose === 'fall') {
      legs = `<g transform="rotate(35 0 -21)">${R(-7, -22, 6, 22, bot, 2.5)}${R(1, -22, 6, 22, bot, 2.5)}</g>`;
    } else {
      legs = L.dress || L.thobe ? R(-7, -4, 6, 4, '#1f2937', 1.5) + R(1, -4, 6, 4, '#1f2937', 1.5) : R(-7, -22, 6, 22, bot, 2.5) + R(1, -22, 6, 22, bot, 2.5) + R(-8, -3, 8, 3, '#1f2937', 1.5) + R(0, -3, 8, 3, '#1f2937', 1.5);
    }
    const long = L.dress || L.thobe;
    if (long && pose !== 'sit') body = P('M-11 -44 q11 -5 22 0 l4 41 q-15 3 -30 0 z', top, L.thobe ? 'stroke="#d6d3d1" stroke-width=".8"' : '');
    else body = R(-11, -46, 22, 28, top, 7, top === '#ffffff' || top === '#f5f5f4' ? 'stroke="#d6d3d1" stroke-width=".8"' : '');
    if (L.coat) body += P('M-11 -44 l4 0 l7 12 l7 -12 l4 0 l1 26 l-24 0 z', '#ffffff', 'stroke="#cbd5e1" stroke-width=".8"') + P('M-3 -36 q-6 8 0 12', 'none', 'stroke="#475569" stroke-width="1.2"') + C(-3, -24, 1.6, '#475569');
    if (L.tie) body += P('M-1.5 -44 h3 l1 12 l-2.5 3 l-2.5 -3 z', L.tie);
    if (L.vest) body += P('M-11 -44 l6 0 l-1 26 l-5 0 z M11 -44 l-6 0 l1 26 l5 0 z', L.vest);
    if (L.patch) body += R(3, -34, 5, 5, '#78716c', 1);
    if (L.bag) extra += R(-15, -44, 5, 20, L.bag, 2);
    // bras
    const sleeve = L.coat ? '#ffffff' : top;
    if (act === 'dua' || act === 'up') {
      arms = R(-15, -46, 5, 13, sleeve, 2.5) + R(10, -46, 5, 13, sleeve, 2.5) + C(-12.5, -48, 3.2, SK) + C(12.5, -48, 3.2, SK);
    } else if (act === 'hold' || act === 'read' || act === 'give' || act === 'eat' || act === 'drink' || act === 'write' || act === 'point') {
      const hx = act === 'give' || act === 'point' ? 20 : 9, hy = act === 'drink' || act === 'eat' ? -50 : act === 'point' ? -40 : -30;
      arms = R(-15, -44, 5, 20, sleeve, 2.5) + C(-12.5, -23, 3.2, SK) + `<path d="M12 -42 L${hx} ${hy}" stroke="${sleeve}" stroke-width="5.5" stroke-linecap="round"/>` + C(hx, hy, 3.2, SK);
      if (act === 'read') extra += P(`M${hx - 9} ${hy - 4} l9 2 l9 -2 v10 l-9 2 l-9 -2 z`, '#15803d') + P(`M${hx - 8} ${hy - 3} l8 2 l8 -2 v8 l-8 2 l-8 -2 z`, '#fef9c3') + P(`M${hx} ${hy - 2} v10`, 'none', 'stroke="#a16207" stroke-width=".6"');
      if (opt.prop && OBJ[opt.prop]) extra2 = OBJ[opt.prop](hx, hy + (opt.prop === 'verre' || opt.prop === 'tasse' ? 5 : opt.prop === 'rose' ? 6 : 2), opt.pc);
      if (act === 'write') extra += R(hx - 2, hy - 7, 1.6, 9, '#f59e0b', .5, `transform="rotate(30 ${hx} ${hy})"`);
    } else if (pose === 'walk') {
      arms = `<g transform="rotate(-20 -12 -42)">${R(-15, -44, 5, 20, sleeve, 2.5)}${C(-12.5, -23, 3.2, SK)}</g><g transform="rotate(20 12 -42)">${R(10, -44, 5, 20, sleeve, 2.5)}${C(12.5, -23, 3.2, SK)}</g>`;
    } else {
      arms = R(-15, -44, 5, 20, sleeve, 2.5) + R(10, -44, 5, 20, sleeve, 2.5) + C(-12.5, -23, 3.2, SK) + C(12.5, -23, 3.2, SK);
    }
    if (L.cane && pose !== 'sit') extra += P('M17 -24 v24', 'none', 'stroke="#78350f" stroke-width="2"') + P('M13 -24 q4 -4 4 0', 'none', 'stroke="#78350f" stroke-width="2"');
    // tête
    head = R(-3, -48, 6, 4, SKD, 1);
    if (L.hijab) {
      head += P('M-13 -55 a13 13 0 0 1 26 0 l2 12 q-15 4 -30 0 z', L.hijab) + C(0, -55, 8.6, SK) + face(mood, L);
    } else {
      head += C(-10, -55, 2.4, SK) + C(10, -55, 2.4, SK) + C(0, -55, 10, SK);
      if (L.beard === 2) head += P('M-9.5 -55 q0 14 9.5 15 q9.5 -1 9.5 -15 q-3 5 -9.5 5 q-6.5 0 -9.5 -5z', L.hair);
      else if (L.beard) head += P('M-9.5 -55 q0 12 9.5 13 q9.5 -1 9.5 -13 q-2 4 -9.5 4.5 q-7.5 -.5 -9.5 -4.5z', L.hair);
      if (L.kufi) head += P('M-10 -58 a10 9 0 0 1 20 0 z', L.kufi, 'stroke="#e5e7eb" stroke-width=".8"');
      else if (L.ghutra) head += P('M-12.5 -57 a12.5 11 0 0 1 25 0 l1 12 l-3 0 l-1 -10 h-18 l-1 10 l-3 0 z', '#fff', 'stroke="#e5e7eb" stroke-width=".8"') + R(-11, -63, 22, 2.6, '#111827', 1.3);
      else if (L.cap) head += P('M-10 -58 a10 9 0 0 1 20 0 z', L.cap) + R(-2, -59.6, 16, 2.6, L.cap, 1.3);
      else if (L.helmet) head += P('M-11 -57 a11 10 0 0 1 22 0 z', L.helmet) + R(-13, -58, 26, 2.6, L.helmet, 1.3);
      else head += P('M-10 -56 q0 -11 10 -11 q10 0 10 11 q-3 -5.5 -10 -6 q-7 .5 -10 6z', L.hair);
      head += face(mood, L);
    }
    return `<g transform="translate(${x} ${y}) scale(${opt.flip ? -sc : sc} ${sc})">${seat}${legs}<g transform="translate(0 ${dy})">${extra}${body}${arms}${head}${extra2}</g></g>`;
  }

  /* ---------- objets dessinés ---------- */
  const OBJ = {
    table: (x, y) => R(x - 22, y - 16, 44, 4, '#a16207', 1.5) + R(x - 19, y - 12, 3, 12, '#854d0e') + R(x + 16, y - 12, 3, 12, '#854d0e'),
    chaise: (x, y) => R(x - 7, y - 30, 3, 30, '#92400e', 1) + R(x - 7, y - 13, 15, 3, '#b45309', 1) + R(x + 5, y - 13, 3, 13, '#92400e'),
    bureau: (x, y) => R(x - 26, y - 24, 52, 5, '#92400e', 1.5) + R(x - 24, y - 19, 14, 19, '#a16207', 1) + R(x + 20, y - 19, 3, 19, '#854d0e'),
    lit: (x, y) => R(x - 30, y - 18, 60, 10, '#1d4ed8', 2) + R(x - 30, y - 8, 4, 8, '#78350f') + R(x + 26, y - 8, 4, 8, '#78350f') + R(x - 34, y - 32, 5, 32, '#78350f', 1.5) + R(x - 28, y - 23, 15, 7, '#f8fafc', 3) + R(x - 12, y - 20, 42, 6, '#60a5fa', 2),
    porte: (x, y, open) => R(x - 13, y - 50, 26, 50, '#78350f', 1) + (open ? R(x - 11, y - 48, 22, 48, '#fef9c3') + R(x - 11, y - 10, 22, 10, '#86efac') + P(`M${x + 11} ${y - 48} l9 -3 v54 l-9 -3 z`, '#b45309') + C(x + 18, y - 24, 1.4, '#fbbf24') : R(x - 11, y - 48, 22, 48, '#b45309', 1) + R(x - 8, y - 44, 16, 18, '#92400e', 1) + R(x - 8, y - 22, 16, 18, '#92400e', 1) + C(x + 7, y - 25, 1.6, '#fbbf24')),
    fenetre: (x, y, open) => R(x - 16, y - 16, 32, 32, '#f5f5f4', 2) + R(x - 13, y - 13, 26, 26, open ? '#7dd3fc' : '#bae6fd') + (open ? '' : P(`M${x} ${y - 13} v26 M${x - 13} ${y} h26`, 'none', 'stroke="#f5f5f4" stroke-width="2.5"')) + (open ? R(x - 22, y - 14, 7, 28, '#e7e5e4', 1) + R(x + 15, y - 14, 7, 28, '#e7e5e4', 1) : R(x - 13, y - 13, 26, 6, '#d6d3d1')),
    tableau: (x, y) => R(x - 34, y - 22, 68, 40, '#92400e', 2) + R(x - 31, y - 19, 62, 34, '#14532d', 1) + `<text x="${x}" y="${y - 2}" font-size="13" fill="#f0fdf4" text-anchor="middle" font-family="HW Naskh, serif" direction="rtl">اَلدَّرْسُ</text>` + R(x - 20, y + 15, 10, 2, '#f5f5f4'),
    voiture: (x, y, c = '#dc2626') => P(`M${x - 28} ${y - 8} v-10 q0 -4 4 -5 l8 -2 l8 -9 h20 l10 10 l6 1 q4 1 4 5 v10 z`, c) + P(`M${x - 13} ${y - 25} l6 -7 h9 v8 z M${x + 4} ${y - 32} h9 l7 8 h-16 z`, '#bfdbfe') + C(x - 15, y - 7, 6, '#1f2937') + C(x + 16, y - 7, 6, '#1f2937') + C(x - 15, y - 7, 2.5, '#9ca3af') + C(x + 16, y - 7, 2.5, '#9ca3af'),
    arbre: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-4, -30, 8, 30, '#78350f', 2)}${C(0, -42, 17, '#16a34a')}${C(-11, -33, 11, '#15803d')}${C(11, -33, 11, '#22c55e')}</g>`,
    fruitier: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-4, -30, 8, 30, '#78350f', 2)}${C(0, -42, 17, '#16a34a')}${C(-11, -33, 11, '#15803d')}${C(11, -33, 11, '#22c55e')}${C(-7, -44, 2.8, '#dc2626')}${C(6, -36, 2.8, '#dc2626')}${C(-12, -30, 2.8, '#dc2626')}${C(9, -48, 2.8, '#dc2626')}</g>`,
    fleurs: (x, y) => [0, 9, 18].map(d => P(`M${x + d} ${y} v-9`, 'none', 'stroke="#16a34a" stroke-width="1.5"') + C(x + d, y - 11, 3.2, ['#f43f5e', '#facc15', '#a855f7'][d / 9])).join(''),
    tapis: (x, y, w = 60) => R(x - w / 2, y - 3, w, 6, '#b91c1c', 1) + R(x - w / 2 + 3, y - 1.5, w - 6, 3, '#fbbf24', .5, 'opacity=".6"'),
    puits: (x, y) => R(x - 16, y - 18, 32, 18, '#a8a29e', 2) + R(x - 16, y - 18, 32, 4, '#78716c', 1) + R(x - 14, y - 42, 3, 24, '#78350f') + R(x + 11, y - 42, 3, 24, '#78350f') + P(`M${x - 18} ${y - 42} l18 -8 l18 8 z`, '#b45309') + P(`M${x} ${y - 40} v14`, 'none', 'stroke="#57534e" stroke-width="1"') + R(x - 4, y - 28, 8, 7, '#78350f', 1),
    serpent: (x, y) => P(`M${x - 22} ${y - 3} q6 -10 12 0 t12 0 t12 0 q4 -8 9 -6`, 'none', 'stroke="#16a34a" stroke-width="5" stroke-linecap="round"') + C(x + 23, y - 9, 4, '#15803d') + C(x + 24, y - 10, .9, '#111'),
    montre: (x, y) => R(x - 2.5, y - 9, 5, 18, '#78350f', 1.5) + C(x, y, 5, '#fbbf24') + C(x, y, 3.8, '#fff') + P(`M${x} ${y} v-2.6 M${x} ${y} h2`, 'none', 'stroke="#111" stroke-width=".7"'),
    stylo: (x, y, c = '#2563eb') => R(x - 11, y - 1.6, 20, 3.2, c, 1.4) + P(`M${x + 9} ${y - 1.6} l4 1.6 l-4 1.6 z`, '#fcd34d'),
    livre: (x, y, c = '#2563eb') => R(x - 10, y - 4, 20, 4, '#f5f5f4', .5) + R(x - 11, y - 7, 22, 4, c, 1),
    coran: (x, y) => R(x - 9, y - 4, 18, 4, '#e7e5e4', .5) + R(x - 10, y - 8, 20, 5, '#15803d', 1) + R(x - 4, y - 7, 8, 3, '#fbbf24', .8),
    verre: (x, y, c = '#bae6fd') => P(`M${x - 4} ${y - 12} h8 l-1 12 h-6 z`, c, 'stroke="#94a3b8" stroke-width=".8"'),
    tasse: (x, y, c = '#78350f') => R(x - 5, y - 9, 10, 9, '#f5f5f4', 2, 'stroke="#d6d3d1" stroke-width=".6"') + R(x - 4, y - 8, 8, 2, c) + P(`M${x + 5} ${y - 7} q4 1 0 5`, 'none', 'stroke="#d6d3d1" stroke-width="1.4"') + P(`M${x - 2} ${y - 13} q2 -2 0 -4 M${x + 2} ${y - 13} q2 -2 0 -4`, 'none', 'stroke="#cbd5e1" stroke-width=".8"'),
    sac: (x, y, c = '#be123c') => R(x - 10, y - 14, 20, 14, c, 3) + P(`M${x - 5} ${y - 14} q5 -9 10 0`, 'none', `stroke="${c}" stroke-width="1.8"`),
    marmite: (x, y) => R(x - 10, y - 10, 20, 10, '#475569', 2) + R(x - 13, y - 9, 3, 2, '#334155') + R(x + 10, y - 9, 3, 2, '#334155') + P(`M${x - 4} ${y - 14} q2 -3 0 -6 M${x + 3} ${y - 14} q2 -3 0 -6`, 'none', 'stroke="#cbd5e1" stroke-width="1"'),
    assiette: (x, y) => P(`M${x - 11} ${y - 2} h22 q-2 4 -11 4 q-9 0 -11 -4 z`, '#f8fafc', 'stroke="#cbd5e1" stroke-width=".6"') + C(x - 3, y - 4, 3, '#f59e0b') + C(x + 3, y - 4, 2.6, '#16a34a'),
    lettre: (x, y) => R(x - 10, y - 7, 20, 14, '#fef3c7', 1, 'stroke="#d97706" stroke-width=".8"') + P(`M${x - 10} ${y - 7} l10 7 l10 -7`, 'none', 'stroke="#d97706" stroke-width=".8"'),
    argent: (x, y) => R(x - 12, y - 8, 24, 12, '#16a34a', 1.5) + R(x - 10, y - 6, 20, 8, '#22c55e', 1) + C(x, y - 2, 3, '#15803d') + R(x - 9, y - 3, 22, 12, '#15803d', 1.5, 'opacity=".9"') + C(x + 2, y + 3, 3, '#22c55e'),
    pain: (x, y) => P(`M${x - 11} ${y} q0 -9 11 -9 q11 0 11 9 z`, '#d97706') + P(`M${x - 5} ${y - 6} l2 3 M${x} ${y - 7} l2 3 M${x + 5} ${y - 6} l2 3`, 'none', 'stroke="#92400e" stroke-width="1"'),
    rose: (x, y) => P(`M${x} ${y} v-16`, 'none', 'stroke="#16a34a" stroke-width="1.6"') + P(`M${x} ${y - 8} q-6 -2 -7 -6 q5 0 7 4`, '#22c55e') + C(x, y - 19, 5.5, '#e11d48') + C(x - 1, y - 20, 3, '#be123c'),
    cle: (x, y) => C(x - 7, y, 4.5, 'none', 'stroke="#ca8a04" stroke-width="2.4"') + R(x - 3, y - 1.2, 14, 2.6, '#ca8a04', 1) + R(x + 6, y, 2.4, 4.5, '#ca8a04') + R(x + 9.5, y, 2.4, 3.5, '#ca8a04'),
    balle: (x, y) => C(x, y - 6, 6, '#fff', 'stroke="#111" stroke-width=".8"') + P(`M${x - 2} ${y - 9} l4 0 l1.5 3.5 l-3.5 2.5 l-3.5 -2.5 z`, '#111'),
    chien: (x, y) => R(x - 9, y - 12, 18, 7, '#b45309', 3) + R(x - 8, y - 7, 3, 7, '#92400e') + R(x + 5, y - 7, 3, 7, '#92400e') + C(x + 11, y - 14, 5, '#b45309') + R(x + 13, y - 14, 6, 4, '#d97706', 1.5) + R(x + 7, y - 19, 3.5, 7, '#78350f', 1.5) + C(x + 12.5, y - 15.5, .9, '#111827') + C(x + 19, y - 13, 1.1, '#111827') + P(`M${x - 9} ${y - 10} q-6 -2 -5 -8`, 'none', 'stroke="#b45309" stroke-width="2.4" stroke-linecap="round"'),
    valise: (x, y) => R(x - 10, y - 20, 20, 20, '#7c3aed', 3) + R(x - 4, y - 24, 8, 4, 'none', 1.5, 'stroke="#4c1d95" stroke-width="1.6"') + R(x - 10, y - 12, 20, 2, '#5b21b6'),
    frigo: (x, y) => R(x - 12, y - 56, 24, 56, '#e2e8f0', 3, 'stroke="#94a3b8" stroke-width=".8"') + P(`M${x - 12} ${y - 36} h24`, 'none', 'stroke="#94a3b8" stroke-width=".8"') + R(x + 7, y - 50, 2, 8, '#64748b', 1) + R(x + 7, y - 30, 2, 10, '#64748b', 1),
    lavelinge: (x, y) => R(x - 13, y - 30, 26, 30, '#f1f5f9', 3, 'stroke="#94a3b8" stroke-width=".8"') + C(x, y - 13, 8.5, '#94a3b8') + C(x, y - 13, 6.5, '#7dd3fc') + R(x - 10, y - 27, 9, 3, '#cbd5e1', 1),
    balance: (x, y) => R(x - 1.5, y - 30, 3, 30, '#a16207') + R(x - 10, y - 2, 20, 3, '#a16207', 1) + R(x - 22, y - 30, 44, 2.4, '#a16207', 1) + P(`M${x - 20} ${y - 28} l-5 10 h10 z M${x + 20} ${y - 28} l-5 10 h10 z`, 'none', 'stroke="#ca8a04" stroke-width=".8"') + P(`M${x - 27} ${y - 18} h14 q-7 5 -14 0 z M${x + 13} ${y - 18} h14 q-7 5 -14 0 z`, '#eab308'),
    balai: (x, y) => R(x - 1.2, y - 44, 2.4, 34, '#b45309', 1) + P(`M${x - 8} ${y} l3 -12 h10 l3 12 z`, '#facc15') + P(`M${x - 5} ${y} v-8 M${x} ${y} v-9 M${x + 5} ${y} v-8`, 'none', 'stroke="#ca8a04" stroke-width=".8"'),
    scie: (x, y) => P(`M${x - 20} ${y} l34 -10 v8 l-34 6 z`, '#cbd5e1', 'stroke="#64748b" stroke-width=".8"') + P(Array.from({ length: 9 }, (_, i) => `M${x - 18 + i * 3.8} ${y + 4 - i * .7} l1.9 2.6 l1.9 -2.6`).join(' '), 'none', 'stroke="#64748b" stroke-width=".8"') + R(x + 12, y - 14, 10, 12, '#b45309', 3),
    cuillere: (x, y) => `<ellipse cx="${x - 10}" cy="${y}" rx="6" ry="4" fill="#cbd5e1" stroke="#94a3b8" stroke-width=".6"/>` + R(x - 5, y - 1.2, 20, 2.4, '#cbd5e1', 1),
    feu: (x, y) => R(x - 12, y - 6, 24, 6, '#f8fafc', 1, 'stroke="#cbd5e1" stroke-width=".6"'),
    idole: (x, y) => R(x - 6, y - 26, 12, 26, '#a8a29e', 2) + C(x, y - 30, 6, '#a8a29e') + P(`M${x - 4} ${y - 18} l3 4 l-2 3 M${x + 2} ${y - 10} l3 3`, 'none', 'stroke="#57534e" stroke-width="1"'),
    debris: (x, y) => P(`M${x - 12} ${y} l4 -6 l4 6z M${x} ${y} l3 -8 l5 8z M${x + 9} ${y} l3 -4 l3 4z`, '#a8a29e'),
    eclats: (x, y) => P(`M${x - 12} ${y} l3 -5 l3 5z M${x - 2} ${y} l2 -7 l4 7z M${x + 8} ${y} l3 -4 l2 4z M${x - 7} ${y - 9} l2 -2 l1 3z M${x + 5} ${y - 11} l3 -1 l-1 3z`, '#bae6fd', 'stroke="#7dd3fc" stroke-width=".6"'),
    pluie: (x, y, w = 160) => Array.from({ length: 22 }, (_, i) => P(`M${(i * 37) % w} ${10 + ((i * 23) % 70)} l-2 7`, 'none', 'stroke="#60a5fa" stroke-width="1.4" stroke-linecap="round"')).join(''),
    nuage: (x, y, c = '#fff') => C(x - 10, y, 8, c) + C(x, y - 5, 10, c) + C(x + 11, y, 8, c) + R(x - 18, y, 36, 8, c, 4),
    train: (x, y) => R(x - 34, y - 26, 68, 22, '#dc2626', 5) + [0, 1, 2, 3].map(i => R(x - 28 + i * 15, y - 21, 10, 8, '#bfdbfe', 1.5)).join('') + R(x - 34, y - 8, 68, 3, '#7f1d1d') + C(x - 22, y - 3, 3.5, '#1f2937') + C(x + 22, y - 3, 3.5, '#1f2937') + R(x - 60, y - 1, 120, 2, '#57534e'),
    avion: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(-12)">${P('M-24 0 q0 -5 6 -5 h30 q8 0 12 5 q-4 5 -12 5 h-30 q-6 0 -6 -5z', '#f8fafc', 'stroke="#94a3b8" stroke-width=".8"')}${P('M-4 -4 l-10 -14 h6 l14 14z M-4 4 l-10 14 h6 l14 -14z', '#3b82f6')}${P('M-24 -1 l-5 -10 h5 l6 8z', '#3b82f6')}</g>`,
    lune: (x, y, r = 10) => C(x, y, r, '#fde68a') + C(x + r * .45, y - r * .25, r * .85, 'var(--nuit,#1e293b)'),
    soleil: (x, y, r = 11) => C(x, y, r + 5, '#fde047', 'opacity=".35"') + C(x, y, r, '#facc15'),
    etoile: (x, y, r = 3, c = '#fde68a') => P(`M${x} ${y - r} L${x + r * .3} ${y - r * .3} L${x + r} ${y} L${x + r * .3} ${y + r * .3} L${x} ${y + r} L${x - r * .3} ${y + r * .3} L${x - r} ${y} L${x - r * .3} ${y - r * .3}Z`, c),
    feuilles: (x, y) => P(`M${x - 8} ${y} q-6 -10 2 -16 q6 8 -2 16z M${x + 6} ${y} q-6 -10 2 -16 q6 8 -2 16z`, '#16a34a'),
    stetho: (x, y) => '',
    drapeau: (x, y) => R(x, y - 40, 2, 40, '#57534e') + P(`M${x + 2} ${y - 40} h20 l-4 6 l4 6 h-20 z`, '#fff', 'stroke="#cbd5e1" stroke-width=".6"'),
    terrain: (x, y) => R(x - 70, y - 22, 140, 22, '#22c55e') + P(`M${x} ${y - 22} v22 M${x - 70} ${y - 11} h140`, 'none', 'stroke="#f0fdf4" stroke-width="1" opacity=".7"') + C(x, y - 11, 6, 'none', 'stroke="#f0fdf4" stroke-width="1" opacity=".7"') + R(x - 70, y - 16, 6, 10, 'none', 0, 'stroke="#fff" stroke-width="1.2"') + R(x + 64, y - 16, 6, 10, 'none', 0, 'stroke="#fff" stroke-width="1.2"')
  };

  /* ---------- lieux ---------- */
  const SKYD = '#bae6fd';
  const sky = (c1 = '#bfdbfe', c2 = '#e0f2fe') => `<defs><linearGradient id="SKYG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>` + R(0, 0, 160, 120, 'url(#SKYG)');
  const ground = (c = '#86efac', y = 98) => R(0, y, 160, 120 - y, c);
  const room = (wall = '#fef3c7', floor = '#d6a46c') => R(0, 0, 160, 120, wall) + R(0, 98, 160, 22, floor) + R(0, 96, 160, 3, '#b45309', 0, 'opacity=".35"');
  const house = (x, y, s = 1, c = '#fde68a', roof = '#b91c1c') => `<g transform="translate(${x} ${y}) scale(${s})">${R(-26, -38, 52, 38, c, 1)}${P('M-32 -36 L0 -60 L32 -36 z', roof)}${R(-7, -22, 14, 22, '#92400e', 1)}${R(-21, -30, 10, 10, '#7dd3fc', 1)}${R(11, -30, 10, 10, '#7dd3fc', 1)}</g>`;
  const mosque = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-34, -34, 68, 34, '#f8fafc', 1, 'stroke="#cbd5e1" stroke-width=".8"')}${P('M-18 -34 a18 18 0 0 1 36 0 z', '#16a34a')}${R(-1, -60, 2, 9, '#ca8a04')}${OBJ.lune(0, -61, 3)}${R(36, -62, 9, 62, '#f8fafc', 1, 'stroke="#cbd5e1" stroke-width=".8"')}${P('M35 -62 l5.5 -10 l5.5 10z', '#16a34a')}${R(35, -46, 11, 3, '#cbd5e1')}${P('M-7 0 v-12 a7 7 0 0 1 14 0 v12z', '#92400e')}${P('M-26 -10 v-8 a4 4 0 0 1 8 0 v8z M18 -10 v-8 a4 4 0 0 1 8 0 v8z', '#7dd3fc')}</g>`;
  const BG = {
    vide: () => R(0, 0, 160, 120, '#f1f5f9') + R(0, 98, 160, 22, '#e2e8f0'),
    ciel: () => sky() + OBJ.nuage(36, 28) + OBJ.nuage(124, 40) + ground('#86efac', 104),
    nuit: () => `<g style="--nuit:#1e293b">${R(0, 0, 160, 120, '#1e293b')}${[[20, 20], [50, 40], [90, 15], [130, 30], [145, 70], [30, 70], [70, 60], [110, 55]].map(([x, y]) => OBJ.etoile(x, y, 2.2)).join('')}</g>`,
    maison: () => room('#fef3c7') + OBJ.fenetre(124, 46) + R(24, 30, 26, 20, '#fff', 1, 'stroke="#a16207" stroke-width="2"') + P('M28 46 l7 -9 l5 5 l4 -4 l5 8 z', '#22c55e') + R(64, 72, 46, 14, '#b45309', 4) + R(60, 66, 6, 24, '#92400e', 3) + R(108, 66, 6, 24, '#92400e', 3) + R(64, 86, 46, 10, '#b45309', 3),
    cuisine: () => R(0, 0, 160, 120, '#ecfeff') + Array.from({ length: 8 }, (_, i) => R(i * 20, 52, 19, 14, '#cffafe', 1)).join('') + R(0, 98, 160, 22, '#e7e5e4') + R(0, 66, 104, 32, '#a16207', 2) + R(0, 64, 106, 5, '#78716c', 1.5) + R(10, 72, 26, 22, '#92400e', 2) + R(42, 72, 26, 22, '#92400e', 2) + R(74, 72, 26, 22, '#92400e', 2) + R(0, 10, 104, 24, '#a16207', 2) + R(36, 58, 26, 6, '#1f2937', 1) + OBJ.marmite(48, 58) + OBJ.frigo(140, 98),
    classe: () => room('#e0f2fe', '#cbd5e1') + OBJ.tableau(80, 32) + R(4, 28, 14, 18, '#fff', 1, 'stroke="#94a3b8" stroke-width="1"') + C(140, 20, 7, '#fff', 'stroke="#334155" stroke-width="1.2"') + P('M140 20 v-4 M140 20 h3', 'none', 'stroke="#334155" stroke-width="1"'),
    bureauPiece: () => room('#f1f5f9', '#94a3b8') + R(14, 20, 30, 40, '#a16207', 1) + R(17, 24, 24, 6, '#3b82f6') + R(17, 33, 24, 6, '#ef4444') + R(17, 42, 24, 6, '#22c55e') + OBJ.fenetre(124, 40),
    chambre: () => room('#ede9fe', '#c4b5fd') + OBJ.fenetre(124, 40),
    jardin: () => sky() + OBJ.nuage(120, 22) + ground('#86efac', 92) + OBJ.arbre(30, 96, 1.1) + OBJ.fruitier(130, 100, .9) + OBJ.fleurs(60, 104) + OBJ.fleurs(94, 112) + R(0, 86, 160, 2, '#a16207') + [0, 20, 40, 60, 80, 100, 120, 140].map(x => R(x + 4, 76, 4, 16, '#d97706', 1)).join(''),
    marche: () => sky() + ground('#e7e5e4', 96) + [[4, '#ef4444'], [56, '#22c55e'], [108, '#3b82f6']].map(([x, c]) => R(x, 50, 48, 46, '#fde68a', 1) + P(`M${x - 2} 50 h52 l-4 -12 h-44z`, c) + [0, 1, 2, 3].map(i => R(x + 2 + i * 12, 38, 6, 12, '#fff', 0, 'opacity=".6"')).join('') + R(x + 4, 74, 40, 10, '#b45309', 1) + C(x + 12, 72, 4, '#f97316') + C(x + 22, 72, 4, '#ef4444') + C(x + 32, 72, 4, '#84cc16')).join(''),
    hopital: () => sky() + ground('#d1d5db', 98) + R(30, 26, 100, 72, '#f8fafc', 2, 'stroke="#cbd5e1" stroke-width="1"') + R(62, 10, 36, 20, '#f8fafc', 2, 'stroke="#cbd5e1" stroke-width="1"') + OBJ.lune(76, 20, 7) + R(84, 14, 0, 0, '#000') + `<g style="--nuit:#f8fafc">${OBJ.lune(80, 20, 7).replace('#fde68a', '#ef4444')}</g>` + [40, 60, 92, 112].map(x => R(x, 38, 12, 12, '#7dd3fc', 1) + R(x, 60, 12, 12, '#7dd3fc', 1)).join('') + R(70, 76, 20, 22, '#93c5fd', 1),
    aeroport: () => sky('#93c5fd', '#e0f2fe') + OBJ.avion(110, 30, 1.1) + ground('#9ca3af', 96) + R(0, 70, 160, 28, '#e2e8f0') + R(0, 72, 160, 12, '#7dd3fc', 0, 'opacity=".7"') + R(0, 104, 160, 2, '#fde047'),
    ecole: () => sky() + ground('#86efac', 98) + R(24, 40, 112, 58, '#fdba74', 2) + P('M18 42 L80 16 L142 42z', '#b91c1c') + C(80, 30, 6, '#fff', 'stroke="#334155" stroke-width="1"') + [34, 56, 94, 116].map(x => R(x, 52, 12, 12, '#7dd3fc', 1)).join('') + R(70, 70, 20, 28, '#92400e', 1) + OBJ.drapeau(144, 98),
    universite: () => sky() + ground('#d6d3d1', 98) + P('M16 40 L80 14 L144 40z', '#e7e5e4', 'stroke="#a8a29e" stroke-width="1"') + R(20, 40, 120, 6, '#d6d3d1') + [28, 50, 72, 94, 116].map(x => R(x, 46, 10, 46, '#f5f5f4', 1, 'stroke="#d6d3d1" stroke-width=".6"')).join('') + R(16, 92, 128, 6, '#d6d3d1'),
    restaurant: () => room('#fee2e2', '#a16207') + R(10, 20, 140, 8, '#dc2626') + [0, 1, 2, 3, 4, 5, 6].map(i => P(`M${10 + i * 20} 28 q10 8 20 0`, '#dc2626')).join('') + R(46, 70, 68, 4, '#fff', 1) + P('M46 74 h68 l-4 10 h-60z', '#fecaca') + R(78, 74, 4, 24, '#78350f') + OBJ.assiette(64, 69) + OBJ.assiette(96, 69),
    rue: () => sky() + R(0, 96, 160, 24, '#6b7280') + R(0, 94, 160, 4, '#d1d5db') + P('M10 108 h16 M44 108 h16 M78 108 h16 M112 108 h16 M146 108 h14', 'none', 'stroke="#fff" stroke-width="2"'),
    mosqueeExt: () => sky() + ground('#e7e5e4', 98) + mosque(70, 98, 1.25),
    mosqueeInt: () => R(0, 0, 160, 120, '#fefce8') + [10, 58, 106].map(x => P(`M${x} 96 v-50 a22 22 0 0 1 44 0 v50`, 'none', 'stroke="#d6d3d1" stroke-width="5"')).join('') + R(68, 26, 24, 34, '#a7f3d0', 12) + R(0, 96, 160, 24, '#15803d') + [0, 32, 64, 96, 128].map(x => R(x + 2, 98, 28, 20, '#16a34a', 2)).join(''),
    mecque: () => sky('#fde68a', '#fef3c7') + R(0, 92, 160, 28, '#f5f5f4') + [0, 30, 60, 90, 120, 150].map(x => P(`M${x} 70 v-18 a8 8 0 0 1 16 0 v18`, 'none', 'stroke="#d6d3d1" stroke-width="3"')).join('') + R(0, 68, 160, 26, '#e7e5e4') + R(56, 46, 48, 52, '#111827', 1) + R(56, 58, 48, 6, '#ca8a04') + R(86, 74, 10, 24, '#ca8a04', 1),
    desert: () => sky('#fcd34d', '#fef3c7') + OBJ.soleil(126, 26, 12) + P('M0 84 q40 -22 80 0 t80 0 v36 h-160z', '#fbbf24') + P('M0 98 q50 -14 100 0 t60 0 v22 h-160z', '#f59e0b'),
    village: () => sky() + ground('#86efac', 98) + house(40, 98, .9) + house(112, 98, .8, '#fecaca', '#7c2d12'),
    montagne: () => sky() + P('M0 100 L40 46 L70 80 L104 30 L160 100z', '#78716c') + P('M96 40 L104 30 L112 40 L108 44 L100 42z', '#fff') + ground('#86efac', 100),
    puitsBg: () => sky('#fde68a', '#fef3c7') + ground('#fcd34d', 96) + OBJ.puits(110, 100),
    champ: () => sky() + ground('#a16207', 90) + [10, 30, 50, 70, 90, 110, 130, 150].map(x => P(`M${x} 112 v-16`, 'none', 'stroke="#65a30d" stroke-width="2"') + P(`M${x} 102 q-5 -2 -6 -7 q5 1 6 5 q1 -4 6 -5 q-1 5 -6 7`, '#84cc16')).join(''),
    mer: () => sky() + R(0, 70, 160, 50, '#38bdf8') + P('M0 80 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0', 'none', 'stroke="#e0f2fe" stroke-width="1.5"'),
    gare: () => sky() + R(0, 98, 160, 22, '#9ca3af') + R(0, 60, 160, 6, '#78716c') + R(4, 66, 4, 32, '#57534e') + R(152, 66, 4, 32, '#57534e'),
    cimetiere: () => sky('#cbd5e1', '#e2e8f0') + ground('#a3a3a3', 96)
  };

  function scene(sp) {
    let s = (BG[sp.bg] || BG.vide)();
    let u = '';
    (sp.u || []).forEach(([k, ...a]) => { u += OBJ[k] ? OBJ[k](...a) : ''; });
    s += sp.z ? `<g transform="translate(80 ${sp.zy || 100}) scale(${sp.z}) translate(-80 -${sp.zy || 100})">${u}</g>` : u;
    (sp.p || []).forEach(([k, x, o]) => { s += person(k, x, o && o.y || 104, o || {}); });
    (sp.o || []).forEach(([k, x, y, z]) => { s += OBJ[k] ? OBJ[k](x, y, z) : T(k, x, y, z || 16); });
    (sp.t || []).forEach(([txt, x, y, z, c]) => { s += `<text x="${x}" y="${y}" font-size="${z || 12}" fill="${c || '#0f172a'}" text-anchor="middle" font-weight="700">${txt}</text>`; });
    return `<svg class="scene" viewBox="0 0 160 120" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }
  window.SCENE = scene; window.SCENE_PERSON = person; window.SCENE_BG = BG; window.SCENE_OBJ = OBJ;
  window.picHTML = (pic, cls = 'pic') => !pic ? '' : typeof pic === 'object' ? `<span class="${cls} sc">${scene(pic)}</span>` : `<span class="${cls}" aria-hidden="true">${pic}</span>`;
})();
