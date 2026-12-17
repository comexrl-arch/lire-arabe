/* Contenu des cours. Structure prévue pour accueillir plus tard la méthode de Médine, tome par tome :
   chaque cours = { id, title, sub, lessons:[...] }, chaque leçon = { id, title, glyph, kind, intro:[...], items:[...] }.
   item = { ar (texte affiché), tr (translittération), fr (sens ou description), say (texte lu, sinon ar), ex/exTr/exFr (exemple coranique) } */
window.COURSES = (() => {
  const L = (ar, tr, name, nameAr, fr, ex, exTr, exFr) => ({ ar, tr, name, nameAr, fr, say: nameAr, ex, exTr, exFr });
  const letters = [
    L('ا','a / â','alif','أَلِف','Support de la hamza ou voyelle longue « â ». Ne se prononce pas seule.','أَحَدٌ','aḥadoun','Un (unique)'),
    L('ب','b','bâ','بَاء','Comme le « b » français.','بِسْمِ','bismi','au nom de'),
    L('ت','t','tâ','تَاء','Comme le « t » français.','تَبَّتْ','tabbat','périssent'),
    L('ث','th','thâ','ثَاء','« th » anglais de « think » : langue entre les dents, sans voix.','ثُمَّ','thoumma','puis'),
    L('ج','dj','djîm','جِيم','« dj » comme dans « djinn ».','جَنَّةٌ','djannatoun','jardin, paradis'),
    L('ح','ḥ','ḥâ','حَاء','« h » soufflé fort du fond de la gorge, sans racler (comme quand on souffle sur des lunettes).','الْحَمْدُ','al-ḥamdou','la louange'),
    L('خ','kh','khâ','خَاء','« r » raclé, comme la « jota » espagnole.','خَلَقَ','khalaqa','Il a créé'),
    L('د','d','dâl','دَال','Comme le « d » français.','دِينِ','dîni','religion, rétribution'),
    L('ذ','dh','dhâl','ذَال','« th » anglais de « this » : langue entre les dents, avec voix.','ذِكْرٌ','dhikroun','rappel'),
    L('ر','r','râ','رَاء','« r » roulé du bout de la langue.','رَبِّ','rabbi','Seigneur'),
    L('ز','z','zây','زَاي','Comme le « z » français.','زَكَاةٌ','zakâtoun','aumône purificatrice'),
    L('س','s','sîn','سِين','« s » toujours dur, comme « sac ».','سَلَامٌ','salâmoun','paix'),
    L('ش','ch','chîn','شِين','« ch » comme « chat ».','شَمْسٌ','chamsoun','soleil'),
    L('ص','ṣ','ṣâd','صَاد','« s » emphatique : langue plaquée, son grave et plein.','صِرَاطَ','ṣirâṭa','chemin'),
    L('ض','ḍ','ḍâd','ضَاد','« d » emphatique, son grave. Lettre propre à l’arabe.','ضُحًى','ḍouḥan','matinée'),
    L('ط','ṭ','ṭâ','طَاء','« t » emphatique, son grave et plein.','طَعَامِ','ṭaʿâmi','nourriture'),
    L('ظ','ẓ','ẓâ','ظَاء','« dh » emphatique : langue entre les dents, son grave.','ظُلُمَاتٌ','ẓouloumâtoun','ténèbres'),
    L('ع','ʿ','ʿayn','عَيْن','Son serré du milieu de la gorge, sans équivalent en français.','عِلْمٌ','ʿilmoun','science'),
    L('غ','gh','ghayn','غَيْن','« r » grasseyé à la parisienne.','غَفُورٌ','ghafoûroun','Pardonneur'),
    L('ف','f','fâ','فَاء','Comme le « f » français.','فَلَقِ','falaqi','aube'),
    L('ق','q','qâf','قَاف','« k » très profond, du fond de la gorge.','قُلْ','qoul','Dis !'),
    L('ك','k','kâf','كَاف','Comme le « k » français.','كِتَابٌ','kitâboun','livre'),
    L('ل','l','lâm','لَام','Comme le « l » français.','لَيْلَةِ','laylati','nuit'),
    L('م','m','mîm','مِيم','Comme le « m » français.','مَلِكِ','maliki','roi'),
    L('ن','n','noûn','نُون','Comme le « n » français.','نَاسِ','nâsi','gens'),
    L('ه','h','hâ','هَاء','« h » léger expiré, comme un soupir.','هُوَ','houwa','Lui (Il)'),
    L('و','w / oû','wâw','وَاو','« w » de « web », ou voyelle longue « oû ».','وَجْهُ','wadjhou','visage'),
    L('ي','y / î','yâ','يَاء','« y » de « yeux », ou voyelle longue « î ».','يَوْمِ','yawmi','jour'),
  ];
  const pick = s => s.split(' ').map(c => letters.find(l => l.ar === c));
  const NC = ['ا','د','ذ','ر','ز','و'];

  const syl = (h, tr) => (c, i) => ({ ar: c + h, tr: tr(letters.find(l=>l.ar===c)) });
  const base = 'ب ت ث ج ح خ د ذ ر ز س ش'.split(' ');
  const base2 = 'ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');
  const c0 = l => l.tr.split(' / ')[0];
  const W = (ar, tr, fr) => ({ ar, tr, fr });

  const forms = 'ب ج س ع ف ك م ه'.split(' ').map(c => {
    const l = letters.find(x => x.ar === c), z = '\u200D';
    return { ar: c, tr: l.name, fr: 'isolée · début · milieu · fin', forms: [c, c + z, z + c + z, z + c], say: l.nameAr };
  });
  const formsNC = NC.map(c => {
    const l = letters.find(x => x.ar === c), z = '\u200D';
    return { ar: c, tr: l.name, fr: 'ne se lie jamais à la lettre suivante', forms: [c, z + c], nc: true, say: l.nameAr };
  });

  const bases = {
    id: 'bases', title: 'Révision des bases', sub: 'Alphabet, voyelles et premiers mots du Coran, dans l’ordre que tu veux',
    lessons: [
      { id:'a1', title:'Alphabet 1', glyph:'ب', kind:'letters', items: pick('ا ب ت ث'),
        intro:['L’arabe s’écrit et se lit <b>de droite à gauche</b>. L’alphabet compte <b>28 lettres</b>, toutes des consonnes : les voyelles courtes s’écrivent avec de petits signes au-dessus ou au-dessous des lettres.',
               'Les lettres <b>ب ت ث</b> ont exactement la même forme : seuls les <b>points</b> changent. Un point dessous : bâ. Deux dessus : tâ. Trois dessus : thâ.',
               'Le <b>alif</b> ا est un simple trait vertical. Il sert de support ou allonge le son « a ».'] },
      { id:'a2', title:'Alphabet 2', glyph:'ج', kind:'letters', items: pick('ج ح خ'),
        intro:['Encore une famille d’une même forme : <b>ج ح خ</b>. Point dessous : djîm. Pas de point : ḥâ. Point dessus : khâ.',
               'Le <b>ḥâ</b> ح est un souffle fort de la gorge, sans raclement. Le <b>khâ</b> خ, lui, racle. Écoute la différence plusieurs fois.'] },
      { id:'a3', title:'Alphabet 3', glyph:'ر', kind:'letters', items: pick('د ذ ر ز'),
        intro:['Deux paires : <b>د ذ</b> (dâl, dhâl) et <b>ر ز</b> (râ, zây). Chaque fois, la seconde a un point de plus.',
               'Ces quatre lettres font partie des <b>six lettres qui ne s’attachent jamais</b> à la lettre qui les suit.'] },
      { id:'a4', title:'Alphabet 4', glyph:'ش', kind:'letters', items: pick('س ش ص ض'),
        intro:['<b>س</b> (sîn) et <b>ش</b> (chîn, trois points) ont des « dents ».',
               '<b>ص</b> (ṣâd) et <b>ض</b> (ḍâd) ont une boucle : ce sont des lettres <b>emphatiques</b>, prononcées avec la langue plaquée, d’un son plus grave et plus plein.'] },
      { id:'a5', title:'Alphabet 5', glyph:'ع', kind:'letters', items: pick('ط ظ ع غ'),
        intro:['<b>ط ظ</b> sont aussi emphatiques : graves et pleines.',
               '<b>ع</b> (ʿayn) et <b>غ</b> (ghayn) se distinguent par un point. Le ʿayn n’existe pas en français : écoute-le souvent et répète.'] },
      { id:'a6', title:'Alphabet 6', glyph:'ق', kind:'letters', items: pick('ف ق ك ل'),
        intro:['<b>ف</b> (un point) et <b>ق</b> (deux points) se ressemblent. Le qâf est un « k » pris tout au fond de la gorge.',
               '<b>ك</b> est le « k » normal. <b>ل</b> (lâm) est le « l » : il apparaît dans l’article <b>ال</b> « le, la ».'] },
      { id:'a7', title:'Alphabet 7', glyph:'م', kind:'letters', items: pick('م ن ه و ي'),
        intro:['Les dernières lettres : <b>م ن ه و ي</b>.',
               '<b>و</b> et <b>ي</b> ont deux rôles : consonnes (w, y) ou voyelles longues (oû, î). Tu verras cela dans la leçon des voyelles longues.'] },
      { id:'f1', title:'Les formes des lettres', glyph:'ـبـ', kind:'forms', items: forms.concat(formsNC),
        intro:['Dans un mot, les lettres <b>s’attachent</b> entre elles et changent un peu de forme selon leur place : <b>isolée</b>, <b>au début</b>, <b>au milieu</b>, <b>à la fin</b>.',
               'Six lettres <b>ne s’attachent jamais</b> à la lettre suivante : <b>ا د ذ ر ز و</b>. Après elles, la lettre suivante reprend sa forme de début.',
               'À connaître aussi : <b>ء</b> (hamza, petit arrêt de la voix), <b>ة</b> (tâ marbouṭa, « t » ou « a » en fin de mot) et <b>ى</b> (alif maqṣoûra, « â » en fin de mot).'] },
      { id:'v1', title:'La fatḥa', glyph:'بَ', kind:'syll', items: base.map(syl('\u064E', l => c0(l) + 'a')).concat([W('كَتَبَ','kataba','il a écrit'),W('خَلَقَ','khalaqa','Il a créé'),W('فَتَحَ','fataḥa','il a ouvert')]),
        intro:['La <b>fatḥa</b> est un petit trait <b>au-dessus</b> de la lettre : <span class="ar-i">بَ</span>. Elle se prononce « <b>a</b> ».',
               'Lis chaque lettre avec sa fatḥa : ba, ta, tha… puis lis les mots lettre par lettre.'] },
      { id:'v2', title:'La kasra', glyph:'بِ', kind:'syll', items: base2.map(syl('\u0650', l => c0(l) + 'i')).concat([W('عَلِمَ','ʿalima','il a su'),W('رَحِمَ','raḥima','il a fait miséricorde'),W('سَمِعَ','samiʿa','il a entendu')]),
        intro:['La <b>kasra</b> est un petit trait <b>au-dessous</b> de la lettre : <span class="ar-i">بِ</span>. Elle se prononce « <b>i</b> ».'] },
      { id:'v3', title:'La ḍamma', glyph:'بُ', kind:'syll', items: base.concat(base2).filter((c,i)=>i%2===0).map(syl('\u064F', l => c0(l) + 'ou')).concat([W('كُتُبُ','koutoubou','livres'),W('رُسُلُ','rousoulou','messagers'),W('هُوَ','houwa','Lui')]),
        intro:['La <b>ḍamma</b> est un petit « و » <b>au-dessus</b> de la lettre : <span class="ar-i">بُ</span>. Elle se prononce « <b>ou</b> ».',
               'Tu connais maintenant les trois voyelles courtes : <b>a</b> (fatḥa), <b>i</b> (kasra), <b>ou</b> (ḍamma).'] },
      { id:'v4', title:'Le soukoûn', glyph:'بْ', kind:'syll', items: [W('قُلْ','qoul','dis'),W('لَمْ','lam','ne… pas (passé)'),W('مِنْ','min','de'),W('عَنْ','ʿan','au sujet de'),W('قَدْ','qad','déjà'),W('لَكُمْ','lakoum','pour vous'),W('أَنْتَ','anta','toi'),W('يَوْمِ','yawmi','jour')],
        intro:['Le <b>soukoûn</b> est un petit rond au-dessus de la lettre : <span class="ar-i">بْ</span>. Il indique qu’il n’y a <b>pas de voyelle</b> : la lettre s’arrête net.',
               'Exemple : <span class="ar-i">قُلْ</span> = qou + l → « qoul ».'] },
      { id:'v5', title:'Les voyelles longues', glyph:'بَا', kind:'syll', items: [W('بَا','bâ','a long'),W('بِي','bî','i long'),W('بُو','boû','ou long'),W('قَالَ','qâla','il a dit'),W('قِيلَ','qîla','il a été dit'),W('يَقُولُ','yaqoûlou','il dit'),W('نُورٌ','noûroun','lumière'),W('نَارٌ','nâroun','feu'),W('دِينٌ','dînoun','religion')],
        intro:['Une voyelle courte suivie de sa lettre « sœur » devient <b>longue</b> (on la tient deux temps) :',
               'fatḥa + <b>ا</b> → « â » · kasra + <b>ي</b> → « î » · ḍamma + <b>و</b> → « oû ».',
               'Dans le Coran, bien tenir les voyelles longues change le sens : c’est essentiel.'] },
      { id:'v6', title:'La chadda', glyph:'بّ', kind:'syll', items: [W('رَبِّ','rabbi','Seigneur'),W('ثُمَّ','thoumma','puis'),W('إِنَّ','inna','certes'),W('جَنَّةٌ','djannatoun','paradis'),W('الْحَقُّ','al-ḥaqqou','la vérité'),W('مُحَمَّدٌ','mouḥammadoun','Muhammad')],
        intro:['La <b>chadda</b> ressemble à un petit « w » : <span class="ar-i">بّ</span>. Elle <b>double</b> la lettre : on appuie dessus.',
               'Exemple : <span class="ar-i">رَبِّ</span> = rab-bi, pas « rabi ».'] },
      { id:'v7', title:'Le tanwîn', glyph:'بٌ', kind:'syll', items: [W('كِتَابٌ','kitâboun','un livre (sujet)'),W('كِتَابًا','kitâban','un livre (objet)'),W('كِتَابٍ','kitâbin','d’un livre'),W('أَحَدٌ','aḥadoun','un'),W('نَارًا','nâran','un feu'),W('سَلَامٌ','salâmoun','paix')],
        intro:['Le <b>tanwîn</b>, c’est la voyelle <b>doublée</b> en fin de mot, qui ajoute un son « n » :',
               '<span class="ar-i">ـٌ</span> « oun » · <span class="ar-i">ـًا</span> « an » · <span class="ar-i">ـٍ</span> « in ». Il marque souvent un nom indéfini (« un »).'] },
      { id:'v8', title:'L’article ال', glyph:'ال', kind:'syll', items: [W('الْقَمَرُ','al-qamarou','la lune'),W('الْكِتَابُ','al-kitâbou','le livre'),W('الْحَمْدُ','al-ḥamdou','la louange'),W('الشَّمْسُ','ach-chamsou','le soleil'),W('النَّاسُ','an-nâsou','les gens'),W('الدِّينِ','ad-dîni','la religion'),W('الصِّرَاطَ','aṣ-ṣirâṭa','le chemin'),W('الرَّحِيمِ','ar-raḥîmi','le Très Miséricordieux')],
        intro:['<b>ال</b> signifie « le, la, les ». Il se lit de deux façons :',
               '<b>Lettres lunaires</b> : on prononce le « l » (<span class="ar-i">الْقَمَرُ</span> al-qamar). Le lâm porte un soukoûn.',
               '<b>Lettres solaires</b> : le « l » disparaît et la lettre suivante est doublée par une chadda (<span class="ar-i">الشَّمْسُ</span> ach-chams, pas « al-chams »).',
               'Les 14 lettres solaires : ت ث د ذ ر ز س ش ص ض ط ظ ل ن.'] },
      { id:'q1', title:'Sourate Al-Fâtiḥa', glyph:'الْحَمْدُ', kind:'verse', sura:1, verses:[
          ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ','Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux'],
          ['الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ','Louange à Allah, Seigneur des mondes'],
          ['الرَّحْمَٰنِ الرَّحِيمِ','le Tout Miséricordieux, le Très Miséricordieux'],
          ['مَالِكِ يَوْمِ الدِّينِ','Maître du Jour de la rétribution'],
          ['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','C’est Toi que nous adorons, et c’est Toi dont nous implorons le secours'],
          ['اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','Guide-nous sur le droit chemin'],
          ['صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ','le chemin de ceux que Tu as comblés de bienfaits, non de ceux qui ont encouru Ta colère, ni des égarés'] ],
        items: [W('بِسْمِ','bismi','au nom de'),W('اللَّهِ','llâhi','Allah'),W('الْحَمْدُ','al-ḥamdou','la louange'),W('رَبِّ','rabbi','Seigneur'),W('الْعَالَمِينَ','al-ʿâlamîna','les mondes'),W('مَالِكِ','mâliki','Maître'),W('يَوْمِ','yawmi','jour'),W('نَعْبُدُ','naʿboudou','nous adorons'),W('نَسْتَعِينُ','nastaʿînou','nous demandons l’aide'),W('اهْدِنَا','ihdinâ','guide-nous'),W('الْمُسْتَقِيمَ','al-moustaqîma','le droit'),W('أَنْعَمْتَ','anʿamta','Tu as comblé')],
        intro:['Mets tout en pratique sur la sourate que tu récites dans chaque prière.',
               'Lis chaque verset mot par mot, puis écoute la récitation. Le <b>ٰ</b> (petit alif suscrit) dans <span class="ar-i">الرَّحْمَٰنِ</span> se lit comme un « â » long : ar-raḥmân.'] },
      { id:'q2', title:'Sourate Al-Ikhlâṣ', glyph:'أَحَدٌ', kind:'verse', sura:112, verses:[
          ['قُلْ هُوَ اللَّهُ أَحَدٌ','Dis : Il est Allah, Unique'],
          ['اللَّهُ الصَّمَدُ','Allah, le Seul à être imploré'],
          ['لَمْ يَلِدْ وَلَمْ يُولَدْ','Il n’a jamais engendré, n’a pas été engendré'],
          ['وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ','et nul n’est égal à Lui'] ],
        items: [W('قُلْ','qoul','dis'),W('هُوَ','houwa','Lui'),W('أَحَدٌ','aḥadoun','unique'),W('الصَّمَدُ','aṣ-ṣamadou','l’Absolu'),W('لَمْ','lam','ne… pas'),W('يَلِدْ','yalid','il engendre'),W('يُولَدْ','yoûlad','il est engendré'),W('يَكُنْ','yakoun','il est')],
        intro:['Une sourate courte qui réunit tout : soukoûn (<span class="ar-i">قُلْ</span>), chadda et lettre solaire (<span class="ar-i">الصَّمَدُ</span>), tanwîn (<span class="ar-i">أَحَدٌ</span>), voyelle longue (<span class="ar-i">يُولَدْ</span>).'] },
    ]
  };
  bases.lessons.forEach(l => { if (l.kind === 'letters') l.items = l.items.map(x => Object.assign({}, x, { tr: x.name, desc: x.fr, fr: x.tr })); });

  return [
    bases,
    { id:'medine1', title:'Méthode de Médine · tome 1', sub:'À venir : ajouté à partir de tes PDF', lessons:[] },
    { id:'medine2', title:'Méthode de Médine · tome 2', sub:'À venir', lessons:[] },
    { id:'medine3', title:'Méthode de Médine · tome 3', sub:'À venir', lessons:[] },
  ];
})();
window.LETTERS_ALL = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');
