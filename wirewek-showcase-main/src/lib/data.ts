// Product and Category Data for Wirewek

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  subcategories: Subcategory[];
  featuredProducts?: string[];
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  mrp: number;
  categoryId: string;
  categoryName: string;
  image: string;
  whatsappLink: string;
  emailLink: string;
  featured?: boolean;
  createdAt: string;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Microphones",
    slug: "microphones",
    description: "Professional studio and live performance microphones",
    image: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=800&auto=format&fit=crop",
    subcategories: [
      { id: "1-1", name: "Condenser Microphones", slug: "condenser-microphones" },
      { id: "1-2", name: "Dynamic Microphones", slug: "dynamic-microphones" },
      { id: "1-3", name: "Ribbon Microphones", slug: "ribbon-microphones" },
      { id: "1-4", name: "USB Microphones", slug: "usb-microphones" },
      { id: "1-5", name: "Lavalier Microphones", slug: "lavalier-microphones" },
    ],
  },
  {
    id: "2",
    name: "Strings",
    slug: "strings",
    description: "Premium quality strings for all instruments",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&auto=format&fit=crop",
    subcategories: [
      { id: "2-1", name: "Guitar Strings", slug: "guitar-strings" },
      { id: "2-2", name: "Bass Strings", slug: "bass-strings" },
      { id: "2-3", name: "Violin Strings", slug: "violin-strings" },
      { id: "2-4", name: "Ukulele Strings", slug: "ukulele-strings" },
      { id: "2-5", name: "Acoustic Strings", slug: "acoustic-strings" },
    ],
  },
  {
    id: "3",
    name: "Studio Gear",
    slug: "studio-gear",
    description: "Professional recording and monitoring equipment",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&auto=format&fit=crop",
    subcategories: [
      { id: "3-1", name: "Audio Interfaces", slug: "audio-interfaces" },
      { id: "3-2", name: "Studio Monitors", slug: "studio-monitors" },
      { id: "3-3", name: "Preamps", slug: "preamps" },
      { id: "3-4", name: "Headphones", slug: "headphones" },
      { id: "3-5", name: "Acoustic Treatment", slug: "acoustic-treatment" },
    ],
  },
  {
    id: "4",
    name: "Wireless Systems",
    slug: "wireless-systems",
    description: "Reliable wireless audio transmission systems",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&auto=format&fit=crop",
    subcategories: [
      { id: "4-1", name: "Wireless Microphones", slug: "wireless-microphones" },
      { id: "4-2", name: "In-Ear Monitors", slug: "in-ear-monitors" },
      { id: "4-3", name: "Guitar Wireless", slug: "guitar-wireless" },
      { id: "4-4", name: "Receivers", slug: "receivers" },
    ],
  },
  {
    id: "5",
    name: "Cables & Connectors",
    slug: "cables-connectors",
    description: "High-quality audio cables and connectors",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop",
    subcategories: [
      { id: "5-1", name: "XLR Cables", slug: "xlr-cables" },
      { id: "5-2", name: "Instrument Cables", slug: "instrument-cables" },
      { id: "5-3", name: "Patch Cables", slug: "patch-cables" },
      { id: "5-4", name: "Speaker Cables", slug: "speaker-cables" },
      { id: "5-5", name: "Adapters", slug: "adapters" },
    ],
  },
  {
    id: "6",
    name: "Stands & Mounts",
    slug: "stands-mounts",
    description: "Sturdy stands and mounting solutions",
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&auto=format&fit=crop",
    subcategories: [
      { id: "6-1", name: "Microphone Stands", slug: "microphone-stands" },
      { id: "6-2", name: "Boom Arms", slug: "boom-arms" },
      { id: "6-3", name: "Speaker Stands", slug: "speaker-stands" },
      { id: "6-4", name: "Guitar Stands", slug: "guitar-stands" },
      { id: "6-5", name: "Keyboard Stands", slug: "keyboard-stands" },
    ],
  },
  {
    id: "7",
    name: "Guitar Accessories",
    slug: "guitar-accessories",
    description: "Essential accessories for guitarists",
    image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=800&auto=format&fit=crop",
    subcategories: [
      { id: "7-1", name: "Picks & Plectrums", slug: "picks-plectrums" },
      { id: "7-2", name: "Capos", slug: "capos" },
      { id: "7-3", name: "Straps", slug: "straps" },
      { id: "7-4", name: "Tuners", slug: "tuners" },
      { id: "7-5", name: "Cases & Gig Bags", slug: "cases-gig-bags" },
    ],
  },
  {
    id: "8",
    name: "Drum Accessories",
    slug: "drum-accessories",
    description: "Professional drum hardware and accessories",
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&auto=format&fit=crop",
    subcategories: [
      { id: "8-1", name: "Drumsticks", slug: "drumsticks" },
      { id: "8-2", name: "Drum Heads", slug: "drum-heads" },
      { id: "8-3", name: "Pedals", slug: "pedals" },
      { id: "8-4", name: "Hardware", slug: "hardware" },
      { id: "8-5", name: "Cymbal Accessories", slug: "cymbal-accessories" },
    ],
  },
];

