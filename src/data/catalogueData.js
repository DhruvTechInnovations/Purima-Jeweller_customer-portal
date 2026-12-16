// ==============================================================================
// PURNIMA JEWELLERS — CATALOGUE DATA
// ==============================================================================
// This file stores all product items, categories, and metal filter options.
// To add more products, scroll down to the "products" array and add new items
// using the template provided below.
// ==============================================================================

export const categories = ["All", "Rings", "Necklaces", "Earrings", "Bangles"];

export const metalTypes = [
  "All",
  "Gold 22K",
  "Gold 24K",
  "Gold 18K",
  "Silver",
  "Diamond",
];

/**
 * PRODUCT SCHEMA GUIDE:
 * ---------------------
 * {
 *   id: 12,                              // Unique number
 *   name: "Product Name",                // Name displayed on card & modal
 *   weight: "14.5g",                     // Product weight (e.g., "14.5g", "5.2g")
 *   metal: "Gold 22K",                   // "Gold 22K", "Gold 24K", "Gold 18K", "Silver", "Diamond"
 *   style: "Traditional",                // "Traditional", "Modern", "Minimalist", "Casual"
 *   metalColor: "Yellow Gold",           // "Yellow Gold", "Gold", "Antique Gold", "Rose Gold", "White Gold"
 *   ageGroup: "Adult",                   // "Adult", "Teen", "Kids"
 *   gender: "Women",                     // "Women", "Men", "Unisex"
 *   image: "/images/your_image.jpeg",    // Main thumbnail image
 *   images: [                            // Gallery images for product view modal
 *     "/images/your_image.jpeg",
 *     "/images/your_image_2.jpeg",
 *   ],
 *   category: "Necklaces",               // "Necklaces", "Earrings", "Rings", "Bangles"
 *   popular: false,                      // true (adds "Popular" badge) or false
 *   wishlisted: false,                   // default wishlist state
 *   sku: "PJ-NCK-101",                   // Unique product SKU code
 *   purity: "22K 916 BIS Hallmarked",    // Purity / hallmark details
 *   makingCharges: "12%",                // Making charges percentage or text
 *   description: "Description here...",  // Detailed text description
 * }
 */

