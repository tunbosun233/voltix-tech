export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  description: string
  specs: Record<string, string>
  inStock: boolean
  featured?: boolean
}

export const products: Product[] = [
  {
    id: '1',
    name: 'ProTech Headphones X1',
    price: 249,
    originalPrice: 349,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    category: 'Audio',
    rating: 4.8,
    reviews: 328,
    description: 'Premium wireless headphones with active noise cancellation and 40-hour battery life',
    specs: {
      'Battery Life': '40 hours',
      'Noise Cancellation': 'Active (ANC)',
      'Drivers': '40mm custom',
      'Impedance': '32 Ohm',
      'Frequency': '20Hz-20kHz',
    },
    inStock: true,
    featured: true,
  },
  {
    id: '2',
    name: 'SmartView Ultra Monitor',
    price: 599,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80',
    category: 'Displays',
    rating: 4.7,
    reviews: 156,
    description: '32-inch 4K curved gaming monitor with 144Hz refresh rate',
    specs: {
      'Resolution': '4K (3840x2160)',
      'Panel': 'VA Curved',
      'Refresh Rate': '144Hz',
      'Response Time': '1ms',
      'Brightness': '400 nits',
    },
    inStock: true,
    featured: true,
  },
  {
    id: '3',
    name: 'PowerCore 20000 Battery',
    price: 89,
    originalPrice: 129,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80',
    category: 'Accessories',
    rating: 4.9,
    reviews: 2147,
    description: 'Ultra-compact portable charger with fast charging support',
    specs: {
      'Capacity': '20000 mAh',
      'Input': 'USB-C, Micro USB',
      'Output': 'Dual USB-A',
      'Weight': '385g',
      'Colors': '6 variants',
    },
    inStock: true,
  },
  {
    id: '4',
    name: 'ProCam 4K Action Camera',
    price: 429,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80',
    category: 'Cameras',
    rating: 4.6,
    reviews: 89,
    description: '4K action camera with advanced stabilization and waterproof design',
    specs: {
      'Resolution': '4K @ 60fps',
      'Waterproof': 'Up to 10m',
      'Stabilization': '6-axis',
      'Sensor': '1/2.3 inch',
      'Storage': '256GB microSD',
    },
    inStock: true,
    featured: true,
  },
  {
    id: '5',
    name: 'TechStand Pro',
    price: 79,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80',
    category: 'Accessories',
    rating: 4.5,
    reviews: 412,
    description: 'Adjustable aluminum stand for laptops and tablets',
    specs: {
      'Material': 'Aluminum Alloy',
      'Max Load': '15kg',
      'Angle Range': '0-90 degrees',
      'Compatibility': 'Universal',
      'Weight': '450g',
    },
    inStock: true,
  },
  {
    id: '6',
    name: 'UltraWire Cable Kit',
    price: 49,
    image: 'https://images.unsplash.com/photo-1621674918626-f8a1e8d17eb1?w=500&q=80',
    category: 'Accessories',
    rating: 4.4,
    reviews: 567,
    description: 'Premium cable kit with USB-C, Lightning, and Micro USB',
    specs: {
      'Includes': '3 cables',
      'Length': '1m, 2m, 3m',
      'Material': 'Braided Nylon',
      'Durability': '30k+ bend tests',
      'Warranty': 'Lifetime',
    },
    inStock: true,
  },
]
