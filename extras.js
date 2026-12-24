/* Nouveautés 5, 7, 8 : défi du verset, subtilités, écoute mains libres. Chargé après le script principal. */
(() => {
  const X = window.APPX; if (!X) return; const { QD, C, esc, I, shuffle, nrm, lookup, sfx, today, addXP, save, confetti, playFiles, audf, speak, toast, sparkle, scoreRing, lemSt, qvs, closeQ, wqm, sessNext, vDone, vPick, wKnown, wLearn, VOCALL, RY, getPlan, planOk, planNext, planInfo, planGo, planClose, planRhythm, planMark } = X;
  const ov = (cls, html) => { const o = document.getElementById('ovl'); if (o) o.remove(); const d = document.createElement('div'); d.id = 'ovl'; d.className = 'ovl ' + cls; if (o) d.style.animation = 'none'; d.innerHTML = html; document.body.appendChild(d); document.body.classList.add('ovl-open'); d.scrollTop = 0; return d; };
  window.closeOv = () => { closeQ(); TH.tok = null; const d = document.getElementById('ovl'); if (d) d.remove(); document.body.classList.remove('ovl-open'); earStop(); if (d) if (d.classList.contains('ear')) { const y = scrollY; X.rerender(); scrollTo(0, y); } else d.classList.contains('test') ? X.rerender() : X.refresh(); HF.on = false; try { speechSynthesis.cancel(); } catch (e) {} if (X.curAudio) { X.curAudio.pause(); } try { HA.pause(); } catch (e) {} };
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
  const earD = n => X.addDays(today(), n), kn = ws => ws.filter(w => lemSt(w[2], w[0]) === 'k-known').length / ws.length;
  const earBtn = st => { const b = document.querySelector('#ovl .earp'); if (b) { b.classList.toggle('on', !!st); b.setAttribute('aria-label', st ? 'Arrêter' : 'Réécouter'); } const l = document.getElementById('earl'); if (l) l.textContent = st === 2 ? 'Chargement…' : ''; };
  window.earStop = () => { const on = !!ER.tok; ER.tok = null; clearInterval(ER.h); EA.pause(); if (on && X.curAudio) X.curAudio.pause(); document.querySelectorAll('#ovl .qw.play').forEach(x => x.classList.remove('play')); earBtn(0); };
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
    const E = X.S.ear || {}, my = earMine(), t = today(), due = Object.keys(E).filter(r => E[r].due <= t).sort((a, b) => E[a].due < E[b].due ? -1 : 1).map(r => r.split(':').map(Number)).filter(([s, a]) => { try { return !!qvs(s, a); } catch (e) { return false; } }).slice(0, n);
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
  window.ovDepth = () => { const o = document.getElementById('ovl'); if (!o) return 0; if (!o.classList.contains('themes')) return 1; const q = o.classList.contains('thq') ? 1 : 0; return TH.t ? (TH.from === 'home' || TH.from === 'book' ? 1 : 2) + q : 1 + q; };
  window.ovBack = () => {
    const o = document.getElementById('ovl'), q = o && o.classList.contains('thq');
    if (!o || !o.classList.contains('themes')) return closeOv();
    if (q) return TH.t ? thOpen(TH.t) : planView();
    if (TH.t) return upTheme(); closeOv();
  };
  const upTheme = () => { const t = TH.t, f = TH.from; if (f === 'home' || f === 'book') { TH.t = null; closeOv(); } else if (f === 'plan') { planView(); goPos('plan'); } else { thList(t.k); goPos(t.k); } };
  window.openPlan = planView; window.openBilan = bilan; window.openTheme = (id, from = 'plan') => { const t = TL.find(x => x.id === id); if (t) { TH.k = t.k; TH.from = from; thOpen(t); } };

  window.openVerset = vsOpen; window.openTest = ttStart;
  window.openDefi = () => defiStart(0);
  window.openSubtil = () => { SI = 0; subRender(); };
  window.openHF = hfStart;

  document.addEventListener('click', e => {
    const wk = e.target.closest('[data-wk]'); if (wk) { e.preventDefault(); e.stopPropagation(); planGo(wk.dataset.wk); return; }
    const o = e.target.closest('[data-ox]'); if (o) { e.preventDefault(); e.stopPropagation(); ({ ear: openEar, test: ttStart, verset: vsOpen, defi: openDefi, subtil: openSubtil, hf: openHF, plan: planView, themes: () => thList('t'), recits: () => thList('p') })[o.dataset.ox](); return; }
    const x = e.target.closest('#ovl [data-x]'); if (!x) return;
    e.preventDefault(); e.stopPropagation(); const a = x.dataset.x, j = +x.dataset.j;
    if (a === 'close') return closeOv();
    if (a === 'back') return ovBack();
    if (a === 'earmy') { const S = X.S; S.my = S.my || {}; if (S.my[j]) { delete S.my[j]; (S.myx = S.myx || {})[j] = Date.now(); } else S.my[j] = Date.now(); x.setAttribute('aria-pressed', !!S.my[j]); sfx('tap'); return save(); }
    if (a === 'eargo') { if (!earMine().length) return toast('Choisis au moins une sourate.'); return earStart(); }
    if (a === 'earset') return earChoose();
    if (a === 'earp') { closeQ(); return ER.tok && !ER.show ? earStop() : earPlay(); }
    if (a === 'earshow') { ER.show = 1; const on = ER.tok; earRender(); if (on) earBtn(1); return; }
    if (a === 'earyes' || a === 'earno') return earMark(a === 'earyes');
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
/* ---------- Lire en tournant les pages : la page se courbe et suit le doigt ----------
   Le livre est posé directement dans la leçon (mountBook) ; le même tour de page sert à changer d'étape ou de leçon (turnScreen).
   La page qui tourne est découpée en bandes, posées sur un cylindre en 3D ; seules les positions changent pendant le geste. */
(() => {
  const X = window.APPX; if (!X) return; const PI = Math.PI;
  const css = document.createElement('style'); css.textContent = `
.bk{--pp:light-dark(#fdf6e6,#16213a)}.bk.in{height:100%;overflow:hidden}
.bk .bw{height:100%;touch-action:none}.bk .bs{height:100%;position:relative;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;perspective:2600px;overflow:hidden}
.bk .bp{position:absolute;inset:0;background:var(--pp);overflow:hidden;color:var(--ink)}.bk .bp::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(60,35,5,.20),rgba(60,35,5,.05) 14px,transparent 34px);pointer-events:none}.bk .bi{position:absolute;inset:16px 16px 28px 20px;overflow:hidden}.bk .bn{position:absolute;left:0;right:0;bottom:4px;text-align:center;font-size:14px;opacity:.7}
.bk .bp.im{background:#fff;color:#333}.bk .bp.im .bi{inset:6px 8px 26px 14px}.bk .bp.im img{display:block;width:100%;height:100%;object-fit:contain;-webkit-user-drag:none;pointer-events:none}
.bk .bi>h2:not(:first-child){margin-top:26px}.bk .bi>:first-child{margin-top:0!important}@media(min-width:700px) and (min-height:700px){.bk .fi .bi{zoom:1.18}}.bk .bi .ft{margin-bottom:10px;background:transparent}
#mft.bf{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:16px}#mft .bb{flex:none;width:52px;height:52px;border-radius:50%;font-size:26px;display:grid;place-items:center;background:var(--sh);color:#fff}#mft .bb:disabled{opacity:.28}#mft .bl{flex:1;text-align:center;min-height:52px;font-size:16px;color:var(--ink)}#mft.bf .btn{flex:1;margin:0;max-width:none}#mft [hidden]{display:none!important}
.bk .fdl td{padding:5px 10px}.bk .fdl .fa{font-size:calc(27px*var(--arz,1));line-height:1.6}.bk .fdl .q,.bk .fdl i{font-size:14px;line-height:1.3}.bk .fdl b{font-size:16.5px;line-height:1.3;margin-top:0}
.bk .bp.im.z .bn{visibility:hidden}.bk .bp.im img{transform-origin:0 0}
.bsm{list-style:none;margin:0;padding:0}.bsm button{display:flex;width:100%;gap:12px;align-items:center;justify-content:space-between;text-align:start;min-height:var(--rh);padding:2px;border-bottom:1px solid var(--fl);font-size:17px;line-height:1.15;color:var(--ink)}.bsm i{font-style:normal;font-weight:700;color:var(--fo)}
#app.turning *{animation:none!important}.bk.scr{position:fixed;z-index:80;overflow:hidden}.bk.scr.lv,.bk.scr.lv .bs{overflow:visible}.bk .bzc{position:absolute;inset:0;overflow:hidden;pointer-events:none}.bk .bp.sc{background:var(--star),var(--bg);transform:translate(0)}.bk .bp.sc>div{position:absolute;inset:0}.bk .bp.sc main{position:absolute;margin:0}
.bk .bg{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d;pointer-events:none}.bk .bt{position:absolute;left:0;overflow:hidden;transform-origin:0 50%;will-change:transform}.bk .bt>div{position:absolute;left:0;top:0;transform-origin:0 0}.bk .bt .bp{inset:auto;left:0;top:0}
.bk .bt u,.bk .bt s{position:absolute;inset:0;opacity:0;will-change:opacity}.bk .bt u{background:light-dark(#fdf6e6,#26385f)}.bk .bt s{background:linear-gradient(90deg,#1c0f00,transparent)}.bk .bt s+s{background:linear-gradient(270deg,#1c0f00,transparent)}
.bk .bz{position:absolute;transform-origin:0 50%;will-change:transform,opacity}`;
  document.head.appendChild(css);
  let mute = 0; window.stillOnce = () => { mute = Date.now(); }; /* geste retour de l'iPhone : le téléphone anime déjà l'écran */
  const still = () => Date.now() - mute < 80 || matchMedia('(prefers-reduced-motion:reduce)').matches; X.still = still;

  /* Le pli : page `src` (W × H) découpée en bandes et posée dans `st` ; t.set(a) place le pli */
  function curl(st, W, H, src, dir, tilt, big) {
      const th = tilt, c = Math.cos(th), s = Math.abs(Math.sin(th)), U = W / 2 * c + H / 2 * s, Vv = W / 2 * s + H / 2 * c, R = Math.min(78, Math.max(42, W * .13)), n = Math.min(big ? 20 : 34, Math.ceil(2 * U / 13)), sw = 2 * U / n;
      const g = document.createElement('div'); g.className = 'bg'; g.style.transform = `rotate(${th}rad)`;
      const bands = [], pt = [[-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2], [-W / 2, H / 2]].map(([x, y]) => [x * Math.cos(th) + y * Math.sin(th), -x * Math.sin(th) + y * Math.cos(th)]);
      const put = (u, w, el) => `translate(${-u}px,${Vv}px) rotate(${-th}rad) translate(${-W / 2}px,${-H / 2}px)`;
      const z0 = document.createElement('div'); z0.className = 'bz'; z0.style.cssText = `left:0;top:${-Vv}px;width:${R * 2.4}px;height:${2 * Vv}px;background:linear-gradient(90deg,rgba(25,12,0,.42),rgba(25,12,0,.12) 45%,transparent)`; const zc = document.createElement('div'), zg = document.createElement('div'); zc.className = 'bzc'; zg.className = 'bg'; zg.style.transform = g.style.transform; zg.append(z0); zc.append(zg); st.append(zc);
      /* chaque bande ne dessine que ce qu'elle montre */
      let L = null; if (big) { const off = !src.isConnected; if (off) { src.style.visibility = 'hidden'; st.append(src); } const o = src.getBoundingClientRect(); L = [...src.querySelectorAll('*')].map(e => { if (e.ownerSVGElement) return null; const q = e.getBoundingClientRect(); return [q.left - o.left - W / 2, q.right - o.left - W / 2]; }); if (off) { src.remove(); src.style.visibility = ''; } }
      const pad = H / 2 * s + 6;
      for (let j = 0; j < n; j++) {
        const u = -U + j * sw, b = document.createElement('div'); b.className = 'bt'; b.style.cssText = `top:${-Vv}px;width:${sw + .8}px;height:${2 * Vv}px`;
        const q = document.createElement('div'); q.style.transform = put(u); const cp = src.cloneNode(true); if (L) { const A = cp.querySelectorAll('*'), lo = (u - pad) / c - 8, hi = (u + sw + pad) / c + 8; L.forEach((x, m) => { if (x && (x[1] < lo || x[0] > hi)) { A[m].style.visibility = 'hidden'; } }); } q.append(cp); b.append(q);
        const cl = `polygon(${pt.map(([x, y]) => `${(x - u).toFixed(1)}px ${(y + Vv).toFixed(1)}px`).join(',')})`, bk = document.createElement('u'), s1 = document.createElement('s'), s2 = document.createElement('s'); bk.style.clipPath = s1.style.clipPath = s2.style.clipPath = cl; b.append(bk, s1, s2); g.append(b); bands.push({ u, b, bk, s1, s2, f: null });
      }
      const e = document.createElement('div'); e.className = 'bz'; e.style.cssText = 'left:0;top:0;width:0;height:0'; e.innerHTML = `<div style="position:absolute;transform-origin:0 0;transform:rotate(${-th}rad) translate(${W / 2}px,${-H / 2}px);width:26px;height:${H}px;background:linear-gradient(90deg,rgba(25,12,0,.30),transparent)"></div>`; g.append(e);
      st.append(g); g.zc = zc;
      const t = { dir, g, bands, U, R, sw, a: null, lo: -U - R - 6, hi: U + 2 };
      t.set = a => {
        a = Math.max(t.lo, Math.min(t.hi, a)); t.a = a; const L = PI * R;
        for (const b of bands) {
          const pos = v => { const s = v - a; return s <= 0 ? [v, 0] : s < L ? [a + R * Math.sin(s / R), R * (1 - Math.cos(s / R))] : [a - (s - L), 2 * R]; };
          const [x0, z0] = pos(b.u), [x1, z1] = pos(b.u + sw), fl = b.u + sw <= a ? 1 : b.u >= a + L ? 2 : 0; if (fl === 1 && b.f === 1) continue; b.f = fl;
          const an = Math.atan2(z1 - z0, x1 - x0); /* 0 = à plat, π = retournée */
          b.b.style.transform = `translate3d(${x0.toFixed(2)}px,0,${z0.toFixed(2)}px) rotateY(${(-an).toFixed(4)}rad)`;
          const back = an > PI / 2; b.bk.style.opacity = back ? .9 : 0;
const ang = v => Math.max(0, Math.min(PI, (v - a) / R)), dim = v => { const q = ang(v), n = Math.sin(q); return (back ? .05 + .24 * Math.pow(n, 1.4) : .29 * Math.pow(n, 1.8)).toFixed(3); };
          b.s1.style.opacity = dim(b.u); b.s2.style.opacity = dim(b.u + sw);
        }
        const k = Math.max(0, Math.min(1, (U - a) / (R * 1.2)));
        z0.style.transform = `translate3d(${a + Math.min(R, Math.max(0, U - a)) * .75}px,0,.1px)`; z0.style.opacity = k * Math.max(0, Math.min(1, (a + U + R) / R));
        const edge = U - a - L; e.style.opacity = Math.max(0, Math.min(1, edge / 20)); e.style.transform = `translate3d(${2 * a + L}px,0,${2 * R - .5}px) scaleX(-1)`;
      };
      /* pli `a` pour que le bord de la page soit en x */
      t.fit = x => { let lo = t.lo, hi = t.hi; for (let j = 0; j < 22; j++) { const m = (lo + hi) / 2, s = U - m, e = s <= 0 ? U : s < PI * R ? m + R * Math.sin(s / R) : m - (s - PI * R); if (e < x) lo = m; else hi = m; } return (lo + hi) / 2; };
      return t;
    }
  /* Fait avancer le pli jusqu'au bout ; tous les tours automatiques durent TURN */
  const TURN = 780, ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  function run(t, to, dur, soft, done) {
    const from = t.a; let t0 = 0, raf = 0, over = 0, wait = soft ? 2 : 0; /* l'horloge part quand les bandes sont dessinées */ const end = () => { if (over) return; over = 1; cancelAnimationFrame(raf); done(); };
    const f = n => { if (wait-- > 0) { raf = requestAnimationFrame(f); return; } if (!t0) t0 = n - 8; const k = Math.max(0, Math.min(1, (n - t0) / dur)); t.set(from + (to - from) * (soft ? ease(k) : 1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(f); else end(); }; raf = requestAnimationFrame(f); return end;
  }

  /* Photo de l'écran : copie de ce qui est visible, le reste est vidé pour rester léger */
  const VARS = ['--lap', '--lapd', '--sh', '--sc', '--sc2'];
  function snap() {
    const p = document.createElement('div'), box = document.createElement('div'), app = document.getElementById('app'), W = innerWidth, H = innerHeight, cs = getComputedStyle(document.body); p.className = 'bp sc'; p.style.width = W + 'px'; p.style.height = H + 'px'; VARS.forEach(v => p.style.setProperty(v, cs.getPropertyValue(v)));
    const r = app.getBoundingClientRect(), c = app.cloneNode(true); c.classList.remove('in-r', 'in-l'); c.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
    const walk = (o, n) => { for (let i = 0; i < o.children.length; i++) { const a = o.children[i], b = n.children[i]; if (!b || a instanceof SVGElement) continue; b.style.animation = 'none'; b.removeAttribute('name');
      if (a.matches('.mst,.mseg,.steps,.row')) b.style.display = getComputedStyle(a).display;
      const q = a.getBoundingClientRect(); if (q.height && (q.bottom < -30 || q.top > H + 30)) { b.innerHTML = ''; b.style.height = q.height + 'px'; b.style.visibility = 'hidden'; b.style.boxSizing = 'border-box'; continue; }
      walk(a, b); if (a.scrollTop && b.firstElementChild) { b.style.overflow = 'hidden'; b.firstElementChild.style.marginTop = parseFloat(getComputedStyle(a.firstElementChild).marginTop) - a.scrollTop + 'px'; } } };
    walk(app, c); box.append(c); const t = document.getElementById('tabs'); if (t && t.offsetWidth) { const k = t.cloneNode(true); k.style.display = 'flex'; box.append(k); }
    p.append(box); p.inert = true; return p;
  }
  X.snap = snap;
  /* Tourne la page de l'écran (ou seulement de la zone du livre, `zone`) : même mouvement que dans le livre */
  let cur = null;
  window.turnScreen = async (dir, change, zone) => {
    if (cur) cur(); if (still()) return change(); const z = zone && document.querySelector(zone), r = z ? z.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    const cut = s => { if (!z) return s; const p = document.createElement('div'); p.className = 'bp sc'; p.style.width = r.width + 'px'; p.style.height = r.height + 'px'; s.style.left = -r.left + 'px'; s.style.top = -r.top + 'px'; s.style.inset = `${-r.top}px auto auto ${-r.left}px`; p.append(s); return p; };
    const old = cut(snap()), o = document.createElement('div'); o.className = 'bk scr' + (z && zone === '.bw' ? ' lv' : ''); o.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; o.innerHTML = '<div class="bs"></div>'; const st = o.firstChild; st.append(old); document.body.append(o); const app = document.getElementById('app'); app.classList.add('turning');
    let end = null, dead = 0; const stop = cur = () => { dead = 1; cur = null; if (end) end(); o.remove(); app.classList.remove('turning'); }; o.onclick = () => cur === stop && stop();
    try { await Promise.race([Promise.resolve(change()), new Promise(ok => setTimeout(ok, 600))]); } catch (e) { console.error(e); }
    if (dead) return; const t = curl(st, r.width, r.height, dir > 0 ? old : cut(snap()), dir, .09, 1); if (dir > 0) old.remove(); t.set(dir > 0 ? t.hi : t.lo); X.sfx && X.sfx('tap');
    end = run(t, dir > 0 ? t.lo : t.hi, TURN, 1, () => { if (cur === stop) cur = null; o.remove(); app.classList.remove('turning'); });
  };

  /* Livre posé dans `host`, commandes dans la barre `bar`. o.imgs (pages du livre) ou o.parts ([titre, html]) ; o.at = page ou 'end' ; o.next = [étape, texte] ; o.past(dir) : au-delà de la première ou de la dernière page */
  window.mountBook = async (host, bar, o) => {
    host.classList.add('bk', 'in'); host.innerHTML = '<div class="bw"><i class="cvr"></i><i class="trn"></i><i class="lft"></i><div class="bs"></div></div>'; const d = host;
    const st = d.querySelector('.bs'), bw = d.querySelector('.bw');
    if (bar) { bar.className = 'bf'; bar.innerHTML = `<button class="bb" data-b="-1" aria-label="Page précédente">‹</button><button class="bl" data-a="som" aria-live="polite"></button><button class="bb" data-b="1" aria-label="Page suivante">›</button><button class="btn" data-mnx="${o.next[0]}">${o.next[1]}</button>`; }
    const [bp, lab, bn, bx] = bar.children;
    let P = [], i = 0, W = 0, H = 0, T = null, som = -1;
    const page = (inner, n, im) => { const p = document.createElement('div'); p.className = 'bp' + (im ? ' im' : ' fi'); p.innerHTML = `<div class="bi"></div><div class="bn">${n}</div>`; p.firstChild.append(...inner); p.style.width = W + 'px'; p.style.height = H + 'px'; return p; };

    /* Mise en pages : on remplit chaque page, un tableau trop long continue sur la suivante avec son titre de colonnes */
    function paginate() {
      W = st.clientWidth; H = st.clientHeight; st.innerHTML = '';
      if (o.imgs) { P = o.imgs.map((s, k) => { const m = new Image(); m.src = s; m.alt = 'Page ' + (k + 1); return page([m], k + 1, 1); }); return; }
      const out = [], big = o.parts.filter(p => p[0]); som = -1; let pg = page([], 0), box = pg.firstChild; pg.style.visibility = 'hidden'; st.append(pg);
      const max = () => box.clientHeight, used = () => { const l = box.lastElementChild; return l ? l.offsetTop + l.offsetHeight : 0; }, full = () => used() > max() + 1;
      const flush = () => { if (box.children.length) out.push([...box.childNodes]); box.innerHTML = ''; };
      const heads = () => { const a = []; while (box.lastElementChild && /^H[23]$/.test(box.lastElementChild.tagName)) { a.unshift(box.lastElementChild); box.lastElementChild.remove(); } return a; };
      for (const [t, h] of o.parts) {
        const tmp = document.createElement('div'); tmp.innerHTML = (t ? `<h2>${t.replace(/\[|\]/g, '')}</h2>` : '') + h;
        if (used() > max() * .5 || tmp.querySelector('.cid')) flush();
        for (const b of [...tmp.children]) {
          box.append(b); if (!full()) continue;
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
      if (big.length > 3) { const L = big.map(([t]) => [t.replace(/\[|\]/g, ''), pof(t) + 2]), w = document.createElement('div'); w.innerHTML = `<h2>Sommaire</h2><ul class="bsm" style="--rh:${Math.max(30, Math.min(50, (H - 96) / L.length | 0))}px">${L.map(([t, n]) => `<li><button data-bpg="${n - 1}"><span>${t}</span><i>${n}</i></button></li>`).join('')}</ul>`; out.splice(1, 0, [...w.children]); som = 1; }
      st.innerHTML = ''; P = out.map((x, k) => page(x, k + 1));
    }
    const show = () => { st.querySelectorAll('.bp,.bg,.bzc').forEach(x => x.remove()); unz(); st.append(P[i]); const l = i === P.length - 1; lab.innerHTML = l && i ? `${i + 1} / ${P.length}` : `Page ${i + 1} sur ${P.length}`; lab.hidden = l; bp.disabled = !i && !o.back; bn.hidden = l; bx.hidden = !l; bw.style.setProperty('--rst', (2 + Math.round(7 * (P.length - 1 - i) / Math.max(1, P.length - 1))) + 'px'); if (o.on) o.on(i); };

    /* page qui tourne : `k` ; page de dessous posée à plat */
    const start = (dir, tilt) => { unz(); const src = P[dir > 0 ? i : i - 1], under = P[dir > 0 ? i + 1 : i]; st.querySelectorAll('.bg,.bzc').forEach(x => x.remove()); if (!under.isConnected) st.append(under); const t = curl(st, W, H, src, dir, tilt); if (dir > 0) src.remove(); return t; };
    function finish(t, go, ms) { t.end = run(t, (go ? t.dir > 0 : t.dir < 0) ? t.lo : t.hi, ms || Math.max(240, Math.min(620, Math.abs(((go ? t.dir > 0 : t.dir < 0) ? t.lo : t.hi) - t.a) / (W || 1) * 640)), !!ms, () => { T = null; if (go) { i += t.dir; seen(); } show(); }); }
    const seen = () => { try { localStorage['lire-arabe.bk'] = 1; } catch (e) {} };
    const can = dir => dir > 0 ? i < P.length - 1 : i > 0;
    function turn(dir) { if (T && T.end) T.end(); if (T) return; if (!can(dir)) return o.past(dir); X.sfx && X.sfx('tap'); if (still()) { i += dir; return show(); } T = start(dir, .09); T.set(dir > 0 ? T.hi : T.lo); finish(T, true, TURN); }

    /* Agrandir une page du livre : deux doigts, ou deux touches rapides au milieu */
    let Z = null; const fs = new Map(); const unz = () => { if (!Z) return; Z.m.style.transform = ''; Z.p.classList.remove('z'); Z = null; };
    const zset = (s, x, y) => { s = Math.max(1, Math.min(4, s)); if (s < 1.03) return unz(); const m = Z ? Z.m : P[i].querySelector('img'); if (!Z) { Z = { m, p: P[i], l: m.offsetLeft + m.offsetParent.offsetLeft, t: m.offsetTop + m.offsetParent.offsetTop, w: m.offsetWidth, h: m.offsetHeight }; Z.p.classList.add('z'); }
      const lim = (v, o0, n, N) => n * s <= N ? (N - n * s) / 2 - o0 : Math.max(N - n * s - o0, Math.min(-o0, v)); Z.s = s; Z.x = lim(x, Z.l, Z.w, W); Z.y = lim(y, Z.t, Z.h, H); m.style.transform = `translate(${Z.x}px,${Z.y}px) scale(${s})`; };
    /* garde le point (px, py) de l'écran sous le doigt */
    const zat = (s, px, py, b) => { const m = P[i].querySelector('img'), l = m.offsetLeft + m.offsetParent.offsetLeft, t = m.offsetTop + m.offsetParent.offsetTop, ux = (b.px - l - b.x) / b.s, uy = (b.py - t - b.y) / b.s; s = Math.max(1, Math.min(4, s)); zset(s, px - l - ux * s, py - t - uy * s); };
    const loc = e => { const r = st.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; let G = null, tap = 0;
    let D = null;
    bw.onpointerdown = e => {
      if (o.imgs) { fs.set(e.pointerId, loc(e)); if (fs.size === 2 && !(D && D.m)) { if (T && T.end) T.end(); D = null; const [a, b] = [...fs.values()]; G = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, b: { s: Z ? Z.s : 1, x: Z ? Z.x : 0, y: Z ? Z.y : 0, px: (a[0] + b[0]) / 2, py: (a[1] + b[1]) / 2 } }; return; } }
      if (!e.isPrimary) return; if (Z) { const [x, y] = loc(e); D = { id: e.pointerId, pan: [x, y, Z.x, Z.y], m: 0 }; return; }
      if (T && T.end) T.end(); const r = st.getBoundingClientRect(); D = { x: Math.max(0, Math.min(W, e.clientX - r.left)), y: e.clientY - r.top, cx: e.clientX, cy: e.clientY, id: e.pointerId, m: 0, v: 0, lx: e.clientX, lt: e.timeStamp }; };
    bw.onpointermove = e => {
      if (fs.has(e.pointerId)) fs.set(e.pointerId, loc(e)); if (G && fs.size === 2) { const [a, b] = [...fs.values()]; zat(G.b.s * Math.hypot(a[0] - b[0], a[1] - b[1]) / G.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, G.b); justDragged = Date.now(); return; }
      if (!D || e.pointerId !== D.id) return; if (D.pan) { const [x, y] = loc(e), p = D.pan; if (Z && Math.hypot(x - p[0], y - p[1]) > 4) { justDragged = Date.now(); zset(Z.s, p[2] + x - p[0], p[3] + y - p[1]); } return; } const dx = e.clientX - D.cx, dt = e.timeStamp - D.lt; if (dt > 0) { D.v = D.v * .4 + (e.clientX - D.lx) / dt * .6; D.lx = e.clientX; D.lt = e.timeStamp; }
      if (!D.m) {
        if (Math.abs(dx) < 7) return; const dir = dx < 0 ? 1 : -1; if (Math.abs(e.clientY - D.cy) > Math.abs(dx) * 1.6) return; D.m = 1; try { bw.setPointerCapture(D.id); } catch (x) {}
        if (!can(dir)) { D.no = 1; D.past = dir; return; } if (still()) { D.no = 1; i += dir; return show(); }
        D.o = dx; T = start(dir, Math.max(-1, Math.min(1, (D.y / H - .5) * 2)) * .15); D.k = Math.min(2.8, 2 * (W + T.R) / Math.max(60, dir > 0 ? D.x : W - D.x)); D.T = T;
      }
      if (D.no || T !== D.T) return; const m = (dx - D.o) * D.k; D.t = T.dir > 0 ? T.U + Math.min(0, m) : 2 * T.lo - T.U + PI * T.R + Math.max(0, m); T.set(T.fit(D.t));
    };
    const up = e => { fs.delete(e.pointerId); if (fs.size < 2) G = null; if (D && D.pan) { D = null; return; } if (!D || e.pointerId !== D.id) return; const q = D; D = null; if (!q.m) return; q.m = 2; justDragged = Date.now(); if (q.past && e.type === 'pointerup' && Math.abs(e.clientX - q.cx) > 50) return o.past(q.past); if (q.no || T !== q.T || !T) return; const p = (T.hi - T.a) / (T.hi - T.lo), go = T.dir > 0 ? q.v < -.25 || (p > .42 && q.v < .25) : q.v > .25 || (p < .58 && q.v > -.25); if (go && X.sfx) X.sfx('tap'); finish(T, e.type === 'pointercancel' ? false : go); };
    let justDragged = 0; bw.onpointerup = bw.onpointercancel = up;
    bw.addEventListener('click', e => { if (Date.now() - justDragged < 350) { e.stopPropagation(); return; } if (e.target.closest('[data-say],[data-dl],label,input,button')) return; const x = e.clientX - st.getBoundingClientRect().left; if (Z || (o.imgs && x >= W * .28 && x <= W * .72)) { const n = Date.now(), [px, py] = loc(e); if (n - tap < 350) { tap = 0; if (Z) unz(); else zat(2.2, px, py, { s: 1, x: 0, y: 0, px, py }); } else tap = n; return; } if (x > W * .72) turn(1); else if (x < W * .28) turn(-1); });
    if (bar) bar.onclick = e => { const b = e.target.closest('[data-b]'); if (b) return turn(+b.dataset.b); if (e.target.closest('[data-a=som]') && som > 0 && i !== som) jump(som); };
    bw.addEventListener('click', e => { const b = e.target.closest('[data-bpg]'); if (b) jump(+b.dataset.bpg); });
    /* Aller droit à une page : un seul tour de page, dans le bon sens */
    function jump(n) { if (T && T.end) T.end(); if (n === i || !P[n]) return; X.sfx && X.sfx('tap'); if (still()) { i = n; return show(); } const dir = n > i ? 1 : -1, src = P[dir > 0 ? i : n], under = P[dir > 0 ? n : i]; if (!under.isConnected) st.append(under); T = curl(st, W, H, src, dir, .09); if (dir > 0) src.remove(); T.set(dir > 0 ? T.hi : T.lo); T.end = run(T, dir > 0 ? T.lo : T.hi, TURN, 1, () => { T = null; i = n; show(); }); }
    const key = e => { if (!bw.isConnected) return removeEventListener('keydown', key); if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); }; addEventListener('keydown', key);
    let rz = 0; const size = () => { if (!bw.isConnected) return removeEventListener('resize', size); clearTimeout(rz); rz = setTimeout(() => { if (!bw.isConnected || st.clientWidth === W && st.clientHeight === H) return; if (T && T.end) T.end(); T = null; D = null; const f = i / Math.max(1, P.length - 1); paginate(); i = Math.round(f * (P.length - 1)); show(); }, 200); }; addEventListener('resize', size);
    try { await document.fonts.ready; } catch (e) {}
    if (!bw.isConnected) return; paginate(); i = o.at === 'end' ? P.length - 1 : Math.min(o.at || 0, P.length - 1); show();
    if (o.imgs) { try { await P[i].querySelector('img').decode(); } catch (e) {} }
    /* la toute première fois : le coin se soulève pour montrer le geste */
    let vu = 1; try { vu = localStorage['lire-arabe.bk']; } catch (e) {}
    if (!vu && !still()) setTimeout(() => { if (!bw.isConnected || T || D || i || P.length < 2 || document.querySelector('.scr')) return; T = start(1, .15); T.set(T.hi); const t = T, t0 = performance.now(); let raf = 0; t.end = () => { cancelAnimationFrame(raf); T = null; show(); }; const f = n => { if (T !== t) return; const k = Math.min(1, (n - t0) / 1300); t.set(t.hi - Math.sin(k * PI) * W * .22); if (k < 1) raf = requestAnimationFrame(f); else t.end(); }; raf = requestAnimationFrame(f); }, 1500);
    window.__book = { get T() { return T; }, get Z() { return Z; }, turn, jump, get i() { return i; }, get P() { return P; } };
  };
})();
