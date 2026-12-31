export interface ProductColor {
  name: string
  hex: string
  image?: string
}

export interface ProductReview {
  id: string
  author: string
  date: string
  rating: number
  title: string
  comment: string
  verified?: boolean
}

export interface Product {
  id: string
  slug: string
  name: string
  categories: string[]
  price: number
  originalPrice?: number
  sku: string
  brand: BrandId
  badge?: "HOT" | "SOLD OUT" | "NEW" | "SALE"
  inStock: boolean
  onSale: boolean
  rating: number
  reviewCount: number
  shortDescription: string
  descriptionLead: string
  descriptionQuote: string
  descriptionClosing: string
  colors: ProductColor[]
  images: string[]
  dimensions: string
  weight: string
  materials: string
  warranty: string
  featured?: boolean
  bestSeller?: boolean
  newArrival?: boolean
  reviews: ProductReview[]
}

export type BrandId =
  | "alessi"
  | "evasolo"
  | "flos"
  | "hay"
  | "joseph"
  | "klober"
  | "louispoulsen"
  | "roshults"

export interface BrandInfo {
  id: BrandId
  name: string
  origin: string
  founded: string
  tagline: string
  description: string
}

export interface BlogPost {
  id: string
  title: string
  date: string
  category: string
  readTime: string
  author: string
  image: string
  excerpt: string
  content: string[]
}

export const BRANDS: BrandInfo[] = [
  {
    id: "alessi",
    name: "ALESSI",
    origin: "Crusinallo, Italy",
    founded: "1921",
    tagline: "The Dream Factory of Italian Design",
    description:
      "Renowned worldwide for translating poetic craftsmanship into tactile everyday objects that unite sculptural beauty with enduring utility.",
  },
  {
    id: "evasolo",
    name: "eva solo",
    origin: "Copenhagen, Denmark",
    founded: "1913",
    tagline: "Danish Craftsmanship & Functional Elegance",
    description:
      "Over a century of iconic Scandinavian design focused on sustainable natural materials, clean geometry, and joyful everyday functionality.",
  },
  {
    id: "flos",
    name: "FLOS",
    origin: "Merano, Italy",
    founded: "1962",
    tagline: "Architectural Lighting Innovation",
    description:
      "Pioneering luminous icons created in collaboration with master industrial designers, blending warm atmosphere with architectural precision.",
  },
  {
    id: "hay",
    name: "HAY",
    origin: "Copenhagen, Denmark",
    founded: "2002",
    tagline: "Contemporary Nordic Living",
    description:
      "Inspired by the crisp architecture and dynamic nature of contemporary life, making refined Scandinavian furniture accessible for modern homes.",
  },
  {
    id: "joseph",
    name: "Joseph Joseph",
    origin: "London, UK",
    founded: "2003",
    tagline: "Clever Culinary & Home Organization",
    description:
      "Precision-engineered kitchenware and tactile storage objects designed to eliminate clutter and elevate daily routines.",
  },
  {
    id: "klober",
    name: "KLÖBER",
    origin: "Owingen, Germany",
    founded: "1935",
    tagline: "Ergonomic Seating Craftsmanship",
    description:
      "German engineering meets organic timber joinery to produce seating and workspace pieces built for decades of effortless comfort.",
  },
  {
    id: "louispoulsen",
    name: "louis poulsen",
    origin: "Copenhagen, Denmark",
    founded: "1874",
    tagline: "Design to Shape Light",
    description:
      "Every curve and material surface is calibrated to shape soft, glare-free ambient light that enriches calm architectural interiors.",
  },
  {
    id: "roshults",
    name: "RÖSHULTS",
    origin: "Jönköping, Sweden",
    founded: "2001",
    tagline: "Swedish Minimalist Outdoor & Home",
    description:
      "Pure architectural lines crafted from ethically harvested European hardwood, brushed steel, and blown glass.",
  },
]

export const CATEGORIES = [
  { id: "All", label: "All Products", count: 12 },
  { id: "Accessories", label: "Accessories", count: 9 },
  { id: "Clocks", label: "Clocks", count: 2 },
  { id: "Furniture", label: "Furniture", count: 2 },
  { id: "Lighting", label: "Lighting", count: 2 },
  { id: "Cooking", label: "Cooking", count: 2 },
]