export const products = [
  // ============================================================================
  // Necklaces & Harams (Authentic Purnima Jewellers Collection)
  // ============================================================================
  {
    id: 1,
    name: "Heritage Temple Mango Mala & Lakshmi Necklace",
    weight: "48.5g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product1.png",
    images: ["/CatalogueImages/product1.png", "/CatalogueImages/product1_1.png", "/CatalogueImages/product1_2.png"],
    category: "Necklaces",
    popular: true,
    wishlisted: false,
    sku: "PJ-NCK-101",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "13.5%",
    description:
      "Grand heritage temple necklace crafted in 22K antique gold, featuring traditional mango/paisley motifs, Goddess Lakshmi centerpiece, emerald cabochons, and delicate hanging pearl clusters.",
  },
  {
    id: 2,
    name: "Royal Antique Gold Choker & Jhumka Set",
    weight: "52.0g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product2.png",
    images: ["/CatalogueImages/product2.png", "/CatalogueImages/product2_1.png", "/CatalogueImages/product2_2.png"],
    category: "Necklaces",
    popular: true,
    wishlisted: false,
    sku: "PJ-SET-102",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "14%",
    description:
      "Regal bridal choker set in 22K antique matte finish, accompanied by matching jhumka earrings. Decorated with handcrafted peacock embossing, ruby florets, and vibrant emerald bead hangings.",
  },
  {
    id: 3,
    name: "Divine Lakshmi Temple Choker Necklace",
    weight: "38.2g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product3.png",
    images: ["/CatalogueImages/product3.png", "/CatalogueImages/product3_1.png", "/CatalogueImages/product3_2.png"],
    category: "Necklaces",
    popular: false,
    wishlisted: false,
    sku: "PJ-NCK-103",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "13%",
    description:
      "Intricately detailed temple choker starring Goddess Lakshmi flanked by sacred peacocks and floral vine filigree, accented with emerald droplets and natural pearl tassels.",
  },
  {
    id: 4,
    name: "Imperial Peacock Temple Gold Haram",
    weight: "64.0g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product4.png",
    images: ["/CatalogueImages/product4.png", "/CatalogueImages/product4_1.png", "/CatalogueImages/product4_2.png"],
    category: "Necklaces",
    popular: true,
    wishlisted: false,
    sku: "PJ-HRM-104",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "14.5%",
    description:
      "A statement long temple haram exhibiting master artisan repousse work. Dancing peacocks frame a grand central pendant highlighted with rubies, emeralds, and pearl bunches.",
  },
  {
    id: 5,
    name: "Opulent Temple Collar Necklace",
    weight: "42.8g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product5.png",
    images: ["/CatalogueImages/product5.png", "/CatalogueImages/product5_1.png", "/CatalogueImages/product5_2.png"],
    category: "Necklaces",
    popular: false,
    wishlisted: false,
    sku: "PJ-NCK-105",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "13%",
    description:
      "Broad collar necklace handcrafted in 22K antique gold, studded with rich ruby florets and oval emerald drops, finished with dense clusters of seed pearls along the fringe.",
  },
  {
    id: 6,
    name: "Layered Emerald Beads Mala with Diamond Brooch",
    weight: "36.5g",
    metal: "Diamond",
    style: "Modern",
    metalColor: "Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product6.png",
    images: ["/CatalogueImages/product6.png", "/CatalogueImages/product6_1.png", "/CatalogueImages/product6_2.png"],
    category: "Necklaces",
    popular: true,
    wishlisted: false,
    sku: "PJ-ML-106",
    purity: "Natural Zambian Emeralds & VVS Diamonds (18K Gold)",
    makingCharges: "12%",
    description:
      "Lavish multi-tier emerald bead necklace featuring luminous faceted gemstone beads and an asymmetrical side brooch encrusted with sparkling certified VVS diamonds.",
  },
  {
    id: 7,
    name: "Ornate Goddess Lakshmi Temple Necklace",
    weight: "45.0g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Yellow Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product7.png",
    images: ["/CatalogueImages/product7.png", "/CatalogueImages/product7_1.png", "/CatalogueImages/product7_2.png"],
    category: "Necklaces",
    popular: false,
    wishlisted: false,
    sku: "PJ-NCK-107",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "13.5%",
    description:
      "Lustrous 22K yellow gold temple necklace with an auspicious Lakshmi idol centerpiece, detailed feather filigree work, and emerald drop bead hangings.",
  },
  {
    id: 8,
    name: "Grand Antique Matte Finish Lakshmi Haram",
    weight: "72.0g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product8.png",
    images: ["/CatalogueImages/product8.png", "/CatalogueImages/product8_1.png", "/CatalogueImages/product8_2.png"],
    category: "Necklaces",
    popular: true,
    wishlisted: false,
    sku: "PJ-HRM-108",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "15%",
    description:
      "Breathtaking traditional long haram featuring an elaborate multi-tiered Lakshmi and peacock pendant, antique nakshi chain links, and emerald gemstone drops.",
  },
  {
    id: 9,
    name: "Royal Multi-Strand Emerald Beads Mala",
    weight: "34.0g",
    metal: "Diamond",
    style: "Modern",
    metalColor: "Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product9.png",
    images: ["/CatalogueImages/product9.png", "/CatalogueImages/product9_1.png", "/CatalogueImages/product9_2.png"],
    category: "Necklaces",
    popular: false,
    wishlisted: false,
    sku: "PJ-ML-109",
    purity: "Natural Emeralds & Brilliant Cut Diamonds",
    makingCharges: "12%",
    description:
      "Five cascading strands of brilliant emerald beads unified by an 18K gold and diamond floral side motif. A regal ornament suited for contemporary gala ensembles.",
  },
  {
    id: 11,
    name: "Peacock Nakshi Temple Haram",
    weight: "68.2g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product11.png",
    images: ["/CatalogueImages/product11.png", "/CatalogueImages/product11_1.png", "/CatalogueImages/product11_2.png"],
    category: "Necklaces",
    popular: true,
    wishlisted: false,
    sku: "PJ-HRM-111",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "14.5%",
    description:
      "Opulent South Indian temple jewellery haram showcasing master nakshi artwork with divine motifs, embellished with emerald teardrops and pearl tassels.",
  },
  {
    id: 12,
    name: "Temple Deity Choker with Emerald Droplets",
    weight: "35.6g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Yellow Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product12.png",
    images: ["/CatalogueImages/product12.png", "/CatalogueImages/product12_1.png", "/CatalogueImages/product12_2.png"],
    category: "Necklaces",
    popular: false,
    wishlisted: false,
    sku: "PJ-NCK-112",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "13%",
    description:
      "Delicate temple choker necklace featuring dancing deities enclosed in floral halos, highlighted with polished emerald cabochons and natural pearl accents.",
  },
  {
    id: 13,
    name: "Sri Ram Parivar Heritage Gold Haram",
    weight: "78.4g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product13.png",
    images: ["/CatalogueImages/product13.png", "/CatalogueImages/product13_1.png", "/CatalogueImages/product13_2.png"],
    category: "Necklaces",
    popular: true,
    wishlisted: false,
    sku: "PJ-HRM-113",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "15%",
    description:
      "Exquisite devotional temple haram featuring the sacred Sri Ram Parivar intricately sculpted in 22K antique gold, bordered with ruby accents and emerald drops.",
  },

  // ============================================================================
  // Earrings
  // ============================================================================
  {
    id: 10,
    name: "Antique Gold Temple Jhumkas with Emerald Beads",
    weight: "18.5g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product10.png",
    images: ["/CatalogueImages/product10.png", "/CatalogueImages/product10_1.png", "/CatalogueImages/product10_2.png"],
    category: "Earrings",
    popular: true,
    wishlisted: false,
    sku: "PJ-JHK-110",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "12%",
    description:
      "Magnificent pair of traditional 22K antique gold jhumkas featuring floral stud tops, sculpted temple domes, and delicate cascades of emerald and pearl seed beads.",
  },
  {
    id: 14,
    name: "Floral Filigree Gold Jhumkas",
    weight: "12.4g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Yellow Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/CatalogueImages/product14.png",
    images: ["/CatalogueImages/product14.png", "/CatalogueImages/product14_1.png", "/CatalogueImages/product14_2.png"],
    category: "Earrings",
    popular: false,
    wishlisted: false,
    sku: "PJ-ERG-114",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "11%",
    description:
      "Handcrafted 22K gold jhumkas with fine filigree detailing, ruby accents, and hanging emerald beads.",
  },

  // ============================================================================
  // Bangles
  // ============================================================================
  {
    id: 15,
    name: "Designer Antique Gold Temple Kadas",
    weight: "32.0g",
    metal: "Gold 22K",
    style: "Traditional",
    metalColor: "Antique Gold",
    ageGroup: "Adult",
    gender: "Women",
    image: "/images/bangles_home.jpeg",
    images: ["/images/bangles_home.jpeg"],
    category: "Bangles",
    popular: true,
    wishlisted: false,
    sku: "PJ-BNG-115",
    purity: "22K 916 BIS Hallmarked",
    makingCharges: "12%",
    description:
      "Pair of handcrafted 22K antique gold kada bangles with floral repousse carvings, ruby gemstones, and side screw clasps.",
  },

  // ============================================================================
  // Rings
  // ============================================================================
  // {
  //   id: 16,
  //   name: "Solitaire Diamond Royal Ring",
  //   weight: "4.8g",
  //   metal: "Diamond",
  //   style: "Modern",
  //   metalColor: "Yellow Gold",
  //   ageGroup: "Adult",
  //   gender: "Women",
  //   image:
  //     "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
  //   images: [
  //     "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
  //   ],
  //   category: "Rings",
  //   popular: true,
  //   wishlisted: false,
  //   sku: "PJ-RNG-116",
  //   purity: "18K Gold & VVS-EF Certified Solitaire Diamond",
  //   makingCharges: "10%",
  //   description:
  //     "Exquisitely handcrafted 18K yellow gold band crowned with a brilliant round cut solitaire diamond for everlasting sparkle.",
  // },
];
