export type HealthCategoryId =
  | 'all'
  | 'Pain & Gut Care'
  | 'Joint & Pain Relief'
  | "Men's Vitality"
  | 'Immunity & Defense'
  | 'Pure Raw Herbs'
  | 'Herbal Oils';

export interface ProductItem {
  id: string;
  name: string;
  subtitle?: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  category: Exclude<HealthCategoryId, 'all'>;
  section: 'bestseller' | 'bundle' | 'superdeal' | 'bulk' | 'refill';
  badgeLabel?: string;
  description: string;
  ingredients: string[];
  dosage: string;
  weight: string;
}

export interface BasketPreset {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  image: string;
  defaultProductIds: string[];
  category: Exclude<HealthCategoryId, 'all'>;
}

export interface UpcomingProduct {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  expectedRelease: string;
  ingredients: string[];
  benefits: string;
}

export interface NavCategoryItem {
  id: string;
  label: string;
  tag?: string;
  categoryFilter?: HealthCategoryId;
  action?: 'blog';
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  points: string[];
}

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    headline: 'Pure Hikmat, Proven Relief',
    badgeTop: 'Flat',
    badgeValue: '25%',
    badgeBottom: 'Off',
    primaryCta: 'Shop Herbal Deals',
    secondaryCta: 'Book Your Remedy Session',
    image: '/assets/extracted/hero_products.png',
    caption: '360+ classical Unani formulations prepared with pure botanicals.',
  },
  {
    id: 'slide-2',
    headline: 'Custom Herbal Baskets',
    badgeTop: 'Save',
    badgeValue: '30%',
    badgeBottom: 'Today',
    primaryCta: 'Shop Herbal Deals',
    secondaryCta: 'Book Your Remedy Session',
    image: '/assets/extracted/hero_products.png',
    caption: 'Pick any 3 classical remedies for gut, immunity, or daily vitality.',
  },
  {
    id: 'slide-3',
    headline: '100% Pure Raw Botanicals',
    badgeTop: 'Up to',
    badgeValue: '50%',
    badgeBottom: 'Off',
    primaryCta: 'Shop Herbal Deals',
    secondaryCta: 'Book Your Remedy Session',
    image: '/assets/extracted/hero_products.png',
    caption: 'Lab-screened roots, seeds, arq distillates, and majoon blends.',
  },
];

export const NAV_ITEMS: NavCategoryItem[] = [
  { id: 'herbal-formulation', label: 'Herbal Formulation', tag: 'POT', categoryFilter: 'all' },
  { id: 'jin-dantiyan', label: 'Jin Dantiyan', tag: 'NEW', categoryFilter: 'Pain & Gut Care' },
  { id: 'cooling-tacchch', label: 'Cooling Tacchch (URAD TUKRE)', categoryFilter: 'Pure Raw Herbs' },
  { id: 'dawaai-badi', label: 'Dawaai Badi', tag: 'NEW', categoryFilter: 'Joint & Pain Relief' },
  { id: 'hakeem-qawwal', label: 'Hakeem Qawwal', tag: 'SPECIAL', categoryFilter: "Men's Vitality" },
  { id: 'blog', label: 'Blog', action: 'blog' },
];

export const HEALTH_CATEGORIES: { id: Exclude<HealthCategoryId, 'all'>; label: string; image?: string }[] = [
  { id: 'Pain & Gut Care', label: 'Pain & Gut Care' },
  { id: 'Joint & Pain Relief', label: 'Joint & Pain Relief' },
  { id: "Men's Vitality", label: "Men's Vitality" },
  { id: 'Immunity & Defense', label: 'Immunity & Defense' },
  { id: 'Pure Raw Herbs', label: 'Pure Raw Herbs', image: '/assets/extracted/cat_raw_herbs.png' },
  { id: 'Herbal Oils', label: 'Herbal Oils' },
];

