/* Les schèmes : deviner le sens d'un mot jamais vu à partir de sa racine. */
(() => {
  const a = s => '<span class="ar-i">' + s + '</span>';
  const W = (ar, tr, fr) => ({ ar, tr, fr });
  const g = window.COURSES.find(c => c.id === 'grammaire'); if (!g) return;
  g.lessons.push({ id: 'g-schemes', title: 'Racines et schèmes : deviner un mot', glyph: 'فَاعِل', kind: 'gram', full: true, intro: [
    'Presque chaque mot arabe vient d’une <b>racine</b> de 3 lettres. ' + a('ع ل م') + ' = l’idée de savoir.',
    'On pose cette racine dans un <b>moule</b> (schème), et le moule donne le sens : ' + a('فَاعِل') + ' = celui qui fait, ' + a('مَفْعُول') + ' = ce qui est fait, ' + a('مَفْعَل') + ' = le lieu où on le fait.',
    'Avec 10 moules, tu devines des centaines de mots du Coran : ' + a('عَالِم') + ' savant, ' + a('مَعْلُوم') + ' connu, ' + a('عَلِيم') + ' Omniscient, ' + a('عَلَّمَ') + ' enseigner.'],
    items: [
      W('عَالِم', 'ʿâlim', 'فَاعِل celui qui fait : savant'), W('مَعْلُوم', 'maʿloûm', 'مَفْعُول ce qui est fait : connu'),
      W('عَلِيم', 'ʿalîm', 'فَعِيل qualité forte : Omniscient'), W('غَفَّار', 'ghaffâr', 'فَعَّال qui fait beaucoup : qui pardonne sans cesse'),
      W('مَسْجِد', 'masdjid', 'مَفْعِل lieu : lieu de prosternation, mosquée'), W('أَكْبَر', 'akbar', 'أَفْعَل plus… : plus grand'),
      W('مُؤْمِن', 'mou’min', 'مُفْعِل celui qui fait (verbe à 4 lettres) : croyant'), W('مُعَلِّم', 'mouʿallim', 'مُفَعِّل celui qui fait faire : enseignant'),
      W('تَنْزِيل', 'tanzîl', 'تَفْعِيل l’action de faire faire : révélation (faire descendre)'), W('اِسْتِغْفَار', 'istighfâr', 'اِسْتِفْعَال demander : demande de pardon'),
      W('عِلْم', 'ʿilm', 'فِعْل le nom de l’action : savoir, science'), W('كِتَاب', 'kitâb', 'فِعَال : livre (ce qu’on écrit)')
    ] });
  window.COURSES.push({ id: 'sourates', title: 'Mes sourates', sub: 'Les mots de tes sourates', lessons: [] });
})();
