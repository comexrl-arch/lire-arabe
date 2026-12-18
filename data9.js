/* Méthode de Médine, tome 4 : parcours interactif qui suit les 17 leçons du livre. Explications en français, courtes. Usage personnel. */
(() => {
  const W = (ar, tr, fr, pic) => pic ? { ar, tr, fr, pic } : { ar, tr, fr };
  const a = s => `<span class="ar-i">${s}</span>`;
  const M = (id, title, glyph, intro, items) => ({ id, title, glyph, kind: 'medine', full: true, intro, items });
  const lessons = [
    M('t4-1', 'Leçon 1 · verbes avec ou sans complément, فَعَّلَ', 'فَعَّلَ', [
      'Un verbe <b>transitif</b> a un complément direct (' + a('فَهِمْتُ الدَّرْسَ') + '). Un verbe <b>intransitif</b> n’en a pas (' + a('جَلَسَ') + ', ' + a('نَامَ') + ').',
      'On rend un verbe transitif avec ' + a('أَفْعَلَ') + ' (' + a('أَجْلَسَ') + ' faire asseoir), ' + a('فَعَّلَ') + ' (' + a('نَزَّلَ') + ' faire descendre) ou une préposition (' + a('ذَهَبَ بِـ') + ' emmener).',
      a('فَعَّلَ') + ' marque aussi l’intensité ou la répétition : ' + a('كَسَّرَ') + ' (briser en morceaux). ' + a('إِنَّمَا') + ' = « ne… que ». ' + a('إِيَّاكَ وَ…') + ' = « gare à… ! ».'],
      [W('فَهِمْتُ الدَّرْسَ','fahimtou d-darsa','j’ai compris la leçon','💡'),W('جَلَسَ الطِّفْلُ','djalasa ṭ-ṭiflou','l’enfant s’est assis','🪑'),
       W('أَجْلَسَ الْمُدَرِّسُ الطِّفْلَ','adjlasa l-moudarrisou ṭ-ṭifla','le professeur a fait asseoir l’enfant'),W('إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ','innâ naḥnou nazzalnâ dh-dhikra','c’est Nous qui avons fait descendre le Rappel','📖'),
       W('كَسَّرَ الْأَصْنَامَ','kassara l-aṣnâma','il a brisé les idoles en morceaux','🔨'),W('غَلَّقَتِ الْأَبْوَابَ','ghallaqati l-abwâba','elle ferma bien les portes','🚪'),
       W('إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ','innamâ yakhchâ llâha min ʿibâdihi l-ʿoulamâ’ou','seuls les savants parmi Ses serviteurs craignent Allah'),W('إِيَّاكَ وَالْكَذِبَ','iyyâka wa l-kadhiba','gare au mensonge !','🚫')]),
    M('t4-2', 'Leçon 2 · فَاعَلَ, قَدْ', 'قَدْ', [
      a('فَاعَلَ') + ' marque souvent la <b>réciprocité</b> ou l’effort vers quelqu’un : ' + a('قَاتَلَ') + ' (combattre), ' + a('سَافَرَ') + ', ' + a('شَارَكَ') + ' (participer). Présent : ' + a('يُقَاتِلُ') + '.',
      a('قَدْ') + ' + passé = « déjà, certes » (certitude) : ' + a('قَدْ أَفْلَحَ الْمُؤْمِنُونَ') + '. ' + a('قَدْ') + ' + présent = « parfois, il se peut ».',
      a('أُولُو') + ' = « doués de » : ' + a('أُولُو الْأَلْبَابِ') + ' (ceux qui ont l’intelligence).'],
      [W('قَدْ أَفْلَحَ الْمُؤْمِنُونَ','qad aflaḥa l-mou’minouna','les croyants ont certes réussi','🏆'),W('قَدْ يَصْدُقُ الْكَذُوبُ','qad yaṣdouqou l-kadhoubou','le menteur dit parfois la vérité'),
       W('قَدْ نَرَى تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ','qad narâ taqalloba wadjhika fî s-samâ’i','Nous voyons ton visage tourné vers le ciel','🌌'),W('وَقَاتِلُوا فِي سَبِيلِ اللَّهِ','wa qâtilou fî sabîli llâhi','et combattez dans le sentier d’Allah'),
       W('شَارَكْتُ فِي الْمُسَابَقَةِ','châraktou fî l-mousâbaqati','j’ai participé au concours','🏅'),W('إِنَّمَا يَتَذَكَّرُ أُولُو الْأَلْبَابِ','innamâ yatadhakkarou oulou l-albâbi','seuls les doués d’intelligence réfléchissent','🧠'),
       W('وَلَكِنْ لَا تَشْعُرُونَ','wa lâkin lâ tachʿourouna','mais vous n’en avez pas conscience')]),
    M('t4-3', 'Leçon 3 · تَفَعَّلَ, لَمَّا « lorsque »', 'تَعَلَّمَ', [
      a('تَفَعَّلَ') + ' est souvent le <b>réfléchi</b> de ' + a('فَعَّلَ') + ' : ' + a('عَلَّمَ') + ' (enseigner) → ' + a('تَعَلَّمَ') + ' (apprendre), ' + a('كَسَّرَ') + ' → ' + a('تَكَسَّرَ') + ' (se briser).',
      a('لَمَّا') + ' + passé = « lorsque » (au passé) : ' + a('لَمَّا دَخَلَ الْمُدَرِّسُ قَامَ الطُّلَّابُ') + '.',
      'La <b>spécification</b> : ' + a('نَحْنُ الْمُسْلِمِينَ') + ' (nous, les musulmans…), le nom qui précise prend -a.'],
      [W('تَعَلَّمْتُ الْعَرَبِيَّةَ','taʿallamtou l-ʿarabiyyata','j’ai appris l’arabe','📚'),W('خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ','khayroukoum man taʿallama l-qour’âna wa ʿallamahou','le meilleur d’entre vous est celui qui apprend le Coran et l’enseigne','📖'),
       W('تَكَسَّرَ الزُّجَاجُ','takassara z-zoudjâdjou','le verre s’est brisé','🥛'),W('تَنَزَّلُ الْمَلَائِكَةُ','tanazzalou l-malâ’ikatou','les anges descendent','✨'),
       W('لَمَّا دَخَلَ الْمُدَرِّسُ قَامَ الطُّلَّابُ','lammâ dakhala l-moudarrisou qâma ṭ-ṭoullâbou','lorsque le professeur entra, les étudiants se levèrent','🧍'),W('فَلَمَّا رَأَى الْقَمَرَ بَازِغًا','fa-lammâ ra’â l-qamara bâzighan','lorsqu’il vit la lune se lever','🌙'),
       W('نَحْنُ الطُّلَّابَ نُحِبُّ الْعِلْمَ','naḥnou ṭ-ṭoullâba nouḥibbou l-ʿilma','nous, les étudiants, aimons le savoir')]),
    M('t4-4', 'Leçon 4 · تَفَاعَلَ, « aucun… », لَيْتَ', 'لَا إِلَهَ', [
      a('تَفَاعَلَ') + ' = action <b>réciproque</b> : ' + a('تَعَاوَنَ') + ' (s’entraider), ' + a('تَشَاوَرَ') + ' (se consulter).',
      a('لَا') + ' de négation <b>absolue</b> : le nom qui suit prend -a sans tanwîn : ' + a('لَا إِلَهَ إِلَّا اللَّهُ') + ', ' + a('لَا رَيْبَ فِيهِ') + '.',
      a('لَيْتَ') + ' = « si seulement ! » (souhait), comme ' + a('إِنَّ') + ' : ' + a('يَا لَيْتَنِي كُنْتُ تُرَابًا') + '.'],
      [W('لَا إِلَهَ إِلَّا اللَّهُ','lâ ilâha illâ llâhou','il n’y a de divinité qu’Allah','☝️'),W('ذَلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ','dhâlika l-kitâbou lâ rayba fîhi','voici le Livre, nul doute à son sujet','📖'),
       W('لَا إِكْرَاهَ فِي الدِّينِ','lâ ikrâha fî d-dîni','nulle contrainte en religion'),W('وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى','wa taʿâwanou ʿalâ l-birri wa t-taqwâ','entraidez-vous dans la bonté et la piété','🤝'),
       W('تَشَاوَرَ الْأَصْدِقَاءُ','tachâwara l-aṣdiqâ’ou','les amis se sont consultés','💬'),W('يَا لَيْتَنِي كُنْتُ تُرَابًا','yâ laytanî kountou tourâban','si seulement j’étais poussière !'),
       W('لَيْتَ الشَّبَابَ يَعُودُ','layta ch-chabâba yaʿoudou','si seulement la jeunesse revenait !','👴')]),
    M('t4-5', 'Leçon 5 · اِنْفَعَلَ, لَوْلَا', 'اِنْكَسَرَ', [
      a('اِنْفَعَلَ') + ' = ce qui <b>subit</b> l’action, sans complément : ' + a('كَسَرَ') + ' → ' + a('اِنْكَسَرَ') + ' (se casser), ' + a('فَتَحَ') + ' → ' + a('اِنْفَتَحَ') + ' (s’ouvrir).',
      a('لَوْلَا') + ' = « n’eût été… » : ' + a('لَوْلَا اللَّهُ مَا اهْتَدَيْنَا') + ' (sans Allah, nous n’aurions pas été guidés).',
      'L’<b>accord au masculin</b> pour un groupe mixte : ' + a('الْأَبَوَانِ') + ' (le père et la mère), ' + a('الْقَمَرَانِ') + ' (le soleil et la lune).'],
      [W('اِنْكَسَرَ الزُّجَاجُ','inkasara z-zoudjâdjou','le verre s’est cassé','💥'),W('اِنْفَتَحَ الْبَابُ','infataḥa l-bâbou','la porte s’est ouverte','🚪'),
       W('إِذَا السَّمَاءُ انْفَطَرَتْ','idhâ s-samâ’ou nfaṭarat','quand le ciel se rompra','🌌'),W('اِنْطَلَقَ الْقِطَارُ','inṭalaqa l-qiṭârou','le train est parti','🚆'),
       W('لَوْلَا اللَّهُ مَا اهْتَدَيْنَا','lawlâ llâhou ma htadaynâ','sans Allah, nous n’aurions pas été guidés','🤲'),W('لَوْلَا الْمَطَرُ لَمَاتَ الزَّرْعُ','lawlâ l-maṭarou la-mâta z-zarʿou','sans la pluie, les cultures seraient mortes','🌧️'),
       W('أَكْرِمْ أَبَوَيْكَ','akrim abawayka','honore tes parents','👨‍👩‍👦')]),
    M('t4-6', 'Leçon 6 · اِفْتَعَلَ, ظَنَّ, les formes d’intensité', 'اِجْتَمَعَ', [
      a('اِفْتَعَلَ') + ' : on glisse un ' + a('ت') + ' après la 1re lettre : ' + a('جَمَعَ') + ' → ' + a('اِجْتَمَعَ') + ' (se réunir), ' + a('سَمِعَ') + ' → ' + a('اِسْتَمَعَ') + ' (écouter attentivement).',
      a('ظَنَّ') + ' (penser) a deux compléments : ' + a('ظَنَنْتُ الطَّالِبَ غَائِبًا') + '. ' + a('إِذَا') + ' de <b>surprise</b> : ' + a('خَرَجْتُ فَإِذَا الْمَطَرُ') + ' (je sortis, et voilà la pluie).',
      'Les formes d’<b>intensité</b> : ' + a('غَفَّارٌ') + ' (qui pardonne beaucoup), ' + a('رَحِيمٌ') + ', ' + a('غَفُورٌ') + ', ' + a('عَلِيمٌ') + '.'],
      [W('اِجْتَمَعَ الطُّلَّابُ فِي الْفَصْلِ','idjtamaʿa ṭ-ṭoullâbou fî l-faṣli','les étudiants se sont réunis en classe','👥'),W('اِسْتَمَعْتُ إِلَى الْقُرْآنِ','istamaʿtou ilâ l-qour’âni','j’ai écouté le Coran','🎧'),
       W('اِحْتَرَمَ الطَّالِبُ مُدَرِّسَهُ','iḥtarama ṭ-ṭâlibou moudarrisahou','l’étudiant a respecté son professeur'),W('ظَنَنْتُ الطَّالِبَ غَائِبًا','ẓanantou ṭ-ṭâliba ghâ’iban','je pensais l’étudiant absent','🤔'),
       W('فَأَلْقَاهَا فَإِذَا هِيَ حَيَّةٌ تَسْعَى','fa-alqâhâ fa-idhâ hiya ḥayyatoun tasʿâ','il le jeta, et voilà un serpent qui rampait','🐍'),W('إِنَّهُ كَانَ غَفَّارًا','innahou kâna ghaffâran','Il pardonne beaucoup'),
       W('وَاللَّهُ عَلِيمٌ حَكِيمٌ','wa llâhou ʿalîmoun ḥakîmoun','Allah est omniscient et sage')]),
    M('t4-7', 'Leçon 7 · les couleurs (اِفْعَلَّ), رَأَى, عَسَى', 'اِحْمَرَّ', [
      a('اِفْعَلَّ') + ' = <b>prendre une couleur</b> ou un défaut : ' + a('اِحْمَرَّ') + ' (rougir), ' + a('اِبْيَضَّ') + ' (blanchir), ' + a('اِسْوَدَّ') + ' (noircir).',
      a('رَأَى') + ' = voir, ou estimer (deux compléments). ' + a('مَا') + ' + verbe peut remplacer un nom d’action : ' + a('بِمَا كَانُوا يَكْذِبُونَ') + ' (à cause de leurs mensonges).',
      a('عَسَى') + ' = « il se peut que, peut-être » (espoir) : ' + a('عَسَى رَبُّكُمْ أَنْ يَرْحَمَكُمْ') + '.'],
      [W('اِحْمَرَّ وَجْهُهُ','iḥmarra wadjhouhou','son visage a rougi','😳'),W('يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ','yawma tabyaḍḍou woudjouhoun wa taswaddou woudjouhoun','le jour où des visages blanchiront et d’autres noirciront'),
       W('اِخْضَرَّتِ الْأَرْضُ','ikhḍarrati l-arḍou','la terre a verdi','🌱'),W('رَأَيْتُ الْهِلَالَ','ra’aytou l-hilâla','j’ai vu le croissant de lune','🌙'),
       W('عَسَى رَبُّكُمْ أَنْ يَرْحَمَكُمْ','ʿasâ rabboukoum an yarḥamakoum','il se peut que votre Seigneur vous fasse miséricorde','🤲'),W('عَسَى أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ','ʿasâ an takrahou chay’an wa houwa khayroun lakoum','il se peut que vous détestiez une chose alors qu’elle est un bien pour vous'),
       W('أَعْجَبَنِي مَا فَعَلْتَ','aʿdjabanî mâ faʿalta','ce que tu as fait m’a plu','👍')]),
    M('t4-8', 'Leçon 8 · اِسْتَفْعَلَ, أَنْ, لَنْ, كَيْ, إِذَنْ', 'اِسْتَغْفَرَ', [
      a('اِسْتَفْعَلَ') + ' = souvent <b>demander</b> : ' + a('غَفَرَ') + ' (pardonner) → ' + a('اِسْتَغْفَرَ') + ' (demander pardon), ' + a('اِسْتَعَانَ') + ' (demander de l’aide).',
      'Les mots qui mettent le présent au <b>-a</b> : ' + a('أَنْ') + ', ' + a('لَنْ') + ', ' + a('كَيْ') + ' (pour que), ' + a('إِذَنْ') + ' (alors, dans ce cas).',
      a('جَعَلَ') + ' a plusieurs sens : faire, rendre, créer, se mettre à.'],
      [W('أَسْتَغْفِرُ اللَّهَ','astaghfirou llâha','je demande pardon à Allah','🤲'),W('إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','iyyâka naʿboudou wa iyyâka nastaʿînou','c’est Toi que nous adorons, et c’est de Toi que nous implorons l’aide'),
       W('اِسْتَخْرَجَ الْمَاءَ مِنَ الْبِئْرِ','istakhradja l-mâ’a mina l-bi’ri','il a tiré l’eau du puits','💧'),W('قَالَ إِنَّكَ لَنْ تَسْتَطِيعَ مَعِيَ صَبْرًا','qâla innaka lan tastaṭîʿa maʿiya ṣabran','il dit : tu ne pourras pas être patient avec moi'),
       W('جِئْتُ كَيْ أَتَعَلَّمَ','dji’tou kay ataʿallama','je suis venu pour apprendre','🎓'),W('إِذَنْ أُكْرِمَكَ','idhan oukrimaka','dans ce cas, je t’honorerai'),
       W('وَجَعَلْنَا النَّهَارَ مَعَاشًا','wa djaʿalnâ n-nahâra maʿâchan','et Nous avons fait du jour le temps de gagner sa vie','☀️')]),
    M('t4-9', 'Leçon 9 · les verbes à quatre lettres', 'زَلْزَلَ', [
      'Certains verbes ont <b>quatre lettres</b> de base : ' + a('زَلْزَلَ') + ' (secouer), ' + a('تَرْجَمَ') + ' (traduire), ' + a('وَسْوَسَ') + ' (chuchoter, tenter). Présent : ' + a('يُزَلْزِلُ') + ', ' + a('يُوَسْوِسُ') + '.',
      'Avec ' + a('تَـ') + ' devant : ' + a('تَدَحْرَجَ') + ' (rouler), ' + a('تَزَلْزَلَ') + ' (trembler).',
      'Nom d’action : ' + a('زِلْزَالٌ') + ' ou ' + a('زَلْزَلَةٌ') + ' (tremblement), ' + a('تَرْجَمَةٌ') + ' (traduction).'],
      [W('إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا','idhâ zoulzilati l-arḍou zilzâlahâ','quand la terre tremblera de son tremblement','🌍'),W('إِنَّ زَلْزَلَةَ السَّاعَةِ شَيْءٌ عَظِيمٌ','inna zalzalata s-sâʿati chay’oun ʿaẓîmoun','le tremblement de l’Heure est une chose terrible'),
       W('تَرْجَمَ الْكِتَابَ','tardjama l-kitâba','il a traduit le livre','📘'),W('فَوَسْوَسَ إِلَيْهِ الشَّيْطَانُ','fa-waswasa ilayhi ch-chayṭânou','le diable lui chuchota','😈'),
       W('مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ','min charri l-waswâsi l-khannâsi','contre le mal du tentateur furtif'),W('تَدَحْرَجَتِ الْكُرَةُ','tadaḥradjati l-kouratou','la balle a roulé','⚽')]),
    M('t4-10', 'Leçon 10 · les pronoms', 'إِيَّاكَ', [
      'Pronoms <b>séparés</b> : ' + a('أَنَا، نَحْنُ، أَنْتَ، أَنْتِ، أَنْتُمْ، هُوَ، هِيَ، هُمْ') + '. Pronoms <b>collés</b> : ' + a('ـِي، ـنَا، ـكَ، ـكِ، ـكُمْ، ـهُ، ـهَا، ـهُمْ') + '.',
      'Pour mettre le complément en <b>avant</b>, on utilise ' + a('إِيَّا') + ' : ' + a('إِيَّاكَ نَعْبُدُ') + ' (c’est Toi [seul] que nous adorons).',
      'Après ' + a('إِلَّا') + ' aussi : ' + a('أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ') + '. Avec deux pronoms compléments : ' + a('أَعْطَيْتُكَهُ') + ' ou ' + a('أَعْطَيْتُكَ إِيَّاهُ') + '.'],
      [W('إِيَّاكَ نَعْبُدُ','iyyâka naʿboudou','c’est Toi que nous adorons','🤲'),W('وَقَضَى رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ','wa qaḍâ rabbouka allâ taʿboudou illâ iyyâhou','ton Seigneur a décrété que vous n’adoriez que Lui'),
       W('أَعْطَيْتُكَ إِيَّاهُ','aʿṭaytouka iyyâhou','je te l’ai donné','🎁'),W('هُوَ الَّذِي خَلَقَكُمْ','houwa lladhî khalaqakoum','c’est Lui qui vous a créés'),
       W('نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ','naḥnou naqouṣṣou ʿalayka aḥsana l-qaṣaṣi','Nous te racontons le meilleur des récits','📜'),W('كِتَابِي وَكِتَابُكَ','kitâbî wa kitâbouka','mon livre et ton livre','📚')]),
    M('t4-11', 'Leçon 11 · le complément absolu', 'تَكْلِيمًا', [
      'Le <b>complément absolu</b> répète le verbe sous forme de nom d’action, au cas direct, pour <b>renforcer</b> : ' + a('وَكَلَّمَ اللَّهُ مُوسَى تَكْلِيمًا') + ' (Allah parla réellement à Moïse).',
      'Il peut dire la <b>manière</b> : ' + a('فَهِمْتُ الدَّرْسَ فَهْمًا جَيِّدًا') + ' (j’ai bien compris la leçon), ou le <b>nombre</b> : ' + a('ضَرَبْتُهُ ضَرْبَتَيْنِ') + '.',
      'Parfois le verbe est sous-entendu : ' + a('سُبْحَانَ اللَّهِ') + ', ' + a('شُكْرًا') + ' (merci), ' + a('صَبْرًا') + ' (patience !).'],
      [W('وَكَلَّمَ اللَّهُ مُوسَى تَكْلِيمًا','wa kallama llâhou mousâ taklîman','et Allah parla réellement à Moïse','🗣️'),W('وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا','wa rattili l-qour’âna tartîlan','et récite le Coran lentement, distinctement','📖'),
       W('فَهِمْتُ الدَّرْسَ فَهْمًا جَيِّدًا','fahimtou d-darsa fahman djayyidan','j’ai très bien compris la leçon','💡'),W('إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا','idhâ zoulzilati l-arḍou zilzâlahâ','quand la terre tremblera de son tremblement'),
       W('سُبْحَانَ اللَّهِ','soubḥâna llâhi','gloire à Allah','✨'),W('شُكْرًا','choukran','merci','🙏'),
       W('وَتُحِبُّونَ الْمَالَ حُبًّا جَمًّا','wa touḥibbouna l-mâla ḥobban djamman','et vous aimez les richesses d’un amour sans bornes','💰')]),
    M('t4-12', 'Leçon 12 · « pour, par » : le complément de cause', 'خَشْيَةَ', [
      'Le complément de <b>cause</b> est un nom d’action au cas direct qui dit <b>pourquoi</b> : ' + a('جِئْتُ رَغْبَةً فِي الْعِلْمِ') + ' (je suis venu par désir du savoir).',
      a('وَلَا تَقْتُلُوا أَوْلَادَكُمْ خَشْيَةَ إِمْلَاقٍ') + ' (par crainte de la pauvreté). ' + a('ابْتِغَاءَ مَرْضَاةِ اللَّهِ') + ' (en recherchant l’agrément d’Allah).',
      a('لَا') + ' de coordination = « et non » : ' + a('جَاءَ مُحَمَّدٌ لَا عَلِيٌّ') + '. ' + a('هَلَّا') + ' / ' + a('أَلَا') + ' = « pourquoi ne… pas ? » (incitation).'],
      [W('جِئْتُ رَغْبَةً فِي الْعِلْمِ','dji’tou raghbatan fî l-ʿilmi','je suis venu par désir du savoir','📚'),W('وَلَا تَقْتُلُوا أَوْلَادَكُمْ خَشْيَةَ إِمْلَاقٍ','wa lâ taqtoulou awlâdakoum khachyata imlâqin','ne tuez pas vos enfants par crainte de pauvreté'),
       W('يُنْفِقُونَ أَمْوَالَهُمُ ابْتِغَاءَ مَرْضَاةِ اللَّهِ','younfiqouna amwâlahoumou btighâ’a marḍâti llâhi','ils dépensent leurs biens pour rechercher l’agrément d’Allah','💰'),W('قُمْتُ احْتِرَامًا لِلْمُدَرِّسِ','qoumtou ḥtirâman li-l-moudarrisi','je me suis levé par respect pour le professeur','🧍'),
       W('جَاءَ مُحَمَّدٌ لَا عَلِيٌّ','djâ’a mouḥammadoun lâ ʿaliyyoun','Mohammed est venu, et non Ali'),W('أَلَا تُحِبُّونَ أَنْ يَغْفِرَ اللَّهُ لَكُمْ','alâ touḥibbouna an yaghfira llâhou lakoum','n’aimez-vous pas qu’Allah vous pardonne ?','🤲')]),
    M('t4-13', 'Leçon 13 · la précision, « qu’il est… ! »', 'تَمْيِيزٌ', [
      'Le <b>complément de précision</b> (' + a('التَّمْيِيزُ') + ') explique une quantité ou un sens, au cas direct : ' + a('اشْتَرَيْتُ رِطْلًا زَيْتًا') + ' (une livre d’huile), ' + a('أَحَدَ عَشَرَ كَوْكَبًا') + '.',
      'Après un comparatif : ' + a('أَنَا أَكْثَرُ مِنْكَ مَالًا') + ' (j’ai plus d’argent que toi). ' + a('وَاشْتَعَلَ الرَّأْسُ شَيْبًا') + ' (la tête s’est embrasée de cheveux blancs).',
      'Deux formes d’<b>exclamation</b> : ' + a('مَا أَجْمَلَ السَّمَاءَ !') + ' et ' + a('أَجْمِلْ بِالسَّمَاءِ !') + '.'],
      [W('إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا','innî ra’aytou aḥada ʿachara kawkaban','j’ai vu onze étoiles','⭐'),W('أَنَا أَكْثَرُ مِنْكَ مَالًا','anâ aktharou minka mâlan','j’ai plus d’argent que toi','💰'),
       W('وَاشْتَعَلَ الرَّأْسُ شَيْبًا','wa chtaʿala r-ra’sou chayban','et ma tête s’est embrasée de cheveux blancs','👴'),W('وَفَجَّرْنَا الْأَرْضَ عُيُونًا','wa fadjdjarnâ l-arḍa ʿouyounan','et Nous avons fait jaillir de la terre des sources','⛲'),
       W('طَابَ مُحَمَّدٌ نَفْسًا','ṭâba mouḥammadoun nafsan','Mohammed a l’âme apaisée'),W('مَا أَجْمَلَ السَّمَاءَ !','mâ adjmala s-samâ’a !','que le ciel est beau !','🌌'),
       W('أَسْمِعْ بِهِمْ وَأَبْصِرْ','asmiʿ bihim wa abṣir','comme ils entendront et verront bien !')]),
    M('t4-14', 'Leçon 14 · l’état (الْحَالُ)', 'ضَاحِكًا', [
      'L’<b>état</b> (' + a('الْحَالُ') + ') décrit comment est quelqu’un <b>au moment</b> de l’action. Il est indéfini, au cas direct : ' + a('جَاءَ الطَّالِبُ ضَاحِكًا') + ' (l’étudiant est venu en riant).',
      'Il répond à la question ' + a('كَيْفَ ؟') + ' (comment ?) : ' + a('فَتَبَسَّمَ ضَاحِكًا') + ', ' + a('خَلَقَ الْإِنْسَانَ ضَعِيفًا') + '.',
      'Il peut être une phrase avec ' + a('وَ') + ' : ' + a('جَاءَ الطَّالِبُ وَهُوَ يَضْحَكُ') + ', ou un groupe : ' + a('رَأَيْتُ الْهِلَالَ بَيْنَ السَّحَابِ') + '.'],
      [W('جَاءَ الطَّالِبُ ضَاحِكًا','djâ’a ṭ-ṭâlibou ḍâḥikan','l’étudiant est venu en riant','😄'),W('فَتَبَسَّمَ ضَاحِكًا مِنْ قَوْلِهَا','fa-tabassama ḍâḥikan min qawlihâ','il sourit, amusé par ses paroles','🙂'),
       W('فَخَرَجَ مِنْهَا خَائِفًا يَتَرَقَّبُ','fa-kharadja minhâ khâ’ifan yataraqqabou','il en sortit, craintif, sur ses gardes','😨'),W('وَخُلِقَ الْإِنْسَانُ ضَعِيفًا','wa khouliqa l-insânou ḍaʿîfan','l’homme a été créé faible'),
       W('أَكَلْتُ التُّفَّاحَ نَاضِجًا','akaltou t-touffâḥa nâḍidjan','j’ai mangé la pomme mûre','🍎'),W('رَجَعَ الْجُنُودُ مُنْتَصِرِينَ','radjaʿa l-djounoudou mountaṣirîna','les soldats sont revenus victorieux','🏳️'),
       W('ارْجِعِي إِلَى رَبِّكِ رَاضِيَةً مَرْضِيَّةً','irdjiʿî ilâ rabbiki râḍiyatan marḍiyyatan','retourne vers ton Seigneur, satisfaite et agréée','🕊️')]),
    M('t4-15', 'Leçon 15 · l’exception : إِلَّا', 'إِلَّا', [
      'L’<b>exception</b> : ' + a('إِلَّا') + ' (sauf), ' + a('غَيْرَ') + ', ' + a('سِوَى') + ', ' + a('خَلَا') + ', ' + a('عَدَا') + '.',
      'Phrase affirmative et complète : le nom après ' + a('إِلَّا') + ' prend -a : ' + a('نَجَحَ الطُّلَّابُ إِلَّا طَالِبًا') + '.',
      'Après une négation, ' + a('إِلَّا') + ' veut dire « ne… que » et ne change rien : ' + a('مَا جَاءَ إِلَّا عَلِيٌّ') + ' (seul Ali est venu). Après ' + a('غَيْرُ') + ' et ' + a('سِوَى') + ', le nom est au génitif.'],
      [W('لَا إِلَهَ إِلَّا اللَّهُ','lâ ilâha illâ llâhou','il n’y a de divinité qu’Allah','☝️'),W('نَجَحَ الطُّلَّابُ إِلَّا طَالِبًا','nadjaḥa ṭ-ṭoullâbou illâ ṭâliban','les étudiants ont réussi sauf un','🎓'),
       W('فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا مِنْهُمْ','fa-charibou minhou illâ qalîlan minhoum','ils en burent, sauf un petit nombre d’entre eux','💧'),W('مَا جَاءَ إِلَّا عَلِيٌّ','mâ djâ’a illâ ʿaliyyoun','seul Ali est venu'),
       W('وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ','wa mâ mouḥammadoun illâ rasouloun','Mohammed n’est qu’un messager'),W('حَضَرَ الطُّلَّابُ غَيْرَ طَالِبٍ','ḥaḍara ṭ-ṭoullâbou ghayra ṭâlibin','les étudiants étaient là, sauf un'),
       W('إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا','inna l-insâna la-fî khousrin illâ lladhîna âmanou','l’homme est en perdition, sauf ceux qui croient','⏳')]),
    M('t4-16', 'Leçon 16 · le verbe renforcé par ن, بَلْ', 'لَأَفْعَلَنَّ', [
      'Pour <b>insister</b>, on ajoute ' + a('ـَنَّ') + ' (ou ' + a('ـَنْ') + ') au présent : ' + a('لَأَذْهَبَنَّ') + ' (j’irai assurément), surtout après un serment : ' + a('وَاللَّهِ لَأَجْتَهِدَنَّ') + '.',
      'Coranique : ' + a('لَتُبْلَوُنَّ') + ', ' + a('وَلَنَبْلُوَنَّكُمْ') + ' (Nous vous éprouverons certes), ' + a('لَنَسْفَعًا بِالنَّاصِيَةِ') + '.',
      a('بَلْ') + ' = « mais plutôt, bien au contraire » : ' + a('بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا') + '. ' + a('أَلَا') + ' = « certes, prenez garde ».'],
      [W('وَاللَّهِ لَأَجْتَهِدَنَّ','wa llâhi la-adjtahidanna','par Allah, je travaillerai assurément','💪'),W('وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِنَ الْخَوْفِ','wa la-nablouwannakoum bi-chay’in mina l-khawfi','Nous vous éprouverons certes par un peu de peur'),
       W('لَتَرْكَبُنَّ طَبَقًا عَنْ طَبَقٍ','la-tarkabounna ṭabaqan ʿan ṭabaqin','vous passerez certes par des états successifs'),W('بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا','bal tou’thirouna l-ḥayâta d-dounyâ','mais vous préférez plutôt la vie d’ici-bas'),
       W('أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ','alâ bi-dhikri llâhi taṭma’innou l-qouloubou','c’est par le rappel d’Allah que les cœurs s’apaisent','❤️'),W('لَا تَحْزَنْ','lâ taḥzan','ne t’attriste pas')]),
    M('t4-17', 'Leçon 17 · les noms sans tanwîn', 'مَسَاجِدُ', [
      'Certains noms ne prennent <b>jamais de tanwîn</b> et ont <b>-a</b> au lieu de -i après une préposition : ' + a('صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ') + '.',
      'Ce sont : les pluriels comme ' + a('مَسَاجِدُ') + ', ' + a('مَفَاتِيحُ') + ' ; les noms en ' + a('ـَاءُ') + ' (' + a('صَحْرَاءُ') + ', ' + a('أَصْدِقَاءُ') + ') ; les prénoms féminins (' + a('فَاطِمَةُ') + ', ' + a('زَيْنَبُ') + ') et étrangers (' + a('إِبْرَاهِيمُ') + ') ; les adjectifs ' + a('أَفْعَلُ') + ' (' + a('أَكْبَرُ') + ', ' + a('أَحْمَرُ') + ').',
      'Avec ' + a('الْ') + ' ou en annexion, ils reprennent le -i : ' + a('صَلَّيْتُ فِي الْمَسَاجِدِ') + '.'],
      [W('صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ','ṣallaytou fî masâdjida kathîratin','j’ai prié dans beaucoup de mosquées','🕌'),W('صَلَّيْتُ فِي الْمَسَاجِدِ','ṣallaytou fî l-masâdjidi','j’ai prié dans les mosquées'),
       W('مَرَرْتُ بِإِبْرَاهِيمَ','marartou bi-ibrâhîma','je suis passé près d’Ibrahim'),W('سَلَّمْتُ عَلَى فَاطِمَةَ','sallamtou ʿalâ fâṭimata','j’ai salué Fatima','👋'),
       W('ذَهَبْتُ إِلَى صَحْرَاءَ وَاسِعَةٍ','dhahabtou ilâ ṣaḥrâ’a wâsiʿatin','je suis allé dans un vaste désert','🏜️'),W('وَعِنْدَهُ مَفَاتِحُ الْغَيْبِ','wa ʿindahou mafâtiḥou l-ghaybi','Il détient les clés de l’Inconnu','🔑'),
       W('اللَّهُ أَكْبَرُ','allâhou akbarou','Allah est le plus grand','☝️')])
  ];
  const k = window.COURSES.findIndex(c => c.id === 'medine4');
  const course = { id: 'medine4', title: 'Méthode de Médine · tome 4', sub: 'Les 17 leçons du livre, en version interactive', lessons };
  if (k >= 0) window.COURSES[k] = course; else {
    const i3 = window.COURSES.findIndex(c => c.id === 'medine3');
    window.COURSES.splice(i3 >= 0 ? i3 + 1 : window.COURSES.length, 0, course);
  }
})();
