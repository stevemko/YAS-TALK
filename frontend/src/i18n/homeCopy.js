import { useLanguage } from '../context/LanguageContext';

// Text for the new landing sections. English is the base; any key a language does not
// have falls back to English, so a missing translation never leaves a blank.

const en = {
  nav: { plans: 'Plans', events: 'Events', donate: 'Donate', login: 'Log in', signup: 'Create account', logout: 'Log out' },
  hero: {
    badge: 'Early access opens soon',
    plans: 'See plans',
    support: 'Support our mission',
    trust: ['Every launch language', 'Voice, text & camera', 'Real-time translation'],
  },
  plans: {
    title: 'Two plans. One app.',
    subtitle: 'Start free, upgrade to Premium when you need unlimited translation. Pay here with IntaSend — M-Pesa, card or bank.',
    cta: 'Get Premium',
    ctaFree: 'Start free',
    compare: 'Compare plans',
    per: 'No card needed',
    note: 'Premium is $4.99 a month, charged in Kenyan shillings through IntaSend. Cancel anytime in the app.',
  },
  gallery: {
    title: 'Inside the app',
    subtitle: 'Real screens from YasTalk: your conversations, status, profile and plan.',
    shots: ['Messages & groups', 'Status & updates', 'Profile & settings', 'Plans & preferences'],
  },
  events: {
    title: 'Events and meetups',
    subtitle: 'Webinars, workshops and launches. Come and talk with us.',
    all: 'See all events',
    emptyTitle: 'No events scheduled right now',
    emptyBody: 'We announce new events here first. Join the waitlist and we will email you.',
    emptyCta: 'Join the waitlist',
    details: 'Details',
  },
  donate: {
    title: 'Help every conversation find its language',
    body: 'Big translation tools still stumble on Lingala and Swahili. Your gift pays for native-speaker reviewers, servers and the next languages we add.',
    cta: 'Give now',
    pick: 'Choose an amount',
    ways: 'M-Pesa or bank transfer',
  },
  footer: {
    product: 'Product', support: 'Support', legal: 'Legal',
    app: 'The app', plans: 'Plans', events: 'Events', donate: 'Donate',
    contact: 'Contact', guidelines: 'Guidelines', privacy: 'Privacy', terms: 'Terms', refund: 'Refund & Cancellation',
    secure: 'Pay with M-Pesa, card or crypto',
  },
};

