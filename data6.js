/* Cahier d'écriture : exercices à la main (lettres, mots, phrases à trou) et voyelles à placer */
(() => {
  const C = window.COURSES;
  const NAME = { 'ا': 'alif', 'ب': 'bâ', 'ت': 'tâ', 'ث': 'thâ', 'ج': 'djîm', 'ح': 'ḥâ', 'خ': 'khâ', 'د': 'dâl', 'ذ': 'dhâl', 'ر': 'râ', 'ز': 'zây', 'س': 'sîn', 'ش': 'chîn', 'ص': 'ṣâd', 'ض': 'ḍâd', 'ط': 'ṭâ', 'ظ': 'ẓâ', 'ع': 'ʿayn', 'غ': 'ghayn', 'ف': 'fâ', 'ق': 'qâf', 'ك': 'kâf', 'ل': 'lâm', 'م': 'mîm', 'ن': 'noûn', 'ه': 'hâ', 'و': 'wâw', 'ي': 'yâ' };
  const ALL = Object.keys(NAME);
  const strip = s => s.replace(/[\u064B-\u065F\u0670\u06E1\u0640\u06DF\u06E5\u06E6]/g, '').replace(/ٱ/g, 'ا');
  const L = (letters, title, id, glyph, intro) => ({ id, title, glyph, kind: 'write', mode: 'letter', intro, cands: ALL,
    items: letters.split(' ').map(a => ({ ar: a, w: a, tr: NAME[a], fr: 'la lettre ' + NAME[a] })) });
  const lessons = [
    L('ا ب ت ث ن ي', 'Lettres · la famille de ب', 'e1', 'ب', 'Même forme de base, ce sont les points qui changent. Soigne leur nombre et leur place.'),
    L('ج ح خ ع غ', 'Lettres · la famille de ج', 'e2', 'ج', 'ج a un point dedans, خ un point dessus, ح aucun. ع et غ ont une tête ouverte.'),
    L('د ذ ر ز و', 'Lettres · la famille de د', 'e3', 'د', 'د est anguleux et reste sur la ligne, ر descend sous la ligne.'),
    L('س ش ص ض ط ظ', 'Lettres · la famille de س', 'e4', 'س', 'س a trois petites dents, ص une boucle. ط et ظ ont une barre verticale.'),
    L('ف ق ك ل م ه', 'Lettres · la famille de ف', 'e5', 'ف', 'ف a un point, ق deux et descend plus bas. ل monte haut.'),
    Object.assign(L(ALL.join(' '), 'Test · toutes les lettres', 'e6', 'أ', 'Dix lettres au hasard. Écris-les sans regarder le modèle.'), { n: 10 })
  ];
  /* Mots courts tirés du vocabulaire du Coran */
  const seen = new Set(), words = [];
  for (const id of ['voc1', 'voc2']) for (const l of (C.find(c => c.id === id)?.lessons || [])) for (const it of l.items) {
    const w = strip(it.ar); if (w.length < 2 || w.length > 4 || /[ءأإآؤئىة\s]/.test(w) || seen.has(w)) continue; seen.add(w); words.push({ ar: it.ar, w, tr: it.tr, fr: it.fr });
  }
  const half = Math.ceil(words.length / 2);
  lessons.push({ id: 'e7', title: 'Mots courts du Coran 1', glyph: 'من', kind: 'write', mode: 'word', intro: 'Écris le mot sans les voyelles. Les lettres d’un mot s’attachent entre elles.', items: words.slice(0, half) });
  lessons.push({ id: 'e8', title: 'Mots courts du Coran 2', glyph: 'قال', kind: 'write', mode: 'word', intro: 'Écris le mot sans les voyelles. Les lettres d’un mot s’attachent entre elles.', items: words.slice(half) });
  /* Phrases à trou : le dernier mot d'une phrase de Médine est à écrire */
  const med = C.find(c => c.id === 'medine1')?.lessons || [];
  const gap = (from, to, id, title) => { const items = [];
    med.slice(from, to).forEach(l => l.items.forEach(it => { const ws = it.ar.split(' '); if (ws.length < 2) return; const last = ws[ws.length - 1], w = strip(last);
      if (w.length < 2 || w.length > 6 || /[ءؤئ]/.test(w)) return; items.push({ ar: it.ar, w, before: ws.slice(0, -1).join(' '), fr: it.fr, pic: it.pic, tr: it.tr, grp: l.id }); }));
    return { id, title, glyph: '…', kind: 'write', mode: 'gap', intro: 'Complète la phrase : écris à la main le mot qui manque, sans les voyelles. La traduction t’aide.', items }; };
  lessons.push(gap(0, 7, 'e9', 'Phrases à trou · Médine 1 à 7'), gap(7, 14, 'e10', 'Phrases à trou · Médine 8 à 15'), gap(14, 20, 'e11', 'Phrases à trou · Médine 16 à 23'));
  /* Voyelles à placer sur des mots de Médine */
  const V = /[\u064B-\u0652]/, vw = new Set(), simple = [], hard = [];
  med.forEach(l => l.items.forEach(it => it.ar.split(' ').forEach(word => {
    if (vw.has(word) || /[\u0670\u06E1ـ؟?،]/.test(word)) return; const b = strip(word); if (b.length < 2 || b.length > 7) return;
    const marks = (word.match(/[\u064B-\u0652]/g) || []).length; if (marks < 2) return; vw.add(word);
    (/[\u064B-\u064D\u0651]/.test(word) ? hard : simple).push({ ar: word, w: b, fr: it.fr, src: it.ar });
  })));
  lessons.push({ id: 'e12', title: 'Voyelles · fatha, kasra, damma, soukoun', glyph: 'ـَ', kind: 'write', mode: 'vowel', intro: 'Le mot est écrit sans voyelles. Touche chaque lettre et choisis sa voyelle. Les lettres grises n’en portent pas.', items: simple });
  lessons.push({ id: 'e13', title: 'Voyelles · tanwîn et chadda', glyph: 'ـٌ', kind: 'write', mode: 'vowel', intro: 'Même exercice, avec en plus le tanwîn (ـً ـٍ ـٌ) et la chadda (ـّ) pour les lettres doublées.', items: hard });
  C.splice(C.findIndex(c => c.id === 'bases'), 0, { id: 'ecriture', title: 'Cahier d’écriture', sub: 'Écris au doigt ou au stylet : l’appli reconnaît ton écriture et corrige', lessons });
})();
