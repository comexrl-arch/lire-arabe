/* Nouveautés 5, 7, 8 : défi du verset, subtilités, écoute mains libres. Chargé après le script principal. */
(() => {
  const X = window.APPX; if (!X) return; const { QD, C, esc, I, shuffle, nrm, lookup, sfx, today, addXP, save, confetti, playFiles, audf, speak, toast, sparkle, scoreRing, lemSt, qvs, closeQ, wqm, sessNext, vDone, vPick, wKnown, wLearn, VOCALL, RY, getPlan, planOk, planNext, planInfo, planGo, planClose, planRhythm, planMark } = X;
  const ov = (cls, html) => { const o = document.getElementById('ovl'); if (o) o.remove(); const d = document.createElement('div'); d.id = 'ovl'; d.className = 'ovl ' + cls; if (o) d.style.animation = 'none'; d.innerHTML = html; document.body.appendChild(d); document.body.classList.add('ovl-open'); d.scrollTop = 0; return d; };
  window.closeOv = () => { closeQ(); TH.tok = null; const d = document.getElementById('ovl'); if (d) d.remove(); document.body.classList.remove('ovl-open'); if (d) d.classList.contains('test') ? X.rerender() : X.refresh(); HF.on = false; try { speechSynthesis.cancel(); } catch (e) {} if (X.curAudio) { X.curAudio.pause(); } try { HA.pause(); } catch (e) {} };
  const head = (t, sub) => `<header class="ovh"><button class="ovx" data-x="back" aria-label="Retour">${I.back}</button><div><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</div></header>`;
  const dayNum = () => Math.floor(Date.now() / 864e5 - new Date().getTimezoneOffset() / 1440);

  /* ---- Défi du verset ---- */
  const POOL = []; Object.keys(QD.q).forEach(s => QD.q[s].forEach(([ws, tr], i) => { if (ws.length >= 3 && ws.length <= 7) POOL.push([+s, i + 1]); }));
  const D = { k: null, ans: [], bank: [], ok: null, tries: 0 };
  const verseOfDay = (off = 0) => POOL[(dayNum() * 7 + off) % POOL.length];
  function defiStart(off = 0) { const [s, a] = verseOfDay(off), ws = QD.q[s][a - 1][0]; D.k = [s, a]; D.off = off; D.ans = []; D.ok = null; D.tries = 0; D.shown = false; D.bank = shuffle(ws.map((w, i) => ({ i, t: w[0] }))); if (D.bank.every((b, j) => b.i === j) && ws.length > 1) D.bank.reverse(); defiRender(); }
  function defiRender() {
    const [s, a] = D.k, [ws, tr] = QD.q[s][a - 1], nm = QD.names[s] || [''], done = D.ok === true;
    const d = ov('defi', head('🧩 Défi du verset', `${esc(nm[0])}, verset ${a}`) + `<div class="ovb">
      <p class="note">Écoute, lis le sens, puis remets les mots arabes dans l’ordre (on lit de droite à gauche).</p>
      <div class="dtr">« ${esc(tr)} »</div>
      <div class="row" style="justify-content:center;margin:10px 0"><button class="btn ghost" data-x="dlisten">${I.spk} Écouter le verset</button></div>
      <div class="ordAns ${D.ok === false ? 'bad' : done ? 'good' : ''}" lang="ar">${D.ans.map((b, j) => `<button data-x="dout" data-j="${j}">${esc(b.t)}</button>`).join('') || '<span class="note" style="direction:ltr">Touche les mots ci-dessous</span>'}</div>
      ${done ? '' : `<div class="ordBank" lang="ar">${D.bank.map((b, j) => `<button data-x="din" data-j="${j}" class="${D.ans.includes(b) ? 'used' : ''}">${esc(b.t)}</button>`).join('')}</div>`}
      ${D.ok === false ? `<p class="fb ko">Pas tout à fait. Retouche un mot mal placé pour l’enlever.</p><div class="row" style="justify-content:center"><button class="btn ghost" data-x="dshow">Voir la solution</button></div>` : ''}
      ${done ? `<p class="fb ok">${D.shown ? 'Voici le bon ordre. Demain, un nouveau verset !' : D.tries ? '✓ Trouvé !' : '🎉 Parfait du premier coup !'}</p><div class="dwords">${ws.map(w => { const L = QD.lem[w[2]], f = L && L[1] ? L[1] : (lookup(w[0]) || {}).fr; return `<button data-x="ssay" data-w="${esc(w[0])}"><b lang="ar">${esc(w[0])}</b><small>${esc(f ? f.split(/[,;]/)[0] : '·')}</small></button>`; }).join('')}</div>
        <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" data-x="dnext">Un autre verset</button></div>` : ''}
    </div>`);
  }
  function defiCheck() {
    const [s, a] = D.k, ws = QD.q[s][a - 1][0];
    if (D.ans.length < ws.length) return defiRender();
    const right = D.ans.every((b, j) => nrm(b.t) === nrm(ws[j][0]));
    if (right) { D.ok = true; sfx('ok'); if (D.off === 0 && !D.shown && X.S.defiDay !== today()) { X.S.defiDay = today(); addXP(D.tries ? 3 : 5); save(); } confetti(); playFiles(ws.map((_, i) => audf(s, a, i + 1))).catch(() => speak(ws.map(w => w[0]).join(' '))); }
    else { D.ok = false; D.tries++; sfx('ko'); }
    defiRender();
  }

  /* ---- Subtilités ---- */
  let SI = 0;
  function subRender() {
    const L = window.SUBTIL || [], c = L[SI];
    ov('subtil', head('💎 Subtilités', `Carte ${SI + 1} sur ${L.length}`) + `<div class="ovb">
      <div class="scard"><div class="spair" lang="ar">${c.a.map(w => `<button data-x="ssay" data-w="${esc(w)}">${esc(w)}</button>`).join('<span>≠</span>')}</div>
      <h3>${esc(c.t)}</h3><p>${c.x}</p>
      <div class="sverse"><span class="ar" lang="ar">${esc(c.v)}</span><span class="note">${esc(c.vf)} (${esc(c.vr)})</span></div></div>
      <div class="row" style="justify-content:space-between;margin-top:14px"><button class="btn ghost" data-x="sprev" ${SI ? '' : 'disabled'}>‹ Précédente</button><button class="btn" data-x="snext">${SI < L.length - 1 ? 'Suivante ›' : 'Terminer'}</button></div>
    </div>`);
  }

  /* ---- Écoute mains libres ---- */
  const HF = { on: false, i: 0, list: [] };
  const FR = {}; C.forEach(c => c.lessons.forEach(l => { if (/^(letters|forms|syll|write)$/.test(l.kind || '')) return; l.items.forEach(it => { if (it.ar && it.fr && !FR[it.ar]) FR[it.ar] = it.fr; }); }));
  QD.lem.forEach(L => { if (L[1] && !FR[L[0]]) FR[L[0]] = L[1]; });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function frVoice() { try { const v = speechSynthesis.getVoices(); return v.find(x => /^fr/i.test(x.lang) && /Thomas|Amélie|Audrey|Google/i.test(x.name)) || v.find(x => /^fr/i.test(x.lang)); } catch (e) { return null; } }
  /* Un seul lecteur audio, débloqué au toucher (iPhone refuse les nouveaux lecteurs lancés sans toucher) */
  const HA = new Audio(); HA.preload = 'auto';
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  function unlock() { try { HA.src = SILENT; const p = HA.play(); if (p) p.catch(() => {}); } catch (e) {} try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) {} }
  let HAid = 0;
  const playOne = f => new Promise(res => { const id = ++HAid; let t; const done = () => { clearTimeout(t); if (HAid === id) HA.onended = HA.onerror = null; res(); }; HA.onended = done; HA.onerror = done; HA.src = 'audio/' + f + '.mp3'; t = setTimeout(done, 6000); const p = HA.play(); if (p) p.catch(done); });
  const withMax = (p, ms) => Promise.race([Promise.resolve(p).catch(() => {}), sleep(ms)]);
  async function sayAr(k) {
    const files = X.AUD && X.AUD[k];
    if (files && files.length) { for (const f of files) { if (!HF.on) return; await playOne(f); } return; }
    await withMax(speak(k), 2500 + k.length * 250);
  }
  async function sayFr(t) {
    if (!t) return;
    if (X.ctts) { try { await withMax(X.ctts.speak(t, { language: 'fr', rate: 1 }), 2500 + t.length * 120); return; } catch (e) {} }
    await withMax(new Promise(res => { try { if (speechSynthesis.speaking) speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; const v = frVoice(); if (v) u.voice = v; u.onend = res; u.onerror = res; speechSynthesis.speak(u); } catch (e) { res(); } }), 2500 + t.length * 120);
  }
  function hfList() {
    const now = Date.now(), ks = Object.keys(X.S.cards).filter(k => FR[k]);
    let list = ks.sort((a, b) => (X.S.cards[a].box || 0) - (X.S.cards[b].box || 0));
    const withAud = list.filter(k => X.AUD && X.AUD[k]); if (withAud.length >= 10) list = withAud;
    if (list.length < 10) { const v = C.find(c => c.id === 'voc1'); if (v) v.lessons.forEach(l => l.items.forEach(it => { if (it.ar && it.fr && !list.includes(it.ar)) list.push(it.ar); })); }
    return shuffle(list.slice(0, 60));
  }
  function hfRender() {
    const k = HF.list[HF.i];
    ov('hf', head('🎧 Écoute mains libres', `${HF.i + 1} / ${HF.list.length} · tes mots à revoir en premier`) + `<div class="ovb">
      <div class="hfc"><span class="ar" lang="ar">${esc(k || '')}</span><span class="hffr" id="hffr">${HF.show ? esc(FR[k] || '') : '…'}</span></div>
      <p class="note" style="text-align:center">L’arabe, un temps pour chercher le sens, puis le français. Garde l’écran allumé : sur iPhone, la voix s’arrête si l’écran se verrouille.</p>
      <div class="row" style="justify-content:center;gap:10px"><button class="btn ghost" data-x="hfprev">⏮</button><button class="btn" data-x="hfplay">${HF.on ? '⏸ Pause' : '▶ Reprendre'}</button><button class="btn ghost" data-x="hfnext">⏭</button></div>
    </div>`);
  }
  async function hfLoop() {
    const tok = HF.tok = {};
    while (HF.on && HF.tok === tok && HF.i < HF.list.length) {
      const k = HF.list[HF.i]; HF.show = false; hfRender();
      await sayAr(k); if (HF.tok !== tok || !HF.on) return;
      await sleep(1800); if (HF.tok !== tok || !HF.on) return;
      HF.show = true; const e = document.getElementById('hffr'); if (e) e.textContent = FR[k] || '';
      await sayFr((FR[k] || '').split(/[;(]/)[0]); if (HF.tok !== tok || !HF.on) return;
      await sleep(1500); HF.i++;
    }
    if (HF.i >= HF.list.length) { HF.on = false; HF.i = 0; toast('🎧 Série terminée. Bravo !'); hfRender(); }
  }
  function hfStart() { unlock(); HF.list = hfList(); HF.i = 0; HF.on = true; HF.show = false; hfRender(); hfLoop(); }

  /* ---- Grands thèmes et récits des prophètes ---- */
  const TH = { k: 't', t: null, q: null, tok: null };
  const TL = window.THEMES || [], SN = { 2: 'Al-Baqara', 3: 'Âl ʿImrân', 6: 'Al-Anʿâm', 7: 'Al-Aʿrâf', 11: 'Hoûd', 12: 'Yoûsouf', 13: 'Ar-Raʿd', 16: 'An-Naḥl', 17: 'Al-Isrâ', 19: 'Maryam', 20: 'Ṭâ-Hâ', 21: 'Al-Anbiyâ', 23: 'Al-Mou-minoûn', 26: 'Ach-Chouʿarâ', 29: 'Al-ʿAnkaboût', 30: 'Ar-Roûm', 33: 'Al-Aḥzâb', 37: 'Aṣ-Ṣâffât', 38: 'Ṣâd', 39: 'Az-Zoumar', 49: 'Al-Ḥoujourât', 51: 'Adh-Dhâriyât', 54: 'Al-Qamar', 55: 'Ar-Raḥmân', 57: 'Al-Ḥadîd', 59: 'Al-Ḥachr', 68: 'Al-Qalam', 71: 'Noûḥ' },
    ref = r => { const [s, a] = r.split(':'), nm = SN[s] || (QD.names[s] || [])[0]; return `${nm ? esc(nm) + ' (' + s + ')' : s}, verset ${a}`; };
  const vt = r => { const [s, a] = r.split(':').map(Number), [ws, tr] = qvs(s, a), o = (tr.match(/«/g) || []).length, f = (tr.match(/»/g) || []).length; return [ws, o > f ? tr + '»' : f > o ? '«' + tr : tr]; };
  const mean = w => { const L = QD.lem[w[2]]; return ((L && L[1]) || '').split(/[,;]/)[0]; };
  const stopRead = () => { TH.tok = null; if (X.curAudio) X.curAudio.pause(); };
  /* Position dans une liste, retrouvée au retour */
  const pos = {}, keepPos = k => { const d = document.getElementById('ovl'); if (d) pos[k] = d.scrollTop; }, goPos = k => { const d = document.getElementById('ovl'); if (d) d.scrollTop = pos[k] || 0; pos[k] = 0; };
  function thList(k) {
    TH.k = k; TH.t = null; TH.from = 'list'; stopRead(); closeQ(); const l = TL.filter(t => t.k === k), dn = l.filter(t => X.S.lessons[t.id]?.done).length;
    ov('themes', head(k === 't' ? '🌌 Grands thèmes' : '🚢 Récits des prophètes', `${dn} sur ${l.length} réussis`) + `<div class="ovb">
      <p class="note">${k === 't' ? 'Choisis un sujet. Lis ses versets mot à mot, puis fais le petit test.' : 'Choisis un prophète. Lis son histoire dans les versets, puis fais le petit test.'}</p>
      <div class="thl">${l.map(t => { const s = X.S.lessons[t.id]; return `<button data-x="tho" data-j="${TL.indexOf(t)}"><span class="e">${t.em}</span><span><b>${esc(t.t)}</b><small>${t.v.length} versets</small></span>${s?.done ? `<span class="ok">✓ ${s.best} %</span>` : ''}</button>`; }).join('')}</div></div>`);
  }
  function thOpen(t) {
    TH.t = t; stopRead();
    const d = ov('themes', head(t.em + ' ' + esc(t.t), `${t.v.length} versets, puis un petit test`) + `<div class="ovb">
      <div class="fcard"><p>${esc(t.i)}</p></div>
      <p class="tapnote">Touche un mot pour son sens, sa racine et sa voix.</p>
      ${t.v.map(r => { const [ws, tr] = vt(r); return `<section class="thv"><h4><span>Sourate ${ref(r)}</span><button class="btn ghost" data-x="thp" data-r="${r}">${I.spk} Écouter</button></h4>
        <div class="mushaf" lang="ar"><span class="vs">${ws.map((w, i) => { const k = lemSt(w[2], w[0]), g = k === 'k-known' ? '' : mean(w) || (lookup(w[0]) || {}).fr || ''; return `<button class="qw ${k}" data-qw="${r}:${i + 1}"><span class="w">${wqm(w[0])}</span>${g ? `<span class="g">${esc(g.split(/[,;]/)[0])}</span>` : ''}</button>`; }).join('')}</span></div>
        <div class="fvs"><div class="tr">${esc(tr)}</div><details><summary>💡 Explication simple</summary><p>${esc((window.TAFV || {})[r] || '')}</p></details></div></section>`; }).join('')}
      <button class="btn" data-x="thq" style="width:100%">✏️ Faire le petit test</button>
      <p class="note" style="margin-top:14px">Traduction : Muhammad Hamidullah. Explications : <i>Al-Mukhtasar fi Tafsir al-Quran</i>, traduction française, QuranEnc.com. Mots : Quranic Arabic Corpus. Récitation mot à mot : Quran.com. La phrase de présentation et les questions du test sont écrites pour l’appli à partir de ces versets.</p></div>`);
    d && (d.scrollTop = 0);
  }
  async function thPlay(r) {
    const [s, a] = r.split(':').map(Number), ws = qvs(s, a)[0], tok = TH.tok = {};
    for (let i = 0; i < ws.length; i++) {
      if (TH.tok !== tok) return; const el = document.querySelector(`#ovl [data-qw="${r}:${i + 1}"]`);
      document.querySelectorAll('.qw.play').forEach(x => x.classList.remove('play')); if (el) { el.classList.add('play'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      try { await playFiles([audf(s, a, i + 1)]); } catch (e) { if (TH.tok === tok) await speak(ws[i][0]); }
    }
    document.querySelectorAll('.qw.play').forEach(x => x.classList.remove('play'));
  }
  function thQuiz(t) {
    stopRead(); closeQ(); const qs = t.q.map(([q, ok, ko, r]) => ({ q, ok, op: shuffle([ok, ...ko]), r }));
    const seen = new Set(), W = []; t.v.forEach(r => vt(r)[0].forEach(w => { const L = QD.lem[w[2]], m = mean(w); if (L && m && !seen.has(m)) { seen.add(m); W.push({ w: w[0], ar: L[0], m, n: L[3], r }); } }));
    shuffle(W.filter(x => x.n < 300)).slice(0, 4).forEach(x => qs.push({ q: 'Que veut dire ce mot ?', ar: x.ar, ok: x.m, op: shuffle([x.m, ...shuffle(W.filter(y => y.m !== x.m)).slice(0, 2).map(y => y.m)]), r: x.r }));
    if (t.v.length > 2) { const c = shuffle(t.v.filter(r => vt(r)[0].length <= 14)); if (c.length > 2) qs.push({ q: 'Que dit ce verset ?', ar: vt(c[0])[0].map(w => w[0]).join(' '), long: 1, ok: vt(c[0])[1], op: shuffle(c.slice(0, 3).map(r => vt(r)[1])), r: c[0] }); }
    TH.q = { qs, i: 0, ok: 0, a: null, title: t.t }; thQ();
  }
  function thQ() {
    const t = TH.t, Z = TH.q, n = Z.qs.length;
    if (Z.i >= n && Z.end) return Z.end(Math.round(Z.ok / n * 100));
    if (Z.i >= n) {
      const pc = Math.round(Z.ok / n * 100), good = pc >= 70, o = X.S.lessons[t.id] || {};
      if (!Z.saved) { Z.saved = 1; X.S.lessons[t.id] = Object.assign(o, { done: o.done || good, best: Math.max(o.best || 0, pc), at: today() }); if (good) planMark(t.id); addXP(good ? 10 : 4); save(); if (good) confetti(); }
      const l = TL.filter(x => x.k === t.k), nx = l[l.indexOf(t) + 1];
      ov('themes thq', head(t.em + ' ' + esc(t.t), 'Résultat') + `<div class="ovb" style="text-align:center">${scoreRing(pc)}<p class="qq">${Z.ok} sur ${n}</p><p>${good ? 'Tu as compris l’essentiel de ces versets.' : 'Relis les versets, puis réessaie.'}</p>
        <div class="row" style="flex-direction:column;gap:10px;margin-top:16px">${good && TH.from !== 'list' ? `<button class="btn" data-x="pnext">▶ ${planNext() === 'bilan' ? 'Faire le bilan' : 'Suite de la semaine'}</button>` : ''}${nx && good && TH.from === 'list' ? `<button class="btn" data-x="tho" data-j="${TL.indexOf(nx)}">Suivant : ${esc(nx.t)}</button>` : ''}<button class="btn ghost" data-x="tho" data-j="${TL.indexOf(t)}">Relire les versets</button><button class="btn ghost" data-x="thq">Refaire le test</button><button class="btn ghost" data-x="thb">${TH.from === 'home' ? 'Accueil' : TH.from === 'plan' ? 'Semaine ' + getPlan().n : t.k === 't' ? 'Tous les thèmes' : 'Tous les récits'}</button></div></div>`); return;
    }
    const q = Z.qs[Z.i];
    ov('themes thq', head('✏️ ' + esc(Z.title), `Question ${Z.i + 1} sur ${n}`) + `<div class="ovb"><p class="qq">${esc(q.q)}</p>${q.ar ? `<span class="qar" lang="ar" ${q.long ? 'style="font-size:calc(28px * var(--arz,1))"' : ''}>${esc(q.ar)}</span>` : ''}
      <div class="opts2">${q.op.map((o, j) => `<button data-x="tha" data-j="${j}" ${Z.a !== null ? 'disabled' : ''} class="${q.oa ? 'oa ' : ''}${Z.a === null ? '' : o === q.ok ? 'good' : j === Z.a ? 'bad' : ''}">${esc(o)}</button>`).join('')}</div>
      ${Z.a !== null ? `<div class="fvs" style="margin-top:16px"><b>${q.op[Z.a] === q.ok ? '✓ Bien !' : '✗ La bonne réponse est en vert.'}</b>${q.r ? `<div class="tr"><small>Sourate ${ref(q.r)}</small><br>${esc(vt(q.r)[1])}</div>` : `<span class="ar" lang="ar">${esc(q.it.ar)}</span><div class="tr">${esc(q.it.fr)}</div>`}</div><button class="btn" data-x="thn" style="width:100%;margin-top:6px">${Z.i + 1 < n ? 'Continuer' : 'Voir le résultat'}</button>` : ''}</div>`);
  }

  /* ---- Verset du jour : presque tous les mots sont connus, un nouveau au plus deux ---- */
  const VS = { p: null, show: 0, g: null };
  const TF = (s, a) => (window.TAFV || {})[s + ':' + a] || ((window.TAFSIR || {})[s] || [])[a - 1] || '';
  function vsOpen() { TH.t = null; VS.p = vPick(); VS.show = 0; VS.g = null; if (!VS.p) { toast('Apprends encore quelques mots : ton prochain verset arrive.'); return; } vsRender(); }
  function vsRender() {
    const r = VS.p.r, [s, a] = r.split(':').map(Number), [ws, tr] = vt(r), nw = new Set(VS.p.nw), done = VS.g !== null;
    ov('themes verset', head('🌙 Ton verset du jour', 'Sourate ' + ref(r)) + `<div class="ovb">
      <p class="note">${VS.show ? 'Compare avec ce que tu avais compris. Touche un mot pour sa racine.' : `Lis-le lentement et dis son sens avec tes mots.${nw.size ? ' Seul' + (nw.size > 1 ? 's les mots nouveaux sont traduits' : ' le mot nouveau est traduit') + '.' : ' Tu connais tous ses mots.'}`}</p>
      <div class="mushaf" lang="ar"><span class="vs">${ws.map((w, i) => { const L = QD.lem[w[2]], isN = L && nw.has(L[0]), m = mean(w) || (lookup(w[0]) || {}).fr || ''; return `<button class="qw ${lemSt(w[2], w[0])}" data-qw="${r}:${i + 1}"><span class="w">${wqm(w[0])}</span>${(VS.show || isN) && m ? `<span class="g">${esc(m.split(/[,;]/)[0])}</span>` : ''}</button>`; }).join('')}</span></div>
      ${VS.show ? `<div class="fvs"><div class="tr" style="font-size:18px">${esc(tr)}</div>${TF(s, a) ? `<details><summary>💡 Explication simple</summary><p>${esc(TF(s, a))}</p></details>` : ''}</div>` : ''}
      ${done ? `<div class="done-box"><b style="font-size:22px">${VS.g === 2 ? 'Verset compris' : 'Bien essayé'}</b>${nw.size ? `${nw.size > 1 ? 'Les mots nouveaux rejoignent' : 'Le mot nouveau rejoint'} tes révisions.` : VS.g < 2 ? 'Ce verset reviendra bientôt.' : 'Tu le reliras dans quelques semaines.'}</div>
        <div class="row" style="flex-direction:column;gap:10px"><button class="btn" data-x="vsgo">▶ La suite de ta séance</button><button class="btn ghost" data-x="vsnew">Un autre verset</button></div>`
      : VS.show ? `<p class="qq" style="margin:14px 0 8px">Avais-tu compris ?</p><div class="grades"><button class="btn ghost" data-x="vsg" data-j="0">Pas encore</button><button class="btn ghost" data-x="vsg" data-j="1">En partie</button><button class="btn" data-x="vsg" data-j="2">Oui</button></div>`
      : `<div class="row" style="flex-direction:column;gap:10px;margin-top:14px"><button class="btn" data-x="vsshow">Voir le sens</button><button class="btn ghost" data-x="thp" data-r="${r}">${I.spk} Écouter le verset</button></div>`}
      <p class="note" style="margin-top:16px">Traduction : Muhammad Hamidullah. Explication : <i>Al-Mukhtasar</i>, QuranEnc.com.</p></div>`);
  }
  function vsGrade(g) {
    VS.g = g; const S = X.S; S.vs = S.vs || {}; S.vs[VS.p.r] = { t: Date.now(), d: today(), g };
    VS.p.nw.forEach(k => { if (!S.cards[k]) S.cards[k] = { box: 0, due: window.MEM.plus(today(), 1), t: Date.now() }; });
    addXP(5); save(); sfx(g ? 'goal' : 'ok'); vsRender(); if (g === 2) sparkle(document.querySelector('#ovl .mushaf')); const b = document.querySelector('#ovl [data-x=vsgo]'); if (b) b.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }

  /* ---- Mots déjà connus : un test rapide, les mots reconnus ne sont plus à apprendre ---- */
  const TT = { l: [], i: 0, ok: 0, a: null, op: [], bad: 0 };
  function ttStart() { TH.t = null; TT.l = VOCALL.filter(it => !X.S.cards[it.ar] && !(TT.no || {})[it.ar]).sort((a, b) => a.rank - b.rank).slice(0, 20); TT.i = TT.ok = TT.bad = 0; TT.a = null; TT.no = TT.no || {}; if (!TT.l.length) { toast('Tu as déjà vu tous ces mots.'); return closeOv(); } ttNew(); ttRender(); }
  const ttNew = () => { const it = TT.l[TT.i]; TT.a = null; TT.op = it ? shuffle([it, ...window.MEM.traps(it, VOCALL, 'fr')]) : []; };
  function ttRender() {
    const it = TT.l[TT.i], n = TT.l.length;
    if (!it) { const more = VOCALL.filter(x => !X.S.cards[x.ar] && !TT.no[x.ar]).length;
      ov('themes test', head('🎯 Tes mots connus', 'Résultat') + `<div class="ovb" style="text-align:center">${scoreRing(Math.round(TT.ok / n * 100))}<p class="qq">${TT.ok} mot${TT.ok > 1 ? 's' : ''} reconnu${TT.ok > 1 ? 's' : ''} sur ${n}</p><p>${TT.ok ? 'Ils sont validés. Je les vérifierai une fois dans quelques jours, pour être sûr.' : 'Aucun souci : les leçons te les apprendront.'}</p><div class="row" style="flex-direction:column;gap:10px;margin-top:16px">${more && TT.ok >= n * .3 ? '<button class="btn" data-x="ttmore">▶ 20 mots de plus</button>' : ''}<button class="btn ${more && TT.ok >= n * .3 ? 'ghost' : ''}" data-x="back">Voir mes leçons</button></div></div>`); return; }
    ov('themes test', head('🎯 Tes mots connus', `Mot ${TT.i + 1} sur ${n}`) + `<div class="ovb"><p class="qq">Que veut dire ce mot ?</p><span class="qar" lang="ar">${esc(it.ar)}</span>
      <div class="opts2">${TT.op.map((o, j) => `<button data-x="tta" data-j="${j}" ${TT.a !== null ? 'disabled' : ''} class="${TT.a === null ? '' : o === it ? 'good' : j === TT.a ? 'bad' : ''}">${esc(o.fr)}</button>`).join('')}</div>
      ${TT.a === null ? '<button class="btn ghost" data-x="tta" data-j="-1" style="width:100%;margin-top:12px">Je ne sais pas</button>' : TT.op[TT.a] !== it ? '<button class="btn" data-x="ttn" style="width:100%;margin-top:12px">Continuer</button>' : ''}</div>`);
  }
  function ttAnswer(j) {
    if (TT.a !== null) return; TT.a = j; const it = TT.l[TT.i], ok = TT.op[j] === it;
    if (ok) { TT.ok++; const n = 3 + Math.floor(Math.random() * 6); X.S.cards[it.ar] = { box: 2, s: 6, d: 5, n: 1, l: today(), due: window.MEM.plus(today(), n), t: Date.now() }; save(); } else TT.no[it.ar] = 1;
    sfx(ok ? 'ok' : 'ko'); ttRender(); if (ok) { const i = TT.i; setTimeout(() => { if (TT.i === i && document.querySelector('#ovl.test')) { TT.i++; ttNew(); ttRender(); } }, 550); }
  }

  /* ---- Programme de la semaine ---- */
  function planView() {
    TH.t = null;
    const P = getPlan(), nx = planNext(), all = P.ids.length, dn = P.ids.filter(planOk).length;
    const left = X.C.filter(c => /^(medine|voc|grammaire)/.test(c.id)).flatMap(c => c.lessons).filter(l => !X.S.lessons[l.id]?.done).length + TL.filter(t => !X.S.lessons[t.id]?.done).length;
    const wk = Math.ceil(left / Object.values(RY[P.r][1]).reduce((a, b) => a + b, 0));
    ov('themes', head('🗓️ Semaine ' + P.n, nx ? `${dn} sur ${all} étapes` : 'Programme terminé') + `<div class="ovb">
      ${nx ? `<p class="note">Suis l’ordre, à ton rythme. Le bilan s’ouvre quand toutes les étapes sont faites, puis la semaine suivante se prépare selon tes résultats.</p>
      <div class="wks">${P.ids.concat('bilan').map(id => { const i = planInfo(id), ok = id !== 'bilan' && planOk(id); return `<button data-x="pgo" data-id="${id}" class="sec-${i.sec} ${ok ? 'ok' : id === nx ? 'cur' : id === 'bilan' ? 'lock' : ''}"><span class="e">${ok ? '✓' : i.em}</span><span><b>${esc(i.t)}</b><small>${esc(i.s)}</small></span></button>`; }).join('')}</div>
      <button class="btn" data-x="pnext" style="width:100%;margin-bottom:22px">▶ ${nx === 'bilan' ? 'Faire le bilan' : 'Continuer'}</button>
      <h3>Ton rythme</h3><div class="ryt">${RY.map(([n], j) => `<button data-x="pry" data-j="${j}" class="${j === P.r ? 'on' : ''}">${n}</button>`).join('')}</div>
      <p class="note">${Object.values(RY[P.r][1]).reduce((a, b) => a + b, 0)} étapes par semaine. Il te reste environ ${wk} semaine${wk > 1 ? 's' : ''} pour tout parcourir. L’appli ajuste ce rythme après chaque bilan ; tu peux le changer ici.</p>` : '<p>Tu as réussi toutes les étapes. Garde tes mots vivants avec les révisions.</p>'}
      ${P.h?.length ? `<h3>Tes semaines</h3><div class="fcard">${P.h.slice(-8).reverse().map(h => `<p style="margin:4px 0">Semaine ${h.n} : bilan ${h.p} %, ${h.c} étapes en ${h.j} jour${h.j > 1 ? 's' : ''}</p>`).join('')}</div>` : ''}</div>`);
  }
  const short = f => f.split(/[;(]/)[0].trim() || f;
  function bilan() {
    const P = getPlan(), W = [], seen = new Set(), add = it => { if (!it.ar || !it.fr) return; const f = short(it.fr); if (seen.has(f) || seen.has(it.ar)) return; seen.add(f); seen.add(it.ar); W.push({ ar: it.ar, fr: f }); };
    const G = P.ids.map(id => { const n = W.length, t = TL.find(x => x.id === id);
      if (t) return null;
      if (/^su-/.test(id)) (QD.q[id.slice(3)] || []).forEach(([ws]) => ws.forEach(w => { const L = QD.lem[w[2]]; if (L && L[1] && X.S.cards[L[0]]) add({ ar: L[0], fr: L[1] }); }));
      else (lessonByIdX(id)?.items || []).forEach(add);
      return shuffle(W.slice(n)); }).filter(g => g && g.length);
    const pick = []; for (let k = 0; pick.length < 12 && G.some(g => g.length > k); k++) G.forEach(g => { if (g[k] && pick.length < 12) pick.push(g[k]); });
    const near = (it, f) => { const n = it.ar.trim().split(/\s+/).length, c = shuffle(W.filter(x => x !== it && x[f] !== it[f])); return c.filter(x => (x.ar.trim().split(/\s+/).length > 1) === (n > 1)).concat(c).filter((x, i, a) => a.indexOf(x) === i).slice(0, 2); };
    const qs = pick.map((it, n) => n % 2 ? { q: 'Comment dit-on « ' + it.fr + ' » ?', oa: 1, ok: it.ar, op: shuffle([it.ar, ...near(it, 'ar').map(x => x.ar)]), it } : { q: 'Que veut dire ceci ?', ar: it.ar, long: /\s/.test(it.ar.trim()), ok: it.fr, op: shuffle([it.fr, ...near(it, 'fr').map(x => x.fr)]), it });
    const tq = P.ids.map(id => TL.find(t => t.id === id)).filter(Boolean).flatMap(t => shuffle(t.q).slice(0, 2)).map(([q, ok, ko, r]) => ({ q, ok, op: shuffle([ok, ...ko]), r }));
    TH.t = null; stopRead(); closeQ();
    TH.q = { qs: shuffle(qs.concat(tq)), i: 0, ok: 0, a: null, title: 'Bilan de la semaine ' + P.n, end: bilanEnd }; thQ();
  }
  function bilanEnd(p) {
    const Z = TH.q; if (!Z.res) { Z.res = planClose(p); addXP(15); sfx('goal'); if (p >= 60) confetti(); }
    const { days, old, r } = Z.res;
    const why = r > old ? `Très bien et rapide (${days} jour${days > 1 ? 's' : ''}) : je t’ajoute quelques étapes la semaine prochaine.` : r < old ? (p < 60 ? 'La semaine prochaine sera plus légère, pour bien ancrer les mots.' : 'Cette semaine a pris plus de temps : la prochaine sera plus légère.') : 'Le rythme te va bien, on le garde.';
    ov('themes thq', head('🏁 Bilan', 'Semaine terminée') + `<div class="ovb" style="text-align:center">${scoreRing(p)}<p>${why}</p>${Z.ok < Z.qs.length ? '<p class="note">Les mots manqués reviennent dans tes révisions dès aujourd’hui.</p>' : ''}
      <div class="row" style="flex-direction:column;gap:10px;margin-top:16px"><button class="btn" data-x="pview">Voir la semaine ${getPlan().n}</button><button class="btn ghost" data-x="close">Accueil</button></div></div>`);
  }
  const lessonByIdX = X.lessonById;
  /* Niveaux ouverts en surcouche, pour le geste retour */
  window.ovDepth = () => { const o = document.getElementById('ovl'); if (!o) return 0; if (!o.classList.contains('themes')) return 1; const q = o.classList.contains('thq') ? 1 : 0; return TH.t ? (TH.from === 'home' ? 1 : 2) + q : 1 + q; };
  window.ovBack = () => {
    const o = document.getElementById('ovl'), q = o && o.classList.contains('thq');
    if (!o || !o.classList.contains('themes')) return closeOv();
    if (q) return TH.t ? thOpen(TH.t) : planView();
    if (TH.t) return upTheme(); closeOv();
  };
  const upTheme = () => { const t = TH.t, f = TH.from; if (f === 'home') { TH.t = null; closeOv(); } else if (f === 'plan') { planView(); goPos('plan'); } else { thList(t.k); goPos(t.k); } };
  window.openPlan = planView; window.openBilan = bilan; window.openTheme = (id, from = 'plan') => { const t = TL.find(x => x.id === id); if (t) { TH.k = t.k; TH.from = from; thOpen(t); } };

  window.openVerset = vsOpen; window.openTest = ttStart;
  window.openDefi = () => defiStart(0);
  window.openSubtil = () => { SI = 0; subRender(); };
  window.openHF = hfStart;

  document.addEventListener('click', e => {
    const wk = e.target.closest('[data-wk]'); if (wk) { e.preventDefault(); e.stopPropagation(); planGo(wk.dataset.wk); return; }
    const o = e.target.closest('[data-ox]'); if (o) { e.preventDefault(); e.stopPropagation(); ({ test: ttStart, verset: vsOpen, defi: openDefi, subtil: openSubtil, hf: openHF, plan: planView, themes: () => thList('t'), recits: () => thList('p') })[o.dataset.ox](); return; }
    const x = e.target.closest('#ovl [data-x]'); if (!x) return;
    e.preventDefault(); e.stopPropagation(); const a = x.dataset.x, j = +x.dataset.j;
    if (a === 'close') return closeOv();
    if (a === 'back') return ovBack();
    if (a === 'vsshow') { VS.show = 1; return vsRender(); }
    if (a === 'vsg') return vsGrade(j);
    if (a === 'vsnew') { stopRead(); return vsOpen(); }
    if (a === 'vsgo') { closeOv(); return sessNext('vs'); }
    if (a === 'tta') return ttAnswer(j);
    if (a === 'ttn') { TT.i++; ttNew(); return ttRender(); }
    if (a === 'ttmore') return ttStart();
    if (a === 'pgo') { keepPos('plan'); return planGo(x.dataset.id); }
    if (a === 'pnext') return planGo(planNext(), TH.t && TH.from === 'home' ? 'home' : 'plan');
    if (a === 'pry') { planRhythm(j); sfx('tap'); return planView(); }
    if (a === 'pview') return planView();
    if (a === 'tho') { if (!TH.t) keepPos(TL[j].k); return thOpen(TL[j]); }
    if (a === 'thb') return TH.t ? upTheme() : thList(TH.k);
    if (a === 'thp') { closeQ(); return thPlay(x.dataset.r); }
    if (a === 'thq') return thQuiz(TH.t);
    if (a === 'tha') { const q = TH.q.qs[TH.q.i]; if (TH.q.a !== null) return; TH.q.a = j; const ok = q.op[j] === q.ok; if (ok) TH.q.ok++; sfx(ok ? 'ok' : 'ko'); if (!ok && q.it && TH.q.end) { const c = X.S.cards[q.it.ar]; X.S.cards[q.it.ar] = Object.assign(c ? window.MEM.grade(c, 1, today()) : { box: 0 }, { due: today(), t: Date.now() }); save(); } thQ(); if (ok) sparkle(document.querySelector('.opts2 .good')); const c = document.querySelector('#ovl [data-x=thn]'); if (c) c.scrollIntoView({ block: 'end', behavior: 'smooth' }); return; }
    if (a === 'thn') { TH.q.i++; TH.q.a = null; return thQ(); }
    if (a === 'din') { const b = D.bank[j]; if (!D.ans.includes(b)) { D.ans.push(b); sfx('tap'); D.ok = null; } return defiCheck(); }
    if (a === 'dout') { D.ans.splice(j, 1); D.ok = null; return defiRender(); }
    if (a === 'dlisten') { const [s, v] = D.k, ws = QD.q[s][v - 1][0]; playFiles(ws.map((_, i) => audf(s, v, i + 1))).catch(() => speak(ws.map(w => w[0]).join(' '))); return; }
    if (a === 'dshow') { const [s, v] = D.k, ws = QD.q[s][v - 1][0]; D.shown = true; D.tries++; D.ans = ws.map((w, i) => D.bank.find(b => b.i === i)); return defiCheck(); }
    if (a === 'dnext') return defiStart((D.off || 0) + 1);
    if (a === 'ssay') return speak(x.dataset.w);
    if (a === 'sprev') { SI = Math.max(0, SI - 1); return subRender(); }
    if (a === 'snext') { if (SI < SUBTIL.length - 1) { SI++; return subRender(); } addXP(3); return closeOv(); }
    if (a === 'hfplay') { HF.on = !HF.on; if (HF.on) { unlock(); hfLoop(); } else { HF.tok = null; try { speechSynthesis.cancel(); } catch (e) {} if (X.curAudio) X.curAudio.pause(); HA.pause(); } return hfRender(); }
    if (a === 'hfnext' || a === 'hfprev') { HF.tok = null; try { speechSynthesis.cancel(); } catch (e) {} if (X.curAudio) X.curAudio.pause(); HA.pause(); HF.i = Math.max(0, Math.min(HF.list.length - 1, HF.i + (a === 'hfnext' ? 1 : -1))); HF.show = false; if (HF.on) { unlock(); hfLoop(); } else hfRender(); return; }
  });

  /* Un mot arabe trop large pour sa case est réduit juste ce qu'il faut (petits écrans, grand texte) */
  let fitT = 0;
  const fit = () => { fitT = 0; document.querySelectorAll('#app .opt, #app .rrow > div, #app .rrow .ar, #app .node .c.ar').forEach(b => {
    if (b.dataset.fit || !b.clientWidth) return; b.dataset.fit = 1; const a = b.classList.contains('ar') ? b : b.querySelector('.ar'); if (!a) return;
    for (let k = 0; k < 6 && (b.scrollWidth > b.clientWidth + 1 || a.scrollWidth > a.clientWidth + 1 && a.clientWidth); k++) a.style.setProperty('font-size', parseFloat(getComputedStyle(a).fontSize) * .92 + 'px', 'important');
  }); };
  const askFit = () => { if (!fitT) fitT = requestAnimationFrame(fit); };
  new MutationObserver(askFit).observe(document.getElementById('app'), { childList: true, subtree: true });
  document.fonts && document.fonts.ready.then(() => { document.querySelectorAll('[data-fit]').forEach(x => delete x.dataset.fit); askFit(); });
})();
