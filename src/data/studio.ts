export const languages = [
  { id: "fr", lang: "fr", label: "Français", short: "FR", path: "/" },
  { id: "en", lang: "en", label: "English", short: "EN", path: "/en/" },
  { id: "ar", lang: "ar", label: "العربية", short: "ع", path: "/ar/" },
  { id: "darija", lang: "ar-MA", label: "الدارجة", short: "د", path: "/darija/" },
  { id: "darija-latn", lang: "ar-Latn-MA", label: "Darija", short: "MA", path: "/darija-latn/" },
] as const;

export type Locale = (typeof languages)[number]["id"];
export const phone = "+212781423648";
export const displayPhone = "07 81 42 36 48";
export const email = "naoufalworking@gmail.com";
export const wa = (message = "") =>
  "https://wa.me/" + phone.slice(1) + (message ? "?text=" + encodeURIComponent(message) : "");

export function studio(locale: Locale) {
  const t = (fr: string, en: string, ar: string, ma: string, latin: string) =>
    ({ fr, en, ar, darija: ma, "darija-latn": latin })[locale];
  const month = t("mois", "month", "شهر", "شهر", "chher");
  return {
    location: t("Casablanca, Maroc","Casablanca, Morocco","الدار البيضاء، المغرب","الدار البيضاء، المغرب","Casablanca, Lmghrib"),
    role: t("Designer & développeur web indépendant","Independent web designer & developer","مصمّم ومطوّر مواقع مستقل","مصمّم ومطوّر مواقع مستقل","Designer w développeur web indépendant"),
    intro: t("Je crée des sites web, des applis métier et du contenu pour les entreprises marocaines. Vous échangez directement avec moi, du premier croquis à la mise en ligne.","I build websites, business apps and social content for Moroccan businesses. You work directly with me, from the first sketch to launch.","أصمّم مواقع وتطبيقات مهنية ومحتوى للشركات المغربية. تتواصلون معي مباشرة من الفكرة الأولى حتى الإطلاق.","كنصايب مواقع وتطبيقات ومحتوى للمقاولات المغربية. كتواصل معايا مباشرة من الفكرة حتى للإطلاق.","Kansayeb sites, applis w contenu l lmouqawalat lmaghribya. Katwassel m3aya men lfikra 7tta l lancement."),
    work: t("Réalisations","Work","الأعمال","الأعمال","Projets"),
    projectsTitle: t("Projets choisis","Selected work","أعمال مختارة","مشاريع مختارة","Projets mkhtarin"),
    workAction: t("Voir mes projets","Explore my work","تصفّح أعمالي","شوف المشاريع","Chouf les projets"),
    talk: t("Parlons de votre projet","Let’s talk about your project","لنتحدث عن مشروعك","نهضرو على المشروع","Nhedro 3la projet dyalek"),
    pricing: t("Tarifs","Pricing","الأسعار","الأثمنة","Atmina"),
    contact: t("Contact","Contact","تواصل","تواصل","Twasel"),
    skip: t("Aller au contenu","Skip to content","انتقل إلى المحتوى","دوز للمحتوى","Douz l contenu"),
    lang: t("Langue","Language","اللغة","اللغة","Logha"),
    more: t("Autres réalisations","More work","أعمال أخرى","مشاريع خرين","Projets khrin"),
    visit: t("Voir le site","Visit website","زيارة الموقع","شوف الموقع","Chouf site"),
    private: t("Application interne","Internal application","تطبيق داخلي","تطبيق داخلي","Application interne"),
    featured: [
      {id:"ohh", name:"OHH ZAZ by Siham", type:t("Beauté · Site de salon","Beauty · Salon website","جمال · موقع صالون","الجمال · موقع صالون","Beauté · Site salon"), desc:t("Découvrir les soins et préparer sa visite au salon.","Explore treatments and plan a salon visit.","اكتشاف العلاجات والتحضير لزيارة الصالون.","باش تكتاشف العناية وتوجد لزيارة الصالون.","Bach tchouf les soins w twejjed ziyartek."), href:"https://ohhzaz-by-siham.netlify.app/fr"},
      {id:"aero", name:"AEROCAL", type:t("Industrie · Site de laboratoire","Industry · Laboratory website","صناعة · موقع مختبر","الصناعة · موقع مختبر","Industrie · Site laboratoire"), desc:t("Un catalogue d’instruments pour préparer une demande d’étalonnage.","An instrument catalogue for preparing calibration enquiries.","كتالوج أجهزة لإعداد طلب معايرة.","كتالوغ ديال الأجهزة باش توجّد طلب المعايرة.","Catalogue dyal les instruments bach twejjed demande d’étalonnage."), href:"https://aerocal-precision.pages.dev/"},
      {id:"parc", name:"Metrotec", type:t("Métrologie · Application métier","Metrology · Business app","قياس · تطبيق مهني","القياس · تطبيق مهني","Métrologie · Application métier"), desc:t("Une application web progressive dédiée au suivi du parc de moyens de mesure.","A progressive web app for managing measuring equipment.","تطبيق ويب تقدّمي لتتبّع معدات القياس.","تطبيق ويب باش يتتبّع المختبر وسائل القياس ديالو.","PWA bach l labo ytbe3 parc dyal moyens de mesure."), href:null},
      {id:"dix", name:"DiXVino", type:t("Restauration · Site vitrine","Hospitality · Showcase website","مطاعم · موقع تعريفي","المطاعم · موقع تعريفي","Restauration · Site vitrine"), desc:t("L’ambiance du restaurant, sa carte et ses coordonnées en un seul endroit.","The restaurant’s atmosphere, menu and contact details in one place.","أجواء المطعم وقائمته وبيانات التواصل في مكان واحد.","أجواء المطعم والمنيو والتواصل فبلاصة وحدة.","L’ambiance, menu w contact f blassa wa7da."), href:"https://dixvino.netlify.app/"},
    ],
    sites: t("Création de sites web","Website packages","باقات تصميم المواقع","باقات المواقع","Création de sites"),
    priceIntro: t("Choisissez un point de départ. On fixe ensemble le contenu, le délai et le prix avant de commencer.","Choose a starting point. We agree on scope, timeline and price before work begins.","اختر الباقة المناسبة. نتفق على المحتوى والمدة والسعر قبل البدء.","اختار الباقة اللي تناسبك. كنتافقو على المحتوى والوقت والثمن قبل ما نبداو.","Khtar l’offre li katnassebk. Kantaf9o 3la contenu, délai w taman 9bel ma nbdaw."),
    from:t("À partir de","From","ابتداءً من","ابتداءً من","Men"),
    tiers:[
      {price:1000,name:t("Vitrine essentielle","Essential website","موقع تعريفي أساسي","موقع تعريفي بسيط","Vitrine essentielle"), scope:t("Une page pour présenter votre activité, vos services et votre contact WhatsApp.","One page with your business, services and WhatsApp contact.","صفحة للتعريف بالنشاط والخدمات والتواصل عبر واتساب.","صفحة وحدة فيها النشاط والخدمات وواتساب.","Page wa7da fiha l’activité, services w WhatsApp."),example:"DiXVino"},
      {price:2000,name:t("Vitrine professionnelle","Business website","موقع مهني","موقع مهني","Vitrine professionnelle"),scope:t("Jusqu’à 4 pages, présentation de vos services, galerie et formulaire de contact.","Up to 4 pages, service presentation, gallery and contact form.","حتى 4 صفحات، عرض للخدمات ومعرض صور ونموذج تواصل.","حتى لـ4 صفحات، الخدمات، تصاور وفورمولير التواصل.","7tta 4 pages, services, galerie w formulaire contact."),example:null},
      {price:3000,name:t("Site signature","Signature website","موقع بتصميم خاص","موقع بتصميم خاص","Site signature"),scope:t("Jusqu’à 6 pages, direction visuelle sur mesure et parcours de demande de rendez-vous.","Up to 6 pages, tailored art direction and an appointment enquiry flow.","حتى 6 صفحات بهوية بصرية خاصة ومسار لطلب المواعيد.","حتى لـ6 صفحات بتصميم خاص وطريقة باش الزبون يطلب موعد.","7tta 6 pages, design sur mesure w parcours bach client ytlob rendez-vous."),example:"OHH ZAZ"},
    ],
    example:t("Dans l’esprit de","In the style of","بأسلوب","بحال","F style dyal"),
    enquire:t("Demander un devis","Request a quote","طلب عرض سعر","طلب عرض ثمن","Tleb devis"),
    services:t("Prestations à la carte","Individual services","خدمات حسب الطلب","خدمات حسب الطلب","Services à la carte"),
    unitProject:t("projet","project","مشروع","مشروع","projet"),
    serviceList:[
      {name:t("Gestion des réseaux sociaux","Social media management","إدارة شبكات التواصل","تسيير السوشيال ميديا","Gestion réseaux sociaux"),scope:t("1 réseau · calendrier et programmation de 8 publications fournies","1 channel · scheduling 8 supplied posts","منصة واحدة · جدولة 8 منشورات جاهزة","منصة وحدة · برمجة 8 منشورات واجدين","Réseau wa7ed · programmation dyal 8 posts wajdin"),price:600,unit:month},
      {name:t("Gestion des publicités","Ads management","إدارة الإعلانات","تسيير الإعلانات","Gestion des pubs"),scope:t("1 campagne Meta · paramétrage, suivi et bilan","1 Meta campaign · setup, monitoring and report","حملة ميتا واحدة · إعداد ومتابعة وتقرير","حملة ميتا وحدة · إعداد وتتبع وتقرير","Campagne Meta wa7da · réglage, suivi w bilan"),price:350,unit:month},
      {name:t("Plan marketing opérationnel","Marketing action plan","خطة تسويق تنفيذية","خطة تسويق عملية","Plan marketing opérationnel"),scope:t("Plan sur 30 jours · cibles, actions, calendrier et indicateurs","30-day plan · audience, actions, calendar and metrics","خطة 30 يوماً · الجمهور والإجراءات والجدول والمؤشرات","خطة ديال 30 يوم · الجمهور، الخطوات، الوقت والمؤشرات","Plan dyal 30 youm · cibles, actions, calendrier w indicateurs"),price:400,unit:t("plan","plan","خطة","خطة","plan")},
      {name:t("Exécution du plan marketing","Marketing plan execution","تنفيذ خطة التسويق","تنفيذ الخطة التسويقية","Exécution du plan marketing"),scope:t("Coordination de 4 actions convenues et bilan mensuel","Coordination of 4 agreed actions and a monthly review","تنسيق 4 إجراءات متفق عليها وتقرير شهري","تنسيق 4 خطوات متافق عليها وتقرير شهري","Coordination dyal 4 actions w bilan chahri"),price:700,unit:month},
      {name:t("Création de contenu social","Social content creation","إنشاء محتوى اجتماعي","صناعة المحتوى","Création de contenu"),scope:t("1 Reel de 30 s maximum · montage de vos rushs et sous-titres","1 Reel up to 30 s · editing your footage and adding captions","فيديو حتى 30 ثانية · مونتاج لقطاتك وترجمتها النصية","ريل حتى لـ30 ثانية · مونتاج الفيديوهات ديالك والكتابة","Reel 7tta 30 s · montage dyal rushs w sous-titres"),price:150,unit:t("vidéo","video","فيديو","فيديو","vidéo")},
      {name:t("Photographie produit ou lieu","Product or location photography","تصوير المنتجات أو المكان","تصوير المنتوجات ولا المحل","Photo produit ola local"),scope:t("Mini-séance à Casablanca · 5 photos retouchées","Mini-session in Casablanca · 5 edited photos","جلسة قصيرة بالدار البيضاء · 5 صور معدّلة","جلسة صغيرة فكازا · 5 تصاور مصححين","Mini-séance f Casa · 5 tsawer retouchées"),price:300,unit:t("séance","session","جلسة","جلسة","séance")},
      {name:t("Application métier / PWA","Business app / PWA","تطبيق مهني / PWA","تطبيق مهني / PWA","Application métier / PWA"),scope:t("Un processus métier simple · périmètre défini sur devis","One business workflow · scope agreed in the quote","مسار عمل واحد · يحدّد النطاق في العرض","مسار خدمة واحد · التفاصيل فالديفي","Process wa7ed · détails f devis"),price:2000,unit:t("projet","project","مشروع","مشروع","projet")},
      {name:t("Boutique en ligne","Online store","متجر إلكتروني","متجر إلكتروني","Boutique en ligne"),scope:t("Catalogue initial de 10 produits et parcours de commande","Starter catalogue of 10 products and an order flow","كتالوج أولي من 10 منتجات ومسار للطلب","كتالوغ أولي ديال 10 منتوجات وطريقة الطلب","Catalogue dyal 10 produits w parcours de commande"),price:3500,unit:t("projet","project","مشروع","مشروع","projet")},
    ],
    costs:t("Budget publicitaire, nom de domaine et abonnements tiers en supplément selon le projet.","Ad spend, domain registration and third-party subscriptions are additional where applicable.","تُضاف ميزانية الإعلانات وتسجيل النطاق والاشتراكات الخارجية حسب المشروع.","ميزانية الإعلانات، الدومين والاشتراكات الخارجية كيتحسبو بوحدهم حسب المشروع.","Budget pub, domaine w abonnements externes kayt7esbo bo7dhom 7sab projet."),
    contactTitle:t("Quel projet avez-vous en tête ?","What are you working on?","ما المشروع الذي تفكّر فيه؟","شنو هو المشروع ديالك؟","Chno howa projet dyalek ?"),
    contactText:t("Envoyez-moi quelques mots sur votre activité et ce dont vous avez besoin.","Tell me a little about your business and what you need.","أخبرني عن نشاطك وما تحتاج إليه.","قول ليا شوية على النشاط ديالك وشنو محتاج.","Goul lia chwiya 3la l’activité dyalek w chno me7taj."),
    message:t("Bonjour Naoufal, je souhaite un devis pour","Hi Naoufal, I’d like a quote for","مرحباً نوفل، أود عرض سعر لخدمة","سلام نوفل، بغيت عرض ثمن على","Salam Naoufal, bghit devis 3la"),
    form:t("Écrire par e-mail","Email enquiry","التواصل بالبريد","راسلني بالإيميل","Sift e-mail"),
    name:t("Votre nom","Your name","اسمك","الاسم ديالك","Smiytek"),
    body:t("Votre message","Your message","رسالتك","الميساج ديالك","Message dyalek"),
    send:t("Envoyer le message","Send message","إرسال الرسالة","صيفط الميساج","Sift message"),
    cookies:t("Cookies","Cookies","ملفات الارتباط","الكوكيز","Cookies"),
    legal:t("Mentions légales","Legal information","معلومات قانونية","معلومات قانونية","Mentions légales"),
  };
}
