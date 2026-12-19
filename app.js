/* Blady · بلادي — appli de préparation du retour au bled (Tunisie, Algérie, Maroc) */
(function () {
'use strict';
const D = window.BLADY_DATA;
const KEY = 'blady:v1';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- état ---------- */
const DEF_STATE = { cc: null, onb: false, lang: 'fr', dep: '', depT: '08:00', ret: '', mode: 'ferry', port: '', city: '', allow: 23,
  bags: [{ id: 'b1', n: '', kg: 0 }], done: {}, hidden: {}, custom: { papiers: [], valise: [], voiture: [] },
  gifts: [], budget: 0, rates: null, myRate: {}, convFrom: 'EUR', contacts: [] };
let S;
try { S = Object.assign({}, DEF_STATE, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = Object.assign({}, DEF_STATE); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const L = () => (S.lang === 'ar' ? 'ar' : 'fr');
const C = () => D.countries[S.cc] || null;

/* ---------- textes ---------- */
const T = {
  fr: {
    tagline: 'Prépare ton retour au bled', where: 'C\'est où ta prochaine destination ?', whereSub: 'Douane, papiers, ferry et monnaie s\'adaptent à ton pays.', go: 'C\'est parti',
    home: 'Accueil', bag: 'Valise', customs: 'Douane', trip: 'Trajet', settings: 'Réglages',
    days: 'jours', hours: 'heures', min: 'min', ready: 'prêts', prep: 'Préparatifs : {p} % terminés',
    left: 'Plus que {n} jours\navant le bled', left1: 'Plus qu\'un jour\navant le bled', today: 'C\'est le grand jour !\nBon voyage', there: 'Bon séjour\nau bled', noDate: 'Quand pars-tu\nau bled ?', setDate: 'Ajouter ma date de départ', depart: 'Départ', to: '→',
    yourTrip: 'Ton voyage', seeAll: 'Tout voir', papers: 'Papiers', suitcase: 'Valise', car: 'Voiture', gifts: 'Cadeaux', ferry: 'Ferry', plane: 'Avion',
    papersOf: '{a} sur {b} prêts', rulesOf: 'Règles du pays', next: 'Prochaine étape', allDone: 'Tout est prêt, il ne reste plus qu\'à partir !',
    conv: 'Convertisseur', convSub: 'Marche aussi hors connexion', numbers: 'Numéros utiles', numbersSub: 'Urgences, consulat, tes contacts',
    myBag: 'Ma valise', leftKg: 'Il te reste {k} kg', overKg: 'Attention : {k} kg de trop !', allowance: 'Franchise : {k} kg par bagage', bagN: 'Bagage {n}', addBag: 'Ajouter un bagage', kg: 'kg',
    addItem: 'Ajouter', addPh: 'Ajouter un élément…', okS: 'Prêt', todoS: 'À faire', remove: 'Supprimer', restore: 'Remettre les éléments supprimés',
    giftWho: 'Pour qui ?', giftWhat: 'Quel cadeau ?', giftEur: 'Prix (€)', giftKg: 'Poids (kg)', giftAdd: 'Ajouter le cadeau', giftTotal: 'Total : {e} · {k} kg', budget: 'Budget cadeaux (€)', budgetLeft: 'Il reste {e} sur ton budget', budgetOver: 'Tu dépasses ton budget de {e}', noGift: 'Ajoute la liste des cadeaux : pour qui, quoi, le prix et le poids. Tout est compté dans ta valise.', bought: 'acheté',
    customsT: 'Douane et argent', leaveFr: 'En quittant la France', arriving: 'En arrivant · {c}', officialLinks: 'Sites officiels', checkOfficial: 'Les règles changent souvent : vérifie toujours sur le site officiel avant de partir.',
    tripT: 'Mon trajet', ferries: 'Les ferries', roadTo: 'La route jusqu\'au port', roadKm: '≈ {k} km depuis Paris · environ {h} de route sans les pauses', mapsGo: 'Itinéraire vers le port', company: 'Compagnies', planeTips: 'En avion',
    planeT: ['Vérifie sur ton billet le poids autorisé en soute et en cabine.', 'Pèse tes valises la veille avec une balance de voyage.', 'Garde tes papiers, médicaments et chargeurs en cabine.'],
    ferryT: ['Réserve tôt : en été et pendant les fêtes, les traversées se remplissent vite et les prix montent.', 'Présente-toi au port à l\'heure limite écrite sur ton billet, pas plus tard.', 'Garde la carte grise et les passeports sur toi, pas dans la voiture.', 'Prends de l\'eau, à manger et une petite couverture pour la nuit à bord.'],
    convT: 'Convertisseur', rate: 'Taux : 1 € = {r} {c}', rateDate: 'Taux du {d}', rateMine: 'Ton taux perso', rateMineSub: 'Laisse vide pour le taux officiel.', rateNone: 'Pas encore de taux : connecte-toi une fois, ou mets ton taux perso ci-dessous.', refresh: 'Mettre à jour le taux', rateOk: 'Taux mis à jour', rateFail: 'Pas de connexion : on garde le dernier taux', parallel: 'Le marché parallèle donne beaucoup plus de dinars que la banque : mets ton taux perso si tu changes au marché.', quick: 'Repères rapides',
    numT: 'Numéros utiles', emerg: 'Urgences · {c}', call: 'Appeler', consulate: 'Trouver mon consulat', myContacts: 'Mes contacts', cName: 'Nom (famille, assurance…)', cNum: 'Numéro', cAdd: 'Ajouter le contact', noContact: 'Ajoute les numéros importants : famille au bled, assistance de ton assurance, location de voiture…',
    setT: 'Réglages', country: 'Pays', change: 'Changer', language: 'Langue', depDate: 'Date de départ', depTime: 'Heure de départ', retDate: 'Date de retour', modeL: 'Je voyage en', modeFerry: 'Voiture + ferry', modePlane: 'Avion', portL: 'Port de départ', cityL: 'Ma ville au bled', cityPh: 'Ex. : Djerba', allowL: 'Franchise bagage (kg)', allowS: 'Le poids autorisé par bagage, écrit sur ton billet.',
    share: 'Partager Blady', reset: 'Tout effacer', resetQ: 'Effacer toutes tes listes et réglages ?', about: 'À propos', aboutT: 'Blady fonctionne sans compte : tes listes restent sur ton téléphone. Les infos douane viennent des sites officiels et de la presse ; vérifie toujours avant de partir.', privacy: 'Confidentialité', saved: 'Enregistré', back: 'Retour', approx: 'approximatif',
    timeline: 'Ton calendrier', tl: [[90, 'Réserve ton bateau ou ton avion'], [60, 'Vérifie la date de validité des passeports de toute la famille'], [30, 'Assurance auto (carte verte) et assistance rapatriement'], [21, 'Fais tes démarches douane en ligne'], [14, 'Révision de la voiture et achat des cadeaux'], [7, 'Pèse les valises et prépare un peu de liquide'], [2, 'Imprime les billets et fais des photocopies des papiers'], [1, 'Charge le téléphone et dors bien !']],
    jm: 'J-{n}', onDate: 'le {d}',
    myTrip: 'Mon voyage', flightNo: 'Numéro de vol', flightPh: 'Ex. : TU 721', airport: 'Aéroport de départ', ferryCo: 'Compagnie de ferry', booking: 'Référence de réservation', bookingPh: 'Facultatif', noTrip: 'Ajoute ton numéro de vol ou ta compagnie de ferry pour suivre ton voyage en direct.', addTrip: 'Ajouter mon vol ou mon ferry',
    liveStatus: 'Statut, terminal et porte en direct', depBoard: 'Écran des départs de l\'aéroport', ferryInfo: 'Infos et horaires de la compagnie', flightTip: 'Le comptoir d\'enregistrement s\'affiche en général quelques heures avant le vol, et la porte d\'embarquement environ une heure avant. Vérifie la veille et le jour du départ.', ferryTip: 'En cas de changement, la compagnie prévient par SMS ou mail : vérifie que ton numéro et ton mail sont bons sur ta réservation.', checkReminder: 'Vérifie ton voyage aujourd\'hui',
    DEF: {
      tickets: 'Billets d\'avion ou de bateau', copies: 'Photocopies des papiers (et photos sur le téléphone)', assist: 'Assurance assistance et rapatriement', bank: 'Carte bancaire : prévenir la banque du voyage', ordo: 'Ordonnances et médicaments',
      permis: 'Permis de conduire', cg: 'Carte grise originale', verte: 'Carte verte de l\'assurance auto', procu: 'Procuration si la voiture n\'est pas à ton nom',
      on_TN: 'Smart Travel : passeport et carte grise en ligne', on_DZ_tpd: 'ALCES : TPD de la voiture en ligne', on_DZ_dev: 'Déclarer les devises si plus de 1 000 €', on_MA: 'Déclaration D16 ter de la voiture en ligne', on_TN_dev: 'Déclarer les devises si plus de 20 000 DT', on_MA_dev: 'Déclarer les devises si plus de 100 000 DH',
      v1: 'Vêtements légers', v2: 'Maillots de bain', v3: 'Sandales et claquettes', v4: 'Lunettes de soleil et chapeau', v5: 'Crème solaire', v6: 'Trousse de toilette', v7: 'Médicaments (fièvre, ventre, pansements)', v8: 'Chargeurs et batterie externe', v9: 'Tenue de fête (mariage, Aïd)', v10: 'Serviettes de plage', v11: 'Cadenas pour la valise', v12: 'Balance à bagages',
      c1: 'Révision : vidange, pneus, freins', c2: 'Roue de secours et cric', c3: 'Gilets jaunes et triangle', c4: 'Trousse de premiers secours', c5: 'Glacière et eau', c6: 'Badge ou carte pour les péages', c7: 'Clim vérifiée', c8: 'Chargeur de téléphone pour la voiture', c9: 'Étape réservée si la route est longue'
    }
  },
  ar: {
    tagline: 'حضّر رجوعك للبلاد', where: 'وجهتك القادمة؟', whereSub: 'الديوانة والأوراق والباخرة والعملة تتبدّل حسب بلادك.', go: 'يلا بينا',
    home: 'الرئيسية', bag: 'الحقيبة', customs: 'الديوانة', trip: 'الرحلة', settings: 'الإعدادات',
    days: 'يوم', hours: 'ساعة', min: 'دقيقة', ready: 'جاهز', prep: 'التحضيرات: {p}% مكتملة',
    left: 'باقي {n} يوم\nعلى البلاد', left1: 'باقي يوم واحد\nعلى البلاد', today: 'اليوم هو النهار الكبير!\nطريق السلامة', there: 'عطلة سعيدة\nفي البلاد', noDate: 'وقتاش مسافر\nللبلاد؟', setDate: 'أضف تاريخ السفر', depart: 'السفر', to: '←',
    yourTrip: 'رحلتك', seeAll: 'الكل', papers: 'الأوراق', suitcase: 'الحقيبة', car: 'السيارة', gifts: 'الهدايا', ferry: 'الباخرة', plane: 'الطائرة',
    papersOf: '{a} من {b} جاهزة', rulesOf: 'قوانين البلاد', next: 'الخطوة القادمة', allDone: 'كل شيء جاهز، باقي غير السفر!',
    conv: 'محوّل العملة', convSub: 'يخدم حتى بدون إنترنت', numbers: 'أرقام مفيدة', numbersSub: 'الطوارئ، القنصلية، أرقامك',
    myBag: 'حقيبتي', leftKg: 'باقيلك {k} كغ', overKg: 'انتبه: {k} كغ زايدة!', allowance: 'الوزن المسموح: {k} كغ لكل حقيبة', bagN: 'حقيبة {n}', addBag: 'أضف حقيبة', kg: 'كغ',
    addItem: 'أضف', addPh: 'أضف عنصراً…', okS: 'جاهز', todoS: 'باقي', remove: 'حذف', restore: 'إرجاع العناصر المحذوفة',
    giftWho: 'لمن؟', giftWhat: 'أي هدية؟', giftEur: 'الثمن (€)', giftKg: 'الوزن (كغ)', giftAdd: 'أضف الهدية', giftTotal: 'المجموع: {e} · {k} كغ', budget: 'ميزانية الهدايا (€)', budgetLeft: 'باقي {e} من الميزانية', budgetOver: 'تجاوزت الميزانية بـ {e}', noGift: 'أضف قائمة الهدايا: لمن، شنوة، الثمن والوزن. كل شيء يتحسب في حقيبتك.', bought: 'تشرات',
    customsT: 'الديوانة والمال', leaveFr: 'عند الخروج من فرنسا', arriving: 'عند الوصول · {c}', officialLinks: 'المواقع الرسمية', checkOfficial: 'القوانين تتبدّل كثيراً: تأكد دائماً من الموقع الرسمي قبل السفر.',
    tripT: 'رحلتي', ferries: 'البواخر', roadTo: 'الطريق إلى الميناء', roadKm: '≈ {k} كم من باريس · حوالي {h} سياقة بدون استراحات', mapsGo: 'الطريق إلى الميناء', company: 'الشركات', planeTips: 'بالطائرة',
    planeT: ['تأكد من الوزن المسموح في التذكرة للحقيبة والكابينة.', 'وزّن حقائبك ليلة السفر بميزان صغير.', 'خلّي الأوراق والدواء والشواحن معك في الكابينة.'],
    ferryT: ['احجز بكري: في الصيف والأعياد البواخر تتعبى بسرعة والأسعار تطلع.', 'كن في الميناء قبل الوقت المكتوب في التذكرة.', 'خلّي البطاقة الرمادية وجوازات السفر معك وليس في السيارة.', 'خذ الماء والماكلة وغطاء صغير لليل في الباخرة.'],
    convT: 'محوّل العملة', rate: 'السعر: 1 € = {r} {c}', rateDate: 'سعر يوم {d}', rateMine: 'سعرك الخاص', rateMineSub: 'اتركه فارغاً للسعر الرسمي.', rateNone: 'لا يوجد سعر بعد: اتصل بالإنترنت مرة، أو ضع سعرك الخاص تحت.', refresh: 'تحديث السعر', rateOk: 'تم تحديث السعر', rateFail: 'لا يوجد اتصال: نحتفظ بآخر سعر', parallel: 'السوق الموازية تعطي دنانير أكثر بكثير من البنك: ضع سعرك الخاص إذا كنت تصرف في السوق.', quick: 'أمثلة سريعة',
    numT: 'أرقام مفيدة', emerg: 'الطوارئ · {c}', call: 'اتصل', consulate: 'ابحث عن قنصليتي', myContacts: 'أرقامي', cName: 'الاسم (العائلة، التأمين…)', cNum: 'الرقم', cAdd: 'أضف الرقم', noContact: 'أضف الأرقام المهمة: العائلة في البلاد، مساعدة التأمين، كراء السيارة…',
    setT: 'الإعدادات', country: 'البلد', change: 'تغيير', language: 'اللغة', depDate: 'تاريخ السفر', depTime: 'ساعة السفر', retDate: 'تاريخ الرجوع', modeL: 'أسافر بـ', modeFerry: 'سيارة + باخرة', modePlane: 'طائرة', portL: 'ميناء الانطلاق', cityL: 'مدينتي في البلاد', cityPh: 'مثال: جربة', allowL: 'وزن الحقيبة المسموح (كغ)', allowS: 'الوزن المسموح لكل حقيبة، مكتوب في التذكرة.',
    share: 'شارك بلادي', reset: 'مسح الكل', resetQ: 'مسح كل القوائم والإعدادات؟', about: 'حول التطبيق', aboutT: 'بلادي يخدم بدون حساب: قوائمك تبقى في هاتفك. معلومات الديوانة من المواقع الرسمية والصحافة؛ تأكد دائماً قبل السفر.', privacy: 'الخصوصية', saved: 'تم الحفظ', back: 'رجوع', approx: 'تقريبي',
    timeline: 'رزنامتك', tl: [[90, 'احجز الباخرة أو الطائرة'], [60, 'تأكد من صلاحية جوازات سفر كل العائلة'], [30, 'تأمين السيارة (البطاقة الخضراء) وتأمين المساعدة'], [21, 'قم بإجراءات الديوانة على الإنترنت'], [14, 'صيانة السيارة وشراء الهدايا'], [7, 'وزّن الحقائب وحضّر شوية فلوس نقداً'], [2, 'اطبع التذاكر وصوّر نسخ من الأوراق'], [1, 'اشحن الهاتف ونام مليح!']],
    jm: 'ي-{n}', onDate: '{d}',
    myTrip: 'رحلتي', flightNo: 'رقم الرحلة', flightPh: 'مثال: TU 721', airport: 'مطار الانطلاق', ferryCo: 'شركة الباخرة', booking: 'مرجع الحجز', bookingPh: 'اختياري', noTrip: 'أضف رقم رحلتك أو شركة الباخرة لمتابعة سفرك مباشرة.', addTrip: 'أضف رحلتي',
    liveStatus: 'الحالة والمحطة والبوابة مباشرة', depBoard: 'شاشة المغادرة في المطار', ferryInfo: 'معلومات ومواعيد الشركة', flightTip: 'شباك التسجيل يظهر عادة قبل الرحلة ببضع ساعات، وبوابة الركوب قبل حوالي ساعة. تأكد ليلة السفر ويوم السفر.', ferryTip: 'في حال وجود تغيير، الشركة تعلمك بإرسالية أو بريد: تأكد أن رقمك وبريدك صحيحان في الحجز.', checkReminder: 'تأكد من رحلتك اليوم',
    DEF: {
      tickets: 'تذاكر الطائرة أو الباخرة', copies: 'نسخ من الأوراق (وصور في الهاتف)', assist: 'تأمين المساعدة والإعادة إلى الوطن', bank: 'البطاقة البنكية: أعلم البنك بالسفر', ordo: 'الوصفات الطبية والأدوية',
      permis: 'رخصة السياقة', cg: 'البطاقة الرمادية الأصلية', verte: 'البطاقة الخضراء لتأمين السيارة', procu: 'توكيل إذا السيارة ليست باسمك',
      on_TN: 'Smart Travel: جواز السفر والبطاقة الرمادية على الإنترنت', on_DZ_tpd: 'ALCES: سند المرور TPD للسيارة', on_DZ_dev: 'التصريح بالعملة إذا أكثر من 1 000 €', on_MA: 'التصريح D16 ter للسيارة على الإنترنت', on_TN_dev: 'التصريح بالعملة إذا أكثر من 20 000 د.ت', on_MA_dev: 'التصريح بالعملة إذا أكثر من 100 000 درهم',
      v1: 'ملابس خفيفة', v2: 'ملابس السباحة', v3: 'صنادل وشلاكة', v4: 'نظارات شمس وقبعة', v5: 'كريم واقي الشمس', v6: 'أدوات النظافة', v7: 'أدوية (حمى، بطن، ضمادات)', v8: 'الشواحن وبطارية خارجية', v9: 'لبسة الأفراح (عرس، عيد)', v10: 'مناشف البحر', v11: 'قفل للحقيبة', v12: 'ميزان الحقائب',
      c1: 'صيانة: زيت، عجلات، فرامل', c2: 'عجلة احتياطية ورافعة', c3: 'سترات صفراء ومثلث', c4: 'علبة إسعافات أولية', c5: 'ثلاجة صغيرة وماء', c6: 'بطاقة الطرق السيارة', c7: 'المكيف مراقب', c8: 'شاحن الهاتف للسيارة', c9: 'مكان مبيت محجوز إذا الطريق طويلة'
    }
  }
};
const t = (k, v) => { let s = (T[L()][k] != null ? T[L()][k] : T.fr[k]); if (typeof s === 'string' && v) s = s.replace(/\{(\w+)\}/g, (m, x) => v[x] != null ? v[x] : m); return s; };
const nf = (n, d = 0) => Number(n || 0).toLocaleString(L() === 'ar' ? 'ar-TN-u-nu-latn' : 'fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = n => nf(n, Number(n) % 1 ? 2 : 0) + ' €';
const fdate = (d, opt) => d.toLocaleDateString(L() === 'ar' ? 'ar-TN-u-nu-latn' : 'fr-FR', opt || { day: 'numeric', month: 'long' });

/* ---------- icônes ---------- */
const I = {
  home: '<path d="M3 11l9-7 9 7v9H3z"/>', bag: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3M4 12h16"/>', shield: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
  ship: '<path d="M3 17h18l-2 3H5zM6 17l1-6h10l1 6M12 4v7M12 4l5 3"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  doc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>', back: '<path d="M15 6l-6 6 6 6"/>', chev: '<path d="M9 6l6 6-6 6"/>', down: '<path d="M6 9l6 6 6-6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="M5 12l5 5 9-10"/>', phone: '<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.5c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"/>',
  swap: '<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/>', link: '<path d="M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>', plane: '<path d="M10.5 13.5L3 11l1.5-1.5 8 1 4-4c1-1 2.5-1 3 0s0 2-1 3l-4 4 1 8L14 23l-2.5-7.5-3 3V21l-1.5 1-1-3-3-1 1-1.5h2.5z"/>'
};
const ic = (n, s = 22, c = 'currentColor', w = 2, cls = '') => `<svg aria-hidden="true" class="${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
const DECO = '<svg class="deco" aria-hidden="true" viewBox="0 0 390 230" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#F7F3EC" stroke-width="1.5"><path d="M0 170 Q 97 140 195 170 T 390 170"/><path d="M0 190 Q 97 160 195 190 T 390 190"/><path d="M0 210 Q 97 180 195 210 T 390 210"/><circle cx="318" cy="60" r="34"/><circle cx="318" cy="60" r="52"/></g></svg>';

/* ---------- listes ---------- */
function defItems(list) {
  const cc = S.cc, car = S.mode === 'ferry', c = C();
  if (list === 'papiers') {
    const a = (c ? c.papers[L()].map((x, i) => ({ id: 'cp' + i, label: x })) : []);
    const k = ['tickets', 'copies', 'assist', 'bank', 'ordo'];
    if (car) k.push('permis', 'cg', 'verte', 'procu');
    if (cc === 'TN') { k.push('on_TN_dev'); if (car) k.push('on_TN'); }
    if (cc === 'DZ') { k.push('on_DZ_dev'); if (car) k.push('on_DZ_tpd'); }
    if (cc === 'MA') { k.push('on_MA_dev'); if (car) k.push('on_MA'); }
    return a.concat(k.map(x => ({ id: x, label: T[L()].DEF[x] })));
  }
  if (list === 'valise') return ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10', 'v11', 'v12'].map(x => ({ id: x, label: T[L()].DEF[x] }));
  if (list === 'voiture') return car ? ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'].map(x => ({ id: x, label: T[L()].DEF[x] })) : [];
  return [];
}
function items(list) {
  const h = S.hidden[list] || {};
  const base = defItems(list).filter(x => !h[x.id]).map(x => ({ id: list + ':' + x.id, label: x.label }));
  const cu = (S.custom[list] || []).map(x => ({ id: list + ':c' + x.id, label: x.t, custom: x.id }));
  return base.concat(cu).map(x => Object.assign(x, { done: !!S.done[x.id] }));
}
function progress() {
  const all = ['papiers', 'valise', 'voiture'].flatMap(items);
  const d = all.filter(x => x.done).length;
  return { d, n: all.length, p: all.length ? Math.round(d * 100 / all.length) : 0 };
}

/* ---------- dates ---------- */
const depDate = () => { if (!S.dep) return null; const [y, m, d] = S.dep.split('-').map(Number); const [hh, mm] = (S.depT || '08:00').split(':').map(Number); return new Date(y, m - 1, d, hh || 0, mm || 0); };
const retDate = () => { if (!S.ret) return null; const [y, m, d] = S.ret.split('-').map(Number); return new Date(y, m - 1, d, 23, 59); };
const dayDiff = (a, b) => Math.round((new Date(a.getFullYear(), a.getMonth(), a.getDate()) - new Date(b.getFullYear(), b.getMonth(), b.getDate())) / 864e5);

/* ---------- taux ---------- */
function rateFor(cc) {
  const c = D.countries[cc]; if (!c) return null;
  const mine = parseFloat(String(S.myRate[cc] || '').replace(',', '.'));
  if (mine > 0) return { r: mine, mine: true };
  if (S.rates && S.rates.r && S.rates.r[c.cur]) return { r: S.rates.r[c.cur], ts: S.rates.ts };
  return null;
}
async function fetchRates(manual) {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/EUR', { cache: 'no-store' });
    const j = await res.json();
    if (j && j.result === 'success' && j.rates) {
      S.rates = { ts: (j.time_last_update_unix || Date.now() / 1000) * 1000, r: { TND: j.rates.TND, DZD: j.rates.DZD, MAD: j.rates.MAD } };
      save(); if (manual) toast(t('rateOk')); if (route().p === 'argent' || route().p === '') render();
      return true;
    }
  } catch (e) {}
  if (manual) toast(t('rateFail'));
  return false;
}

/* ---------- utilitaires ---------- */
let toastT;
function toast(m) { const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2200); }
function route() { const h = (location.hash || '#/').replace(/^#\/?/, ''); const [p, q] = h.split('/'); return { p: p || '', q: q || '' }; }
const go = h => { location.hash = h; };
function head(title, backTo) { return `<div class="pagehead"><a class="back" href="${backTo || '#/'}" aria-label="${esc(t('back'))}">${ic('back', 20, 'currentColor', 2.2)}</a><h1 class="h">${esc(title)}</h1></div>`; }
function applyLang() { document.documentElement.lang = L(); document.documentElement.dir = L() === 'ar' ? 'rtl' : 'ltr'; }
const FLAGS = {
  TN: '<svg viewBox="-60 -40 120 80" preserveAspectRatio="xMidYMid slice" fill="#e70013"><path d="M-60-40H60v80H-60z"/><circle fill="#fff" r="20"/><circle r="15"/><circle fill="#fff" cx="4" r="12"/><path d="M-5 0l16.281-5.29L1.22 8.56V-8.56L11.28 5.29z"/></svg>',
  DZ: '<svg viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice"><path fill="#fff" d="M0 0h900v600H0z"/><path fill="#063" d="M0 0h450v600H0z"/><path fill="#d21034" d="M579.903811 225a150 150 0 1 0 0 150 120 120 0 1 1 0-150M585.676275 300 450 255.916106 533.852549 371.329239v-142.658277L450 344.083894z"/></svg>',
  MA: w => `<svg viewBox="0 0 90000 60000" preserveAspectRatio="xMidYMid slice"><path fill="#c1272d" d="m0 0h90000v60000H0z"/><path fill="none" stroke="#006233" stroke-width="${w}" d="m45000 17308 7460 22960-19531-14190h24142L37540 40268z"/></svg>`
};
const flag = (cc, big) => `<span class="flag${big ? ' big' : ''}" aria-hidden="true">${cc === 'MA' ? FLAGS.MA(big ? 1426 : 2800) : FLAGS[cc]}</span>`;

/* ---------- écrans ---------- */
function vOnboard() {
  const cc = S.cc || 'TN';
  $('#nav').hidden = true;
  return `<div class="onb">${DECO.replace('viewBox="0 0 390 230"', 'viewBox="0 0 390 844"')}
  <div class="logo" style="position:relative"><b style="font-size:30px">blady</b><span style="font-size:17px">بلادي</span></div>
  <h1 class="h" style="margin:40px 0 8px;font-size:32px;line-height:1.15;position:relative">${esc(t('where'))}</h1>
  <p style="margin:0 0 26px;font-size:15px;color:var(--mint);line-height:1.5;position:relative">${esc(t('whereSub'))}</p>
  <div class="stack" style="position:relative" role="group" aria-label="${esc(t('country'))}">
  ${['TN', 'DZ', 'MA'].map(k => { const c = D.countries[k]; const on = k === cc; return `<button type="button" class="pick" data-pick="${k}" aria-pressed="${on}">${flag(k, true)}<span class="grow"><b style="display:block;font-size:17px">${esc(c.name[L()])}</b><small>${esc(c.name[L() === 'ar' ? 'fr' : 'ar'])} · ${esc(c.curName[L()])}</small></span><span class="rad">${on ? ic('check', 14, '#fff', 3) : ''}</span></button>`; }).join('')}
  </div>
  <div class="lang" style="margin-top:22px;position:relative" role="group" aria-label="${esc(t('language'))}"><button type="button" data-lang="fr" aria-pressed="${L() === 'fr'}">Français</button><button type="button" data-lang="ar" aria-pressed="${L() === 'ar'}" style="font-family:'Noto Kufi Arabic',sans-serif">العربية</button></div>
  <button type="button" class="btn peach block" id="startBtn" style="margin-top:auto;position:relative">${esc(t('go'))} ${ic('chev', 20, 'currentColor', 2.4, 'chev')}</button>
  </div>`;
}


const AIRPORTS = ['Paris-Charles de Gaulle', 'Paris-Orly', 'Beauvais', 'Lyon', 'Marseille', 'Nice', 'Toulouse', 'Bordeaux', 'Nantes', 'Lille', 'Montpellier', 'Mulhouse (Bâle-Mulhouse)', 'Strasbourg', 'Rennes', 'Bruxelles', 'Genève'];
const FERRY_CO = { 'CTN': 'https://www.ctn.com.tn', 'Corsica Linea': 'https://www.corsicalinea.com', 'GNV': 'https://www.gnv.it', 'Grimaldi Lines': 'https://www.grimaldi-lines.com', 'Algérie Ferries': 'https://www.algerieferries.dz', 'La Méridionale': 'https://www.lameridionale.fr', 'Baleària': 'https://www.balearia.com', 'AML (Africa Morocco Link)': 'https://www.aml.ma', 'FRS': 'https://www.frs.es', 'Trasmed': 'https://www.trasmed.com' };
const fno = () => String(S.flight || '').toUpperCase().replace(/\s+/g, '');
const hasTrip = () => S.mode === 'avion' ? !!fno() : !!S.ferryCo;
function tripLinks() {
  if (S.mode === 'avion') {
    const f = fno(); const d = depDate();
    const q = encodeURIComponent(`${f} vol statut${d ? ' ' + d.toLocaleDateString('fr-FR') : ''}`);
    const out = [[t('liveStatus'), 'https://www.google.com/search?q=' + q, 'plane']];
    if (S.airport) out.push([t('depBoard') + ' · ' + S.airport, 'https://www.google.com/search?q=' + encodeURIComponent('départs en direct aéroport ' + S.airport), 'globe']);
    return out;
  }
  return S.ferryCo && FERRY_CO[S.ferryCo] ? [[t('ferryInfo') + ' · ' + S.ferryCo, FERRY_CO[S.ferryCo], 'ship']] : [];
}
function tripCard(full) {
  const dd = depDate(), now = new Date();
  if (!hasTrip()) return full ? '' : `<a class="row" href="#/trajet" style="margin-top:12px"><span class="badge">${ic(S.mode === 'avion' ? 'plane' : 'ship', 20, '#0B4F5C')}</span><span class="grow"><b style="font-size:14px">${esc(t('addTrip'))}</b><span class="small" style="display:block">${esc(t('noTrip'))}</span></span>${ic('chev', 18, '#5A6E72', 2.2, 'chev')}</a>`;
  const soon = dd && dayDiff(dd, now) >= 0 && dayDiff(dd, now) <= 1;
  const title = S.mode === 'avion' ? fno().replace(/^([A-Z0-9]{2})(\d)/, '$1 $2') : S.ferryCo;
  const sub = [S.mode === 'avion' ? S.airport : (S.port || ''), dd ? fdate(dd, { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + S.depT : '', S.booking ? '#' + S.booking : ''].filter(Boolean).join(' · ');
  return `<div class="card" style="margin-top:12px;${soon ? 'border-color:#E0663A' : ''}">
    <div style="display:flex;align-items:center;gap:12px"><span class="badge" style="background:var(--teal)">${ic(S.mode === 'avion' ? 'plane' : 'ship', 20, '#F2B48C')}</span><span class="grow"><span class="small">${esc(t('myTrip'))}</span><b class="h" style="display:block;font-size:20px" dir="ltr">${esc(title)}</b></span>${full ? '' : `<a href="#/trajet" class="small" style="font-weight:600">${esc(t('change'))}</a>`}</div>
    ${sub ? `<p class="small" style="margin:8px 0 0">${esc(sub)}</p>` : ''}
    ${soon ? `<p style="margin:8px 0 0;font-size:13px;font-weight:700;color:var(--coral)">${esc(t('checkReminder'))}</p>` : ''}
    <div class="links">${tripLinks().map(([n, u, i]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${ic(i, 18)}<span class="grow">${esc(n)}</span>${ic('chev', 16, '#5A6E72', 2.2, 'chev')}</a>`).join('')}</div>
    <p class="small" style="margin:10px 0 0;line-height:1.5">${esc(S.mode === 'avion' ? t('flightTip') : t('ferryTip'))}</p></div>`;
}

function vHome() {
  const c = C(), dd = depDate(), now = new Date(), pr = progress(), rd = retDate();
  let title = t('noDate'), sub = '';
  if (dd) {
    const n = dayDiff(dd, now);
    if (n > 1) title = t('left', { n }); else if (n === 1) title = t('left1'); else if (n === 0) title = t('today'); else title = (rd && rd >= now) ? t('there') : t('noDate');
    sub = `${t('depart')} ${S.port || 'Paris'} ${t('to')} ${S.city || c.name[L()]} · ${fdate(dd)}`;
  }
  const pap = items('papiers'), papD = pap.filter(x => x.done).length;
  const kg = S.bags.reduce((a, b) => a + (Number(b.kg) || 0), 0), gkg = S.gifts.reduce((a, g) => a + (Number(g.kg) || 0), 0);
  const rf = rateFor(S.cc);
  const nextTl = dd ? t('timeline') && T[L()].tl.map(([o, x]) => ({ o, x, d: new Date(dd.getFullYear(), dd.getMonth(), dd.getDate() - o) })).find(e => dayDiff(e.d, now) >= 0) : null;
  return `<div class="hero">${DECO}
    <div class="top"><div class="logo"><b>blady</b><span>بلادي</span></div>
    <a class="chip" href="#/pays" aria-label="${esc(t('country'))} : ${esc(c.name[L()])}">${flag(S.cc)}${esc(c.name[L()])}${ic('down', 14, 'currentColor', 2.4)}</a></div>
    ${sub ? `<p class="hsub">${esc(sub)}</p>` : '<p class="hsub">' + esc(t('tagline')) + '</p>'}
    <h1 class="htitle h" style="white-space:pre-line">${esc(title)}</h1>
  </div>
  <div class="cdcard">
    ${dd && dd > now ? `<div class="cdgrid" id="cd"></div>` : `<a class="btn block" href="#/reglages/date" style="text-decoration:none">${ic('plus', 20, '#fff', 2.4)}${esc(t('setDate'))}</a>`}
    <div class="bar"><i style="width:${pr.p}%"></i></div>
    <p class="small" style="margin:10px 0 0">${esc(t('prep', { p: pr.p }))} · ${pr.d}/${pr.n}</p>
  </div>
  <div class="wrap">
    ${nextTl ? `<a class="row" href="#/calendrier" style="margin-top:16px"><span class="badge" style="background:#FBE7DA;color:var(--coral)">${esc(t('jm', { n: nextTl.o }))}</span><span class="grow"><b style="font-size:14px">${esc(t('next'))}</b><span class="small" style="display:block">${esc(nextTl.x)}</span></span>${ic('chev', 18, '#5A6E72', 2.2, 'chev')}</a>` : ''}
    ${tripCard(false)}
    <div class="sec"><h2 class="h">${esc(t('yourTrip'))}</h2><a href="#/valise" style="font-size:13px;font-weight:600;text-decoration:none">${esc(t('seeAll'))}</a></div>
    <div class="grid2">
      <a class="tile dark" href="#/valise/valise">${ic('bag', 26, '#F2B48C')}<span><b>${esc(t('suitcase'))}</b><span>${nf(kg + gkg, 1)} / ${nf(S.allow * S.bags.length)} ${esc(t('kg'))}</span></span></a>
      <a class="tile" href="#/valise/papiers">${ic('doc', 26, '#0B4F5C')}<span><b>${esc(t('papers'))}</b><span>${esc(t('papersOf', { a: papD, b: pap.length }))}</span></span></a>
      <a class="tile" href="#/douane">${ic('shield', 26, '#0B4F5C')}<span><b>${esc(t('customs'))}</b><span>${esc(t('rulesOf'))}</span></span></a>
      <a class="tile peach" href="#/trajet">${ic(S.mode === 'ferry' ? 'ship' : 'plane', 26, '#10262B')}<span><b>${esc(S.mode === 'ferry' ? t('ferry') : t('plane'))}</b><span>${esc(S.mode === 'ferry' ? (S.ferryCo || S.port || c.ports[0][0]) : (fno() || '—'))}</span></span></a>
    </div>
    <div class="stack" style="margin-top:12px">
      <a class="row" href="#/argent"><span class="badge">${esc(c.curShort[L()])}</span><span class="grow"><b style="font-size:14px">${rf ? `100 € ≈ ${nf(rf.r * 100, 0)} ${esc(c.curShort[L()])}` : esc(t('conv'))}</b><span class="small" style="display:block">${esc(t('convSub'))}</span></span>${ic('chev', 18, '#5A6E72', 2.2, 'chev')}</a>
      <a class="row" href="#/valise/cadeaux"><span class="badge">${ic('gift', 20, '#0B4F5C')}</span><span class="grow"><b style="font-size:14px">${esc(t('gifts'))}</b><span class="small" style="display:block">${S.gifts.length ? esc(t('giftTotal', { e: eur(S.gifts.reduce((a, g) => a + (Number(g.eur) || 0), 0)), k: nf(gkg, 1) })) : '—'}</span></span>${ic('chev', 18, '#5A6E72', 2.2, 'chev')}</a>
      <a class="row" href="#/numeros"><span class="badge">${ic('phone', 20, '#0B4F5C')}</span><span class="grow"><b style="font-size:14px">${esc(t('numbers'))}</b><span class="small" style="display:block">${esc(t('numbersSub'))}</span></span>${ic('chev', 18, '#5A6E72', 2.2, 'chev')}</a>
    </div>
  </div>`;
}
function tickCd() {
  const el = $('#cd'); const dd = depDate(); if (!el || !dd) return;
  let ms = Math.max(0, dd - new Date()); const d = Math.floor(ms / 864e5); ms -= d * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5; const m = Math.floor(ms / 6e4);
  const pr = progress(); const pad = n => String(n).padStart(2, '0');
  el.innerHTML = `<div><b>${d}</b><span>${esc(t('days'))}</span></div><div><b>${pad(h)}</b><span>${esc(t('hours'))}</span></div><div><b>${pad(m)}</b><span>${esc(t('min'))}</span></div><div><b class="c">${pr.d}/${pr.n}</b><span>${esc(t('ready'))}</span></div>`;
}

function listHtml(list) {
  const its = items(list); const h = S.hidden[list] || {};
  return `<div class="list">${its.map(x => `<div class="item${x.done ? ' done' : ''}"><label><input type="checkbox" data-chk="${esc(x.id)}" ${x.done ? 'checked' : ''}><span class="txt">${esc(x.label)}</span></label><span class="st ${x.done ? 'ok' : 'todo'}">${esc(x.done ? t('okS') : t('todoS'))}</span><button type="button" class="del" data-del="${esc(x.id)}" aria-label="${esc(t('remove'))} : ${esc(x.label)}">${ic('x', 16)}</button></div>`).join('')}</div>
  <form class="add" data-add="${list}"><label class="sr" for="add-${list}">${esc(t('addPh'))}</label><input type="text" id="add-${list}" placeholder="${esc(t('addPh'))}" maxlength="80" autocomplete="off"><button class="btn coral" type="submit">${ic('plus', 18, '#fff', 2.4)}${esc(t('addItem'))}</button></form>
  ${Object.keys(h).length ? `<button type="button" class="btn ghost" data-restore="${list}" style="margin-top:10px;width:100%">${esc(t('restore'))}</button>` : ''}`;
}
function vValise(tab) {
  const tabs = ['papiers', 'valise'].concat(S.mode === 'ferry' ? ['voiture'] : []).concat(['cadeaux']);
  if (!tabs.includes(tab)) tab = 'papiers';
  const lab = { papiers: t('papers'), valise: t('suitcase'), voiture: t('car'), cadeaux: t('gifts') };
  let body = '';
  if (tab === 'valise') {
    const tot = S.bags.reduce((a, b) => a + (Number(b.kg) || 0), 0) + S.gifts.reduce((a, g) => a + (Number(g.kg) || 0), 0), max = S.allow * S.bags.length, left = max - tot, pct = Math.min(100, max ? tot * 100 / max : 0);
    body = `<div class="weight"><div class="ring" style="background:conic-gradient(${left < 0 ? '#E0663A' : '#F2B48C'} 0 ${pct}%,rgba(247,243,236,.18) ${pct}% 100%)"><div><b>${nf(tot, 1)}</b><span>${esc(t('kg'))}</span></div></div><div><b style="font-size:16px">${esc(left >= 0 ? t('leftKg', { k: nf(left, 1) }) : t('overKg', { k: nf(-left, 1) }))}</b><p style="margin:4px 0 0;font-size:13px;color:var(--mint);line-height:1.4">${esc(t('allowance', { k: S.allow }))}</p></div></div>
    <div class="card" style="margin-top:12px">${S.bags.map((b, i) => `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><label for="bag-${b.id}" class="grow" style="font-weight:600;font-size:14px">${esc(t('bagN', { n: i + 1 }))}</label><input type="number" inputmode="decimal" min="0" step="0.1" id="bag-${b.id}" data-bag="${b.id}" value="${b.kg || ''}" placeholder="0" style="width:110px;text-align:center"><span class="small">${esc(t('kg'))}</span>${S.bags.length > 1 ? `<button type="button" class="del" data-delbag="${b.id}" aria-label="${esc(t('remove'))}">${ic('x', 16)}</button>` : ''}</div>`).join('')}
    <button type="button" class="btn ghost" id="addBag" style="width:100%">${ic('plus', 18)}${esc(t('addBag'))}</button></div>
    <div style="margin-top:12px">${listHtml('valise')}</div>`;
  } else if (tab === 'cadeaux') {
    const te = S.gifts.reduce((a, g) => a + (Number(g.eur) || 0), 0), tk = S.gifts.reduce((a, g) => a + (Number(g.kg) || 0), 0), bl = (Number(S.budget) || 0) - te;
    body = `<div class="weight" style="flex-direction:column;align-items:stretch;gap:10px"><b class="money" style="font-size:22px">${esc(t('giftTotal', { e: eur(te), k: nf(tk, 1) }))}</b>${S.budget ? `<span style="font-size:13px;color:${bl < 0 ? '#F2B48C' : 'var(--mint)'}">${esc(bl >= 0 ? t('budgetLeft', { e: eur(bl) }) : t('budgetOver', { e: eur(-bl) }))}</span>` : ''}
    <label style="font-size:13px;color:var(--mint)">${esc(t('budget'))}<input type="number" inputmode="decimal" min="0" id="budget" value="${S.budget || ''}" placeholder="0" style="margin-top:6px;background:rgba(247,243,236,.1);border-color:rgba(247,243,236,.25);color:#fff"></label></div>
    ${S.gifts.length ? `<div class="list" style="margin-top:12px">${S.gifts.map(g => `<div class="item${g.done ? ' done' : ''}"><label><input type="checkbox" data-gchk="${g.id}" ${g.done ? 'checked' : ''} aria-label="${esc(t('bought'))}"><span class="grow"><span class="txt" style="display:block;font-weight:600">${esc(g.what)}</span><span class="small">${esc(g.who)}${g.eur ? ' · ' + eur(g.eur) : ''}${g.kg ? ' · ' + nf(g.kg, 1) + ' ' + esc(t('kg')) : ''}</span></span></label><button type="button" class="del" data-gdel="${g.id}" aria-label="${esc(t('remove'))} : ${esc(g.what)}">${ic('x', 16)}</button></div>`).join('')}</div>` : `<div class="note blue" style="margin-top:12px">${ic('gift', 22, '#0B4F5C')}<span>${esc(t('noGift'))}</span></div>`}
    <form class="card stack" id="giftForm" style="margin-top:12px"><div class="gift"><label class="field">${esc(t('giftWho'))}<input type="text" name="who" maxlength="40" required></label><label class="field">${esc(t('giftWhat'))}<input type="text" name="what" maxlength="60" required></label><label class="field">${esc(t('giftEur'))}<input type="number" name="eur" inputmode="decimal" min="0" step="0.01"></label><label class="field">${esc(t('giftKg'))}<input type="number" name="kg" inputmode="decimal" min="0" step="0.1"></label></div><button class="btn coral" type="submit">${ic('plus', 18, '#fff', 2.4)}${esc(t('giftAdd'))}</button></form>`;
  } else {
    body = listHtml(tab);
  }
  return head(t('myBag'), '#/') + `<div class="wrap"><div class="tabs" role="tablist">${tabs.map(k => `<button type="button" role="tab" aria-selected="${k === tab}" data-tab="${k}">${esc(lab[k])}</button>`).join('')}</div>${body}</div>`;
}

function accs(arr) { return arr.map(([h, p], i) => `<details class="acc"${i === 0 ? ' open' : ''}><summary><span class="dot"></span><span>${esc(h)}</span>${ic('chev', 18, '#5A6E72', 2.2, 'chev')}</summary><p>${esc(p)}</p></details>`).join(''); }
function vDouane() {
  const c = C();
  return head(t('customsT'), '#/') + `<div class="wrap">
  <div class="note" style="margin-top:14px">${ic('info', 22, '#B4502A')}<span>${esc(t('checkOfficial'))} <b>${esc(D.checked[L()])}</b>.</span></div>
  <div class="sec"><h2 class="h">${flag(S.cc)} ${esc(t('arriving', { c: c.name[L()] }))}</h2></div>${accs(c.customs[L()])}
  <div class="sec"><h2 class="h">${esc(t('leaveFr'))}</h2></div>${accs(D.france[L()])}
  <div class="sec"><h2 class="h">${esc(t('officialLinks'))}</h2></div>
  <div class="links">${c.links.concat(D.france.links).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${ic('link', 18)}<span class="grow">${esc(n)}</span>${ic('chev', 16, '#5A6E72', 2.2, 'chev')}</a>`).join('')}</div></div>`;
}

function vTrajet() {
  const c = C();
  const port = S.port || c.ports[0][0]; const pk = (c.ports.find(p => p[0] === port) || c.ports[0])[1];
  const hrs = pk / 95; const hh = Math.floor(hrs), mm = Math.round((hrs - hh) * 60 / 5) * 5;
  const htxt = L() === 'ar' ? `${hh} س ${mm ? mm + ' د' : ''}` : `${hh} h ${mm ? String(mm).padStart(2, '0') : ''}`;
  const mapQ = encodeURIComponent('Port de ' + port.replace(/ \(.*\)/, ''));
  return head(t('tripT'), '#/') + `<div class="wrap">
  <div class="seg" style="margin-top:14px" role="group" aria-label="${esc(t('modeL'))}"><button type="button" data-mode="ferry" aria-pressed="${S.mode === 'ferry'}">${esc(t('modeFerry'))}</button><button type="button" data-mode="avion" aria-pressed="${S.mode === 'avion'}">${esc(t('modePlane'))}</button></div>
  <div class="sec"><h2 class="h">${esc(t('myTrip'))}</h2></div>
  <div class="card stack">${S.mode === 'avion' ? `<label class="field">${esc(t('flightNo'))}<input type="text" data-set="flight" value="${esc(S.flight || '')}" placeholder="${esc(t('flightPh'))}" maxlength="10" autocapitalize="characters" dir="ltr"></label>
  <label class="field">${esc(t('airport'))}<select data-set="airport"><option value="">—</option>${AIRPORTS.map(x => `<option ${x === S.airport ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>` : `<label class="field">${esc(t('ferryCo'))}<select data-set="ferryCo"><option value="">—</option>${Object.keys(FERRY_CO).map(x => `<option ${x === S.ferryCo ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`}
  <label class="field">${esc(t('booking'))}<input type="text" data-set="booking" value="${esc(S.booking || '')}" placeholder="${esc(t('bookingPh'))}" maxlength="20" dir="ltr"></label>
  <a class="btn ghost" href="#/reglages/date" style="text-decoration:none;white-space:normal;text-align:center;padding:10px 14px">${esc(t('depDate'))} : ${depDate() ? esc(fdate(depDate(), { day: 'numeric', month: 'long', year: 'numeric' })) + ' · ' + esc(S.depT) : '—'}</a></div>
  ${tripCard(true)}
  ${S.mode === 'ferry' ? `
  <div class="sec"><h2 class="h">${esc(t('roadTo'))}</h2></div>
  <div class="card stack"><label class="field">${esc(t('portL'))}<select id="portSel">${c.ports.map(p => `<option ${p[0] === port ? 'selected' : ''}>${esc(p[0])}</option>`).join('')}</select></label>
  <p class="small" style="margin:0">${esc(t('roadKm', { k: nf(pk), h: htxt }))}</p>
  <a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=${mapQ}" target="_blank" rel="noopener" style="text-decoration:none">${ic('globe', 18, '#fff')}${esc(t('mapsGo'))}</a></div>
  <div class="sec"><h2 class="h">${esc(t('ferries'))} · ${esc(c.name[L()])}</h2></div>
  <div class="card" style="padding:4px 16px">${c.ferries.map(f => `<div class="ferry"><b dir="ltr" style="text-align:start">${esc(f.r)}</b><span class="small">${esc(t('company'))} : ${esc(f.c)}${f.d ? ' · ' + esc(f.d[L()]) : ''}</span></div>`).join('')}</div>
  <div class="stack" style="margin-top:12px">${T[L()].ferryT.map(x => `<div class="note blue">${ic('info', 20, '#0B4F5C')}<span>${esc(x)}</span></div>`).join('')}</div>` : `
  <div class="sec"><h2 class="h">${esc(t('planeTips'))}</h2></div>
  <div class="stack">${T[L()].planeT.map(x => `<div class="note blue">${ic('plane', 20, '#0B4F5C')}<span>${esc(x)}</span></div>`).join('')}</div>
  <div class="card stack" style="margin-top:12px"><label class="field">${esc(t('allowL'))}<input type="number" id="allowIn" min="1" max="50" value="${S.allow}"><small>${esc(t('allowS'))}</small></label></div>`}
  </div>`;
}

function vArgent() {
  const c = C(), rf = rateFor(S.cc), cur = c.curShort[L()];
  const fromEur = S.convFrom === 'EUR';
  const ex = [20, 50, 100, 200, 500];
  return head(t('convT'), '#/') + `<div class="wrap">
  <div class="conv" style="margin-top:14px">
    <label for="cvA">${esc(fromEur ? 'Euro (€)' : c.curName[L()] + ' (' + cur + ')')}</label><input type="number" inputmode="decimal" id="cvA" value="100" min="0">
    <button type="button" class="swap" id="cvSwap" aria-label="⇄">${ic('swap', 22, '#10262B', 2.2)}</button>
    <label for="cvB">${esc(fromEur ? c.curName[L()] + ' (' + cur + ')' : 'Euro (€)')}</label><input type="text" id="cvB" readonly tabindex="-1">
    <p style="margin:12px 0 0;font-size:13px;color:var(--mint)" id="cvRate">${rf ? esc(t('rate', { r: nf(rf.r, rf.r < 10 ? 4 : 2), c: cur })) + (rf.mine ? ' · ' + esc(t('rateMine')) : rf.ts ? ' · ' + esc(t('rateDate', { d: fdate(new Date(rf.ts), { day: 'numeric', month: 'short', year: 'numeric' }) })) : '') : esc(t('rateNone'))}</p>
  </div>
  ${rf ? `<div class="sec"><h2 class="h">${esc(t('quick'))}</h2></div><div class="card" style="padding:4px 16px">${ex.map(e => `<div class="item"><span class="grow money">${eur(e)}</span><span class="money" style="color:var(--teal)">${nf(e * rf.r, 0)} ${esc(cur)}</span></div>`).join('')}</div>` : ''}
  <div class="card stack" style="margin-top:12px"><label class="field">${esc(t('rateMine'))} (1 € = ? ${esc(cur)})<input type="number" inputmode="decimal" id="myRate" min="0" step="0.0001" value="${esc(S.myRate[S.cc] || '')}"><small>${esc(t('rateMineSub'))}</small></label>
  <button type="button" class="btn ghost" id="refreshRate">${esc(t('refresh'))}</button></div>
  ${c.parallel ? `<div class="note" style="margin-top:12px">${ic('info', 22, '#B4502A')}<span>${esc(t('parallel'))}</span></div>` : ''}
  <p class="small" style="margin:14px 0 0" dir="ltr">open.er-api.com</p></div>`;
}

function vNumeros() {
  const c = C();
  return head(t('numT'), '#/') + `<div class="wrap">
  <div class="sec"><h2 class="h">${esc(t('emerg', { c: c.name[L()] }))}</h2></div>
  <div class="card" style="padding:4px 16px">${c.emergency.map(([n, l]) => `<a class="tel" href="tel:${n}"><span class="num" dir="ltr">${n}</span><span class="grow"><b style="font-size:15px">${esc(l[L()])}</b><span class="small" style="display:block">${esc(t('call'))}</span></span>${ic('phone', 20, '#0B4F5C')}</a>`).join('')}</div>
  <div class="links">${c.links.filter(l => /maps/.test(l[1])).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${ic('globe', 18)}<span class="grow">${esc(t('consulate'))}</span>${ic('chev', 16, '#5A6E72', 2.2, 'chev')}</a>`).join('')}</div>
  <div class="sec"><h2 class="h">${esc(t('myContacts'))}</h2></div>
  ${S.contacts.length ? `<div class="card" style="padding:4px 16px">${S.contacts.map(x => `<div class="tel"><a href="tel:${esc(x.num.replace(/[^\d+]/g, ''))}" class="grow" style="display:flex;align-items:center;gap:14px;text-decoration:none;color:inherit;min-height:52px"><span class="badge">${ic('phone', 18, '#0B4F5C')}</span><span class="grow"><b style="font-size:15px">${esc(x.name)}</b><span class="small" style="display:block" dir="ltr">${esc(x.num)}</span></span></a><button type="button" class="del" data-cdel="${x.id}" aria-label="${esc(t('remove'))} : ${esc(x.name)}">${ic('x', 16)}</button></div>`).join('')}</div>` : `<div class="note blue">${ic('phone', 20, '#0B4F5C')}<span>${esc(t('noContact'))}</span></div>`}
  <form class="card stack" id="contactForm" style="margin-top:12px"><label class="field">${esc(t('cName'))}<input type="text" name="name" maxlength="40" required></label><label class="field">${esc(t('cNum'))}<input type="tel" name="num" maxlength="25" required dir="ltr" style="width:100%;min-height:48px;border:1px solid var(--line);border-radius:14px;padding:0 14px;font:inherit;font-size:16px"></label><button class="btn coral" type="submit">${ic('plus', 18, '#fff', 2.4)}${esc(t('cAdd'))}</button></form>
  </div>`;
}

function vCalendrier() {
  const dd = depDate(), now = new Date();
  if (!dd) { go('#/reglages/date'); return ''; }
  const ev = T[L()].tl.map(([o, x]) => ({ o, x, d: new Date(dd.getFullYear(), dd.getMonth(), dd.getDate() - o) }));
  const nextI = ev.findIndex(e => dayDiff(e.d, now) >= 0);
  return head(t('timeline'), '#/') + `<div class="wrap"><div class="card" style="margin-top:14px"><div class="tl">${ev.map((e, i) => `<div class="tli${i === nextI ? ' now' : i < nextI || nextI < 0 ? ' past' : ''}"><b>${esc(t('jm', { n: e.o }))} · ${esc(fdate(e.d, { weekday: 'short', day: 'numeric', month: 'short' }))}</b><p>${esc(e.x)}</p></div>`).join('')}<div class="tli${nextI < 0 ? ' now' : ''}"><b>${esc(fdate(dd, { weekday: 'long', day: 'numeric', month: 'long' }))}</b><p>${esc(t('today').replace('\n', ' '))}</p></div></div></div></div>`;
}

function vReglages(q) {
  const c = C();
  return head(t('setT'), '#/') + `<div class="wrap stack" style="margin-top:14px">
  <div class="card stack">
    <div style="display:flex;align-items:center;gap:12px">${flag(S.cc, true)}<span class="grow"><span class="small">${esc(t('country'))}</span><b style="display:block;font-size:17px">${esc(c.name[L()])}</b></span><a class="btn ghost" href="#/pays" style="text-decoration:none">${esc(t('change'))}</a></div>
    <div class="field">${esc(t('language'))}<div class="seg" role="group"><button type="button" data-lang="fr" aria-pressed="${L() === 'fr'}">Français</button><button type="button" data-lang="ar" aria-pressed="${L() === 'ar'}">العربية</button></div></div>
  </div>
  <div class="card stack" id="date">
    <label class="field">${esc(t('depDate'))}<input type="date" data-set="dep" value="${esc(S.dep)}"></label>
    <label class="field">${esc(t('depTime'))}<input type="time" data-set="depT" value="${esc(S.depT)}"></label>
    <label class="field">${esc(t('retDate'))}<input type="date" data-set="ret" value="${esc(S.ret)}"></label>
    <div class="field">${esc(t('modeL'))}<div class="seg" role="group"><button type="button" data-mode="ferry" aria-pressed="${S.mode === 'ferry'}">${esc(t('modeFerry'))}</button><button type="button" data-mode="avion" aria-pressed="${S.mode === 'avion'}">${esc(t('modePlane'))}</button></div></div>
    ${S.mode === 'ferry' ? `<label class="field">${esc(t('portL'))}<select data-set="port">${c.ports.map(p => `<option ${p[0] === (S.port || c.ports[0][0]) ? 'selected' : ''}>${esc(p[0])}</option>`).join('')}</select></label>` : ''}
    <label class="field">${esc(t('cityL'))}<input type="text" data-set="city" list="cities" value="${esc(S.city)}" placeholder="${esc(t('cityPh'))}" maxlength="40"><datalist id="cities">${c.cities.map(x => `<option value="${esc(x)}">`).join('')}</datalist></label>
    <label class="field">${esc(t('allowL'))}<input type="number" data-set="allow" min="1" max="50" value="${S.allow}"><small>${esc(t('allowS'))}</small></label>
  </div>
  <a class="row" href="#/calendrier"><span class="badge">J</span><span class="grow"><b style="font-size:14px">${esc(t('timeline'))}</b></span>${ic('chev', 18, '#5A6E72', 2.2, 'chev')}</a>
  <button type="button" class="row" id="shareBtn"><span class="badge">${ic('share', 18, '#0B4F5C')}</span><span class="grow"><b style="font-size:14px">${esc(t('share'))}</b></span></button>
  <div class="card"><b>${esc(t('about'))}</b><p class="small" style="line-height:1.55;margin:6px 0 10px">${esc(t('aboutT'))}</p><a href="/privacy.html" style="font-size:14px;font-weight:600">${esc(t('privacy'))}</a></div>
  <button type="button" class="btn ghost" id="resetBtn" style="color:var(--coral)">${esc(t('reset'))}</button>
  <p class="small" style="text-align:center;margin:4px 0 0">Blady · بلادي — T&amp;Co</p>
  </div>`;
}

/* ---------- rendu ---------- */
const NAV = [['', 'home', 'home'], ['valise', 'bag', 'bag'], ['douane', 'shield', 'customs'], ['trajet', 'ship', 'trip'], ['reglages', 'gear', 'settings']];
let cdTimer;
function render() {
  applyLang();
  const r = route(); const main = $('#main'); const nav = $('#nav');
  clearInterval(cdTimer);
  if (!S.cc || !S.onb || r.p === 'pays') { main.innerHTML = vOnboard(); return; }
  nav.hidden = false;
  let html = '';
  switch (r.p) {
    case 'valise': html = vValise(r.q); break;
    case 'douane': html = vDouane(); break;
    case 'trajet': html = vTrajet(); break;
    case 'argent': html = vArgent(); break;
    case 'numeros': html = vNumeros(); break;
    case 'calendrier': html = vCalendrier(); break;
    case 'reglages': html = vReglages(r.q); break;
    default: html = vHome();
  }
  main.innerHTML = html;
  const cur = ['argent', 'numeros', 'calendrier'].includes(r.p) ? '' : r.p;
  nav.innerHTML = NAV.map(([h, i, k]) => `<a href="#/${h}" ${cur === h ? 'aria-current="page"' : ''}>${ic(i, 22)}<span>${esc(t(k))}</span></a>`).join('');
  if (r.p === '') { tickCd(); cdTimer = setInterval(tickCd, 15000); }
  if (r.p === 'argent') convCalc();
  if (r.p === 'reglages' && r.q === 'date') { const el = $('#date'); if (el) { el.scrollIntoView({ block: 'start' }); const i = el.querySelector('input'); i && i.focus({ preventScroll: true }); } }
}
function convCalc() {
  const a = $('#cvA'), b = $('#cvB'); if (!a) return; const rf = rateFor(S.cc); const v = parseFloat(String(a.value).replace(',', '.')) || 0;
  if (!rf) { b.value = '—'; return; }
  const res = S.convFrom === 'EUR' ? v * rf.r : v / rf.r;
  b.value = nf(res, res < 100 ? 2 : 0) + (S.convFrom === 'EUR' ? ' ' + C().curShort[L()] : ' €');
}

/* ---------- événements ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-tab]'); if (!b) return;
  const d = b.dataset;
  if (d.pick) { if (S.cc && S.cc !== d.pick) { S.city = ''; S.port = ''; } S.cc = d.pick; save(); render(); return; }
  if (b.id === 'startBtn') { if (!S.cc) S.cc = 'TN'; S.onb = true; const c = C(); if (!c.ports.find(p => p[0] === S.port)) S.port = ''; save(); go('#/'); render(); return; }
  if (d.lang) { S.lang = d.lang; save(); render(); return; }
  if (d.tab) { go('#/valise/' + d.tab); return; }
  if (d.del) { const [list, id] = d.del.split(':'); if (id[0] === 'c' && /^c\d+$/.test(id) && (S.custom[list] || []).some(x => 'c' + x.id === id)) S.custom[list] = S.custom[list].filter(x => 'c' + x.id !== id); else { S.hidden[list] = S.hidden[list] || {}; S.hidden[list][id] = 1; } delete S.done[d.del]; save(); render(); return; }
  if (d.restore) { S.hidden[d.restore] = {}; save(); render(); return; }
  if (b.id === 'addBag') { S.bags.push({ id: 'b' + Date.now(), kg: 0 }); save(); render(); return; }
  if (d.delbag) { S.bags = S.bags.filter(x => x.id !== d.delbag); save(); render(); return; }
  if (d.gdel) { S.gifts = S.gifts.filter(g => String(g.id) !== d.gdel); save(); render(); return; }
  if (d.cdel) { S.contacts = S.contacts.filter(g => String(g.id) !== d.cdel); save(); render(); return; }
  if (d.mode) { S.mode = d.mode; save(); render(); return; }
  if (b.id === 'cvSwap') { S.convFrom = S.convFrom === 'EUR' ? 'LOC' : 'EUR'; save(); const v = $('#cvA').value; render(); $('#cvA').value = v; convCalc(); return; }
  if (b.id === 'refreshRate') { fetchRates(true); return; }
  if (b.id === 'shareBtn') { const data = { title: 'Blady · بلادي', text: t('tagline'), url: location.origin }; if (navigator.share) navigator.share(data).catch(() => {}); else { navigator.clipboard && navigator.clipboard.writeText(location.origin); toast(location.origin); } return; }
  if (b.id === 'resetBtn') { if (confirm(t('resetQ'))) { const lang = S.lang; S = Object.assign({}, DEF_STATE, { lang, bags: [{ id: 'b1', kg: 0 }], done: {}, hidden: {}, custom: { papiers: [], valise: [], voiture: [] }, gifts: [], myRate: {}, contacts: [] }); save(); go('#/pays'); render(); } return; }
});
document.addEventListener('change', e => {
  const el = e.target, d = el.dataset;
  if (d.chk) { if (el.checked) S.done[d.chk] = 1; else delete S.done[d.chk]; save(); render(); const n = document.querySelector(`[data-chk="${CSS.escape(d.chk)}"]`); n && n.focus(); return; }
  if (d.gchk) { const g = S.gifts.find(x => String(x.id) === d.gchk); if (g) g.done = el.checked; save(); render(); return; }
  if (d.bag) { const bg = S.bags.find(x => x.id === d.bag); if (bg) bg.kg = Math.max(0, parseFloat(String(el.value).replace(',', '.')) || 0); save(); render(); return; }
  if (el.id === 'budget') { S.budget = Math.max(0, parseFloat(el.value) || 0); save(); render(); return; }
  if (el.id === 'portSel') { S.port = el.value; save(); render(); return; }
  if (el.id === 'allowIn') { S.allow = Math.min(50, Math.max(1, parseInt(el.value) || 23)); save(); toast(t('saved')); return; }
  if (el.id === 'myRate') { S.myRate[S.cc] = el.value; save(); render(); return; }
  if (d.set) { let v = el.value; if (d.set === 'allow') v = Math.min(50, Math.max(1, parseInt(v) || 23)); if (d.set === 'city') v = v.trim(); S[d.set] = v; save(); toast(t('saved')); if (['port', 'allow', 'flight', 'airport', 'ferryCo', 'booking'].includes(d.set)) render(); return; }
});
document.addEventListener('input', e => { if (e.target.id === 'cvA') convCalc(); });
document.addEventListener('submit', e => {
  const f = e.target; e.preventDefault();
  if (f.dataset.add) { const inp = f.querySelector('input'); const v = inp.value.trim(); if (!v) return; const list = f.dataset.add; S.custom[list] = S.custom[list] || []; S.custom[list].push({ id: Date.now(), t: v }); save(); render(); const n = $('#add-' + list); n && n.focus(); return; }
  if (f.id === 'giftForm') { const fd = new FormData(f); const who = String(fd.get('who') || '').trim(), what = String(fd.get('what') || '').trim(); if (!who || !what) return; S.gifts.push({ id: Date.now(), who, what, eur: Math.max(0, parseFloat(fd.get('eur')) || 0), kg: Math.max(0, parseFloat(fd.get('kg')) || 0), done: false }); save(); render(); return; }
  if (f.id === 'contactForm') { const fd = new FormData(f); const name = String(fd.get('name') || '').trim(), num = String(fd.get('num') || '').trim(); if (!name || !num) return; S.contacts.push({ id: Date.now(), name, num }); save(); render(); return; }
});
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && route().p === '') tickCd(); });

render();
const stale = !S.rates || (Date.now() - S.rates.ts > 12 * 36e5);
if (stale && navigator.onLine !== false) fetchRates(false);
})();
