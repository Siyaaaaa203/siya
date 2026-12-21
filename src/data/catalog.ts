export type RouteId =
  | 'home'
  | 'skincare'
  | 'makeup'
  | 'new-arrivals'
  | 'bestsellers'
  | 'product'
  | 'bag'
  | 'checkout'
  | 'account'
  | 'about'
  | 'journal'
  | 'contact';

export type AccountTab = 'overview' | 'orders' | 'addresses' | 'wishlist' | 'returns';

export const DESIGN_IMAGES = {
  serum:
    'https://lh3.googleusercontent.com/aida/ALJJyrC5AuXk5dfxQtu6DQgWzmYp4ZLzUwKKrSvdOgDSx1mgLZ1ZFh1wwZ14mRXJFnop0FulCzqVhWPrAOayIMpVKGCEsWY-UTQxRo3hOLcUjIdVyd-u20kD79bk5n1P7EbOS0XfiHpcCkSBmGW4nM1gXm6zwNvZ-YSKDiaMfp7lG1WmRMHI1oiiVJ4P63Q7xXbhOuriTq2x2wBeUm3OfrmUvbcAnvRx_OTeKkJ43Kc4JZzHbyBNCEU',
  lipstick:
    'https://lh3.googleusercontent.com/aida/ALJJyrBcD8y7GSBI5jACSItmWjdj54BRjVUgOEFCeRZhkyfugdrHmO1kwsXmex4PD20rBaijXXjeINoDiANnqDBtrnuRApDH70bFtypdOUVgWHwNkhBSzsIJF-7u5rGVuAyfWepaps869oKnQUwRT4L46HugWAT1NHjnMt4S7S_7NnsXA5nn5vyTYxCyTpACttcWei4XAYSg79btTisVwub-V_iDfdfxxVIaFxkoivnDT-PW0YH3oeW6ei99',
  cream:
    'https://lh3.googleusercontent.com/aida/ALJJyrBO7cN4DZmaw2sshHXwP8-bL2dkLKl9KWZea7CHhc2np9dS1o8yuJaQIHJfcyxtY8oZf6Ofl2Fuh7HsSRNff5ZcISToFJ08rZb7Hf7r4nmmmqJQUaiH7lm_GxPuI86n1bSCOzKkZMUBJWOb-IthQzMaMyviHDvtjqyhUVy9JgI4-TnRlC4dXVWnD0nXCaoeq-FTCVWjDAFaNbNJV3Oo4P36RVgMsGBjUHIB-F1ELsCOaKikSw4',
  cleanser:
    'https://lh3.googleusercontent.com/aida/ALJJyrCeFqv7x9gIwEaEt4XbJAn_zHyeZRiV4CiEwMvy8KqTuDQ1UV0xbfEB1gARB4RYpVeTPlGk3t3zodU58AV_8RBQLKlGva0MHhPx8adnAiYfPKF3lYqfJxT3aPjlH8KWut354y7WWYghVoBqxhvn0ixWTEEyhfWTlYOBnvCB11nImkxumoku_lEiaYQRjyg-0tnJgZNfL9fxIULkpePN6AIds-wed9eSRLhjlwlVqQwjKnfueu87iqUe',
  blush:
    'https://lh3.googleusercontent.com/aida/ALJJyrD5do3SKDmy92StGSZDCctwTJRsVeOdzQM80BMoDZG7ySewqHF6JEsPnWcyifFd4DHFYDfk_6CUCkOpl5eT9w8uXUIJb6RFiYIxlRNQJm_CNg3w7bk9z7SVsp32MBWuxgLXfEdkBhCjb-FyX6MT2-QxDPEpKHlLveG9GvA93xuCRyz-Avztv9M2S6UUkoKjYQ5ZIagNepYh8bw_CkhIbaQe5hIDD_wdQXZpRqdhwPpJ7cAeXHw',
  palette:
    'https://lh3.googleusercontent.com/aida/ALJJyrAkKpY6lgkxnpfUy5ECWF1uiD1GigVALjmDbmAYtUSiLtOPtHBXxeovnWCaBFZOewgdjfovqI_kr7ZRwj2blOHjEks1brMnE1T5UCvYFLNoF_SaOV967k2y3kn0op5uqXiD9RD_j50JqFciwp6aYaY-SKvlsghSz9X_kunSLVSzu86mKvvLxTjMcJCJ_7FBEg6VGncLk4nD_EFq1OvZ3yGgKo4k-ivxqXPzypxijbt4vfnuQE9n',
  gloss:
    'https://lh3.googleusercontent.com/aida/ALJJyrCzWbNDCbdVRFUt0NrkFgSgS1v8NzO4qocIVyeJBiiaX1dyayUMQVjsmrggkKBYnAGZgQUqbKvsts2qcbp-F_br7JsXVc2nG-yQZ7aokHyNKrC8vpSX_OUm7thXgJDU7fSI3_5J0OkiezP5v9Gy7HtqTrdSxhH1hwpag4FHH1n1CyuXnXC3Nzrz7SfSMlQSJpzpKAvDyaxm9vFeBG7kOkXyodA1SFnFAopupf1U0bX9mph5Cw',
  catSkincare:
    'https://lh3.googleusercontent.com/aida/ALJJyrD9k_nhQY-krhLT8RLc386ZyJ-DoRMn5QnP6jpieYRX9h6da5TLoKBVwfnIT2Wac0hTZ-b_L5pZp0CJspIupzHEAje8Aa3n9cCgZTZo77YUKZgGqNA-9xOggNdI_XX3ZgeGllb6uWjvMI1_VXygkGm6vFJL3RlUC3nRvpdWr8xAxAnmttdGBhVspW2KBexVoJPu0BCPp30x6FtBPPmNgdwMfkiRkjcPo8W3qYEPfbRJMMdxlDkNww',
  catMakeup:
    'https://lh3.googleusercontent.com/aida/ALJJyrBRyYX9ixrSf0gePQTq210riWoW2RGqsvtUc6xdN8p-d_O08wq6Vetv1ObFMd8QNs3QD4siGcvu-YiPpf98nL-FgR0UFXK6BAr2wbnOv1HIKi0tuKn-O_7oL0MQsnRuhMWsYlxusm3eCW8lKaHnyLFRLU3WyZUyeC8qCCAWrCvrcqNEQ2v5LwfpG0iB8c0x-8gjjjEaLw7b8zptUofK7mnwIZWR37FV07tm0YpB3-429DNttg',
  journalRitual:
    'https://lh3.googleusercontent.com/aida/ALJJyrBqrnMclsGsTLkYPJd-hKxLRDPCzunCVQ7GqhtolsQRX9E0QGisVUF0Lbgjo1YNxwoiWo2hbdExidGa43-lUNqcrcGCytpDirMgMY28y0mzq6uLAfA7_dgyrM8Ko55HxalLQmduYGdWYBXlvzLa7PL6WhNFNd52abu3P7ma6Ed6rWWZZBGj9V3TXpSP3WzyezVYCjvFJNmAN4Tv4_dlEnb8_z3lV_ZIBQWJ6pTrWBNxuImNdEH8xHVo',
  brandAtelier:
    'https://lh3.googleusercontent.com/aida/ALJJyrAgZRMsQhQJQH68pa5ep1Gz-3qwdh68ylED-dZwoa6uc8oFIDIdnKBZoueU8Q8cw8MZMlQZWkxd4SpvP7vyhQ4VKrO8mkOSyrrkYc28ok7s4pfMAF-Cxd25QgZ45o8N7nMI6KhL3cqa95jHU8rFk4YQ8Vqs56b5RXVo5Qw9J2GSJaYIR96y3Ks4h_a4pzvTLZamvMNzYMJu4_CyOC_ySqkNRIo92v2q_WVx0dS9gBCo3kH0Zrr3Yv3S',
};

