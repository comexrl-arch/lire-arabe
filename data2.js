/* Niveau intermédiaire : grammaire et vocabulaire du Coran. Même format que data.js (item = { ar, tr, fr }). */
(() => {
  const W = (ar, tr, fr) => ({ ar, tr, fr });
  const a = s => `<span class="ar-i">${s}</span>`;
  const G = (id, title, glyph, intro, items) => ({ id, title, glyph, kind: 'gram', intro, items });
  const V = (id, title, glyph, items) => ({ id, title, glyph, kind: 'vocab', items,
    intro: ['Ces mots font partie des plus fréquents du Coran. Les connaître permet de reconnaître une grande partie de chaque page.',
            'Écoute chaque mot, répète-le, puis fais le quiz. Les mots réussis reviennent ensuite dans tes révisions.'] });

  const gram = {
    id: 'grammaire', title: 'Grammaire du Coran', sub: 'Les structures qui reviennent à chaque verset',
    lessons: [
      G('g1', 'Le nom et ses trois cas', 'كِتَابٌ', [
        'En arabe, la <b>dernière voyelle</b> d’un nom change selon sa fonction : c’est l’<b>iʿrâb</b>.',
        '<b>Sujet</b> (marfoûʿ) : finale <b>-ou</b> ' + a('الْكِتَابُ') + '. <b>Objet</b> (manṣoûb) : finale <b>-a</b> ' + a('الْكِتَابَ') + '. <b>Après une préposition ou en complément de nom</b> (madjroûr) : finale <b>-i</b> ' + a('الْكِتَابِ') + '.',
        'Sans article, la finale prend le tanwîn : ' + a('كِتَابٌ') + ' · ' + a('كِتَابًا') + ' · ' + a('كِتَابٍ') + '.',
        'Exemple : ' + a('ذَٰلِكَ الْكِتَابُ') + ' (le Livre, sujet) et ' + a('فِي الْكِتَابِ') + ' (dans le Livre, après فِي).'],
        [W('الْكِتَابُ','al-kitâbou','le livre (sujet)'),W('الْكِتَابَ','al-kitâba','le livre (objet)'),W('الْكِتَابِ','al-kitâbi','du livre (après préposition)'),
         W('كِتَابٌ','kitâboun','un livre (sujet)'),W('كِتَابًا','kitâban','un livre (objet)'),W('كِتَابٍ','kitâbin','d’un livre'),
         W('الْحَمْدُ لِلَّهِ','al-ḥamdou lillâhi','la louange est à Allah'),W('فِي الْأَرْضِ','fî l-arḍi','sur la terre'),W('خَلَقَ اللَّهُ السَّمَاوَاتِ','khalaqa llâhou s-samâwâti','Allah a créé les cieux')]),
      G('g2', 'Masculin, féminin, duel, pluriel', 'ـَة', [
        'Le <b>féminin</b> se forme souvent avec ' + a('ة') + ' : ' + a('مُؤْمِنٌ') + ' croyant → ' + a('مُؤْمِنَةٌ') + ' croyante.',
        'Le <b>duel</b> (deux) : ' + a('ـَانِ') + ' au sujet, ' + a('ـَيْنِ') + ' sinon.',
        '<b>Pluriel masculin régulier</b> : ' + a('ـُونَ') + ' au sujet, ' + a('ـِينَ') + ' sinon. <b>Pluriel féminin régulier</b> : ' + a('ـَاتٌ') + '.',
        'Beaucoup de noms ont un <b>pluriel brisé</b> : la forme interne change, ' + a('كِتَابٌ') + ' → ' + a('كُتُبٌ') + '. Il faut l’apprendre avec le mot.'],
        [W('مُؤْمِنٌ','mou’minoun','un croyant'),W('مُؤْمِنَةٌ','mou’minatoun','une croyante'),W('مُؤْمِنَانِ','mou’minâni','deux croyants'),
         W('الْمُؤْمِنُونَ','al-mou’minoûna','les croyants (sujet)'),W('الْمُؤْمِنِينَ','al-mou’minîna','les croyants (objet)'),W('الْمُؤْمِنَاتُ','al-mou’minâtou','les croyantes'),
         W('جَنَّتَانِ','djannatâni','deux jardins'),W('كُتُبٌ','koutouboun','des livres'),W('رُسُلٌ','rousouloun','des messagers'),W('قُلُوبٌ','qouloûboun','des cœurs')]),
      G('g3', 'Les pronoms personnels', 'هُوَ', [
        'Les pronoms isolés servent surtout de <b>sujet</b> d’une phrase nominale : ' + a('هُوَ اللَّهُ') + ' « Il est Allah ».',
        'En arabe, on distingue le masculin et le féminin même pour « tu » et « vous ».'],
        [W('أَنَا','anâ','je, moi'),W('نَحْنُ','naḥnou','nous'),W('أَنْتَ','anta','tu (masc.)'),W('أَنْتِ','anti','tu (fém.)'),
         W('أَنْتُمْ','antoum','vous'),W('هُوَ','houwa','il, lui'),W('هِيَ','hiya','elle'),W('هُمْ','houm','ils, eux'),W('هُنَّ','hounna','elles')]),
      G('g4', 'Les pronoms attachés', 'ـهُ', [
        'Collés à la fin d’un nom, les pronoms indiquent le <b>possesseur</b> : ' + a('رَبُّ') + ' + ' + a('ـنَا') + ' → ' + a('رَبُّنَا') + ' « notre Seigneur ».',
        'Collés à un verbe, ils sont <b>complément</b> ; collés à une préposition, ils la complètent : ' + a('عَلَيْهِمْ') + ' « sur eux ».',
        'Les principaux : ' + a('ـي') + ' mon · ' + a('ـنَا') + ' notre · ' + a('ـكَ') + ' ton · ' + a('ـكُمْ') + ' votre · ' + a('ـهُ') + ' son (à lui) · ' + a('ـهَا') + ' son (à elle) · ' + a('ـهُمْ') + ' leur.',
        'Après un « i » ou un « î », ' + a('ـهُ') + ' devient ' + a('ـهِ') + ' et ' + a('ـهُمْ') + ' devient ' + a('ـهِمْ') + '.'],
        [W('رَبِّي','rabbî','mon Seigneur'),W('رَبُّنَا','rabbounâ','notre Seigneur'),W('رَبُّكَ','rabbouka','ton Seigneur'),W('رَبُّكُمْ','rabboukoum','votre Seigneur'),
         W('رَبُّهُ','rabbouhou','son Seigneur (à lui)'),W('رَبُّهَا','rabbouhâ','son Seigneur (à elle)'),W('رَبُّهُمْ','rabbouhoum','leur Seigneur'),
         W('إِلَيْهِ','ilayhi','vers lui'),W('عَلَيْهِمْ','ʿalayhim','sur eux'),W('لَكُمْ','lakoum','pour vous')]),
      G('g5', 'Les prépositions', 'فِي', [
        'Après une préposition, le nom se met au cas <b>-i</b> : ' + a('فِي الْأَرْضِ') + '.',
        'Trois prépositions d’une seule lettre se collent au mot : ' + a('بِـ') + ' par, avec · ' + a('لِـ') + ' pour, à · ' + a('كَـ') + ' comme.',
        'Devant l’article, ' + a('لِـ') + ' fait tomber l’alif : ' + a('لِ + اللَّهِ') + ' → ' + a('لِلَّهِ') + '.'],
        [W('فِي','fî','dans'),W('مِنْ','min','de, parmi'),W('إِلَى','ilâ','vers'),W('عَلَى','ʿalâ','sur'),W('عَنْ','ʿan','au sujet de, loin de'),
         W('بِاللَّهِ','billâhi','en Allah, par Allah'),W('لِلَّهِ','lillâhi','à Allah'),W('مَعَ','maʿa','avec'),W('عِنْدَ','ʿinda','auprès de'),
         W('مِنْ رَبِّهِمْ','min rabbihim','de leur Seigneur')]),
      G('g6', 'L’annexion (iḍâfa)', 'رَبِّ', [
        'Pour dire « le X de Y », on colle deux noms : ' + a('رَسُولُ اللَّهِ') + ' « le Messager d’Allah ».',
        'Le <b>premier</b> nom n’a <b>jamais d’article ni de tanwîn</b>. Le <b>second</b> est toujours au cas <b>-i</b>.',
        'C’est la structure la plus fréquente du Coran : ' + a('رَبِّ الْعَالَمِينَ') + ', ' + a('يَوْمِ الدِّينِ') + ', ' + a('بِسْمِ اللَّهِ') + '.'],
        [W('رَبِّ الْعَالَمِينَ','rabbi l-ʿâlamîna','Seigneur des mondes'),W('يَوْمِ الدِّينِ','yawmi d-dîni','jour de la rétribution'),W('بِسْمِ اللَّهِ','bismi llâhi','au nom d’Allah'),
         W('رَسُولُ اللَّهِ','rasoûlou llâhi','le Messager d’Allah'),W('كِتَابُ اللَّهِ','kitâbou llâhi','le Livre d’Allah'),W('أَصْحَابُ الْجَنَّةِ','aṣḥâbou l-djannati','les gens du Paradis'),
         W('عِبَادُ الرَّحْمَٰنِ','ʿibâdou r-raḥmâni','les serviteurs du Tout Miséricordieux'),W('سَبِيلِ اللَّهِ','sabîli llâhi','le chemin d’Allah')]),
      G('g7', 'L’adjectif et la phrase nominale', 'مُسْتَقِيم', [
        'L’adjectif <b>suit</b> le nom et s’accorde avec lui en tout : article, genre, nombre et cas. ' + a('الصِّرَاطَ الْمُسْتَقِيمَ') + ' « le chemin droit ».',
        'Si le nom a l’article et l’adjectif ne l’a pas, on obtient une <b>phrase</b> avec le verbe « être » sous-entendu : ' + a('اللَّهُ غَفُورٌ') + ' « Allah est Pardonneur ».',
        'Il n’y a pas de verbe « être » au présent en arabe.'],
        [W('الصِّرَاطَ الْمُسْتَقِيمَ','aṣ-ṣirâṭa l-moustaqîma','le chemin droit'),W('عَذَابٌ أَلِيمٌ','ʿadhâboun alîmoun','un châtiment douloureux'),W('أَجْرٌ عَظِيمٌ','adjroun ʿaẓîmoun','une immense récompense'),
         W('رِزْقٌ كَرِيمٌ','rizqoun karîmoun','une subsistance généreuse'),W('اللَّهُ غَفُورٌ رَحِيمٌ','allâhou ghafoûroun raḥîmoun','Allah est Pardonneur, Miséricordieux'),
         W('اللَّهُ أَكْبَرُ','allâhou akbarou','Allah est le plus grand'),W('الْحَقُّ مِنْ رَبِّكَ','al-ḥaqqou min rabbika','la vérité vient de ton Seigneur')]),
      G('g8', 'Démonstratifs et relatifs', 'الَّذِينَ', [
        '<b>Démonstratifs</b> : proche ' + a('هَٰذَا') + ' (masc.) / ' + a('هَٰذِهِ') + ' (fém.) ; lointain ' + a('ذَٰلِكَ') + ' / ' + a('تِلْكَ') + '. Au pluriel : ' + a('هَٰؤُلَاءِ') + ', ' + a('أُولَٰئِكَ') + '.',
        '<b>Relatifs</b> (« qui, que ») : ' + a('الَّذِي') + ' (masc.), ' + a('الَّتِي') + ' (fém.), ' + a('الَّذِينَ') + ' (pluriel). ' + a('الَّذِينَ آمَنُوا') + ' « ceux qui ont cru » revient des dizaines de fois.',
        'Le petit alif suscrit ' + a('ٰ') + ' se lit comme un « â » long : hâdhâ, dhâlika.'],
        [W('هَٰذَا','hâdhâ','ceci, celui-ci'),W('هَٰذِهِ','hâdhihi','celle-ci'),W('ذَٰلِكَ','dhâlika','cela, celui-là'),W('تِلْكَ','tilka','celle-là'),
         W('هَٰؤُلَاءِ','hâ’oulâ’i','ceux-ci'),W('أُولَٰئِكَ','oulâ’ika','ceux-là'),W('الَّذِي','alladhî','celui qui'),W('الَّتِي','allatî','celle qui'),
         W('الَّذِينَ','alladhîna','ceux qui'),W('الَّذِينَ آمَنُوا','alladhîna âmanoû','ceux qui ont cru')]),
      G('g9', 'Le verbe au passé', 'فَعَلَ', [
        'Le verbe se construit sur une <b>racine</b> de trois lettres. Au passé, la base est ' + a('فَعَلَ') + ' : ' + a('كَتَبَ') + ' « il a écrit ».',
        'La <b>terminaison</b> indique la personne : ' + a('ـَ') + ' il · ' + a('ـَتْ') + ' elle · ' + a('ـُوا') + ' ils · ' + a('ـْتَ') + ' tu · ' + a('ـْتُمْ') + ' vous · ' + a('ـْتُ') + ' je · ' + a('ـْنَا') + ' nous.',
        'Le alif de ' + a('ـُوا') + ' ne se prononce pas : ' + a('آمَنُوا') + ' = âmanoû.'],
        [W('كَتَبَ','kataba','il a écrit'),W('كَتَبَتْ','katabat','elle a écrit'),W('كَتَبُوا','kataboû','ils ont écrit'),W('كَتَبْتَ','katabta','tu as écrit'),
         W('كَتَبْتُمْ','katabtoum','vous avez écrit'),W('كَتَبْتُ','katabtou','j’ai écrit'),W('كَتَبْنَا','katabnâ','nous avons écrit'),
         W('آمَنُوا','âmanoû','ils ont cru'),W('قَالُوا','qâloû','ils ont dit'),W('خَلَقْنَا','khalaqnâ','Nous avons créé')]),
      G('g10', 'Le verbe au présent', 'يَفْعَلُ', [
        'Le présent (inaccompli) ajoute surtout un <b>préfixe</b> : ' + a('يَكْتُبُ') + ' « il écrit ».',
        'Préfixes : ' + a('يَـ') + ' il, ils · ' + a('تَـ') + ' elle, tu, vous · ' + a('أَ') + ' je · ' + a('نَـ') + ' nous. Le pluriel ajoute ' + a('ـُونَ') + '.',
        'Pour certains verbes le préfixe prend un « ou » : ' + a('يُؤْمِنُونَ') + ' « ils croient ».'],
        [W('يَكْتُبُ','yaktoubou','il écrit'),W('تَكْتُبُ','taktoubou','elle écrit / tu écris'),W('يَكْتُبُونَ','yaktouboûna','ils écrivent'),W('تَكْتُبُونَ','taktouboûna','vous écrivez'),
         W('أَكْتُبُ','aktoubou','j’écris'),W('نَكْتُبُ','naktoubou','nous écrivons'),
         W('يَعْلَمُ','yaʿlamou','il sait'),W('تَعْلَمُونَ','taʿlamoûna','vous savez'),W('نَعْبُدُ','naʿboudou','nous adorons'),W('يُؤْمِنُونَ','you’minoûna','ils croient')]),
      G('g11', 'L’impératif et la négation', 'لَا', [
        '<b>Impératif</b> : ' + a('قُلْ') + ' dis ! · ' + a('اقْرَأْ') + ' lis ! · ' + a('اعْبُدُوا') + ' adorez !',
        '<b>Négations</b> : ' + a('لَا') + ' + présent = « ne… pas » ou défense (' + a('لَا تَخَفْ') + ' « n’aie pas peur ») · ' + a('مَا') + ' + passé = « n’a pas » · ' + a('لَمْ') + ' + présent apocopé = passé nié (' + a('لَمْ يَلِدْ') + ') · ' + a('لَنْ') + ' + présent = « ne… jamais » (futur).'],
        [W('قُلْ','qoul','dis !'),W('اقْرَأْ','iqra’','lis !'),W('اعْبُدُوا','ouʿboudoû','adorez !'),W('اهْدِنَا','ihdinâ','guide-nous !'),
         W('لَا تَخَفْ','lâ takhaf','n’aie pas peur'),W('لَا يَعْلَمُونَ','lâ yaʿlamoûna','ils ne savent pas'),W('مَا كَانَ','mâ kâna','il n’était pas'),
         W('لَمْ يَلِدْ','lam yalid','Il n’a pas engendré'),W('لَنْ تَرَانِي','lan tarânî','tu ne Me verras pas')]),
      G('g12', 'Racines et schèmes', 'ع ل م', [
        'Presque chaque mot vient d’une <b>racine de trois lettres</b> qui porte le sens. Les <b>schèmes</b> (moules) ajoutent une nuance.',
        'Racine ' + a('ع ل م') + ' (savoir) : ' + a('عَالِمٌ') + ' (schème فَاعِل : celui qui fait) · ' + a('مَعْلُومٌ') + ' (مَفْعُول : ce qui subit) · ' + a('عَلِيمٌ') + ' (فَعِيل : qualité permanente).',
        'Le schème ' + a('مَفْعَل') + ' donne un lieu : ' + a('مَسْجِدٌ') + ' « lieu de prosternation ». Repérer la racine aide à deviner un mot inconnu.'],
        [W('عَلِمَ','ʿalima','il a su'),W('عِلْمٌ','ʿilmoun','la science'),W('عَالِمٌ','ʿâlimoun','un savant'),W('عَلِيمٌ','ʿalîmoun','Omniscient'),
         W('مَعْلُومٌ','maʿloûmoun','connu'),W('عَلَّمَ','ʿallama','il a enseigné'),W('كَاتِبٌ','kâtiboun','un scribe'),W('مَكْتُوبٌ','maktoûboun','écrit'),
         W('سَجَدَ','sadjada','il s’est prosterné'),W('مَسْجِدٌ','masdjidoun','une mosquée')]),
      G('g13', 'Les petites particules', 'إِنَّ', [
        'Ces petits mots reviennent sans cesse et donnent le sens de la phrase.',
        'Après ' + a('إِنَّ') + ' (certes) et ' + a('أَنَّ') + ' (que), le nom se met au cas <b>-a</b> : ' + a('إِنَّ اللَّهَ غَفُورٌ') + '.',
        a('فَـ') + ' et ' + a('وَ') + ' se collent au mot suivant : ' + a('فَسَبِّحْ') + ' « alors glorifie ».'],
        [W('إِنَّ','inna','certes'),W('أَنَّ','anna','que'),W('قَدْ','qad','déjà, certes'),W('ثُمَّ','thoumma','puis'),W('فَـ','fa','alors, et'),
         W('أَوْ','aw','ou'),W('لَعَلَّ','laʿalla','afin que, peut-être'),W('إِنْ','in','si'),W('لَوْ','law','si (irréel)'),W('بَلْ','bal','bien au contraire'),
         W('حَتَّى','ḥattâ','jusqu’à'),W('إِنَّ اللَّهَ غَفُورٌ','inna llâha ghafoûroun','certes Allah est Pardonneur')]),
    ]
  };

  const vocab = {
    id: 'vocabulaire', title: 'Vocabulaire du Coran', sub: 'Les mots les plus fréquents, par thème',
    lessons: [
      V('w1','Allah et Ses noms','اللَّه',[W('اللَّهُ','allâhou','Allah'),W('رَبٌّ','rabboun','Seigneur'),W('إِلَٰهٌ','ilâhoun','divinité'),W('الرَّحْمَٰنُ','ar-raḥmânou','le Tout Miséricordieux'),
        W('الرَّحِيمُ','ar-raḥîmou','le Très Miséricordieux'),W('عَلِيمٌ','ʿalîmoun','Omniscient'),W('حَكِيمٌ','ḥakîmoun','Sage'),W('غَفُورٌ','ghafoûroun','Pardonneur'),
        W('قَدِيرٌ','qadîroun','Omnipotent'),W('سَمِيعٌ','samîʿoun','Celui qui entend tout'),W('بَصِيرٌ','baṣîroun','Celui qui voit tout'),W('عَزِيزٌ','ʿazîzoun','Puissant')]),
      V('w2','La foi et l’au-delà','إِيمَان',[W('آمَنَ','âmana','il a cru'),W('إِيمَانٌ','îmânoun','la foi'),W('مُؤْمِنٌ','mou’minoun','croyant'),W('كَفَرَ','kafara','il a mécru'),
        W('كَافِرٌ','kâfiroun','mécréant'),W('تَقْوَى','taqwâ','piété, crainte d’Allah'),W('الْآخِرَةُ','al-âkhiratou','l’au-delà'),W('الدُّنْيَا','ad-dounyâ','ce bas monde'),
        W('عَذَابٌ','ʿadhâboun','châtiment'),W('جَنَّةٌ','djannatoun','jardin, Paradis'),W('نَارٌ','nâroun','feu, Enfer'),W('رَحْمَةٌ','raḥmatoun','miséricorde')]),
      V('w3','La révélation','كِتَاب',[W('كِتَابٌ','kitâboun','livre, Écriture'),W('آيَةٌ','âyatoun','signe, verset'),W('رَسُولٌ','rasoûloun','messager'),W('نَبِيٌّ','nabiyyoun','prophète'),
        W('قُرْآنٌ','qour’ânoun','Coran, lecture'),W('حَقٌّ','ḥaqqoun','vérité, droit'),W('هُدًى','houdan','guidée'),W('ذِكْرٌ','dhikroun','rappel'),
        W('عِلْمٌ','ʿilmoun','science, savoir'),W('قَوْلٌ','qawloun','parole'),W('أَمْرٌ','amroun','ordre, affaire'),W('سَبِيلٌ','sabîloun','chemin, voie')]),
      V('w4','Les gens','نَاس',[W('نَاسٌ','nâsoun','gens'),W('قَوْمٌ','qawmoun','peuple'),W('إِنْسَانٌ','insânoun','être humain'),W('عَبْدٌ','ʿabdoun','serviteur'),
        W('أَبٌ','aboun','père'),W('أُمٌّ','oummoun','mère'),W('ابْنٌ','ibnoun','fils'),W('أَهْلٌ','ahloun','famille, gens de'),
        W('نَفْسٌ','nafsoun','âme, soi'),W('قَلْبٌ','qalboun','cœur'),W('يَدٌ','yadoun','main'),W('وَجْهٌ','wadjhoun','visage')]),
      V('w5','La création','سَمَاء',[W('سَمَاءٌ','samâ’oun','ciel'),W('أَرْضٌ','arḍoun','terre'),W('شَمْسٌ','chamsoun','soleil'),W('قَمَرٌ','qamaroun','lune'),
        W('لَيْلٌ','layloun','nuit'),W('نَهَارٌ','nahâroun','jour (clarté)'),W('مَاءٌ','mâ’oun','eau'),W('شَيْءٌ','chay’oun','chose'),
        W('يَوْمٌ','yawmoun','jour'),W('خَلَقَ','khalaqa','il a créé'),W('بَحْرٌ','baḥroun','mer'),W('جَبَلٌ','djabaloun','montagne')]),
      V('w6','Verbes fréquents 1','قَالَ',[W('قَالَ','qâla','il a dit'),W('كَانَ','kâna','il était'),W('جَاءَ','djâ’a','il est venu'),W('عَلِمَ','ʿalima','il a su'),
        W('جَعَلَ','djaʿala','il a fait, établi'),W('رَأَى','ra’â','il a vu'),W('أَنْزَلَ','anzala','il a fait descendre'),W('عَمِلَ','ʿamila','il a œuvré'),
        W('ذَكَرَ','dhakara','il a rappelé, mentionné'),W('سَمِعَ','samiʿa','il a entendu'),W('أَرَادَ','arâda','il a voulu'),W('شَاءَ','châ’a','il a voulu (volonté divine)')]),
      V('w7','Verbes fréquents 2','هَدَى',[W('هَدَى','hadâ','il a guidé'),W('دَعَا','daʿâ','il a invoqué, appelé'),W('اتَّبَعَ','ittabaʿa','il a suivi'),W('صَبَرَ','ṣabara','il a patienté'),
        W('أَطَاعَ','aṭâʿa','il a obéi'),W('عَبَدَ','ʿabada','il a adoré'),W('ظَلَمَ','ẓalama','il a été injuste'),W('أَخَذَ','akhadha','il a pris'),
        W('أَرْسَلَ','arsala','il a envoyé'),W('تَابَ','tâba','il s’est repenti'),W('رَجَعَ','radjaʿa','il est revenu'),W('أَكَلَ','akala','il a mangé')]),
      V('w8','Petits mots essentiels','مَنْ',[W('مَنْ','man','qui'),W('مَا','mâ','ce que ; ne… pas'),W('كُلٌّ','koulloun','tout, chacun'),W('بَعْضٌ','baʿḍoun','une partie, certains'),
        W('إِلَّا','illâ','sauf, si ce n’est'),W('لَا','lâ','non, ne… pas'),W('إِذْ','idh','lorsque (passé)'),W('إِذَا','idhâ','lorsque, quand'),
        W('كَيْفَ','kayfa','comment'),W('بَيْنَ','bayna','entre'),W('قَبْلَ','qabla','avant'),W('بَعْدَ','baʿda','après')]),
    ]
  };

  window.COURSES.unshift(gram, vocab);
})();

/* La voix de synthèse ne prononce pas les terminaisons de façon fiable (tanwin, voyelle finale) :
   dans ces leçons, pas de question « écoute », et on prévient que l'audio est en pause (waqf). */
(() => {
  const FULL = ['v7', 'g1', 'g2', 'g7', 'g13'];
  window.COURSES.forEach(c => c.lessons.forEach(l => { if (FULL.includes(l.id)) l.full = true; }));
})();
