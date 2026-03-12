import { Product, ProductCategory, Review } from "./types";

export const MOCK_PRODUCTS: Product[] = [
  // ═══════════════════════════ NECKLACES (7) ═══════════════════════════
  {
    id: "p1",
    name: "22K Gold Bridal Choker",
    category: ProductCategory.NECKLACE,
    price: 245000,
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    description: "A majestic heirloom-quality choker crafted in pure 22K yellow gold. Features intricate filigree work and semi-precious ruby embellishments. Perfect for weddings and grand celebrations.",
    material: "Gold",
    purity: "22K",
    weight: "35g"
  },
  {
    id: "p6",
    name: "18K Gold Lightweight Chain",
    category: ProductCategory.NECKLACE,
    price: 28500,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop",
    rating: 4.3,
    description: "A sleek 18K gold chain with a box-link pattern. Lightweight yet durable, ideal for everyday wear. Comes with a spring ring clasp for easy fastening.",
    material: "Gold",
    purity: "18K",
    weight: "6g"
  },
  {
    id: "p8",
    name: "Temple Jewellery Haram",
    category: ProductCategory.NECKLACE,
    price: 350000,
    image: "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    description: "Heavy 22K gold long necklace (Haram) inspired by South Indian temple architecture. Features Lakshmi coin motifs with intricate granulation work. A masterpiece of craftsmanship.",
    material: "Gold",
    purity: "22K",
    weight: "50g"
  },
  {
    id: "p16",
    name: "Mangalsutra Necklace",
    category: ProductCategory.NECKLACE,
    price: 48000,
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    description: "Modern short Mangalsutra design with genuine black onyx beads and a solitaire diamond pendant set in 22K yellow gold. Perfect blend of tradition and contemporary style.",
    material: "Gold",
    purity: "22K",
    weight: "8g"
  },
  {
    id: "p17",
    name: "Kundan Polki Necklace Set",
    category: ProductCategory.NECKLACE,
    price: 185000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    description: "Exquisite Kundan Polki bridal necklace set with uncut diamonds and meenakari enamel work on the reverse. Includes matching earrings. Handcrafted by Jaipur artisans in 22K gold.",
    material: "Gold",
    purity: "22K",
    weight: "42g"
  },
  {
    id: "p18",
    name: "Pearl Layer Necklace",
    category: ProductCategory.NECKLACE,
    price: 15500,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=800&auto=format&fit=crop",
    rating: 4.4,
    description: "Three-layer freshwater pearl necklace with 18K gold clasp and spacer beads. Elegant and timeless, perfect for office wear or evening occasions. Pearls sourced from Hyderabad.",
    material: "Gold & Pearls",
    purity: "18K",
    weight: "15g"
  },
  {
    id: "p19",
    name: "Silver Oxidized Tribal Necklace",
    category: ProductCategory.NECKLACE,
    price: 4200,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
    rating: 4.2,
    description: "Handcrafted oxidized silver tribal necklace with coin pendants and ghungroo details. Inspired by Rajasthani folk jewellery traditions. Adjustable thread closure.",
    material: "Silver",
    purity: "925 Sterling",
    weight: "45g"
  },

  // ═══════════════════════════ RINGS (6) ═══════════════════════════
  {
    id: "p2",
    name: "Platinum Love Bands (Pair)",
    category: ProductCategory.RINGS,
    price: 65000,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    description: "His and Hers matching platinum bands with brushed finish and a single embedded VS clarity diamond. Engraving available. The ultimate symbol of enduring love.",
    material: "Platinum",
    purity: "Pt 950",
    weight: "8g (Pair)"
  },
  {
    id: "p3",
    name: "18K Rose Gold Diamond Ring",
    category: ProductCategory.RINGS,
    price: 42000,
    image: "https://images.unsplash.com/photo-1603974372039-adc49044b6bd?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    description: "Contemporary rose gold ring featuring a halo of 12 real VS clarity diamonds surrounding a central 0.30ct stone. Elegant, modern, and perfect for engagements.",
    material: "Rose Gold",
    purity: "18K",
    weight: "3.5g"
  },
  {
    id: "p13",
    name: "Diamond Solitaire Ring",
    category: ProductCategory.RINGS,
    price: 155000,
    image: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    description: "A classic 1-carat GIA certified solitaire diamond set in 18K white gold with a six-prong Tiffany setting. The epitome of elegance and grace. Comes with authenticity certificate.",
    material: "White Gold",
    purity: "18K",
    weight: "3.8g"
  },
  {
    id: "p20",
    name: "22K Gold Men's Signet Ring",
    category: ProductCategory.RINGS,
    price: 38000,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
    rating: 4.5,
    description: "Bold 22K yellow gold signet ring with a flat oval top and polished band. Perfect for men who appreciate classic Indian gold jewellery. Substantial feel on the hand.",
    material: "Gold",
    purity: "22K",
    weight: "6g"
  },
  {
    id: "p21",
    name: "Ruby Cocktail Ring",
    category: ProductCategory.RINGS,
    price: 72000,
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    description: "Stunning cocktail ring featuring a 2.5ct natural Burmese ruby surrounded by a double halo of round brilliant diamonds. Set in 18K yellow gold with intricate gallery work.",
    material: "Gold",
    purity: "18K",
    weight: "5.2g"
  },
  {
    id: "p22",
    name: "Silver Toe Ring Set (5 Pairs)",
    category: ProductCategory.RINGS,
    price: 2800,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
    rating: 4.3,
    description: "Traditional Indian toe ring set in 925 sterling silver. Five unique designs including floral, peacock, and geometric patterns. Adjustable sizing. Perfect for brides.",
    material: "Silver",
    purity: "925 Sterling",
    weight: "18g (set)"
  },

  // ═══════════════════════════ EARRINGS (6) ═══════════════════════════
  {
    id: "p10",
    name: "18K Gold Emerald Studs",
    category: ProductCategory.EARRINGS,
    price: 32000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    description: "Natural Colombian emerald gemstones (1.2ct total) set in 18K yellow gold with secure screw-back posts. Classic studs that add a pop of vivid green to any outfit.",
    material: "Gold",
    purity: "18K",
    weight: "3g"
  },
  {
    id: "p23",
    name: "Chandbali Pearl Earrings",
    category: ProductCategory.EARRINGS,
    price: 56000,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    description: "Traditional Hyderabadi Chandbali earrings in 22K gold with freshwater pearl drops and meenakari enamel work. Crescent moon design inspired by Nizami heritage. Lightweight despite grand appearance.",
    material: "Gold & Pearls",
    purity: "22K",
    weight: "12g"
  },
  {
    id: "p24",
    name: "Diamond Hoop Earrings",
    category: ProductCategory.EARRINGS,
    price: 89000,
    image: "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    description: "Inside-out diamond hoop earrings with 2.0ct total weight of round brilliant diamonds set in 14K white gold. 25mm diameter with secure hinged snap closure.",
    material: "White Gold",
    purity: "14K",
    weight: "6g"
  },
  {
    id: "p25",
    name: "Jhumka Gold Earrings",
    category: ProductCategory.EARRINGS,
    price: 45000,
    image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    description: "Classic South Indian bell-shaped Jhumka earrings in 22K gold with ruby and emerald stone accents. Features delicate gold bead dangling. Perfect for weddings and festivals.",
    material: "Gold",
    purity: "22K",
    weight: "10g"
  },
  {
    id: "p26",
    name: "Silver Oxidized Jhumkas",
    category: ProductCategory.EARRINGS,
    price: 1800,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=800&auto=format&fit=crop",
    rating: 4.4,
    description: "Bohemian-style oxidized silver Jhumka earrings with ghungroo bell details. Lightweight and trendy. Perfect for college wear and casual outings. Nickel-free and hypoallergenic.",
    material: "Silver",
    purity: "925 Sterling",
    weight: "8g"
  },
  {
    id: "p27",
    name: "Solitaire Diamond Studs",
    category: ProductCategory.EARRINGS,
    price: 125000,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    description: "Classic 1.0ct total (0.50ct each) round brilliant diamond studs in 18K white gold with four-prong basket setting. GIA certified, E color, VS1 clarity.",
    material: "White Gold",
    purity: "18K",
    weight: "2.5g"
  },

  // ═══════════════════════════ BRACELETS (6) ═══════════════════════════
  {
    id: "p9",
    name: "Sterling Silver Chain Bracelet",
    category: ProductCategory.BRACELETS,
    price: 3500,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
    rating: 4.5,
    description: "Chunky 925 sterling silver chain bracelet suitable for men and women. High polish finish with a secure lobster clasp. Italian-style curb link design.",
    material: "Silver",
    purity: "925 Sterling",
    weight: "20g"
  },
  {
    id: "p12",
    name: "22K Gold Bangles (Set of 2)",
    category: ProductCategory.BRACELETS,
    price: 125000,
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    description: "Traditional solid 22K gold bangles with alternating matte and diamond-cut finish. Hallmarked BIS 916. Essential for the Indian bridal trousseau. Size: 2.6 inches inner diameter.",
    material: "Gold",
    purity: "22K",
    weight: "18g"
  },
  {
    id: "p15",
    name: "Diamond Tennis Bracelet",
    category: ProductCategory.BRACELETS,
    price: 195000,
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    description: "A stunning line of 3.0ct total brilliant-cut diamonds set in 14K white gold with secure box clasp and safety latch. 7 inches length. Adds understated glamour to any wrist.",
    material: "White Gold",
    purity: "14K",
    weight: "12g"
  },
  {
    id: "p28",
    name: "22K Gold Kada (Men's)",
    category: ProductCategory.BRACELETS,
    price: 82000,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    description: "Heavy 22K gold Kada bracelet for men with a traditional Punjabi design. Features lion head terminals with detailed engraving. Adjustable open-back design. Bold and masculine.",
    material: "Gold",
    purity: "22K",
    weight: "22g"
  },
  {
    id: "p29",
    name: "Charm Bracelet Rose Gold",
    category: ProductCategory.BRACELETS,
    price: 18500,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
    rating: 4.5,
    description: "Delicate 18K rose gold charm bracelet featuring 5 charms: heart, star, crescent moon, evil eye, and infinity symbol. Adjustable chain length 6.5–8 inches. Perfect gift for her.",
    material: "Rose Gold",
    purity: "18K",
    weight: "5g"
  },
  {
    id: "p30",
    name: "Ruby & Gold Bangle",
    category: ProductCategory.BRACELETS,
    price: 68000,
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    description: "Elegant 22K gold bangle studded with 8 natural oval-cut rubies and surrounded by tiny diamond accents. Screw-type opening for secure fit. A perfect festive accessory.",
    material: "Gold",
    purity: "22K",
    weight: "14g"
  },

  // ═══════════════════════════ MORE NECKLACES ═══════════════════════════
  {
    id: "p31",
    name: "Antique Gold Lakshmi Necklace",
    category: ProductCategory.NECKLACE,
    price: 275000,
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    description: "Antique finish 22K gold necklace featuring a central Goddess Lakshmi pendant surrounded by mango-shaped motifs and kemp stone embellishments. Temple jewellery masterpiece.",
    material: "Gold",
    purity: "22K",
    weight: "38g"
  },
  {
    id: "p32",
    name: "Navratna Gemstone Necklace",
    category: ProductCategory.NECKLACE,
    price: 145000,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    description: "Traditional Navratna necklace with all 9 precious gemstones — ruby, pearl, coral, emerald, blue sapphire, diamond, yellow sapphire, hessonite, and cat's eye — set in 22K gold.",
    material: "Gold & Gemstones",
    purity: "22K",
    weight: "25g"
  },
  {
    id: "p33",
    name: "22K Gold Rope Chain (Men's)",
    category: ProductCategory.NECKLACE,
    price: 95000,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
    rating: 4.5,
    description: "Heavy 22K gold rope chain for men. 22 inches length with a box clasp and safety latch. Solid construction, not hollow. Hallmarked BIS 916. A statement piece.",
    material: "Gold",
    purity: "22K",
    weight: "15g"
  },
  {
    id: "p34",
    name: "Diamond Pendant Chain",
    category: ProductCategory.NECKLACE,
    price: 62000,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    description: "Delicate 18K white gold chain with a solitaire diamond drop pendant (0.40ct, VS clarity, F color). 16 inches with 2-inch extender. Perfect for everyday luxury.",
    material: "White Gold",
    purity: "18K",
    weight: "4g"
  },
  {
    id: "p35",
    name: "Choker Pearl Necklace",
    category: ProductCategory.NECKLACE,
    price: 22000,
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop",
    rating: 4.4,
    description: "Elegant single-strand freshwater pearl choker with 18K gold lobster clasp. Pearls are 7-8mm AA grade with beautiful lustre. 14 inches with 2-inch extender.",
    material: "Gold & Pearls",
    purity: "18K",
    weight: "12g"
  },
  {
    id: "p36",
    name: "Silver Hasli Necklace",
    category: ProductCategory.NECKLACE,
    price: 5500,
    image: "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?q=80&w=800&auto=format&fit=crop",
    rating: 4.3,
    description: "Rigid sterling silver Hasli (collar necklace) with a contemporary geometric design. Polished mirror finish. Perfect fusion of Indian tradition and modern minimalism.",
    material: "Silver",
    purity: "925 Sterling",
    weight: "35g"
  },

  // ═══════════════════════════ MORE RINGS ═══════════════════════════
  {
    id: "p37",
    name: "Eternity Diamond Band",
    category: ProductCategory.RINGS,
    price: 88000,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    description: "Full eternity band with channel-set round brilliant diamonds (1.5ct total) in 18K white gold. Each diamond is G color, VS2 clarity. Perfect anniversary gift.",
    material: "White Gold",
    purity: "18K",
    weight: "3.2g"
  },
  {
    id: "p38",
    name: "Blue Sapphire Ring",
    category: ProductCategory.RINGS,
    price: 95000,
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    description: "Natural Ceylon blue sapphire (3.2ct) flanked by trillion-cut diamonds, set in 18K white gold. Comes with gemological certificate. A classic royal design.",
    material: "White Gold",
    purity: "18K",
    weight: "5.5g"
  },
  {
    id: "p39",
    name: "22K Gold Temple Ring",
    category: ProductCategory.RINGS,
    price: 28000,
    image: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=800&auto=format&fit=crop",
    rating: 4.4,
    description: "Traditional South Indian temple-style ring in 22K gold with Goddess Lakshmi motif. Adjustable size with an open-back design. Antique matte finish.",
    material: "Gold",
    purity: "22K",
    weight: "4.5g"
  },
  {
    id: "p40",
    name: "Three-Stone Diamond Ring",
    category: ProductCategory.RINGS,
    price: 210000,
    image: "https://images.unsplash.com/photo-1603974372039-adc49044b6bd?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    description: "Past, Present, Future trilogy ring with three round brilliant diamonds (1.8ct total) in 18K white gold. Center stone is 0.80ct, E color, VVS2. GIA certified.",
    material: "White Gold",
    purity: "18K",
    weight: "4.2g"
  },
  {
    id: "p41",
    name: "22K Gold Navratan Ring",
    category: ProductCategory.RINGS,
    price: 52000,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    description: "Astrological Navratna ring with 9 natural gemstones arranged in the traditional planetary layout. Set in 22K yellow gold with engraved Sanskrit mantra on the inner band.",
    material: "Gold & Gemstones",
    purity: "22K",
    weight: "7g"
  },

  // ═══════════════════════════ MORE EARRINGS ═══════════════════════════
  {
    id: "p42",
    name: "22K Gold Ear Cuff",
    category: ProductCategory.EARRINGS,
    price: 12000,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop",
    rating: 4.5,
    description: "Contemporary 22K gold ear cuff with a serpentine wrap-around design. No piercing required. Adjustable grip for comfortable all-day wear. Sold as a single piece.",
    material: "Gold",
    purity: "22K",
    weight: "2.5g"
  },
  {
    id: "p43",
    name: "Ruby Drop Earrings",
    category: ProductCategory.EARRINGS,
    price: 68000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    description: "Elegant drop earrings with pear-shaped natural Burmese rubies (2.4ct total) suspended from a diamond-studded bail. Set in 18K yellow gold with lever-back closure.",
    material: "Gold",
    purity: "18K",
    weight: "5g"
  },
  {
    id: "p44",
    name: "Pearl Button Earrings",
    category: ProductCategory.EARRINGS,
    price: 8500,
    image: "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?q=80&w=800&auto=format&fit=crop",
    rating: 4.3,
    description: "Classic 10mm South Sea pearl button earrings on 18K yellow gold posts with screw-back closure. AAA grade pearls with exceptional lustre and minimal blemishes.",
    material: "Gold & Pearls",
    purity: "18K",
    weight: "3g"
  },
  {
    id: "p45",
    name: "Maang Tikka & Earring Set",
    category: ProductCategory.EARRINGS,
    price: 75000,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    description: "Bridal Maang Tikka with matching Chandbali earrings in 22K gold. Kundan-set with polki diamonds and pearl drops. Meenakari work on reverse. Complete bridal set.",
    material: "Gold & Polki",
    purity: "22K",
    weight: "18g (set)"
  },
  {
    id: "p46",
    name: "Silver Nose Ring (Nath)",
    category: ProductCategory.EARRINGS,
    price: 2200,
    image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=80&w=800&auto=format&fit=crop",
    rating: 4.4,
    description: "Traditional Maharashtrian Nath (nose ring) in 925 sterling silver with white pearl drop and chain connector. Press-fit closure. Can be worn on left or right side.",
    material: "Silver",
    purity: "925 Sterling",
    weight: "4g"
  },
  {
    id: "p47",
    name: "Diamond Cluster Studs",
    category: ProductCategory.EARRINGS,
    price: 42000,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    description: "Flower-shaped diamond cluster studs with 14 round brilliant diamonds (0.70ct total) creating the illusion of a much larger stone. Set in 14K white gold. Screw-back posts.",
    material: "White Gold",
    purity: "14K",
    weight: "2.8g"
  },

  // ═══════════════════════════ MORE BRACELETS ═══════════════════════════
  {
    id: "p48",
    name: "22K Gold Baby Bangle (Pair)",
    category: ProductCategory.BRACELETS,
    price: 18000,
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    description: "Delicate 22K gold baby bangles (pair) with tiny jingle bells. Perfect for naming ceremonies and first birthdays. Inner diameter 1.8 inches. Smooth edges for baby comfort.",
    material: "Gold",
    purity: "22K",
    weight: "5g (pair)"
  },
  {
    id: "p49",
    name: "Men's Silver Cuff Bracelet",
    category: ProductCategory.BRACELETS,
    price: 4800,
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
    rating: 4.5,
    description: "Bold 925 sterling silver cuff bracelet for men with hammered texture and oxidized detailing. Open-back design adjusts to fit most wrist sizes. Weight: 30g.",
    material: "Silver",
    purity: "925 Sterling",
    weight: "30g"
  },
  {
    id: "p50",
    name: "Diamond & Gold Bracelet",
    category: ProductCategory.BRACELETS,
    price: 420000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    description: "Luxurious 18K gold bracelet with 5.0ct total natural diamonds in an Art Deco-inspired geometric pattern. Box clasp with double safety locks. A collector's piece.",
    material: "Gold",
    purity: "18K",
    weight: "28g"
  },
  {
    id: "p51",
    name: "Meenakari Bangle Set (6 pcs)",
    category: ProductCategory.BRACELETS,
    price: 165000,
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    description: "Set of 6 Rajasthani Meenakari bangles in 22K gold with vibrant enamel work in red, green, and blue. Each bangle features a unique floral design. Size 2.4 inches.",
    material: "Gold",
    purity: "22K",
    weight: "48g (set)"
  },
  {
    id: "p52",
    name: "Pearl & Gold Chain Bracelet",
    category: ProductCategory.BRACELETS,
    price: 24000,
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
    rating: 4.4,
    description: "Dainty 18K gold chain bracelet alternating with 5mm freshwater pearls. Adjustable 6-8 inches with heart-shaped extension chain. A sweet everyday luxury piece.",
    material: "Gold & Pearls",
    purity: "18K",
    weight: "4g"
  },
  {
    id: "p53",
    name: "Silver Anklet Bracelet (Pair)",
    category: ProductCategory.BRACELETS,
    price: 3200,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
    rating: 4.3,
    description: "Traditional Indian Payal (anklet) pair in 925 sterling silver with ghungroo bells. Adjustable chain link design. Produces a pleasant tinkling sound while walking.",
    material: "Silver",
    purity: "925 Sterling",
    weight: "25g (pair)"
  },
  {
    id: "p54",
    name: "22K Gold Broad Cuff Bangle",
    category: ProductCategory.BRACELETS,
    price: 235000,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    description: "Statement 22K gold broad cuff bangle with intricate Nakshi work depicting peacock and floral motifs. Screw-type opening. Width 35mm. A showstopper for weddings.",
    material: "Gold",
    purity: "22K",
    weight: "32g"
  },
  {
    id: "p55",
    name: "Silver Gemstone Bracelet",
    category: ProductCategory.BRACELETS,
    price: 950,
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
    rating: 4.1,
    description: "Bohemian-style 925 silver bracelet with 7 natural semi-precious gemstones — amethyst, garnet, peridot, citrine, blue topaz, rose quartz, and turquoise. Adjustable thread closure.",
    material: "Silver & Gemstones",
    purity: "925 Sterling",
    weight: "10g"
  },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    productId: "p1",
    userId: "u2",
    userName: "Anjali Gupta",
    rating: 5,
    comment: "The gold purity is perfect. Verified it at my local jeweler. Stunning craftsmanship.",
    date: "2023-10-15",
    status: "approved"
  },
  {
    id: "r2",
    productId: "p1",
    userId: "u3",
    userName: "Meera R.",
    rating: 4,
    comment: "Beautiful design but the making charges were a bit high.",
    date: "2023-10-18",
    status: "approved"
  },
  {
    id: "r3",
    productId: "p5",
    userId: "u4",
    userName: "Sneha P.",
    rating: 5,
    comment: "Authentic silver. Love the oxidized look.",
    date: "2023-10-20",
    status: "approved"
  },
  {
    id: "r4",
    productId: "p3",
    userId: "u5",
    userName: "Rohan K.",
    rating: 5,
    comment: "She said yes! The ring sparkles amazingly in the light.",
    date: "2023-11-01",
    status: "approved"
  },
  {
    id: "r5",
    productId: "p1",
    userId: "u6",
    userName: "Kavita S.",
    rating: 2,
    comment: "Delivery took longer than expected for such an expensive item.",
    date: "2023-11-05",
    status: "pending"
  }
];