export interface ProductShade {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  line: 'AURELIA SKIN' | 'AURELIA COLOUR';
  category: 'skincare' | 'makeup';
  subcategory: string;
  description: string;
  longDescription: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  tags: string[]; // skin concerns for skincare
  finishes?: string[]; // finishes for makeup
  badge?: 'New' | 'Bestseller';
  sizes: { label: string; price: number }[];
  defaultSize: string;
  shades?: ProductShade[];
  ingredients: string;
  directions: string;
  compatibility: string;
  popularity: number;
  isNew?: boolean;
  isBestseller?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'purifying-cleanser',
    name: 'The Purifying Cleanser',
    line: 'AURELIA SKIN',
    category: 'skincare',
    subcategory: 'Facial Cleanser',
    description: 'Daily cleansing & impurity removal',
    longDescription:
      'A gentle daily facial cleanser designed to remove impurities, sunscreen, and light makeup while leaving the skin feeling fresh, balanced, and calm.',
    price: 46,
    rating: 4.9,
    reviews: 204,
    image: DESIGN_IMAGES.cleanser,
    gallery: [DESIGN_IMAGES.cleanser, DESIGN_IMAGES.catSkincare, DESIGN_IMAGES.journalRitual],
    tags: ['Sensitive skin', 'Combination skin', 'Oily skin'],
    badge: 'Bestseller',
    sizes: [
      { label: '150ml / 5.0 fl oz', price: 46 },
      { label: '50ml Travel', price: 24 },
    ],
    defaultSize: '150ml / 5.0 fl oz',
    ingredients:
      'Oat Amino Acids gently lift impurities without stripping; White Tea Extract provides antioxidant protection; Chamomile Hydrosol calms redness.',
    directions:
      'Massage two pumps onto damp skin in slow circular motions for 30 seconds. Rinse with lukewarm water morning and evening.',
    compatibility:
      'Suitable for Dry, Oily, Combination, Sensitive, and Normal skin. For external use only; avoid direct eye contact.',
    popularity: 96,
    isBestseller: true,
  },
  {
    id: 'cloud-cream',
    name: 'The Cloud Cream',
    line: 'AURELIA SKIN',
    category: 'skincare',
    subcategory: 'Face Moisturiser',
    description: 'Ceramide hydration & nourishment',
    longDescription:
      'A whipped, cushiony barrier moisturiser enriched with five bio-identical ceramides and squalane to lock in breathable, lasting hydration.',
    price: 64,
    rating: 4.9,
    reviews: 149,
    image: DESIGN_IMAGES.cream,
    gallery: [DESIGN_IMAGES.cream, DESIGN_IMAGES.catSkincare, DESIGN_IMAGES.journalRitual],
    tags: ['Dry skin', 'Sensitive skin'],
    badge: 'Bestseller',
    sizes: [
      { label: '50ml / 1.7 fl oz', price: 64 },
      { label: '100ml Atelier Jar', price: 108 },
    ],
    defaultSize: '50ml / 1.7 fl oz',
    ingredients:
      'Five Bio-Identical Ceramides reinforce the lipid barrier; Olive-Derived Squalane cushions dry skin; Centella Asiatica soothes visible irritation.',
    directions:
      'Warm a pearl-sized amount between fingertips and press gently onto face, neck, and décolleté after serum.',
    compatibility: 'Dermatologist tested for dry, dehydrated, and sensitive skin types. Fragrance-free.',
    popularity: 94,
    isBestseller: true,
  },
  {
    id: 'radiance-serum',
    name: 'The Radiance Serum',
    line: 'AURELIA SKIN',
    category: 'skincare',
    subcategory: 'Face Serum',
    description: 'Targeted brightening treatment',
    longDescription:
      'A silky vitamin-infused elixir crafted with cold-fermented Florentine iris and 5% clinical niacinamide to visibly brighten dull skin and refine texture.',
    price: 78,
    rating: 4.9,
    reviews: 184,
    image: DESIGN_IMAGES.serum,
    gallery: [DESIGN_IMAGES.serum, DESIGN_IMAGES.catSkincare, DESIGN_IMAGES.brandAtelier],
    tags: ['Dullness', 'Fine lines', 'Combination skin'],
    badge: 'Bestseller',
    sizes: [
      { label: '30ml / 1.0 fl oz', price: 78 },
      { label: '50ml / 1.7 fl oz', price: 112 },
    ],
    defaultSize: '30ml / 1.0 fl oz',
    ingredients:
      'Bio-Fermented Florentine Iris promotes luminosity; 5% Niacinamide refines pores and evens tone; Multi-Weight Hyaluronic Acid delivers deep plumpness.',
    directions:
      'Apply three drops onto freshly cleansed, slightly damp skin morning and evening before moisturiser.',
    compatibility: 'Suitable for all skin types, including dull, mature, and combination skin.',
    popularity: 98,
    isBestseller: true,
  },
  {
    id: 'sun-veil',
    name: 'The Sun Veil',
    line: 'AURELIA SKIN',
    category: 'skincare',
    subcategory: 'Sunscreen',
    description: 'Invisible SPF 50 daily protection',
    longDescription:
      'A featherlight broad-spectrum SPF 50 fluid that melts seamlessly with zero white cast, creating a luminous silk canvas beneath makeup.',
    price: 52,
    rating: 4.8,
    reviews: 112,
    image: DESIGN_IMAGES.cleanser,
    gallery: [DESIGN_IMAGES.cleanser, DESIGN_IMAGES.catSkincare, DESIGN_IMAGES.journalRitual],
    tags: ['Sensitive skin', 'Oily skin', 'Combination skin'],
    sizes: [
      { label: '50ml / 1.7 fl oz', price: 52 },
      { label: '30ml Travel', price: 34 },
    ],
    defaultSize: '50ml / 1.7 fl oz',
    ingredients:
      'Photostable UV Filters defend against UVA/UVB rays; Ectoin shields against urban stress; Rice Milk creates a soft velvet finish.',
    directions:
      'Apply two finger-lengths evenly as the final step of your morning skincare routine, 15 minutes before sun exposure.',
    compatibility: 'Non-comedogenic, reef-safe, and gentle around the eyes.',
    popularity: 85,
  },
  {
    id: 'renewal-mask',
    name: 'The Renewal Mask',
    line: 'AURELIA SKIN',
    category: 'skincare',
    subcategory: 'Face Mask',
    description: 'Deep overnight hydration mask',
    longDescription:
      'An enveloping overnight sleeping mask formulated to replenish depleted moisture reserves and restore supple luminosity by dawn.',
    price: 68,
    rating: 4.8,
    reviews: 91,
    image: DESIGN_IMAGES.cream,
    gallery: [DESIGN_IMAGES.cream, DESIGN_IMAGES.journalRitual, DESIGN_IMAGES.brandAtelier],
    tags: ['Dry skin', 'Dullness'],
    badge: 'New',
    sizes: [
      { label: '60ml / 2.0 fl oz', price: 68 },
      { label: '30ml Travel', price: 38 },
    ],
    defaultSize: '60ml / 2.0 fl oz',
    ingredients:
      'Botanical Peptides stimulate overnight renewal; Camellia Japonica Oil deeply nourishes; Snow Mushroom holds up to 500x its weight in water.',
    directions:
      'Smooth a generous layer over clean skin 2–3 evenings per week as the final step of your night ritual. Leave on overnight.',
    compatibility: 'Ideal for dry, tired, and stressed complexions.',
    popularity: 88,
    isNew: true,
  },
  {
    id: 'eye-elixir',
    name: 'The Eye Elixir',
    line: 'AURELIA SKIN',
    category: 'skincare',
    subcategory: 'Eye Cream',
    description: 'Peptide under-eye brightening',
    longDescription:
      'A cooling peptide emulsion engineered to soften fine lines, diminish visible puffiness, and illuminate the delicate orbital contour.',
    price: 58,
    rating: 4.7,
    reviews: 76,
    image: DESIGN_IMAGES.serum,
    gallery: [DESIGN_IMAGES.serum, DESIGN_IMAGES.catSkincare, DESIGN_IMAGES.journalRitual],
    tags: ['Fine lines', 'Dry skin'],
    sizes: [{ label: '15ml / 0.5 fl oz', price: 58 }],
    defaultSize: '15ml / 0.5 fl oz',
    ingredients:
      'Tri-Peptide Complex supports firmness; Green Coffee Extract refreshes tired eyes; Shea Ester smooths dryness.',
    directions:
      'Gently tap a grain-of-rice amount along the orbital bone using your ring finger morning and night.',
    compatibility: 'Ophthalmologist tested and safe for sensitive eyes and contact lens wearers.',
    popularity: 80,
  },
  {
    id: 'skin-essence',
    name: 'The Skin Essence',
    line: 'AURELIA SKIN',
    category: 'skincare',
    subcategory: 'Toner',
    description: 'Soothing botanical preparation',
    longDescription:
      'A micro-emulsified botanical tonic that floods skin with calm hydration and primes the complexion to absorb subsequent serums.',
    price: 48,
    rating: 4.8,
    reviews: 88,
    image: DESIGN_IMAGES.cleanser,
    gallery: [DESIGN_IMAGES.cleanser, DESIGN_IMAGES.catSkincare, DESIGN_IMAGES.brandAtelier],
    tags: ['Sensitive skin', 'Combination skin', 'Dry skin'],
    sizes: [{ label: '120ml / 4.0 fl oz', price: 48 }],
    defaultSize: '120ml / 4.0 fl oz',
    ingredients:
      'Damask Rose Distillate balances pH; Panthenol (Pro-Vitamin B5) softens texture; Beta-Glucan comforts reactive skin.',
    directions:
      'Pour a few drops into palms and press directly onto cleansed skin morning and night prior to serum.',
    compatibility: 'Alcohol-free and formulated for all skin types, including sensitive.',
    popularity: 82,
  },
  {
    id: 'smooth-polish',
    name: 'The Smooth Polish',
    line: 'AURELIA SKIN',
    category: 'skincare',
    subcategory: 'Exfoliator',
    description: 'Gentle enzyme resurfacing',
    longDescription:
      'A micro-fine fruit enzyme polish that buffs away dull surface cells without abrasion, revealing refined radiance and velvet clarity.',
    price: 54,
    rating: 4.9,
    reviews: 64,
    image: DESIGN_IMAGES.cream,
    gallery: [DESIGN_IMAGES.cream, DESIGN_IMAGES.catSkincare, DESIGN_IMAGES.journalRitual],
    tags: ['Oily skin', 'Dullness', 'Combination skin'],
    sizes: [{ label: '75ml / 2.5 fl oz', price: 54 }],
    defaultSize: '75ml / 2.5 fl oz',
    ingredients:
      'Papaya & Pumpkin Enzymes gently dissolve dead skin; Willow Bark clarifies pores; Colloidal Oat keeps skin calm.',
    directions:
      'Apply a thin layer to damp skin once or twice weekly, massage gently for 60 seconds, and rinse thoroughly.',
    compatibility: 'Suitable for combination, oily, and dull skin seeking gentle brightening.',
    popularity: 79,
  },
  {
    id: 'signature-lip',
    name: 'The Signature Lip',
    line: 'AURELIA COLOUR',
    category: 'makeup',
    subcategory: 'Lipstick · Satin Matte',
    description: 'Velvet-matte pigment with camellia oil',
    longDescription:
      'Our iconic satin-matte lip colour delivers one-stroke couture pigment wrapped in cold-pressed camellia oil for weightless, non-drying comfort.',
    price: 42,
    rating: 4.8,
    reviews: 216,
    image: DESIGN_IMAGES.lipstick,
    gallery: [DESIGN_IMAGES.lipstick, DESIGN_IMAGES.catMakeup, DESIGN_IMAGES.journalRitual],
    tags: [],
    finishes: ['Matte', 'Satin'],
    badge: 'Bestseller',
    sizes: [{ label: '3.5g / 0.12 oz', price: 42 }],
    defaultSize: '3.5g / 0.12 oz',
    shades: [
      { name: 'Velvet Plum', hex: '#6E5188' },
      { name: 'Soft Mauve', hex: '#C8B5D9' },
      { name: 'Champagne Rose', hex: '#C5A46D' },
    ],
    ingredients:
      'Cold-Pressed Camellia Oil nourishes; Micro-Velvet Pigments provide rich payoff; Plant-Derived Squalane prevents feathering.',
    directions:
      'Glide directly from the sculpted bullet or diffuse gently with a fingertip for a blurred Parisian lip stain.',
    compatibility: 'Dermatologist tested, fragrance-light, and crafted with vegan waxes.',
    popularity: 97,
    isBestseller: true,
  },
  {
    id: 'flush-blush',
    name: 'The Flush Blush',
    line: 'AURELIA COLOUR',
    category: 'makeup',
    subcategory: 'Blush · Satin',
    description: 'Finely milled silk powder blush',
    longDescription:
      'Air-whipped silk pigments blend seamlessly onto bare skin or foundation, imparting a luminous, lit-from-within watercolour flush.',
    price: 44,
    rating: 4.7,
    reviews: 98,
    image: DESIGN_IMAGES.blush,
    gallery: [DESIGN_IMAGES.blush, DESIGN_IMAGES.catMakeup, DESIGN_IMAGES.brandAtelier],
    tags: [],
    finishes: ['Satin'],
    sizes: [{ label: '6g / 0.21 oz', price: 44 }],
    defaultSize: '6g / 0.21 oz',
    shades: [
      { name: 'Petal Mauve', hex: '#C8B5D9' },
      { name: 'Warm Apricot', hex: '#C5A46D' },
    ],
    ingredients:
      'Silk Mica creates a blurred satin veil; Jojoba Esters prevent patchiness; Vitamin E conditions cheeks throughout wear.',
    directions:
      'Sweep softly across the apples of the cheeks and diffuse upward toward the temples for natural dimension.',
    compatibility: 'Talc-free, non-comedogenic, and buildable for all skin tones.',
    popularity: 86,
  },
  {
    id: 'eye-edit',
    name: 'The Eye Edit',
    line: 'AURELIA COLOUR',
    category: 'makeup',
    subcategory: 'Eyeshadow · Matte & Satin',
    description: 'Four-shade cashmere eye palette',
    longDescription:
      'A curated quartet of crease-proof cashmere mattes and pearlescent satins designed to transition effortlessly from soft daytime elegance to evening drama.',
    price: 62,
    rating: 4.9,
    reviews: 132,
    image: DESIGN_IMAGES.palette,
    gallery: [DESIGN_IMAGES.palette, DESIGN_IMAGES.catMakeup, DESIGN_IMAGES.brandAtelier],
    tags: [],
    finishes: ['Matte', 'Satin'],
    badge: 'New',
    sizes: [{ label: '8g / 0.28 oz', price: 62 }],
    defaultSize: '8g / 0.28 oz',
    shades: [
      { name: 'Evening Plum', hex: '#6E5188' },
      { name: 'Champagne', hex: '#C5A46D' },
      { name: 'Lavender', hex: '#C8B5D9' },
    ],
    ingredients:
      'Pressed Cashmere Powders glide with zero fallout; Rosehip Oil keeps lids supple; Mineral Pearls impart refined radiance.',
    directions:
      'Apply the satin wash across the lid, sculpt the crease with matte plum, and illuminate the inner corner with champagne pearl.',
    compatibility: 'Ophthalmologist tested and formulated without talc or synthetic fragrance.',
    popularity: 92,
    isNew: true,
  },
  {
    id: 'glass-gloss',
    name: 'The Glass Gloss',
    line: 'AURELIA COLOUR',
    category: 'makeup',
    subcategory: 'Lip Gloss · Glossy',
    description: 'High-shine peptide lip gloss',
    longDescription:
      'A cushiony, mirror-shine lip treatment infused with plumping peptides and botanical nectar for glass-like lustre without stickiness.',
    price: 34,
    rating: 4.8,
    reviews: 84,
    image: DESIGN_IMAGES.gloss,
    gallery: [DESIGN_IMAGES.gloss, DESIGN_IMAGES.catMakeup, DESIGN_IMAGES.journalRitual],
    tags: [],
    finishes: ['Glossy'],
    badge: 'New',
    sizes: [{ label: '6ml / 0.20 fl oz', price: 34 }],
    defaultSize: '6ml / 0.20 fl oz',
    shades: [
      { name: 'Champagne Nectar', hex: '#C5A46D' },
      { name: 'Rose Quartz', hex: '#C8B5D9' },
    ],
    ingredients:
      'Biomimetic Lip Peptides visibly smooth lip lines; Cloudberry Seed Oil seals moisture; Botanical Resin delivers glass shine.',
    directions:
      'Wear alone for translucent lustre or layer over The Signature Lip for multidimensional evening sheen.',
    compatibility: 'Vegan, cruelty-free, and comforting on dry lips.',
    popularity: 90,
    isNew: true,
  },
  {
    id: 'perfect-base',
    name: 'The Perfect Base',
    line: 'AURELIA COLOUR',
    category: 'makeup',
    subcategory: 'Foundation · Dewy',
    description: 'Serum-infused luminous foundation · 18 shades',
    longDescription:
      'A breathable second-skin serum foundation combining buildable medium coverage with hyaluronic acid and botanical radiance boosters.',
    price: 58,
    rating: 4.9,
    reviews: 167,
    image: DESIGN_IMAGES.serum,
    gallery: [DESIGN_IMAGES.serum, DESIGN_IMAGES.catMakeup, DESIGN_IMAGES.journalRitual],
    tags: [],
    finishes: ['Dewy', 'Satin'],
    sizes: [{ label: '30ml / 1.0 fl oz', price: 58 }],
    defaultSize: '30ml / 1.0 fl oz',
    shades: [
      { name: '02N Silk Ivory', hex: '#EFE8DC' },
      { name: '06W Golden Sand', hex: '#C5A46D' },
      { name: '11N Warm Amber', hex: '#8F6A4A' },
    ],
    ingredients:
      'Botanical Hyaluronic Acid plumps throughout the day; Niacinamide refines clarity; Micro-Diffusing Pigments mimic fresh skin.',
    directions:
      'Shake well and buff 1–2 pumps outward from the center of the face using fingertips, sponge, or dense brush.',
    compatibility: 'Non-comedogenic and suitable for dry, normal, combination, and sensitive skin.',
    popularity: 91,
  },
  {
    id: 'radiant-touch',
    name: 'The Radiant Touch',
    line: 'AURELIA COLOUR',
    category: 'makeup',
    subcategory: 'Highlighter · Dewy',
    description: 'Champagne pearl skin illuminator',
    longDescription:
      'An ultra-refined champagne pearl balm that captures ambient light with a translucent wet-glass sheen—never glittery or heavy.',
    price: 46,
    rating: 4.8,
    reviews: 73,
    image: DESIGN_IMAGES.blush,
    gallery: [DESIGN_IMAGES.blush, DESIGN_IMAGES.catMakeup, DESIGN_IMAGES.brandAtelier],
    tags: [],
    finishes: ['Dewy'],
    sizes: [{ label: '10g / 0.35 oz', price: 46 }],
    defaultSize: '10g / 0.35 oz',
    shades: [
      { name: 'Champagne Pearl', hex: '#C5A46D' },
      { name: 'Opal Lavender', hex: '#C8B5D9' },
    ],
    ingredients:
      'Micronized Mineral Pearls reflect soft light; Meadowfoam Oil melts seamlessly; Vitamin E defends delicate skin.',
    directions:
      'Tap gently onto cheekbones, bridge of nose, and Cupid’s bow using fingertips as the finishing touch.',
    compatibility: 'Fragrance-free, silicone-free, and safe for all skin types.',
    popularity: 83,
  },
  {
    id: 'final-mist',
    name: 'The Final Mist',
    line: 'AURELIA COLOUR',
    category: 'makeup',
    subcategory: 'Setting Mist',
    description: 'Micro-Fine Setting Mist',
    longDescription:
      'An ultra-fine hydrosol cloud infused with lotus flower and electrolytes to melt powders together and refresh radiance for up to 16 hours.',
    price: 38,
    rating: 4.8,
    reviews: 62,
    image: DESIGN_IMAGES.cleanser,
    gallery: [DESIGN_IMAGES.cleanser, DESIGN_IMAGES.catMakeup, DESIGN_IMAGES.journalRitual],
    tags: [],
    finishes: ['Dewy'],
    badge: 'New',
    sizes: [{ label: '100ml / 3.4 fl oz', price: 38 }],
    defaultSize: '100ml / 3.4 fl oz',
    ingredients:
      'Sacred Lotus Hydrosol calms and hydrates; Botanical Film Formers set colour gently; Trace Electrolytes revive tired skin.',
    directions:
      'Hold 8 inches from face, close eyes, and mist in an X and T motion after completing makeup.',
    compatibility: 'Alcohol-free, suitable for all skin types.',
    popularity: 87,
    isNew: true,
  },
];

