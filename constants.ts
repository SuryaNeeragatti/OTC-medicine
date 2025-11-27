import { Product, BlogPost, Review, Category } from './types';

export const BRAND_NAMES = [
  "TrustWell OTC",
  "VitalCure India",
  "PureLife Pharma",
  "HealthGuard OTC",
  "MediEase India"
];

export const CATEGORIES: { name: Category; icon: string }[] = [
  { name: 'Pain Relief', icon: 'activity' },
  { name: 'Cough & Cold', icon: 'thermometer' },
  { name: 'Digestive Health', icon: 'smile' },
  { name: 'Skin Care', icon: 'sun' },
  { name: 'Vitamins', icon: 'zap' },
  { name: 'First Aid', icon: 'plus-circle' },
  { name: 'Women\'s Health', icon: 'heart' },
  { name: 'Men\'s Health', icon: 'user' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'ReliefMax Pain Balm',
    brand: 'TrustWell Basics',
    category: 'Pain Relief',
    price: 120,
    originalPrice: 150,
    rating: 4.5,
    reviews: 128,
    image: 'https://picsum.photos/400/400?random=1',
    description: 'Fast acting herbal balm for headache and body ache relief.',
    uses: ['Headache', 'Muscle Pain', 'Joint Pain'],
    ingredients: 'Menthol, Eucalyptus Oil, Camphor',
    sku: 'TW-PR-001'
  },
  {
    id: 'p2',
    name: 'CoughZero Syrup (Alcohol Free)',
    brand: 'NatureCure',
    category: 'Cough & Cold',
    price: 95,
    originalPrice: 110,
    rating: 4.2,
    reviews: 85,
    image: 'https://picsum.photos/400/400?random=2',
    description: 'Soothing syrup for dry and wet cough. Non-drowsy formula.',
    uses: ['Dry Cough', 'Sore Throat'],
    ingredients: 'Honey, Tulsi, Ginger extract',
    sku: 'TW-CC-002'
  },
  {
    id: 'p3',
    name: 'DigestEasy Probiotic',
    brand: 'GutHealth',
    category: 'Digestive Health',
    price: 450,
    originalPrice: 600,
    rating: 4.8,
    reviews: 210,
    image: 'https://picsum.photos/400/400?random=3',
    description: 'Daily probiotic supplement for better digestion and gut immunity.',
    uses: ['Indigestion', 'Bloating', 'Immunity'],
    ingredients: 'Lactobacillus, Bifidobacterium',
    sku: 'TW-DH-003'
  },
  {
    id: 'p4',
    name: 'VitaC Glow Serum',
    brand: 'DermaPure',
    category: 'Skin Care',
    price: 599,
    originalPrice: 899,
    rating: 4.6,
    reviews: 340,
    image: 'https://picsum.photos/400/400?random=4',
    description: 'Vitamin C serum for radiant and even-toned skin.',
    uses: ['Brightening', 'Anti-aging'],
    ingredients: 'Vitamin C (10%), Hyaluronic Acid',
    sku: 'TW-SC-004'
  },
  {
    id: 'p5',
    name: 'MultiVital Daily',
    brand: 'VitalCure',
    category: 'Vitamins',
    price: 350,
    originalPrice: 399,
    rating: 4.7,
    reviews: 500,
    image: 'https://picsum.photos/400/400?random=5',
    description: 'Complete multivitamin for daily energy and wellness.',
    uses: ['Energy', 'Immunity Support'],
    ingredients: 'Vitamins A, B, C, D, Zinc, Magnesium',
    sku: 'TW-VT-005'
  },
  {
    id: 'p6',
    name: 'SafeGuard Bandages (Pack of 50)',
    brand: 'HealthGuard',
    category: 'First Aid',
    price: 150,
    originalPrice: 180,
    rating: 4.9,
    reviews: 60,
    image: 'https://picsum.photos/400/400?random=6',
    description: 'Waterproof antiseptic bandages for minor cuts and scrapes.',
    uses: ['Cuts', 'Scrapes', 'Wound Protection'],
    ingredients: 'Fabric, Benzalkonium Chloride',
    sku: 'TW-FA-006'
  },
   {
    id: 'p7',
    name: 'Calcium + D3 Tablets',
    brand: 'BoneStrong',
    category: 'Vitamins',
    price: 220,
    originalPrice: 250,
    rating: 4.5,
    reviews: 112,
    image: 'https://picsum.photos/400/400?random=7',
    description: 'Essential for strong bones and teeth.',
    uses: ['Bone Health', 'Calcium Deficiency'],
    ingredients: 'Calcium Carbonate, Vitamin D3',
    sku: 'TW-VT-007'
  },
  {
    id: 'p8',
    name: 'Aloe Vera Gel',
    brand: 'NatureCure',
    category: 'Skin Care',
    price: 180,
    originalPrice: 200,
    rating: 4.4,
    reviews: 90,
    image: 'https://picsum.photos/400/400?random=8',
    description: 'Pure Aloe Vera gel for soothing skin irritation and hydration.',
    uses: ['Moisturizer', 'Sunburn', 'Acne'],
    ingredients: 'Aloe Barbadensis Leaf Extract',
    sku: 'TW-SC-008'
  }
];

export const REVIEWS: Review[] = [
  { id: 'r1', user: 'Amit S.', rating: 5, comment: 'Excellent service and genuine products.', date: '2 days ago' },
  { id: 'r2', user: 'Priya K.', rating: 4, comment: 'Fast delivery, good packaging.', date: '1 week ago' },
  { id: 'r3', user: 'Rahul V.', rating: 5, comment: 'The chatbot helped me find exactly what I needed.', date: '3 weeks ago' },
];

export const BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: '5 Tips for Safe Self-Medication',
    excerpt: 'Learn the do\'s and don\'ts of using OTC medicines responsibly.',
    date: 'Oct 12, 2023',
    image: 'https://picsum.photos/600/400?random=10'
  },
  {
    id: 'b2',
    title: 'Boosting Immunity this Winter',
    excerpt: 'Top supplements and foods to keep the cold away.',
    date: 'Nov 05, 2023',
    image: 'https://picsum.photos/600/400?random=11'
  },
  {
    id: 'b3',
    title: 'Understanding Vitamin Labels',
    excerpt: 'How to read and understand supplement facts.',
    date: 'Dec 01, 2023',
    image: 'https://picsum.photos/600/400?random=12'
  }
];
