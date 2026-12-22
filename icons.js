/* Icônes dessinées pour l'appli (trait de la couleur du texte, touche d'or). Elles remplacent les emojis de l'interface.
   Les images des leçons de Médine (.pic) ne sont pas touchées. */
(() => {
  const G = 'fill="var(--icg,#d8b56a)" stroke="none"', g = 'stroke="var(--icg,#d8b56a)"', K = 'fill="currentColor" stroke="none"';
  const D = {
    moon: `<path ${G} d="M17.6 3.2l.7 1.6 1.7.2-1.3 1.2.4 1.7-1.5-.9-1.5.9.4-1.7L15.200 5l1.700-.2z"/><path d="M19.500 14.700A8 8 0 1 1 11 4.200a6.300 6.300 0 0 0 8.500 10.500z"/>`,
    book: `<path ${G} opacity=".35" d="M12 7c-2-1.500-5-2-8-2v13c3 0 6 .5 8 2z"/><path d="M12 7c-2-1.500-5-2-8.500-2v13c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V5C17 5 14 5.500 12 7zM12 7v13"/>`,
    cards: `<rect ${G} opacity=".4" x="7" y="3.500" width="13" height="13" rx="2"/><rect x="7" y="3.500" width="13" height="13" rx="2"/><path d="M4 7.500V18a2.500 2.500 0 0 0 2.500 2.500H17M10.500 8h6M10.500 12h4"/>`,
    puzzle: `<path ${G} opacity=".35" d="M4 9h5V7.500a2 2 0 1 1 4 0V9h5v11H4z"/><path d="M4 9h4.800a2.300 2.300 0 1 1 4.400 0H18v4.300a2.300 2.300 0 1 1 0 4.400V21H4v-4a2.300 2.300 0 0 0 0-4z"/>`,
    qalam: `<path ${G} opacity=".4" d="M14.500 5.500l4 4L9 19l-5 1 1-5z"/><path d="M14.500 5.500l2-2a1.800 1.800 0 0 1 2.600 0l1.400 1.400a1.800 1.800 0 0 1 0 2.600L9 19l-5.500 1.500L5 15zM13 7l4 4"/>`,
    pencil: `<path d="M4 20h16"/><path ${G} opacity=".4" d="M14 4l5 5-9 8H6v-4z"/><path d="M14.500 4.500l4 4-8.500 8.500H6v-4z"/>`,
    fire: `<path d="M12 3c.8 3.500 5.500 5.700 5.500 11a5.500 5.500 0 0 1-11 0c0-2.200 1-3.700 2.200-4.800.2 1.500.9 2.300 1.800 2.600C10 8.500 10.300 5.500 12 3z"/><path ${G} d="M12 13.500c.4 1.300 2.100 1.900 2.100 3.600a2.100 2.100 0 0 1-4.200 0c0-1.700 1.700-2.300 2.100-3.600z"/>`,
    star: `<path fill="var(--icg,#d8b56a)" stroke="var(--icg,#d8b56a)" d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900L3.500 9.700l5.900-.8z"/>`,
    repeat: `<path d="M4 11a8 8 0 0 1 13.700-4.700L20 8.500M20 13a8 8 0 0 1-13.700 4.700L4 15.500"/><path d="M20 4v4.500h-4.500M4 20v-4.500h4.500"/><circle ${G} cx="12" cy="12" r="2"/>`,
    play: `<path ${K} d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l11-6.800a.8.8 0 0 0 0-1.400l-11-6.800a.8.8 0 0 0-1.200.7z"/>`,
    gem: `<path ${G} opacity=".4" d="M7 4h10l4 5.500L12 20.500 3 9.500z"/><path d="M7 4h10l4 5.500L12 20.500 3 9.500zM3 9.500h18M9 9.500l3 11 3-11L12 4z"/>`,
    sky: `<circle ${G} opacity=".45" cx="11" cy="13" r="5"/><circle cx="11" cy="13" r="5"/><path d="M6.300 11.500C3.500 13.500 2 15.500 2.700 16.700c1 1.700 6 .4 10.500-2.200s7.500-5.600 6.500-7.200c-.6-1-2.600-.9-5 .2"/><path ${G} d="M19 14.500l.7 1.700 1.800.2-1.400 1.200.4 1.800-1.500-1-1.500 1 .4-1.800-1.400-1.200 1.800-.2zM6 3l.7 1.700 1.800.2-1.400 1.200.4 1.800L6 6.900l-1.500 1 .4-1.800-1.400-1.200 1.800-.2z"/>`,
    ark: `<path ${G} opacity=".4" d="M4 13h16l-2.500 5h-11z"/><path d="M3.500 13h17L18 18H6zM7 13V9h10v4M9.500 9V6.500h5V9M3 21c1.500 0 1.500-1 3-1s1.500 1 3 1 1.500-1 3-1 1.500 1 3 1 1.500-1 3-1 1.500 1 3 1"/>`,
    lamp: `<path d="M12 2.500v2.500M9 5h6l1 2.500H8zM8 7.500c-2.500 2.500-2.500 6.500 0 9h8c2.500-2.500 2.500-6.500 0-9zM9 16.500l-1 2.500h8l-1-2.500M12 19v2.500"/><path ${G} d="M12 9.500c.4 1.200 1.700 1.700 1.700 3a1.700 1.700 0 0 1-3.400 0c0-1.300 1.300-1.800 1.700-3z"/>`,
    target: `<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.800"/><circle ${G} cx="12" cy="12" r="2"/>`,
    compass: `<circle cx="12" cy="12" r="8.500"/><path ${G} d="M15.800 8.200l-2.300 5.300-5.300 2.300 2.300-5.300z"/>`,
    page: `<path ${G} opacity=".35" d="M6 3.500h8l4 4v13H6z"/><path d="M6 3.500h8l4 4v13H6zM14 3.500v4h4M9 12h6M9 15.500h6"/>`,
    sound: `<path fill="currentColor" d="M11 5L6.500 9H3.500v6h3L11 19z"/><path ${g} d="M15 9a4.200 4.200 0 0 1 0 6M17.800 6.200a8.200 8.200 0 0 1 0 11.600"/>`,
    lock: `<rect ${G} opacity=".4" x="5" y="10.500" width="14" height="10" rx="2"/><path d="M5 10.500h14v10H5zM8 10.500V8a4 4 0 0 1 8 0v2.500"/>`,
    box: `<path ${G} opacity=".4" d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>`,
    khatam: `<path ${G} opacity=".45" d="M6 6h12v12H6z"/><path d="M6 6h12v12H6zM12 3.500l8.500 8.500-8.500 8.500L3.500 12z"/><circle ${G} cx="12" cy="12" r="2.200"/>`,
    head: `<path d="M9 21v-3H7a2 2 0 0 1-2-2v-2.500L3.500 12 5 9.500A7 7 0 0 1 19 10c0 3-1.500 4.200-2 6v5"/><path ${G} d="M12 6.200l1 2.300 2.400.2-1.800 1.600.6 2.400-2.200-1.300-2.200 1.300.6-2.400-1.800-1.600 2.400-.2z"/>`,
    headset: `<path d="M4 15v-2.500a8 8 0 0 1 16 0V15"/><path fill="var(--icg,#d8b56a)" d="M4 14h2.500a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2zM20 14h-2.500a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2 2 0 0 0 2-2z"/>`,
    warn: `<path d="M12 4l9 16H3zM12 10v4.500"/><circle ${K} cx="12" cy="17.200" r="1"/>`,
    ok: `<circle ${G} opacity=".4" cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="8.500"/><path d="M8 12.300l2.800 2.800L16 9.500"/>`,
    calendar: `<path ${G} opacity=".45" d="M4 6h16v4H4z"/><path d="M4 6h16v14.500H4zM4 10h16M8 3.500V7M16 3.500V7"/><path ${G} d="M12 12.300l.9 1.800 2 .3-1.500 1.400.4 2-1.800-1-1.800 1 .4-2-1.500-1.400 2-.3z"/>`,
    flag: `<path d="M6 21V4"/><path ${G} opacity=".5" d="M6 4.500c4-2 7 2 12 0v8.500c-5 2-8-2-12 0z"/><path d="M6 4.500c4-2 7 2 12 0v8.500c-5 2-8-2-12 0z"/>`,
    eye: `<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle ${G} cx="12" cy="12" r="3"/>`,
    prev: `<path ${K} d="M18 5.500v13a.6.6 0 0 1-1 .5l-8-6.500a.6.6 0 0 1 0-1L17 5a.6.6 0 0 1 1 .5z"/><path d="M6 5v14"/>`,
    next: `<path ${K} d="M6 5.500v13a.6.6 0 0 0 1 .5l8-6.500a.6.6 0 0 0 0-1L7 5a.6.6 0 0 0-1 .5z"/><path d="M18 5v14"/>`,
    pause: `<path ${K} d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/>`,
    light: `<circle ${G} cx="12" cy="12" r="3.800"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>`,
    glass: `<path d="M6 3.500h12M6 20.500h12M7.500 3.500c0 5 4.500 5.500 4.500 8.500s-4.500 3.500-4.500 8.500M16.500 3.500c0 5-4.500 5.500-4.500 8.500s4.500 3.500 4.500 8.500"/><path ${G} d="M9 20c.3-2.500 1.700-3.500 3-4.500 1.300 1 2.700 2 3 4.500zM9.700 7h4.600c-.6 1.300-1.600 2-2.300 3-.7-1-1.700-1.700-2.300-3z"/>`,
    hands: `<path d="M11 20.500V15L6.500 9.500a1.300 1.300 0 0 0-2.200 1.300L6 15c.6 2.500 2 3.500 3 5.500M13 20.500V15l4.500-5.500a1.300 1.300 0 0 1 2.200 1.300L18 15c-.6 2.500-2 3.500-3 5.500"/><path ${G} d="M12 3l.9 2.100 2.300.2-1.700 1.500.5 2.200-2-1.200L10 9l.5-2.200-1.700-1.500 2.300-.2z"/>`,
    dove: `<path ${G} opacity=".4" d="M9 11c0-4 2.500-7 6-7.500 0 3 0 5 1 7z"/><path d="M3 9c2 3 4 3.500 6 3 0-4 2.500-8 6-8.500-.3 3 .2 5 1 6.500 1-1.500 3-2 4-1l1.500.5-1.800 1.300C19.500 16 16 19 11 19l-4 2 .5-3.500C5 16 3 13 3 9z"/><circle ${K} cx="18.200" cy="10.300" r=".8"/>`,
    house: `<path ${G} opacity=".35" d="M5 11l7-6.500L19 11v9H5z"/><path d="M3.500 12L12 4l8.500 8M5.500 10.500V20h13v-9.500"/><path ${G} d="M12 17.800c-2-1.300-3-2.200-3-3.500a1.600 1.600 0 0 1 3-.8 1.600 1.600 0 0 1 3 .8c0 1.300-1 2.200-3 3.500z"/>`,
    scale: `<path d="M12 4v16M8 20.500h8M5 7h14"/><path fill="var(--icg,#d8b56a)" d="M2.500 13.500h5a2.500 2.500 0 0 1-5 0zM16.500 13.500h5a2.500 2.500 0 0 1-5 0z"/><path d="M5 7l-2.500 6.500M5 7l2.500 6.500M19 7l-2.500 6.500M19 7l2.500 6.500"/>`,
    tree: `<path ${G} opacity=".45" d="M12 3a5 5 0 0 1 4.800 3.700A4.300 4.300 0 0 1 16 15H8a4.300 4.300 0 0 1-.8-8.300A5 5 0 0 1 12 3z"/><path d="M12 3a5 5 0 0 1 4.800 3.700A4.300 4.300 0 0 1 16 15H8a4.300 4.300 0 0 1-.8-8.300A5 5 0 0 1 12 3zM12 21V10M12 14l3-2.500M8 21h8"/>`,
    stars: `<path ${G} d="M12 4l1.900 4.300 4.600.4-3.500 3.100 1.100 4.600-4.100-2.500-4.100 2.500L9 11.800 5.500 8.700l4.600-.4z"/><path d="M4 16v3M2.500 17.500h3M19.500 15v4M17.500 17h4M4.500 3.500v2M3.500 4.500h2"/>`,
    wave: `<path ${G} opacity=".4" d="M3 20V8c4-1 6 3 6 12zM21 20V8c-4-1-6 3-6 12z"/><path d="M3 8c4-1 6 3 6 12M21 8c-4-1-6 3-6 12M2.500 20.500h19M12 11v9.500M12 4v3"/>`,
    leaf: `<path ${G} opacity=".4" d="M5 19C4 10 10 4.500 20 4c.5 10-5 16-15 15z"/><path d="M5 19C4 10 10 4.500 20 4c.5 10-5 16-15 15zM3 21.500C6 16 10 12 15 9"/>`,
    fish: `<path ${G} opacity=".4" d="M3 12c3-5 9-6.500 14-1.500L21 7v10l-4-3.500C12 18.500 6 17 3 12z"/><path d="M3 12c3-5 9-6.500 14-1.500L21 7v10l-4-3.500C12 18.500 6 17 3 12zM11 8.500c1.200 2 1.200 5 0 7"/><circle ${K} cx="7" cy="11.300" r="1"/>`,
    cradle: `<path ${G} opacity=".45" d="M4 11h16l-2 6H6z"/><path d="M4 11h16l-2 6H6zM4 11c0-4 2-6 5-6v6M3 20c5 2 13 2 18 0M7 17l-.8 3.300M17 17l.8 3.300"/>`,
    mosque: `<path ${G} opacity=".5" d="M7 12c0-3 3-4 5-6.500C14 8 17 9 17 12z"/><path d="M7 12c0-3 3-4 5-6.500C14 8 17 9 17 12zM12 5.500V3M5.500 12h13v8.500h-13zM10 20.500V17a2 2 0 0 1 4 0v3.500M3 20.500V8M21 20.500V8"/>`
  };
  const M = { '👨‍👩‍👧': 'house', '🌙': 'moon', '📖': 'book', '🗂️': 'cards', '🧩': 'puzzle', '✍️': 'qalam', '✏️': 'pencil', '🔥': 'fire', '⭐': 'star', '🔁': 'repeat', '🔄': 'repeat', '▶': 'play', '💎': 'gem', '🌌': 'sky', '🚢': 'ark', '💡': 'lamp', '🎯': 'target', '🧭': 'compass', '📄': 'page', '📚': 'cards', '🔊': 'sound', '🔒': 'lock', '📦': 'box', '🎉': 'khatam', '🧠': 'head', '🎧': 'headset', '⚠️': 'warn', '✅': 'ok', '🗓️': 'calendar', '🏁': 'flag', '👁': 'eye', '⏮': 'prev', '⏭': 'next', '⏸': 'pause', '☝️': 'light', '⏳': 'glass', '🤲': 'hands', '🕊️': 'dove', '⚖️': 'scale', '🌳': 'tree', '🌟': 'stars', '🌊': 'wave', '🌿': 'leaf', '🐋': 'fish', '👶': 'cradle', '🕌': 'mosque', '👋': '' };
  const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${D[n]}</svg>`;
  const RE = new RegExp(Object.keys(M).sort((a, b) => b.length - a.length).map(k => k.replace(/\uFE0F/g, '') + '\\uFE0F?').join('|'), 'gu');
  const key = m => { const s = m.replace(/\uFE0F/g, ''); return Object.keys(M).find(k => k.replace(/\uFE0F/g, '') === s); };
  const SKIP = '.pic,.prompt,.wsent,svg,script,style,textarea,.confetti,.tile .pic';
  function iconize(root) {
    if (root.nodeType === 3) { one(root); return; } if (root.nodeType !== 1 || root.closest('svg,script,style')) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), L = []; while (w.nextNode()) L.push(w.currentNode); L.forEach(one);
  }
  function one(t) {
    RE.lastIndex = 0; const s = t.nodeValue; if (!s || !RE.test(s)) return; const p = t.parentElement; if (!p || p.closest(SKIP)) return;
    RE.lastIndex = 0; const f = document.createDocumentFragment(); let i = 0, m;
    while ((m = RE.exec(s))) { f.append(s.slice(i, m.index)); const n = M[key(m[0])]; if (n) { const e = document.createElement('span'); e.className = 'ic ic-' + n; e.setAttribute('aria-hidden', 'true'); e.innerHTML = svg(n); f.append(e); } i = m.index + m[0].length; }
    f.append(s.slice(i)); t.replaceWith(f);
  }
  window.ICN = { svg, D, iconize };
  const start = () => { iconize(document.body); new MutationObserver(L => L.forEach(r => { r.addedNodes.forEach(n => n.isConnected && iconize(n)); })).observe(document.body, { childList: true, subtree: true }); };
  document.body ? start() : addEventListener('DOMContentLoaded', start);
})();
