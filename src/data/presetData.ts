import { FAQItem, Language, RestaurantConfig } from '../types';

export const RESTAURANT_PRESETS: RestaurantConfig[] = [
  {
    id: 'marrakech_traditional',
    name: 'Le Jardin Gourmand',
    slogan: 'Cuisine Marocaine Authentique & Grillades au Feu de Bois',
    city: 'Casablanca',
    address: 'Boulevard Anfa 142, Bourgogne, Casablanca',
    phone: '+212 661 234 567',
    currency: 'DH',
    primaryColor: '#00A859',
    bannerUrl: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80',
    cuisineTagFr: 'Traditionnel & Grillades',
    cuisineTagEn: 'Traditional & Grill',
    cuisineTagAr: 'مأكولات تقليدية ومشويات',
    menu: [
      {
        id: 'm1',
        name: 'Tajine de Poulet aux Citrons Confits & Olives',
        category: 'mains',
        price: 75,
        description: 'Poulet fermier mijoté aux épices traditionnelles, citrons confits et olives vertes.',
        imageUrl: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=600&q=80',
        isPopular: true,
        options: [{ name: 'Frites maison', price: 15 }, { name: 'Pain supplémentaire', price: 5 }]
      },
      {
        id: 'm2',
        name: 'Couscous Royal aux 7 Légumes',
        category: 'mains',
        price: 95,
        description: 'Semoule fine, agneau tendre, poulet, merguez et légumes frais du marché.',
        imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
        isPopular: true
      },
      {
        id: 'm3',
        name: 'Pastilla Feuilletée au Poulet & Amandes',
        category: 'starters',
        price: 85,
        description: 'Pâte feuilletée croustillante, poulet effiloché aux épices douce-salées, amandes grillées et cannelle.',
        imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
        isPopular: true
      },
      {
        id: 'm4',
        name: 'Harira Marocaine Traditionnelle',
        category: 'starters',
        price: 35,
        description: 'Soupe riche aux tomates, pois chiches, lentilles, céleri et viande d agneau.',
        imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'm5',
        name: 'Thé à la Menthe Fraîche & Pâtisseries',
        category: 'drinks',
        price: 30,
        description: 'Thé vert vertueux à la menthe fraîche servi avec cornes de gazelle.',
        imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'm6',
        name: 'Pizza Burrata & Truffle',
        category: 'pizza',
        price: 90,
        description: 'Pâte artisanale, sauce tomate San Marzano, burrata fraîche et huile de truffe.',
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    id: 'bistro_atlas',
    name: 'Café Restaurant Atlas',
    slogan: 'Snack, Tacos XL & Petit-Déjeuner Marocain Express',
    city: 'Marrakech',
    address: 'Avenue Mohammed V, Guéliz, Marrakech',
    phone: '+212 662 987 654',
    currency: 'DH',
    primaryColor: '#D97706',
    bannerUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    cuisineTagFr: 'Snack & Fast-Food Express',
    cuisineTagEn: 'Fast Food & Tacos Express',
    cuisineTagAr: 'وجبات سريعة وتاكوس',
    menu: [
      {
        id: 'b1',
        name: 'Tacos XL Double Viande Hachée & Poulet',
        category: 'mains',
        price: 55,
        description: 'Sauce gruyère maison, frites à l intérieur, sauce algérienne au choix.',
        imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
        isPopular: true
      },
      {
        id: 'b2',
        name: 'Burger Smash Cheese Triple',
        category: 'mains',
        price: 65,
        description: 'Pain brioché, 3 steaks pur boeuf, cheddar fondu, oignons caramélisés.',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
        isPopular: true
      },
      {
        id: 'b3',
        name: 'Jus d Orange Pressé Frais (33cl)',
        category: 'drinks',
        price: 20,
        description: 'Oranges douces de la région de Marrakech pressées à la minute.',
        imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'b4',
        name: 'Tiramisu Fait Maison Spéculoos',
        category: 'desserts',
        price: 35,
        description: 'Crème mascarpone ultra-onctueuse et biscuits spéculoos imbibés de café.',
        imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    id: 'riad_fes',
    name: 'La Maison Bleue',
    slogan: 'Gastronomie Fassie & Tajines Traditionnels',
    city: 'Fès',
    address: 'Place Batha, Fès Médina, Fès',
    phone: '+212 535 741 043',
    currency: 'DH',
    primaryColor: '#2563EB',
    bannerUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    cuisineTagFr: 'Gastronomie & Riad de Luxe',
    cuisineTagEn: 'Fine Dining & Heritage Riad',
    cuisineTagAr: 'مأكولات فاخرة ورياض',
    menu: [
      {
        id: 'f1',
        name: 'Tajine d Agneau aux Pruneaux & Amandes',
        category: 'mains',
        price: 90,
        description: 'Viande tendrement mijotée, pruneaux caramélisés, graines de sésame et amandes dorées.',
        imageUrl: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=600&q=80',
        isPopular: true
      },
      {
        id: 'f2',
        name: 'Pastilla aux Fruits de Mer',
        category: 'starters',
        price: 95,
        description: 'Crevettes, calamars, poisson blanc et vermicelle dans une feuille de brick croustillante.',
        imageUrl: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80',
        isPopular: true
      },
      {
        id: 'f3',
        name: 'Zaalouk & Taktouka Marocains',
        category: 'starters',
        price: 35,
        description: 'Salades cuites d aubergines et poivrons grillés à l huile d olive et épices.',
        imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'f4',
        name: 'Cornes de Gazelle & Thé à la Menthe',
        category: 'desserts',
        price: 40,
        description: 'Pâtisseries artisanales aux amandes et fleur d oranger avec thé frais.',
        imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80'
      }
    ]
  }
];

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  FR: {
    navProducts: 'Fonctionnalités',
    navDemo: 'Démo En Direct',
    navArchitecture: 'Comment ça marche',
    navPricing: 'Tarifs & Offres',
    navFAQ: 'FAQ',
    navLogin: 'Connexion',
    heroBadge: '⚡ Système de commande 0% Commission',
    heroTitlePrefix: 'Un seul système de commande pour votre restaurant, ',
    heroTitleAccent: 'zéro commission',
    heroSubtitle: 'Boostez vos marges de restaurant jusqu\'à 30%, avec 0% de commission sur chaque commande.',
    headerSectorTag: 'Restaurants & Cafés',
    primaryCta: 'Tester la Démo En Direct',
    secondaryCta: 'Voir les Tarifs & Offres',
    claim1: '0% Commission par commande',
    claim2: 'Installé en moins de 24 heures',
    claim3: 'Vos clients vous paient directement, sans intermédiaire',
    claim4: 'À partir de 500 DH, pas de matériel coûteux',
    heroNotif1Title: 'Nouvelle commande #1042',
    heroNotif1Desc: '2x Tagine Poulet, 1x Thé • Table 04',
    heroNotif2Title: 'Commande à emporter #1043',
    heroNotif2Desc: 'Prête en 15 min',
    heroNotif3Title: 'Paiement direct',
    heroNotif3Desc: '0% commission • Encaissé au restaurant',
    previewBadge: 'APERÇU DU SYSTÈME EN DIRECT',
    previewTitle: 'Découvrez la simplicité de notre système de commande',
    previewSubtitle: 'Testez les deux modes de réception : commandes instantanées sur WhatsApp et écran de cuisine (KDS) en temps réel.',
    tabCustomerFlow: '📱 Flux Client WhatsApp',
    tabQrMenu: '📋 Menu Digital & QR Code',
    tabKitchenDash: '⚡ Dashboard Cuisine',
    tabRoiCalc: '📊 Calculateur d\'Économie ROI',
    sectorTitle: 'Choisissez un concept pour le tester en direct',
    sectorSubtitle: 'Sélectionnez un type d\'établissement ci-dessous ou configurez le vôtre. La démo interactive se met à jour immédiatement.',
    customizerTab: '⚙️ Configurer mon propre restaurant',
    archBadge: 'ARCHITECTURE SIMPLIFIÉE',
    archTitle: 'En 4 étapes simples du scan QR à la cuisine',
    archSubtitle: 'Aucun téléchargement d\'application requis. Le client scanne, choisit et valide sa commande (sur WhatsApp ou directement en cuisine).',
    pricingBadge: 'TARIFICATION TRANSPARENTE',
    pricingTitle: 'Composez votre formule sur-mesure',
    pricingSubtitle: 'Un investissement unique de départ, et un abonnement adapté uniquement aux add-ons que vous choisissez.',
    pricingRecommended: 'RECOMMANDÉ',
    planBase: 'Landing Page / Site Web de Base',
    planAddonWhatsapp: 'Add-on : Commande WhatsApp',
    planAddonKds: 'Add-on : Écran de Commande Centralisé',
    planAddonMultiStation: 'Add-on : Diffusion Multi-Postes',
    planAddonTableQr: 'Add-on : QR Codes par Table',
    faqTitle: 'Foire Aux Questions - Notre Système de Commande',
    contactSupport: 'Des questions ? Contactez nos spécialistes Amplify Growth Studio sur WhatsApp.',
    orderNowBtn: 'Envoyer la Commande via WhatsApp',
    addToCart: 'Ajouter au panier',
    cartTotal: 'Total:',
    emptyCart: 'Votre panier est vide. Sélectionnez un plat dans le menu.',

    // Interactive Demo - Phone Simulator & Tabs
    sendViaWhatsapp: 'Envoyer via WhatsApp',
    chooseDish: 'Choisir',
    testNow: 'Tester maintenant',
    testFlowPromptTitle: 'Testez le flux de commande',
    testFlowPromptDesc: 'Cliquez sur "Envoyer via WhatsApp" dans l\'écran du téléphone !',
    directContactTitle: 'Contact direct & fidélisation client',
    directContactDesc: 'En utilisant WhatsApp comme canal de commande, constituez votre propre liste de clients pour des promotions et réductions récurrentes.',
    autoWhatsappFormatTitle: 'Formatage automatique des commandes',
    autoWhatsappFormatDesc: 'Les commandes sont transmises de façon structurée avec heure de retrait ou adresse de livraison, directement sur WhatsApp ou sur votre écran de commande.',
    fastOrderingTitle: 'Commande ultra-rapide sans téléchargement d\'application',
    fastOrderingDesc: 'Votre client n\'a rien à installer et aucun compte à créer.',
    customerPickTitle: 'Le client choisit ses plats en 30 secondes',
    customerPickDesc: 'Visualisez les photos, ingrédients et prix directement sur le smartphone.',

    // Tab 1 UI
    orderTypeDineIn: 'Table',
    orderTypeTakeaway: 'À emporter',
    orderTypeDelivery: 'Livraison',
    tableDefault: 'Table 04',
    catAll: 'Tous',
    catStarters: 'Entrées',
    catMains: 'Plats',
    catPizza: 'Pizzas',
    catDrinks: 'Boissons',
    catDesserts: 'Desserts',
    cartTotalLabel: 'Total',
    cartArticlesLabel: 'articles',
    cartArticleLabel: 'article',

    // Tab 2 QR Code
    qrEngineBadge: 'MOTEUR INTELLIGENT DE CODES QR',
    qrTitle: 'Chevalets de table, autocollants & liens réseaux sociaux',
    qrDescPrefix: 'Chaque restaurant reçoit un code QR dynamique unique relié directement au menu digital de ',
    qrDescSuffix: '. Modifiez vos prix ou plats épuisés en temps réel sans réimprimer !',
    qrCheck1: 'Modifications de prix et de plats en temps réel',
    qrCheck2: 'Support multilingue (FR, EN, AR) sur le téléphone du client',
    qrCheck3: 'Gabarits PDF prêts à imprimer pour chevalets de table',
    qrScanHint: 'Scannez avec votre appareil photo pour commander à table',
    qrZeroCommission: '0% Commission',

    // Tab 3 Kitchen Dashboard
    kitchenTitle: 'Cuisine & Aperçu des Commandes',
    kitchenSubtitle: 'Tickets de cuisine clairs qui se synchronisent automatiquement avec les commandes entrantes.',
    btnPrintSample: 'Imprimer Ticket Test',
    soundActive: 'Son Actif',
    statusNew: 'Nouveau',
    statusPreparing: 'En Préparation',
    statusReady: 'Prêt',
    statusDelivered: 'Livré / Terminé',
    btnStartPreparing: 'Démarrer la préparation',
    btnMarkReady: 'Marquer comme Prêt',
    btnMarkDelivered: 'Livré / Terminé',
    labelLocation: 'Lieu :',
    labelTotal: 'Total :',

    // Tab 4 ROI Calculator
    roiBadge: 'CALCULATEUR ROI INTERACTIF',
    roiTitle: 'Calculez combien votre restaurant économise chaque mois',
    roiSubtitle: 'Les plateformes de livraison traditionnelles (comme Glovo ou UberEats) prélèvent 25% à 30% sur chaque commande. Constatez immédiatement la différence avec le tarif fixe d\'Amplify Growth Studio.',
    sliderDailyOrders: 'Nombre de commandes par jour :',
    ordersPerDayUnit: 'commandes/jour',
    sliderAvgValue: 'Valeur moyenne de commande :',
    estMonthlyRev: 'Chiffre d\'affaires mensuel estimé',
    perMonth: '/ mois',
    deliveryAppsCost: 'Frais Apps de livraison (28%)',
    amplifyCostLabel: 'Coût Moteur Amplify',
    netMonthlySavingsLabel: 'Économie Mensuelle Nette',
    yearlySavingsNote1: 'C\'est plus de ',
    yearlySavingsNote2: ' de bénéfices supplémentaires par an directement dans votre poche !'
  },
  EN: {
    navProducts: 'Features',
    navDemo: 'Live Demo',
    navArchitecture: 'How it works',
    navPricing: 'Pricing & Plans',
    navFAQ: 'FAQ',
    navLogin: 'Login',
    heroBadge: '⚡ 0% Commission Complete Ordering System',
    heroTitlePrefix: 'One complete ordering system for your restaurant, ',
    heroTitleAccent: 'zero commission',
    heroSubtitle: 'Boost your restaurant margins by up to 30%, with zero commission on every order.',
    headerSectorTag: 'Restaurants & Cafés',
    primaryCta: 'Start Live Order Demo',
    secondaryCta: 'Explore Pricing Plans',
    claim1: '0% Commission per order',
    claim2: 'Ready within 24 hours',
    claim3: 'Your customers pay you directly, no middleman',
    claim4: 'From 500 DH, no expensive hardware needed',
    heroNotif1Title: 'New order #1042',
    heroNotif1Desc: '2x Chicken Tagine, 1x Tea • Table 04',
    heroNotif2Title: 'Takeaway order #1043',
    heroNotif2Desc: 'Ready in 15 min',
    heroNotif3Title: 'Direct payment',
    heroNotif3Desc: '0% commission • Paid at venue',
    previewBadge: 'INTERACTIVE SYSTEM PREVIEW',
    previewTitle: 'Experience how effortless full ordering becomes',
    previewSubtitle: 'Test both order reception options: instant WhatsApp messages and real-time kitchen screen tickets.',
    tabCustomerFlow: '📱 Customer WhatsApp Flow',
    tabQrMenu: '📋 Digital Menu & QR',
    tabKitchenDash: '⚡ Kitchen Dashboard',
    tabRoiCalc: '📊 ROI Savings Calculator',
    sectorTitle: 'Choose a concept to test in live demo',
    sectorSubtitle: 'Select a restaurant type below or configure your own. The interactive demo updates instantly above.',
    customizerTab: '⚙️ Set Up My Own Restaurant',
    archBadge: 'HIGH PERFORMANCE ARCHITECTURE',
    archTitle: 'In 4 frictionless steps from QR scan to kitchen',
    archSubtitle: 'No app download needed. Your guest scans, selects, and transmits their order (via WhatsApp or straight to your kitchen screen).',
    pricingBadge: 'TRANSPARENT PRICING',
    pricingTitle: 'Build your custom package',
    pricingSubtitle: 'One-time initial setup, plus a minimal subscription based only on the add-ons you activate.',
    pricingRecommended: 'MOST POPULAR',
    planBase: 'Base Website / Landing Page',
    planAddonWhatsapp: 'Add-on: WhatsApp Ordering',
    planAddonKds: 'Add-on: Central Order Screen',
    planAddonMultiStation: 'Add-on: Multi-Station Distribution',
    planAddonTableQr: 'Add-on: Table-Specific QR Codes',
    faqTitle: 'Frequently Asked Questions - Ordering System',
    contactSupport: 'Have questions? Talk with an Amplify Growth Studio specialist.',
    orderNowBtn: 'Send Order via WhatsApp',
    addToCart: 'Add to Order',
    cartTotal: 'Total Amount:',
    emptyCart: 'Your cart is empty. Add a dish from the menu.',

    // Interactive Demo - Phone Simulator & Tabs
    sendViaWhatsapp: 'Send via WhatsApp',
    chooseDish: 'Select',
    testNow: 'Test Now',
    testFlowPromptTitle: 'Test the order flow',
    testFlowPromptDesc: 'Click "Send via WhatsApp" on the phone screen!',
    directContactTitle: 'Direct Contact & Customer Retention',
    directContactDesc: 'When using WhatsApp as your order channel, build your own customer database for repeat marketing and special offers.',
    autoWhatsappFormatTitle: 'Automated Order Formatting',
    autoWhatsappFormatDesc: 'Orders are transmitted in a clean, structured format with pickup time or delivery address, straight to WhatsApp or your order screen.',
    fastOrderingTitle: 'Lightning-Fast Ordering Without App Download',
    fastOrderingDesc: 'Your customer installs nothing and requires no account creation.',
    customerPickTitle: 'Customer picks dishes in 30 seconds',
    customerPickDesc: 'View photos, ingredients, and prices directly on smartphone screens.',

    // Tab 1 UI
    orderTypeDineIn: 'Table',
    orderTypeTakeaway: 'Takeaway',
    orderTypeDelivery: 'Delivery',
    tableDefault: 'Table 04',
    catAll: 'All',
    catStarters: 'Starters',
    catMains: 'Mains',
    catPizza: 'Pizza',
    catDrinks: 'Drinks',
    catDesserts: 'Desserts',
    cartTotalLabel: 'Total',
    cartArticlesLabel: 'items',
    cartArticleLabel: 'item',

    // Tab 2 QR Code
    qrEngineBadge: 'SMART QR CODE ENGINE',
    qrTitle: 'Table cards, window stickers & social media links',
    qrDescPrefix: 'Every restaurant receives a unique dynamic QR code linked directly to the digital menu of ',
    qrDescSuffix: '. Update menu prices or sold-out dishes in real time without reprinting!',
    qrCheck1: 'Real-time price and dish updates',
    qrCheck2: 'Multi-language support (FR, EN, AR) on the customer\'s phone',
    qrCheck3: 'Print-ready PDF templates for table displays',
    qrScanHint: 'Scan with your camera to order directly at your table',
    qrZeroCommission: '0% Commission',

    // Tab 3 Kitchen Dashboard
    kitchenTitle: 'Kitchen & Orders Overview',
    kitchenSubtitle: 'Clean kitchen tickets synchronized automatically with incoming orders.',
    btnPrintSample: 'Print Sample Ticket',
    soundActive: 'Sound Active',
    statusNew: 'New',
    statusPreparing: 'Preparing',
    statusReady: 'Ready',
    statusDelivered: 'Delivered / Done',
    btnStartPreparing: 'Start Preparing',
    btnMarkReady: 'Mark as Ready',
    btnMarkDelivered: 'Delivered / Done',
    labelLocation: 'Location:',
    labelTotal: 'Total:',

    // Tab 4 ROI Calculator
    roiBadge: 'INTERACTIVE ROI CALCULATOR',
    roiTitle: 'Calculate how much your restaurant saves every month',
    roiSubtitle: 'Traditional delivery apps take 25% to 30% of every order. Instantly see the difference with Amplify Growth Studio\'s fixed rate.',
    sliderDailyOrders: 'Number of orders per day:',
    ordersPerDayUnit: 'orders/day',
    sliderAvgValue: 'Average order value:',
    estMonthlyRev: 'Estimated Monthly Revenue',
    perMonth: '/ month',
    deliveryAppsCost: 'Delivery App Commissions (28%)',
    amplifyCostLabel: 'Amplify Engine Cost',
    netMonthlySavingsLabel: 'Net Monthly Savings',
    yearlySavingsNote1: 'That\'s over ',
    yearlySavingsNote2: ' in extra yearly profit directly in your pocket!'
  },
  AR: {
    navProducts: 'المميزات',
    navDemo: 'عرض حي',
    navArchitecture: 'كيف يعمل',
    navPricing: 'الأسعار',
    navFAQ: 'الأسئلة الشائعة',
    navLogin: 'تسجيل الدخول',
    heroBadge: '⚡ نظام طلبات كامل ومباشر 0% عمولة',
    heroTitlePrefix: 'نظام طلبات كامل وموحد لمطعمك، ',
    heroTitleAccent: 'بدون عمولة 0%',
    heroSubtitle: 'زد أرباح مطعمك حتى 30%، مع 0% عمولة على كل طلب.',
    headerSectorTag: 'مطاعم ومقاهي',
    primaryCta: 'تجربة الطلب الحي',
    secondaryCta: 'عرض الباقات والأسعار',
    claim1: '0% عمولة على كل طلب',
    claim2: 'جاهز للاستخدام خلال 24 ساعة',
    claim3: 'يدفع لك عملاؤك مباشرة، بدون وسيط',
    claim4: 'ابتداءً من 500 درهم، بدون معدات مكلفة',
    heroNotif1Title: 'طلب جديد #1042',
    heroNotif1Desc: '2x طاجين دجاج، 1x شاي • طاولة 04',
    heroNotif2Title: 'طلب سفري #1043',
    heroNotif2Desc: 'جاهز خلال 15 دقيقة',
    heroNotif3Title: 'دفع مباشر',
    heroNotif3Desc: '0% عمولة • مدفوع في المطعم',
    previewBadge: 'معاينة للنظام التفاعلي',
    previewTitle: 'جرب سهولة التعامل مع نظام الطلبات الموحد',
    previewSubtitle: 'اختبر طريقتي استقبال الطلبات: رسائل واتساب المباشرة وشاشة المطبخ (KDS) التفاعلية.',
    tabCustomerFlow: '📱 طلب الزبون عبر واتساب',
    tabQrMenu: '📋 المنيو الرقمي و QR',
    tabKitchenDash: '⚡ لوحة تحكم المطبخ',
    tabRoiCalc: '📊 حاسبة توفير العمولات',
    sectorTitle: 'اختر نموذجاً لتجربته في العرض المباشر',
    sectorSubtitle: 'اختر نوع المطعم أدناه أو صمم مطعمك الخاص. يتم تحديث العرض المباشر في الأعلى فوراً.',
    customizerTab: '⚙️ تخصيص مطعمي الخاص',
    archBadge: 'هندسة تقنية متطورة',
    archTitle: '4 خطوات بسيطة من مسح الكود إلى تحضير الوجبة',
    archSubtitle: 'بدون تحميل أي تطبيق. يمسح الزبون الرمز، يختار الوجبات، ويدفع أو يرسل الطلب (عبر واتساب أو شاشة المطبخ).',
    pricingBadge: 'أسعار واضحة وبدون مفاجآت',
    pricingTitle: 'ابنِ باقتك حسب احتياجاتك',
    pricingSubtitle: 'دفعة أولى لمرة واحدة، واشتراك شهري يتحدد حسب الخدمات الإضافية التي تختارها.',
    pricingRecommended: 'الأكثر طلباً',
    planBase: 'موقع أساسي / صفحة تعريفية',
    planAddonWhatsapp: 'إضافة: الطلب عبر واتساب',
    planAddonKds: 'إضافة: شاشة الطلبات المركزية',
    planAddonMultiStation: 'إضافة: البث متعدد النقاط',
    planAddonTableQr: 'إضافة: رموز QR لكل طاولة',
    faqTitle: 'الأسئلة الشائعة - نظام الطلبات الموحد',
    contactSupport: 'هل لديك استفسار؟ تواصل مع خبراء Amplify Growth Studio على واتساب.',
    orderNowBtn: 'إرسال الطلب عبر واتساب',
    addToCart: 'إضافة إلى السلة',
    cartTotal: 'المجموع الكلي:',
    emptyCart: 'السلة فارغة. اختر وجبة من القائمة.',

    // Interactive Demo - Phone Simulator & Tabs
    sendViaWhatsapp: 'إرسال عبر واتساب',
    chooseDish: 'اختر',
    testNow: 'جرب الآن',
    testFlowPromptTitle: 'اختبر نظام الطلب',
    testFlowPromptDesc: 'انقر على "إرسال عبر واتساب" في شاشة الهاتف!',
    directContactTitle: 'تواصل مباشر وولاء للزبائن',
    directContactDesc: 'عند استخدام واتساب كقناة للطلب، يمكنك إنشاء قائمة زبائنك الخاصة للعروض والخصومات الدوريّة.',
    autoWhatsappFormatTitle: 'تنسيق تلقائي للطلبات',
    autoWhatsappFormatDesc: 'تصل الطلبات بشكل منظم مع وقت الاستلام، أو عنوان التوصيل، مباشرة إلى الواتساب أو إلى شاشة الطلبات.',
    fastOrderingTitle: 'طلب سريع جداً بدون تحميل أي تطبيق',
    fastOrderingDesc: 'لا يحتاج زبونك لتثبيت أي شيء أو إنشاء حساب.',
    customerPickTitle: 'الزبون يختار أطباقه في 30 ثانية',
    customerPickDesc: 'عرض الصور والمكونات والأسعار مباشرة على الهاتف.',

    // Tab 1 UI
    orderTypeDineIn: 'طاولة',
    orderTypeTakeaway: 'سفري',
    orderTypeDelivery: 'توصيل',
    tableDefault: 'طاولة 04',
    catAll: 'الكل',
    catStarters: 'مقبلات',
    catMains: 'أطباق',
    catPizza: 'بيتزا',
    catDrinks: 'مشروبات',
    catDesserts: 'حلويات',
    cartTotalLabel: 'المجموع',
    cartArticlesLabel: 'عناصر',
    cartArticleLabel: 'عنصر',

    // Tab 2 QR Code
    qrEngineBadge: 'محرك الرمز QR الذكي',
    qrTitle: 'بطاقات الطاولات وملصقات الواجهة وروابط التواصل',
    qrDescPrefix: 'يحصل كل مطعم على رمز QR ديناميكي فريد مرتبط مباشرة بالمنيو الرقمي لـ ',
    qrDescSuffix: '. يمكنك تعديل الأسعار أو الوجبات في الحين بدون إعادة الطباعة!',
    qrCheck1: 'تعديل الأسعار والوجبات في الحين',
    qrCheck2: 'دعم لغات متعددة (FR, EN, AR) على هاتف الزبون',
    qrCheck3: 'قوالب PDF جاهزة للطباعة على الطاولات',
    qrScanHint: 'امسح بالكاميرا للطلب المباشر من الطاولة',
    qrZeroCommission: '0% عمولة',

    // Tab 3 Kitchen Dashboard
    kitchenTitle: 'نظرة عامة على المطبخ والطلبات',
    kitchenSubtitle: 'تذاكر مطبخ واضحة تتزامن تلقائياً مع الطلبات الواردة.',
    btnPrintSample: 'طباعة تذكرة تجريبية',
    soundActive: 'الصوت مفعّل',
    statusNew: 'جديد',
    statusPreparing: 'قيد التحضير',
    statusReady: 'جاهز',
    statusDelivered: 'تم التسليم',
    btnStartPreparing: 'بدء التحضير',
    btnMarkReady: 'تحديد كـ جاهز',
    btnMarkDelivered: 'تم التسليم',
    labelLocation: 'الموقع:',
    labelTotal: 'المجموع:',

    // Tab 4 ROI Calculator
    roiBadge: 'حاسبة التوفير التفاعلية',
    roiTitle: 'احسب كم يوفر مطعمك كل شهر',
    roiSubtitle: 'تقتطع منصات التوصيل التقليدية (مثل جلوفو أو أوبر إيتس) من 25% إلى 30% على كل طلب. شاهد الفارق فوراً مع اشتراك أمبليفاي ستوديو الثابت.',
    sliderDailyOrders: 'عدد الطلبات يومياً:',
    ordersPerDayUnit: 'طلب/يوم',
    sliderAvgValue: 'متوسط قيمة الطلب:',
    estMonthlyRev: 'المبيعات الشهرية التقديرية',
    perMonth: '/ شهر',
    deliveryAppsCost: 'عمولة تطبيقات التوصيل (28%)',
    amplifyCostLabel: 'تكلفة نظام أمبليفاي',
    netMonthlySavingsLabel: 'صافي التوفير الشهري',
    yearlySavingsNote1: 'هذا يعني أكثر من ',
    yearlySavingsNote2: ' من الأرباح الإضافية سنوياً في جيبك مباشرة!'
  }
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: {
      FR: 'Comment fonctionne la réception des commandes (WhatsApp & Écran Cuisine) ?',
      EN: 'How does order reception work (WhatsApp & Kitchen Screen)?',
      AR: 'كيف تعمل عملية استقبال الطلبات (واتساب وشاشة المطبخ)؟'
    },
    answer: {
      FR: 'Lorsque le client valide sa commande sur le menu digital QR, vous choisissez le canal de réception : soit un message WhatsApp structuré envoyé directement au restaurant, soit une transmission en direct sur votre écran de cuisine (KDS), soit les deux simultanément.',
      EN: 'When a customer orders via the digital QR menu, you choose how to receive it: as a structured WhatsApp message, live on your kitchen screen (KDS), or both simultaneously.',
      AR: 'عندما يختار الزبون طلباته من المنيو الرقمي، يمكنك اختيار استقبال الطلب إما كرسالة واتساب منظمة، أو مباشرة على شاشة المطبخ (KDS)، أو الطريقتين معاً.'
    }
  },
  {
    question: {
      FR: 'Est-ce vraiment 0% de commission par commande ?',
      EN: 'Is it truly 0% commission per order?',
      AR: 'هل هي حقاً 0% عمولة على الطلبات؟'
    },
    answer: {
      FR: 'Oui, à 100% ! Amplify Growth Studio facture un tarif d\'installation transparent et un abonnement fixe. Aucune commission n\'est prélevée sur vos ventes.',
      EN: 'Yes, 100%! Amplify Growth Studio charges a clear setup fee and flat monthly service. You never pay per-order commissions.',
      AR: 'نعم 100%! أمبليفاي تعتمد على اشتراك ثابت فقط، وكل أرباح المبيعات تبقى لك بالكامل.'
    }
  },
  {
    question: {
      FR: 'Ai-je besoin de matériel ou d\'équipement spécifique ?',
      EN: 'Do I need special hardware or equipment?',
      AR: 'هل أحتاج لأجهزة أو معدات خاصة؟'
    },
    answer: {
      FR: 'Non. Tout smartphone, tablette ou ordinateur équipé de WhatsApp convient. Vous pouvez éventuellement connecter une imprimante thermique pour les tickets de cuisine.',
      EN: 'No special hardware required. Any smartphone, tablet, or PC running WhatsApp works seamlessly. You can optionally attach a thermal printer for physical tickets.',
      AR: 'لا تطلب أي أجهزة خاصة. أي هاتف أو تابلت يحتوي على واتساب يكفي. كما يمكنك ربط طابعة إيصالات حرارية اختيارياً.'
    }
  },
  {
    question: {
      FR: 'En combien de temps mon restaurant peut-il être en ligne ?',
      EN: 'How fast can my restaurant go live?',
      AR: 'ما هي السرعة التي يمكن لمطعمي أن يبدأ فيها؟'
    },
    answer: {
      FR: 'Nos experts configurent votre menu digital et vos codes QR au Maroc en moins de 24 heures.',
      EN: 'Our team configures your digital QR menu in Morocco within 24 hours.',
      AR: 'يقوم فريقنا بإعداد المنظومة بالكامل والرمز QR في المغرب خلال أقل من 24 ساعة.'
    }
  },
  {
    question: {
      FR: 'Comment se passent les règlements et paiements des clients ?',
      EN: 'How do customer payments work?',
      AR: 'كيف تتم عملية دفع الحساب من قبل الزبائن؟'
    },
    answer: {
      FR: 'Vos clients vous paient directement (espèces à la livraison/sur place, ou virement bancaire). Amplify Growth Studio ne perçoit ni ne bloque jamais votre argent : 100% des règlements vont directement à votre établissement.',
      EN: 'Your guests pay you directly (cash on delivery/dine-in, or direct bank transfer). Amplify Growth Studio never handles or holds your funds—100% of payment goes straight to your restaurant.',
      AR: 'يدفع زبائنك لك مباشرة (نقداً عند الاستلام/في المطعم، أو تحويل بنكي). أمبليفاي لا تستلم ولا تحتجز أموالك مطلقاً: 100% من المبالغ تذهب لمطعمك مباشرة.'
    }
  },
  {
    question: {
      FR: 'Quelle est la différence entre le QR code standard et l\'Add-on QR Codes par Table ?',
      EN: 'What is the difference between standard QR code and Table-Specific QR Codes?',
      AR: 'ما الفرق بين رمز QR الأساسي وإضافة رموز QR لكل طاولة؟'
    },
    answer: {
      FR: 'Le forfait de base inclut un QR code général pour votre établissement. L\'add-on "QR Codes par Table" (+150 DH une seule fois) vous permet d\'avoir un QR code unique pour chaque table (ex: Table 1, Table 2, etc.), lié automatiquement au numéro de table dans chaque commande.',
      EN: 'The base package includes a standard QR code for your venue. The "Table-Specific QR Codes" add-on (+150 DH one-time) provides a unique QR code for each table (12, 15, 20+ tables), automatically linking the table number to every order.',
      AR: 'تتضمن الباقة الأساسية رمز QR عاماً لمطعمك. تسمح لك إضافة "رموز QR لكل طاولة" (150 درهم لمرة واحدة) بإنشاء كود فريد لكل طاولة (12، 15، 20 طاولة أو أكثر) مع ربط رقم الطاولة تلقائياً بكل طلب.'
    }
  },
  {
    question: {
      FR: 'Pourquoi choisir WhatsApp plutôt qu\'une application de livraison classique ?',
      EN: 'Why choose WhatsApp over a classic delivery app?',
      AR: 'لماذا تختار الطلب عبر واتساب بدلاً من تطبيقات التوصيل التقليدية؟'
    },
    answer: {
      FR: 'Avec les applications de livraison classiques (Glovo et autres), c\'est la plateforme qui garde le contact avec vos clients, vous ne connaissez jamais leurs coordonnées. Avec la commande via WhatsApp, chaque commande construit automatiquement votre propre base de clients avec leurs numéros de téléphone. Vous pouvez ensuite les recontacter directement pour des promotions, des nouveautés au menu, ou des offres spéciales, sans dépendre d\'une plateforme tierce ni payer de commission pour y accéder.',
      EN: 'With classic delivery apps (Glovo and others), the platform keeps the relationship with your customers, you never get their contact details. With WhatsApp ordering, every order automatically builds your own customer database with their phone numbers. You can then reach out directly for promotions, new menu items, or special offers, without depending on a third-party platform or paying commission to access them.',
      AR: 'مع تطبيقات التوصيل التقليدية (مثل غلوفو وغيرها)، تحتفظ المنصة بالصلة مع زبائنك ولا تحصل على بيانات تواصلهم أبداً. بينما مع الطلب عبر واتساب، يبني كل طلب تلقائياً قاعدة بيانات زبائنك الخاصة مع أرقام هواتفهم. يمكنك بعد ذلك التواصل معهم مباشرة لإرسال العروض، أطباق المنيو الجديدة، أو التخفيضات الخاصة دون الاعتماد على منصة خارجية أو دفع عمولة للوصول إليهم.'
    }
  }
];