export const COLOR_FILTERS = [
  { name: "Natural Oak", hex: "#e8cfa9" },
  { name: "Charcoal", hex: "#1b1b1b" },
  { name: "Warm Walnut", hex: "#7d5236" },
  { name: "Soft Gray", hex: "#bdbdbd" },
  { name: "Alabaster", hex: "#f1efe9" },
]

export const PRODUCTS: Product[] = [
  {
    id: "smart-watches-wood-edition",
    slug: "smart-watches-wood-edition",
    name: "Smart watches wood edition",
    categories: ["Accessories", "Clocks"],
    price: 599.0,
    sku: "MNK-0147",
    brand: "evasolo",
    inStock: true,
    onSale: false,
    rating: 4.9,
    reviewCount: 4,
    shortDescription:
      "A stunning blend of natural eco-wood craftsmanship and smart tech. Featuring a unique minimalist analog display and a premium leather strap engineered for ultimate daily comfort and style.",
    descriptionLead:
      "Designed with a perfect balance of form and function, this product brings modern sophistication into your daily routine. Crafted from premium materials, it ensures long-lasting durability without compromising on style or elegance. Combining practical innovation with a refined aesthetic, it effortlessly improves any space while delivering an unmatched level of reliability.",
    descriptionQuote:
      "True quality isn't just about how it looks, but how it seamlessly integrates into your life and enhances comfort every single day.",
    descriptionClosing:
      "Refined to meet the absolute highest standards of contemporary design, this signature timepiece is the ultimate choice for those who truly appreciate subtle luxury and flawless execution. It is bound to become an indispensable, long-lasting, and deeply valued part of your premium lifestyle.",
    colors: [
      { name: "Natural Oak", hex: "#eedbb9", image: "/images/watch-oak.jpg" },
      { name: "Charcoal", hex: "#141414", image: "/images/watch-walnut.jpg" },
    ],
    images: [
      "/images/watch-oak.jpg",
      "/images/watch-walnut.jpg",
      "/images/watch-detail.jpg",
    ],
    dimensions: "40 × 40 × 10.5 mm (Strap width 20 mm)",
    weight: "42 g",
    materials: "FSC-Certified Nordic Birch / Walnut, Vegetable-Tanned Leather, 316L Steel",
    warranty: "3-Year International Craftsmanship Warranty",
    featured: true,
    bestSeller: true,
    newArrival: true,
    reviews: [
      {
        id: "rev-1",
        author: "Henrik Lindqvist",
        date: "14 Dec 2026",
        rating: 5,
        title: "Pure Nordic craftsmanship on the wrist",
        comment:
          "The birch grain feels impossibly light and warm compared to cold steel watches. The LED dot dial shines cleanly through the wood veneer.",
        verified: true,
      },
      {
        id: "rev-2",
        author: "Clara Moreau",
        date: "02 Dec 2026",
        rating: 5,
        title: "Constant compliments everywhere I go",
        comment:
          "Bought the Natural Oak edition and paired it with the tan leather strap. Packaging and finishing feel truly luxury.",
        verified: true,
      },
    ],
  },
  {
    id: "wooden-bow-tie-man",
    slug: "wooden-bow-tie-man",
    name: "Wooden bow tie man",
    categories: ["Accessories"],
    price: 359.0,
    originalPrice: 419.0,
    sku: "WBT-0284",
    brand: "alessi",
    badge: "HOT",
    inStock: true,
    onSale: true,
    rating: 4.8,
    reviewCount: 12,
    shortDescription:
      "Hand-carved from solid European oak with a supple contoured silhouette and adjustable hidden collar clasp. A bold sculptural accent for refined evening and creative formal attire.",
    descriptionLead:
      "Every bow tie is individually shaped and hand-finished with natural beeswax oil to reveal the unique organic grain of sustainably harvested oak. Featherlight around the collar and engineered for effortless wear.",
    descriptionQuote:
      "True elegance stands out softly—crafted from living wood that carries its own unmistakable signature.",
    descriptionClosing:
      "Presented in a custom linen-lined cedar keepsake box, ready for gifting or personal collection.",
    colors: [
      { name: "Warm Walnut", hex: "#9c6b45", image: "/images/bowtie-wood.jpg" },
      { name: "Natural Oak", hex: "#e8cfa9", image: "/images/bowtie-wood.jpg" },
    ],
    images: ["/images/bowtie-wood.jpg", "/images/watch-detail.jpg"],
    dimensions: "120 × 52 × 12 mm",
    weight: "28 g",
    materials: "Hand-sculpted European Oak, Natural Beeswax Finish, Brushed Brass Clasp",
    warranty: "2-Year Craftsmanship Guarantee",
    featured: true,
    bestSeller: true,
    reviews: [
      {
        id: "rev-3",
        author: "Marcus Vance",
        date: "22 Nov 2026",
        rating: 5,
        title: "Showstopper at a black-tie gala",
        comment:
          "Surprisingly comfortable and feather-light. The sculptural curves catch ambient light beautifully.",
        verified: true,
      },
    ],
  },
  {
    id: "wine-bottle-lantern",
    slug: "wine-bottle-lantern",
    name: "Wine bottle lantern",
    categories: ["Accessories", "Lighting"],
    price: 399.0,
    sku: "WBL-0912",
    brand: "roshults",
    badge: "SOLD OUT",
    inStock: false,
    onSale: false,
    rating: 4.9,
    reviewCount: 9,
    shortDescription:
      "Architectural table lantern pairing a lathe-turned smoked oak cylinder base with a hand-blown borosilicate bottle hurricane dome for wind-protected candlelight indoors and out.",
    descriptionLead:
      "Inspired by relaxed Nordic evenings on the terrace, the Wine Bottle Lantern elevates simple candlelight into a sculptural centerpiece. The crystal-clear chimney directs airflow smoothly so the flame dances gently without flickering out.",
    descriptionQuote:
      "Soft candlelight framed in warm timber and clear glass turns any quiet evening into an occasion.",
    descriptionClosing:
      "Suitable for dining tables, console shelves, and sheltered outdoor lounges.",
    colors: [
      { name: "Warm Walnut", hex: "#7d5236", image: "/images/wine-lantern.jpg" },
      { name: "Soft Gray", hex: "#bdbdbd", image: "/images/wine-lantern.jpg" },
    ],
    images: ["/images/wine-lantern.jpg", "/images/blog-outdoor.jpg"],
    dimensions: "Ø 88 × 295 mm",
    weight: "640 g",
    materials: "Turned Smoked Oak, Hand-Blown Borosilicate Glass, Anodized Candle Cup",
    warranty: "2-Year Material Guarantee",
    featured: true,
    reviews: [],
  },
  {
    id: "photo-camera-wooden-model",
    slug: "photo-camera-wooden-model",
    name: "Photo camera wooden model",
    categories: ["Accessories"],
    price: 259.0,
    sku: "CAM-0411",
    brand: "hay",
    inStock: true,
    onSale: false,
    rating: 4.7,
    reviewCount: 7,
    shortDescription:
      "Tactile heirloom wooden camera sculpture crafted from pale Scandinavian birch, wrapped in cognac saddle leather with a rotating turned wood lens and woven cotton cord detail.",
    descriptionLead:
      "Designed as an expressive shelf sculpture for creative studios, living rooms, and modern nurseries. Each tactile detail—from the clickable wooden shutter button to the rotating oak lens—is turned by hand.",
    descriptionQuote:
      "Objects that invite touch bring warmth and personality to minimalist architectural spaces.",
    descriptionClosing:
      "Finished exclusively with non-toxic organic linseed oil for a velvety satin feel.",
    colors: [
      { name: "Natural Oak", hex: "#e8cfa9", image: "/images/wooden-camera.jpg" },
      { name: "Warm Walnut", hex: "#8b5c3c", image: "/images/wooden-camera.jpg" },
    ],
    images: ["/images/wooden-camera.jpg", "/images/desk-pen-holder.jpg"],
    dimensions: "135 × 82 × 78 mm",
    weight: "310 g",
    materials: "Solid Birch Wood, Vegetable-Tanned Tan Leather, Braided Cotton Cord",
    warranty: "2-Year Craftsmanship Warranty",
    featured: true,
    newArrival: true,
    reviews: [
      {
        id: "rev-4",
        author: "Sofia Lind",
        date: "18 Nov 2026",
        rating: 5,
        title: "Gorgeous studio bookshelf piece",
        comment: "The leather wrap and solid wood weight feel remarkably authentic.",
        verified: true,
      },
    ],
  },
  {
    id: "decoration-for-table-pen",
    slug: "decoration-for-table-pen",
    name: "Decoration for table pen",
    categories: ["Accessories"],
    price: 359.0,
    sku: "DTP-0530",
    brand: "evasolo",
    inStock: true,
    onSale: false,
    rating: 4.8,
    reviewCount: 6,
    shortDescription:
      "Sculptural rounded-cube desktop organizer milled from a single solid block of Danish beechwood with a brushed aluminum interior liner for stationery and drafting tools.",
    descriptionLead:
      "Bring serene order to your studio desk. Milled from solid timber with softly chamfered edges and weighted for rock-solid stability, this organizer anchors your favorite fountain pens and drafting rulers.",
    descriptionQuote:
      "A calm workspace begins with honest materials and thoughtfully balanced proportions.",
    descriptionClosing:
      "Features a soft cork underside pad to protect delicate glass, walnut, and leather desk surfaces.",
    colors: [
      { name: "Natural Oak", hex: "#e6cfa8", image: "/images/desk-pen-holder.jpg" },
      { name: "Alabaster", hex: "#f1efe9", image: "/images/desk-pen-holder.jpg" },
    ],
    images: ["/images/desk-pen-holder.jpg", "/images/keys-tray.jpg"],
    dimensions: "95 × 95 × 112 mm",
    weight: "480 g",
    materials: "Solid Danish Beechwood, Brushed Anodized Aluminum Liner, Natural Cork Base",
    warranty: "3-Year Craftsmanship Warranty",
    bestSeller: true,
    reviews: [],
  },
  {
    id: "interdum-elit-vestibulum",
    slug: "interdum-elit-vestibulum",
    name: "Interdum elit vestibulum",
    categories: ["Accessories", "Cooking"],
    price: 259.0,
    originalPrice: 299.0,
    sku: "IEV-0682",
    brand: "joseph",
    badge: "SALE",
    inStock: true,
    onSale: true,
    rating: 4.9,
    reviewCount: 15,
    shortDescription:
      "Artisanal five-vial culinary spice presentation stand crafted from oiled oak with airtight cork-stoppered borosilicate glass tubes and a hand-carved tasting spoon.",
    descriptionLead:
      "Showcase vibrant artisanal salts, smoked paprika, and whole botanical spices right on your kitchen island. The crystal-clear vials lock in aroma while doubling as sculptural table decor.",
    descriptionQuote:
      "Everyday cooking becomes an unhurried ritual when your finest ingredients are kept within easy reach.",
    descriptionClosing:
      "Includes five refillable glass tubes, natural Portuguese cork stoppers, and one solid beechwood tasting spoon.",
    colors: [
      { name: "Warm Walnut", hex: "#8e5c38", image: "/images/spice-rack.jpg" },
      { name: "Natural Oak", hex: "#e5cba2", image: "/images/spice-rack.jpg" },
    ],
    images: ["/images/spice-rack.jpg", "/images/wine-lantern.jpg"],
    dimensions: "235 × 58 × 175 mm",
    weight: "590 g",
    materials: "Oiled Solid Oak, Laboratory-Grade Borosilicate Glass, Natural Cork",
    warranty: "2-Year Kitchen Craft Warranty",
    bestSeller: true,
    newArrival: true,
    reviews: [
      {
        id: "rev-5",
        author: "Elena Rossi",
        date: "05 Dec 2026",
        rating: 5,
        title: "Elevated our open kitchen shelving",
        comment:
          "The cork seals are tight and the solid oak base has a lovely matte finish.",
        verified: true,
      },
    ],
  },
  {
    id: "keys-wood-accessories",
    slug: "keys-wood-accessories",
    name: "Keys wood accessories",
    categories: ["Accessories"],
    price: 199.0,
    sku: "KWA-0719",
    brand: "hay",
    badge: "HOT",
    inStock: true,
    onSale: false,
    rating: 5.0,
    reviewCount: 18,
    shortDescription:
      "Modular entryway valet catchall set carved from pale ash wood, pairing an elongated key tray with two organic teardrop nesting bowls for coins, rings, and daily essentials.",
    descriptionLead:
      "Welcome home with effortless composure. The sculpted concave interiors cradle keys, watches, and pocket essentials silently without clatter, keeping foyer consoles effortlessly neat.",
    descriptionQuote:
      "Small daily rituals—like setting down your keys—deserve quiet tactile beauty.",
    descriptionClosing:
      "Arrives as a complete 3-piece interlocking ash wood ensemble finished in water-resistant matte oil.",
    colors: [
      { name: "Natural Oak", hex: "#ebd7b6", image: "/images/keys-tray.jpg" },
      { name: "Alabaster", hex: "#f1efe9", image: "/images/keys-tray.jpg" },
    ],
    images: ["/images/keys-tray.jpg", "/images/desk-pen-holder.jpg"],
    dimensions: "290 × 125 × 24 mm",
    weight: "360 g",
    materials: "CNC-Carved & Hand-Sanded European Ash Wood, Natural Matte Oil",
    warranty: "3-Year Craftsmanship Guarantee",
    featured: true,
    bestSeller: true,
    reviews: [
      {
        id: "rev-6",
        author: "Liam O'Connor",
        date: "19 Dec 2026",
        rating: 5,
        title: "Minimalist perfection for the hallway table",
        comment: "Love how the two teardrop trays pivot around the main dish.",
        verified: true,
      },
    ],
  },
  {
    id: "classic-wooden-chair",
    slug: "classic-wooden-chair",
    name: "Classic wooden chair",
    categories: ["Furniture"],
    price: 689.0,
    sku: "CWC-1024",
    brand: "klober",
    inStock: true,
    onSale: false,
    rating: 5.0,
    reviewCount: 24,
    shortDescription:
      "Timeless Scandinavian dining and accent chair crafted from steam-bent solid white oak with traditional mortise-and-tenon joinery and a hand-woven Danish paper-cord seat.",
    descriptionLead:
      "An heirloom silhouette celebrating mid-century Nordic woodworking. The gently curved spindle backrest cradles posture naturally during long dinners while the taut woven paper cord softens gracefully over decades.",
    descriptionQuote:
      "A truly great chair looks just as sculptural from the back as it feels comfortable from the seat.",
    descriptionClosing:
      "Delivered fully assembled with felt floor glides pre-installed.",
    colors: [
      { name: "Natural Oak", hex: "#e4c99e", image: "/images/wooden-chair.jpg" },
      { name: "Charcoal", hex: "#1d1d1d", image: "/images/wooden-chair.jpg" },
    ],
    images: ["/images/wooden-chair.jpg", "/images/hero-interior.jpg"],
    dimensions: "540 × 510 × 780 mm (Seat height 450 mm)",
    weight: "5.4 kg",
    materials: "FSC Steam-Bent Solid White Oak, Hand-Woven Natural Danish Paper Cord",
    warranty: "10-Year Structural Heirloom Warranty",
    featured: true,
    bestSeller: true,
    reviews: [
      {
        id: "rev-7",
        author: "Nora Bergstrom",
        date: "10 Dec 2026",
        rating: 5,
        title: "Ordered six for our dining table",
        comment:
          "Impeccable joinery and astonishing comfort. They instantly transformed our dining room.",
        verified: true,
      },
    ],
  },
  {
    id: "nordic-dome-pendant-lamp",
    slug: "nordic-dome-pendant-lamp",
    name: "Nordic dome pendant lamp",
    categories: ["Lighting"],
    price: 449.0,
    originalPrice: 520.0,
    sku: "NDP-0840",
    brand: "louispoulsen",
    badge: "NEW",
    inStock: true,
    onSale: true,
    rating: 4.9,
    reviewCount: 11,
    shortDescription:
      "Spun matte alabaster aluminum dome pendant crowned with a lathe-turned solid oak collar and braided textile suspension cord for warm, glare-free dining illumination.",
    descriptionLead:
      "Engineered to cast a crisp downward pool of inviting light over dining tables and kitchen islands while maintaining a whisper-soft ambient glow across the shade's matte surface.",
    descriptionQuote:
      "Light is the quietest yet most transformative architectural material in any room.",
    descriptionClosing:
      "Compatible with warm-dim LED bulbs (E27) and includes a matching matte canopy kit with 3 meters of woven cable.",
    colors: [
      { name: "Alabaster", hex: "#f1efe9", image: "/images/pendant-lamp.jpg" },
      { name: "Charcoal", hex: "#202020", image: "/images/pendant-lamp.jpg" },
      { name: "Soft Gray", hex: "#b8b8b8", image: "/images/pendant-lamp.jpg" },
    ],
    images: ["/images/pendant-lamp.jpg", "/images/hero-interior.jpg"],
    dimensions: "Ø 380 × 260 mm (Cord length 3000 mm)",
    weight: "1.8 kg",
    materials: "Spun Powder-Coated Aluminum, Solid Turned Oak Collar, Woven Fabric Cable",
    warranty: "5-Year Lighting Warranty",
    featured: true,
    newArrival: true,
    reviews: [],
  },
  {
    id: "minimal-ash-wall-clock",
    slug: "minimal-ash-wall-clock",
    name: "Smoked walnut chrono edition",
    categories: ["Accessories", "Clocks"],
    price: 549.0,
    sku: "MWC-0392",
    brand: "flos",
    inStock: true,
    onSale: false,
    rating: 4.8,
    reviewCount: 8,
    shortDescription:
      "Dark smoked walnut edition timepiece with recessed circular indices, brushed gunmetal crown, and supple matte black vegetable-tanned leather strap.",
    descriptionLead:
      "Stripped of visual noise, the Smoked Walnut Chrono Edition pairs deep architectural walnut timber with whisper-quiet precision movement for effortless monochrome styling.",
    descriptionQuote:
      "Time feels unhurried when framed by honest grain and quiet geometry.",
    descriptionClosing:
      "Water-resistant up to 3 ATM and presented in a signature Scandinavian gift case.",
    colors: [
      { name: "Charcoal", hex: "#1b1b1b", image: "/images/watch-walnut.jpg" },
      { name: "Natural Oak", hex: "#e8cfa9", image: "/images/watch-oak.jpg" },
    ],
    images: ["/images/watch-walnut.jpg", "/images/watch-detail.jpg", "/images/watch-oak.jpg"],
    dimensions: "40 × 40 × 10.5 mm (Strap width 20 mm)",
    weight: "44 g",
    materials: "Smoked European Walnut, Matte Black Leather, Brushed Gunmetal",
    warranty: "3-Year Movement Warranty",
    newArrival: true,
    reviews: [],
  },
  {
    id: "beechwood-citrus-reamer",
    slug: "beechwood-citrus-reamer",
    name: "Honed travertine side table",
    categories: ["Furniture", "Accessories"],
    price: 429.0,
    originalPrice: 495.0,
    sku: "HTT-0195",
    brand: "alessi",
    badge: "SALE",
    inStock: true,
    onSale: true,
    rating: 4.9,
    reviewCount: 19,
    shortDescription:
      "Sculptural solid travertine cylindrical side table with softly honed matte edges and natural mineral veining—crafted to anchor reading chairs and minimalist bedrooms.",
    descriptionLead:
      "Carved from porous Mediterranean travertine stone left open-pored for rich organic texture, bringing serene architectural weight beside pale oak furniture.",
    descriptionQuote:
      "Honest stone and warm timber create timeless equilibrium in contemporary living spaces.",
    descriptionClosing:
      "Sealed with breathable matte stone protector and fitted with recessed felt glides.",
    colors: [
      { name: "Alabaster", hex: "#ece7dc", image: "/images/travertine-table.jpg" },
      { name: "Soft Gray", hex: "#c2c2c2", image: "/images/travertine-table.jpg" },
    ],
    images: ["/images/travertine-table.jpg", "/images/hero-interior.jpg"],
    dimensions: "Ø 420 × 490 mm",
    weight: "18.5 kg",
    materials: "100% Solid Honed Natural Travertine Stone",
    warranty: "5-Year Architectural Stone Guarantee",
    bestSeller: true,
    reviews: [],
  },
  {
    id: "nordic-lounge-oak-suite",
    slug: "nordic-lounge-oak-suite",
    name: "Nordic oak lounge armchair",
    categories: ["Furniture"],
    price: 1249.0,
    sku: "NLA-1180",
    brand: "hay",
    badge: "NEW",
    inStock: true,
    onSale: false,
    rating: 5.0,
    reviewCount: 5,
    shortDescription:
      "Architectural low-profile solid oak lounge armchair upholstered in tactile Belgian oat-linen bouclé, crafted for serene reading corners and contemporary living rooms.",
    descriptionLead:
      "With wide sculptural armrests and a softly reclined silhouette, the Nordic Oak Lounge Armchair anchors any living room in calm Scandinavian luxury. Built to last generations.",
    descriptionQuote:
      "Luxury at home is measured in unhurried hours spent in effortless comfort.",
    descriptionClosing:
      "Includes removable dry-cleanable bouclé cushion covers and white-glove room-of-choice delivery.",
    colors: [
      { name: "Alabaster", hex: "#f1efe9", image: "/images/hero-interior.jpg" },
      { name: "Natural Oak", hex: "#e8cfa9", image: "/images/wooden-chair.jpg" },
    ],
    images: ["/images/hero-interior.jpg", "/images/wooden-chair.jpg"],
    dimensions: "760 × 790 × 740 mm",
    weight: "14.2 kg",
    materials: "Solid White Oak Frame, Belgian Oat-Linen Bouclé, High-Resilience Eco Foam",
    warranty: "10-Year Structural Heirloom Warranty",
    featured: true,
    newArrival: true,
    reviews: [],
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "companion-extra-sleeping",
    title: "A companion for extra sleeping",
    date: "23 Jul 2016",
    category: "Interior Living",
    readTime: "4 min read",
    author: "Freja Holm",
    image: "/images/blog-bedroom.jpg",
    excerpt:
      "How layered natural textiles, pale oak nightstands, and glare-free warm lamps transform bedrooms into restorative sanctuaries.",
    content: [
      "Creating a truly restorative bedroom begins by editing away visual noise. Replace glossy synthetics with tactile, breathable materials—washed linen bedding, brushed solid oak bedside tables, and warm matte ceramics.",
      "Lighting plays an equally decisive role. Instead of harsh overhead fixtures, pair a low-glare Nordic pendant or warm amber bedside lamp with dimmable bulbs set to 2700K so your circadian rhythm naturally unwinds.",
      "Finally, keep surfaces clear with a single carved ash valet tray for watches and glasses—bringing quiet ceremony to the first and last moments of every day.",
    ],
  },
  {
    id: "outdoor-seating-inspiration",
    title: "Outdoor seating collection inspiration",
    date: "23 Jul 2016",
    category: "Outdoor & Terrace",
    readTime: "5 min read",
    author: "Søren Lind",
    image: "/images/blog-outdoor.jpg",
    excerpt:
      "Extend Scandinavian architectural warmth onto your terrace with weathered teak silhouettes, blown-glass candle lanterns, and organic greenery.",
    content: [
      "Modern outdoor living blurs the boundary between architectural interior and open-air garden. By echoing the same timber tones and neutral linen upholstery outside, your terrace becomes a seamless extra room.",
      "Anchor evening gatherings with wind-shielded glass candle lanterns on low wooden tables. As dusk settles, warm flames reflect against natural grain and foliage to create unmistakable hygge.",
      "Choose sustainably harvested outdoor hardwoods that silver gracefully with the seasons, requiring minimal upkeep while gaining richer character every summer.",
    ],
  },
  {
    id: "craft-of-nordic-woodcraft",
    title: "The quiet craft of Nordic woodcraft",
    date: "14 Nov 2026",
    category: "Design Craft",
    readTime: "6 min read",
    author: "Mikkel Strand",
    image: "/images/watch-detail.jpg",
    excerpt:
      "Inside our Copenhagen partner workshops where FSC-certified Nordic birch and oak are turned into modern daily companions.",
    content: [
      "Every piece of timber tells a slow, seasonal story. In our partner studios across Denmark and Northern Italy, master craftspeople select kiln-dried birch, ash, and white oak boards strictly for grain harmony and structural tension.",
      "Rather than masking wood beneath thick lacquers, we finish every watch case, tray, and chair frame with natural plant oils and beeswax—allowing the surface to breathe and develop a warm patina shaped by your daily touch.",
    ],
  },
]

export const PROMO_CODES: Record<string, { discountPercent: number; label: string }> = {
  WOOD20: { discountPercent: 20, label: "20% Off Welcome Gift" },
  NORDIC10: { discountPercent: 10, label: "10% Off Member Savings" },
}
