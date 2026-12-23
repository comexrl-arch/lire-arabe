/* Méthode de Médine, tome 3 : parcours interactif qui suit les leçons du livre. Explications en français, courtes. Usage personnel. */
(() => {
  const W = (ar, tr, fr, pic) => pic ? { ar, tr, fr, pic } : { ar, tr, fr };
  const a = s => `<span class="ar-i">${s}</span>`;
  const M = (id, title, glyph, intro, items) => ({ id, title, glyph, kind: 'medine', full: true, intro, items });
  const lessons = [
    M('t3-1', 'Leçon 1 · mots qui changent, mots fixes', 'إِعْرَابٌ', [
      'Un mot <b>variable</b> (' + a('مُعْرَبٌ') + ') change de fin selon sa fonction : ' + a('جَاءَ الْمُدَرِّسُ') + ', ' + a('سَأَلْتُ الْمُدَرِّسَ') + ', ' + a('سَلَّمْتُ عَلَى الْمُدَرِّسِ') + '.',
      'Un mot <b>fixe</b> (' + a('مَبْنِيٌّ') + ') ne change jamais : les pronoms, ' + a('هَؤُلَاءِ') + ', ' + a('الَّذِي') + ', ' + a('مَنْ') + ', ' + a('أَيْنَ') + ', le passé…',
      'Les « suiveurs » copient le cas du mot qu’ils suivent : l’adjectif, le renforcement (' + a('نَفْسُهُ') + ', ' + a('كُلُّهُمْ') + '), le mot coordonné et l’apposition.'],
      [W('جَاءَ الْمُدَرِّسُ','djâ’a l-moudarrisou','le professeur est venu','👨‍🏫'),W('سَأَلْتُ الْمُدَرِّسَ','sa’altou l-moudarrisa','j’ai interrogé le professeur','❓'),
       W('سَلَّمْتُ عَلَى الْمُدَرِّسِ','sallamtou ʿalâ l-moudarrisi','j’ai salué le professeur','👋'),W('جَاءَ هَؤُلَاءِ','djâ’a hâ’oulâ’i','ceux-ci sont venus'),
       W('رَأَيْتُ هَؤُلَاءِ','ra’aytou hâ’oulâ’i','j’ai vu ceux-ci'),W('حَضَرَ الطُّلَّابُ كُلُّهُمْ','ḥaḍara ṭ-ṭoullâbou koullouhoum','les étudiants sont tous venus','👥'),
       W('سَأَلْتُ الْمُدِيرَ نَفْسَهُ','sa’altou l-moudîra nafsahou','j’ai interrogé le directeur lui-même'),W('جَاءَ عَلِيٌّ وَسَعِيدٌ','djâ’a ʿaliyyoun wa saʿîdoun','Ali et Saïd sont venus'),
       W('جَاءَ أَخُوكَ مُحَمَّدٌ','djâ’a akhouka mouḥammadoun','ton frère Mohammed est venu')]),
    M('t3-2', 'Leçon 2 · وَ « alors que », لَعَلَّ, رَحِمَهُ اللَّهُ', 'وَ', [
      'Le ' + a('وَ') + ' de <b>circonstance</b> introduit une phrase qui décrit l’état au même moment : ' + a('دَخَلَ الْمُدَرِّسُ وَهُوَ يَضْحَكُ') + ' (il est entré en riant).',
      'Un passé peut exprimer un <b>souhait</b> : ' + a('رَحِمَهُ اللَّهُ') + ' (qu’Allah lui fasse miséricorde), ' + a('رَضِيَ اللَّهُ عَنْهُ') + '.',
      a('مِنْ') + ' après une négation renforce : ' + a('مَا جَاءَنَا مِنْ بَشِيرٍ') + ' (il ne nous est venu <b>aucun</b> annonciateur). ' + a('لَدَى') + ' = « auprès de, chez ».'],
      [W('دَخَلَ الْمُدَرِّسُ وَهُوَ يَضْحَكُ','dakhala l-moudarrisou wa houwa yaḍḥakou','le professeur est entré en riant','😄'),W('خَرَجْتُ وَأَنَا صَغِيرٌ','kharadjtou wa anâ ṣaghîroun','je suis parti quand j’étais petit'),
       W('لَعَلَّكَ نَاجِحٌ','laʿallaka nâdjiḥoun','tu as peut-être réussi','🎓'),W('رَحِمَهُ اللَّهُ','raḥimahou llâhou','qu’Allah lui fasse miséricorde','🤲'),
       W('رَضِيَ اللَّهُ عَنْهُ','raḍiya llâhou ʿanhou','qu’Allah l’agrée'),W('مَا جَاءَنَا مِنْ بَشِيرٍ','mâ djâ’anâ min bachîrin','il ne nous est venu aucun annonciateur'),
       W('وَمَا كُنْتَ لَدَيْهِمْ','wa mâ kounta ladayhim','et tu n’étais pas auprès d’eux'),W('صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ','ṣallaytou fî masâdjida kathîratin','j’ai prié dans beaucoup de mosquées','🕌')]),
    M('t3-3', 'Leçon 3 · le passif', 'فُهِمَ', [
      'Au <b>passif</b>, on ne dit pas qui fait l’action. Passé : voyelles ' + a('ـُـِـَ') + ' : ' + a('فَهِمَ') + ' → ' + a('فُهِمَ') + ' (a été compris). Présent : ' + a('يُفْهَمُ') + ' (est compris).',
      'Le complément devient le sujet et prend <b>-ou</b> : ' + a('فَهِمَ الطَّالِبُ الدَّرْسَ') + ' → ' + a('فُهِمَ الدَّرْسُ') + '.',
      'Très fréquent dans le Coran : ' + a('كُتِبَ عَلَيْكُمُ الصِّيَامُ') + ', ' + a('خُلِقَ الْإِنْسَانُ ضَعِيفًا') + '. Aussi : l’adjectif de relation ' + a('ـِيٌّ') + ' (' + a('عَرَبِيٌّ') + ', ' + a('هِنْدِيٌّ') + ').'],
      [W('فُهِمَ الدَّرْسُ','fouhima d-darsou','la leçon a été comprise','💡'),W('كُتِبَ عَلَيْكُمُ الصِّيَامُ','koutiba ʿalaykoumou ṣ-ṣiyâmou','le jeûne vous a été prescrit','🌙'),
       W('خُلِقَ الْإِنْسَانُ ضَعِيفًا','khouliqa l-insânou ḍaʿîfan','l’homme a été créé faible'),W('قُتِلَ الْكَلْبُ','qoutila l-kalbou','le chien a été tué'),
       W('يُقْرَأُ الْقُرْآنُ فِي الْمَسْجِدِ','youqra’ou l-qour’ânou fî l-masdjidi','le Coran est lu à la mosquée','📖'),W('وَإِذَا قُرِئَ الْقُرْآنُ فَاسْتَمِعُوا لَهُ','wa idhâ qouri’a l-qour’ânou fa-stamiʿou lahou','quand le Coran est récité, écoutez-le','👂'),
       W('هُوَ رَجُلٌ عَرَبِيٌّ','houwa radjouloun ʿarabiyyoun','c’est un homme arabe'),W('إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ','innamâ l-mou’minouna ikhwatoun','les croyants ne sont que des frères','🤝')]),
    M('t3-4', 'Leçons 4-5 · celui qui fait, ce qui est fait', 'كَاتِبٌ', [
      'Le <b>participe actif</b> (celui qui fait) a le modèle ' + a('فَاعِلٌ') + ' : ' + a('كَتَبَ') + ' → ' + a('كَاتِبٌ') + ' (écrivain), ' + a('عَلِمَ') + ' → ' + a('عَالِمٌ') + ' (savant).',
      'Le <b>participe passif</b> (ce qui est fait) a le modèle ' + a('مَفْعُولٌ') + ' : ' + a('مَكْتُوبٌ') + ' (écrit), ' + a('مَعْلُومٌ') + ' (connu).',
      'Pour les verbes plus longs, on remplace le ' + a('يُـ') + ' du présent par ' + a('مُـ') + ' : ' + a('يُسْلِمُ') + ' → ' + a('مُسْلِمٌ') + ', ' + a('يُعَلِّمُ') + ' → ' + a('مُعَلِّمٌ') + '.'],
      [W('كَاتِبٌ','kâtiboun','celui qui écrit','✍️'),W('مَكْتُوبٌ','maktouboun','écrit (ce qui est écrit)','📜'),
       W('عَالِمٌ','ʿâlimoun','un savant','🧑‍🏫'),W('مَعْلُومٌ','maʿloumoun','connu'),
       W('إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ','inna llâha ghafouroun raḥîmoun','Allah est pardonneur, miséricordieux'),W('مَالِكِ يَوْمِ الدِّينِ','mâliki yawmi d-dîni','le Maître du Jour de la Rétribution','👑'),
       W('غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ','ghayri l-maghḍoubi ʿalayhim','non pas de ceux qui ont encouru la colère'),W('مُسْلِمٌ وَمُسْلِمَةٌ','mouslimoun wa mouslimatoun','un musulman et une musulmane'),
       W('الْبَابُ مَفْتُوحٌ','al-bâbou maftouḥoun','la porte est ouverte','🚪')]),
    M('t3-6', 'Leçon 6 · le lieu et le moment', 'مَسْجِدٌ', [
      'Le nom de <b>lieu</b> ou de <b>moment</b> se forme avec ' + a('مَـ') + ' : modèle ' + a('مَفْعَلٌ') + ' ou ' + a('مَفْعِلٌ') + '.',
      a('سَجَدَ') + ' (se prosterner) → ' + a('مَسْجِدٌ') + ' (lieu de prosternation, mosquée), ' + a('كَتَبَ') + ' → ' + a('مَكْتَبٌ') + ' (bureau), ' + a('طَلَعَ') + ' → ' + a('مَطْلَعٌ') + ' (lever).',
      'Le même mot peut dire le lieu ou le moment : ' + a('مَوْلِدُ الرَّسُولِ') + ' (naissance du Messager ou lieu de sa naissance).'],
      [W('مَسْجِدٌ','masdjidoun','lieu de prosternation, mosquée','🕌'),W('مَكْتَبٌ','maktaboun','bureau','🗂️'),
       W('مَدْخَلٌ وَمَخْرَجٌ','madkhaloun wa makhradjoun','une entrée et une sortie','🚪'),W('مَلْعَبٌ','malʿaboun','terrain de jeu','⚽'),
       W('مَطْبَخٌ','maṭbakhoun','cuisine','🍳'),W('سَلَامٌ هِيَ حَتَّى مَطْلَعِ الْفَجْرِ','salâmoun hiya ḥattâ maṭlaʿi l-fadjri','elle est paix jusqu’au lever de l’aube','🌅'),
       W('مَهْبِطُ الْوَحْيِ','mahbiṭou l-waḥyi','le lieu de descente de la révélation'),W('مَوْعِدٌ','mawʿidoun','rendez-vous','📅')]),
    M('t3-7', 'Leçon 7 · le nom d’outil', 'مِفْتَاحٌ', [
      'Le nom d’<b>outil</b> (ce avec quoi on fait l’action) a trois modèles : ' + a('مِفْعَالٌ') + ', ' + a('مِفْعَلٌ') + ', ' + a('مِفْعَلَةٌ') + '.',
      a('فَتَحَ') + ' → ' + a('مِفْتَاحٌ') + ' (clé), ' + a('نَشَرَ') + ' → ' + a('مِنْشَارٌ') + ' (scie), ' + a('كَنَسَ') + ' → ' + a('مِكْنَسَةٌ') + ' (balai).',
      'D’autres modèles existent : ' + a('ثَلَّاجَةٌ') + ' (frigo), ' + a('غَسَّالَةٌ') + ' (lave-linge), ' + a('سَيَّارَةٌ') + '.'],
      [W('مِفْتَاحٌ','miftâḥoun','une clé','🔑'),W('مِنْشَارٌ','minchâroun','une scie','🪚'),
       W('مِكْنَسَةٌ','miknasatoun','un balai','🧹'),W('مِبْرَدٌ','mibradoun','une lime'),
       W('مِيزَانٌ','mîzânoun','une balance','⚖️'),W('ثَلَّاجَةٌ','thallâdjatoun','un réfrigérateur','🧊'),
       W('غَسَّالَةٌ','ghassâlatoun','une machine à laver','🫧'),W('مِلْعَقَةٌ','milʿaqatoun','une cuillère','🥄')]),
    M('t3-8', 'Leçon 8 · défini et indéfini', 'الْ', [
      'Un nom <b>indéfini</b> (' + a('نَكِرَةٌ') + ') : ' + a('رَجُلٌ') + ' (un homme). Un nom <b>défini</b> (' + a('مَعْرِفَةٌ') + ') désigne quelque chose de précis.',
      'Sont définis : les pronoms, les noms propres (' + a('مُحَمَّدٌ') + ', ' + a('مَكَّةُ') + '), ' + a('هَذَا') + ' et compagnie, ' + a('الَّذِي') + ' et compagnie, les noms avec ' + a('الْ') + ', et un nom suivi d’un nom défini (' + a('كِتَابُ اللَّهِ') + ').',
      'Le vocatif rend aussi défini : ' + a('يَا رَجُلُ') + ' (ô l’homme !).'],
      [W('جَاءَ رَجُلٌ','djâ’a radjouloun','un homme est venu','🧔'),W('جَاءَ الرَّجُلُ','djâ’a r-radjoulou','l’homme est venu'),
       W('هَذَا كِتَابُ اللَّهِ','hâdhâ kitâbou llâhi','ceci est le Livre d’Allah','📖'),W('مَكَّةُ مَدِينَةٌ مُبَارَكَةٌ','makkatou madînatoun moubârakatoun','La Mecque est une ville bénie','🕋'),
       W('أَنَا طَالِبٌ','anâ ṭâliboun','je suis étudiant'),W('الَّذِي خَلَقَنِي فَهُوَ يَهْدِينِ','alladhî khalaqanî fa-houwa yahdîni','Celui qui m’a créé, c’est Lui qui me guide'),
       W('يَا رَجُلُ، اِجْلِسْ','yâ radjoulou, idjlis','ô homme, assieds-toi !','🪑'),W('كِتَابُ طَالِبٍ','kitâbou ṭâlibin','le livre d’un étudiant')]),
    M('t3-9', 'Leçon 9 · duel et pluriel : quand le ن tombe', 'كِلَا', [
      'Devant un complément de nom, le ' + a('ن') + ' du duel et du pluriel en ' + a('ـُونَ') + ' tombe : ' + a('مُدَرِّسُو الْمَعْهَدِ') + ' (les professeurs de l’institut), ' + a('يَدَا الطِّفْلِ') + ' (les deux mains de l’enfant).',
      a('كِلَا') + ' (m.) et ' + a('كِلْتَا') + ' (f.) = « les deux » : ' + a('كِلْتَا الْجَنَّتَيْنِ آتَتْ أُكُلَهَا') + '.',
      'L’impératif de ' + a('أَتَى') + ' (venir) : ' + a('اِيتِ') + ' / ' + a('ائْتُوا') + ' (venez, apportez).'],
      [W('مُدَرِّسُو الْمَعْهَدِ','moudarrisou l-maʿhadi','les professeurs de l’institut','👨‍🏫'),W('رَأَيْتُ مُدَرِّسِي الْمَعْهَدِ','ra’aytou moudarrisî l-maʿhadi','j’ai vu les professeurs de l’institut'),
       W('يَدَا الطِّفْلِ نَظِيفَتَانِ','yadâ ṭ-ṭifli naẓîfatâni','les mains de l’enfant sont propres','🤲'),W('كِلَا الطَّالِبَيْنِ مُجْتَهِدٌ','kilâ ṭ-ṭâlibayni moudjtahidoun','les deux étudiants sont travailleurs'),
       W('كِلْتَا الْجَنَّتَيْنِ آتَتْ أُكُلَهَا','kiltâ l-djannatayni âtat oukoulahâ','les deux jardins ont donné leurs fruits','🌳'),W('تَبَّتْ يَدَا أَبِي لَهَبٍ','tabbat yadâ abî lahabin','que périssent les deux mains d’Abou Lahab'),
       W('فَأْتُوا بِسُورَةٍ مِثْلِهِ','fa’tou bi-souratin mithlihi','apportez donc une sourate semblable')]),
    M('t3-10', 'Leçon 10 · les deux sortes de phrase, « se mettre à »', 'جُمْلَةٌ', [
      'Phrase <b>nominale</b> : commence par un nom (' + a('اللَّهُ غَفُورٌ') + '). Phrase <b>verbale</b> : commence par un verbe (' + a('شَرِبَ مُحَمَّدٌ') + ').',
      'Les verbes « <b>se mettre à</b> » : ' + a('بَدَأَ') + ', ' + a('أَخَذَ') + ', ' + a('جَعَلَ') + ', ' + a('شَرَعَ') + ', ' + a('طَفِقَ') + ' + présent : ' + a('أَخَذَ الطَّالِبُ يَكْتُبُ') + ' (l’étudiant s’est mis à écrire).',
      a('أَيْضًا') + ' = aussi. ' + a('إِنَّمَا') + ' = « ne… que, seulement ».'],
      [W('اللَّهُ غَفُورٌ','allâhou ghafouroun','Allah est pardonneur'),W('شَرِبَ مُحَمَّدٌ الْمَاءَ','chariba mouḥammadouni l-mâ’a','Mohammed a bu de l’eau','💧'),
       W('أَخَذَ الطَّالِبُ يَكْتُبُ','akhadha ṭ-ṭâlibou yaktoubou','l’étudiant s’est mis à écrire','✍️'),W('بَدَأَ الْمُدَرِّسُ يَشْرَحُ','bada’a l-moudarrisou yachraḥou','le professeur a commencé à expliquer','👨‍🏫'),
       W('جَعَلَ الطِّفْلُ يَبْكِي','djaʿala ṭ-ṭiflou yabkî','l’enfant s’est mis à pleurer','😢'),W('وَطَفِقَا يَخْصِفَانِ عَلَيْهِمَا مِنْ وَرَقِ الْجَنَّةِ','wa ṭafiqâ yakhṣifâni ʿalayhimâ min waraqi l-djannati','et ils se mirent à se couvrir de feuilles du Paradis','🍃'),
       W('أَنَا أَيْضًا طَالِبٌ','anâ ayḍan ṭâliboun','moi aussi je suis étudiant')]),
    M('t3-11', 'Leçon 11 · le sujet et l’attribut', 'مُبْتَدَأٌ', [
      'Dans une phrase nominale : le <b>thème</b> (' + a('الْمُبْتَدَأُ') + ') et ce qu’on en dit (' + a('الْخَبَرُ') + '). Tous deux prennent <b>-ou</b> : ' + a('الْكِتَابُ جَدِيدٌ') + '.',
      'L’attribut peut être un mot, une phrase (' + a('الطَّالِبُ أَخُوهُ مُدَرِّسٌ') + ') ou un groupe avec préposition (' + a('الْحَمْدُ لِلَّهِ') + ').',
      'Il vient <b>avant</b> le sujet quand le sujet est indéfini : ' + a('فِي الْبَيْتِ رَجُلٌ') + ' (il y a un homme dans la maison), ou après une question : ' + a('أَيْنَ الْكِتَابُ ؟') + '.'],
      [W('الْكِتَابُ جَدِيدٌ','al-kitâbou djadîdoun','le livre est neuf','📘'),W('الْحَمْدُ لِلَّهِ','al-ḥamdou li-llâhi','la louange est à Allah','🤲'),
       W('اللَّهُ رَبُّنَا','allâhou rabbounâ','Allah est notre Seigneur'),W('الطَّالِبُ أَخُوهُ مُدَرِّسٌ','aṭ-ṭâlibou akhouhou moudarrisoun','l’étudiant, son frère est professeur'),
       W('فِي الْبَيْتِ رَجُلٌ','fî l-bayti radjouloun','il y a un homme dans la maison','🏠'),W('أَيْنَ الْكِتَابُ ؟','ayna l-kitâbou ?','où est le livre ?'),
       W('وَلَكُمْ فِي الْأَرْضِ مُسْتَقَرٌّ','wa lakoum fî l-arḍi moustaqarroun','et vous avez sur terre une demeure','🌍'),W('الطُّلَّابُ مُجْتَهِدُونَ','aṭ-ṭoullâbou moudjtahidouna','les étudiants sont travailleurs')]),
    M('t3-12', 'Leçon 12 · quand et où : le complément circonstanciel', 'يَوْمَ', [
      'Le complément de <b>temps</b> ou de <b>lieu</b> (' + a('ظَرْفٌ') + ') prend <b>-a</b> : ' + a('سَافَرْتُ لَيْلًا') + ' (j’ai voyagé de nuit), ' + a('جَلَسْتُ تَحْتَ الشَّجَرَةِ') + '.',
      'Mots fréquents : ' + a('يَوْمَ') + ', ' + a('لَيْلًا') + ', ' + a('صَبَاحًا') + ', ' + a('عِنْدَ') + ', ' + a('فَوْقَ') + ', ' + a('تَحْتَ') + ', ' + a('أَمَامَ') + ', ' + a('خَلْفَ') + ', ' + a('بَيْنَ') + '.',
      a('قَبْلُ') + ' et ' + a('بَعْدُ') + ' seuls prennent -ou : ' + a('لِلَّهِ الْأَمْرُ مِنْ قَبْلُ وَمِنْ بَعْدُ') + '. ' + a('لَوْ') + ' = « si (irréel) ».'],
      [W('سَافَرْتُ لَيْلًا','sâfartou laylan','j’ai voyagé de nuit','🌙'),W('جَلَسْتُ تَحْتَ الشَّجَرَةِ','djalastou taḥta ch-chadjarati','je me suis assis sous l’arbre','🌳'),
       W('جِئْتُ يَوْمَ الْجُمُعَةِ','dji’tou yawma l-djoumouʿati','je suis venu le vendredi','📅'),W('وَقَفْتُ أَمَامَ الْبَيْتِ','waqaftou amâma l-bayti','je me suis tenu devant la maison','🏠'),
       W('لِلَّهِ الْأَمْرُ مِنْ قَبْلُ وَمِنْ بَعْدُ','li-llâhi l-amrou min qablou wa min baʿdou','à Allah appartient la décision, avant et après'),W('وَجَاءُوا أَبَاهُمْ عِشَاءً يَبْكُونَ','wa djâ’ou abâhoum ʿichâ’an yabkouna','ils revinrent le soir auprès de leur père en pleurant','😢'),
       W('لَوِ اجْتَهَدْتَ لَنَجَحْتَ','lawi djtahadta la-nadjaḥta','si tu avais travaillé, tu aurais réussi','🎓')]),
    M('t3-13', 'Leçon 13 · les mots qui « coupent » le présent', 'لَمْ', [
      'Quatre mots mettent le présent au <b>soukoun</b> : ' + a('لَمْ') + ' (ne… pas, passé), ' + a('لَمَّا') + ' (pas encore), ' + a('لَا') + ' de défense, et ' + a('لِـ') + ' d’ordre (' + a('لِيَكْتُبْ') + ' = qu’il écrive).',
      'Après ' + a('فَـ') + ' ou ' + a('وَ') + ', le ' + a('لِـ') + ' devient ' + a('لْـ') + ' : ' + a('فَلْيَعْبُدُوا رَبَّ هَذَا الْبَيْتِ') + '.',
      'Un présent qui <b>répond à un ordre</b> prend aussi le soukoun : ' + a('اُدْعُونِي أَسْتَجِبْ لَكُمْ') + ' (invoquez-Moi, Je vous répondrai).'],
      [W('لَمْ يَلِدْ وَلَمْ يُولَدْ','lam yalid wa lam youlad','Il n’a pas engendré, n’a pas été engendré','☝️'),W('وَلَمَّا يَدْخُلِ الْإِيمَانُ فِي قُلُوبِكُمْ','wa lammâ yadkhouli l-îmânou fî qouloubikoum','la foi n’est pas encore entrée dans vos cœurs','❤️'),
       W('لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا','lâ taḥzan inna llâha maʿanâ','ne t’attriste pas, Allah est avec nous','🤝'),W('فَلْيَعْبُدُوا رَبَّ هَذَا الْبَيْتِ','fa-l-yaʿboudou rabba hâdhâ l-bayti','qu’ils adorent donc le Seigneur de cette Maison','🕋'),
       W('لِيُنْفِقْ ذُو سَعَةٍ مِنْ سَعَتِهِ','li-younfiq dhou saʿatin min saʿatihi','que celui qui est aisé dépense selon ses moyens','💰'),W('اُدْعُونِي أَسْتَجِبْ لَكُمْ','oudʿounî astadjib lakoum','invoquez-Moi, Je vous répondrai','🤲'),
       W('اِجْتَهِدْ تَنْجَحْ','idjtahid tandjaḥ','travaille, tu réussiras','🎓')]),
    M('t3-14', 'Leçon 14 · إِذَا « quand, lorsque »', 'إِذَا', [
      a('إِذَا') + ' = « quand, lorsque » pour le futur. Il est souvent suivi d’un <b>passé</b> qui a un sens futur : ' + a('إِذَا جَاءَ رَمَضَانُ فُتِحَتْ أَبْوَابُ الْجَنَّةِ') + '.',
      'La réponse prend ' + a('فَـ') + ' si elle est nominale, un ordre ou une défense : ' + a('إِذَا رَأَيْتَهُ فَسَلِّمْ عَلَيْهِ') + '.',
      'Très fréquent dans le Coran : ' + a('إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ') + '.'],
      [W('إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ','idhâ djâ’a naṣrou llâhi wa l-fatḥou','lorsque vient le secours d’Allah et la victoire','🏳️'),W('إِذَا جَاءَ رَمَضَانُ فُتِحَتْ أَبْوَابُ الْجَنَّةِ','idhâ djâ’a ramaḍânou foutiḥat abwâbou l-djannati','quand vient Ramadan, les portes du Paradis s’ouvrent','🌙'),
       W('إِذَا رَأَيْتَهُ فَسَلِّمْ عَلَيْهِ','idhâ ra’aytahou fa-sallim ʿalayhi','quand tu le vois, salue-le','👋'),W('إِذَا السَّمَاءُ انْشَقَّتْ','idhâ s-samâ’ou nchaqqat','quand le ciel se fendra','🌌'),
       W('إِذَا حَضَرَ الْمُدَرِّسُ سَكَتَ الطُّلَّابُ','idhâ ḥaḍara l-moudarrisou sakata ṭ-ṭoullâbou','quand le professeur arrive, les étudiants se taisent','🤫'),W('وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ','wa idhâ mariḍtou fa-houwa yachfîni','et quand je suis malade, c’est Lui qui me guérit','💊')]),
    M('t3-15', 'Leçon 15 · « si » et compagnie, كَمْ, حَتَّى', 'إِنْ', [
      'Les mots de <b>condition</b> mettent deux verbes au soukoun : ' + a('إِنْ') + ' (si), ' + a('مَنْ') + ' (quiconque), ' + a('مَا') + ' (ce que), ' + a('مَتَى') + ' (quand), ' + a('أَيْنَمَا') + ' (où que) : ' + a('إِنْ تَجْتَهِدْ تَنْجَحْ') + '.',
      a('كَمْ') + ' question + singulier au cas direct (' + a('كَمْ كِتَابًا ؟') + ') ; ' + a('كَمْ') + ' exclamatif = « que de… ! » (' + a('كَمْ مِنْ فِئَةٍ قَلِيلَةٍ') + ').',
      a('حَتَّى') + ' = « jusqu’à » ou « afin que ». ' + a('هَاكَ') + ' = « tiens ! ». Le diminutif ' + a('فُعَيْلٌ') + ' (' + a('كُتَيِّبٌ') + ' petit livre).'],
      [W('إِنْ تَجْتَهِدْ تَنْجَحْ','in tadjtahid tandjaḥ','si tu travailles, tu réussiras','🎓'),W('مَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ','man yaʿmal mithqâla dharratin khayran yarahou','quiconque fait un atome de bien le verra','⚖️'),
       W('وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ','wa mâ tafʿalou min khayrin yaʿlamhou llâhou','tout bien que vous faites, Allah le sait'),W('أَيْنَمَا تَكُونُوا يُدْرِكْكُمُ الْمَوْتُ','aynamâ takounou youdrikkoumou l-mawtou','où que vous soyez, la mort vous atteindra'),
       W('كَمْ كِتَابًا قَرَأْتَ ؟','kam kitâban qara’ta ?','combien de livres as-tu lus ?','📚'),W('كَمْ مِنْ فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً','kam min fi’atin qalîlatin ghalabat fi’atan kathîratan','que de petites troupes ont vaincu de grandes troupes !'),
       W('سَلَامٌ هِيَ حَتَّى مَطْلَعِ الْفَجْرِ','salâmoun hiya ḥattâ maṭlaʿi l-fadjri','elle est paix jusqu’au lever de l’aube','🌅'),W('كُتَيِّبٌ','koutayyiboun','un petit livre','📕')]),
    M('t3-16', 'Leçons 16-17 · verbes simples et verbes augmentés', 'أَكْرَمَ', [
      'Un verbe <b>simple</b> n’a que ses lettres de base (' + a('خَرَجَ') + '). Un verbe <b>augmenté</b> en ajoute pour changer le sens.',
      a('أَفْعَلَ') + ' : faire faire (' + a('خَرَجَ') + ' sortir → ' + a('أَخْرَجَ') + ' faire sortir). ' + a('فَعَّلَ') + ' : intensité ou faire faire (' + a('عَلِمَ') + ' → ' + a('عَلَّمَ') + ' enseigner).',
      'Leur présent commence par ' + a('يُـ') + ' : ' + a('يُخْرِجُ') + ', ' + a('يُعَلِّمُ') + '. Aussi : ' + a('أَصْبَحَ') + ' (devenir), ' + a('أَوْشَكَ') + ' (être sur le point de), ' + a('لَـ') + ' de renforcement.'],
      [W('أَخْرَجَ الْمُدَرِّسُ الطَّالِبَ','akhradja l-moudarrisou ṭ-ṭâliba','le professeur a fait sortir l’étudiant','🚪'),W('عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ','ʿallama l-insâna mâ lam yaʿlam','Il a enseigné à l’homme ce qu’il ne savait pas','📚'),
       W('أَكْرَمَ الضَّيْفَ','akrama ḍ-ḍayfa','il a honoré l’invité','🤝'),W('أَعْطَيْتُ الْفَقِيرَ مَالًا','aʿṭaytou l-faqîra mâlan','j’ai donné de l’argent au pauvre','💵'),
       W('فَأَصْبَحْتُمْ بِنِعْمَتِهِ إِخْوَانًا','fa-aṣbaḥtoum bi-niʿmatihi ikhwânan','vous êtes devenus frères par Sa grâce','🤲'),W('أَوْشَكَ الْمَطَرُ أَنْ يَنْزِلَ','awchaka l-maṭarou an yanzila','la pluie est sur le point de tomber','🌧️'),
       W('وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَى','wa la-l-âkhiratou khayroun laka mina l-oulâ','l’au-delà est meilleur pour toi que la vie présente','🌅'),W('سَلَّمَ عَلَيْنَا','sallama ʿalaynâ','il nous a salués','👋')])
  ];
  const k = window.COURSES.findIndex(c => c.id === 'medine3');
  const course = { id: 'medine3', title: 'Méthode de Médine · tome 3', sub: 'Les leçons du livre, en version interactive', lessons };
  if (k >= 0) window.COURSES[k] = course; else window.COURSES.push(course);
})();
