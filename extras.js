/* Nouveautés 5, 7, 8 : défi du verset, subtilités, écoute mains libres. Chargé après le script principal. */
(() => {
  const X = window.APPX; if (!X) return; const { QD, C, esc, I, shuffle, nrm, lookup, sfx, today, addXP, save, confetti, playFiles, audf, speak, toast } = X;
  const ov = (cls, html) => { const o = document.getElementById('ovl'); if (o) o.remove(); const d = document.createElement('div'); d.id = 'ovl'; d.className = 'ovl ' + cls; d.innerHTML = html; document.body.appendChild(d); document.body.classList.add('ovl-open'); d.scrollTop = 0; return d; };
  window.closeOv = () => { const d = document.getElementById('ovl'); if (d) d.remove(); document.body.classList.remove('ovl-open'); HF.on = false; try { speechSynthesis.cancel(); } catch (e) {} if (X.curAudio) { X.curAudio.pause(); } try { HA.pause(); } catch (e) {} };
  const head = (t, sub) => `<header class="ovh"><button class="ovx" data-x="close" aria-label="Fermer">×</button><div><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</div></header>`;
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
      ${done ? `<p class="fb ok">${D.shown ? 'Voici le bon ordre. Demain, un nouveau verset !' : D.tries ? '✓ Trouvé !' : '🎉 Parfait du premier coup !'}</p><div class="dwords">${ws.map(w => { const L = QD.lem[w[2]], f = L && L[1] ? L[1] : (lookup(w[0]) || {}).fr; return `<span><b lang="ar">${esc(w[0])}</b><small>${esc(f ? f.split(/[,;]/)[0] : '·')}</small></span>`; }).join('')}</div>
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

  window.openDefi = () => defiStart(0);
  window.openSubtil = () => { SI = 0; subRender(); };
  window.openHF = hfStart;

  document.addEventListener('click', e => {
    const o = e.target.closest('[data-ox]'); if (o) { e.preventDefault(); e.stopPropagation(); ({ defi: openDefi, subtil: openSubtil, hf: openHF })[o.dataset.ox](); return; }
    const x = e.target.closest('#ovl [data-x]'); if (!x) return;
    e.preventDefault(); e.stopPropagation(); const a = x.dataset.x, j = +x.dataset.j;
    if (a === 'close') return closeOv();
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
})();