export const MESSY_SALES_DATA = [
  { "prod_id": "p1", "sale_amt": "245000", "date": "2024-01-15", "channel": "web", "region": "North" },
  { "productID": "p5", "amount": 2800, "txn_date": "2024-01-18", "source": "mobile_app", "loc": "Mumbai" },
  { "id": "p1", "price": 245000, "dt": "2024-02-05", "platform": "web", "zone": "South" },
  { "item": "p3", "val": "42000", "timestamp": "2024-02-10", "origin": "instagram", "city": "Bangalore" },
  { "prod_ref": "p8", "total": 350000, "d": "2024-02-28", "referer": "facebook", "region": "North India" },
  { "prod_id": "p6", "sale_amt": 8500, "date": "2024-03-05", "channel": "web", "location": "Delhi" },
  { "unknown": "error", "val": 0 },
  { "prod_id": "p2", "sale_amt": "65000", "date": "2024-03-12", "channel": "store", "region": "West" },
  { "pid": "p1", "cost": "245000", "date": "2024-03-15", "region": "East" },
  { "id": "p9", "price": 3500, "date": "2024-04-01", "loc": "Chennai", "channel": "app" },
  { "item_id": "p10", "amt": 32000, "date": "2024-04-05", "city": "Pune", "source": "web" },
  { "prod": "p12", "sale": 125000, "when": "2024-04-10", "where": "Kolkata" }
];