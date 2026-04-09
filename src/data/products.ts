export interface Product {
  id: number
  name: string
  images: string[]
  category: string
  description: string
  shortDescription: string
  price: number
  variants?: {
    name: string
    options: string[]
  }[]
  tags?: string[]
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Neon Velocity Sneakers',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800&h=800',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800&h=800',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=800&h=800'
    ],
    category: 'Footwear',
    description: 'Experience the future of mobility with Neon Velocity Sneakers. Crafted with quantum-weave mesh and responsive energy-return soles, these kicks are designed for the urban trailblazer. The bold red silhouette turns heads while the ultralight construction keeps you moving effortlessly.',
    shortDescription: 'Quantum-weave mesh and responsive energy-return soles for the urban trailblazer.',
    price: 185,
    variants: [
      { name: 'Size', options: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
      { name: 'Color', options: ['Crimson Red', 'Midnight Black'] }
    ],
    tags: ['new', 'bestseller']
  },
  {
    id: 2,
    name: 'AeroShell Tech Jacket',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800&h=800',
      'https://images.unsplash.com/photo-1520975954732-57dd22299614?auto=format&fit=crop&q=80&w=800&h=800'
    ],
    category: 'Apparel',
    description: 'Brave the elements in style. The AeroShell Tech Jacket features a durable water-repellent finish, magnetic closures, and hidden cargo pockets. With a sleek minimalist design and striking neon accents, it is the ultimate outerwear for the modern metropolis.',
    shortDescription: 'Durable water-repellent jacket with magnetic closures and neon accents.',
    price: 240,
    variants: [
      { name: 'Size', options: ['S', 'M', 'L', 'XL'] }
    ]
  },
  {
    id: 3,
    name: 'HoloVision Smart Glasses',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800&h=800',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800&h=800'
    ],
    category: 'Accessories',
    description: 'See the world differently. HoloVision Smart Glasses integrate augmented reality into a classic oversized frame. Check notifications, navigate city streets, and block UV rays simultaneously. The polarized lenses shift colors depending on the viewing angle.',
    shortDescription: 'Augmented reality smart glasses with color-shifting polarized lenses.',
    price: 320,
    variants: [
      { name: 'Frame Color', options: ['Onyx', 'Tortoise', 'Clear'] }
    ],
    tags: ['limited']
  },
  {
    id: 4,
    name: 'Chromatica Wireless Headphones',
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800&h=800',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800&h=800'
    ],
    category: 'Audio',
    description: 'Immerse yourself in high-fidelity sound. Chromatica Wireless Headphones offer active noise cancellation, spatial audio, and an impressive 40-hour battery life. The striking iridescent finish ensures you stand out from the crowd.',
    shortDescription: 'High-fidelity wireless headphones with active noise cancellation and iridescent finish.',
    price: 289,
    variants: [
      { name: 'Color', options: ['Iridescent Pearl', 'Matte Black', 'Neon Pink'] }
    ],
    tags: ['new']
  },
  {
    id: 5,
    name: 'Apex Utility Backpack',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800&h=800',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=800&h=800'
    ],
    category: 'Accessories',
    description: 'Carry your essentials with confidence. The Apex Utility Backpack is constructed from ballistic nylon and features weather-proof zippers, a padded laptop compartment, and modular attachment points. Perfect for daily commutes or weekend getaways.',
    shortDescription: 'Ballistic nylon utility backpack with modular attachment points.',
    price: 150,
    variants: [
      { name: 'Color', options: ['Stealth Black', 'Olive Drab'] }
    ]
  },
  {
    id: 6,
    name: 'Nova Digital Watch',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800&h=800',
      'https://images.unsplash.com/photo-1508656937552-8d77d13b4e72?auto=format&fit=crop&q=80&w=800&h=800'
    ],
    category: 'Accessories',
    description: 'Timekeeping reimagined. The Nova Digital Watch boasts a crisp AMOLED display, biometric tracking, and a sleek brushed steel casing. Customize your watch face and stay connected without reaching for your phone.',
    shortDescription: 'Smart digital watch with AMOLED display and biometric tracking.',
    price: 199,
    variants: [
      { name: 'Strap', options: ['Silicone', 'Leather', 'Steel Mesh'] }
    ]
  }
]

export default products