const overrides = {
  am: {
    nav: { plans: 'እቅዶች', events: 'ዝግጅቶች', donate: 'ይደግፉ', login: 'ግባ', signup: 'መለያ ይክፈቱ', logout: 'ውጣ' },
    hero: { badge: 'ቀደምት መዳረሻ በቅርቡ ይከፈታል', plans: 'እቅዶችን ይመልከቱ', support: 'ተልዕኮአችንን ይደግፉ', trust: ['ሁሉም የስራ ቋንቋዎች', 'ድምፅ፣ ጽሑፍ እና ካሜራ', 'የቅጽበት ትርጉም'] },
    plans: { title: 'ሁለት እቅዶች። አንድ መተግበሪያ።', subtitle: 'በነጻ ይጀምሩ፣ ያልተገደበ ትርጉም ሲፈልጉ ወደ ፕሪሚየም ያሳድጉ። እዚህ IntaSend በኩል ይክፈሉ — M-Pesa፣ ካርድ ወይም ባንክ።', cta: 'ፕሪሚየም ይውሰዱ', ctaFree: 'በነጻ ይጀምሩ', compare: 'እቅዶችን ያወዳድሩ', per: 'ካርድ አያስፈልግም', note: 'ፕሪሚየም በወር $4.99 ነው፣ በIntaSend በኬንያ ሺሊንግ ይከፈላል። በማንኛውም ጊዜ በመተግበሪያው ውስጥ ማቋረጥ ይችላሉ።' },
    gallery: { title: 'በመተግበሪያው ውስጥ', subtitle: 'ከYasTalk እውነተኛ ማያ ገጾች — ውይይቶችዎ፣ ሁኔታ፣ መገለጫ እና እቅድዎ።', shots: ['መልዕክቶች እና ቡድኖች', 'ሁኔታ እና ዝመናዎች', 'መገለጫ እና ቅንብሮች', 'እቅዶች እና ምርጫዎች'] },
    events: { title: 'ዝግጅቶች እና ስብሰባዎች', subtitle: 'ዌቢናሮች፣ ወርክሾፖች እና ምረቃዎች። ይምጡ እና ከእኛ ጋር ይነጋገሩ።', all: 'ሁሉንም ዝግጅቶች ይመልከቱ', emptyTitle: 'አሁን የታቀደ ዝግጅት የለም', emptyBody: 'አዳዲስ ዝግጅቶችን መጀመሪያ እዚህ እናስታውቃለን። ወደ ዝርዝሩ ይቀላቀሉ ኢሜይል እንልካለን።', emptyCta: 'ወደ ዝርዝሩ ይቀላቀሉ', details: 'ዝርዝሮች' },
    donate: { title: 'እያንዳንዱ ንግግር ቋንቋውን እንዲያገኝ ይርዱ', body: 'ትላልቅ የትርጉም መሣሪያዎች አሁንም በሊንጋላ እና ስዋሂሊ ይዘበታበታሉ። ስጦታዎ ለአገር ተወላጅ ገምጋሚዎች፣ ሰርቨሮች እና ቀጣዮቹ ቋንቋዎች ይከፍላል።', cta: 'አሁን ይስጡ', pick: 'መጠን ይምረጡ', ways: 'M-Pesa ወይም የባንክ ዝውውር' },
    footer: { product: 'ምርት', support: 'ድጋፍ', legal: 'ሕጋዊ', app: 'መተግበሪያው', plans: 'እቅዶች', events: 'ዝግጅቶች', donate: 'ይደግፉ', contact: 'አግኙን', privacy: 'ግላዊነት', terms: 'ውሎች', secure: 'በM-Pesa፣ ካርድ ወይም ክሪፕቶ ይክፈሉ' },
  },
  ar: {
    nav: { plans: 'الخطط', events: 'الفعاليات', donate: 'تبرّع', login: 'تسجيل الدخول', signup: 'إنشاء حساب', logout: 'تسجيل الخروج' },
    hero: { badge: 'الوصول المبكر يبدأ قريباً', plans: 'عرض الخطط', support: 'ادعم رسالتنا', trust: ['كل لغات الإطلاق', 'صوت ونص وكاميرا', 'ترجمة فورية'] },
    plans: { title: 'خطتان. تطبيق واحد.', subtitle: 'ابدأ مجاناً، وارتقِ إلى Premium عندما تحتاج ترجمة غير محدودة. ادفع هنا عبر IntaSend — M-Pesa أو بطاقة أو تحويل بنكي.', cta: 'احصل على Premium', ctaFree: 'ابدأ مجاناً', compare: 'قارن الخطتين', per: 'بدون بطاقة', note: 'تبلغ تكلفة Premium 4.99 دولاراً شهرياً، وتُحصَّل بالشلن الكيني عبر IntaSend. يمكنك الإلغاء في أي وقت من التطبيق.' },
    gallery: { title: 'داخل التطبيق', subtitle: 'شاشات حقيقية من YasTalk — محادثاتك وحالتك وملفك وخطتك.', shots: ['الرسائل والمجموعات', 'الحالة والتحديثات', 'الملف الشخصي والإعدادات', 'الخطط والتفضيلات'] },
    events: { title: 'الفعاليات واللقاءات', subtitle: 'ندوات إلكترونية وورش عمل وإطلاقات. تعال وتحدث معنا.', all: 'عرض كل الفعاليات', emptyTitle: 'لا توجد فعاليات مجدولة حالياً', emptyBody: 'نعلن عن الفعاليات الجديدة هنا أولاً. انضم إلى قائمة الانتظار وسنراسلك.', emptyCta: 'انضم إلى القائمة', details: 'التفاصيل' },
    donate: { title: 'ساعد كل محادثة على إيجاد لغتها', body: 'أدوات الترجمة الكبرى لا تزال تتعثر في اللينغالا والسواحيلية. تبرعك يموّل مراجعين من أهل اللغة وخوادم واللغات التي سنضيفها.', cta: 'تبرّع الآن', pick: 'اختر مبلغاً', ways: 'M-Pesa أو تحويل بنكي' },
    footer: { product: 'المنتج', support: 'الدعم', legal: 'قانوني', app: 'التطبيق', plans: 'الخطط', events: 'الفعاليات', donate: 'تبرّع', contact: 'اتصل بنا', privacy: 'الخصوصية', terms: 'الشروط', secure: 'ادفع عبر M-Pesa أو بطاقة أو عملات رقمية' },
  },
  fr: {
    nav: { plans: 'Formules', events: 'Événements', donate: 'Faire un don', login: 'Connexion', signup: 'Créer un compte', logout: 'Déconnexion' },
    hero: { badge: 'Accès anticipé bientôt ouvert', plans: 'Voir les formules', support: 'Soutenir notre mission', trust: ['Toutes les langues de lancement', 'Voix, texte et caméra', 'Traduction en temps réel'] },
    plans: { title: 'Deux formules. Une seule app.', subtitle: "Commencez gratuitement, passez à Premium quand vous avez besoin d'une traduction illimitée. Payez ici avec IntaSend — M-Pesa, carte ou banque.", cta: 'Passer à Premium', ctaFree: 'Commencer gratuitement', compare: 'Comparer les formules', per: 'Sans carte', note: "Premium coûte 4,99 $ par mois, facturé en shillings kényans via IntaSend. Annulable à tout moment dans l'app." },
    gallery: { title: "Dans l'app", subtitle: 'De vrais écrans de YasTalk : vos conversations, votre statut, votre profil et votre formule.', shots: ['Messages et groupes', 'Statut et actualités', 'Profil et réglages', 'Formules et préférences'] },
    events: { title: 'Événements et rencontres', subtitle: 'Webinaires, ateliers et lancements. Venez échanger avec nous.', all: 'Voir tous les événements', emptyTitle: 'Aucun événement prévu pour le moment', emptyBody: "Nous annonçons les nouveaux événements ici en premier. Rejoignez la liste d'attente et nous vous écrirons.", emptyCta: "Rejoindre la liste", details: 'Détails' },
    donate: { title: 'Aidez chaque conversation à trouver sa langue', body: 'Les grands outils de traduction trébuchent encore sur le lingala et le swahili. Votre don finance des relecteurs locuteurs natifs, des serveurs et les prochaines langues.', cta: 'Faire un don', pick: 'Choisissez un montant', ways: 'M-Pesa ou virement bancaire' },
    footer: { product: 'Produit', support: 'Soutien', legal: 'Légal', app: "L'application", plans: 'Formules', events: 'Événements', donate: 'Faire un don', contact: 'Contact', privacy: 'Confidentialité', terms: 'Conditions', secure: 'Payez par M-Pesa, carte ou crypto' },
  },
  ha: {
    nav: { plans: 'Tsare-tsare', events: 'Abubuwan da suka faru', donate: 'Ba da gudummawa', login: 'Shiga', signup: 'Ƙirƙiri asusu', logout: 'Fita' },
    hero: { badge: 'Damar farko tana buɗewa nan ba da jimawa ba', plans: 'Duba tsare-tsare', support: 'Tallafa wa manufarmu', trust: ['Duk harsunan ƙaddamarwa', 'Murya, rubutu da kyamara', 'Fassara ta lokaci ɗaya'] },
    plans: { title: 'Tsare-tsare biyu. Manhaja ɗaya.', subtitle: 'Fara kyauta, haɓaka zuwa Premium lokacin da kake buƙatar fassara marar iyaka. Biya a nan da IntaSend — M-Pesa, kati ko banki.', cta: 'Sami Premium', ctaFree: 'Fara kyauta', compare: 'Kwatanta tsare-tsaren biyu', per: 'Ba kati', note: 'Premium kuɗi $4.99 ne a wata, ana cajewa cikin shilling ɗin Kenya ta IntaSend. Kana iya sokewa a kowane lokaci a cikin manhajar.' },
    gallery: { title: 'Cikin manhajar', subtitle: 'Ingantattun fuskoki daga YasTalk — tattaunawarka, halinka, bayanan martabarka da tsarinka.', shots: ['Saƙonni da ƙungiyoyi', 'Hali da sabuntawa', 'Bayanan martaba da saituna', 'Tsare-tsare da zaɓuɓɓuka'] },
    events: { title: 'Abubuwa da tarurruka', subtitle: 'Yanar gizo, bita da ƙaddamarwa. Zo mu yi magana.', all: 'Duba duk abubuwan', emptyTitle: 'Babu wani abu da aka tsara a yanzu', emptyBody: 'Muna sanar da sababbin abubuwa a nan da farko. Shiga jerin jira mu aika maka imel.', emptyCta: 'Shiga jerin jira', details: 'Cikakkun bayanai' },
    donate: { title: 'Taimaka wa kowace tattaunawa ta sami harshenta', body: 'Manyan kayan aikin fassara har yanzu suna tuntuɓe a Lingala da Swahili. Gudummawarka tana biyan masu bitar harshe na asali, sabar da harsunan da za mu ƙara.', cta: 'Ba da gudummawa yanzu', pick: 'Zaɓi adadi', ways: 'M-Pesa ko canjin banki' },
    footer: { product: 'Samfur', support: 'Taimako', legal: 'Doka', app: 'Manhajar', plans: 'Tsare-tsare', events: 'Abubuwa', donate: 'Ba da gudummawa', contact: 'Tuntuɓe mu', privacy: 'Keɓantawa', terms: 'Sharuɗɗa', secure: 'Biya da M-Pesa, kati ko crypto' },
  },
  ln: {
    nav: { plans: 'Mikano', events: 'Mikita', donate: 'Kopesa', login: 'Kokota', signup: 'Kofungola compte', logout: 'Kobima' },
    hero: { badge: 'Bokoki ya liboso ekofungwama kala te', plans: 'Talá mikano', support: 'Sunga mission na biso', trust: ['Minoko nyonso ya kobanda', 'Mongongo, makomi mpe kamera', 'Kobongola na tango moko'] },
    plans: { title: 'Mikano mibale. Application moko.', subtitle: 'Bandá mpamba, kitá na Premium tango ozali na mposa ya bobongoli oyo ekoki kotikala te. Futa awa na IntaSend — M-Pesa, carte to banki.', cta: 'Zwá Premium', ctaFree: 'Bandá mpamba', compare: 'Kokokanisa mikano mibale', per: 'Carte te', note: 'Premium ezali $4.99 na sanza, ebimisami na shilling ya Kenya na IntaSend. Okoki kotika yango tango nyonso na application.' },
    gallery: { title: 'Na kati ya application', subtitle: 'Bavue ya soló ya YasTalk — masoló na yo, etat, profil mpe mokano na yo.', shots: ['Nsango mpe bagroupe', 'Etat mpe mbongwana', 'Profil mpe mindɛ́nɛ́', 'Mikano mpe mapɔnɔmi'] },
    events: { title: 'Mikita mpe bokutani', subtitle: 'Bawebinare, ateliers mpe kobimisa. Yaka tosolola.', all: 'Talá mikita nyonso', emptyTitle: 'Mokita moko te ebongisami lelo', emptyBody: 'Tobimisaka mikita ya sika awa liboso. Kota na liste mpe tokotindela yo email.', emptyCta: 'Kokoma na liste', details: 'Mabongisi' },
    donate: { title: 'Sunga lisolo nyonso ezwa lokota na yango', body: 'Bisaleli ya monene ya botongoli ezali kutu kotambola malamu te na Lingala mpe Kiswahili. Likabo na yo efutaka batali ya minoko ya mboka, ba serveur mpe minoko oyo ekoya.', cta: 'Pesa sikoyo', pick: 'Pona motuya', ways: 'M-Pesa to bank' },
    footer: { product: 'Eloko', support: 'Lisalisi', legal: 'Mibeko', app: 'Application', plans: 'Mikano', events: 'Mikita', donate: 'Kopesa', contact: 'Kokutana', privacy: 'Nkití', terms: 'Mibeko', secure: 'Futa na M-Pesa, carte to crypto' },
  },
  pt: {
    nav: { plans: 'Planos', events: 'Eventos', donate: 'Doar', login: 'Entrar', signup: 'Criar conta', logout: 'Sair' },
    hero: { badge: 'O acesso antecipado abre em breve', plans: 'Ver planos', support: 'Apoiar a nossa missão', trust: ['Todos os idiomas de lançamento', 'Voz, texto e câmara', 'Tradução em tempo real'] },
    plans: { title: 'Dois planos. Uma aplicação.', subtitle: 'Comece grátis e passe a Premium quando precisar de tradução ilimitada. Pague aqui com IntaSend — M-Pesa, cartão ou banco.', cta: 'Obter Premium', ctaFree: 'Começar grátis', compare: 'Comparar planos', per: 'Sem cartão', note: 'O Premium custa 4,99 $ por mês, cobrados em xelins quenianos via IntaSend. Pode cancelar a qualquer momento na aplicação.' },
    gallery: { title: 'Dentro da aplicação', subtitle: 'Ecrãs reais do YasTalk: as suas conversas, estado, perfil e plano.', shots: ['Mensagens e grupos', 'Estado e novidades', 'Perfil e definições', 'Planos e preferências'] },
    events: { title: 'Eventos e encontros', subtitle: 'Webinars, workshops e lançamentos. Venha falar connosco.', all: 'Ver todos os eventos', emptyTitle: 'Nenhum evento agendado neste momento', emptyBody: 'Anunciamos aqui primeiro os novos eventos. Entre na lista de espera e enviamos-lhe um email.', emptyCta: 'Entrar na lista', details: 'Detalhes' },
    donate: { title: 'Ajude cada conversa a encontrar o seu idioma', body: 'As grandes ferramentas de tradução ainda tropeçam no lingala e no suaíli. O seu donativo paga revisores nativos, servidores e os próximos idiomas.', cta: 'Doar agora', pick: 'Escolha um valor', ways: 'M-Pesa ou transferência bancária' },
    footer: { product: 'Produto', support: 'Apoio', legal: 'Legal', app: 'A aplicação', plans: 'Planos', events: 'Eventos', donate: 'Doar', contact: 'Contacto', privacy: 'Privacidade', terms: 'Termos', secure: 'Pague com M-Pesa, cartão ou cripto' },
  },
  es: {
    nav: { plans: 'Planes', events: 'Eventos', donate: 'Donar', login: 'Iniciar sesión', signup: 'Crear cuenta', logout: 'Salir' },
    hero: { badge: 'El acceso anticipado abre pronto', plans: 'Ver planes', support: 'Apoya nuestra misión', trust: ['Todos los idiomas de lanzamiento', 'Voz, texto y cámara', 'Traducción en tiempo real'] },
    plans: { title: 'Dos planes. Una app.', subtitle: 'Empieza gratis y pasa a Premium cuando necesites traducción ilimitada. Paga aquí con IntaSend: M-Pesa, tarjeta o banco.', cta: 'Obtener Premium', ctaFree: 'Empezar gratis', compare: 'Comparar planes', per: 'Sin tarjeta', note: 'Premium cuesta 4,99 $ al mes, cobrados en chelines kenianos mediante IntaSend. Puedes cancelar cuando quieras en la app.' },
    gallery: { title: 'Dentro de la app', subtitle: 'Pantallas reales de YasTalk: tus conversaciones, estado, perfil y plan.', shots: ['Mensajes y grupos', 'Estado y novedades', 'Perfil y ajustes', 'Planes y preferencias'] },
    events: { title: 'Eventos y encuentros', subtitle: 'Webinars, talleres y lanzamientos. Ven a hablar con nosotros.', all: 'Ver todos los eventos', emptyTitle: 'No hay eventos programados ahora', emptyBody: 'Anunciamos aquí primero los nuevos eventos. Únete a la lista y te enviaremos un correo.', emptyCta: 'Únete a la lista', details: 'Detalles' },
    donate: { title: 'Ayuda a que cada conversación encuentre su idioma', body: 'Las grandes herramientas de traducción todavía tropiezan con el lingala y el suajili. Tu donación paga revisores nativos, servidores y los próximos idiomas.', cta: 'Donar ahora', pick: 'Elige un importe', ways: 'M-Pesa o transferencia bancaria' },
    footer: { product: 'Producto', support: 'Ayuda', legal: 'Legal', app: 'La app', plans: 'Planes', events: 'Eventos', donate: 'Donar', contact: 'Contacto', privacy: 'Privacidad', terms: 'Términos', secure: 'Paga con M-Pesa, tarjeta o cripto' },
  },
  sw: {
    nav: { plans: 'Mipango', events: 'Matukio', donate: 'Changia', login: 'Ingia', signup: 'Fungua akaunti', logout: 'Toka' },
    hero: { badge: 'Ufikiaji wa mapema unakuja', plans: 'Tazama mipango', support: 'Unga mkono dhamira yetu', trust: ['Lugha zote za uzinduzi', 'Sauti, maandishi na kamera', 'Tafsiri ya papo hapo'] },
    plans: { title: 'Mipango miwili. Programu moja.', subtitle: 'Anza bure, panda hadi Premium unapohitaji tafsiri isiyo na kikomo. Lipa hapa kwa IntaSend — M-Pesa, kadi au benki.', cta: 'Pata Premium', ctaFree: 'Anza bure', compare: 'Linganisha mipango', per: 'Hakuna kadi', note: 'Premium ni $4.99 kwa mwezi, hulipwa kwa shilingi za Kenya kupitia IntaSend. Unaweza kughairi wakati wowote kwenye programu.' },
    gallery: { title: 'Ndani ya programu', subtitle: 'Skrini halisi za YasTalk — mazungumzo yako, hali, wasifu na mpango wako.', shots: ['Ujumbe na vikundi', 'Hali na taarifa', 'Wasifu na mipangilio', 'Mipango na mapendeleo'] },
    events: { title: 'Matukio na mikutano', subtitle: 'Warsha, mitandao ya mtandaoni na uzinduzi. Njoo tuzungumze.', all: 'Tazama matukio yote', emptyTitle: 'Hakuna tukio lililopangwa sasa', emptyBody: 'Tunatangaza matukio mapya hapa kwanza. Jiunge na orodha ya kusubiri nasi tutakutumia barua pepe.', emptyCta: 'Jiunge na orodha', details: 'Maelezo' },
    donate: { title: 'Saidia kila mazungumzo yapate lugha yake', body: 'Zana kubwa za tafsiri bado zinakwama kwenye Kilingala na Kiswahili. Mchango wako hulipia wakaguzi wazawa wa lugha, seva na lugha tutakazoongeza.', cta: 'Changia sasa', pick: 'Chagua kiasi', ways: 'M-Pesa au uhamisho wa benki' },
    footer: { product: 'Bidhaa', support: 'Msaada', legal: 'Kisheria', app: 'Programu', plans: 'Mipango', events: 'Matukio', donate: 'Changia', contact: 'Mawasiliano', privacy: 'Faragha', terms: 'Masharti', secure: 'Lipa kwa M-Pesa, kadi au crypto' },
  },
  yo: {
    nav: { plans: 'Àwọn ètò', events: 'Àwọn ìṣẹ̀lẹ̀', donate: 'Ṣètọrẹ', login: 'Wọlé', signup: 'Ṣí àkọsílẹ̀', logout: 'Jáde' },
    hero: { badge: 'Àǹfààní àkọ́kọ́ yóò ṣí láìpẹ́', plans: 'Wo àwọn ètò', support: 'Ṣe àtìlẹ́yìn fún iṣẹ́ wa', trust: ['Gbogbo èdè ìfilọ́lẹ̀', 'Ohùn, ìkọ̀wé àti kámẹ́rà', 'Ìtumọ̀ àkókò gidi'] },
    plans: { title: 'Ètò méjì. Ohun èlò kan.', subtitle: 'Bẹ̀rẹ̀ lọ́fẹ̀ẹ́, gòkè lọ sí Premium nígbà tí o bá nílò ìtumọ̀ tí kò ní ààlà. Sanwó níbí pẹ̀lú IntaSend — M-Pesa, káàdì tàbí báńkì.', cta: 'Gba Premium', ctaFree: 'Bẹ̀rẹ̀ lọ́fẹ̀ẹ́', compare: 'Fi ètò méjèèjì wé', per: 'Kò nílò káàdì', note: 'Premium jẹ́ $4.99 lóṣù, a ń gbà á ní shilling Kenya nípasẹ̀ IntaSend. O lè fagilé nígbàkúgbà nínú ohun èlò náà.' },
    gallery: { title: 'Nínú ohun èlò náà', subtitle: 'Àwọn ojú-ìwé gidì láti YasTalk — àwọn ìjíròrò rẹ, ipò, profáìlì àti ètò rẹ.', shots: ['Àwọn ìfiránṣẹ́ àti ẹgbẹ́', 'Ipò àti àwọn ìmúdójúìwọ̀n', 'Profáìlì àti ètò', 'Àwọn ètò àti ààyàn'] },
    events: { title: 'Àwọn ìṣẹ̀lẹ̀ àti ìpàdé', subtitle: 'Àwọn ìdánilẹ́kọ̀ọ́ orí ayélujára, ìdánilẹ́kọ̀ọ́ àti ìfilọ́lẹ̀. Wá kí a sọ̀rọ̀.', all: 'Wo gbogbo ìṣẹ̀lẹ̀', emptyTitle: 'Kò sí ìṣẹ̀lẹ̀ tí a ṣètò báyìí', emptyBody: 'A ń kéde àwọn ìṣẹ̀lẹ̀ tuntun níbí kíákíá. Darapọ̀ mọ́ àkọsílẹ̀ a ó fi íméèlì ránṣẹ́.', emptyCta: 'Darapọ̀ mọ́ àkọsílẹ̀', details: 'Àwọn àlàyé' },
    donate: { title: 'Ràn àwọn ènìyàn lọ́wọ́ kí ìjíròrò kọ̀ọ̀kan rí èdè rẹ̀', body: 'Àwọn ohun èlò ìtumọ̀ ńlá ṣì ń tàsé lórí Lingala àti Swahili. Ẹ̀bùn rẹ ń sanwó fún àwọn olùṣàyẹ̀wò ìbílẹ̀, àwọn sáfà àti àwọn èdè tó ń bọ̀.', cta: 'Ṣètọrẹ báyìí', pick: 'Yan iye', ways: 'M-Pesa tàbí báńkì' },
    footer: { product: 'Ọjà', support: 'Ìtìlẹ́yìn', legal: 'Òfin', app: 'Ohun èlò náà', plans: 'Àwọn ètò', events: 'Àwọn ìṣẹ̀lẹ̀', donate: 'Ṣètọrẹ', contact: 'Kàn sí wa', privacy: 'Àṣírí', terms: 'Àwọn òfin', secure: 'Sanwó pẹ̀lú M-Pesa, káàdì tàbí crypto' },
  },
};

function merge(base, extra = {}) {
  const out = {};
  for (const key of Object.keys(base)) {
    out[key] =
      base[key] && typeof base[key] === 'object' && !Array.isArray(base[key])
        ? merge(base[key], extra[key])
        : (extra[key] ?? base[key]);
  }
  return out;
}

const COPY = { en, ...Object.fromEntries(Object.entries(overrides).map(([k, v]) => [k, merge(en, v)])) };

export function useCopy() {
  const { lang } = useLanguage();
  return COPY[lang] || COPY.en;
}
