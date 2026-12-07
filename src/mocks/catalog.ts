export interface Product {
  id: string;
  name: string;
  type: string;
  gauge: number;
  length: string;
  price: number;
  pricePerMeter?: number;
  unitLabel: 'sheet' | 'piece';
  finish?: string;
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
  const lengthInMeters = product.length.match(/^\d+/)?.[0];
  const lengthSlug = lengthInMeters ? `${lengthInMeters}m` : product.length.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `${productName}-gauge-${product.gauge}-${lengthSlug}`;
}

function productImage(query: string, sequence: string) {
  return `https://readdy.ai/api/search-image?query=${encodeURIComponent(query)}&width=600&height=450&seq=${sequence}&orientation=landscape`;
}

const sheetOptions = [
  {
    id: 'box-glossy-g30',
    name: 'Glossy Box Profile Mabati',
    type: 'Box Profile',
    gauge: 30,
    finish: 'Glossy',
    pricePerMeter: 500,
    description: 'Gauge 30 glossy-finish box profile mabati. Priced per metre; choose a 2 m or 3 m sheet.',
    image: productImage('metallic box profile roofing sheets stacked neatly in hardware store showing ridged corrugated metal profile, vibrant red and grey colors, clean white background, product photography, sharp details, premium quality mabati kenya roofing material with clean straight edges and glossy metallic finish', 'prod1')
  },
  {
    id: 'box-matt-g30',
    name: 'Matt Box Profile Mabati',
    type: 'Box Profile',
    gauge: 30,
    finish: 'Matt',
    pricePerMeter: 600,
    description: 'Gauge 30 matt-finish box profile mabati. Priced per metre; choose a 2 m or 3 m sheet.',
    image: productImage('heavy duty gauge 28 box profile metal roofing sheets in charcoal grey and dark colors stacked in warehouse, industrial product photography, sharp focus, clean background highlighting the strong deep profile ridges, premium Kenya mabati roofing material, metallic sheen, construction grade quality', 'prod2')
  },
  {
    id: 'versatile-g28',
    name: 'Versatile Mabati',
    type: 'Versatile',
    gauge: 28,
    pricePerMeter: 730,
    description: 'Gauge 28 versatile profile mabati. Priced per metre; choose a 2 m or 3 m sheet.',
    image: productImage('heavy duty gauge 28 box profile metal roofing sheets in charcoal grey and dark colors stacked in warehouse, industrial product photography, sharp focus, clean background highlighting the strong deep profile ridges, premium Kenya mabati roofing material, metallic sheen, construction grade quality', 'prod2')
  },
  {
    id: 'versatile-g30',
    name: 'Versatile Mabati',
    type: 'Versatile',
    gauge: 30,
    pricePerMeter: 630,
    description: 'Gauge 30 versatile profile mabati. Priced per metre; choose a 2 m or 3 m sheet.',
    image: productImage('metallic box profile roofing sheets stacked neatly in hardware store showing ridged corrugated metal profile, vibrant red and grey colors, clean white background, product photography, sharp details, premium quality mabati kenya roofing material with clean straight edges and glossy metallic finish', 'prod1')
  }
] as const;

const sheetProducts: Product[] = sheetOptions.flatMap(option =>
  [2, 3].map(lengthInMeters => ({
    id: `${option.id}-${lengthInMeters}m`,
    name: option.name,
    type: option.type,
    gauge: option.gauge,
    length: `${lengthInMeters}m (${lengthInMeters === 2 ? '6ft' : '10ft'})`,
    price: option.pricePerMeter * lengthInMeters,
    pricePerMeter: option.pricePerMeter,
    unitLabel: 'sheet' as const,
    finish: 'finish' in option ? option.finish : undefined,
    description: option.description,
    image: option.image,
    colors: [],
    features: [`Gauge ${option.gauge}`, `${lengthInMeters} m sheet`, ...( 'finish' in option ? [`${option.finish} finish`] : []), `KSh ${option.pricePerMeter.toLocaleString()} per metre`],
    inStock: true,
  }))
);

const accessoryProducts: Product[] = [
  {
    id: 'ridge-glossy-g30',
    name: 'Ridge for Glossy Mabati',
    type: 'Ridge',
    gauge: 30,
    length: 'Each',
    price: 550,
    unitLabel: 'piece',
    finish: 'Glossy',
    description: 'Ridge accessory for glossy gauge 30 roofing sheets. Price is per piece.',
    image: '',
    colors: [],
    features: ['Glossy finish', 'Gauge 30', 'Sold individually'],
    inStock: true,
  },
  {
    id: 'rolltop-g28',
    name: 'Rolltop',
    type: 'Rolltop',
    gauge: 28,
    length: 'Each',
    price: 800,
    unitLabel: 'piece',
    description: 'Gauge 28 rolltop roofing accessory. Price is per piece.',
    image: '',
    colors: [],
    features: ['Gauge 28', 'Sold individually'],
    inStock: true,
  },
  {
    id: 'rolltop-g30',
    name: 'Rolltop',
    type: 'Rolltop',
    gauge: 30,
    length: 'Each',
    price: 700,
    unitLabel: 'piece',
    description: 'Gauge 30 rolltop roofing accessory. Price is per piece.',
    image: '',
    colors: [],
    features: ['Gauge 30', 'Sold individually'],
    inStock: true,
  },
];

export const products: Product[] = [...sheetProducts, ...accessoryProducts];
export const featuredProducts = products.slice(0, 4);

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