export interface RitualSample {
  id: string;
  name: string;
  meta: string;
}

export const RITUAL_SAMPLES: RitualSample[] = [
  { id: 'sample-cleanser', name: 'Botanical Silk Cleanser', meta: '5 ml Travel Vial' },
  { id: 'sample-serum', name: 'Éclat Silk Serum', meta: '3 ml Ampoule' },
  { id: 'sample-blush', name: 'Petal Veil Blush', meta: '1.5 g Discovery Card' },
];

export interface JournalArticle {
  id: string;
  category: 'skincare' | 'makeup' | 'ingredients';
  categoryLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  image: string;
  alt: string;
  body: string[];
  featured?: boolean;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'evening-glow',
    category: 'skincare',
    categoryLabel: 'Skincare Routines',
    readTime: '6 Min Read',
    title: 'The Architecture of the Evening Glow',
    excerpt:
      'Why layering botanical peptides beneath a breathable ceramide cream transforms overnight barrier recovery—and how to prepare your skin for effortless morning makeup.',
    author: 'Élodie Vance',
    image: DESIGN_IMAGES.journalRitual,
    alt: 'Evening skincare ritual',
    featured: true,
    body: [
      'Skin repair peaks between 10 PM and 2 AM, making the evening ritual the most consequential moment of your daily routine. Rather than overwhelming the complexion with harsh actives, restorative luxury begins with deliberate sequencing.',
      'Start with The Purifying Cleanser to dissolve daily SPF and urban particulates without stripping essential lipids. Follow by pressing three drops of The Radiance Serum into slightly damp skin, allowing bio-fermented Florentine iris and 5% niacinamide to penetrate deeply.',
      'Seal everything beneath a veil of The Cloud Cream. By morning, visible redness is calmed, bounce is restored, and your complexion glides effortlessly beneath luminous colour.',
    ],
  },
  {
    id: 'morning-hydration',
    category: 'skincare',
    categoryLabel: 'Skincare Routines',
    readTime: '4 Min Read',
    title: 'Three-Step Morning Hydration',
    excerpt:
      'A minimalist sequence designed to plump, soothe, and create a velvet canvas before sunscreen.',
    author: 'Clara Deschamps',
    image: DESIGN_IMAGES.catSkincare,
    alt: 'Morning skin prep ritual',
    body: [
      'A restorative morning routine requires restraint, not excess. Over-layering often leads to pilling beneath makeup and unnecessary barrier fatigue.',
      'Cleanse gently with tepid water and oat amino acids, press in a hyaluronic-rich serum while skin remains dewy, and lock in moisture with lightweight ceramides before finishing with The Sun Veil SPF 50.',
    ],
  },
  {
    id: 'monochrome-rosewood',
    category: 'makeup',
    categoryLabel: 'Makeup Tutorials',
    readTime: '5 Min Read',
    title: 'Monochrome Rosewood: Lip & Cheek',
    excerpt:
      'Our lead artist shares how to diffuse Satin Lipstick across the cheekbones for an effortless Parisian flush.',
    author: 'Margot Delacroix',
    image: DESIGN_IMAGES.catMakeup,
    alt: 'Editorial rosewood lip and cheek look',
    body: [
      'Harmonising lips and cheeks in a single undertone instantly creates editorial cohesion without requiring heavy contouring.',
      'Warm a small amount of The Signature Lip in Velvet Plum or Champagne Rose on the back of your hand, tap onto the apples of the cheeks with your ring finger, and finish with a swipe of The Glass Gloss for multidimensional luminosity.',
    ],
  },
  {
    id: 'botanical-iris',
    category: 'ingredients',
    categoryLabel: 'Ingredient Education',
    readTime: '7 Min Read',
    title: 'Inside Bio-Fermented Iris & Niacinamide',
    excerpt:
      'Exploring the cold-pressed botanicals and clinical actives that power the AURELIA Radiance collection.',
    author: 'Dr. Henri Moreau',
    image: DESIGN_IMAGES.brandAtelier,
    alt: 'AURELIA botanical formulation atelier',
    body: [
      'Cold-fermented Florentine iris root delivers concentrated isoflavones that reinforce dermal elasticity and help calm micro-stress triggered by environmental exposure.',
      'When paired in our atelier with 5% clinical-grade niacinamide, the resulting complex refines surface texture, supports even skin tone, and preserves the skin’s natural luminosity day after day.',
    ],
  },
];

export const getProductById = (id: string): Product => {
  return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
};