export const CATALOG_PRODUCTS: ProductItem[] = [
  // Bestselling Herbal Products & Flash Offers (6 cards)
  {
    id: 'com-fasionate-care',
    name: 'Com Fasionate Care (10 Tabs)',
    price: 999,
    originalPrice: 1999,
    discountBadge: '50% OFF',
    rating: 4.8,
    reviewsCount: 142,
    image: '/assets/extracted/best_1.png',
    category: 'Immunity & Defense',
    section: 'bestseller',
    weight: '10 Tablets',
    description:
      'Classical Unani tablet formulation crafted to support respiratory comfort, seasonal immunity, and daily cellular resilience.',
    ingredients: ['Amla Extract', 'Giloy Stem', 'Black Pepper', 'Tulsi Leaf'],
    dosage: '1 tablet twice daily with lukewarm water after meals.',
  },
  {
    id: 'majoon-e-aziz',
    name: 'Majoon-e-Aziz (200g)',
    price: 1499,
    originalPrice: 2499,
    discountBadge: '40% OFF',
    rating: 4.9,
    reviewsCount: 218,
    image: '/assets/extracted/best_2.png',
    category: "Men's Vitality",
    section: 'bestseller',
    weight: '200g Jar',
    description:
      'Traditional restorative herbal electuary prepared in pure wildflower honey to replenish stamina, strength, and nervous vigor.',
    ingredients: ['Safed Musli', 'Ashwagandha', 'Saffron', 'Wild Honey', 'Almond'],
    dosage: '1 teaspoon every morning on an empty stomach with warm milk.',
  },
  {
    id: 'jujubid-reri-relief',
    name: 'Jujubid Reri Relief (100g)',
    price: 499,
    originalPrice: 799,
    discountBadge: '35% OFF',
    rating: 4.7,
    reviewsCount: 96,
    image: '/assets/extracted/best_3.png',
    category: 'Herbal Oils',
    section: 'bestseller',
    weight: '100g + Oil',
    description:
      'Dual-action Unani soothing blend formulated with jujube extract and aromatic botanical oils to ease muscle stiffness and soreness.',
    ingredients: ['Unnab (Jujube)', 'Wintergreen Oil', 'Eucalyptus', 'Camphor'],
    dosage: 'Apply gently to affected joints twice daily or take as directed.',
  },
  {
    id: 'arq-e-kabiduler',
    name: 'Arq-e-Kabiduler (200ml)',
    price: 799,
    originalPrice: 1299,
    discountBadge: '50% OFF',
    rating: 4.9,
    reviewsCount: 184,
    image: '/assets/extracted/best_4.png',
    category: 'Pain & Gut Care',
    section: 'bestseller',
    weight: '200ml Bottle',
    description:
      'Steam-distilled herbal essence designed to cool liver heat, settle acidity, and restore healthy digestive rhythm.',
    ingredients: ['Kasni Seeds', 'Mako', 'Rose Petals', 'Fennel Distillate'],
    dosage: '30ml diluted in half a glass of fresh water before breakfast.',
  },
  {
    id: 'qurs-e-maslget',
    name: 'Qurs-e-Maslget (50 Tabs)',
    price: 999,
    originalPrice: 1499,
    discountBadge: '40% OFF',
    rating: 4.8,
    reviewsCount: 129,
    image: '/assets/extracted/best_5.png',
    category: 'Joint & Pain Relief',
    section: 'bestseller',
    weight: '50 Tablets',
    description:
      'Targeted botanical tablets supporting joint mobility, lower-back comfort, and healthy inflammatory response.',
    ingredients: ['Suranjan Shireen', 'Boswellia', 'Dry Ginger', 'Guggul'],
    dosage: '2 tablets after dinner with warm water.',
  },
  {
    id: 'jazib-e-dilshaan',
    name: 'Jazib-e-Dilshaan (100g)',
    price: 1199,
    originalPrice: 1999,
    discountBadge: '50% OFF',
    rating: 4.9,
    reviewsCount: 165,
    image: '/assets/extracted/best_6.png',
    category: "Men's Vitality",
    section: 'bestseller',
    weight: '100g Jar',
    description:
      'Concentrated herbal paste rich in warming spices and adaptogenic roots for sustained energy and circulatory wellness.',
    ingredients: ['Jaiphal', 'Javitri', 'Clove', 'Salab Misri', 'Date Syrup'],
    dosage: 'Half teaspoon at bedtime with warm milk.',
  },

  // Bundle Deals (3 items)
  {
    id: 'bundle-gut-care',
    name: 'Gut & Digestion 4-Item Bundle',
    subtitle: '4 Items Pack',
    price: 1999,
    originalPrice: 3200,
    rating: 4.9,
    reviewsCount: 89,
    image: '/assets/extracted/bundle_1.png',
    category: 'Pain & Gut Care',
    section: 'bundle',
    weight: '4 Formulations',
    description:
      'Complete 4-jar digestive reset combining cooling majoon, carminative churna, and soothing stomach elixir.',
    ingredients: ['Triphala', 'Fennel', 'Ajwain', 'Mint Extract'],
    dosage: 'Follow included Karar Matab dosage chart inside the bundle.',
  },
  {
    id: 'bundle-family-care',
    name: 'Family Wellness 4-Item Bundle',
    subtitle: '4 Items Pack',
    price: 1999,
    originalPrice: 3400,
    rating: 4.8,
    reviewsCount: 114,
    image: '/assets/extracted/bundle_2.png',
    category: 'Immunity & Defense',
    section: 'bundle',
    weight: '4 Formulations',
    description:
      'All-season household herbal kit with daily immunity syrup, throat relief drops, and raw botanicals.',
    ingredients: ['Unnab', 'Mulethi', 'Kalonji', 'Wild Honey'],
    dosage: 'Suitable for adults and children over 12 as instructed.',
  },
  {
    id: 'bundle-vitality-pack',
    name: 'Joint & Vitality 4-Item Bundle',
    subtitle: '4 Items Pack',
    price: 1999,
    originalPrice: 3100,
    rating: 4.9,
    reviewsCount: 77,
    image: '/assets/extracted/bundle_3.png',
    category: 'Joint & Pain Relief',
    section: 'bundle',
    weight: '4 Formulations',
    description:
      'Four synergistic herbal jars and capsules supporting joint flexibility, muscle recovery, and stamina.',
    ingredients: ['Suranjan', 'Ashwagandha', 'Turmeric', 'Black Seed'],
    dosage: 'Morning & evening regimen included on package insert.',
  },

  // SuperDeals (3 items)
  {
    id: 'super-arq-shifa',
    name: 'Arq-e-Shifa Herbal Tonic',
    price: 499,
    originalPrice: 999,
    discountBadge: '50% Off',
    rating: 4.8,
    reviewsCount: 64,
    image: '/assets/extracted/super_1.png',
    category: 'Pain & Gut Care',
    section: 'superdeal',
    weight: '250ml Bottle',
    description:
      'Refreshing herbal distillate formulated to relieve bloating, sluggish digestion, and post-meal heaviness.',
    ingredients: ['Pudina', 'Sonf', 'Ajwain', 'Rose Water'],
    dosage: '2 tablespoons after heavy meals.',
  },
  {
    id: 'super-majoon-honey',
    name: 'Pure Honey & Herbal Paste',
    price: 499,
    originalPrice: 999,
    discountBadge: '40% Off',
    rating: 4.7,
    reviewsCount: 92,
    image: '/assets/extracted/super_2.png',
    category: 'Immunity & Defense',
    section: 'superdeal',
    weight: '200g Jar',
    description:
      'Rich raw Sidr honey infused with warming botanicals for daily respiratory defense and natural vitality.',
    ingredients: ['Sidr Honey', 'Ginger', 'Cinnamon', 'Cardamom'],
    dosage: '1 teaspoon every morning.',
  },
  {
    id: 'super-khamira-gold',
    name: 'Khamira Marwareed Special',
    price: 1499,
    originalPrice: 3999,
    discountBadge: '60% Off',
    rating: 4.9,
    reviewsCount: 151,
    image: '/assets/extracted/super_3.png',
    category: 'Immunity & Defense',
    section: 'superdeal',
    weight: '250g Jar',
    description:
      'Heritage cardiac and nervous tonic blended with pearl ash and cooling botanical distillates.',
    ingredients: ['Marwareed', 'Arq-e-Gulab', 'Sandalwood', 'Tabasheer'],
    dosage: '5g every morning with water or milk.',
  },

  // Bulk Saver Herbal Packs (4 items)
  {
    id: 'bulk-kalonji-pack',
    name: 'Kalonji Black Seed Pack',
    price: 1999,
    originalPrice: 2600,
    rating: 4.9,
    reviewsCount: 58,
    image: '/assets/extracted/bulk_1.png',
    category: 'Pure Raw Herbs',
    section: 'bulk',
    weight: '500g Value Pouch',
    description: 'Finely milled roasted black seed powder sealed fresh for daily metabolic and immune support.',
    ingredients: ['100% Pure Nigella Sativa'],
    dosage: 'Half teaspoon daily with honey.',
  },
  {
    id: 'bulk-moringa-pack',
    name: 'Moringa & Senna Leaf Pack',
    price: 1999,
    originalPrice: 2500,
    rating: 4.8,
    reviewsCount: 44,
    image: '/assets/extracted/bulk_2.png',
    category: 'Pure Raw Herbs',
    section: 'bulk',
    weight: '500g Value Pouch',
    description: 'Shade-dried green moringa and cleansing leaf powder for natural detox and energy.',
    ingredients: ['Organic Moringa Leaf', 'Senna Makki'],
    dosage: '1 teaspoon in warm water before sleep.',
  },
  {
    id: 'bulk-turmeric-pack',
    name: 'Haldi & Triphala Bulk Pack',
    price: 1999,
    originalPrice: 2700,
    rating: 4.8,
    reviewsCount: 63,
    image: '/assets/extracted/bulk_3.png',
    category: 'Joint & Pain Relief',
    section: 'bulk',
    weight: '500g Value Pouch',
    description: 'High-curcumin wild turmeric paired with classical three-fruit Triphala for joint and gut balance.',
    ingredients: ['Wild Turmeric', 'Amla', 'Haritaki', 'Bibhitaki'],
    dosage: '1 teaspoon daily in warm milk or water.',
  },
  {
    id: 'bulk-ashwagandha-pack',
    name: 'Asgand Nagori Root Pack',
    price: 1999,
    originalPrice: 2650,
    rating: 4.9,
    reviewsCount: 71,
    image: '/assets/extracted/bulk_4.png',
    category: 'Pure Raw Herbs',
    section: 'bulk',
    weight: '500g Value Pouch',
    description: 'Stone-ground Asgand Nagori root powder prized in Hikmat for calm endurance and strength.',
    ingredients: ['100% Withania Somnifera Root'],
    dosage: '1 teaspoon at night with warm milk.',
  },

  // Buy Again / Refill With 50% Off (4 items)
  {
    id: 'refill-kaplayi',
    name: 'Kaplayi Powder',
    badgeLabel: 'Kaplayi Powder',
    price: 699,
    originalPrice: 1399,
    discountBadge: '50% Off',
    rating: 4.8,
    reviewsCount: 53,
    image: '/assets/extracted/refill_1.png',
    category: 'Herbal Oils',
    section: 'refill',
    weight: '150g Refill + Drops',
    description: 'Traditional calming botanical refill set for scalp nourishment and restful sleep.',
    ingredients: ['Brahmi', 'Amla', 'Bhringraj', 'Rose Oil'],
    dosage: 'Use as directed on refill pack.',
  },
  {
    id: 'refill-chirayta',
    name: 'Chirayta Tablets',
    badgeLabel: 'Chirayta Tablets',
    price: 599,
    originalPrice: 1199,
    discountBadge: '50% Off',
    rating: 4.7,
    reviewsCount: 81,
    image: '/assets/extracted/refill_2.png',
    category: 'Pain & Gut Care',
    section: 'refill',
    weight: '60 Tablets',
    description: 'Bitter tonic tablets formulated with pure Chirayta to purify blood and support clear skin.',
    ingredients: ['Swertia Chirata', 'Neem Bark', 'Shahtra'],
    dosage: '1 tablet twice daily with water.',
  },
  {
    id: 'refill-pack-1999',
    name: 'Saffron Majoon Refill',
    badgeLabel: 'Chirayta Tablets',
    price: 1999,
    originalPrice: 3999,
    discountBadge: '50% Off',
    rating: 4.9,
    reviewsCount: 49,
    image: '/assets/extracted/refill_3.png',
    category: "Men's Vitality",
    section: 'refill',
    weight: '250g Refill Jar',
    description: 'Concentrated monthly refill jar of classical Unani vitality electuary at 50% member savings.',
    ingredients: ['Zafran', 'Mastagi', 'Honey', 'Cardamom'],
    dosage: '1 teaspoon daily.',
  },
  {
    id: 'refill-neem',
    name: 'Triphala Churna',
    badgeLabel: 'Neem Powder',
    price: 499,
    originalPrice: 999,
    discountBadge: '50% Off',
    rating: 4.8,
    reviewsCount: 108,
    image: '/assets/extracted/refill_4.png',
    category: 'Pure Raw Herbs',
    section: 'refill',
    weight: '150g Jar',
    description: 'Gentle overnight digestive cleanser and blood purifier prepared from wild Neem and Triphala.',
    ingredients: ['Neem Leaf', 'Amla', 'Bahera', 'Harr'],
    dosage: '1 teaspoon with lukewarm water before bed.',
  },
];

