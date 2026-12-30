/* Nouveautés 5, 7, 8 : défi du verset, subtilités, écoute mains libres. Chargé après le script principal. */
(() => {
  const X = window.APPX; if (!X) return; const { QD, C, esc, I, shuffle, nrm, lookup, sfx, today, addXP, save, confetti, playFiles, audf, speak, toast, sparkle, scoreRing, lemSt, qvs, closeQ, wqm, sessNext, vDone, vPick, wKnown, wLearn, VOCALL, RY, getPlan, planOk, planNext, planInfo, planGo, planClose, planRhythm, planMark } = X;
  const ov0 = (cls, html) => { const o = document.getElementById('ovl'); if (o) o.remove(); const d = document.createElement('div'); d.id = 'ovl'; d.className = 'ovl ' + cls; if (o) d.style.animation = 'none'; d.innerHTML = html; document.body.appendChild(d); document.body.classList.add('ovl-open'); d.scrollTop = 0; return d; };
  /* un écran qui s'ouvre par-dessus est une nouvelle feuille : elle se tourne ; le même écran redessiné ne bouge pas */
  const ov = (cls, html) => { const o = document.getElementById('ovl'), t = (html.match(/<b>(.*?)<\/b>/) || [])[1]; let d; const f = () => { d = ov0(cls, html); d.dataset.t = t; }; o && (o.dataset.t === t) || !window.turnScreen ? f() : turnScreen(1, f); return d; };
  window.closeOv = () => { closeQ(); TH.tok = null; const d = document.getElementById('ovl'); if (d) d.remove(); document.body.classList.remove('ovl-open'); earStop(); if (d) if (d.matches('.ear,.mem')) { const y = scrollY; X.rerender(); scrollTo(0, y); } else d.classList.contains('test') ? X.rerender() : X.refresh(); HF.on = false; try { speechSynthesis.cancel(); } catch (e) {} if (X.curAudio) { X.curAudio.pause(); } try { HA.pause(); } catch (e) {} };
  const head = (t, sub) => `<header class="ovh"><button class="ovx" data-x="back" aria-label="Retour">${I.back}</button><div><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</div></header>`;
  X.ov = ov; X.head = head;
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
      ${done ? `<p class="fb ok">${D.shown ? 'Voici le bon ordre. Demain, un nouveau verset !' : D.tries ? '✓ Trouvé !' : '🎉 Parfait du premier coup !'}</p><div class="dwords">${ws.map(w => { const f = mean(w); return `<button data-x="ssay" data-w="${esc(w[0])}"><b lang="ar">${esc(w[0])}</b><small>${esc(f || '·')}</small></button>`; }).join('')}</div>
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

  /* ---- Comprendre à l'oreille : un verset récité, texte caché, on cherche le sens puis on vérifie ---- */
  const EA = new Audio(), ER = { q: [], i: 0, show: 0, ok: 0, again: new Set(), tok: null, first: 0 }, EDAYS = [1, 3, 7, 16, 35, 80]; EA.preload = 'auto';
  const earD = n => X.addDays(n), earDue = c => /^\d/.test(c.due) ? c.due : window.MEM.plus(today(new Date(c.t || 0)), c.b ? EDAYS[c.b - 1] : 1), kn = ws => ws.filter(w => lemSt(w[2], w[0]) === 'k-known').length / ws.length;
  const earBtn = st => { const b = document.querySelector('#ovl .earp'); if (b) { b.classList.toggle('on', !!st); b.setAttribute('aria-label', st ? 'Arrêter' : 'Réécouter'); } const l = document.getElementById('earl'); if (l) l.textContent = st === 2 ? 'Chargement…' : ''; };
  window.earStop = () => { if (window.mmStop) mmStop(); const on = !!ER.tok; ER.tok = null; clearInterval(ER.h); EA.pause(); if (on && X.curAudio) X.curAudio.pause(); document.querySelectorAll('#ovl .qw.play').forEach(x => x.classList.remove('play')); earBtn(0); };
  async function earWords(s, a, tok) { const ws = qvs(s, a)[0]; earBtn(1); for (let i = 0; i < ws.length; i++) { if (ER.tok !== tok) return; try { await playFiles([audf(s, a, i + 1)]); } catch (e) { if (ER.tok === tok) await speak(ws[i][0]); } } if (ER.tok === tok) earStop(); }
  function earPlay() {
    earStop(); if (X.curAudio) X.curAudio.pause(); const [s, a] = ER.q[ER.i], tok = ER.tok = {}, T = window.TURKI && TURKI[s];
    if (!X.tk.on || !T || (navigator.onLine === false && !X.tk.blob[s])) return earWords(s, a, tok);
    const u = X.tk.blob[s] || X.tk.url(s), t0 = T[a - 1], t1 = a < T.length ? T[a] - .08 : 1e9; let ready = 0;
    const seek = () => { if (Math.abs(EA.currentTime - t0) > .3) EA.currentTime = t0; };
    EA.onloadedmetadata = seek; EA.onended = () => { if (ER.tok === tok) earStop(); };
    EA.onerror = () => { if (ER.tok === tok) { clearInterval(ER.h); if (!ER.said) { ER.said = 1; toast('Sans internet, je récite mot à mot.', 3500); } earWords(s, a, tok); } };
    if (EA.dataset.u !== u || EA.error) { EA.src = u; EA.dataset.u = u; } try { EA.currentTime = t0; } catch (e) {}
    earBtn(2); EA.play().catch(e => { if (ER.tok === tok && e.name === 'NotAllowedError') earStop(); });
    ER.h = setInterval(() => { if (ER.tok !== tok) return; const t = EA.currentTime; if (!ready) { if (EA.readyState < 3 || EA.seeking || t < t0 - .5 || t > t0 + 2) return; ready = 1; earBtn(1); } if (t >= t1) earStop(); }, 50);
  }
  const earMine = () => Object.keys(X.S.my || {}).map(Number).filter(s => QD.names[s]);
  /* D'abord les versets à revoir, puis ceux de ses sourates (les mieux connus en premier), puis des versets dont il connaît tous les mots */
  function earPick(n = 8) {
    const E = X.S.ear || {}, my = earMine(), t = today(), due = Object.keys(E).filter(r => earDue(E[r]) <= t).sort((a, b) => earDue(E[a]) < earDue(E[b]) ? -1 : 1).map(r => r.split(':').map(Number)).filter(([s, a]) => { try { return !!qvs(s, a); } catch (e) { return false; } }).slice(0, n);
    const mine = []; my.forEach(s => { for (let a = 1; a <= QD.nb[s]; a++) { if (E[s + ':' + a]) continue; let v; try { v = qvs(s, a); } catch (e) {} if (v && v[0].length > 1 && v[0].length <= 18) mine.push([s, a, Math.round(kn(v[0]) * 5) + Math.random() * .9]); } });
    const out = due.concat(mine.sort((a, b) => b[2] - a[2]).slice(0, n - due.length)); if (out.length < n) { const o = []; for (const r in QD.v || {}) { const s = +r.split(':')[0], w = QD.v[r][0]; if (my.includes(s) || E[r] || w.length < 3 || w.length > 9 || kn(w) < 1) continue; o.push(r.split(':').map(Number)); } out.push(...shuffle(o).slice(0, n - out.length)); }
    return shuffle(out.map(x => x.slice(0, 2)));
  }
  const EL = [[1, ...Array.from({ length: 22 }, (_, i) => 114 - i)], [...Array.from({ length: 15 }, (_, i) => 92 - i)], [67, 36, 18, 55, 56, 73, 74, 75, 76, 62, 63, 61, 59, 48, 44, 32, 19, 12, 2, 3]];
  function earChoose() {
    earStop(); const my = X.S.my || {}, b = s => `<button data-x="earmy" data-j="${s}" aria-pressed="${!!my[s]}">${esc(QD.names[s][0])}<small>${esc(QD.names[s][1])}</small></button>`, rest = earMine().filter(s => !EL.flat().includes(s));
    ov('ear', head('🎧 Comprendre à l’oreille', 'Tes sourates')).insertAdjacentHTML('beforeend', `<div class="ovb"><p class="note">Touche les sourates que tu connais. Al-Turki t’en récitera des versets.</p><div class="earg">${rest.map(b).join('')}${EL.map((l, i) => `<h3>${['Les plus courtes', 'La suite du Juz Amma', 'Souvent apprises'][i]}</h3>${l.map(b).join('')}`).join('')}</div><button class="btn earok" data-x="eargo">Commencer</button></div>`);
  }
  async function earStart() {
    const d = ov('ear', head('🎧 Comprendre à l’oreille') + '<div class="soon">Préparation des versets…</div>'); ER.first = 1; X.S.ear = X.S.ear || {}; save();
    if (X.tk.on) await X.tk.load().catch(() => {}); await Promise.all(earMine().map(s => X.loadSura(s).catch(() => {}))); await Promise.all(earMine().map(s => X.tk.on && X.tk.ready(s)));
    if (!d.isConnected) return; ER.q = earPick(); ER.n = ER.q.length; ER.i = 0; ER.ok = 0; ER.show = 0; ER.again = new Set(); earRender(); if (ER.n) earPlay();
  }
  function earRender() {
    closeQ(); if (ER.i >= ER.q.length) return earEnd(); const [s, a] = ER.q[ER.i], [ws, tr] = vt(s + ':' + a), nm = QD.names[s][0], bis = ER.i >= ER.n;
    const taf = ((X.SX[s] || {}).taf || (window.TAFSIR || {})[s] || [])[a - 1];
    ov('ear', head('🎧 Comprendre à l’oreille', bis ? 'On réécoute' : `Verset ${ER.i + 1} sur ${ER.n}`) + (ER.show ? `<div class="ovb"><section class="thv"><h4><span>${esc(nm)}, verset ${a}</span><button class="btn ghost" data-x="earp">${I.spk} Réécouter</button></h4>
      <div class="mushaf" lang="ar"><span class="vs">${ws.map((w, i) => { const g = mean(w) || (lookup(w[0]) || {}).fr || ''; return `<button class="qw ${lemSt(w[2], w[0])}" data-qw="${s}:${a}:${i + 1}"><span class="w">${wqm(w[0])}</span>${g ? `<span class="g">${esc(g)}</span>` : ''}</button>`; }).join('')}</span></div>
      <div class="fvs"><div class="tr">${esc(tr)}</div>${taf ? `<details><summary>💡 Expliquer</summary><p>${esc(taf)}</p></details>` : ''}</div></section>
      <p class="qq" style="text-align:center">Avais-tu compris ?</p><div class="earf"><button class="btn ghost" data-x="earno">Pas encore</button><button class="btn" data-x="earyes">Oui</button></div></div>`
      : `<div class="ovb earb"><p class="qq">Que dit ce verset ?</p><button class="earp" data-x="earp" aria-label="Réécouter">🎧</button><p class="note" id="earl" style="min-height:22px;margin:0"></p><p class="note" style="margin:0">Écoute, cherche le sens dans ta tête, puis vérifie.<br>${esc(nm)}</p><button class="btn" data-x="earshow">Voir le sens</button></div>`));
  }
  function earMark(ok) {
    const r = ER.q[ER.i].join(':'), E = X.S.ear = X.S.ear || {}, c = E[r] || { b: 0 }, bis = ER.i >= ER.n; earStop(); sfx(ok ? 'ok' : 'tap');
    if (!bis) { const b = ok ? Math.min((c.b || 0) + 1, 6) : 0; E[r] = { b, due: earD(ok ? EDAYS[b - 1] : 1), t: Date.now() }; if (ok) ER.ok++; else if (!ER.again.has(r)) { ER.again.add(r); ER.q.push(ER.q[ER.i]); } save(); }
    ER.i++; ER.show = 0; if (ER.i >= ER.q.length) { addXP(5); save(); } earRender(); if (ER.i < ER.q.length) earPlay();
  }
  function earEnd() {
    const tot = Object.values(X.S.ear || {}).filter(c => c.b > 0).length, no = ER.n - ER.ok;
    ov('ear', head('🎧 Comprendre à l’oreille', ER.n ? 'Terminé' : '')).insertAdjacentHTML('beforeend', `<div class="ovb" style="text-align:center">${ER.n ? `${scoreRing(Math.round(ER.ok / ER.n * 100))}<p class="qq">${ER.ok} verset${ER.ok > 1 ? 's' : ''} compris sur ${ER.n}</p><p>${no ? `${no > 1 ? 'Les ' + no + ' autres reviendront' : 'L’autre reviendra'} demain.` : 'Bravo ! Ils reviendront plus tard, pour vérifier.'}</p><p class="note">En tout : ${tot} verset${tot > 1 ? 's' : ''} compris à l’oreille.</p>` : '<p class="qq">Tout est à jour.</p><p>Ajoute une sourate, ou reviens demain pour réécouter.</p>'}
      <div class="row" style="flex-direction:column;gap:10px;margin-top:16px">${ER.n ? '<button class="btn" data-x="eargo">Encore des versets</button>' : ''}<button class="btn ${ER.n ? 'ghost' : ''}" data-x="earset">Changer mes sourates</button><button class="btn ghost" data-x="back">Terminer</button></div></div>`);
  }
  const openEar = () => X.S.ear && earMine().length ? earStart() : earChoose();

  /* ---- Subtilités ---- */
  let SI = 0;
  function subRender() {
    const L = window.SUBTIL || [], c = L[SI];
    ov('subtil', head('💎 Subtilités', `Carte ${SI + 1} sur ${L.length}`) + `<div class="ovb">
      <div class="scard"><div class="spair" lang="ar">${c.a.map(w => `<button data-x="ssay" data-w="${esc(w)}">${esc(w)}</button>`).join('<span>≠</span>')}</div>
      <h3>${esc(c.t)}</h3><p>${c.x}</p>
      <div class="sverse"><span class="ar" lang="ar">${esc(c.v)}</span><span class="note">« ${esc(c.vf)} »<br>Sourate ${ref(c.r)}</span></div><p class="note" style="margin:12px 0 0">D’après : ${esc(c.src)}.<br>Traduction du verset : Hamidullah, édition révisée.</p></div>
      <div class="row" style="justify-content:space-between;margin-top:14px"><button class="btn ghost" data-x="sprev" ${SI ? '' : 'disabled'}>‹ Précédente</button><button class="btn" data-x="snext">${SI < L.length - 1 ? 'Suivante ›' : 'Terminer'}</button></div>
    </div>`);
  }

  /* ---- Écoute mains libres ---- */
  const HF = { on: false, i: 0, list: [] };
  window.mainsLibres = () => HF.on;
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
  const TL = window.THEMES || [], ref = r => { const [s, a] = r.split(':'), nm = (QD.names[s] || [])[0]; return `${nm ? esc(nm) + ' (' + s + ')' : s}, verset ${a}`; };
  const vt = r => { const [s, a] = r.split(':').map(Number), [ws, tr] = qvs(s, a), o = (tr.match(/«/g) || []).length, f = (tr.match(/»/g) || []).length; return [ws, o > f ? tr + '»' : f > o ? '«' + tr : tr]; };
  const mean = w => X.wSens(w);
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
      <div class="fcard thc">${t.c.map(([r, x]) => `<p>« ${esc(x)} » <small>${r}</small></p>`).join('')}</div>
      <p class="tapnote">Touche un mot pour son sens, sa racine et sa voix.</p>
      ${t.v.map(r => { const [ws, tr] = vt(r); return `<section class="thv"><h4><span>Sourate ${ref(r)}</span><button class="btn ghost" data-x="thp" data-r="${r}">${I.spk} Écouter</button></h4>
        <div class="mushaf" lang="ar"><span class="vs">${ws.map((w, i) => { const k = lemSt(w[2], w[0]), g = k === 'k-known' ? '' : mean(w) || (lookup(w[0]) || {}).fr || ''; return `<button class="qw ${k}" data-qw="${r}:${i + 1}"><span class="w">${wqm(w[0])}</span>${g ? `<span class="g">${esc(g)}</span>` : ''}</button>`; }).join('')}</span></div>
        <div class="fvs"><div class="tr">${esc(tr)}</div><details><summary>💡 Explication simple</summary><p>${esc((window.TAFV || {})[r] || '')}</p></details></div></section>`; }).join('')}
      <button class="btn" data-x="thq" style="width:100%">✏️ Faire le petit test</button>
      <p class="note" style="margin-top:14px">Traduction : Muhammad Hamidullah. Explications : <i>Al-Mukhtasar fi Tafsir al-Quran</i>, traduction française, QuranEnc.com. Mots : Quranic Arabic Corpus. Récitation mot à mot : Quran.com. En haut : citations de ces versets. Les questions du test sont écrites pour l’appli ; chaque réponse montre le verset.</p></div>`);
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
    const seen = new Set(), W = []; t.v.forEach(r => vt(r)[0].forEach(w => { const L = QD.lem[w[2]], m = mean(w); if (L && m && !seen.has(m)) { seen.add(m); W.push({ w: w[0], ar: w[0].replace(/[\u06D6-\u06DC\u06DE]/g, '').trim(), m, n: L[3], r }); } }));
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
        <div class="row" style="flex-direction:column;gap:10px;margin-top:16px">${good && TH.from !== 'list' && TH.from !== 'book' ? `<button class="btn" data-x="pnext">▶ ${planNext() === 'bilan' ? 'Faire le bilan' : 'Suite de la semaine'}</button>` : ''}${nx && good && (TH.from === 'list' || TH.from === 'book') ? `<button class="btn" data-x="tho" data-j="${TL.indexOf(nx)}">Suivant : ${esc(nx.t)}</button>` : ''}<button class="btn ghost" data-x="tho" data-j="${TL.indexOf(t)}">Relire les versets</button><button class="btn ghost" data-x="thq">Refaire le test</button><button class="btn ghost" data-x="thb">${TH.from === 'home' ? 'Bibliothèque' : TH.from === 'book' ? 'Sommaire' : TH.from === 'plan' ? 'Semaine ' + getPlan().n : t.k === 't' ? 'Tous les thèmes' : 'Tous les récits'}</button></div></div>`); return;
    }
    const q = Z.qs[Z.i];
    ov('themes thq', head('✏️ ' + esc(Z.title), `Question ${Z.i + 1} sur ${n}`) + `<div class="ovb"><p class="qq">${esc(q.q)}</p>${q.ar ? `<span class="qar" lang="ar" ${q.long ? 'style="font-size:calc(28px * var(--arz,1))"' : ''}>${esc(q.ar)}</span>` : ''}
      <div class="opts2">${q.op.map((o, j) => `<button data-x="tha" data-j="${j}" ${Z.a !== null ? 'disabled' : ''} class="${q.oa ? 'oa ' : ''}${Z.a === null ? '' : o === q.ok ? 'good' : j === Z.a ? 'bad' : ''}">${esc(o)}</button>`).join('')}</div>
      ${Z.a !== null ? `<div class="fvs" style="margin-top:16px"><b>${q.op[Z.a] === q.ok ? '✓ Bien !' : '✗ La bonne réponse est en vert.'}</b>${q.r ? `<div class="tr"><small>Sourate ${ref(q.r)}</small><br>${esc(vt(q.r)[1])}</div>` : `<span class="ar" lang="ar">${esc(q.it.ar)}</span><div class="tr">${esc(q.it.fr)}</div>`}</div><button class="btn" data-x="thn" style="width:100%;margin-top:6px">${Z.i + 1 < n ? 'Continuer' : 'Voir le résultat'}</button>` : ''}</div>`);
  }

  /* ---- Verset du jour : presque tous les mots sont connus, un nouveau au plus deux ---- */
  const VS = { p: null, show: 0, g: null };
  const TF = (s, a) => (window.TAFV || {})[s + ':' + a] || ((window.TAFSIR || {})[s] || [])[a - 1] || ((X.SX[s] || {}).taf || [])[a - 1] || '';
  function vsOpen() { TH.t = null; VS.p = vPick(); VS.show = 0; VS.g = null; if (!VS.p) { toast('Apprends encore quelques mots : ton prochain verset arrive.'); return; } vsRender(); const r = VS.p.r, s = +r.split(':')[0]; X.loadSura(s).then(() => { if (VS.show && VS.p.r === r && document.querySelector('#ovl.verset')) vsRender(); }, () => {}); }
  function vsRender() {
    const r = VS.p.r, [s, a] = r.split(':').map(Number), [ws, tr] = vt(r), nw = new Set(VS.p.nw), done = VS.g !== null;
    ov('themes verset', head('🌙 Ton verset du jour', 'Sourate ' + ref(r)) + `<div class="ovb">
      <p class="note">${VS.show ? 'Compare avec ce que tu avais compris. Touche un mot pour sa racine.' : `Lis-le lentement et dis son sens avec tes mots.${nw.size ? ' Seul' + (nw.size > 1 ? 's les mots nouveaux sont traduits' : ' le mot nouveau est traduit') + '.' : ' Tu connais tous ses mots.'}`}</p>
      <div class="mushaf" lang="ar"><span class="vs">${ws.map((w, i) => { const L = QD.lem[w[2]], isN = L && nw.has(L[0]), m = mean(w) || (lookup(w[0]) || {}).fr || ''; return `<button class="qw ${lemSt(w[2], w[0])}" data-qw="${r}:${i + 1}"><span class="w">${wqm(w[0])}</span>${(VS.show || isN) && m ? `<span class="g">${esc(m)}</span>` : ''}</button>`; }).join('')}</span></div>
      ${VS.show ? `<div class="fvs"><div class="tr" style="font-size:calc(17px*var(--z))">${esc(tr)}</div>${TF(s, a) ? `<details><summary>💡 Explication simple</summary><p>${esc(TF(s, a))}</p></details>` : ''}</div>` : ''}
      ${done ? `<div class="done-box"><b style="font-size:calc(22px*var(--z))">${VS.g === 2 ? 'Verset compris' : 'Bien essayé'}</b>${nw.size ? `${nw.size > 1 ? 'Les mots nouveaux rejoignent' : 'Le mot nouveau rejoint'} tes révisions.` : VS.g < 2 ? 'Ce verset reviendra bientôt.' : 'Tu le reliras dans quelques semaines.'}</div>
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

  /* ---- Un verset, sans le français : on écoute, on cherche l'idée, le français reste caché derrière un appui ---- */
  const SF = { r: null, fin: 0 };
  function sfOpen() {
    const p = X.sfPick(); if (!p) return toast('Coche une sourate que tu connais dans Coran : tes versets viendront de là.');
    TH.t = null; SF.r = p.r; SF.fin = 0; ER.show = 0; ER.q = [p.r.split(':').map(Number)]; ER.i = 0; sfRender();
    if (window.TURKI || !X.tk.on) return earPlay();
    X.tk.load().catch(() => {}).then(() => { if (SF.r === p.r && document.querySelector('#ovl.sfr')) earPlay(); });
  }
  function sfRender() {
    const [ws, tr] = vt(SF.r), son = `<button class="earp sfs" data-x="earp" aria-label="Réécouter">${I.spk}<span class="a">Réécouter</span><span class="b">Arrêter</span></button><p class="note" id="earl"></p>`, ar = `<p class="sfa" lang="ar">${ws.map(w => wqm(w[0])).join(' ')}</p>`;
    ov('sfr', head('Un verset, sans le français', 'Sourate ' + ref(SF.r)) + (SF.fin ? `<div class="ovb sfb"><p class="note">Était-ce bien ton idée ?</p>${ar}<p class="sft">${esc(tr)}</p><p class="note">Termine en l’écoutant une dernière fois.</p>${son}<div class="sfz"><button class="btn" data-x="sfgo">▶ La suite de ta séance</button><p class="note">Traduction : Muhammad Hamidullah.</p></div></div>`
      : `<div class="ovb sfb">${son}${ar}<p class="qq">De quoi ça parle ?</p><p class="note">Une idée ou une image suffit.</p><button class="sff" data-x="sffr" aria-expanded="false">Toucher pour voir le français</button><div class="sfz"><button class="btn" data-x="sfok">J’ai l’idée</button></div></div>`));
  }
  function sfFr(b) { const o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o); b.innerHTML = o ? `<span>${esc(vt(SF.r)[1])}<small>Toucher pour le cacher</small></span>` : 'Toucher pour voir le français'; }
  function sfEnd() { earStop(); SF.fin = 1; const S = X.S; S.sf = S.sf || {}; if (!X.sfDone()) addXP(5); S.sf[SF.r] = { d: today(), t: Date.now() }; save(); sfx('ok'); sfRender(); }
  window.openSansFr = sfOpen;

  /* ---- Mémoriser une sourate : chaque verset 20 fois, puis par quatre, puis la page ; le lendemain, on relit d'abord. Méthode du cheikh Abdul Muhsin al-Qasim ----
     S.mem = { sourate: { c: { 'a-b': fois }, l dernier verset appris, d son jour, n et wd relecture (fois, jour où elle est finie), p page, r remise à zéro, t } } */
  const MN = 20, MM = { s: 0, p: 0, sc: 'list', k: null, rel: 0, re: -1, vue: 'tout', tok: null, on: 0 };
  const mmi = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, MI = { pa: '<path d="M8 5v14M16 5v14"/>', un: '<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>', ok: '<path d="m5 12 5 5L20 7"/>', li: '<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>' };
  const mmG = s => (X.S.mem || {})[s] || { c: {} }, mmSet = f => { const S = X.S; S.mem = S.mem || {}; const m = S.mem[MM.s] = S.mem[MM.s] || { c: {} }; f(m); m.t = Date.now(); save(); };
  /* les étapes d'une page : les versets par quatre (cinq plutôt que d'en laisser un seul), chaque groupe récité ensemble, puis le tout */
  const mmEt = ([x, y]) => { const o = []; for (let a = x, b; a <= y; a = b + 1) { b = Math.min(a + 3, y); if (y - b === 1) b = y; for (let i = a; i <= b; i++) o.push([i, i]); if (b > a && !(a === x && b === y)) o.push([a, b]); } if (y > x) o.push([x, y]); return o; };
  const mmPg = () => X.pagesOf(MM.s), mmP = () => mmPg()[MM.p], mmK = e => e.join('-'), mmC = (m, e) => m.c[mmK(e)] || 0, mmOk = (m, e) => mmC(m, e) >= MN;
  const mmNom = e => { const [x, y] = mmP(), [a, b] = e; return a === b ? 'Verset ' + a : a === x && b === y ? (mmPg().length > 1 ? 'La page entière' : 'La sourate entière') : `Versets ${a} à ${b} ensemble`; };
  const mmBas = t => t[0].toLowerCase() + t.slice(1), mmTit = () => (QD.names[MM.s] || ['Sourate ' + MM.s])[0];
  /* ce qu'il faut relire avant la suite : la partie de la page apprise jusqu'au dernier verset, une fois après chaque jour d'apprentissage */
  const mmRel = m => { if (!m.l || !(m.d < today()) || m.wd > m.d) return null; const p = mmPg().find(([x, y]) => m.l >= x && m.l <= y); let a = m.l; while (a > p[0] && mmOk(m, [a - 1, a - 1])) a--; return [a, m.l]; };
  const mmR = () => MM.rel || MM.k, mmN = () => { const m = mmG(MM.s); return MM.rel ? m.n || 0 : MM.re >= 0 ? MM.re : mmC(m, MM.k); };
  const mmPut = v => { v = Math.max(0, Math.min(MN, v)); if (!MM.rel && MM.re >= 0) { MM.re = v; return; } mmSet(m => { if (MM.rel) m.n = v; else m.c[mmK(MM.k)] = v; }); };
  function mmOpen(s, p) {
    X.stopSura(); closeQ(); TH.t = null; MM.s = s; const m = mmG(s), P = mmPg(); MM.p = Math.min(p ?? m.p ?? 0, P.length - 1); MM.sc = 'list';
    X.loadSura(s).catch(() => {}).then(() => { try { qvs(s, 1); } catch (e) { return toast('Cette sourate demande internet la première fois.'); } if (X.tk.on) { X.tk.load().catch(() => {}); X.tk.ready(s); } mmList(); });
  }
  function mmList() {
    mmStop(); closeQ(); MM.sc = 'list'; const m = mmG(MM.s), P = mmPg(), pg = mmP(), E = mmEt(pg), nx = E.find(e => !mmOk(m, e)), rl = mmRel(m), nb = P[P.length - 1][1], fait = m.d === today();
    const c = (k, t, p, b) => `<section class="rep mmr"><span>${k}</span><b>${t}</b><p>${p}</p>${b}</section>`, bt = (a, t) => `<button class="btn" data-x="${a}">${t}</button>`, en = nx && mmC(m, nx);
    const go = nx && `<button class="btn${fait ? ' ghost' : ''}" data-x="mmgo" data-k="${mmK(nx)}">${en ? 'Reprendre' : fait ? 'Continuer : ' + mmBas(mmNom(nx)) : 'Commencer'}</button>`;
    ov('mem', head('Mémoriser ' + esc(mmTit()), P.length > 1 ? `Page ${MM.p + 1} sur ${P.length}, versets ${pg[0]} à ${pg[1]}` : `Sourate ${MM.s}, ${nb} versets`) + `<div class="ovb">
      ${rl ? c('À faire maintenant', 'Relire d’abord ' + (rl[0] === rl[1] ? 'le verset ' + rl[0] : `les versets ${rl[0]} à ${rl[1]}`), m.n ? `Tu en es à ${m.n} sur ${MN}.` : 'Encore 20 fois, pour bien fixer avant la suite.', bt('mmrel', m.n ? 'Reprendre' : 'Commencer'))
      : !nx ? c('Bravo', P.length > 1 ? 'Tu as fait toute la page' : 'Tu as fait toute la sourate', 'Relis-la de temps en temps pour ne pas l’oublier.', MM.p + 1 < P.length ? `<button class="btn" data-x="mmpg" data-j="${MM.p + 1}">Page suivante</button>` : `<button class="btn" data-x="mmgo" data-k="${mmK(E[E.length - 1])}">La réciter encore</button>`)
      : fait && !en ? c('C’est fait pour aujourd’hui', 'À demain', 'Demain, tu commenceras par relire ce que tu sais déjà.', go)
      : c('À faire maintenant', mmNom(nx), en ? `Tu en es à ${en} sur ${MN}.` : 'À réciter 20 fois.', go)}
      ${P.length > 1 ? `<div class="mmpg"><button data-x="mmpg" data-j="${MM.p - 1}" ${MM.p ? '' : 'disabled'} aria-label="Page précédente">‹</button><span>Page ${MM.p + 1} sur ${P.length}</span><button data-x="mmpg" data-j="${MM.p + 1}" ${MM.p + 1 < P.length ? '' : 'disabled'} aria-label="Page suivante">›</button></div>` : ''}
      <h3>Toutes les étapes</h3><div class="mml">${E.map(e => { const ok = mmOk(m, e), g = e[0] !== e[1]; return `<button data-x="mmgo" data-k="${mmK(e)}" class="${ok ? 'ok ' : ''}${g ? 'gr ' : ''}${e === nx && !rl && !fait ? 'cur' : ''}"><i>${ok ? mmi(MI.ok) : g ? mmi(MI.li) : e[0]}</i><b>${mmNom(e)}</b><small>${mmC(m, e)} / ${MN}</small></button>`; }).join('')}</div>
      <p class="note" style="margin-top:14px">Méthode du cheikh Abdul Muhsin al-Qasim, imam de la mosquée du Prophète à Médine. Il conseille aussi de réciter devant un enseignant : l’appli compte, elle ne corrige pas.</p>
      ${Object.keys(m.c).length ? '<button class="mmz" data-x="mmz">Remettre cette sourate à zéro</button>' : ''}</div>`);
  }
  function mmStep(k, rel) {
    mmStop(); closeQ(); const m = mmG(MM.s); MM.sc = 'step'; MM.vue = 'tout'; MM.rel = rel ? mmRel(m) : 0; if (rel && !MM.rel) return mmList();
    if (!rel) { MM.k = k; MM.re = mmOk(m, k) ? 0 : -1; } else MM.re = -1; if (rel) MM.p = mmPg().findIndex(([x, y]) => m.l >= x && m.l <= y); if (m.p !== MM.p) mmSet(q => { q.p = MM.p; });
    const [a, b] = mmR(), fr = []; for (let i = a; i <= b; i++) fr.push(qvs(MM.s, i)[1]); MM.fr = fr;
    ov('mem mms', head(rel ? 'Relire avant la suite' : mmNom(k), esc(mmTit()) + (rel ? a === b ? ', verset ' + a : `, versets ${a} à ${b}` : '')) + `<div class="ovb mmb"><div class="mmt" data-fixe>
      <div class="mmseg" role="group" aria-label="Texte affiché">${[['tout', 'Texte'], ['debut', 'Début'], ['cache', 'Caché']].map(([v, t]) => `<button data-x="mmv" data-v="${v}">${t}</button>`).join('')}</div>
      <div class="mma tj" lang="ar"></div>${(X.SX[MM.s] || {}).tj ? X.tjLegend() : '<p class="note">Les couleurs du tajwid demandent internet la première fois.</p>'}<button class="sff mmf" data-x="mmfr" aria-expanded="false">Voir le sens</button></div>
      <div class="mmd"><div class="mmrow"><button class="mmk" data-x="mmson"></button><button class="mmo" data-x="mmplus"></button><button class="mmk" data-x="mmoins">${mmi(MI.un)}Annuler</button></div><p id="mmd"></p></div></div>`);
    mmTxt(); mmCnt();
  }
  function mmTxt() {
    const [a, b] = mmR(), el = document.querySelector('#ovl .mma'); if (!el) return; let n = 0, h = ''; const tj = (X.SX[MM.s] || {}).tj;
    for (let i = a; i <= b; i++) { const ws = qvs(MM.s, i)[0]; n += ws.length; h += `<p data-v="${i}">${ws.map((w, j) => (b > a && j === ws.length - 1 ? '<span class="mmw">' : '') + (MM.vue === 'tout' || (MM.vue === 'debut' && !j) ? `<button data-qw="${MM.s}:${i}:${j + 1}">${tj ? X.tjHTML(w[0], tj[i - 1][j]) : wqm(w[0])}</button>` : `<u aria-hidden="true">${wqm(w[0])}</u>`)).join(' ')}${b > a ? `<i class="mmn">${i}</i></span>` : ''}</p>`; }
    el.innerHTML = h; el.style.setProperty('--f', n <= 8 ? 1 : n <= 24 ? .8 : .68); document.querySelectorAll('#ovl .mmseg button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === MM.vue)); mmMark();
  }
  function mmCnt() {
    const v = mmN(), r = document.querySelector('#ovl .mmo'); if (!r) return; r.style.setProperty('--p', v / MN * 100); r.innerHTML = `<span><b>${v}</b><small>sur ${MN}</small></span>`; r.setAttribute('aria-label', `J’ai récité une fois. ${v} sur ${MN}`); document.querySelector('#ovl [data-x=mmoins]').disabled = !v;
    document.getElementById('mmd').textContent = !v ? 'Récite, puis touche le rond.' : v < 8 ? 'Récite en regardant le texte.' : v < 15 ? 'Essaie avec « Début ».' : 'Essaie avec le texte caché.';
  }
  function mmPlus() { if (MM.sc !== 'step') return; mmPut(mmN() + 1); if (mmN() >= MN) mmFin(); else { sfx('tap'); mmCnt(); } }
  function mmFin() {
    mmStop(); closeQ(); const rel = MM.rel, e = mmR(), re = MM.re >= 0; MM.sc = 'fin';
    if (rel) mmSet(m => { m.n = 0; m.wd = today(); }); else if (!re) mmSet(m => { m.d = today(); m.l = e[1]; });
    addXP(5); const m = mmG(MM.s), E = mmEt(mmP()), nx = E.find(q => !mmOk(m, q)), un = e[0] === e[1], suite = nx ? `<button class="btn${rel ? '' : ' ghost'}" data-x="mmgo" data-k="${mmK(nx)}">${rel ? 'Passer à la suite' : 'Continuer'} : ${mmBas(mmNom(nx))}</button>` : '';
    ov('mem', head(rel ? 'Relecture terminée' : mmNom(e), esc(mmTit())) + `<div class="ovb mmfin"><div class="mmed">${mmi(MI.ok)}</div><p class="mmq">20 sur 20</p><p>${!nx ? `Tu as fini toutes les étapes de cette ${mmPg().length > 1 ? 'page' : 'sourate'}.` : rel ? 'Tu peux maintenant apprendre la suite.' : un ? 'Un verset par jour suffit. Tu le reliras demain avant d’en apprendre un autre.' : 'Tu les reliras demain avant d’en apprendre d’autres.'}</p>
      <div class="mmx">${rel ? suite + `<button class="btn ghost" data-x="back">M’arrêter là</button>` : `<button class="btn" data-x="back">Terminer pour aujourd’hui</button>${suite}`}</div></div>`);
    sfx('goal'); if (!nx && !rel && !re) confetti(); else sparkle(document.querySelector('#ovl .mmed'));
  }
  /* La récitation tourne en boucle sur l'étape ; chaque passage complet compte pour une fois */
  const mmMark = v => { MM.on = v || 0; const [a, b] = mmR() || [0, 0]; document.querySelectorAll('#ovl .mma p').forEach(p => { const o = +p.dataset.v === MM.on && b > a; if (o && !p.classList.contains('on')) { const s = p.closest('.mmt'), z = s.scrollHeight > s.clientHeight + 4 && getComputedStyle(s).overflowY !== 'visible' ? s : p.closest('.ovl'), r = p.getBoundingClientRect(), y = z.getBoundingClientRect(), d = z === s ? y.bottom : document.querySelector('#ovl .mmd').getBoundingClientRect().top, h = z === s ? y.top : document.querySelector('#ovl .ovh').getBoundingClientRect().bottom; if (r.bottom > d - 6 || r.top < h) z.scrollBy({ top: r.height > d - h ? r.top - h - 6 : r.bottom > d - 6 ? r.bottom - d + 14 : r.top - h - 6 }); } p.classList.toggle('on', o); }); const k = document.querySelector('#ovl [data-x=mmson]'); if (k) { k.classList.toggle('on', !!MM.tok); k.innerHTML = MM.tok ? mmi(MI.pa) + 'Arrêter' : I.spk + 'Écouter'; } };
  window.mmStop = () => { if (!MM.tok) return; MM.tok = null; clearInterval(MM.h); clearTimeout(MM.w); EA.pause(); if (X.curAudio) X.curAudio.pause(); mmMark(); };
  async function mmWords(tok) { const [a, b] = mmR(), s = MM.s; while (MM.tok === tok) { for (let i = a; i <= b; i++) { mmMark(i); const ws = qvs(s, i)[0]; for (let j = 0; j < ws.length; j++) { if (MM.tok !== tok) return; try { await playFiles([audf(s, i, j + 1)]); } catch (e) { if (MM.tok === tok) await speak(ws[j][0]); } } } if (MM.tok !== tok) return; mmPlus(); await new Promise(r => setTimeout(r, 450)); } }
  function mmPlay() {
    earStop(); closeQ(); if (X.curAudio) X.curAudio.pause(); const [a, b] = mmR(), s = MM.s, tok = MM.tok = {}, T = window.TURKI && TURKI[s]; mmMark(a);
    if (!X.tk.on || !T || (navigator.onLine === false && !X.tk.blob[s])) return mmWords(tok);
    const u = X.tk.blob[s] || X.tk.url(s), t0 = T[a - 1], t1 = b < T.length ? T[b] - .08 : 1e9; let att = 1;
    const cale = () => { if (Math.abs(EA.currentTime - t0) > .1) try { EA.currentTime = t0; } catch (e) {} }, va = () => { att = 1; cale(); EA.play().catch(e => { if (MM.tok === tok && e.name === 'NotAllowedError') mmStop(); }); };
    const tour = () => { if (MM.tok !== tok || att) return; att = 1; EA.pause(); mmPlus(); if (MM.tok !== tok) return; mmMark(a); MM.w = setTimeout(() => { if (MM.tok === tok) va(); }, 450); };
    EA.onloadedmetadata = () => { if (MM.tok === tok) cale(); }; EA.onended = tour;
    EA.onerror = () => { if (MM.tok === tok) { clearInterval(MM.h); if (!ER.said) { ER.said = 1; toast('Sans internet, je récite mot à mot.', 3500); } mmWords(tok); } };
    if (EA.dataset.u !== u || EA.error) { EA.src = u; EA.dataset.u = u; } va();
    MM.h = setInterval(() => { if (MM.tok !== tok) return clearInterval(MM.h); const t = EA.currentTime; if (att) { if (EA.paused || EA.readyState < 3 || EA.seeking || t < t0 - .5 || t > t0 + 2) return; att = 0; } if (t >= t1) return tour(); let v = a; while (v < b && T[v] <= t + .05) v++; if (v !== MM.on) mmMark(v); }, 50);
  }
  function mmClick(a, x) {
    const j = +x.dataset.j;
    if (a === 'mmgo') return mmStep(x.dataset.k.split('-').map(Number));
    if (a === 'mmrel') return mmStep(null, 1);
    if (a === 'mmpg') { MM.p = j; mmList(); const o = document.getElementById('ovl'); if (o) o.scrollTop = 0; return; }
    if (a === 'mmplus') return mmPlus();
    if (a === 'mmoins') { mmPut(mmN() - 1); sfx('tap'); return mmCnt(); }
    if (a === 'mmson') return MM.tok ? mmStop() : mmPlay();
    if (a === 'mmv') { closeQ(); MM.vue = x.dataset.v; sfx('tap'); const o = MM.on; mmTxt(); return mmMark(o); }
    if (a === 'mmfr') { const o = x.getAttribute('aria-expanded') !== 'true'; x.setAttribute('aria-expanded', o); x.innerHTML = o ? `<span>${MM.fr.map(esc).join(' ')}<small>Traduction : Muhammad Hamidullah</small></span>` : 'Voir le sens'; return; }
    if (a === 'mmz') { if (!x.dataset.sur) { x.dataset.sur = 1; x.textContent = 'Toucher encore pour tout effacer'; return; } X.S.mem[MM.s] = { c: {}, r: Date.now(), t: Date.now() }; save(); MM.p = 0; return mmList(); }
  }
  /* Entrées : dans chaque sourate, et en haut de « Lire le Coran » pour reprendre celle en cours */
  const mmBtn = (s, p, t, d) => `<button class="mmin" data-mm="${s}"${p === null ? '' : ` data-p="${p}"`}><span><b>${t}</b><small>${d}</small></span><i>›</i></button>`;
  X.mmSura = (s, p) => { const m = mmG(s), E = mmEt(X.pagesOf(s)[p]).filter(e => e[0] === e[1]), n = E.filter(e => mmOk(m, e)).length; return mmBtn(s, p, 'Mémoriser', n ? `${n} verset${n > 1 ? 's' : ''} sur ${E.length} appris${X.pagesOf(s).length > 1 ? ' dans cette page' : ''}` : 'Chaque verset 20 fois, avec les couleurs du tajwid'); };
  X.mmCoran = () => { const M = X.S.mem || {}, s = Object.keys(M).filter(k => M[k].l || Object.values(M[k].c || {}).some(Boolean)).sort((a, b) => M[b].t - M[a].t)[0]; if (!s) return ''; const sv = [MM.s, MM.p]; MM.s = +s; const m = mmG(s), r = mmRel(m); MM.p = Math.min(m.p || 0, mmPg().length - 1); const nx = mmEt(mmP()).find(e => !mmOk(m, e)), d = r ? 'Relire d’abord ce que tu as appris' : !nx ? 'Terminée, à relire de temps en temps' : m.d === today() && !mmC(m, nx) ? 'C’est fait pour aujourd’hui' : mmNom(nx), t = mmTit(); [MM.s, MM.p] = sv; return mmBtn(s, null, 'Mémoriser ' + esc(t), d); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-mm]'); if (b) { e.preventDefault(); e.stopPropagation(); mmOpen(+b.dataset.mm, b.dataset.p === undefined ? undefined : +b.dataset.p); } });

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
      ${nx ? `<p class="note">Ces leçons sont prises dans Cours et Coran. Si tu en réussis une là-bas, elle est cochée ici aussi. Le bilan s’ouvre quand toutes les étapes sont faites, puis la semaine suivante se prépare selon tes résultats.</p>
      <div class="wks">${P.ids.concat('bilan').map(id => { const i = planInfo(id), ok = id !== 'bilan' && planOk(id); return `<button data-x="pgo" data-id="${id}" class="sec-${i.sec} ${ok ? 'ok' : id === nx ? 'cur' : id === 'bilan' ? 'lock' : ''}"><span class="e">${ok ? '✓' : i.em}</span><span><b>${esc(i.t)}</b><small>${esc(i.s)}</small></span></button>`; }).join('')}</div>
      <button class="btn" data-x="pnext" style="width:100%;margin-bottom:22px">▶ ${nx === 'bilan' ? 'Faire le bilan' : 'Continuer'}</button>
      <h3>Ton rythme</h3><div class="ryt">${RY.map(([n], j) => `<button data-x="pry" data-j="${j}" class="${j === P.r ? 'on' : ''}">${n}</button>`).join('')}</div>
      <p class="note">${Object.values(RY[P.r][1]).reduce((a, b) => a + b, 0)} étapes par semaine. Il te reste environ ${wk} semaine${wk > 1 ? 's' : ''} pour tout parcourir. L’appli ajuste ce rythme après chaque bilan ; tu peux le changer ici.</p>` : '<p>Tu as réussi toutes les étapes. Garde tes mots vivants avec les révisions.</p>'}
      ${P.h?.length ? `<h3>Tes semaines</h3><div class="fcard">${P.h.slice(-8).reverse().map(h => `<p style="margin:4px 0">Semaine ${h.n} : bilan ${h.p} %, ${h.c} étapes en ${h.j} jour${h.j > 1 ? 's' : ''}</p>`).join('')}</div>` : ''}</div>`);
  }
  /* Comment tout s'organise : trois idées, chacune mène à son écran */
  function aideView() {
    const st = (n, t, p, a, b) => `<section class="aid"><i>${n}</i><div><b>${t}</b><p>${p}</p><button class="btn ghost" ${a}>${b}</button></div></section>`;
    ov('themes', head('Comment tout s’organise', '') + `<div class="ovb"><p class="aid0">Chaque jour, touche « Commencer » sur la page Aujourd’hui : tout s’enchaîne dans le bon ordre. Voici ce qu’il y a derrière.</p>
      ${st(1, 'Cours : toutes tes leçons', 'La méthode de Médine d’un côté. De l’autre, les mots du Coran, la grammaire et l’écriture. Tu les ouvres quand tu veux.', 'data-x="aig" data-j="2"', 'Voir mes cours')}
      ${st(2, 'Semaine : les prochaines leçons', 'L’appli en choisit quelques-unes dans tes cours, avec un thème du Coran. Ce sont les mêmes leçons, rien n’est en double. Le bilan de fin de semaine vérifie ce que tu as vu.', 'data-x="aip"', 'Voir ma semaine')}
      ${st(3, 'Réviser : tous tes mots ensemble', 'Chaque leçon réussie y dépose ses mots, ceux de Médine comme les autres. Il n’y a qu’un seul endroit pour réviser.', 'data-x="aig" data-j="3"', 'Réviser')}
</div>`);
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
  window.ovDepth = () => { const o = document.getElementById('ovl'); if (!o) return 0; if (o.classList.contains('mem')) return MM.sc === 'list' ? 1 : 2; if (!o.classList.contains('themes')) return 1; const q = o.classList.contains('thq') ? 1 : 0; return TH.t ? (TH.from === 'home' || TH.from === 'book' ? 1 : 2) + q : 1 + q; };
  window.ovBack = () => {
    const o = document.getElementById('ovl'), q = o && o.classList.contains('thq');
    if (o && o.classList.contains('mem') && MM.sc !== 'list') return mmList();
    if (!o || !o.classList.contains('themes')) return closeOv();
    if (q) return TH.t ? thOpen(TH.t) : planView();
    if (TH.t) return upTheme(); closeOv();
  };
  { const b = window.ovBack; window.ovBack = () => turnScreen(-1, b); }
  const upTheme = () => { const t = TH.t, f = TH.from; if (f === 'home' || f === 'book') { TH.t = null; closeOv(); } else if (f === 'plan') { planView(); goPos('plan'); } else { thList(t.k); goPos(t.k); } };
  window.openPlan = planView; window.openBilan = bilan; window.openTheme = (id, from = 'plan') => { const t = TL.find(x => x.id === id); if (t) { TH.k = t.k; TH.from = from; thOpen(t); } };

  window.openVerset = vsOpen; window.openTest = ttStart;
  window.openDefi = () => defiStart(0);
  window.openSubtil = () => { SI = 0; subRender(); };
  window.openHF = hfStart;

  document.addEventListener('click', e => {
    const wk = e.target.closest('[data-wk]'); if (wk) { e.preventDefault(); e.stopPropagation(); planGo(wk.dataset.wk); return; }
    const o = e.target.closest('[data-ox]'); if (o) { e.preventDefault(); e.stopPropagation(); ({ ear: openEar, test: ttStart, verset: vsOpen, defi: openDefi, subtil: openSubtil, hf: openHF, plan: planView, aide: aideView, themes: () => thList('t'), recits: () => thList('p') })[o.dataset.ox](); return; }
    const x = e.target.closest('#ovl [data-x]'); if (!x) return;
    e.preventDefault(); e.stopPropagation(); const a = x.dataset.x, j = +x.dataset.j;
    if (a === 'close') return closeOv();
    if (a === 'back') return ovBack();
    if (a === 'aig') return document.querySelector(`#ong [data-ong="${j}"]`).click();
    if (a === 'aip') return planView();
    if (a === 'earmy') { const S = X.S; S.my = S.my || {}; if (S.my[j]) { delete S.my[j]; (S.myx = S.myx || {})[j] = Date.now(); } else S.my[j] = Date.now(); x.setAttribute('aria-pressed', !!S.my[j]); sfx('tap'); return save(); }
    if (a === 'eargo') { if (!earMine().length) return toast('Choisis au moins une sourate.'); return earStart(); }
    if (a === 'earset') return earChoose();
    if (a === 'earp') { closeQ(); return ER.tok && !ER.show ? earStop() : earPlay(); }
    if (a === 'earshow') { ER.show = 1; const on = ER.tok; earRender(); if (on) earBtn(1); return; }
    if (a === 'earyes' || a === 'earno') return earMark(a === 'earyes');
    if (a === 'vsshow') { VS.show = 1; return vsRender(); }
    if (a === 'vsg') return vsGrade(j);
    if (a === 'vsnew') { stopRead(); return vsOpen(); }
    if (a.startsWith('mm')) return mmClick(a, x);
    if (a === 'sffr') return sfFr(x);
    if (a === 'sfok') return sfEnd();
    if (a === 'sfgo') { closeOv(); return sessNext('sf'); }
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
/* ---------- La feuille ---------- */
/* Une feuille de papier tenue par la spirale. Le papier ne s'étire pas : il se plie le long de droites. Tirée par un coin, elle s'enroule en cône :
   toutes les droites de pli partent d'un même point A de la ligne de la spirale, et la feuille est découpée en secteurs plans le long de ces droites.
   v = 1 : à plat à droite ; v = 0 : retournée à gauche. La feuille peut dépasser de la page (onglet) */
window.Tourne = (() => { const PI = Math.PI, D = 2300;
  /* W : largeur de la page ; T : largeur de l'onglet qui dépasse, entre les hauteurs y0 et y1 ; xc : où se trouve l'œil ; coin : -1 tirée par le haut, 1 par le bas, 0 par le milieu */
  function feuille(st, W, H, recto, verso, { T = 0, y0 = 0, y1 = 0, xc = 0, coin = .4 } = {}) {
    const F = W + T, n = Math.max(16, Math.min(24, Math.ceil(W / 22))), div = c => { const d = document.createElement('div'); d.className = c; return d; };
    const sg = coin < 0 ? 1 : -1, fW = Math.max(.05, Math.min(.85, Math.abs(coin) * .85)), ha = W / Math.tan(fW), ay = sg > 0 ? -ha : H + ha, fF = Math.atan(F / ha);
    const L = [recto, verso].map(p => { const off = !p.isConnected; if (off) { p.style.visibility = 'hidden'; st.append(p); } const o = p.getBoundingClientRect(), E = [...p.querySelectorAll('*')], a = E.map(e => { if (e.ownerSVGElement) return null; const q = e.getBoundingClientRect(); return [q.left - o.left, q.right - o.left, q.top - o.top, q.bottom - o.top]; }), m = new Map(E.map((e, j) => [e, a[j]]));
      /* un élément n'est vidé que si tout ce qu'il contient est hors du secteur */ for (let j = E.length - 1; j >= 0; j--) { const y = a[j], z = m.get(E[j].parentNode); if (y && z) { z[0] = Math.min(z[0], y[0]); z[1] = Math.max(z[1], y[1]); z[2] = Math.min(z[2], y[2]); z[3] = Math.max(z[3], y[3]); } } if (off) { p.remove(); p.style.visibility = ''; } return { E, a, v: E.map(() => false) }; });
    /* ombres portées : à droite (0) et à gauche (1) de la spirale */
    const zc = div('bzc'), z0 = div('bz'), z1 = div('bz'), g = div('bg feuil'), noir = d => `linear-gradient(${d}deg,rgba(20,10,0,.42),rgba(20,10,0,.34) 55%,rgba(20,10,0,.12) 82%,transparent)`;
    zc.style.cssText = `left:${-W}px;width:${2 * W}px`; z0.style.cssText = `left:${W}px;top:0;width:${W}px;height:${H}px;transform-origin:0 0;background:${noir(90)}`; z1.style.cssText = `left:${W}px;top:0;width:${W}px;height:${H}px;transform-origin:0 0;background:${noir(90)}`; zc.append(z0, z1); st.append(zc);
    /* les droites de pli : angle depuis la spirale, vu de A */
    const cuts = [...Array(n + 1)].map((_, j) => j * fW / n); if (T) cuts.push((fW + fF) / 2, fF + 1e-4);
    const N = v => +v.toFixed(9), dist = (f, [u, y]) => u * Math.cos(f) - sg * (y - ay) * Math.sin(f);
    const coupe = (P, f) => { const R = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], a = f(p), b = f(q); if (a >= 0) R.push(p); if (a * b < 0) { const r = a / (a - b); R.push([p[0] + (q[0] - p[0]) * r, p[1] + (q[1] - p[1]) * r]); } }); return R; };
    const cop = [], bands = [], face = (p, { E, a, v }, tr, ok) => { const f = div('fac'), q = document.createElement('div'); a.forEach((x, m) => { if (x) { const h = !ok(x); if (h !== v[m]) E[m].classList.toggle('hx', v[m] = h); } }); const c = p.cloneNode(true); cop.push(c); q.append(c); q.style.cssText = `transform-origin:0 0;transform:${tr}`; f.append(q); return f; };
    for (let j = 0; j < cuts.length - 1; j++) for (const [xa, xb, ya, yb, tab] of T ? [[0, W, 0, H], [W - 1, F, y0, y1, 1]] : [[0, W, 0, H]]) {
      let P = coupe([[xa, ya], [xb, ya], [xb, yb], [xa, yb]], p => dist(cuts[j], p)); P = coupe(P, p => (j === cuts.length - 2 ? 9 : 2.5) - dist(cuts[j + 1], p)); if (P.length < 3) continue;
      /* le secteur dans son propre repère, couché le long de son pli : son calque reste étroit */
      const f = sg * (cuts[j] + cuts[j + 1]) / 2, c = Math.cos(f), s = Math.sin(f), Q = P.map(([u, y]) => [u * c - y * s, u * s + y * c]), p0 = Math.min(...Q.map(q => q[0])), q0 = Math.min(...Q.map(q => q[1])), w = Math.max(...Q.map(q => q[0])) - p0, h = Math.max(...Q.map(q => q[1])) - q0; if (w < .5 || h < 1) continue;
      const b = div('bt'), s1 = document.createElement('s'), s2 = document.createElement('s'); b.style.cssText = `left:0;top:0;width:${w.toFixed(2)}px;height:${h.toFixed(2)}px;transform-origin:0 0`;
      /* découpe dessinée dans l'image du secteur, jamais sur le calque qui bouge : l'appareil n'a plus rien à masquer pendant le mouvement */
      const bord = `polygon(${Q.map(q => `${(q[0] - p0).toFixed(2)}px ${(q[1] - q0).toFixed(2)}px`).join()})`; for (const z of [s1, s2]) { const i = document.createElement('i'); i.style.clipPath = bord; z.append(i); }
      const vu = mir => ([l, r, t, d]) => { if (mir) [l, r] = [F - r, F - l]; const X = [l * c - t * s, r * c - t * s, l * c - d * s, r * c - d * s], Y = [l * s + t * c, r * s + t * c, l * s + d * c, r * s + d * c]; return Math.max(...X) > p0 - 6 && Math.min(...X) < p0 + w + 6 && Math.max(...Y) > q0 - 6 && Math.min(...Y) < q0 + h + 6; };
      const A = face(recto, L[0], `matrix(${N(c)},${N(s)},${N(-s)},${N(c)},${N(-p0)},${N(-q0)})`, vu(0)), B = face(verso, L[1], `matrix(${N(-c)},${N(-s)},${N(-s)},${N(c)},${N(F * c - p0)},${N(F * s - q0)})`, vu(1)); B.classList.add('nv'); for (const z of [A, B]) { z.style.clipPath = bord;  } b.append(A, B, s1, s2); g.append(b);
      bands.push({ j, b, A, B, s1, s2, bk: false, ex: [c, -s], ey: [s, c], o: [p0 * c + q0 * s, -p0 * s + q0 * c], m: [P.reduce((z, p) => z + p[0], 0) / P.length, P.reduce((z, p) => z + p[1], 0) / P.length] });
    }
    for (const { E, v } of L) E.forEach((e, m) => { if (v[m]) e.classList.remove('hx'); }); st.append(g);
    /* tenu : 1 quand le doigt mène le coin, 0 quand la feuille retombe seule et que son bord traîne dans l'air */
    const t = { g, bands, cop, a: null, lo: 0, hi: 1, tenu: .35 }, cy = H * .72;
    const angle = (k, s) => { const q = Math.sin(PI * k), c = (1 - t.tenu) * Math.sin(2 * PI * k) + t.tenu * q; return Math.max(0, Math.min(PI, PI * k + 1.35 * c * (Math.pow(Math.min(1, s), 1.2) - .42) + .2 * q * Math.sin(PI * Math.min(1, s)) * -Math.cos(PI * k) * Math.abs(c))); };
    /* la feuille dans l'espace : chaque droite de pli a une direction ; entre deux droites, un plan. Longueurs et angles du papier sont conservés */
    const forme = k => { const M = []; let d = [0, sg, 0]; for (let j = 0; j < cuts.length - 1; j++) { const f = cuts[j], e = cuts[j + 1], a = angle(k, (f + e) / 2 / fW), ca = Math.cos(a), sa = Math.sin(a), r = ca * d[0] + sa * d[2], x = [ca - r * d[0], -r * d[1], sa - r * d[2]], l = Math.hypot(...x), z = e - f, d2 = d.map((q, i) => Math.cos(z) * q + Math.sin(z) * x[i] / l);
        const u1 = Math.sin(f), v1 = sg * Math.cos(f), u2 = Math.sin(e), v2 = sg * Math.cos(e), dt = u1 * v2 - u2 * v1, U = d.map((q, i) => (q * v2 - d2[i] * v1) / dt), V = d.map((q, i) => (d2[i] * u1 - q * u2) / dt); M.push({ U, V, n: [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]] }); d = d2; } return M; };
    const ici = ({ U, V }, [u, y]) => [u * U[0] + (y - ay) * V[0], ay + u * U[1] + (y - ay) * V[1], u * U[2] + (y - ay) * V[2]];
    const point = (M, p) => { const f = Math.atan2(p[0], sg * (p[1] - ay)); let j = 0; while (j < M.length - 1 && cuts[j + 1] < f) j++; return ici(M[j], p); };
    /* où en est la feuille quand le point p du papier est vu à l'abscisse x */
    t.cherche = (p, x) => { let a = 0, b = 1; for (let i = 0; i < 13; i++) { const k = (a + b) / 2, q = point(forme(k), p); if (xc + (q[0] - xc) * D / (D - q[2]) > x) a = k; else b = k; } return 1 - (a + b) / 2; };
    /* lumière venue de la gauche : dos dans l'ombre quand la feuille est levée */
    const ombre = (m, dos) => { const i = (-.34 * m[0] + .94 * m[2]) * (dos ? -1 : 1); return Math.max(0, Math.min(.5, (.94 - i) * (dos ? .17 : .34))); };
    /* l'ombre : un trapèze, plus large du côté du coin qui se lève */
    const trap = (z, xa, xb) => { const w = Math.abs(xb) / Math.max(1, Math.abs(xa)), r = Math.max(.2, Math.min(5, w)); xa = Math.sign(xb || xa) * Math.max(1, Math.abs(xa), Math.abs(xb) / 5); xb = Math.sign(xa) * Math.abs(xa) * r;
      const s = 1 / r, G = (s - 1) / H; z.style.transform = `matrix3d(${N(xa / W)},0,0,0,0,${N(s)},0,${N(G)},0,0,1,0,0,0,0,1)`; };
    t.set = v => {
      v = Math.max(0, Math.min(1, v)); t.a = v; const k = 1 - v, M = forme(k), R = cuts.map((_, j) => { const p = M[Math.max(0, j - 1)].n, q = M[Math.min(M.length - 1, j)].n; return [(p[0] + q[0]) / 2, 0, (p[2] + q[2]) / 2]; });
      for (const e of bands) { const m = M[e.j], O = ici(m, e.o), C = ici(m, e.m), X = m.U.map((q, i) => q * e.ex[0] + m.V[i] * e.ex[1]), Y = m.U.map((q, i) => q * e.ey[0] + m.V[i] * e.ey[1]), vue = [xc - C[0], cy - C[1], D - C[2]], fc = (m.n[0] * vue[0] + m.n[1] * vue[1] + m.n[2] * vue[2]) / Math.hypot(...vue);
        if (Math.abs(fc) < .004) { e.b.style.display = 'none'; continue; } e.b.style.display = '';
        const col = c => [c[0] - xc * c[2] / D, c[1] - cy * c[2] / D, -c[2] / D], x = col(X), y = col(Y), g0 = 1 - O[2] / D, o = [xc * g0 + O[0] - xc, cy * g0 + O[1] - cy];
        e.b.style.transform = `matrix3d(${N(x[0] / g0)},${N(x[1] / g0)},0,${N(x[2] / g0)},${N(y[0] / g0)},${N(y[1] / g0)},0,${N(y[2] / g0)},0,0,1,0,${N(o[0] / g0)},${N(o[1] / g0)},0,1)`;
        const bk = fc < 0; if (bk !== e.bk) { e.bk = bk; e.A.classList.toggle('nv', bk); e.B.classList.toggle('nv', !bk); }
        e.s1.style.opacity = ombre(R[e.j], bk).toFixed(3); e.s2.style.opacity = ombre(R[e.j + 1], bk).toFixed(3); }
      const bord = y => { let hi = 0, lo = 0, ht = 0; for (let i = 1; i <= 8; i++) { const [x, , z] = point(M, [W * i / 8, y]); ht = Math.max(ht, z); hi = Math.max(hi, x + z * .22); lo = Math.min(lo, x - z * .1); } return [hi, lo, ht]; }, a = bord(0), b = bord(H);
      const f = Math.min(1, Math.max(a[2], b[2]) / (W * .1)), mx = 1.25 * W; trap(z0, Math.min(mx, a[0] * 1.12 + 2), Math.min(mx, b[0] * 1.12 + 2)); z0.style.opacity = (f * (1 - .55 * k)).toFixed(3); trap(z1, -Math.min(mx, -a[1] * 1.14 + 1), -Math.min(mx, -b[1] * 1.14 + 1)); z1.style.opacity = (f * (.35 + .5 * k)).toFixed(3);
    };
    return t;
  }
  const TURN = 1000, ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  function run(t, to, dur, soft, done) {
    const from = t.a, tenu = t.tenu; let t0 = 0, raf = 0, over = 0, wait = soft ? 2 : 0; const end = () => { if (over) return; over = 1; cancelAnimationFrame(raf); done(); for (const b of t.bands) b.b.replaceChildren(); t.bands.length = 0; t.g.remove(); t.cop.forEach(c => c.replaceChildren()); t.cop.length = 0; };
    const f = n => { if (wait-- > 0) { raf = requestAnimationFrame(f); return; } if (!t0) t0 = n - 8; const k = Math.max(0, Math.min(1, (n - t0) / dur)); t.tenu = tenu + (Math.min(tenu, .35) - tenu) * Math.min(1, 1.6 * k); t.set(from + (to - from) * (soft ? ease(k) : 1 - Math.pow(1 - k, 2.2))); if (k < 1) raf = requestAnimationFrame(f); else end(); }; raf = requestAnimationFrame(f); return end;
  }
  /* page + onglets : une seule feuille ; B = [bouton, haut, hauteur, largeur visible] ; g : vue du dos (onglets à gauche) */
  function relie(p, W, H, T, B, g, nu) {
    const o = document.createElement('div'); o.className = 'fl'; o.style.cssText = `width:${W + T}px;height:${H}px`; if (B.length) { const n = document.createElement('div'); n.className = 'ong'; for (const [b, y, h, l] of B) { const c = b.cloneNode(true); c.classList.toggle('lf', !!g); if (nu) c.replaceChildren(); c.classList.remove('ap'); c.style.cssText += `;visibility:visible;top:${y}px;height:${h}px;left:${g ? T - l : W - 24}px;right:auto;width:${l + 24}px;padding:${g ? '0 24px 0 0' : '0 0 0 24px'};margin:0`; n.append(c); } o.append(n); }
    p.style.left = (g ? T : 0) + 'px'; o.append(p); return o;
  }
  return { feuille, run, relie, TURN }; })();
