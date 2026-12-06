import type { Category, Collection, Product } from './types';

/* All brand, collection and product names below are fictional. */

const img = (file: string) => `/images/products/${file}.webp`;

const RING_SIZES = ['5', '6', '7', '8', '9'];
const GOLD_TRIO = ['18k Yellow Gold', '18k Rose Gold', '18k White Gold'];
const PLATINUM_WHITE = ['Platinum', '18k White Gold'];

export const categories: { slug: Category; label: string }[] = [
  { slug: 'rings', label: 'Rings' },
  { slug: 'necklaces', label: 'Necklaces' },
  { slug: 'earrings', label: 'Earrings' },
  { slug: 'bracelets', label: 'Bracelets' },
];

export const collections: Collection[] = [
  {
    slug: 'lumiere',
    name: 'Lumière',
    tagline: 'Diamonds, set to catch the light',
    description:
      'Our signature diamond collection. Every stone is hand-selected for fire and brilliance, then set in open galleries that let light pour through from every angle.',
    image: img('riviere-tennis-bracelet'),
  },
  {
    slug: 'celeste',
    name: 'Céleste',
    tagline: 'Colour drawn from sea and sky',
    description:
      'Sapphires, aquamarines and cultured pearls in luminous, saturated tones, designed to be worn every day and passed down for generations.',
    image: '/images/editorial/gemstones.webp',
  },
  {
    slug: 'atelier-bridal',
    name: 'Atelier Bridal',
    tagline: 'For the promises that last',
    description:
      'Engagement rings, wedding bands and stacking pieces made to be worn together. Each can be engraved and sized by our bench jewellers.',
    image: '/images/editorial/hands.webp',
  },
  {
    slug: 'heritage-gold',
    name: 'Heritage Gold',
    tagline: 'Sculpted in recycled 18k gold',
    description:
      'Bold chains, twisted hoops and ceremonial pieces that celebrate the warmth of gold. Each is hand-finished in our atelier using time-honoured goldsmithing techniques.',
    image: img('maharani-collar-set'),
  },
];