export const BASKET_PRESETS: BasketPreset[] = [
  {
    id: 'basket-digestive',
    title: 'Digestive & Piles Care Basket (3 Items)',
    subtitle: 'Pick 3 gut & liver cooling remedies',
    price: 3999,
    originalPrice: 5700,
    image: '/assets/extracted/basket_1.png',
    defaultProductIds: ['arq-e-kabiduler', 'refill-chirayta', 'refill-neem'],
    category: 'Pain & Gut Care',
  },
  {
    id: 'basket-immunity',
    title: 'Complete Family Immunity Basket (3 Items)',
    subtitle: 'Pick 3 seasonal defense formulations',
    price: 3999,
    originalPrice: 5700,
    image: '/assets/extracted/basket_2.png',
    defaultProductIds: ['com-fasionate-care', 'super-majoon-honey', 'super-khamira-gold'],
    category: 'Immunity & Defense',
  },
  {
    id: 'basket-vitality',
    title: "Men's Vitality & Stamina Basket (3 Items)",
    subtitle: 'Pick 3 restorative Hikmat tonics',
    price: 3999,
    originalPrice: 5700,
    image: '/assets/extracted/basket_3.png',
    defaultProductIds: ['majoon-e-aziz', 'jazib-e-dilshaan', 'bulk-ashwagandha-pack'],
    category: "Men's Vitality",
  },
  {
    id: 'basket-joints',
    title: 'Joint & Bone Mobility Basket (3 Items)',
    subtitle: 'Pick 3 soothing oil & tablet remedies',
    price: 3999,
    originalPrice: 5700,
    image: '/assets/extracted/basket_1.png',
    defaultProductIds: ['qurs-e-maslget', 'jujubid-reri-relief', 'bulk-turmeric-pack'],
    category: 'Joint & Pain Relief',
  },
];