/* ---------- Le carnet à spirale : pages, onglets et feuilles qui tournent ----------
   Tout changement d'écran passe par turnScreen : une seule feuille, avec ses onglets, se plie depuis le coin saisi et suit le doigt.
   Couché (duo), un écran long se lit en doubles pages : son contenu coule dans deux colonnes, décalées d'une double page à la fois.
   Écrit par outils-carnet/spirale/installer.py ; à modifier là-bas (pages.js, tourne.js). */
(() => {
  const X = window.APPX; if (!X) return; const PI = Math.PI, D = document, R = D.documentElement, $ = q => D.querySelector(q), app = $('#app'), vue = $('#vue');
  const css = D.createElement('style'); css.textContent = `
.bk .bw{touch-action:none}.bk .bs{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.bk .bp{position:absolute;inset:0;overflow:hidden;color:var(--ink)}.bk .bi{position:absolute;overflow:hidden}.bk .bn{position:absolute;text-align:center;font-size:calc(14px*var(--z))}
.bk .bp.im img{display:block;width:100%;height:100%;object-fit:contain;-webkit-user-drag:none;pointer-events:none;transform-origin:0 0}
.bk .bi>h2:not(:first-child){margin-top:26px}.bk .bi>:first-child{margin-top:0!important}.bk .bi .ft{margin-bottom:10px;background:var(--pp)}
#mft [hidden]{display:none!important}
.bk .fdl td{padding:5px 10px}.bk .fdl .fa{font-size:calc(27px*var(--z)*var(--arz,1));line-height:1.6}.bk .fdl .q,.bk .fdl i{font-size:calc(14px*var(--z));line-height:1.3}.bk .fdl b{font-size:calc(16px*var(--z));line-height:1.3;margin-top:0}
.bsm{list-style:none;margin:0;padding:0}.bsm button{display:flex;width:100%;gap:12px;align-items:center;justify-content:space-between;text-align:start;min-height:var(--rh);padding:2px;border-bottom:1px solid var(--fl);font-size:calc(17px*var(--z));line-height:1.15;color:var(--ink)}.bsm i{font-style:normal;font-weight:700;color:var(--fo)}`;
  D.head.append(css);
  let mute = 0; window.stillOnce = () => { mute = Date.now(); }; /* geste retour de l'iPhone : le téléphone anime déjà l'écran */
  const still = () => Date.now() - mute < 80 || matchMedia('(prefers-reduced-motion:reduce)').matches; X.still = still;
  const EL = { pl: $('#fd .pl'), d: $('#pap'), g: $('#pag'), an: $('#an'), ong: $('#ong'), cou: $('#cou'), np: $('#np') };
  const duo = () => getComputedStyle(EL.g).display !== 'none', borne = (a, x, b) => Math.max(a, Math.min(b, x));

  /* ---- doubles pages (écran couché) ---- */
  const surv = () => D.getElementById('ovl'), flux = () => { const o = surv(); return o ? o.querySelector('.ovb') : app; }, livre = () => !surv() && !!app.querySelector('.pgz.full'); let clef = '', kov = 0;
  const pas = () => { const c = getComputedStyle(flux()); return (EL.d.getBoundingClientRect().right - EL.g.getBoundingClientRect().left) - 2 * parseFloat(c.paddingLeft) + parseFloat(c.columnGap); };
  const pose = (f, k) => { f._k = k; f.style.setProperty('--k', k); };
  function page() {
    const h = EL.d.clientHeight; R.style.setProperty('--n', Math.round(h / 45)); pile(); const x = duo(), f = flux(); if (!f) return; if (!x || (f === app && livre())) { if (f._k) pose(f, 0); f.classList.remove('bal'); f._n = 1; EL.np.hidden = true; return; }
    const o = surv(); if (o) { const t = o.className + '|' + (o.querySelector('.ovh b') || {}).textContent; if (t !== clef) { clef = t; kov = 0; } if (f._k == null) f._k = kov; }
    f.classList.remove('bal'); const p = pas(), c = p / 2, L = f.getBoundingClientRect().left + parseFloat(getComputedStyle(f).paddingLeft); let r = 0;
    /* où s'arrête le contenu : les derniers éléments de chaque niveau */
    const fin = (e, d) => { for (let i = e.children.length - 1, n = 0; i >= 0 && n < 4; i--) { const y = e.children[i], s = getComputedStyle(y); if (s.position === 'fixed' || s.display === 'none' || s.position === 'absolute') continue; n++; for (const q of y.getClientRects()) if (q.width && q.height) r = Math.max(r, q.left - L); if (d < 5) fin(y, d + 1); } }; fin(f, 0);
    const col = Math.floor(r / c + .12) + 1; f._n = Math.ceil(col / 2); if (col === 1) f.classList.add('bal'); pose(f, borne(0, f._k || 0, f._n - 1)); if (o) kov = f._k;
    EL.np.hidden = false; const [a, u, v, b] = EL.np.children; a.disabled = !f._k; b.disabled = f._k >= f._n - 1; u.textContent = 2 * f._k + 1; v.textContent = 2 * f._k + 2;
  }
  const va = k => { const f = flux(); pose(f, borne(0, k, (f._n || 1) - 1)); if (surv()) kov = f._k; page(); };
  const ou = e => { const f = flux(); return Math.floor((e.getBoundingClientRect().left - f.getBoundingClientRect().left + 4) / pas()); };
  /* amène un élément à l'écran ; tourne : en tournant la page */
  const montre = (e, tourne) => { const f = flux(); if (!e || !f.contains(e) || livre()) return; page(); const k = ou(e); if (k === f._k) return; tourne ? turnScreen(Math.sign(k - f._k), () => va(k)) : va(k); };
  const siv = Element.prototype.scrollIntoView; Element.prototype.scrollIntoView = function (o) { return duo() && this.closest('#app,#ovl') ? montre(this) : siv.call(this, o); };
  vue.addEventListener('scroll', () => { if (vue.scrollLeft || vue.scrollTop) { vue.scrollLeft = vue.scrollTop = 0; montre(D.activeElement); } });
  let rq = 0; const plus = () => { if (!rq && !cur) rq = requestAnimationFrame(() => { rq = 0; if (!cur) page(); }); }; new MutationObserver(plus).observe(app, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] });
  new MutationObserver(plus).observe(D.body, { childList: true }); addEventListener('toggle', plus, true); app.addEventListener('load', plus, true); addEventListener('resize', () => { if (cur) cur(); plus(); }); D.fonts && D.fonts.ready.then(plus);
  /* la pile sous la page : ce qui est lu passe à gauche, ce qui reste est à droite */
  let pv = ''; function pile() { const b = window.__book, k = X.rang() / 3, y = b && b.bw.isConnected && b.P.length > 1 ? b.i / (b.P.length - 1) : k, s = innerWidth < 700 ? 4 : 6, m = Math.round(s * (1 - y)), n = Math.round(6 * y); if (pv === m + '/' + n) return; pv = m + '/' + n;
    const tas = (n, s) => [...Array(2 * n)].map((_, i) => `${(s * (i + 1) * .75).toFixed(2)}px ${((i + 1) * .6).toFixed(2)}px 0 var(--e${i % 2 ? 2 : 1})`).concat(`${s * (n * 1.5 + 1)}px ${n * 1.2 + 5}px 12px rgb(0 0 0/.5)`).join(','); R.style.setProperty('--pid', tas(2 + m, 1)); R.style.setProperty('--pig', tas(2 + n, -1)); }

  /* ---- photo d'une page : papier et contenu visible, le reste est retiré pour rester léger ---- */
  function photo(q) {
    const r = EL[q].getBoundingClientRect(), p = D.createElement('div'), v = D.createElement('div'), pp = EL[q].cloneNode(true), W = innerWidth, x = duo(), o = surv(); p.className = 'fph' + (q === 'g' ? ' ga' : ''); p.style.width = r.width + 'px'; p.style.height = r.height + 'px'; const cb = getComputedStyle(D.body); for (const n of ['--lap', '--lapd', '--sh', '--sc', '--sc2']) p.style.setProperty(n, cb.getPropertyValue(n)); /* la page garde ses couleurs quand l'écran a déjà changé de partie */ pp.removeAttribute('id'); if (q === 'g') pp.style.background = getComputedStyle(EL.g).background; p.append(pp);
    v.className = 'vp'; v.style.cssText = `left:${-r.left}px;top:${-r.top}px;width:${W}px;height:${innerHeight}px`;
    const src = o || (x ? vue : app), c = src.cloneNode(true), f = x ? flux() : null, V = { l: r.left - 4, r: r.right + 4, t: r.top - 20, b: r.bottom + 20 }; let av = [];
    const walk = (a0, b0) => { for (let i = a0.children.length - 1; i >= 0; i--) { const a = a0.children[i], b = b0.children[i]; if (!b || a instanceof SVGElement) continue; b.removeAttribute('name'); const s = a.getBoundingClientRect();
      if (f) { if (a !== f && s.width && f.contains(a)) { const q0 = EL.g.getBoundingClientRect().left; if (s.left > EL.d.getBoundingClientRect().right) { b.remove(); continue; } if (s.right < q0 && a.childElementCount < 40) { av.push(b); continue; } } }
      else if (s.height && (s.bottom < V.t || s.top > V.b)) { if (s.top > V.b && getComputedStyle(a).position === 'static') { b.remove(); continue; } b.replaceChildren(); b.style.cssText += `;height:${s.height}px;visibility:hidden;box-sizing:border-box;min-height:0`; continue; }
      if (a.tagName === 'CANVAS') { const m = new Image(); try { m.src = a.toDataURL(); } catch (e) {} m.style.cssText = `width:${s.width}px;height:${s.height}px`; b.replaceWith(m); continue; } if (a.matches('textarea,input')) b.setAttribute('value', a.value);
      walk(a, b); if (a.scrollLeft) b.style.cssText += ';overflow:hidden', b.firstElementChild && (b.firstElementChild.style.marginLeft = -a.scrollLeft + 'px'); } };
    /* pages déjà tournées : retirées si la suite garde exactement sa place */
    const pr = f && f._k ? premier(f) : null; if (pr) pr.dataset.pr = 1; const c2 = pr ? src.cloneNode(true) : c; if (pr) delete pr.dataset.pr; walk(src, c2);
    if (!x) { const s = src.getBoundingClientRect(); if (o) { if (o.scrollTop) { const d = D.createElement('div'), h = c2.querySelector('.ovh'), k = [...c2.childNodes].filter(n => n !== h); d.style.cssText = `display:flow-root;margin-top:${-o.scrollTop}px`; d.append(...k); c2.append(d); if (h) h.style.position = 'relative'; } } else c2.style.cssText += `;position:absolute;margin:0;left:${s.left}px;top:${s.top}px;width:${s.width}px;height:${s.height}px;min-height:0`; }
    v.append(c2); if (x && !o) { v.append(EL.cou.cloneNode(true)); } if (x) v.append(EL.np.cloneNode(true)); p.append(v); const t = D.createElement('i'); t.className = 'trs'; p.append(t); p.inert = true;
    if (pr && av.length) { const e = c2.querySelector('[data-pr]'), a0 = pr.getBoundingClientRect(), g = c2.id === 'vue' ? c2.querySelector('#app') : c2.querySelector('.ovb'), pa = pas(); p.style.visibility = 'hidden'; D.body.append(p); const keep = av.map(b => [b, b.parentNode, b.nextSibling]); av.forEach(b => b.remove()); e.style.breakBefore = 'column'; pose(g, 0);
      const d = () => { const z = p.getBoundingClientRect(), y = e.getBoundingClientRect(); return [y.left - z.left + r.left - a0.left, y.top - z.top + r.top - a0.top]; }; let [dx, dy] = d(); if (Math.abs(dy) < 1.5 && dx) { pose(g, dx / pa); [dx, dy] = d(); }
      if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) { keep.reverse().forEach(([b, m, n]) => m.insertBefore(b, n)); e.style.breakBefore = ''; pose(g, f._k); } p.remove(); p.style.visibility = ''; }
    return p;
  }
  /* premier élément insécable de la double page ouverte, s'il commence en haut de colonne */
  function premier(f) { const g = EL.g.getBoundingClientRect(), top = f.getBoundingClientRect().top + parseFloat(getComputedStyle(f).paddingTop); let e = f, n = null; for (let i = 0; i < 8; i++) { n = [...e.children].find(c => { const s = c.getBoundingClientRect(); return s.width && s.right > g.left && getComputedStyle(c).position !== 'fixed'; }); if (!n) return null; const s = n.getBoundingClientRect(); if (s.left >= g.left) return s.top - top < 60 ? n : null; e = n; } return null; }
  /* tout le carnet ouvert, pour la couverture */
  X.snap = () => { page(); const p = D.createElement('div'); p.className = 'phot'; const pl = EL.pl.cloneNode(true); p.append(pl, EL.ong.cloneNode(true)); for (const q of duo() ? ['g', 'd'] : ['d']) { const s = photo(q), r = EL[q].getBoundingClientRect(); s.dataset.q = q; s.style.left = r.left + 'px'; s.style.top = r.top + 'px'; p.append(s); } p.append(EL.an.cloneNode(true)); return p; };
  X.occupe = () => !!((window.mainsLibres && mainsLibres()) || X.ecoute());
  X.carnet = Object.assign(EL, { duo, photo });
  /* la première feuille du carnet, « Carnet de Rony » */
  X.feuillet = (st, W, H, recto, verso, B, xc) => { const T = B.length ? Math.ceil(B[0][3]) : 0; recto = Tourne.relie(recto, W, H, T, B); verso = Tourne.relie(verso, W, H, T, B, 1); /* en paysage, l'onglet du jour y est attaché */
    const plat = recto.cloneNode(true), dos = verso.cloneNode(true), t = Tourne.feuille(st, W, H, recto, verso, { T, y0: T ? B[0][1] : 0, y1: T ? B[0][1] + B[0][2] : 0, xc, coin: .5 }); let stop = null; dos.style.left = -W - T + 'px'; t.set(t.hi); st.append(plat);
    return { fin: () => stop && stop(), ouverte: () => { plat.remove(); t.set(t.lo); }, tourne: ms => { requestAnimationFrame(() => plat.remove()); stop = Tourne.run(t, t.lo, ms, 1, () => { stop = null; st.replaceChildren(dos); }); }, retour: (ms, fait) => { stop = Tourne.run(t, t.hi, ms, 1, () => { stop = null; st.replaceChildren(plat); fait && fait(); }); } }; };

  /* ---- tourner la page : dir 1 on avance, -1 on revient ; TENU : la feuille est au bout du doigt ---- */
  let cur = null, dedans = 0, TENU = 0, PLI = .4, main = null, defait = null;
  const onglets = () => { const r = EL.d.getBoundingClientRect(), l = EL.g.getBoundingClientRect().left; return [...EL.ong.children].map(b => { const q = b.getBoundingClientRect(), g = b.classList.contains('lf'); return [b.cloneNode(true), q.top - r.top, q.height, g ? l - q.left : q.right - r.right, b]; }); };
  window.turnScreen = (dir, change) => {
    if (dedans) return change(); if (cur) cur(); const faire = () => { dedans++; try { return change(); } finally { dedans--; } };
    if (!dir || still() || D.hidden) { const z = faire(); page(); return z; }
    const r = EL.d.getBoundingClientRect(), W = r.width, H = r.height, x = duo(), a = X.rang(), o = D.createElement('div'), st = D.createElement('div'); o.className = 'tn' + (x ? ' dbl' : ''); o.style.cssText = `left:${r.left}px;top:${r.top}px;width:${W}px;height:${H}px`; st.className = 'bs'; o.append(st);
    page(); const vieux = photo('d'), vg = x && photo('g'), N0 = onglets(); st.append(vieux); if (vg) { vg.style.left = -W + 'px'; st.prepend(vg); } D.body.append(o); app.classList.add('turning');
    let fin = null, mort = 0, caches = []; const tenu = TENU, annule = defait, coin = PLI; const net = () => { if (cur === stop) cur = null; mort = 1; o.remove(); app.classList.remove('turning'); caches.forEach(c => { c.style.visibility = ''; }); main = null; if (window.finLivre) finLivre(); plus(); };
    const stop = cur = () => { cur = null; const f = fin; fin = null; mort = 1; if (f) f(); net(); }; o.onclick = () => !main && cur === stop && stop();
    X.sfx && X.sfx('page');
    const suite = () => {
      if (mort) return; page(); const b = X.rang(), N1 = onglets(), lo = Math.min(a, b), hi = Math.max(a, b), pris = N0.map((_, i) => i).filter(i => x ? i > lo && i <= hi : i >= lo && i < hi), T = Math.ceil(Math.max(0, ...pris.map(i => Math.max(N0[i][3], N1[i][3]))));
      const dos = D.createElement('div'); dos.className = 'fph ga'; dos.style.cssText = `width:${W}px;height:${H}px`; const dp = EL.d.cloneNode(true); dp.removeAttribute('id'); dp.style.transform = 'scaleX(-1)'; dos.append(dp);
      const av = dir > 0 ? N0 : N1, ar = dir > 0 ? N1 : N0, recto = Tourne.relie(dir > 0 ? vieux.cloneNode(true) : photo('d'), W, H, T, pris.map(i => av[i])), gch = x ? (dir > 0 ? photo('g') : vg.cloneNode(true)) : dos; gch.style.left = '0px'; const verso = Tourne.relie(gch, W, H, T, pris.map(i => ar[i]), 1, !x);
      const y = pris.flatMap(i => [N0[i], N1[i]]), t = Tourne.feuille(st, W, H, recto, verso, { T, y0: T ? Math.min(...y.map(q => q[1])) : 0, y1: T ? Math.max(...y.map(q => q[1] + q[2])) : 0, xc: x ? 0 : W * .45, coin });
      /* sous la feuille : à droite la page découverte, à gauche celle qui sera recouverte */
      if (dir > 0) vieux.remove(); else if (vg) vg.remove();
      /* debout, l'onglet choisi grandit et l'autre rapetisse pendant que la page tourne */
      if (!x) N1.forEach(([, m, n, , c], i) => { const [, u, l] = N0[i]; if (Math.abs(u - m) + Math.abs(l - n) > 1 && c.animate) c.animate([{ transform: `translateY(${u - m}px)`, height: l + 'px' }, { transform: 'none', height: n + 'px' }], { duration: 420, easing: 'ease-in-out' }); });
      caches = x ? pris.map(i => N1[i][4]) : []; caches.forEach(c => { c.style.visibility = 'hidden'; }); const but = dir > 0 ? t.lo : t.hi, dep = dir > 0 ? t.hi : t.lo; t.set(dep); fin = () => Tourne.run(t, but, 1, 0, () => {})();
      if (tenu) { t.tenu = 1; main = { L: W * (x ? 1.5 : 1.05), /* le point saisi du papier reste sous le doigt */
        tire: (d, X0, Y) => { const u = borne(.6 * W, Math.abs(X0 - r.left), W), p = [u, borne(0, Y - r.top, H)]; t.set(t.cherche(p, dir > 0 ? u - d * (x ? 1 : 1.15) : -u + d * (x ? 1 : 1.9))); },
        lache: ok => { main = null; const c = ok ? but : dep; fin = Tourne.run(t, c, 220 + 620 * Math.abs(c - t.a), 0, () => { fin = null; if (!ok && annule) annule(); net(); }); } }; }
      else fin = Tourne.run(t, but, Tourne.TURN, 1, () => { fin = null; net(); });
    };
    const z = faire(); if (z && z.then && !tenu) { const t0 = new Promise(ok => setTimeout(ok, 600)); Promise.race([z, t0]).catch(e => console.error(e)).then(suite); } else suite();
    return z;
  };
  /* le pli part de la hauteur touchée */
  addEventListener('click', e => { if (!TENU && e.clientY) { const o = EL.d.getBoundingClientRect(); PLI = borne(-.7, .8 * (2 * (e.clientY - o.top) / o.height - 1), .7); } const b = e.target.closest('[data-pli]'); if (b) { e.stopPropagation(); feuillette(+b.dataset.pli); } }, true);
  const feuillette = d => { const f = flux(), k = (f._k || 0) + d; if (k < 0 || k >= (f._n || 1)) return false; turnScreen(d, () => va(k)); return true; };

  /* ---- que se passe-t-il quand on tire la page ? [action, retour en arrière possible] ---- */
  function voisin(d) {
    const o = surv(), f = flux(), b = window.__book; if (duo() && !livre() && f && (f._k || 0) + d >= 0 && (f._k || 0) + d < (f._n || 1)) { const k = f._k || 0; return [() => feuillette(d), () => va(k)]; }
    if (o) return d < 0 && window.ovBack ? [() => o.querySelector('.ovx').click()] : null;
    if (app.classList.contains('qz')) return null; if (b && b.bw.isConnected) return b.Z ? null : b.voisin(d);
    return X.voisin(d);
  }
  addEventListener('touchstart', e => {
    const el = e.target; if (e.touches.length > 1 || D.getElementById('cal') || !el.closest('#app,#ovl') || el.closest('input,textarea,select,canvas,.pad,[data-fixe]')) return;
    for (let q = el; q && q !== D.body; q = q.parentElement) if (q.scrollWidth > q.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(q).overflowX) && !q.matches('.ovl')) return;
    const { clientX: X0, clientY: Y0 } = e.touches[0], td = e.timeStamp, fixe = duo() || livre() || (surv() || R).scrollHeight <= (surv() || R).clientHeight + 2; let etat = 0, sens = 0, k = 0, v = 0, px = X0, pt = td;
    const bouge = m => { if (m.touches.length > 1) { if (!etat) etat = 3; return; } if (m.cancelable && fixe && !(window.__book && __book.Z)) m.preventDefault(); const c = m.touches[0], dx = c.clientX - X0, dy = c.clientY - Y0;
      if (!etat) { if (Math.abs(dy) > 14 && Math.abs(dy) > (fixe ? 1.7 : 1) * Math.abs(dx)) etat = 3; else if (Math.abs(dx) > 12 && Math.abs(dx) > (fixe ? .58 : 1.1) * Math.abs(dy)) { sens = dx < 0 ? 1 : -1; const w = voisin(sens); if (!w) { etat = 3; return; }
        /* le pli part du coin saisi et suit la pente du geste */ const o = EL.d.getBoundingClientRect(); PLI = borne(-1, .8 * (2 * (Y0 - o.top) / o.height - 1) - .6 * dy / Math.abs(dx), 1); TENU = w[1] ? 1 : 0; defait = w[1] || null; w[0](); TENU = 0; defait = null; etat = main ? 2 : 4; } }
      if (etat > 1 && etat !== 3 && m.cancelable) m.preventDefault();
      if (etat === 2) { const d = Math.max(0, -sens * dx - 8); if (main) { k = d / main.L; main.tire(d, c.clientX, c.clientY); } const dt = m.timeStamp - pt; if (dt > 0) { const z = -sens * (c.clientX - px) / dt; v = v ? .6 * v + .4 * z : z; } px = c.clientX; pt = m.timeStamp; } };
    const leve = m => { el.removeEventListener('touchmove', bouge); el.removeEventListener('touchend', leve); el.removeEventListener('touchcancel', leve); if ((etat === 2 || etat === 4) && m.cancelable) m.preventDefault(); if (etat === 2 && main) main.lache(m.type === 'touchend' && (k > .38 || v > .35 || (k > .1 && m.timeStamp - td < 320)) && v > -.3); if (etat === 2 || etat === 4) window.niveaux && niveaux(); };
    el.addEventListener('touchmove', bouge, { passive: false }); el.addEventListener('touchend', leve); el.addEventListener('touchcancel', leve);
  }, { passive: true });

  /* ---- une leçon en pages : `host` est la page du carnet elle-même ; petites flèches dans `bar`. o.imgs (pages du livre) ou o.parts ([titre, html]) ; o.at = page ou 'end' ; o.next = [étape, texte] ; o.past(dir) : au-delà de la première ou de la dernière page */
  let ranger = null; /* le livre précédent est entièrement libéré : sinon chaque leçon ouverte restait en mémoire */
  window.mountBook = async (host, bar, o) => {
    if (ranger) ranger();
    host.classList.add('bk', 'in'); host.innerHTML = '<div class="bw"><i class="lft"></i><div class="bs"></div></div>'; const d = host;
    const st = d.querySelector('.bs'), bw = d.querySelector('.bw');
    bar.className = 'bf'; bar.innerHTML = `<button class="bb" data-b="-1" aria-label="Page précédente">‹</button><button class="bl" data-a="som" aria-live="polite"></button><button class="bb" data-b="1" aria-label="Page suivante">›</button><button class="btn" data-mnx="${o.next[0]}">${o.next[1]}</button>`;
    const [bp, lab, bn, bx] = bar.children;
    let P = [], i = 0, W = 0, H = 0, som = -1, somg = '';
    const page1 = (inner, n, im) => { const p = document.createElement('div'); p.className = 'bp' + (im ? ' im' : ' fi'); p.innerHTML = `<div class="bi"></div><div class="bn">${n}</div>`; p.firstChild.append(...inner); p.style.width = W + 'px'; p.style.height = H + 'px'; return p; };

    /* Mise en pages : on remplit chaque page, un tableau trop long continue sur la suivante avec son titre de colonnes */
    function paginate() {
      W = st.clientWidth; H = st.clientHeight; st.innerHTML = '';
      if (o.imgs) { P = o.imgs.map((s, k) => { const m = new Image(); m.src = s; m.alt = 'Page ' + (k + 1); return page1([m], k + 1, 1); }); return; }
      const out = [], big = o.parts.filter(p => p[0]); som = -1; let pg = page1([], 0), box = pg.firstChild; pg.style.visibility = 'hidden'; st.append(pg);
      const max = () => box.clientHeight, used = () => { const l = box.lastElementChild; return l ? l.offsetTop + l.offsetHeight : 0; }, full = () => used() > max() + 1;
      const flush = () => { if (box.children.length) out.push([...box.childNodes]); box.innerHTML = ''; };
      const heads = () => { const a = []; while (box.lastElementChild && /^H[23]$/.test(box.lastElementChild.tagName)) { a.unshift(box.lastElementChild); box.lastElementChild.remove(); } return a; };
      for (const [t, h] of o.parts) {
        const tmp = document.createElement('div'); tmp.innerHTML = (t ? `<h2>${t.replace(/\[|\]/g, '')}</h2>` : '') + h;
        if (used() > max() * .8 || tmp.querySelector('.cid')) flush();
        /* leçon pas à pas : une partie qui ne tient pas à la suite commence sur une nouvelle page */
        if (box.children.length && o.pas) { const c = [...tmp.children].map(e => e.cloneNode(true)); box.append(...c); const f = full(); c.forEach(e => e.remove()); if (f) flush(); }
        for (const b of [...tmp.children]) {
          box.append(b); if (b.tagName === 'TABLE') { const z = box.clientWidth / b.offsetWidth; if (z < .995) b.style.zoom = Math.max(.68, z - .005).toFixed(3); } /* un tableau trop large rétrécit au lieu d'être coupé */
          if (!full()) continue;
          if (b.matches('.fleg') && b.previousElementSibling?.matches('.cj')) { b.remove(); continue; } /* pas de légende seule sur une page */
          /* grammaire (o.keep) : un tableau reste entier s'il tient sur une page, avec le titre et la phrase qui l'annoncent */
          if (o.keep && b.tagName === 'TABLE' && box.children.length > 1) {
            b.remove(); const all = [...box.children]; let k = all.length; while (k && all[k - 1].tagName === 'P') k--; if (!k || !/^H[23]$/.test(all[k - 1].tagName)) k = all.length;
            while (k && /^H[23]$/.test(all[k - 1].tagName)) k--; const hs = all.slice(k); hs.forEach(x => x.remove()); if (box.children.length) flush(); box.append(...hs, b); if (!full()) continue;
          }
          if (b.tagName === 'TABLE') {
            const rows = [...b.tBodies[0].rows], head = b.tHead; let cur = b; rows.forEach(r => r.remove());
            const fresh = () => { const c = b.cloneNode(false); if (head) c.append(head.cloneNode(true)); c.append(document.createElement('tbody')); return c; };
            for (const r of rows) {
              cur.tBodies[0].append(r); if (!full()) continue; r.remove();
              if (!cur.tBodies[0].rows.length) { cur.remove(); const hs = heads(); flush(); box.append(...hs); } else flush();
              cur = fresh(); box.append(cur); cur.tBodies[0].append(r);
            }
          } else { b.remove(); const hs = heads(); flush(); box.append(...hs, b); }
        }
      }
      /* titre rejeté en haut de la page suivante : sa page est celle où il se trouve vraiment */
      flush(); const pof = t => out.findIndex(x => x.some(e => e.tagName === 'H2' && e.textContent === t.replace(/\[|\]/g, '')));
      somg = ''; if (big.length > 3) { const L = big.map(([t]) => [t.replace(/\[|\]/g, ''), (k => k && !dbl ? k + 2 : k + 1)(pof(t))]), w = document.createElement('div'); w.innerHTML = `<h2>Sommaire</h2><ul class="bsm" style="--rh:${Math.max(23, Math.min(50, (H - 70) / L.length | 0))}px">${L.map(([t, n]) => `<li><button data-bpg="${n - 1}"><span>${t}</span><i>${n}</i></button></li>`).join('')}</ul>`; if (dbl) { somg = w.innerHTML; som = 0; } else { out.splice(1, 0, [...w.children]); som = 1; } }
      st.innerHTML = ''; P = out.map((x, k) => page1(x, k + 1));
    }
    /* Carnet ouvert sur deux pages, recto verso : `i` est la page de droite, i - 1 celle de gauche ; une page de garde avant la première, une page blanche après la dernière si elle tombe à gauche */
    const lf = d.querySelector('.lft'); let dbl = false, garde = null, blanc = null;
    const vide = h => { const p = document.createElement('div'); p.className = 'bp'; p.style.cssText = `width:${W}px;height:${H}px`; p.innerHTML = h; return p; };
    const pg = k => { if (k >= P.length) return blanc || (blanc = vide('')); if (k >= 0) return P[k]; if (!garde) { garde = vide('<div class="fgd"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47"/><rect x="19" y="19" width="62" height="62"/><rect x="19" y="19" width="62" height="62" transform="rotate(45 50 50)"/><circle cx="50" cy="50" r="17"/></svg><span></span></div>'); garde.querySelector('span').textContent = ($('#app h1') || {}).textContent || ''; if (somg) { garde.classList.add('fi'); garde.innerHTML = `<div class="bi">${somg}</div>`; } } return garde; };
    const der = () => dbl ? 2 * Math.floor(P.length / 2) : P.length - 1, cale = k => dbl ? 2 * Math.ceil(k / 2) : k;
    const mesure = () => { dbl = lf.clientWidth > st.clientWidth * .8; garde = blanc = null; paginate(); };
    const show = () => { unz(); if (dbl) lf.replaceChildren(pg(i - 1)); else lf.replaceChildren(); st.replaceChildren(pg(i)); const n = P.length, l = i === der(); lab.innerHTML = l && i ? `${n} / ${n}` : `${i + 1} / ${n}`; bp.disabled = !i && !o.back; bn.hidden = l; bx.hidden = !l; pile(); if (o.on) o.on(Math.min(i, n - 1));
      if (o.imgs) for (const k of [i - 3, i - 2, i - 1, i + 1, i + 2]) if (P[k]) P[k].querySelector('img').decode().catch(() => {}); /* prêtes avant de tourner */ };
    const saut = n => () => { i = n; show(); }, can = dir => dir > 0 ? i < der() : i > 0, suiv = dir => i + dir * (dbl ? 2 : 1);
    function turn(dir) { if (!can(dir)) return o.past(dir); turnScreen(dir, saut(suiv(dir))); }
    /* Aller droit à une page : un seul tour de page, dans le bon sens */
    function jump(n) { if (!P[n]) return; n = cale(n); if (n !== i) turnScreen(n > i ? 1 : -1, saut(n)); }
    const voisinP = dir => { if (can(dir)) { const j = i; return [() => turnScreen(dir, saut(suiv(dir))), saut(j)]; } return dir > 0 || o.back ? [() => o.past(dir)] : X.voisin(dir); };

    /* Agrandir une page du livre : deux doigts, ou deux touches rapides au milieu */
    let Z = null, gz = 0; /* gz : largeur à ajouter quand le doigt est sur la page de gauche */ const fs = new Map(); const unz = () => { if (!Z) return; Z.m.style.transform = ''; Z.p.classList.remove('z'); Z.p.style.zIndex = ''; Z = null; };
    const zset = (s, x, y) => { s = Math.max(1, Math.min(4, s)); if (s < 1.03) return unz(); const pz = pg(i - (gz ? 1 : 0)), m = Z ? Z.m : pz.querySelector('img'); if (!m) return; if (!Z) { Z = { m, p: pz, l: m.offsetLeft + m.offsetParent.offsetLeft, t: m.offsetTop + m.offsetParent.offsetTop, w: m.offsetWidth, h: m.offsetHeight }; Z.p.classList.add('z'); }
      const lim = (v, o0, n, N) => n * s <= N ? (N - n * s) / 2 - o0 : Math.max(N - n * s - o0, Math.min(-o0, v)); Z.s = s; Z.x = lim(x, Z.l, Z.w, W); Z.y = lim(y, Z.t, Z.h, H); m.style.transform = `translate(${Z.x}px,${Z.y}px) scale(${s})`; };
    /* garde le point (px, py) de l'écran sous le doigt */
    const zat = (s, px, py, b) => { const m = pg(i - (gz ? 1 : 0)).querySelector('img'); if (!m) return; const l = m.offsetLeft + m.offsetParent.offsetLeft, t = m.offsetTop + m.offsetParent.offsetTop, ux = (b.px - l - b.x) / b.s, uy = (b.py - t - b.y) / b.s; s = Math.max(1, Math.min(4, s)); zset(s, px - l - ux * s, py - t - uy * s); };
    const loc = e => { const r = st.getBoundingClientRect(); return [e.clientX - r.left + gz, e.clientY - r.top]; }; let G = null, tap = 0, pan = null, bou = 0;
    if (o.imgs) {
      bw.onpointerdown = e => { if (!Z && !fs.size) gz = dbl && e.clientX < st.getBoundingClientRect().left ? W : 0; fs.set(e.pointerId, loc(e)); if (fs.size === 2 && !cur) { pan = null; const [a, b] = [...fs.values()]; G = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, b: { s: Z ? Z.s : 1, x: Z ? Z.x : 0, y: Z ? Z.y : 0, px: (a[0] + b[0]) / 2, py: (a[1] + b[1]) / 2 } }; return; } if (Z && e.isPrimary) { const [x, y] = loc(e); pan = [x, y, Z.x, Z.y, e.pointerId]; } };
      bw.onpointermove = e => { if (fs.has(e.pointerId)) fs.set(e.pointerId, loc(e)); if (G && fs.size === 2) { const [a, b] = [...fs.values()]; zat(G.b.s * Math.hypot(a[0] - b[0], a[1] - b[1]) / G.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, G.b); bou = Date.now(); return; } if (pan && Z && e.pointerId === pan[4]) { const [x, y] = loc(e); if (Math.hypot(x - pan[0], y - pan[1]) > 4) { bou = Date.now(); zset(Z.s, pan[2] + x - pan[0], pan[3] + y - pan[1]); } } };
      bw.onpointerup = bw.onpointercancel = e => { fs.delete(e.pointerId); if (fs.size < 2) G = null; pan = null; };
    }
    bw.addEventListener('click', e => { if (Date.now() - bou < 350) { e.stopPropagation(); return; } const b = e.target.closest('[data-bpg]'); if (b) return jump(+b.dataset.bpg); if (e.target.closest('[data-say],[data-dl],label,input,button')) return; const x = e.clientX - st.getBoundingClientRect().left; if (Z || (o.imgs && (dbl ? Math.abs(x) <= W * .8 : x >= W * .22 && x <= W * .78))) { const n = Date.now(), [px, py] = loc(e); if (n - tap < 350) { tap = 0; if (Z) unz(); else zat(2.2, px, py, { s: 1, x: 0, y: 0, px, py }); } else tap = n; return; } if (x > W * (dbl ? .8 : .8)) turn(1); else if (x < W * (dbl ? -.8 : .2)) turn(-1); });
    bar.onclick = e => { const b = e.target.closest('[data-b]'); if (b) return turn(+b.dataset.b); if (e.target.closest('[data-a=som]') && som >= 0 && i !== cale(som)) jump(som); };
    const key = e => { if (!bw.isConnected) return removeEventListener('keydown', key); if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); }; addEventListener('keydown', key);
    const moi = ranger = () => { removeEventListener('keydown', key); removeEventListener('resize', size); P = []; if (window.__book && window.__book.bw === bw) window.__book = null; ranger = null; };
    window.finLivre = () => { if (ranger && !bw.isConnected) ranger(); };
    let rz = 0; const size = () => { if (!bw.isConnected) return removeEventListener('resize', size); clearTimeout(rz); rz = setTimeout(() => { if (!bw.isConnected || st.clientWidth === W && st.clientHeight === H) return; const f = i / Math.max(1, P.length - 1); mesure(); i = cale(Math.round(f * (P.length - 1))); show(); }, 200); }; addEventListener('resize', size);
    window.__book = { bw, get T() { return cur; }, get Z() { return Z; }, turn, jump, voisin: voisinP, get i() { return i; }, get P() { return P; }, get dbl() { return dbl; } };
    if (D.fonts.status !== 'loaded') { try { await D.fonts.ready; } catch (e) {} }
    if (!bw.isConnected) return ranger === moi ? moi() : undefined; mesure(); i = o.at === 'end' ? der() : cale(Math.min(o.at || 0, P.length - 1)); show();
    if (o.imgs) { try { await P[Math.min(i, P.length - 1)].querySelector('img').decode(); } catch (e) {} }
  };
  X.pages = { page, va, montre, duo, voisin, haut: () => { if (app._k) pose(app, 0); }, get k() { return (flux() || {})._k || 0; }, get cur() { return cur; }, photo };
  page();
})();
/*S*/ /* Sons du livre (CC0 : OpenGameArt et Kenney), écrits par outils-sons-livre/construire.sh */
window.SONS = {"page": ["SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQxAAACVkDCrQxAAGWFet3EmACASACIhVwMXAMWcRC4d6EI2Rv0Pkauc7yEIxwAROc/IQjZ35zuhGOAABFDgZ3IBi3kbnP//+c7kCEUAAGB97gQd8HwsD5Q5Lh+Uhiy2yRWyRxutVmstBkNBdGmkCr6SDxAsUUYMCW26NCkdA0wiD6jUWyz9iSi42fmvMVZ9rhNrfkJ22Pm21/rZmOfeppwTc4JjYCGhj3gdAZB/qJHFGZB4EryYY6A+75RDV/1f////rVstdbbPAAA065SP/7UsQFAAug8VecYYAJR4wsvJCN0NA+nCZN/auWTalPL2vCW9ycgDrn5/7F5n7ZFcuQnjJ1tiRzNJKZPHYzy+mn0dCTQyBliafFT4P9Eh0ncVnGO94JvYRN+hu7vsugdH7b3d48M//ZmouXdzRbGigCeRkobMkaMMkTLD9mjj0FSmbOo1hGbw+SmREMNRWyXu5+ZWgaBRILihkwBP/xOBELekHVqB4VACQ4NPnBAZD4qDho3scbbT/6mtytrLiYeyQogmQvhPSxH6f7IQ5SOTAv//tSxAuADRiFaeeYbMlxhqy4kwzZHYhqqocFFkBxcwWCJJbWZ4jkbm0YnUmM0ozIdiNKGTzBHx9LCg5ICToYR7F/3SfU6a/q82R//M4i/qt1f2U1uR/k15AVmCZq4PuSJLytT2/5Bu4mJZEUrUAA6jEL+WGSQKMOYMWlemdIAgUDsMsQXSD5aNAwiLWGx2kJM9xBdSEHwDSkeUUASeF+R99vtQ5CkkQ5EOz6Bmij//vkzj+neyRD8+Pf/P/////////+1bq5qZZTSwkggGZ2IgH/+1LEBoAIxEdt5JhnAbYNrXzEmRHiNkjQDQDkbAgqtpdG4Mo1jHVUMFDREsJSIljF9Ko0UA4MCIXTq+UDpwOnA0GJwwlFnZ/u/8Zu+cVmTnTEqxWMgAACgiLAIEsOjQDK4MlBxhgRCEq/Cd4IMK8XstczpeNdv2iOem8HKXJBcuaxUnVj53nlqIA85MUgKKXRwFLC10Jm1M897vNBAEPD8C5eu/4fQBWD+xxgLEwo1BMWIbzC1oHl3Xm5IturnIhHSJEAAEagZCxqgirR/iFAkP/7UsQKgAwgm2/mDFTBkxMu/JSYIDmS40hiYtbV8+OjgxMlSaD/pkDoG9iJKLXToHdg5Loh6Ijvk3QjA34XUQUX+/m1DVO4Dqsgd9i/3P4YD5Q6HjFZ02o2IgZaLGAiCWrqh6t3Q00bRABIhEqksixIUoQCgSxJYHFc2Erl/nLykaPQJLdZxyJYkU+JFkWrsy3KqzaPJAYS1bOXVWJARsMiUOh0NCQsa1i5abQIkOBUUHkgVMh25AuW//40yVJjaknpBODXupmId2ZVOJIkABMp//tSxAWACexji+ekaTmlFW54l6II+47C2NiPUy8jwHGiUVjAYGWidIkUcTyICT9M6YvhbnX6HYQ4SheWiBKy037UUcQIt6wRyJDEfNYz5jxOX9Mk5z3f/6FULygEREcoAA4S1IJEpbCbyURoSZZCvoJAZOssVgNcZiZetmmkwsg0o9SXKJKUVDARCpxIw4G10rXJB7PVcTU/texJkXRIQBmSeWAokNgAHBCByJ8YCcCC6jgCcsQPHIVTr7Uu//M/7nyF2Yh3VBEokkUATuHyJib/+1LEBwAIzC1556TAARqVrniQjghAUB0UNRIBxrzZGtKSAEKhpIoIQ7ErAC4SA6EgYGDxgqHyoTYKAkFQm1/qwEk6Jg6Bg6p89////XUQxopgAIIgZxIuKFUqMzLmkwbJJn0mWMnQxkk/e5RFM31+nHOE+6I7kUJEOJ7cJeZWvBg+z//////l1Gyzx+E1nXrAihJp+tlkbnSoEcEZO0hEpgpNRoYtgooYEWewsaKmtL0NpmSkjYqlNOjjolBQLhoRQaGx4NlQks2DQNhLmBL5Jf/7UsQegAoQV4GEmQoxJIlt9JYYoImFzb3O////7l2nbiBRMQz50WnX9pHEFEiSSFbY2qG3qArMB4WtUuVGbleU0Q1t8MMVvmiwsqi4RBwABgHgWDYz5RzPg/eIAGOMA++z/+mn//8LvE5/wBVNpKVvUtrJIgBEMiUjLoCRQWnRYn2OMOWyMgMUPHiCQdD98Rg+BnAe+ihW1AJAUGzoYEQiEonDQJVQJ9JUijbWODp6AR3PBRcsIkSz066vX9VtVsroRq5UQEw1zIlIBwhgArNN//tSxC+ACXwtaoSYxIDLhi54lJgQIp7Z+ztLkPnRp+WEhFfBrsDUN/Trc8sFQoVBVP//slaqeXVRExUZgDUVDQenxqZEtYvaUHBXfKIlglOxR+gqNatAg4r/oP44cHwCGZlr0jnoL3HiO/610it5Y//fXetS6siEBEdiaAADaRecLFB3CdncwrKjwZLXIjmh4HaFaE7h46MycBeHSYw3SsgKpOnIxtkVR2mgpEPhAsMEjh1wxYwSyyJxBx2oUX+tFfoWSQAEEghGKQyYp5FnsUP/+1LETgAH7DNtxbDBSTAQ7jzHmoiLMHHMd91PTon81HKfAEuXy8qcmZSw2OxKjpP/2zsRfUZ7zyIL595n6I5PdU+m1GzLMiCQgwZIBV0hGYkht5wKEqFwrMwdXRttpavafupG5M5pYm5OZvEIr4fCdEEyg0LGWPBMLFAmIqUFBCUeuwMOWn////hE/Dxo/PhYBpqJ0vQqlVdEMAAAFSItEuwYIRGylHtwSEtyaMYnCQgJN3EN5gcSvDZlaETEjDsWB4IgU8faIkFz4XNg0EYhtf/7UsRmAIfkc2djJMBJSA9teMSMsJX/BQMhsEXqxgXFE//5o+LCK4xUVcd9MhDKpEAAAAAADRQiG0yIwJlCGyRZguSEZDMSiIYOtF9tWzv0vUtOZJA/nwheO9B0kq7JyCcyHRVX/5kwYaFerq//qoVyIQAAAAAQOScvLR0JiVMXRSnEmzMKQONKF6MoSUnx8l0T8RuNbEjaHjExmw+5Adms5A8oxNC3yqhtgnZziQqAjYuDYBHuv/rp/CLFFbMVWkzsiEQAKrRyLHH6f4jtVCZu//tSxHsACkx7acSEcMEEjWy4lJjhsCVC4HCDRxaTXTt5/PxHvyyBIKJkWukaGcYOUY84YV4HtVVXp0iDf//NVpjJa7ZLO7WGAwAAABAAAEygS0PmD1M5AiHC54vSm0K+oTBybLi6oH+r2pIwoLtovOvH6l82X3OJZNRmg4MRKUQTiLjTEcmy15/eejyZhgDB5gPg8poRC4Pg++cqDD////9Z8MXMEgAAAACKm0FggcM+aRxk0yEorlH9InE4SIlLrJf3tPrgAndInGlnLG1Zloz/+1LEjwDKRIVjxjzJAQUQ65DDDhmgSNOeUg+WMx4OGkhMWNGnpjBZCGIr/pb///8BgIDaAqRdW9LSKmD1o2VQEAAAAECEZQPGxYOiSQEhg+YmhUwZTi4LEygu2lyi80F2i1FdRZSZAktYb8CJldAgSLN6+YHNol2hOzJP2O5bm/+aRFEAASDATc/CUBZZZHCVgrAImgcWynSvJxTWjJqLbleflX1quMi8O3c39At0QqEbAoyMjZETlZediNNWoO+X/1YC5cG93ob+3pi3Oc836v/7UsSjAAuUmWPGPNKBU4+tuJSYKJvlmHiGVVVI5G0g4Y7VSqJlCilao1IPgsj0hBLmyJRLNRIz8ZEN1OauZMUYjExjI+qO0P0nDTyZuO8YlEgMowNahZYhFgC9rH7v///1DYvaFyDUogNaiOiwspMgQMFRMsGJjsFGoAHU0jiBiJrkQ0mJRjVEJW9Tj7yxm0wpYlZJ+BvSvFv92RQqRhHsAWf3LGklfRZDrXftebv+T6BYRe1QuuIPtf/V0cjaBHONB3RKekqBYAA0Q4DmRJzS//tSxKgAiJhvZcYkxwlFEOvQYpmBqDShxcHrh4TOguCgHEoTD58WCp4A1B0RKMjWBpzhAlhW4FmL/2OIEEnBxW4q63/////c7Mh06mRzUgKYuFNkXRZTyxcGZuAN5GKQ0qpQyDmMCMBiQFRQgLiEWC5EqLBAGQRLnyRgPkwTKwac4YUc8DuewSyaXpM////8mU0NIPxPjUVosklSkEgAAYoAmIDImQrHQa1gxwGtqQRSRhJM4+FQSAyg8RBs8/SZVs4iW4wIhaCsiBM6//0p6tb/+1LEuwAKwKuB55hpMTwLapC0mAGTAv/////7mNHeFRDGEpEkJ45MTVWIDQwGlwmwLz4LW5K2cE65DaOMLIkGMrZICpn88/pJFy96JJX1KoGoTKsKFFioEKQgmdjGLHh4W3wusBsNveKO/5XKlhoQigwyBWHo3RbZqc3Y5IgYDIOCeeRlxcQi/BK1BPeT2jbw9261NkYSaVU5gbgY2OBDWC0Qz6JM7TynePBqFyATeHRIKjwYRMPmRCSCJ8QtDQkSPBAWAySwJpclgmnVmZ8RsP/7UsTGgAj8M1VmGGUBRIfreJSYnIO+3//NJluttsPgtiEWxsNlY4DQH4pH0SCqeHYBwYQ5FB0Ck6MVuqQadVnsbErMqGCnc3Q8pjhWl9mvYdX1XLBZd9fGsCcg37Omavvut/7+2+6t5quy6+2P2sY65U+JdnasD+t955I1aGhlYxVgSq2ENaDYTANlgtlQRvP1CxKqPOqdngcFciOr7Fk2yPKzlx48RGWhZGgRqKkrbB9UOGg9KRzWOQfOzrXK1ttMgmITJlJlmrS4aKCYFnJa//tSxNgAB+g3UYMkwoF2E6o8xIzgWP+LDkUSbkP+MqOu+krQAAFI/q+VIEcRxG2TTpt06OwqAaBYTRApUdtW5Sb2dWq/LGVoZrDI5SVqWatSzUNUMo4ltQTiQoQUFQ0BWioJBIHjQqEm////8KiYSyfH/sQVADakcUALalHMAZhUSqkpLAAwGiJqyxMierJaKSJpV1azkb1K2pOYyUDGpL9AJKb29AUdv3gtgXj0YLusl9C9rtiv/qhtvpFff3Qn3646L/ChoS5j//IKy/b3ffv/+1LE54ALmJ1LZgRygYUNKKzDDaHpnnfsEcAajalWHjlLT9fZmchWOMBUJYiJdJVrpNLs+tYtumWYOEC9McGDGAeMkNzbHBNwWCggWN14ICjJ+qN1ak6M6+P8FHGAoFj4/BAUJmgqIEPArQNI65/SJEAOTNthUFAnWGGrMYnWVQqMftn//TUTA8kWhLtjFJc5L8sidZqjrRwKJS19FSTUSJORIowt6rOWiapjktIq5Ic3wpf/d5JVl0FLUpKUdyHppb27fgwEBAWwGMAQifWvsP/7UsTmgAvwhUfGDTEBVhfpMBYMOG7sShAAAQMFbJEjnfZynmZlmOH7XUqql9X/4cbY1WNGbq+xUSTNGCnBR3aq5HJRnG/NCc1jiRIjMkQEDR4qCroKiIliUNFgaBQKpCQMlgaqqPQZDSga3BUBPst4dbTWPkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqVABJ8QBCQTDg//tSxOoAS/iJLWQkR8lcquOYMIvAuKO3/2X5YDBgnQy//+tZLHIy//NWslQ8lf919xohIhk6URsGni7P/60gJusVbqb//4qKC1VMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LE7IEMfVcSQZhXQXOZ39hhmfhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsTAg8ekqqcCjS+gAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV", "SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQxAAACgEVHBQSgAFnl6w/DGAA//+R3pnPOfnO85z+hDnoQhG5zvRpGyCAcYTAAAAIKE/0IQjVOc+QgfPI08gfD4fD5zncgud/fznOeQPh87y5QH3rD4jD/y4fn+CH+fKYjB+qioqqqmiYSoPZdHMhCMCFniWC7uzCZ9tGWbR9zZKF4UkQYh4vYR0Iz67RfxiZSdpe6u87Ohn/293Wpc9W/x+pcf6vixT6r3thce+OEFMRl71H//w06MXvD1L37f6QSAAMSKzZQpygrZWiTv/7UsQIgExxO1mckYAJRZrruJEOIYWhlzQPzTLiGfarM7nYRn5tydTWTNmDnBAirEjOh1VKw8penPIy4UQstEMTA8cqdW+RXOncvuj+UP9+kZmZqCs+4SEElWMoEa1LbI4zU7j/5T/KaIdFZUGgFBQmmJxKiKGm8V0vSAmbVRzQSIx0FiYjszsdun11osLavEj5XLNtisZcznWwWeS5mRExGgcR9S7/qkqcCZ9NXO7a/rO+9Pb9FbW3uomXmGQI0AAASkPY0JicRyQhrAaLan2I//tSxAwADOELXeYgbwF7lOz8lgwoB6V3g+8uLLntm0pvd3wV27sSLYysaEiJ7XbXPPLGhjHiWAAcKCCOwHJIaPl9Pz+8yT4fUvSlMHjggGBgp/+qFgQHhkk1qys+BRwsE5sDE9icq6Z0SNMAkIaGbtGJOHBdpfOFNxU6JrFqJM7hkFkJphiJygsz/+Hw4crku6m/VueUL4ci0SiYDrRCVAYdhpjTyAKIgqAwVW0OTwEW8in//BokWCRdw19DpVdIVcNS3JyJqHU1GyAgWJJoS2P/+1LEBwALCKNj55hPgYcVbTzEjiASbLRXu0MU0RvMOx2MsqgNANdUpbGrNrawvJ5pjw6d7nKe/ubmlGtDu8O3ZufHrurtMizm6OsmJi4CAIbEY0cZEw9Tf3sVfe0Kev+qah3ZAUjSBCqHRYH1ILUUaVITX5uEi0rnCVGRw7JDQ4+4V/sauGZ1slIqgJT9skRLjaoIsyoYUU4OFSOxXQ1jU4zoLMpBoHQEEg6BWK2h48T82dt///wODCgQPM3P2M2I3MuYpDMm6isxBkLNBQxWi//7UsQIAAx4Z2nGBHJJYg+teZMJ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VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsTSgAl00yUhhHRA7oteZBGKCFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV", "SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQxAAACTzfEhQSgAGemCn/DGAA/xgAAAALIQhCf///1Oc7iADgGHxdyCAoxCVOehA+Hxc8hCSEnP5Cf/nO5A+HxccCBwEAQ/LghB8Plz4IBiCAIOlP8u/h/8TqB97w0Q0QbQkM0M2gzNZpDQDFtSSguTy9H0vBIPKDYLBy04QlCYUkZuXow+G5jIkDVw0zkHNaaHedj7tQ/nrK13e973qZ9tTR7OwYBAA8pvEBpBADQ3QIHy5BSKAwlSP+CxN6UI0lkIF45XSIU1UTVgAAY//7UsQEgAsNG1HcwYABhQdreGYYKS6sSwMPjN9n5rP49m+cBuTDhQwn7zNKbJrYi1kGIpmiEhN2HXdzczD1WS2gnL+shzy+e+GjTd/+nXQk8zSVSMQYxbUYc+wn3frflMVr9H1XkzUOqo/0QuDhTwRlZWckPSa4qQXtQgoH59IUgVKoJYfvzCiPG7AKI1E4Ifv7/q/uSBZvD47gBT/ze7tm/bhwB8dcOfmS4++yd77/7/wzv8PADiokgGJEIY2e5QFfNh3/4tmZZHVVSMsEEEcx//tSxAWAC0xpXeYgaMGIFmt49IyxqH4+JZ+sLaswQwIbJ3FjKIIam+9/3Ncjr2K/6QEHcUBw0D4aZ3cExKBzYJmg6gmJNjHCzo8VPDFh4SECoQCx9hP/+soaPsPpQYQ8v0kUtTzw6miIq4IABOQ9Q2iYtgjC5VdCQCQ8y5hJelXJzR7k5sXoT8TvlC9r5E5cI3tf+wqSzkWPkiqQvVzv33f12rv/f1RUoXpB1Zi2/2GP44vr8Js+0rVYTQ1rJvu9YzXcdk8EtXhoZlVGWxttAC7/+1LEBQAIoGNz5gRSmZsGrDzEmJk5aNRVLpUCguiUZEo1PbK2UN60rD8wZXJhoZMQkaTYWnSC/1qWdM4331MzoZn0eAnN3ovOI+8mzGVqKsu4hpd3WxIAAAugKASPCckI1CUEhlgFiwZLUA4mxK1AkCC9OCJA2kIFu1GBTlY5QXVQM/OOHFxR6bEp7JOfsqDgddF4LwnGhlgcu45Gr0/bhGvm/fvdd339417KThvqLOM5Nr3/L/XIesW5dmtqRIAC8QYCweLy8y2c5Q7RhItIp//7UsQNAAnAnWXmGG9JSAltdPYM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fbDQWd0xEIvfZ5d/G+6M+vuwXIPiBRAwggFyGuUccAELuoUB8dsc8MC6FuFXVN6gBJJYABfzRowJTrgqKL42/yRItva2Sr+eCqx8nH7w8N2ylUcomb7Mx7bFVn5AhQCcQe94CepB5T2tF3KKi4UesFm/OvG2HoiMpWRua37fogBdZaRBLmITNXhDKi9ZOP/7UsSpAAoUtVmmDNU5TBAmNBYYCX1oiMJf1ElQqitQNHjwd+Rs5ZX4Nf4NFeV/9OWrBVy3fUaU+uoACQAQwMI6Olsv//////yy2WcsBg5ZZUP//5l2hBIz/y2hBIt43EiJISKFCyCakiJxppRbVVVw1f//+qu20VVNTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxLUACfCxJySMzYE9FaRkMw1wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEw4EGgGkXQIRpwP6eU0gwm1FVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQxAAACc0VFNQRAAGEFmz/EoACAGoABuQAABGABjGMcAs7yec78hOd8jbdTvOfIRqkI1TnP1Oc53nO9CEaQhCEnPOf1efRv/5G1OdyAYs8MfEZ9QIQQ5d8EHcEMoCCwQWD7srOkOjuzu8MuktljsdjEaARlSq4Ntsk4sj00ofI3Ts+g4NtKssFIdngJiC5o+Zg5OKK/HkXcU+yjop/mS5drg/uXi4TuY0IME4nUpr02IC6Un5lAth9HEYrTJup/9bf/aqWVNqpcAAEiigUQP/7UsQFgAn0+U2clAABqZMpePMhiA4jbR2fhroqRmHIC7vL2iQj2xh7DGsjSXioillo14hbWGpTCK5iPgYtxw18L81FU08fEwSqV/ykP987J4oDVpdJ5gevREPCKykYUgALIcw3DSFnJUhKHyyqRfUBvtAKC1gOo+QeUXfb7dDiBszbi+dbGLdFCtmuRGcaSOZpuGdbpB+SETC0rhQ23HQ49DQCog9IlJKDAIWtaE6UY9cdFr50a0YIBp1J87A7F2wUucp2eGdlYikAEkxCXjiJ//tSxAaADAwvUcYZDAl2j+mskI5ZBfGosjh5VeLDKsUVbBKxdIAtzPe7Glo4CV0lAI+1S51Cpd8voOtznhBUbly3/Xkk3by+nxBdUhpptfb/qj///Mdvz+TT5rGk+vqLxPU+rPlPrE+RqVxQpEVCyyHmbFAoCpntMll4JiEkFKVLqQGZDLcMURhZjc3pMLi6yGYZoAli3J5D04MLBMSSkc08I5dg8Vzp5PubNaXcr6NGUW////////8hm+pjK0nPVfl/0aobhpd3ljMqARa0FHv/+1LEBYALtKdRx7BlQWsg6/AzD8CJDScGYiFUeTeqYWn5ucmTkSrQBTS5yetpGiECxSFe+VM5mFpMnZe80pR9PHIFnAUDrWZY7KoVY5rRVCyBM7zC8yUiBuAMSAMIHyp5LBy++hmk0LsniU6g1b0ACcQxb6lZfO52G5GXy5n8WWPqaHSBgo81YmJZkZGX0ydH8xPKFkLxoYs41IiSUiMjI//eX7TJlzpFHIUCxJw9+KitBkyZFhdlSloAoVYB2UO+ZTW3ZmdWUjWgAQB0wVgSXP/7UsQHAAw4gVvGGGlBeYpsPPMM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9NmzI6Mnr1dkqrj6GBcIROhWkpVzR99elmgosyAmAVQcBEnVolgozifXI2Y7AonbZY31eBUPPpRjXZel/RM4VE5b+0bqIashUADVnszsPnz0Iz/nL5Ya0mv5NLKh9kMvmXmsMSGclhrHJgpIOhICsfhIjIhKsiElBUMgJsKgIkFQKRxciAm/+tnZiqGSwvwlTEFNRTMuMTAwVVVVVVVV//tSxMMAShybITwzAAE2mySgEZmwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LE0YBRzYEfgrBzySYWoGAQjTBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ=="], "open": ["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"], "close": ["SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tQxAAAB5wlO7RggAGsnepnGGAAAAAABiZcAIF3Z5MmTtiZMmDgMBgMmmCAYDEo5oP0/BA58uD6aQQd/B8Hz8uD5/+XB8P/wQOf/ygJg//4P8QUf/e3a1SKCrITIuAIEgehzYwzLTiEpIh7JcTyEq/o8gxy4ohhnTGntBJfv8LTn2cKJc3f8jLhvH7mz++PutWR7jTjflZWvv/3/3Eds7e1lRHF7AG+JhGvn5/F2PSLUXKLm2gOGAdQtL0OAFTkNplMgkDYSBQJCIQ57EoGnP/7UsQJgAx0x1u48wABf5ot1zCwAAYz1Z2RQHE2zU6GRJo6gtN7M2shMEyT06v6gNHkDb3LWbrGhDpzWX/85b5TBAR+oHf6/eu3/akw6FvSDRHwiNwQMkCbvbo0JP7jYufsoq9XcJL7IBok6ZxsJVJE3QUm9zT4Zo8pXSRm//SQsw9GT2EtsR9KhiHoxlz2/GQ5CHylJrkms4mJJZuWE8+QjGspsfX5eTmmhkefXZ7r+P86eJhkZhgG7LPmnxgBY7/rUSrYlQwAABa7FY3XCKI3//tSxAWAi7B7Vt2DAAl3Emso8w15lJG7MpuwuGblDO6lU7YOgRT6xXPT2YfNtyCNHOj9//LLBigcuZeykwSLsWED4NM1Y/GOhMVWPXDgXoNOMe82F/////2//4c+mZdro4l+W7d//bALhgFuHMYahGsJMI6uGZ00tmhdwB1gcobc1LXTe2edbp2jC6n13lIsDMdJgzBzO1y+PVE00F8nIHMoQ8oPPZSFAka8ByLPUlpUg1hh53n/iSYkC7/kdhaW1bNv//ZVaKcdSSJBSYi+oST/+1LEBYALfLNjp7BjkXgUKeWEmKlk8C1kiHR0W0yocbHpgvKWbh0CPJqXsjkGAoWuan/FR6zed/uXlw++3nCUkFR8Oo6KpUG1jBVwWFXXy0gEiShOE2OLf/4bYGgkHelRA71oFBuAsqAAL8RUpTUFapErcEIFido2iJmQ3BYwqGG19JJz9bG24jHYGl5SqWztEiLajorekkrvrM85sy2fSpBMyeUkvhpiUlDrslS7lced//fqDuXftfAM5zXWw5QosNP4hwAN1w1Rv2bRmpZHIP/7UsQGgAwg10asPSRBcpXrPPYMcJIVFQqMGS1IB5zIiVNop359mMITis2ZMFJFc+/ZSpNuvg/MVFs5ip1GzN5LRTuVPKvpInJonoX9H/0aH/ITSyepcaWcLNaGwPNsD7yINGiTXf6f6kACuKdVQItNi/ni4gmQ6PAqOhLFTYilQRFTxk2dNuujmaebX/6DBK2uyHsbxZBAEFAenDZoZs6HvlqXFBihlEQTICUFSr2R+Y////6LhZYaDhxR4PFAde2NcOBcxWAW7U2gSSmpCFOV//tSxAWACrh7V6eYTtGMFehxh5howX0RNzGSiUmxMSjHAq1UnZ6TBXxKMqrO9Zy5KVr/r6UFs7qPI59frDQaBIDAN3Orf+xKXBaewmy3/cyy5pioKtQaSwwIxM9AJCwxgCa41iAPF1YAQKNGw7g3h0tZ8J6MokW6NFDmprcoBLJWatkL8NP9lHEgN3rzyS35QflAZhyfynLI54aDnSPNqv3mKKS9qKB4cEgMDAuZBoHAoeaAQUiEWW4G4iqeBbP8QyJRgDs2mgABLuGos2wNInr/+1LEBwAKGK1FrCRnAU6bZvWDDagzdr8qBJyuMrDxKhZ22HlaJiqRf9aCp//+TUiIUPw5G55lNb59XnGokzQWfCkXKhoOxbRoKzh2DVwbH0bIhEw8TPS0gGuRWNAIygYvuXdNw0ikFlfRau1mOymHbkoRA3c1Ukd2tfK2ZnvppwE0w2J6RIpkDCqUKH953g0IskMbKGfzNYtIiFiZJlVcMHJ1EXuWk48XXYKqACSJbiAEB7okpDeAuciM/VcVBUH5q+UdRTlMc320ZVx8Tjq01v/7UsQSgIlMkyeMIMfA+g8hsMCZOKpnll4DLteURNztLnb3bsSk7I2rvKho8oG43BlxVn9P/+ibQS0AAAEFUYVxyVhpEABxViZtCswkmirR4vhI0IQVecqv6BbRZItE9UPGPUjaoSkdnvOhX/rASwF5b+ssRJM+Ai1MQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV"], "place": ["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"]};
