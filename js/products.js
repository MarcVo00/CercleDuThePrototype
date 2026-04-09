/* =============================================================
   PRODUCT CATALOG
   All categories and products for Le Cercle du Thé.
   Used by shop.js to render the catalog and filter by category.
   ============================================================= */

var CATALOG = {

  /* ---- Category tree ---- */
  categories: [
    {
      id: 'thes-en-vrac', label: 'Thés en Vrac', icon: '🍃',
      children: [
        { id: 'thes-noirs',            label: 'Thés Noirs' },
        { id: 'thes-noirs-aromatises', label: 'Thés Noirs Aromatisés' },
        { id: 'thes-verts',            label: 'Thés Verts' },
        { id: 'thes-verts-aromatises', label: 'Thés Verts Aromatisés' },
        { id: 'thes-blancs',           label: 'Thés Blancs' },
        { id: 'thes-blancs-aromatises',label: 'Thés Blancs Aromatisés' },
        { id: 'oolong',                label: 'Oolong' },
        { id: 'oolong-aromatises',     label: 'Oolong Aromatisés' },
        { id: 'pu-erh',                label: 'Pu-Erh' },
        { id: 'rooibos',               label: 'Rooibos' },
        { id: 'rooibos-aromatises',    label: 'Rooibos Aromatisés' },
        { id: 'infusions',             label: 'Infusions' },
        { id: 'infusions-fruitees',    label: 'Infusions Fruitées' },
        { id: 'autres',                label: 'Autres' },
      ]
    },
    { id: 'thes-bio',       label: 'Thés Bio',          icon: '🌿' },
    { id: 'thes-froids',    label: 'Thés Froids',       icon: '🧊' },
    { id: 'thes-en-sachets',label: 'Thés en Sachets',   icon: '☕' },
    { id: 'matcha',         label: 'Matcha',             icon: '🍵' },
    { id: 'nos-coffrets',   label: 'Nos Coffrets',       icon: '🎁' },
    { id: 'accessoires',    label: 'Accessoires',        icon: '🫖' },
    { id: 'confitures',     label: 'Confitures & Douceurs', icon: '🍯' },
    { id: 'epices',         label: 'Épices',             icon: '🌶️' },
  ],

  /* ---- Products ---- */
  products: [

    // ── THÉS NOIRS ──────────────────────────────────────────────
    {
      id: 'tn-001', name: "Yunnan d'Or",
      category: 'thes-en-vrac', sub: 'thes-noirs',
      origin: 'Yunnan · Chine', price: 8.50, unit: '100g',
      desc: "Thé noir aux notes boisées et légèrement maltées. Récolte de printemps. Idéal le matin.",
      long: "Ce thé noir du Yunnan est issu d'une récolte de printemps sur les flancs montagneux de la province. Ses feuilles dorées donnent une liqueur ambrée aux arômes boisés, maltés et légèrement épicés. Une tasse généreuse pour bien démarrer la journée.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#3d2b1a,#7a4f2e)', emoji: '☕',
      image: 'assets/Yunnan.jpeg'
    },
    {
      id: 'tn-002', name: 'Darjeeling FTGFOP1',
      category: 'thes-en-vrac', sub: 'thes-noirs',
      origin: 'Darjeeling · Inde', price: 9.50, unit: '50g',
      desc: "Le « Champagne des thés ». Première récolte, notes muscatées et florales.",
      long: "Récolté en mars lors de la First Flush, ce Darjeeling FTGFOP1 (Finest Tippy Golden Flowery Orange Pekoe) offre une infusion cuivrée légère aux arômes complexes de muscat, de fleurs et de noisette fraîche. Un grand cru.",
      badges: [], bg: 'linear-gradient(135deg,#4a3020,#8a6040)', emoji: '🌿'
    },
    {
      id: 'tn-003', name: 'Assam TGFOP',
      category: 'thes-en-vrac', sub: 'thes-noirs',
      origin: 'Assam · Inde', price: 7.50, unit: '100g',
      desc: "Thé noir puissant aux notes maltées et terreuses. Idéal avec du lait.",
      long: "L'Assam est l'un des thés noirs les plus corsés du monde. Cultivé dans la plaine alluviale du Brahmapoutre, ce TGFOP donne une liqueur brun-roux intense, parfaite pour le petit-déjeuner avec un nuage de lait.",
      badges: [], bg: 'linear-gradient(135deg,#2d1a0d,#5a3520)', emoji: '☕'
    },
    {
      id: 'tn-004', name: 'Lapsang Souchong',
      category: 'thes-en-vrac', sub: 'thes-noirs',
      origin: 'Fujian · Chine', price: 9.00, unit: '50g',
      desc: "Thé fumé emblématique. Notes de pin, fumée et bois. Un caractère unique.",
      long: "Ce thé noir du Fujian est séché sur des braises de pin. Son arôme fumé intense et ses notes de résine en font un thé très particulier, adoré des amateurs de saveurs originales. À essayer sans modération.",
      badges: [], bg: 'linear-gradient(135deg,#1a0d05,#4a2a10)', emoji: '🔥'
    },

    // ── THÉS NOIRS AROMATISÉS ────────────────────────────────────
    {
      id: 'tna-001', name: 'Earl Grey Bergamote',
      category: 'thes-en-vrac', sub: 'thes-noirs-aromatises',
      origin: 'Mélange · Asie', price: 7.00, unit: '100g',
      desc: "Le classique anglais. Thé noir parfumé à la bergamote. Arôme frais et élégant.",
      long: "L'Earl Grey est sans doute le thé le plus connu au monde. Notre version associe un thé noir corsé à un parfum naturel de bergamote sicilienne. Saveur citronnée et florale, à déguster seul ou avec un nuage de lait.",
      badges: [], bg: 'linear-gradient(135deg,#2a1a3d,#5a3a7a)', emoji: '🍋'
    },
    {
      id: 'tna-002', name: 'Thé des Écureuils',
      category: 'thes-en-vrac', sub: 'thes-noirs-aromatises',
      origin: 'Aromatisé', price: 7.90, unit: '50g',
      desc: "Mélange automnal aux notes de noisette, caramel et vanille. Un incontournable.",
      long: "Notre création signature. Ce mélange de thé noir aromatisé évoque les promenades d'automne avec ses notes gourmandes de noisette grillée, de caramel et de vanille naturelle. L'un de nos best-sellers.",
      badges: ['new'], bg: 'linear-gradient(135deg,#4a3010,#8a6020)', emoji: '🐿️',
      image: 'assets/The-des-Ecureuils.jpeg'
    },
    {
      id: 'tna-003', name: 'Chai Épicé',
      category: 'thes-en-vrac', sub: 'thes-noirs-aromatises',
      origin: 'Mélange · Inde', price: 8.00, unit: '100g',
      desc: "Mélange chaleureux de cannelle, cardamome, gingembre et poivre noir.",
      long: "Un chai généreux et réconfortant inspiré des recettes indiennes traditionnelles. Ce mélange de thé noir Assam et d'épices entières se prépare idéalement avec du lait chaud et un peu de miel pour un chaï latte maison parfait.",
      badges: [], bg: 'linear-gradient(135deg,#3d1a0d,#7a3a1a)', emoji: '🌶️'
    },
    {
      id: 'tna-004', name: 'Thé de Noël',
      category: 'thes-en-vrac', sub: 'thes-noirs-aromatises',
      origin: 'Aromatisé', price: 8.50, unit: '50g',
      desc: "Mélange festif aux notes d'orange, cannelle et amande. Idéal pour les fêtes.",
      long: "Un thé qui sent bon les fêtes. Ce mélange de thé noir aromatisé aux zestes d'orange, bâtons de cannelle et amandes grillées embaumerait n'importe quelle cuisine de ses parfums chaleureux.",
      badges: ['new'], bg: 'linear-gradient(135deg,#4a1a0a,#8a3520)', emoji: '🎄'
    },

    // ── THÉS VERTS ───────────────────────────────────────────────
    {
      id: 'tv-001', name: 'Sencha Uchiyama',
      category: 'thes-en-vrac', sub: 'thes-verts',
      origin: 'Uchiyama · Japon', price: 11.00, unit: '50g',
      desc: "Sencha premium aux notes végétales, fraîches et légèrement marines. Umami délicat.",
      long: "Ce sencha de la région d'Uchiyama (préfecture de Fukuoka) est récolté à la main au printemps. Ses feuilles fines donnent une liqueur vert clair aux notes fraîches d'herbe, d'océan et de légumes vapeur. Un classique japonais d'exception.",
      badges: [], bg: 'linear-gradient(135deg,#1a3d10,#3a7a25)', emoji: '🍵'
    },
    {
      id: 'tv-002', name: 'Gyokuro Impérial',
      category: 'thes-en-vrac', sub: 'thes-verts',
      origin: 'Uji · Japon', price: 18.00, unit: '30g',
      desc: "Thé vert d'exception cultivé à l'ombre. Umami intense, douceur incomparable.",
      long: "Le Gyokuro (« rosée de jade ») est cultivé sous ombrière pendant 3 semaines avant la récolte, ce qui concentre la chlorophylle et la théanine. Le résultat est un thé d'une douceur et d'un umami incomparables. À infuser à basse température (50-60°C).",
      badges: [], bg: 'linear-gradient(135deg,#0d2a05,#2a6010)', emoji: '👑'
    },
    {
      id: 'tv-003', name: 'Genmaicha',
      category: 'thes-en-vrac', sub: 'thes-verts',
      origin: 'Japon', price: 7.50, unit: '100g',
      desc: "Thé vert mélangé à du riz grillé soufflé. Notes grillées, légèrement noisettées.",
      long: "Le Genmaicha est un thé vert japonais mélangé à du riz brun grillé et soufflé. Ses notes grillées et légèrement noisettées en font un thé doux et accessible, parfait pour l'après-midi.",
      badges: [], bg: 'linear-gradient(135deg,#2a3010,#5a6020)', emoji: '🌾'
    },
    {
      id: 'tv-004', name: 'Dragon Well (Longjing)',
      category: 'thes-en-vrac', sub: 'thes-verts',
      origin: 'Zhejiang · Chine', price: 13.00, unit: '50g',
      desc: "Grand cru chinois aux feuilles plates. Saveur douce, notes châtaigne et végétales.",
      long: "Le Longjing (« Puits du Dragon ») est l'un des grands crus de la thé culture chinoise. Ses feuilles plates sont poêlées à la main. La liqueur est dorée-verte avec des notes douces de châtaigne, de végétal frais et une légère rondeur.",
      badges: [], bg: 'linear-gradient(135deg,#1a3a20,#3a7a45)', emoji: '🐉'
    },

    // ── THÉS VERTS AROMATISÉS ────────────────────────────────────
    {
      id: 'tva-001', name: 'Thé Vert Mangue',
      category: 'thes-en-vrac', sub: 'thes-verts-aromatises',
      origin: 'Aromatisé', price: 7.50, unit: '50g',
      desc: "Thé vert parfumé aux arômes exotiques de mangue mûre. Frais et fruité.",
      long: "Un thé vert de Chine aromatisé à la mangue naturelle. La base végétale et légère du thé vert s'associe parfaitement à la douceur tropicale de la mangue mûre. Délicieux chaud ou en thé glacé.",
      badges: [], bg: 'linear-gradient(135deg,#3d3010,#7a6520)', emoji: '🥭'
    },
    {
      id: 'tva-002', name: 'Thé Vert Jasmin Grand Cru',
      category: 'thes-en-vrac', sub: 'thes-verts-aromatises',
      origin: 'Fujian · Chine', price: 9.00, unit: '50g',
      desc: "Thé vert traditionnel parfumé aux fleurs de jasmin fraîches. Floral et délicat.",
      long: "Ce jasmin grand cru est préparé selon la méthode traditionnelle : les feuilles de thé sont mises en contact avec des fleurs de jasmin fraîches plusieurs fois de suite. Le résultat est un thé d'une finesse florale exceptionnelle.",
      badges: [], bg: 'linear-gradient(135deg,#2a3d1a,#5a7a3a)', emoji: '🌸'
    },

    // ── THÉS BLANCS ──────────────────────────────────────────────
    {
      id: 'tb-001', name: 'Pai Mu Tan Bio',
      category: 'thes-en-vrac', sub: 'thes-blancs',
      origin: 'Fujian · Chine', price: 10.00, unit: '50g',
      desc: "Thé blanc doux et floral. Bourgeons et feuilles séchées naturellement. Bio certifié.",
      long: "Le Pai Mu Tan (« Pivoine Blanche ») est composé de bourgeons et de deux feuilles récoltés au printemps et séchés naturellement. Sa liqueur pâle dégage des arômes floraux et de poire fraîche. Certifié biologique.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#c8c0a8,#e8dcc0)', emoji: '🌺'
    },
    {
      id: 'tb-002', name: 'Yin Zhen (Aiguilles d\'Argent)',
      category: 'thes-en-vrac', sub: 'thes-blancs',
      origin: 'Fujian · Chine', price: 22.00, unit: '30g',
      desc: "Le plus raffiné des thés blancs. Bourgeons argentés. Saveur suave, notes de miel.",
      long: "Le Yin Zhen (« Aiguilles d'Argent ») est composé exclusivement de bourgeons non ouverts, couverts de fins duvet blanc argenté. C'est l'un des thés les plus rares et les plus précieux au monde. Sa liqueur pâle révèle des notes de miel, de fleurs et de melon.",
      badges: [], bg: 'linear-gradient(135deg,#c8c0b0,#e0d8c8)', emoji: '🥈'
    },
    {
      id: 'tb-003', name: 'Thé Blanc Pêche & Rose',
      category: 'thes-en-vrac', sub: 'thes-blancs-aromatises',
      origin: 'Aromatisé', price: 10.50, unit: '50g',
      desc: "Thé blanc délicat parfumé à la pêche et aux pétales de rose. Raffinement absolu.",
      long: "La légèreté du thé blanc rencontre la douceur de la pêche et la grâce de la rose. Un thé aussi beau dans la tasse que dans la théière.",
      badges: [], bg: 'linear-gradient(135deg,#3d1a2a,#8a4060)', emoji: '🌹'
    },

    // ── OOLONG ───────────────────────────────────────────────────
    {
      id: 'oo-001', name: 'Ti Guan Yin',
      category: 'thes-en-vrac', sub: 'oolong',
      origin: 'Fujian · Chine', price: 12.00, unit: '50g',
      desc: "Oolong semi-fermenté aux notes florales et d'orchidée. Un classique intemporel.",
      long: "Le Ti Guan Yin (« Déesse de Fer de la Miséricorde ») est l'un des oolongs les plus célèbres de Chine. Faiblement oxydé, ses feuilles roulées en boules révèlent à l'infusion des arômes floraux d'orchidée, de lys et de fruits à peau blanche.",
      badges: [], bg: 'linear-gradient(135deg,#2a4a20,#5a8a45)', emoji: '🌼'
    },
    {
      id: 'oo-002', name: 'Oolong Fleur de Sureau',
      category: 'thes-en-vrac', sub: 'oolong-aromatises',
      origin: 'Aromatisé', price: 9.50, unit: '50g',
      desc: "Oolong délicat parfumé aux fleurs de sureau. Notes florales et légèrement mielleuses.",
      long: "Un oolong léger et parfumé aux fleurs de sureau fraîches. La semi-oxydation de la base apporte une rondeur fruitée qui s'harmonise parfaitement avec le côté floral et mielleux du sureau.",
      badges: [], bg: 'linear-gradient(135deg,#3a2a4a,#7a5a8a)', emoji: '🌸'
    },
    {
      id: 'oo-003', name: 'Sang du Soleil',
      category: 'thes-en-vrac', sub: 'oolong-aromatises',
      origin: 'Aromatisé', price: 11.00, unit: '50g',
      desc: "Oolong aromatisé aux fruits rouges et hibiscus. Couleur rouge sang, saveur intense.",
      long: "Notre création signature. Cet oolong aromatisé aux fruits rouges, hibiscus et pétales de fleurs offre une couleur rouge profonde et une saveur fruitée et légèrement acidulée. Excellent chaud ou en iced tea.",
      badges: [], bg: 'linear-gradient(135deg,#4a0a0a,#8a2020)', emoji: '🌺'
    },

    // ── PU-ERH ───────────────────────────────────────────────────
    {
      id: 'pe-001', name: 'Pu-Erh Impérial Shou',
      category: 'thes-en-vrac', sub: 'pu-erh',
      origin: 'Yunnan · Chine', price: 11.00, unit: '50g',
      desc: "Pu-erh fermenté (shou). Notes terreuses, boisées et légèrement camphrées. Digestif.",
      long: "Le pu-erh shou (cuit) subit une fermentation accélérée qui lui confère ses arômes caractéristiques de sous-bois, de terre humide et de bois. Traditionnellement utilisé pour favoriser la digestion, il se boit nature.",
      badges: [], bg: 'linear-gradient(135deg,#1a0d1a,#4a2a4a)', emoji: '🔶'
    },
    {
      id: 'pe-002', name: 'Pu-Erh Galette 2018',
      category: 'thes-en-vrac', sub: 'pu-erh',
      origin: 'Yunnan · Chine', price: 38.00, unit: '357g',
      desc: "Galette de pu-erh sheng (cru) millésimé 2018. Notes boisées et florales évolutives.",
      long: "Ce pu-erh sheng (cru) pressé en galette de 357g est millésimé 2018. Il continue de se transformer et de gagner en complexité avec le temps, comme un grand vin. Actuellement : notes boisées, légèrement astringentes et florales.",
      badges: [], bg: 'linear-gradient(135deg,#2a1a0d,#5a3a20)', emoji: '🫚'
    },

    // ── ROOIBOS ──────────────────────────────────────────────────
    {
      id: 'ro-001', name: 'Rooibos Nature Bio',
      category: 'thes-en-vrac', sub: 'rooibos',
      origin: 'Cederberg · Afrique du Sud', price: 6.00, unit: '100g',
      desc: "Rooibos pur, sans caféine. Notes douces et légèrement vanillées. Riche en antioxydants.",
      long: "Le rooibos (« buisson rouge ») provient des montagnes du Cederberg en Afrique du Sud. Cette tisane naturellement sans caféine et riche en antioxydants offre une saveur douce, légèrement sucrée et vanillée. Idéal pour tous, enfants compris.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#4a2a0d,#8a5a20)', emoji: '🍂'
    },
    {
      id: 'ro-002', name: 'Rooibos Vanille',
      category: 'thes-en-vrac', sub: 'rooibos-aromatises',
      origin: 'Aromatisé · Afrique du Sud', price: 6.50, unit: '100g',
      desc: "Rooibos aromatisé à la vanille naturelle. Doux, réconfortant, idéal le soir.",
      long: "Notre rooibos bio aromatisé à la vanille naturelle de Madagascar est l'un de nos thés les plus populaires. Sa douceur naturelle et ses notes crémeuses en font le compagnon idéal des soirées d'hiver.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#3d2010,#7a4520)', emoji: '🍮'
    },
    {
      id: 'ro-003', name: 'Rooibos Caramel Fleur de Sel',
      category: 'thes-en-vrac', sub: 'rooibos-aromatises',
      origin: 'Aromatisé', price: 7.00, unit: '100g',
      desc: "Mélange gourmand de rooibos, caramel et fleur de sel. Saveur dessert.",
      long: "Un rooibos gourmand aux accents de caramel au beurre salé. La fleur de sel vient relever la douceur du caramel pour un résultat complexe et addictif. À boire seul, en dessert.",
      badges: [], bg: 'linear-gradient(135deg,#4a3010,#9a6520)', emoji: '🍮'
    },

    // ── INFUSIONS ────────────────────────────────────────────────
    {
      id: 'in-001', name: 'Camomille Bio',
      category: 'thes-en-vrac', sub: 'infusions',
      origin: 'Europe · Certifié Bio', price: 5.50, unit: '50g',
      desc: "Fleurs de camomille biologiques. Apaisante et douce. Idéale avant le coucher.",
      long: "Nos fleurs de camomille romaine sont certifiées biologiques et récoltées au sommet de leur floraison. Cette infusion classique est réputée pour ses propriétés apaisantes et digestives.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#3d3d10,#7a7a20)', emoji: '🌼'
    },
    {
      id: 'in-002', name: 'Verveine Menthe',
      category: 'thes-en-vrac', sub: 'infusions',
      origin: 'Mélange · Europe', price: 5.00, unit: '50g',
      desc: "Association fraîche de verveine citronnée et de menthe poivrée. Digestive et vivifiante.",
      long: "L'alliance parfaite de la verveine citronnée et de la menthe poivrée. Fraîche et tonique, cette infusion est idéale après les repas pour favoriser la digestion.",
      badges: [], bg: 'linear-gradient(135deg,#1a3d1a,#3a7a3a)', emoji: '🌿'
    },
    {
      id: 'in-003', name: 'Tilleul Miel',
      category: 'thes-en-vrac', sub: 'infusions',
      origin: 'Europe', price: 5.50, unit: '50g',
      desc: "Fleurs de tilleul aux notes mielleuses. Calmante et réconfortante.",
      long: "Les fleurs de tilleul séchées libèrent des arômes doux et mielleaux caractéristiques. Cette infusion traditionnellement calmante est parfaite le soir pour préparer au sommeil.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#3a3a10,#7a7030)', emoji: '🌻'
    },
    {
      id: 'in-004', name: 'Hibiscus Fruits Rouges',
      category: 'thes-en-vrac', sub: 'infusions-fruitees',
      origin: 'Mélange', price: 6.00, unit: '100g',
      desc: "Infusion fruitée à base d'hibiscus. Couleur rouge vif, saveur acidulée et fruitée.",
      long: "Cette infusion à base de fleurs d'hibiscus et de fruits rouges (framboises, cassis, fraises) offre une magnifique couleur rouge-pourpre et une saveur fruitée et légèrement acidulée. Délicieuse chaude ou glacée.",
      badges: [], bg: 'linear-gradient(135deg,#4a0a1a,#8a1a3a)', emoji: '🫐'
    },
    {
      id: 'in-005', name: 'Citron Gingembre Bio',
      category: 'thes-en-vrac', sub: 'infusions-fruitees',
      origin: 'Mélange · Bio', price: 6.50, unit: '50g',
      desc: "Infusion tonique au citron et gingembre. Vivifiante et chaleureuse.",
      long: "Un mélange tonique et revigorant de citron séché, gingembre et hibiscus. Idéale en hiver pour booster le système immunitaire. Peut se boire chaude ou froide.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#3d3d0d,#7a7a1a)', emoji: '🍋'
    },

    // ── THÉS BIO ─────────────────────────────────────────────────
    {
      id: 'bio-001', name: 'English Breakfast Bio',
      category: 'thes-bio', sub: null,
      origin: 'Mélange · Asie', price: 7.00, unit: '100g',
      desc: "Mélange corsé et aromatique de thés noirs bio. Idéal le matin avec ou sans lait.",
      long: "Notre English Breakfast biologique est un mélange généreux de thés noirs d'Inde et de Ceylan certifiés bio. Corsé, aromatique et malté, il se boit nature ou avec un peu de lait.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#2d1a0d,#5a3520)', emoji: '☕',
      variants: [
        { label: '100g – En vrac', price: 7.00 },
        { label: '12 sachets',     price: 8.00 }
      ]
    },
    {
      id: 'bio-002', name: 'Sencha Bio',
      category: 'thes-bio', sub: null,
      origin: 'Japon', price: 10.00, unit: '50g',
      desc: "Sencha japonais certifié biologique. Saveur fraîche, végétale, légèrement sucrée.",
      long: "Ce sencha japonais certifié biologique provient de plantations cultivées sans pesticides dans les collines de Shizuoka. Sa liqueur vert clair dégage des arômes frais d'herbe, d'umami et de légumes vapeur.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#1a3d10,#3a7a25)', emoji: '🍵'
    },
    {
      id: 'bio-003', name: 'Rooibos Bio Nature',
      category: 'thes-bio', sub: null,
      origin: 'Afrique du Sud', price: 6.00, unit: '100g',
      desc: "Rooibos certifié biologique. Saveur douce et naturelle, sans caféine.",
      long: "Un rooibos pur certifié biologique, sans aucun additif. Naturellement sans caféine, il est riche en antioxydants et en minéraux. Sa saveur douce et légèrement sucrée en fait une tisane pour toute la famille.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#4a2a0d,#8a5a20)', emoji: '🌿'
    },

    // ── THÉS FROIDS ──────────────────────────────────────────────
    {
      id: 'tf-001', name: 'Thé Froid Pêche',
      category: 'thes-froids', sub: null,
      origin: 'Aromatisé', price: 8.00, unit: '50g',
      desc: "Mélange spécial infusion à froid. Notes de pêche juteuse. Parfait en pichet l'été.",
      long: "Ce mélange est formulé spécialement pour une infusion à froid (cold brew) de 8h au réfrigérateur. Notes de pêche juteuse et de fleurs de sureau. Servir sur glaçons avec une tranche de citron.",
      badges: [], bg: 'linear-gradient(135deg,#3d2a10,#8a6030)', emoji: '🍑'
    },
    {
      id: 'tf-002', name: 'Thé Froid Citron Gingembre',
      category: 'thes-froids', sub: null,
      origin: 'Aromatisé', price: 8.00, unit: '50g',
      desc: "Infusion froide tonique au citron et gingembre. Désaltérante et vivifiante.",
      long: "Un mélange pétillant et tonique spécialement conçu pour le cold brew. Le gingembre apporte une chaleur légère qui contraste agréablement avec la fraîcheur du service glacé.",
      badges: [], bg: 'linear-gradient(135deg,#3d3d0d,#7a7a1a)', emoji: '🍋'
    },
    {
      id: 'tf-003', name: 'Thé Froid Framboise Hibiscus',
      category: 'thes-froids', sub: null,
      origin: 'Aromatisé', price: 8.50, unit: '50g',
      desc: "Mélange fruité pour cold brew. Framboise, hibiscus et fleurs. Couleur rosée magnifique.",
      long: "Ce mélange pour cold brew est aussi beau que bon. L'hibiscus et la framboise donnent une couleur rose intense et une saveur fruitée et légèrement acidulée. Succès garanti en carafe.",
      badges: [], bg: 'linear-gradient(135deg,#4a0a2a,#8a2055)', emoji: '🫐'
    },

    // ── THÉS EN SACHETS ──────────────────────────────────────────
    {
      id: 'sac-001', name: 'English Breakfast – 12 sachets',
      category: 'thes-en-sachets', sub: null,
      origin: 'Mélange · Asie', price: 8.00, unit: '12 sachets',
      desc: "Notre mélange English Breakfast en sachets pyramidaux. Pratique et savoureux.",
      long: "La praticité de nos sachets pyramidaux permet aux feuilles de thé de s'épanouir pleinement. Vous retrouvez toute la qualité de notre mélange English Breakfast en format nomade.",
      badges: [], bg: 'linear-gradient(135deg,#2d1a0d,#5a3520)', emoji: '☕'
    },
    {
      id: 'sac-002', name: 'Earl Grey – 12 sachets',
      category: 'thes-en-sachets', sub: null,
      origin: 'Mélange', price: 8.00, unit: '12 sachets',
      desc: "Earl Grey classique en sachets pyramidaux. Bergamote fraîche.",
      long: "Notre Earl Grey en sachets pyramidaux. Le même thé de qualité, dans un format pratique pour le bureau ou le voyage.",
      badges: [], bg: 'linear-gradient(135deg,#2a1a3d,#5a3a7a)', emoji: '🍋'
    },
    {
      id: 'sac-003', name: 'Camomille Bio – 20 sachets',
      category: 'thes-en-sachets', sub: null,
      origin: 'Europe', price: 7.50, unit: '20 sachets',
      desc: "Fleurs de camomille bio en sachets. Apaisante et douce pour le soir.",
      long: "Nos sachets de camomille bio sont remplis de fleurs entières pour une infusion optimale. Certifiés biologiques, ils sont idéaux pour les familles.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#3d3d10,#7a7a20)', emoji: '🌼'
    },
    {
      id: 'sac-004', name: 'Chai Épicé – 12 sachets',
      category: 'thes-en-sachets', sub: null,
      origin: 'Mélange · Inde', price: 8.50, unit: '12 sachets',
      desc: "Notre chai épicé en sachets. Réchauffez-vous avec cannelle, cardamome et gingembre.",
      long: "Tous les arômes envoûtants de notre chai épicé en format sachet. Idéal avec du lait chaud ou du lait végétal pour un chai latte maison.",
      badges: [], bg: 'linear-gradient(135deg,#3d1a0d,#7a3a1a)', emoji: '🌶️'
    },

    // ── MATCHA ───────────────────────────────────────────────────
    {
      id: 'mat-001', name: 'Matcha Grade Cérémonie',
      category: 'matcha', sub: null,
      origin: 'Uji · Japon', price: 18.00, unit: '30g',
      desc: "Matcha de grade cérémonie. Couleur verte éclatante, saveur umami intense.",
      long: "Notre matcha de grade cérémonie est issu de feuilles de thé vert cultivées à l'ombre dans la région d'Uji. Broyées lentement sur pierre de granit, elles donnent une poudre ultra-fine d'un vert éclatant. Préparer selon la méthode traditionnelle avec un chasen.",
      badges: [], bg: 'linear-gradient(135deg,#1a3d10,#3a7a25)', emoji: '🍵'
    },
    {
      id: 'mat-002', name: 'Matcha Premium Bio',
      category: 'matcha', sub: null,
      origin: 'Uji · Japon', price: 14.00, unit: '30g',
      desc: "Matcha bio de qualité supérieure. Idéal pour lattes et pâtisseries.",
      long: "Notre matcha bio est idéal aussi bien pour la dégustation traditionnelle que pour la cuisine (gâteaux, lattes, smoothies). Sa belle couleur verte et son arôme végétal et légèrement sucré en font un ingrédient polyvalent.",
      badges: ['bio'], bg: 'linear-gradient(135deg,#1a4a10,#3a8a25)', emoji: '🍵'
    },
    {
      id: 'mat-003', name: 'Matcha Coffret Amateur',
      category: 'matcha', sub: null,
      origin: 'Japon', price: 69.00, unit: 'Coffret',
      desc: "Coffret complet : matcha premium bio, chasen, chashaku et porte-fouet artisanal.",
      long: "Le cadeau idéal pour découvrir le rituel du matcha. Ce coffret contient : 1 boîte de matcha premium bio (30g), 1 chasen (fouet en bambou à 80 brins), 1 chashaku (cuillère en bambou), 1 porte-fouet artisanal. Prêt pour la cérémonie.",
      badges: ['new'], bg: 'linear-gradient(135deg,#1a3d10,#3a7a25)', emoji: '🎋'
    },

    // ── COFFRETS ─────────────────────────────────────────────────
    {
      id: 'cof-001', name: 'Coffret Découverte Thés Noirs',
      category: 'nos-coffrets', sub: null,
      origin: 'Sélection', price: 35.00, unit: 'Coffret',
      desc: "4 thés noirs d'exception : Darjeeling, Assam, Yunnan et Earl Grey.",
      long: "Ce coffret est idéal pour les amateurs de thés noirs. Il contient 4 boîtes de 25g de nos meilleurs thés noirs : Darjeeling FTGFOP1, Assam TGFOP, Yunnan d'Or et Earl Grey Bergamote. Avec livret de dégustation.",
      badges: [], bg: 'linear-gradient(135deg,#2d1a0d,#5a3520)', emoji: '🎁'
    },
    {
      id: 'cof-002', name: 'Coffret Découverte du Monde',
      category: 'nos-coffrets', sub: null,
      origin: 'Sélection Mondiale', price: 45.00, unit: 'Coffret',
      desc: "Tour du monde en 6 thés : Japon, Chine, Inde, Taïwan, Afrique du Sud. Avec livret.",
      long: "Partez à la découverte du monde du thé avec ce coffret 6 thés : Sencha du Japon, Longjing de Chine, Darjeeling d'Inde, Ti Guan Yin de Taïwan, Rooibos d'Afrique du Sud et un thé surprise du mois. Avec livret d'initiation au monde du thé (32 pages).",
      badges: [], bg: 'linear-gradient(135deg,#1a2a3d,#3a5a7a)', emoji: '🌍'
    },
    {
      id: 'cof-003', name: 'Coffret Bien-Être',
      category: 'nos-coffrets', sub: null,
      origin: 'Sélection', price: 38.00, unit: 'Coffret',
      desc: "5 infusions et thés bien-être : Camomille, Tilleul, Rooibos, Verveine et Thé Vert.",
      long: "Ce coffret bien-être rassemble 5 de nos meilleures tisanes et thés : Camomille bio, Tilleul miel, Rooibos nature bio, Verveine menthe et Sencha bio. Idéal pour prendre soin de soi.",
      badges: [], bg: 'linear-gradient(135deg,#1a3a1a,#3a7a3a)', emoji: '🧘'
    },
    {
      id: 'cof-004', name: 'Coffret Noël',
      category: 'nos-coffrets', sub: null,
      origin: 'Édition Limitée', price: 55.00, unit: 'Coffret',
      desc: "Édition limitée de Noël. 5 thés festifs + surprise. Emballage cadeau inclus.",
      long: "Notre coffret de Noël en édition limitée contient 5 thés sélectionnés pour les fêtes, dans un bel emballage cadeau. Un cadeau original et gourmand pour les amateurs de thé.",
      badges: ['new'], bg: 'linear-gradient(135deg,#4a0a0a,#8a2020)', emoji: '🎄'
    },

    // ── ACCESSOIRES ──────────────────────────────────────────────
    {
      id: 'acc-001', name: 'Chasen (Fouet à Matcha)',
      category: 'accessoires', sub: null,
      origin: 'Japon · Artisanal', price: 22.00, unit: 'Pièce',
      desc: "Fouet en bambou traditionnel pour préparer le matcha. 80 brins, qualité cérémonielle.",
      long: "Ce chasen artisanal japonais à 80 brins est taillé dans un seul morceau de bambou. Essentiel pour préparer le matcha selon la tradition. Compatible avec notre porte-chasen.",
      badges: [], bg: 'linear-gradient(135deg,#3d3010,#7a6020)', emoji: '🎋'
    },
    {
      id: 'acc-002', name: 'Boîte à Thé Hermétique',
      category: 'accessoires', sub: null,
      origin: 'Chine', price: 15.00, unit: 'Pièce',
      desc: "Boîte en fer blanc hermétique pour conserver vos thés. Différents coloris.",
      long: "Cette boîte en fer blanc avec couvercle hermétique protège vos thés de la lumière, de l'humidité et des odeurs. Contenance 100g environ. Disponible en plusieurs coloris.",
      badges: [], bg: 'linear-gradient(135deg,#1a2a3d,#3a5a7a)', emoji: '🫙'
    },
    {
      id: 'acc-003', name: 'Filtre à Thé Inox',
      category: 'accessoires', sub: null,
      origin: 'Europe', price: 8.00, unit: 'Pièce',
      desc: "Filtre à thé en inox réutilisable. Maille fine, compatible avec toutes les théières.",
      long: "Ce filtre à thé en acier inoxydable est durable, facile à nettoyer et ne laisse aucun arrière-goût. Sa maille ultra-fine retient même les fines particules de matcha. Un indispensable zéro déchet.",
      badges: [], bg: 'linear-gradient(135deg,#2a2a2a,#5a5a5a)', emoji: '⚙️'
    },
    {
      id: 'acc-004', name: 'Sablier à Thé 3 minutes',
      category: 'accessoires', sub: null,
      origin: 'Europe · Artisanal', price: 12.00, unit: 'Pièce',
      desc: "Sablier élégant en bois et verre pour chronométrer parfaitement votre infusion.",
      long: "Ce joli sablier en bois d'érable et verre soufflé mesure exactement 3 minutes, le temps idéal pour la plupart des thés noirs et des infusions. Un accessoire aussi décoratif qu'utile.",
      badges: [], bg: 'linear-gradient(135deg,#3d2010,#7a4020)', emoji: '⏳'
    },

    // ── CONFITURES & DOUCEURS ────────────────────────────────────
    {
      id: 'conf-001', name: 'Confiture Thé Vert Citron',
      category: 'confitures', sub: null,
      origin: 'Artisanal · Suisse', price: 9.50, unit: '200g',
      desc: "Confiture artisanale au thé vert et zeste de citron. Originale et délicieuse.",
      long: "Cette confiture artisanale est préparée avec notre thé vert Sencha et des zestes de citron bio. Originale et légèrement amère, elle est parfaite sur des toasts au beurre ou avec un fromage frais.",
      badges: [], bg: 'linear-gradient(135deg,#2a3d10,#5a7a25)', emoji: '🍋'
    },
    {
      id: 'conf-002', name: 'Confiture Earl Grey Bergamote',
      category: 'confitures', sub: null,
      origin: 'Artisanal · Suisse', price: 9.50, unit: '200g',
      desc: "L'essence de l'Earl Grey en confiture. Notes de bergamote et thé noir. Parfaite au petit-déjeuner.",
      long: "L'Earl Grey sous une forme inattendue. Cette confiture artisanale capture les arômes caractéristiques de la bergamote et du thé noir. Exquise sur du pain grillé ou incorporée dans des pâtisseries.",
      badges: [], bg: 'linear-gradient(135deg,#2a1a3d,#5a3a7a)', emoji: '🍵'
    },
    {
      id: 'conf-003', name: 'Miel de Fleurs Alpin',
      category: 'confitures', sub: null,
      origin: 'Suisse · Alpes', price: 11.00, unit: '250g',
      desc: "Miel artisanal de fleurs alpines suisses. Parfait avec nos tisanes.",
      long: "Ce miel de fleurs alpines est produit par des apiculteurs suisses en altitude. Sa saveur florale et complexe se marie parfaitement avec nos thés et tisanes.",
      badges: [], bg: 'linear-gradient(135deg,#4a3010,#9a6520)', emoji: '🍯'
    },

    // ── ÉPICES ───────────────────────────────────────────────────
    {
      id: 'epi-001', name: 'Mélange Chai Épices',
      category: 'epices', sub: null,
      origin: 'Inde · Artisanal', price: 8.00, unit: '50g',
      desc: "Mélange d'épices pour chai maison : cannelle, cardamome, gingembre, poivre noir.",
      long: "Ce mélange d'épices entières et moulues vous permet de préparer votre propre chai maison avec n'importe quel thé noir. Cannelle de Ceylan, cardamome verte, gingembre séché, poivre noir et clou de girofle.",
      badges: [], bg: 'linear-gradient(135deg,#4a1a0d,#8a3a1a)', emoji: '🌶️'
    },
    {
      id: 'epi-002', name: 'Poivre de Sichuan',
      category: 'epices', sub: null,
      origin: 'Sichuan · Chine', price: 7.50, unit: '30g',
      desc: "Poivre de Sichuan authentique. Notes d'agrumes, engourdissement subtil. Unique.",
      long: "Le poivre de Sichuan n'est pas un vrai poivre mais une baie à la saveur unique : notes d'agrumes, légère sensation d'engourdissement sur la langue. Idéal en cuisine asiatique et sur les viandes.",
      badges: [], bg: 'linear-gradient(135deg,#3d1a1a,#7a3535)', emoji: '🫙'
    },
  ]
};
