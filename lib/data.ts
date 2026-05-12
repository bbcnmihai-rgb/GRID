export type Product = {
  id: string;
  name: string;
  cat: string;
  brand: string;
  price: number;
  oldPrice: number | null;
  badge: { type: string; label: string } | null;
  badge2?: { type: string; label: string } | null;
  stock: 'in' | 'low' | 'out';
  img: string;
  featured?: boolean;
  specs?: Record<string, string>;
};

export type Review = {
  author: string;
  initials: string;
  stars: number;
  product: string;
  quote: string;
};

export const PRODUCTS: Product[] = [
  { id: 'falcon-x3', name: 'GRID Falcon X3 Mirrorless 8K Body', cat: 'Cameras', brand: 'GRID', price: 3499, oldPrice: 3899, badge: { type: 'discount', label: '-10%' }, badge2: { type: 'hot', label: 'Top sales' }, stock: 'in', img: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=900&q=85&auto=format&fit=crop', featured: true },
  { id: 'falcon-r2', name: 'GRID Falcon R2 Compact Full-Frame', cat: 'Cameras', brand: 'GRID', price: 1899, oldPrice: 2199, badge: { type: 'discount', label: '-14%' }, stock: 'in', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=85&auto=format&fit=crop' },
  { id: 'sony-a7-iv', name: 'Sony Alpha 7 IV 33MP Full-Frame Body', cat: 'Cameras', brand: 'Sony', price: 2499, oldPrice: null, badge: { type: 'new', label: 'New' }, stock: 'in', img: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=85&auto=format&fit=crop' },
  { id: 'canon-r5', name: 'Canon EOS R5 Mirrorless 45MP', cat: 'Cameras', brand: 'Canon', price: 3899, oldPrice: 4299, badge: { type: 'discount', label: '-9%' }, stock: 'low', img: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&q=85&auto=format&fit=crop' },
  { id: 'fuji-xt5', name: 'Fujifilm X-T5 APS-C 40MP', cat: 'Cameras', brand: 'Fujifilm', price: 1699, oldPrice: null, badge: { type: 'bestseller', label: 'Bestseller' }, stock: 'in', img: 'https://images.unsplash.com/photo-1617854818583-09e7f077a156?w=800&q=85&auto=format&fit=crop' },
  { id: 'nikon-z9', name: 'Nikon Z9 Flagship 45.7MP 8K Video', cat: 'Cameras', brand: 'Nikon', price: 5499, oldPrice: null, badge: null, stock: 'in', img: 'https://images.unsplash.com/photo-1606980625932-d97f47b66b2b?w=800&q=85&auto=format&fit=crop' },
  { id: 'leica-q3', name: 'Leica Q3 Fixed-Lens 60MP', cat: 'Cameras', brand: 'Leica', price: 6195, oldPrice: null, badge: { type: 'new', label: 'New' }, stock: 'low', img: 'https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=800&q=85&auto=format&fit=crop' },
  { id: 'panasonic-s5ii', name: 'Panasonic Lumix S5 II Hybrid', cat: 'Cameras', brand: 'Panasonic', price: 1999, oldPrice: 2299, badge: { type: 'discount', label: '-13%' }, stock: 'in', img: 'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=800&q=85&auto=format&fit=crop' },
  { id: 'falcon-air', name: 'GRID Falcon Air Pro 45-min Flight', cat: 'Drones', brand: 'GRID', price: 1899, oldPrice: 2099, badge: { type: 'discount', label: '-10%' }, badge2: { type: 'hot', label: 'Top sales' }, stock: 'in', img: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=85&auto=format&fit=crop' },
  { id: 'dji-mavic-3', name: 'DJI Mavic 3 Pro Cine 4/3 CMOS', cat: 'Drones', brand: 'DJI', price: 4699, oldPrice: null, badge: { type: 'bestseller', label: 'Bestseller' }, stock: 'in', img: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=800&q=85&auto=format&fit=crop' },
  { id: 'dji-mini-4', name: 'DJI Mini 4 Pro Sub-249g Foldable', cat: 'Drones', brand: 'DJI', price: 759, oldPrice: 859, badge: { type: 'discount', label: '-12%' }, stock: 'in', img: 'https://images.unsplash.com/photo-1521405924368-64c5b84bec60?w=800&q=85&auto=format&fit=crop' },
  { id: 'autel-evo', name: 'Autel EVO Lite+ 6K HDR Drone', cat: 'Drones', brand: 'Autel', price: 1349, oldPrice: null, badge: null, stock: 'low', img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=85&auto=format&fit=crop' },
  { id: 'falcon-mini', name: 'GRID Falcon Mini Travel Drone', cat: 'Drones', brand: 'GRID', price: 599, oldPrice: 699, badge: { type: 'discount', label: '-14%' }, stock: 'in', img: 'https://images.unsplash.com/photo-1524143986875-3b098d911b80?w=800&q=85&auto=format&fit=crop' },
  { id: 'parrot-anafi', name: 'Parrot ANAFI USA Ruggedized', cat: 'Drones', brand: 'Parrot', price: 7000, oldPrice: null, badge: null, stock: 'out', img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=85&auto=format&fit=crop' },
  { id: 'lens-35mm', name: 'GRID 35mm f/1.4 Z-Mount Prime', cat: 'Lenses', brand: 'GRID', price: 849, oldPrice: 949, badge: { type: 'discount', label: '-11%' }, stock: 'in', img: 'https://images.unsplash.com/photo-1606986628253-49b0c87fb40d?w=800&q=85&auto=format&fit=crop' },
  { id: 'lens-70-200', name: 'Sony FE 70-200mm f/2.8 GM II', cat: 'Lenses', brand: 'Sony', price: 2799, oldPrice: null, badge: { type: 'new', label: 'New' }, stock: 'in', img: 'https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=800&q=85&auto=format&fit=crop' },
  { id: 'lens-50mm', name: 'Canon RF 50mm f/1.2L USM', cat: 'Lenses', brand: 'Canon', price: 2299, oldPrice: 2499, badge: { type: 'discount', label: '-8%' }, stock: 'in', img: 'https://images.unsplash.com/photo-1617155093758-eb415eba5673?w=800&q=85&auto=format&fit=crop' },
  { id: 'lens-85mm', name: 'GRID 85mm f/1.8 Portrait Prime', cat: 'Lenses', brand: 'GRID', price: 599, oldPrice: null, badge: null, stock: 'in', img: 'https://images.unsplash.com/photo-1617763472290-9a5e1ec7d6e8?w=800&q=85&auto=format&fit=crop' },
  { id: 'battery-x3', name: 'Falcon X3 Extended Battery Pack', cat: 'Parts', brand: 'GRID', price: 119, oldPrice: 139, badge: { type: 'discount', label: '-14%' }, stock: 'in', img: 'https://images.unsplash.com/photo-1609692814858-f7cd2f0afa4f?w=800&q=85&auto=format&fit=crop' },
  { id: 'gimbal-pro', name: 'GRID Stabilizer Pro 3-Axis Gimbal', cat: 'Parts', brand: 'GRID', price: 449, oldPrice: null, badge: { type: 'bestseller', label: 'Bestseller' }, stock: 'in', img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=85&auto=format&fit=crop' },
  { id: 'sd-card', name: 'GRID 512GB CFexpress Type B', cat: 'Parts', brand: 'GRID', price: 299, oldPrice: 349, badge: { type: 'discount', label: '-14%' }, stock: 'in', img: 'https://images.unsplash.com/photo-1597858726431-d6b0a35bbb3c?w=800&q=85&auto=format&fit=crop' },
  { id: 'tripod-carbon', name: 'Manfrotto Befree Carbon Travel', cat: 'Parts', brand: 'Manfrotto', price: 379, oldPrice: null, badge: null, stock: 'low', img: 'https://images.unsplash.com/photo-1606937295547-bc0f668595c5?w=800&q=85&auto=format&fit=crop' },
  { id: 'falcon-props', name: 'Falcon Air Pro Replacement Props (8x)', cat: 'Parts', brand: 'GRID', price: 39, oldPrice: null, badge: null, stock: 'in', img: 'https://images.unsplash.com/photo-1592983300497-3d7d50bee2cd?w=800&q=85&auto=format&fit=crop' },
  { id: 'filter-set', name: 'GRID 82mm ND/CPL Filter Kit', cat: 'Parts', brand: 'GRID', price: 249, oldPrice: 299, badge: { type: 'discount', label: '-17%' }, stock: 'in', img: 'https://images.unsplash.com/photo-1551041777-ed6cd3e0bda4?w=800&q=85&auto=format&fit=crop' },
];

export const BRANDS = ['GRID', 'Sony', 'Canon', 'Nikon', 'Fujifilm', 'Panasonic', 'Leica', 'DJI', 'Autel', 'Parrot', 'Manfrotto'];

export const REVIEWS: Review[] = [
  { author: 'Maya R.', initials: 'MR', stars: 5, product: 'GRID Falcon X3 · purchased Jan 2026', quote: "Best camera I've ever shot with. The autofocus locks instantly and the build feels like a piece of industrial equipment. GRID's packaging and unboxing alone is worth talking about." },
  { author: 'Daniel K.', initials: 'DK', stars: 5, product: 'GRID Falcon Air Pro · purchased Dec 2025', quote: "Sold my old DJI to GRID and the quote held up to the penny. Cobalt-fast checkout, two-day shipping, and a new drone that flies further than spec." },
  { author: 'Priya S.', initials: 'PS', stars: 4, product: 'Sony Alpha 7 IV · purchased Mar 2026', quote: "Authorized retailer, full warranty, no gray-market nonsense. Support team replied to my lens-compatibility question within an hour with the right answer." },
  { author: 'Liam O.', initials: 'LO', stars: 5, product: 'Canon RF 50mm f/1.2L · purchased Feb 2026', quote: "Trade-in value beat KEH by 18%. Photos of my old gear, instant quote, prepaid label in the mail the next morning. This is how every retailer should work." },
  { author: 'Aiyana T.', initials: 'AT', stars: 5, product: 'GRID 35mm f/1.4 · purchased Apr 2026', quote: "I shoot weddings full-time. GRID's 30-day field test is the only return policy I trust. They actually believe in their gear." },
  { author: 'Marcus J.', initials: 'MJ', stars: 4, product: 'DJI Mavic 3 Pro · purchased Feb 2026', quote: "Site is gorgeous, configurator is gorgeous, and the cobalt buy button just makes you want to click it. Got the drone in 36 hours." },
];