export const UPCOMING_PRODUCTS: UpcomingProduct[] = [
  {
    id: 'upcoming-jawarish',
    name: 'Jawarish Kamal & Murakkab',
    subtitle: 'Traditional Stomach & Liver Tonic',
    image: '/assets/extracted/upcoming_1.png',
    expectedRelease: 'Launching Next Month',
    ingredients: ['Kamal Phool', 'Pomegranate Peel', 'Cinnamon', 'Cardamom', 'Honey'],
    benefits: 'Formulated to strengthen gastric lining, curb chronic acidity, and improve nutrient absorption.',
  },
  {
    id: 'upcoming-habb-supar',
    name: 'Habb-e-Supar Control (60 Tabs)',
    subtitle: 'Metabolic & Blood Sugar Balance',
    image: '/assets/extracted/upcoming_2.png',
    expectedRelease: 'Pre-Order Opening Soon',
    ingredients: ['Jamun Seed', 'Karela Extract', 'Gurmar Booti', 'Methi Dana'],
    benefits: 'Balanced botanical tablets designed to support healthy glucose metabolism and sustained daily energy.',
  },
  {
    id: 'upcoming-musaffi',
    name: 'Rogni Musaffi-e-Khun (100ml)',
    subtitle: 'Natural Blood Purifier & Skin Glow',
    image: '/assets/extracted/upcoming_3.png',
    expectedRelease: 'In Final Quality Testing',
    ingredients: ['Sandalwood Oil', 'Neem Extract', 'Chobchini', 'Rose Distillate'],
    benefits: 'Clarifies complexion, calms internal heat, and supports clear, blemish-free skin naturally.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'hikmat-gut',
    title: 'Why Classical Unani Arq Distillates Soothe Digestion Naturally',
    category: 'Pain & Gut Care',
    readTime: '4 min read',
    excerpt:
      'Discover how slow copper-still botanical distillation preserves volatile cooling oils from fennel, mint, and kasni seeds.',
    points: [
      'Balances excess Mizaj (gastric heat) without harsh antacids',
      'Taken 20 minutes before meals to prime digestive enzymes',
      'Pairs naturally with Triphala or Jawarish formulations',
    ],
  },
  {
    id: 'hikmat-joints',
    title: 'Suranjan & Boswellia: Traditional Hikmat Approach to Joint Stiffness',
    category: 'Joint & Pain Relief',
    readTime: '5 min read',
    excerpt:
      'Combining internal warming tablets with external herbal oil massage helps restore comfort during cold weather.',
    points: [
      'Warm herbal oil rub boosts local micro-circulation before sleep',
      'Anti-inflammatory roots support cartilage comfort over 4–6 weeks',
      'Avoid cold beverages immediately after herbal joint remedies',
    ],
  },
  {
    id: 'hikmat-vitality',
    title: 'Building Daily Stamina with Saffron Majoon & Asgand Nagori',
    category: "Men's Vitality",
    readTime: '3 min read',
    excerpt:
      'True vitality in Tibb-e-Unani begins with restorative sleep, steady digestion, and mineral-rich adaptogens.',
    points: [
      'Raw wildflower honey acts as a natural carrier (Badrqa) for deep absorption',
      'Consistent morning dosing outperforms short-term stimulants',
      'Pair with soaked almonds and warm milk for optimal results',
    ],
  },
];
