export type ProductCategory =
  | 'All'
  | 'Mass Gainers'
  | 'Protein'
  | 'Pre-Workout & Stamina'
  | 'Essentials';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  weight: string;
  price: number;
  priceDisplay: string;
  highlights: string[];
  isCombo?: boolean;
  image?: string;
  visualType?: 'pre-workout' | 'essentials';
  tag?: string;
}

export const WHATSAPP_NUMBER = '919671333663';
export const PHONE_DISPLAY = '+91 9671333663';
export const INSTAGRAM_URL = 'https://www.instagram.com/aditya_gill_fitness_/';
export const INSTAGRAM_HANDLE = '@aditya_gill_fitness_';

export const HERO_IMAGE = '/src/assets/images/hero_gym_supplements_1798355446595.jpg';

export function buildProductWhatsAppUrl(product: Product): string {
  const message = `Hello Aditya Gill Fitness, I want to order ${product.name} (Price: ₹${product.price})`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(customMessage?: string): string {
  const msg =
    customMessage ??
    'Hello Aditya Gill Fitness, I want guidance on choosing the right supplement.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export function buildInquiryWhatsAppUrl(params: {
  name: string;
  phone: string;
  goal: string;
}): string {
  const message = `Hello Aditya Gill Fitness, my name is ${params.name.trim()} (Phone: ${params.phone.trim()}). My fitness goal is ${params.goal}. Please suggest the best genuine supplements for me.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: ProductCategory[] = [
  'All',
  'Mass Gainers',
  'Protein',
  'Pre-Workout & Stamina',
  'Essentials',
];

export const PRODUCTS: Product[] = [
  {
    id: 'mass-gainer-5kg',
    name: 'Mass Gainer (5 KG)',
    category: 'Mass Gainers',
    weight: '5 KG',
    price: 2500,
    priceDisplay: '2,500',
    highlights: [
      'High Calorie & Protein Formula',
      'Fast Muscle & Weight Gain',
      'Scientifically Formulated',
    ],
    image: '/src/assets/images/product_mass_gainer_1798355446729.jpg',
    tag: 'Best Seller',
  },
  {
    id: 'mega-mass-gainer-combo',
    name: 'Mega Mass Gainer Combo',
    category: 'Mass Gainers',
    weight: '5 KG + Extras',
    price: 3000,
    priceDisplay: '3,000',
    highlights: [
      '5 KG Mass Gainer Tub Included',
      'Free Shaker Bottle Included',
      'Oats / Creatine Combo Offer',
    ],
    isCombo: true,
    image: '/src/assets/images/product_mega_combo_1798355446502.jpg',
    tag: 'Combo Offer',
  },
  {
    id: 'stamina-performance-pack',
    name: 'Stamina & Performance Booster Pack',
    category: 'Pre-Workout & Stamina',
    weight: 'Combo Pack',
    price: 1850,
    priceDisplay: '1,850',
    highlights: [
      'Improves Workout Performance',
      'High Endurance & Energy',
      'Built for Intense Training Days',
    ],
    isCombo: true,
    image: '/src/assets/images/product_stamina_pack_1798355447117.jpg',
    tag: 'Combo Offer',
  },
  {
    id: 'raw-whey-iso-2kg',
    name: 'Raw Whey & Iso Protein (2 KG)',
    category: 'Protein',
    weight: '2 KG',
    price: 3999,
    priceDisplay: '3,999',
    highlights: [
      'Pure Muscle Recovery',
      'High Protein Per Scoop',
      'Lab Tested Authenticity',
    ],
    image: '/src/assets/images/product_whey_iso_1798355447015.jpg',
    tag: 'Lab Tested',
  },
  {
    id: 'pre-workout-vo2-max',
    name: 'Pre-Workout & VO2 Max Booster',
    category: 'Pre-Workout & Stamina',
    weight: '30 Servings',
    price: 1400,
    priceDisplay: '1,400',
    highlights: [
      'Explosive Pump & Energy',
      'Intense Training Focus',
      'Ideal for Gym & Running Athletes',
    ],
    visualType: 'pre-workout',
    tag: 'High Output',
  },
  {
    id: 'fitness-essentials-combo',
    name: 'Fitness Essentials (Peanut Butter & Oats)',
    category: 'Essentials',
    weight: 'Value Pack',
    price: 450,
    priceDisplay: '450',
    highlights: [
      'High-Protein Natural Peanut Butter',
      'Wholesome Rolled Oats Pack',
      'Built for Clean Bulking',
    ],
    visualType: 'essentials',
    tag: 'Daily Fuel',
  },
];

export const TRUST_ITEMS = [
  {
    title: '100% Authentic Products',
    detail: 'Sealed & verified batches',
  },
  {
    title: 'Pan-India Delivery',
    detail: 'Fast dispatch from Haryana & Delhi',
  },
  {
    title: 'GST Bill Available',
    detail: 'Complete invoice transparency',
  },
  {
    title: '28K+ Instagram Community',
    detail: 'Trusted across India',
  },
];

export const GOAL_GUIDES = [
  {
    id: 'bulking',
    index: '01',
    title: 'Bulking & Weight Gain',
    summary:
      'Calorie-dense mass gainers, oats, peanut butter, and creatine stacks matched to your metabolism and training load.',
    recommended: 'Mass Gainer (5 KG) · Mega Combo',
    query: 'Bulking / Weight Gain',
  },
  {
    id: 'cutting',
    index: '02',
    title: 'Cutting & Lean Muscle',
    summary:
      'High-protein Raw Whey and Isolate formulas to protect muscle mass and speed recovery while dropping body fat.',
    recommended: 'Raw Whey & Iso Protein (2 KG)',
    query: 'Fat Loss / Lean Muscle',
  },
  {
    id: 'stamina',
    index: '03',
    title: 'Stamina & Running',
    summary:
      'Clean energy, endurance support, and VO2 max boosting stacks tailored for runners, athletes, and high-volume lifters.',
    recommended: 'Stamina Pack · Pre-Workout & VO2 Max',
    query: 'Running Stamina & Endurance',
  },
];

export const OUTLETS = [
  {
    city: 'Panipat, Haryana',
    address: 'Ram Lal Chowk',
    note: 'Main Store & Direct Pickup',
    hours: 'Open Daily · Walk-In Consultation',
  },
  {
    city: 'Delhi',
    address: 'Dwarka Mor',
    note: 'Delhi NCR Outlet',
    hours: 'Fast NCR Dispatch & Pickup',
  },
  {
    city: 'Sonipat, Haryana',
    address: 'Sonipat',
    note: 'Regional Storefront',
    hours: 'Genuine Stock & GST Billing',
  },
];

export const FITNESS_GOALS = [
  'Weight Gain',
  'Fat Loss',
  'Muscle Building',
  'Running Stamina',
];