export const products: Product[] = [
  {
    id: "p1",
    title: "Wirewek Pro Condenser WK-500",
    slug: "wirewek-pro-condenser-wk-500",
    shortDescription: "Professional large-diaphragm condenser microphone with gold-sputtered capsule for pristine vocal recordings.",
    mrp: 24999,
    categoryId: "1",
    categoryName: "Microphones",
    image: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Wirewek Pro Condenser WK-500",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Wirewek Pro Condenser WK-500",
    featured: true,
    createdAt: "2024-01-15",
  },
  {
    id: "p2",
    title: "Dynamic Stage Mic WK-58",
    slug: "dynamic-stage-mic-wk-58",
    shortDescription: "Rugged dynamic microphone built for live performances with exceptional feedback rejection.",
    mrp: 8999,
    categoryId: "1",
    categoryName: "Microphones",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Dynamic Stage Mic WK-58",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Dynamic Stage Mic WK-58",
    featured: true,
    createdAt: "2024-01-20",
  },
  {
    id: "p3",
    title: "Premium Guitar Strings Set - Electric",
    slug: "premium-guitar-strings-electric",
    shortDescription: "Nickel-wound electric guitar strings delivering bright tone and extended sustain.",
    mrp: 699,
    categoryId: "2",
    categoryName: "Strings",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Premium Guitar Strings Set",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Premium Guitar Strings Set",
    featured: true,
    createdAt: "2024-02-01",
  },
  {
    id: "p4",
    title: "Acoustic Guitar Strings - Phosphor Bronze",
    slug: "acoustic-guitar-strings-phosphor-bronze",
    shortDescription: "Warm, rich-toned phosphor bronze strings for acoustic guitars with natural resonance.",
    mrp: 599,
    categoryId: "2",
    categoryName: "Strings",
    image: "https://images.unsplash.com/photo-1558098329-a11cff621064?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Acoustic Guitar Strings",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Acoustic Guitar Strings",
    featured: false,
    createdAt: "2024-02-05",
  },
  {
    id: "p5",
    title: "Studio Audio Interface WK-204",
    slug: "studio-audio-interface-wk-204",
    shortDescription: "4-channel USB audio interface with pristine preamps and ultra-low latency performance.",
    mrp: 18999,
    categoryId: "3",
    categoryName: "Studio Gear",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Studio Audio Interface WK-204",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Studio Audio Interface WK-204",
    featured: true,
    createdAt: "2024-02-10",
  },
  {
    id: "p6",
    title: "Professional Studio Monitors (Pair)",
    slug: "professional-studio-monitors",
    shortDescription: "5-inch active studio monitors with flat frequency response for accurate mixing.",
    mrp: 34999,
    categoryId: "3",
    categoryName: "Studio Gear",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Professional Studio Monitors",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Professional Studio Monitors",
    featured: true,
    createdAt: "2024-02-15",
  },
  {
    id: "p7",
    title: "Wireless Microphone System WK-W200",
    slug: "wireless-microphone-system-wk-w200",
    shortDescription: "Dual-channel UHF wireless system with handheld transmitters and 100m range.",
    mrp: 15999,
    categoryId: "4",
    categoryName: "Wireless Systems",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Wireless Microphone System WK-W200",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Wireless Microphone System WK-W200",
    featured: true,
    createdAt: "2024-02-20",
  },
  {
    id: "p8",
    title: "Premium XLR Cable - 10m",
    slug: "premium-xlr-cable-10m",
    shortDescription: "Professional-grade balanced XLR cable with gold-plated connectors and oxygen-free copper.",
    mrp: 1499,
    categoryId: "5",
    categoryName: "Cables & Connectors",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Premium XLR Cable",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Premium XLR Cable",
    featured: false,
    createdAt: "2024-02-25",
  },
  {
    id: "p9",
    title: "Heavy Duty Mic Stand with Boom",
    slug: "heavy-duty-mic-stand-boom",
    shortDescription: "Professional tripod microphone stand with telescoping boom arm and counterweight.",
    mrp: 3499,
    categoryId: "6",
    categoryName: "Stands & Mounts",
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Heavy Duty Mic Stand",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Heavy Duty Mic Stand",
    featured: true,
    createdAt: "2024-03-01",
  },
  {
    id: "p10",
    title: "Desktop Boom Arm - Studio Edition",
    slug: "desktop-boom-arm-studio",
    shortDescription: "Adjustable desktop boom arm with internal cable routing and heavy-duty clamp.",
    mrp: 4999,
    categoryId: "6",
    categoryName: "Stands & Mounts",
    image: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Desktop Boom Arm",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Desktop Boom Arm",
    featured: false,
    createdAt: "2024-03-05",
  },
  {
    id: "p11",
    title: "Premium Guitar Picks Pack (50pcs)",
    slug: "premium-guitar-picks-pack",
    shortDescription: "Assorted thickness guitar picks in premium celluloid material for versatile playing.",
    mrp: 299,
    categoryId: "7",
    categoryName: "Guitar Accessories",
    image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Premium Guitar Picks Pack",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Premium Guitar Picks Pack",
    featured: false,
    createdAt: "2024-03-10",
  },
  {
    id: "p12",
    title: "Professional Clip-On Tuner",
    slug: "professional-clip-on-tuner",
    shortDescription: "Highly accurate chromatic tuner with vibrant LCD display and 360° rotating screen.",
    mrp: 799,
    categoryId: "7",
    categoryName: "Guitar Accessories",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&auto=format&fit=crop",
    whatsappLink: "https://wa.me/919876543210?text=Hi, I'm interested in Professional Clip-On Tuner",
    emailLink: "mailto:sales@wirewek.com?subject=Inquiry: Professional Clip-On Tuner",
    featured: true,
    createdAt: "2024-03-15",
  },
];

export const getFeaturedProducts = () => products.filter(p => p.featured);
export const getProductsByCategory = (categoryId: string) => products.filter(p => p.categoryId === categoryId);
export const getProductBySlug = (slug: string) => products.find(p => p.slug === slug);
export const getCategoryBySlug = (slug: string) => categories.find(c => c.slug === slug);
