export interface Product {
  id: string;
  name: string;
  type: string;
  gauge: number;
  length: string;
  price: number;
  description: string;
  image: string;
  badge?: string;
  colors: string[];
  features: string[];
  inStock: boolean;
}

export function getProductSlug(product: Product) {
  const productName = product.name
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const length = product.length.match(/^\d+/)?.[0] ?? '';
  return `${productName}-gauge-${product.gauge}-${length}m`;
}

export const COLORS: Record<string, string> = {
  Red: '#C41E3A',
  Blue: '#1565C0',
  Green: '#2E7D32',
  Grey: '#616161',
  Brown: '#5D4037',
  Black: '#212121',
  Zinc: '#9E9E9E',
  'Brick Red': '#8B2500',
};

export const products: Product[] = [
  {
    id: 'bop-30-3m',
    name: 'Box Profile Mabati',
    type: 'Box Profile',
    gauge: 30,
    length: '3m (10ft)',
    price: 780,
    description: 'Gauge 30 Box Profile roofing sheet, 3 meters long. Ideal for residential homes and commercial buildings. Lightweight yet strong with excellent water drainage.',
    image: 'https://readdy.ai/api/search-image?query=metallic%20box%20profile%20roofing%20sheets%20stacked%20neatly%20in%20hardware%20store%20showing%20ridged%20corrugated%20metal%20profile%2C%20vibrant%20red%20and%20grey%20colors%2C%20clean%20white%20background%2C%20product%20photography%2C%20sharp%20details%2C%20premium%20quality%20mabati%20kenya%20roofing%20material%20with%20clean%20straight%20edges%20and%20glossy%20metallic%20finish&width=600&height=450&seq=prod1&orientation=landscape',
    badge: 'Best Seller',
    colors: ['Red', 'Blue', 'Green', 'Grey', 'Brown', 'Zinc'],
    features: ['Gauge 30', '3m Length', 'Pre-painted', '10-Year Warranty'],
    inStock: true,
  },
  {
    id: 'bop-28-3m',
    name: 'Box Profile Mabati',
    type: 'Box Profile',
    gauge: 28,
    length: '3m (10ft)',
    price: 980,
    description: 'Gauge 28 Box Profile roofing sheet, 3 meters long. Heavy-duty grade for commercial and industrial buildings. Superior strength and longevity.',
    image: 'https://readdy.ai/api/search-image?query=heavy%20duty%20gauge%2028%20box%20profile%20metal%20roofing%20sheets%20in%20charcoal%20grey%20and%20dark%20colors%20stacked%20in%20warehouse%2C%20industrial%20product%20photography%2C%20sharp%20focus%2C%20clean%20background%20highlighting%20the%20strong%20deep%20profile%20ridges%2C%20premium%20Kenya%20mabati%20roofing%20material%2C%20metallic%20sheen%2C%20construction%20grade%20quality&width=600&height=450&seq=prod2&orientation=landscape',
    badge: 'Heavy Duty',
    colors: ['Red', 'Blue', 'Green', 'Grey', 'Black', 'Brown', 'Zinc'],
    features: ['Gauge 28', '3m Length', 'Pre-painted', '15-Year Warranty'],
    inStock: true,
  },
  {
    id: 'corr-30-3m',
    name: 'Corrugated Mabati',
    type: 'Corrugated',
    gauge: 30,
    length: '3m (10ft)',
    price: 650,
    description: 'Traditional corrugated iron sheet, 3 meters long. Most popular choice across Kenya. Excellent for all types of roofing applications.',
    image: 'https://readdy.ai/api/search-image?query=classic%20corrugated%20iron%20roofing%20sheets%20mabati%20wave%20pattern%20in%20terracotta%20red%20and%20green%20colors%20stacked%20outdoors%2C%20galvanized%20zinc%20surface%20catching%20sunlight%2C%20clean%20simple%20background%2C%20traditional%20wave%20pattern%20profile%2C%20Kenyan%20roofing%20material%20hardware%20store%20display%2C%20multiple%20color%20options%20visible&width=600&height=450&seq=prod3&orientation=landscape',
    badge: 'Popular',
    colors: ['Red', 'Blue', 'Green', 'Grey', 'Brown', 'Zinc', 'Black'],
    features: ['Gauge 30', '3m Length', 'Galvanized', '8-Year Warranty'],
    inStock: true,
  },
  {
    id: 'corr-28-3m',
    name: 'Corrugated Mabati',
    type: 'Corrugated',
    gauge: 28,
    length: '3m (10ft)',
    price: 850,
    description: 'Gauge 28 corrugated sheet with superior thickness. Perfect for areas with harsh weather conditions and heavy rainfall.',
    image: 'https://readdy.ai/api/search-image?query=gauge%2028%20heavy%20corrugated%20metal%20roofing%20sheets%20in%20forest%20green%20and%20blue%20colors%2C%20thick%20heavy%20duty%20profile%2C%20product%20display%20on%20clean%20neutral%20background%2C%20multiple%20sheets%20layered%2C%20roofing%20material%20for%20harsh%20weather%20conditions%2C%20Kenya%20hardware%20store%2C%20sharp%20metallic%20finish%2C%20professional%20product%20photography&width=600&height=450&seq=prod4&orientation=landscape',
    colors: ['Red', 'Blue', 'Green', 'Grey', 'Brown', 'Zinc'],
    features: ['Gauge 28', '3m Length', 'Galvanized', '12-Year Warranty'],
    inStock: true,
  },
  {
    id: 'tile-28-3m',
    name: 'Tile Profile (Romano)',
    type: 'Tile Profile',
    gauge: 28,
    length: '3m (10ft)',
    price: 1250,
    description: 'Elegant Romano tile profile roofing sheet. Mimics the look of traditional clay tiles with the strength of metal. Perfect for premium residential homes.',
    image: 'https://readdy.ai/api/search-image?query=elegant%20tile%20profile%20romano%20metal%20roofing%20sheets%20in%20terracotta%20brick%20red%20color%20mimicking%20clay%20tiles%2C%20premium%20residential%20roofing%20material%2C%20dimensional%20tile-like%20raised%20pattern%2C%20clean%20white%20background%2C%20product%20showcase%20photography%2C%20high%20end%20Kenya%20roofing%20material%2C%20elegant%20home%20construction&width=600&height=450&seq=prod5&orientation=landscape',
    badge: 'Premium',
    colors: ['Red', 'Brick Red', 'Brown', 'Grey', 'Black'],
    features: ['Gauge 28', '3m Length', 'Tile Look', '20-Year Warranty'],
    inStock: true,
  },
  {
    id: 'deep-corr-26-3m',
    name: 'Deep Corrugated Mabati',
    type: 'Deep Corrugated',
    gauge: 26,
    length: '3m (10ft)',
    price: 1550,
    description: 'Heavy-duty gauge 26 deep corrugated sheet. The strongest mabati available. Ideal for industrial buildings, warehouses, and extreme weather zones.',
    image: 'https://readdy.ai/api/search-image?query=industrial%20heavy%20duty%20deep%20corrugated%20galvanized%20steel%20roofing%20sheets%20gauge%2026%20stacked%20in%20warehouse%2C%20thick%20deep%20wave%20profile%2C%20zinc%20metallic%20surface%2C%20industrial%20grade%20construction%20material%2C%20clean%20background%2C%20professional%20product%20photography%2C%20robust%20heavy%20duty%20Kenya%20industrial%20roofing&width=600&height=450&seq=prod6&orientation=landscape',
    badge: 'Industrial',
    colors: ['Zinc', 'Grey', 'Black', 'Blue'],
    features: ['Gauge 26', '3m Length', 'Industrial Grade', 'Lifetime Warranty'],
    inStock: true,
  },
  {
    id: 'bop-30-2m',
    name: 'Box Profile Mabati',
    type: 'Box Profile',
    gauge: 30,
    length: '2m (6ft)',
    price: 550,
    description: 'Gauge 30 Box Profile sheet, 2 meters long. Perfect for small sections, extensions, and repairs. Cost-effective solution for smaller projects.',
    image: 'https://readdy.ai/api/search-image?query=short%202%20meter%20box%20profile%20mabati%20roofing%20sheets%20in%20red%20and%20blue%20stacked%20in%20hardware%20shop%2C%20affordable%20Kenya%20roofing%20material%2C%20clean%20product%20photography%20background%2C%20metallic%20ridge%20profile%2C%20small%20size%20repair%20patches%2C%20accessible%20pricing%20construction%20material&width=600&height=450&seq=prod7&orientation=landscape',
    colors: ['Red', 'Blue', 'Green', 'Grey', 'Zinc'],
    features: ['Gauge 30', '2m Length', 'Pre-painted', '10-Year Warranty'],
    inStock: true,
  },
  {
    id: 'corr-30-2m',
    name: 'Corrugated Mabati',
    type: 'Corrugated',
    gauge: 30,
    length: '2m (6ft)',
    price: 480,
    description: 'Corrugated sheet, 2 meters long. Our most affordable option. Great for small roofing jobs, chicken coops, extensions, and repairs.',
    image: 'https://readdy.ai/api/search-image?query=affordable%202%20meter%20corrugated%20iron%20sheets%20mabati%20in%20multiple%20colors%20red%20green%20grey%20arranged%20neatly%2C%20budget%20friendly%20Kenya%20roofing%20material%20hardware%20store%2C%20clean%20background%2C%20wave%20profile%20visible%2C%20small%20project%20roofing%20material&width=600&height=450&seq=prod8&orientation=landscape',
    badge: 'Budget Pick',
    colors: ['Red', 'Blue', 'Green', 'Grey', 'Zinc'],
    features: ['Gauge 30', '2m Length', 'Galvanized', '8-Year Warranty'],
    inStock: true,
  },
  {
    id: 'bop-28-2m',
    name: 'Box Profile Mabati',
    type: 'Box Profile',
    gauge: 28,
    length: '2m (6ft)',
    price: 700,
    description: 'Gauge 28 Box Profile, 2 meters. Heavy-duty short sheet for patching and small roof areas. Great value for premium strength.',
    image: 'https://readdy.ai/api/search-image?query=gauge%2028%20box%20profile%20metal%20roof%20sheets%20in%20charcoal%20grey%20and%20red%2C%202%20meter%20length%2C%20strong%20heavy%20duty%20profile%2C%20stacked%20hardware%20display%2C%20professional%20product%20photography%2C%20clean%20neutral%20background%2C%20Kenya%20quality%20construction%20roofing&width=600&height=450&seq=prod9&orientation=landscape',
    colors: ['Red', 'Grey', 'Black', 'Blue', 'Zinc'],
    features: ['Gauge 28', '2m Length', 'Pre-painted', '15-Year Warranty'],
    inStock: true,
  },
];

export const featuredProducts = products.slice(0, 4);
