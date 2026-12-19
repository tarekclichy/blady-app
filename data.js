/* Blady — données par pays. Vérifié en décembre 2026 : les règles changent, l'appli renvoie toujours au site officiel. */
window.BLADY_DATA = {
  checked: { fr: 'Infos vérifiées en décembre 2026', ar: 'معلومات تم التحقق منها في ديسمبر 2026' },
  france: {
    fr: [
      ['Argent liquide en sortant de France', 'À partir de 10 000 € en liquide (ou l\'équivalent en devises, or, chèques…), tu dois le déclarer à la douane française. Tu peux le faire en ligne avec le service DALIA, jusqu\'à 30 jours avant le voyage. À partir de 50 000 €, il faut aussi prouver d\'où vient l\'argent. Sans déclaration : amende de 50 % de la somme.'],
      ['Couple et famille', 'Si vous voyagez ensemble avec un portefeuille commun (mariés, pacsés), c\'est le total de la famille qui compte pour les 10 000 €.']
    ],
    ar: [
      ['المال نقداً عند الخروج من فرنسا', 'ابتداءً من 10 000 يورو نقداً (أو ما يعادلها بعملات أخرى أو ذهب أو شيكات)، يجب التصريح بها للديوانة الفرنسية. يمكنك ذلك عبر خدمة DALIA على الإنترنت حتى 30 يوماً قبل السفر. ابتداءً من 50 000 يورو يجب أيضاً إثبات مصدر المال. بدون تصريح: غرامة بنصف المبلغ.'],
      ['الزوجان والعائلة', 'إذا سافرتم معاً ومالكم مشترك (زواج أو PACS)، يُحسب مجموع مال العائلة بالنسبة لحد 10 000 يورو.']
    ],
    links: [['DALIA — douane.gouv.fr', 'https://www.douane.gouv.fr/fiche/vous-voyagez-avec-10-000-euros-ou-plus']]
  },
  countries: {
    TN: {
      name: { fr: 'Tunisie', ar: 'تونس' }, cur: 'TND', curShort: { fr: 'DT', ar: 'د.ت' }, curName: { fr: 'Dinar tunisien', ar: 'الدينار التونسي' },
      flag: 'tn', cities: ['Tunis', 'Sfax', 'Sousse', 'Djerba', 'Zarzis', 'Bizerte', 'Gabès', 'Monastir', 'Nabeul', 'Kairouan', 'Tataouine', 'Médenine', 'Gafsa', 'Tozeur', 'Béja', 'Jendouba', 'Kasserine', 'Mahdia'],
      customs: {
        fr: [
          ['Devises en entrant', 'Tu peux entrer avec la somme que tu veux en devises. Au-delà de 20 000 dinars, la déclaration est obligatoire. Elle se fait en ligne sur le site de la douane tunisienne avant d\'arriver. Garde bien ton reçu : il te sert pour ressortir les devises.'],
          ['Le dinar', 'Le dinar tunisien ne se sort pas du pays et ne s\'importe pas. Change tes dinars restants avant de repartir.'],
          ['Effets personnels', 'Franchise annuelle de 5 000 dinars pour les effets personnels des Tunisiens résidant à l\'étranger. Au-delà, des droits peuvent être demandés.'],
          ['Ta voiture (vacances)', 'Ta voiture immatriculée à l\'étranger entre en admission temporaire, sans payer de droits. Elle peut être conduite par ton conjoint, tes parents, tes enfants ou tes frères et sœurs avec une autorisation.'],
          ['Smart Travel', 'L\'appli officielle « Smart Travel » de la douane permet d\'entrer ton passeport et ta carte grise avant le départ pour aller plus vite au port.'],
          ['Sur le bateau', 'Ne laisse jamais la carte grise dans la voiture pendant la traversée : garde-la sur toi, tu en as besoin au contrôle.'],
          ['FCR (achat ou importation d\'une voiture)', 'Le régime FCR permet aux Tunisiens de l\'étranger d\'importer une voiture avec exonération totale ou partielle (25 à 30 % des taxes), une fois tous les dix ans, sous conditions (nationalité tunisienne, 18 ans, 2 ans de résidence à l\'étranger).']
        ],
        ar: [
          ['العملة الصعبة عند الدخول', 'يمكنك إدخال المبلغ الذي تريده بالعملة الصعبة. فوق 20 000 دينار يصبح التصريح إجبارياً، ويتم عبر موقع الديوانة التونسية قبل الوصول. احتفظ بالوصل لأنه يلزمك لإخراج العملة.'],
          ['الدينار', 'الدينار التونسي لا يُخرج من البلاد ولا يُدخل إليها. بدّل ما تبقى عندك من دنانير قبل الرجوع.'],
          ['الأمتعة الشخصية', 'إعفاء سنوي بقيمة 5 000 دينار للأمتعة الشخصية للتونسيين المقيمين بالخارج. فوق ذلك يمكن أن تُطلب معاليم.'],
          ['سيارتك (العطلة)', 'تدخل سيارتك المسجلة بالخارج في نظام القبول المؤقت بدون معاليم، ويمكن أن يسوقها زوجك أو والداك أو أبناؤك أو إخوتك بترخيص.'],
          ['Smart Travel', 'تطبيق الديوانة الرسمي «Smart Travel» يسمح بإدخال جواز السفر والبطاقة الرمادية قبل السفر لربح الوقت في الميناء.'],
          ['في الباخرة', 'لا تترك البطاقة الرمادية داخل السيارة أثناء الرحلة: خلّيها معك لأنك تحتاجها عند المراقبة.'],
          ['نظام FCR (توريد سيارة)', 'نظام FCR يسمح للتونسيين بالخارج بتوريد سيارة بإعفاء كلي أو جزئي (25 إلى 30% من المعاليم)، مرة كل عشر سنوات، بشروط (الجنسية التونسية، 18 سنة، سنتان إقامة بالخارج).']
        ]
      },
      links: [['Douane tunisienne', 'https://www.douane.gov.tn'], ['Consulats de Tunisie', 'https://www.google.com/maps/search/consulat+de+Tunisie']],
      ferries: [
        { r: 'Marseille ⇄ Tunis (La Goulette)', c: 'CTN · Corsica Linea', d: { fr: '≈ 20 à 25 h', ar: '≈ 20 إلى 25 ساعة' } },
        { r: 'Gênes ⇄ Tunis (La Goulette)', c: 'CTN · GNV', d: { fr: '≈ 20 à 25 h', ar: '≈ 20 إلى 25 ساعة' } },
        { r: 'Marseille ⇄ Zarzis', c: 'CTN', d: null },
        { r: 'Civitavecchia ⇄ Tunis', c: 'GNV · Grimaldi Lines', d: null },
        { r: 'Palerme ⇄ Tunis', c: 'GNV · Grimaldi Lines', d: null },
        { r: 'Salerne ⇄ Tunis', c: 'Grimaldi Lines', d: null }
      ],
      ports: [['Marseille', 775], ['Gênes', 915]],
      emergency: [['197', { fr: 'Police', ar: 'الشرطة' }], ['190', { fr: 'SAMU (ambulance)', ar: 'الإسعاف SAMU' }], ['198', { fr: 'Protection civile (pompiers)', ar: 'الحماية المدنية' }], ['193', { fr: 'Garde nationale', ar: 'الحرس الوطني' }]],
      papers: { fr: ['Passeport tunisien valide', 'Carte d\'identité tunisienne (CIN)', 'Carte consulaire', 'Titre de séjour ou pièce française'], ar: ['جواز سفر تونسي صالح', 'بطاقة التعريف الوطنية', 'البطاقة القنصلية', 'بطاقة الإقامة أو وثيقة فرنسية'] }
    },
    DZ: {
      name: { fr: 'Algérie', ar: 'الجزائر' }, cur: 'DZD', curShort: { fr: 'DA', ar: 'د.ج' }, curName: { fr: 'Dinar algérien', ar: 'الدينار الجزائري' },
      flag: 'dz', parallel: true, cities: ['Alger', 'Oran', 'Constantine', 'Annaba', 'Béjaïa', 'Tizi Ouzou', 'Sétif', 'Tlemcen', 'Skikda', 'Blida', 'Batna', 'Mostaganem', 'Biskra', 'Ghardaïa', 'Chlef', 'Jijel', 'Mascara', 'Ghazaouet'],
      customs: {
        fr: [
          ['Devises en entrant', 'Tu peux entrer avec autant de devises que tu veux, mais depuis la loi de finances 2026 tu dois les déclarer à partir de 1 000 € (ou l\'équivalent). Ça concerne tous les voyageurs, Algériens de l\'étranger compris.'],
          ['Devises en sortant', 'À la sortie, garde la déclaration faite à l\'entrée et les reçus de change officiels : on peut te les demander pour ressortir tes devises.'],
          ['Le dinar', 'Les billets algériens sont limités à 10 000 DA à l\'entrée comme à la sortie.'],
          ['Ta voiture : le TPD', 'Pour entrer avec ta voiture immatriculée à l\'étranger, il faut un Titre de passage en douane (TPD). Pour les Algériens résidant à l\'étranger, il vaut 6 mois, non prolongeable, par période de 12 mois. Documents : passeport, titre de séjour et carte grise.'],
          ['ALCES : tout en ligne', 'Crée ton compte sur alces.douane.gov.dz pour faire ton TPD et ta déclaration de devises avant le départ. Tu gagnes beaucoup de temps au port.'],
          ['La voiture repart avec toi', 'Si tu es entré avec ta voiture, tu ne peux pas quitter l\'Algérie sans elle.'],
          ['Taux officiel et marché', 'Le taux de la banque et celui du marché parallèle sont très différents. Dans le convertisseur, tu peux mettre ton propre taux.']
        ],
        ar: [
          ['العملة الصعبة عند الدخول', 'يمكنك إدخال ما تريد من العملة الصعبة، لكن منذ قانون المالية 2026 يجب التصريح بها ابتداءً من 1 000 يورو (أو ما يعادلها). يشمل ذلك كل المسافرين، بما فيهم الجالية بالخارج.'],
          ['العملة الصعبة عند الخروج', 'عند الخروج احتفظ بالتصريح الذي قدمته عند الدخول وبوصولات الصرف الرسمية: قد تُطلب منك لإخراج العملة.'],
          ['الدينار', 'الأوراق النقدية الجزائرية محدودة بـ 10 000 دج عند الدخول والخروج.'],
          ['سيارتك: سند المرور الجمركي TPD', 'لإدخال سيارتك المسجلة بالخارج يلزمك سند المرور الجمركي TPD. للجزائريين المقيمين بالخارج صالح 6 أشهر غير قابلة للتمديد في كل 12 شهراً. الوثائق: جواز السفر، بطاقة الإقامة والبطاقة الرمادية.'],
          ['ALCES: كل شيء على الإنترنت', 'أنشئ حسابك على alces.douane.gov.dz لإعداد TPD والتصريح بالعملة قبل السفر، وتربح وقتاً كثيراً في الميناء.'],
          ['السيارة ترجع معك', 'إذا دخلت بسيارتك فلا يمكنك مغادرة الجزائر بدونها.'],
          ['السعر الرسمي والسوق', 'سعر البنك وسعر السوق الموازية مختلفان كثيراً. في المحوّل يمكنك وضع السعر الخاص بك.']
        ]
      },
      links: [['ALCES — douane algérienne', 'https://alces.douane.gov.dz'], ['Douanes algériennes', 'https://www.douane.gov.dz'], ['Consulats d\'Algérie', 'https://www.google.com/maps/search/consulat+d%27Alg%C3%A9rie']],
      ferries: [
        { r: 'Marseille ⇄ Alger', c: 'Algérie Ferries · Corsica Linea · GNV', d: null },
        { r: 'Marseille ⇄ Oran', c: 'Algérie Ferries · Corsica Linea', d: null },
        { r: 'Marseille ⇄ Béjaïa', c: 'Corsica Linea · GNV', d: null },
        { r: 'Marseille ⇄ Skikda / Annaba', c: 'Algérie Ferries · Corsica Linea', d: null },
        { r: 'Sète ⇄ Alger', c: 'GNV · Corsica Linea', d: null },
        { r: 'Sète ⇄ Béjaïa / Skikda', c: 'GNV · Corsica Linea', d: null },
        { r: 'Espagne (Alicante, Valence, Almería, Barcelone) ⇄ Alger, Oran, Mostaganem, Ghazaouet', c: 'Baleària · Trasmed · Algérie Ferries', d: null }
      ],
      ports: [['Marseille', 775], ['Sète', 750]],
      emergency: [['17', { fr: 'Police', ar: 'الشرطة' }], ['1548', { fr: 'Police (numéro vert)', ar: 'الشرطة (الرقم الأخضر)' }], ['14', { fr: 'Protection civile (pompiers, ambulance)', ar: 'الحماية المدنية' }], ['1055', { fr: 'Gendarmerie', ar: 'الدرك الوطني' }]],
      papers: { fr: ['Passeport algérien valide', 'Carte d\'identité algérienne', 'Carte consulaire', 'Titre de séjour ou pièce française'], ar: ['جواز سفر جزائري صالح', 'بطاقة التعريف الوطنية', 'البطاقة القنصلية', 'بطاقة الإقامة أو وثيقة فرنسية'] }
    },
    MA: {
      name: { fr: 'Maroc', ar: 'المغرب' }, cur: 'MAD', curShort: { fr: 'DH', ar: 'د.م' }, curName: { fr: 'Dirham marocain', ar: 'الدرهم المغربي' },
      flag: 'ma', cities: ['Casablanca', 'Rabat', 'Tanger', 'Fès', 'Marrakech', 'Agadir', 'Oujda', 'Nador', 'Tétouan', 'Meknès', 'Al Hoceïma', 'Kénitra', 'El Jadida', 'Béni Mellal', 'Safi', 'Taza', 'Berkane', 'Larache'],
      customs: {
        fr: [
          ['Devises', 'Tu peux entrer librement avec des devises. Au-delà de 100 000 dirhams (ou l\'équivalent), la déclaration écrite à la douane est obligatoire, à l\'entrée comme à la sortie. Sans déclaration : amende de la moitié de la somme.'],
          ['Le dirham', 'Tu ne peux sortir ou entrer que 2 000 dirhams maximum en billets marocains (règle 2026 de l\'Office des changes). Change le reste avant de repartir.'],
          ['Ta voiture : admission temporaire', 'Ta voiture immatriculée à l\'étranger entre sans droits pour 6 mois maximum par année (en une ou plusieurs fois). Remplis la déclaration D16 ter en ligne sur le site de la douane avant de partir.'],
          ['Ne dépasse pas les 6 mois', 'Le dépassement est puni d\'une amende (de 1 000 DH pour un mois jusqu\'à 10 000 DH au-delà de six mois) et on ne peut plus circuler avec la voiture.'],
          ['Assurance', 'Vérifie que ta carte verte couvre le Maroc. Sinon, il faut prendre une assurance frontière à l\'arrivée.'],
          ['Retour définitif', 'Pour un retour définitif, la franchise des effets personnels est de 40 000 dirhams (Marhaba 2026).']
        ],
        ar: [
          ['العملة الصعبة', 'يمكنك إدخال العملة الصعبة بحرية. فوق 100 000 درهم (أو ما يعادلها) يصبح التصريح الكتابي للجمارك إجبارياً عند الدخول والخروج. بدون تصريح: غرامة بنصف المبلغ.'],
          ['الدرهم', 'لا يمكنك إخراج أو إدخال أكثر من 2 000 درهم بالأوراق المغربية (قاعدة مكتب الصرف 2026). بدّل الباقي قبل الرجوع.'],
          ['سيارتك: القبول المؤقت', 'تدخل سيارتك المسجلة بالخارج بدون رسوم لمدة 6 أشهر كحد أقصى في السنة (مرة أو عدة مرات). املأ التصريح D16 ter على موقع الجمارك قبل السفر.'],
          ['لا تتجاوز 6 أشهر', 'التجاوز يعاقب بغرامة (من 1 000 درهم لشهر واحد حتى 10 000 درهم لأكثر من ستة أشهر) ولا يمكن السير بالسيارة.'],
          ['التأمين', 'تأكد أن البطاقة الخضراء تغطي المغرب، وإلا يجب أخذ تأمين حدودي عند الوصول.'],
          ['العودة النهائية', 'للعودة النهائية، الإعفاء على الأمتعة الشخصية 40 000 درهم (مرحبا 2026).']
        ]
      },
      links: [['Douane marocaine (ADII)', 'https://www.douane.gov.ma'], ['Office des changes', 'https://www.oc.gov.ma'], ['Consulats du Maroc', 'https://www.google.com/maps/search/consulat+du+Maroc']],
      ferries: [
        { r: 'Sète ⇄ Tanger Med', c: 'GNV · Baleària', d: { fr: '≈ 36 à 44 h', ar: '≈ 36 إلى 44 ساعة' } },
        { r: 'Sète ⇄ Nador', c: 'GNV', d: null },
        { r: 'Marseille ⇄ Tanger Med', c: 'La Méridionale', d: { fr: '≈ 40 à 45 h', ar: '≈ 40 إلى 45 ساعة' } },
        { r: 'Algésiras ⇄ Tanger Med', c: 'AML · Baleària · FRS · DFDS', d: { fr: '≈ 1 h à 1 h 30', ar: '≈ ساعة إلى ساعة ونصف' } },
        { r: 'Tarifa ⇄ Tanger Ville', c: 'FRS · Baleària · AML', d: { fr: '≈ 1 h', ar: '≈ ساعة' } },
        { r: 'Almería ⇄ Nador', c: 'Baleària · Trasmed · GNV', d: { fr: '≈ 6 à 8 h', ar: '≈ 6 إلى 8 ساعات' } },
        { r: 'Motril ⇄ Tanger Med / Al Hoceïma', c: 'Baleària · Trasmed', d: { fr: '≈ 6 à 8 h', ar: '≈ 6 إلى 8 ساعات' } },
        { r: 'Barcelone ⇄ Tanger Med', c: 'GNV · Grimaldi Lines', d: { fr: '≈ 24 à 32 h', ar: '≈ 24 إلى 32 ساعة' } }
      ],
      ports: [['Sète', 750], ['Marseille', 775], ['Algésiras (par l\'Espagne)', 1900], ['Almería (par l\'Espagne)', 1800]],
      emergency: [['19', { fr: 'Police (en ville)', ar: 'الشرطة (في المدن)' }], ['177', { fr: 'Gendarmerie royale (hors des villes)', ar: 'الدرك الملكي (خارج المدن)' }], ['15', { fr: 'Protection civile (pompiers, ambulance)', ar: 'الوقاية المدنية' }], ['141', { fr: 'SAMU', ar: 'الإسعاف SAMU' }], ['112', { fr: 'Urgences depuis un portable', ar: 'الطوارئ من الهاتف المحمول' }]],
      papers: { fr: ['Passeport marocain valide', 'Carte nationale (CNIE)', 'Carte consulaire', 'Titre de séjour ou pièce française'], ar: ['جواز سفر مغربي صالح', 'البطاقة الوطنية', 'البطاقة القنصلية', 'بطاقة الإقامة أو وثيقة فرنسية'] }
    }
  }
};