export const products: Product[] = [
  // ── Lumière ───────────────────────────────────────────────
  {
    id: 'lm-01',
    slug: 'etoile-halo-ring',
    name: 'Étoile Halo Ring',
    collection: 'lumiere',
    category: 'rings',
    price: 4850,
    image: img('etoile-halo-ring'),
    summary: '1.2 ct round brilliant · pavé halo · split shank',
    description:
      'A round brilliant centre stone framed by a halo of pavé diamonds, lifted on a split shank that sparkles all the way around the finger.',
    details: ['Centre stone: 1.2 ct round brilliant, G colour, VS1', 'Halo: 0.38 ct pavé diamonds', 'Band width: 2.4 mm'],
    metals: PLATINUM_WHITE,
    sizes: RING_SIZES,
    bestseller: true,
  },
  {
    id: 'lm-02',
    slug: 'lumiere-halo-pendant',
    name: 'Lumière Cushion Halo Pendant',
    collection: 'lumiere',
    category: 'necklaces',
    price: 6200,
    image: img('lumiere-halo-pendant'),
    summary: '1.5 ct cushion diamond · double halo · 45 cm chain',
    description:
      'The piece that gave the collection its name: a cushion-cut diamond suspended within a double halo, on a fine box chain with an adjustable slider.',
    details: ['Centre stone: 1.5 ct cushion cut, F colour, VS2', 'Halo: 0.52 ct round diamonds', 'Chain: 40–45 cm adjustable box chain'],
    metals: PLATINUM_WHITE,
    bestseller: true,
  },
  {
    id: 'lm-03',
    slug: 'solene-cushion-pendant',
    name: 'Solène Pavé Pendant',
    collection: 'lumiere',
    category: 'necklaces',
    price: 2150,
    image: img('solene-cushion-pendant'),
    summary: 'Cushion pavé cluster · 0.65 ct total',
    description:
      'A cushion silhouette paved edge to edge with micro diamonds. It has all the presence of a larger stone, with an understated, everyday ease.',
    details: ['Diamonds: 0.65 ct total, G–H colour, SI1', 'Pendant: 11 × 11 mm', 'Chain: 42 cm box chain'],
    metals: ['18k White Gold', '18k Yellow Gold'],
  },
  {
    id: 'lm-04',
    slug: 'riviere-tennis-bracelet',
    name: 'Rivière Tennis Bracelet',
    collection: 'lumiere',
    category: 'bracelets',
    price: 9400,
    image: img('riviere-tennis-bracelet'),
    summary: 'Alternating solitaire & pavé links · 5.1 ct total',
    description:
      'Solitaire diamonds alternate with open pavé links in a flowing line of light. A hidden double-lock clasp keeps it secure on the wrist.',
    details: ['Diamonds: 5.1 ct total, F–G colour, VS', 'Length: 17 cm (custom on request)', 'Clasp: concealed box clasp with safety latch'],
    metals: PLATINUM_WHITE,
    bestseller: true,
  },
  {
    id: 'lm-05',
    slug: 'coeur-pendant',
    name: 'Cœur Open Heart Pendant',
    collection: 'lumiere',
    category: 'necklaces',
    price: 1280,
    image: img('coeur-pendant'),
    summary: 'Open heart outline · 0.32 ct pavé',
    description:
      'A delicate open heart traced in pavé diamonds and hung on a fine bead chain, for a quietly romantic gift.',
    details: ['Diamonds: 0.32 ct total', 'Pendant: 14 × 13 mm', 'Chain: 42 cm bead chain'],
    metals: ['18k White Gold', '18k Rose Gold'],
    isNew: true,
  },

  // ── Céleste ───────────────────────────────────────────────
  {
    id: 'ce-01',
    slug: 'rosalind-sapphire-ring',
    name: 'Rosalind Pink Sapphire Ring',
    collection: 'celeste',
    category: 'rings',
    price: 3650,
    image: img('rosalind-sapphire-ring'),
    summary: '2.1 ct emerald-cut pink sapphire · diamond halo',
    description:
      'An emerald-cut pink sapphire of rare saturation, haloed in diamonds and set on a slender pavé band of warm rose gold.',
    details: ['Centre stone: 2.1 ct pink sapphire, unheated', 'Halo & band: 0.41 ct diamonds', 'Band width: 1.8 mm'],
    metals: ['18k Rose Gold', '18k White Gold'],
    sizes: RING_SIZES,
    bestseller: true,
  },
  {
    id: 'ce-02',
    slug: 'fleur-cocktail-ring',
    name: 'Fleur de Ciel Cocktail Ring',
    collection: 'celeste',
    category: 'rings',
    price: 5900,
    image: img('fleur-cocktail-ring'),
    summary: 'Amethyst & citrine petals · pavé diamond setting',
    description:
      'Six pear-cut petals of amethyst and golden citrine bloom from a diamond-set heart, creating a statement ring for evenings to remember.',
    details: ['Amethyst: 4 × pear cut, 3.6 ct total', 'Citrine: 2 × pear cut, 1.4 ct total', 'Diamonds: 0.88 ct pavé'],
    metals: ['18k White Gold'],
    sizes: RING_SIZES,
    isNew: true,
  },
  {
    id: 'ce-03',
    slug: 'oceane-sapphire-drops',
    name: 'Océane Sapphire Drop Earrings',
    collection: 'celeste',
    category: 'earrings',
    price: 7200,
    image: img('oceane-sapphire-drops'),
    summary: 'Pear-cut blue sapphires · baguette diamond frames',
    description:
      'Deep blue pear-cut sapphires framed in baguette and round diamonds, suspended from a diamond stud for graceful movement.',
    details: ['Sapphires: 2 × pear cut, 3.2 ct total', 'Diamonds: 1.6 ct baguette & round', 'Drop: 32 mm · post & butterfly back'],
    metals: ['18k White Gold', 'Platinum'],
    bestseller: true,
  },
  {
    id: 'ce-04',
    slug: 'luna-crescent-layers',
    name: 'Luna Crescent Layered Necklace',
    collection: 'celeste',
    category: 'necklaces',
    price: 980,
    image: img('luna-crescent-layers'),
    summary: 'Aquamarine drop & crescent moon · two strands',
    description:
      'Two fine strands worn as one: an aquamarine drop sits close to the collarbone while a diamond-studded crescent moon falls below.',
    details: ['Aquamarine: 0.9 ct, square step cut', 'Crescent: 0.08 ct diamonds', 'Lengths: 40 cm & 50 cm'],
    metals: ['18k Yellow Gold', '18k Rose Gold'],
    isNew: true,
  },
  {
    id: 'ce-05',
    slug: 'perle-strand',
    name: 'Perle de Lune Strand',
    collection: 'celeste',
    category: 'necklaces',
    price: 2400,
    image: img('perle-strand'),
    summary: 'Akoya pearls 7–7.5 mm · diamond clasp',
    description:
      'Hand-knotted Akoya pearls of exceptional lustre, matched by eye and finished with a pavé diamond clasp that can be worn at the front.',
    details: ['Pearls: Akoya, 7–7.5 mm, AAA lustre', 'Clasp: 0.12 ct pavé diamonds', 'Length: 45 cm, silk-knotted'],
    metals: ['18k White Gold', '18k Yellow Gold'],
  },

  // ── Atelier Bridal ────────────────────────────────────────
  {
    id: 'ab-01',
    slug: 'eterna-wedding-bands',
    name: 'Eterna Wedding Bands',
    collection: 'atelier-bridal',
    category: 'rings',
    price: 1650,
    image: img('eterna-wedding-bands'),
    summary: 'Comfort-fit court profile · priced per band',
    description:
      'Classic court-profile bands with a comfort-fit interior, polished to a mirror finish. Complimentary engraving inside each band.',
    details: ['Width: 3 mm or 5 mm', 'Profile: court, comfort fit', 'Complimentary engraving up to 20 characters'],
    metals: GOLD_TRIO.concat('Platinum'),
    sizes: ['5', '6', '7', '8', '9', '10', '11'],
    bestseller: true,
  },
  {
    id: 'ab-02',
    slug: 'aurora-pave-stack',
    name: 'Aurora Pavé Stack',
    collection: 'atelier-bridal',
    category: 'rings',
    price: 3980,
    image: img('aurora-pave-stack'),
    summary: 'Set of three · woven gold with diamond motifs',
    description:
      'Three textured gold bands, each crowned with a different pavé diamond motif (round, heart and baguette), designed to be stacked or worn alone.',
    details: ['Diamonds: 0.74 ct total across three rings', 'Texture: hand-engraved woven finish', 'Sold as a set of three'],
    metals: ['18k Yellow Gold', '18k Rose Gold'],
    sizes: RING_SIZES,
  },
  {
    id: 'ab-03',
    slug: 'petite-trio-rings',
    name: 'Petite Promise Trio',
    collection: 'atelier-bridal',
    category: 'rings',
    price: 1190,
    image: img('petite-trio-rings'),
    summary: 'Heart, star & bow · delicate stacking rings',
    description:
      "Three slender rings, each topped with a tiny diamond-set symbol. Made for stacking, gifting and marking life's small promises.",
    details: ['Diamonds: 0.15 ct total', 'Band width: 1.2 mm', 'Sold as a set of three'],
    metals: ['18k Rose Gold', '18k Yellow Gold'],
    sizes: RING_SIZES,
    isNew: true,
  },
  {
    id: 'ab-04',
    slug: 'aurore-rose-bracelet',
    name: 'Aurore Rose Gold Bracelet',
    collection: 'atelier-bridal',
    category: 'bracelets',
    price: 4300,
    image: img('aurore-rose-bracelet'),
    summary: 'Interlaced pavé infinity links · 2.4 ct',
    description:
      'Interlaced infinity links paved in diamonds, cast in rose gold for a soft, romantic glow. It is a favourite with brides and their mothers.',
    details: ['Diamonds: 2.4 ct total', 'Length: 17.5 cm', 'Clasp: hidden tongue clasp with figure-eight safety'],
    metals: ['18k Rose Gold', '18k White Gold'],
    bestseller: true,
  },

  // ── Heritage Gold ─────────────────────────────────────────
  {
    id: 'hg-01',
    slug: 'maharani-collar-set',
    name: 'Maharani Ceremonial Collar',
    collection: 'heritage-gold',
    category: 'necklaces',
    price: 12800,
    image: img('maharani-collar-set'),
    summary: '22k hand-granulated gold · ruby accents · with earrings',
    description:
      'A ceremonial collar of hand-granulated gold, set with cabochon rubies and finished with a matching pair of drop earrings. Made to order in our atelier.',
    details: ['Gold: 22k, approx. 68 g', 'Rubies: cabochon, 4.2 ct total', 'Includes matching drop earrings · made to order in 8 weeks'],
    metals: ['22k Yellow Gold'],
  },
  {
    id: 'hg-02',
    slug: 'chaine-gold-bracelet',
    name: 'Chaîne Gourmette Bracelet',
    collection: 'heritage-gold',
    category: 'bracelets',
    price: 2650,
    image: img('chaine-gold-bracelet'),
    summary: 'Bold curb links · polished 18k gold',
    description:
      'Generous curb links, hand-assembled and high-polished, with a substantial toggle clasp. Effortless on its own or layered with a watch.',
    details: ['Gold: 18k recycled, approx. 24 g', 'Link width: 9 mm', 'Length: 18.5 cm'],
    metals: ['18k Yellow Gold', '18k Rose Gold'],
    bestseller: true,
  },
  {
    id: 'hg-03',
    slug: 'torsade-hoops',
    name: 'Torsade Twisted Hoops',
    collection: 'heritage-gold',
    category: 'earrings',
    price: 1450,
    image: img('torsade-hoops'),
    summary: 'Rope-twist texture · 22 mm',
    description:
      'Rope-twisted hoops that catch the light along every turn. Hollow-formed, they are light enough to wear all day.',
    details: ['Diameter: 22 mm', 'Gold: 18k recycled', 'Hinged snap closure'],
    metals: ['18k Yellow Gold', '18k Rose Gold'],
  },
  {
    id: 'hg-04',
    slug: 'noeud-huggies',
    name: 'Nœud Knot Huggies',
    collection: 'heritage-gold',
    category: 'earrings',
    price: 890,
    image: img('noeud-huggies'),
    summary: 'Sculpted knot · 12 mm huggie',
    description:
      'A small sculpted knot that sits snugly on the lobe. It is the everyday earring our clients reach for first.',
    details: ['Diameter: 12 mm', 'Gold: 18k recycled', 'Hinged huggie closure'],
    metals: GOLD_TRIO,
    bestseller: true,
  },
  {
    id: 'hg-05',
    slug: 'linea-bar-pendant',
    name: 'Linea Bar Pendant',
    collection: 'heritage-gold',
    category: 'necklaces',
    price: 760,
    image: img('linea-bar-pendant'),
    summary: 'Engravable vertical bar · fine cable chain',
    description:
      'A slim vertical bar on a fine cable chain, ready to carry initials, a date or coordinates engraved by hand in our atelier.',
    details: ['Bar: 30 × 3 mm', 'Engraving: up to 12 characters, complimentary', 'Chain: 45 cm cable chain'],
    metals: GOLD_TRIO,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function productsInCollection(slug: string): Product[] {
  return products.filter((p) => p.collection === slug);
}

export const bestsellers = products.filter((p) => p.bestseller);

/** Related pieces: same collection first, then same category, excluding the product itself. */
export function relatedProducts(product: Product, limit = 4): Product[] {
  const sameCollection = products.filter((p) => p.collection === product.collection && p.id !== product.id);
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.collection !== product.collection && p.id !== product.id,
  );
  return [...sameCollection, ...sameCategory].slice(0, limit);
}

/** Lifestyle shot shown in a product's gallery, chosen by category. */
export const lifestyleByCategory: Record<Category, string> = {
  rings: '/images/editorial/hands.webp',
  necklaces: '/images/editorial/layered.webp',
  earrings: '/images/editorial/ear.webp',
  bracelets: '/images/editorial/hands.webp',
};
