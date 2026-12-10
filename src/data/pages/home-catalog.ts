// ⚠️  Copied from the live site bundle (spabalimoon.com, 28 September 2026):
// names, descriptions, options and prices are the ones the homepage menu shows.

/**
 * HOMEPAGE SPA MENU — every card in "Browse Our Spa Treatments", plus the
 * source the treatment slider above it reads its "From" prices from.
 *
 * `categories` decides which tab a card appears under (Massage, Beauty,
 * For Couple, Couple Package). Cards are sorted A–Z inside each tab.
 * `href` is the page the card links to; cards without one are not linked.
 */
export type CatalogCategory = "massage" | "beauty" | "couple" | "couple-package";

export type CatalogOption = { label: string; price: string; details?: string[] };

export type CatalogItem = {
  id: string;
  name: string;
  category?: CatalogCategory;
  categories?: CatalogCategory[];
  href?: string;
  image: string;
  desc: string;
  benefits?: string[];
  options: CatalogOption[];
};

export const catalogCategories: { id: CatalogCategory; label: string }[] = [
  { id: "massage", label: "Massage" },
  { id: "beauty", label: "Beauty" },
  { id: "couple", label: "For Couple" },
  { id: "couple-package", label: "Couple Package" },
];

export const catalog: CatalogItem[] = [
  {
    id: "aloe-vera-massage",
    name: "Aloe Vera Massage",
    category: "massage",
    href: "/seminyak/sunburn-massage/",
    image: "/images/listmenu/aloeveramassage.webp",
    desc: "A cooling full-body massage with aloe vera that soothes sun-warmed skin.",
    options: [
      { label: "1 Hour", price: "IDR 269.000" },
    ],
  },
  {
    id: "aromatherapy-massage",
    name: "Aromatherapy Massage",
    category: "massage",
    href: "/contact/",
    image: "/images/listmenu/aromatherapymassage.webp",
    desc: "A gentle full-body massage combining essential oils with slow and calming movements.",
    options: [
      { label: "1 Hour", price: "IDR 239.000" },
      { label: "1.5 Hours", price: "IDR 349.000" },
      { label: "2 Hours", price: "IDR 459.000" },
    ],
  },
  {
    id: "back-massage",
    name: "Back Massage",
    category: "massage",
    href: "/contact/",
    image: "/images/listmenu/backmassage.webp",
    desc: "A targeted upper-body massage focused on easing tightness and restoring comfort.",
    options: [
      { label: "30 Minutes", price: "IDR 90.000" },
      { label: "1 Hour", price: "IDR 199.000" },
      { label: "1.5 Hours", price: "IDR 259.000" },
      { label: "2 Hours", price: "IDR 339.000" },
    ],
  },
  {
    id: "bali-moon-gold-facial",
    name: "Bali Moon Gold Facial",
    category: "beauty",
    href: "/seminyak/facial/",
    image: "/images/listmenu/balimoongoldfacial.webp",
    desc: "A premium facial treatment using gold and argan oil to support radiance and skin firmness.",
    benefits: [
      "Boosts natural glow",
      "Improves skin smoothness and elasticity",
      "Deeply moisturises",
      "Revives overall skin vitality",
    ],
    options: [
      { label: "Facial Treatment", price: "IDR 269.000" },
    ],
  },
  {
    id: "bali-moon-tea-tree-facial",
    name: "Bali Moon Tea Tree Facial",
    category: "beauty",
    href: "/seminyak/facial/",
    image: "/images/listmenu/balimoonteatreefacial.webp",
    desc: "A purifying facial treatment for oily or blemish-prone skin using clay and tea tree care.",
    benefits: [
      "Helps control excess oil",
      "Supports clearer-looking skin",
      "Calms and refreshes the face",
      "Maintains healthy hydration",
    ],
    options: [
      { label: "Facial Treatment", price: "IDR 196.000" },
    ],
  },
  {
    id: "balinese-massage",
    name: "Balinese Massage",
    category: "massage",
    href: "/seminyak/balinese-massage/",
    image: "/images/listmenu/balinesemassage.webp",
    desc: "A calming full-body massage with steady pressure, gentle stretches, and aromatic oils.",
    options: [
      { label: "1 Hour", price: "IDR 189.000" },
      { label: "1.5 Hours", price: "IDR 279.000" },
      { label: "2 Hours", price: "IDR 359.000" },
      { label: "1 Hour with Aloe Vera", price: "IDR 229.000" },
    ],
  },
  {
    id: "biokos-facial",
    name: "Biokos Facial",
    category: "beauty",
    href: "/seminyak/facial/",
    image: "/images/listmenu/biokosfacial.webp",
    desc: "A custom facial treatment for dry, normal, or oily skin, including a facial massage and mask.",
    options: [
      { label: "Biokos", price: "IDR 179.000" },
      { label: "Mustika Ratu", price: "IDR 169.000" },
      { label: "Sari Ayu", price: "IDR 169.000" },
      { label: "Viva", price: "IDR 169.000" },
    ],
  },
  {
    id: "body-scrub",
    name: "Body Scrub",
    category: "beauty",
    href: "/seminyak/body-scrub/",
    image: "/images/listmenu/bodyscrub.webp",
    desc: "A gentle exfoliation treatment to refresh the skin and leave it smooth and clean.",
    options: [
      { label: "Body Massage & Scrub · Start From", price: "IDR 169.000" },
      { label: "Chocolate", price: "IDR 169.000" },
      { label: "Coconut", price: "IDR 169.000" },
      { label: "Strawberry", price: "IDR 169.000" },
      { label: "Bengkoang", price: "IDR 169.000" },
      { label: "Jasmine", price: "IDR 169.000" },
      { label: "Green Tea", price: "IDR 169.000" },
      { label: "Spa Sari", price: "IDR 169.000" },
      { label: "Additional Body Mask", price: "IDR 100.000" },
    ],
  },
  {
    id: "cellulite-massage",
    name: "Cellulite Massage",
    category: "massage",
    href: "/seminyak/anti-cellulite-massage/",
    image: "/images/listmenu/cellulitemassage.webp",
    desc: "A firm, targeted full-body massage that leaves the skin feeling smooth.",
    options: [
      { label: "1 Hour", price: "IDR 389.000" },
      { label: "1.5 Hours", price: "IDR 569.000" },
      { label: "2 Hours", price: "IDR 739.000" },
    ],
  },
  {
    id: "couple-deep-tissue-massage",
    name: "Couple Deep Tissue Massage",
    category: "couple",
    categories: ["couple"],
    href: "/seminyak/couple-spa/",
    image: "/images/listmenu/coupledeeptissumassage.webp",
    desc: "A deeper-pressure massage for two, focused on easing tight muscles and improving comfort.",
    options: [
      { label: "1 Hour · 2 pax", price: "IDR 559.000" },
      { label: "1.5 Hours · 2 pax", price: "IDR 819.000" },
      { label: "2 Hours · 2 pax", price: "IDR 1.059.000" },
    ],
  },
  {
    id: "couple-massage-balinese",
    name: "Couple Massage Balinese",
    category: "couple",
    categories: ["couple"],
    href: "/seminyak/couple-spa/",
    image: "/images/listmenu/couplemassage.webp",
    desc: "A side-by-side massage using steady pressure and flowing movements for shared relaxation.",
    options: [
      { label: "1 Hour · 2 pax", price: "IDR 379.000" },
      { label: "1.5 Hours · 2 pax", price: "IDR 559.000" },
      { label: "2 Hours · 2 pax", price: "IDR 719.000" },
    ],
  },
  {
    id: "couple-massage-package-a",
    name: "Couple Massage Package A",
    category: "couple-package",
    categories: ["couple-package"],
    href: "/seminyak/couple-spa/",
    image: "/images/listmenu/couplemassagepackage.webp",
    // What the package is, without times: the line under it gives the lengths (owner, 28 Oct: "1 Hour – Balinese Massage" here read as a different package).
    desc: "Balinese massage and ear candling, side by side for two.",
    options: [
      { label: "1 Hour Balinese Massage · 2 pax", price: "IDR 605.000", details: ["1 Hour Balinese Massage + 30 Mins Ear Candle"] },
    ],
  },
  {
    id: "couple-massage-package-b",
    name: "Couple Massage Package B",
    category: "couple-package",
    categories: ["couple-package"],
    href: "/seminyak/couple-spa/",
    image: "/images/listmenu/couplemassagepackage.webp",
    desc: "Balinese massage and a Bali Moon Facial, side by side for two.",
    options: [
      { label: "1 Hour Balinese Massage · 2 pax", price: "IDR 675.000", details: ["1 Hour Balinese Massage + 1 Hour Bali Moon Facial"] },
    ],
  },
  {
    id: "couple-massage-package-c",
    name: "Couple Massage Package C",
    category: "couple-package",
    categories: ["couple-package"],
    href: "/seminyak/couple-spa/",
    image: "/images/listmenu/couplemassagepackage.webp",
    desc: "Warm candle massage and ear candling, side by side for two.",
    options: [
      { label: "1 Hour Warm Candle · 2 pax", price: "IDR 810.000", details: ["1 Hour Warm Candle Massage + 30 Mins Ear Candle"] },
    ],
  },
  {
    id: "couple-massage-package-d",
    name: "Couple Massage Package D",
    category: "couple-package",
    categories: ["couple-package"],
    href: "/seminyak/couple-spa/",
    image: "/images/listmenu/couplemassagepackage.webp",
    desc: "Warm candle massage and a Bali Moon Facial, side by side for two.",
    options: [
      { label: "1 Hour Warm Candle · 2 pax", price: "IDR 875.000", details: ["1 Hour Warm Candle Massage + 1 Hour Bali Moon Facial"] },
    ],
  },
  {
    id: "couple-traditional-massage",
    name: "Couple Traditional Massage",
    category: "couple",
    categories: ["couple"],
    href: "/seminyak/couple-spa/",
    image: "/images/listmenu/coupletraditionalmassage.webp",
    desc: "A side-by-side massage with firmer pressure to help release tension together.",
    options: [
      { label: "1 Hour · 2 pax", price: "IDR 399.000" },
      { label: "1.5 Hours · 2 pax", price: "IDR 579.000" },
      { label: "2 Hours · 2 pax", price: "IDR 759.000" },
    ],
  },
  {
    id: "couple-warm-candle-massage",
    name: "Couple Warm Candle Massage",
    category: "couple",
    categories: ["couple"],
    href: "/seminyak/couple-spa/",
    image: "/images/listmenu/couplewarmcandle-2.webp",
    desc: "Two warm candle massages side by side: lukewarm wax from a natural shea butter candle, dripped onto the skin and massaged in.",
    options: [
      { label: "1 Hour · 2 pax", price: "IDR 639.000" },
      { label: "1.5 Hours · 2 pax", price: "IDR 919.000" },
      { label: "2 Hours · 2 pax", price: "IDR 1.219.000" },
    ],
  },
  {
    id: "cupping-therapy",
    name: "Cupping Therapy",
    category: "massage",
    href: "/seminyak/cupping-therapy/",
    image: "/images/listmenu/cuppingtherapy.webp",
    desc: "Solid cups and a hand pump create gentle suction on your back and shoulders, with no flame: dry or wet cupping.",
    // 1 Nov (owner): dry and wet cupping, and the combo names both hours
    // ("2 Hours with Balinese Massage" read as two hours of massage).
    options: [
      { label: "30 Min Dry Cupping", price: "IDR 499.000" },
      { label: "30 Min Wet Cupping", price: "IDR 649.000" },
      { label: "1 Hour Balinese Massage + 30\u00a0Min\u00a0Dry\u00a0Cupping", price: "IDR 599.000" },
    ],
  },
  {
    id: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    category: "massage",
    href: "/seminyak/deep-tissue-massage/",
    image: "/images/listmenu/deeptissuemassage.webp",
    desc: "A focused full-body massage using deeper pressure to ease knots and tight muscles.",
    options: [
      { label: "1 Hour", price: "IDR 279.000" },
      { label: "1.5 Hours", price: "IDR 409.000" },
      { label: "2 Hours", price: "IDR 529.000" },
    ],
  },
  {
    id: "ear-candle",
    name: "Ear Candle",
    category: "beauty",
    href: "/seminyak/ear-candle/",
    image: "/images/listmenu/earcandle.webp",
    desc: "A traditional ear candle treatment focused on comfort and gentle relaxation.",
    options: [
      { label: "30 Minutes", price: "IDR 159.000" },
    ],
  },
  {
    id: "eyelash",
    name: "Eyelash",
    category: "beauty",
    image: "/images/listmenu/eyelash.webp",
    desc: "A simple beauty treatment designed to enhance lash length and fullness.",
    options: [
      { label: "Normal Eyelash", price: "IDR 299.000" },
      { label: "Volume", price: "IDR 359.000" },
      { label: "Mega Volume", price: "IDR 399.000" },
    ],
  },
  {
    id: "foot-massage",
    name: "Foot Massage",
    category: "massage",
    href: "/seminyak/foot-massage/",
    image: "/images/listmenu/footmassage.webp",
    desc: "A focused massage on the soles, heels, and ankles to ease stiffness and restore comfort.",
    options: [
      { label: "1 Hour", price: "IDR 159.000" },
      { label: "1.5 Hours", price: "IDR 239.000" },
      { label: "2 Hours", price: "IDR 330.000" },
    ],
  },
  {
    id: "foot-reflexology",
    name: "Foot Reflexology",
    category: "massage",
    href: "/seminyak/foot-reflexology/",
    image: "/images/listmenu/footreflexology.webp",
    desc: "A focused lower-body massage applying pressure to reflex points on the feet.",
    options: [
      { label: "30 Minutes", price: "IDR 99.000" },
      { label: "1 Hour", price: "IDR 169.000" },
      { label: "1.5 Hours", price: "IDR 239.000" },
    ],
  },
  {
    id: "foot-scrub",
    name: "Foot Scrub",
    category: "beauty",
    href: "/contact/",
    image: "/images/listmenu/footscrub.webp",
    desc: "A quick foot care treatment that helps remove dry skin and leaves the feet feeling softer and cleaner.",
    options: [
      { label: "30 Minutes", price: "IDR 100.000" },
    ],
  },
  {
    id: "four-hand-massage",
    name: "Four Hand Massage",
    category: "massage",
    href: "/contact/",
    image: "/images/listmenu/fourhandmassage.webp",
    desc: "A synchronised full-body massage delivered by two therapists working in harmony.",
    options: [
      { label: "1 Hour", price: "IDR 339.000" },
      { label: "1.5 Hours", price: "IDR 499.000" },
      { label: "2 Hours", price: "IDR 669.000" },
    ],
  },
  {
    id: "four-hand-warm-candle",
    name: "Four Hand Warm Candle Massage",
    category: "massage",
    href: "/seminyak/warm-candle-massage/",
    image: "/images/listmenu/organicwarmcandle.webp",
    desc: "Two therapists at once, with lukewarm wax from our natural shea butter candles dripped onto your skin and massaged in.",
    options: [
      { label: "1 Hour", price: "IDR 539.000" },
      { label: "1.5 Hours", price: "IDR 799.000" },
      { label: "2 Hours", price: "IDR 999.000" },
    ],
  },
  {
    // Added 1 Nov (owner): braiding was priced only on its own page.
    id: "hair-braiding",
    name: "Hair Braiding",
    category: "beauty",
    href: "/seminyak/hair-braiding/",
    image: "/images/listmenu/hairbraiding.webp",
    desc: "Braids for the beach, events or everyday wear, priced by hair length.",
    options: [
      { label: "Short Hair", price: "IDR 299.000" },
      { label: "Medium Hair", price: "IDR 399.000" },
      { label: "Long Hair", price: "IDR 499.000" },
      { label: "Medium Hair with Extensions", price: "IDR 599.000" },
      { label: "Long Hair with Extensions", price: "IDR 799.000" },
    ],
  },
  {
    id: "hair-cream-bath",
    name: "Hair Cream Bath",
    category: "beauty",
    href: "/seminyak/creambath/",
    image: "/images/listmenu/creambath.webp",
    desc: "A nourishing hair treatment that cleanses, conditions, and relaxes the scalp.",
    options: [
      { label: "Ginseng", price: "IDR 165.000" },
      { label: "Avocado", price: "IDR 165.000" },
      { label: "Aloe Vera", price: "IDR 165.000" },
      { label: "L'Oreal", price: "IDR 195.000" },
      { label: "NR", price: "IDR 165.000" },
      { label: "Hair Mask", price: "IDR 165.000" },
    ],
  },
  {
    id: "head-massage",
    name: "Head Massage",
    category: "massage",
    href: "/seminyak/head-massage/",
    image: "/images/listmenu/headmassage.webp",
    desc: "A focused head massage that helps release built-up stress and quiet the mind.",
    options: [
      { label: "30 Minutes", price: "IDR 90.000" },
      { label: "1 Hour", price: "IDR 169.000" },
      { label: "1.5 Hours", price: "IDR 249.000" },
      { label: "2 Hours", price: "IDR 330.000" },
    ],
  },
  {
    id: "herbal-massage",
    name: "Herbal Massage",
    category: "massage",
    href: "/contact/",
    image: "/images/listmenu/herbalmassage.webp",
    desc: "A comforting full-body massage with herbal ingredients for deep relaxation.",
    options: [
      { label: "1 Hour", price: "IDR 289.000" },
      { label: "2 Hours", price: "IDR 549.000" },
    ],
  },
  {
    id: "warm-stone-massage",
    name: "Hot Stone Massage",
    category: "massage",
    href: "/seminyak/hot-stone-massage/",
    image: "/images/listmenu/hotstonemassage.webp",
    desc: "A soothing full-body massage using heated stones to warm and relax tired muscles.",
    options: [
      { label: "1 Hour", price: "IDR 269.000" },
      { label: "1.5 Hours", price: "IDR 389.000" },
      { label: "2 Hours", price: "IDR 509.000" },
    ],
  },
  {
    id: "lymphatic-massage",
    name: "Lymphatic Massage",
    category: "massage",
    href: "/seminyak/lymphatic-drainage-massage/",
    image: "/images/listmenu/lymphaticmassage.webp",
    desc: "A gentle full-body massage with light, rhythmic strokes that leaves the body feeling lighter.",
    options: [
      { label: "1 Hour", price: "IDR 329.000" },
      { label: "1.5 Hours", price: "IDR 479.000" },
      { label: "2 Hours", price: "IDR 629.000" },
    ],
  },
  {
    id: "manicure-pedicure",
    name: "Manicure Pedicure",
    category: "beauty",
    href: "/seminyak/manicure-pedicure/",
    image: "/images/listmenu/manicurepedicure.webp",
    desc: "A complete hand and foot treatment finished neatly with polish.",
    options: [
      { label: "Manicure & Pedicure", price: "IDR 238.000" },
      { label: "Manicure", price: "IDR 99.000" },
      { label: "Pedicure", price: "IDR 139.000" },
      { label: "Nail Colour Feet & Hands", price: "IDR 138.000" },
      { label: "Nail Colour Feet or Hands", price: "IDR 69.000" },
      { label: "Nail Remover Feet & Hands", price: "IDR 98.000" },
      { label: "Nail Gel Feet & Hands", price: "IDR 438.000" },
      { label: "Nail Gel Feet or Hands", price: "IDR 219.000" },
    ],
  },
  {
    id: "organic-warm-candle-oil-massage",
    name: "Natural Warm Candle Massage",
    category: "massage",
    href: "/seminyak/warm-candle-massage/",
    image: "/images/listmenu/organicwarmcandle.webp",
    desc: "Lukewarm wax from a natural shea butter candle, dripped onto your skin and massaged in.",
    options: [
      { label: "1 Hour", price: "IDR 319.000" },
      { label: "1.5 Hours", price: "IDR 459.000" },
      { label: "2 Hours", price: "IDR 609.000" },
    ],
  },
  {
    id: "shiatsu-massage",
    name: "Shiatsu Massage",
    category: "massage",
    href: "/seminyak/shiatsu-massage/",
    image: "/images/listmenu/shiatsumassage.webp",
    desc: "An oil-free full-body massage using Japanese pressure-point techniques to ease tension.",
    options: [
      { label: "30 Minutes", price: "IDR 119.000" },
      { label: "1 Hour", price: "IDR 219.000" },
      { label: "1.5 Hours", price: "IDR 329.000" },
    ],
  },
  {
    id: "sports-massage",
    name: "Sports Massage",
    category: "massage",
    href: "/seminyak/sport-massage/",
    image: "/images/listmenu/sportmassage.webp",
    desc: "A targeted full-body massage to ease sore, stiff muscles after sport or a long day.",
    options: [
      { label: "1 Hour", price: "IDR 279.000" },
      { label: "1.5 Hours", price: "IDR 409.000" },
    ],
  },
  {
    id: "thai-massage",
    name: "Thai Massage",
    category: "massage",
    href: "/seminyak/thai-massage/",
    image: "/images/listmenu/thaimassage.webp",
    desc: "An oil-free full-body massage combining assisted stretches and rhythmic pressure.",
    options: [
      { label: "30 Minutes", price: "IDR 169.000" },
      { label: "1 Hour", price: "IDR 299.000" },
      { label: "1.5 Hours", price: "IDR 429.000" },
    ],
  },
  {
    id: "traditional-massage",
    name: "Traditional Massage",
    category: "massage",
    href: "/seminyak/traditional-massage/",
    image: "/images/listmenu/traditionalmassage.webp",
    desc: "A firmer full-body massage using deeper pressure to release muscle tension.",
    options: [
      { label: "30 Minutes", price: "IDR 109.000" },
      { label: "1 Hour", price: "IDR 199.000" },
      { label: "1.5 Hours", price: "IDR 289.000" },
      { label: "2 Hours", price: "IDR 379.000" },
    ],
  },
  {
    id: "virgin-cold-press-coconut-oil-massage",
    name: "Virgin Cold-Press Coconut Oil Massage",
    category: "massage",
    href: "/seminyak/coconut-oil-massage/",
    image: "/images/listmenu/coconutoilmassage.webp",
    desc: "A nourishing full-body massage using pure coconut oil to promote deep relaxation.",
    options: [
      { label: "1 Hour", price: "IDR 319.000" },
      { label: "1.5 Hours", price: "IDR 459.000" },
      { label: "2 Hours", price: "IDR 609.000" },
    ],
  },
  {
    id: "waxing",
    name: "Waxing",
    category: "beauty",
    href: "/seminyak/waxing-salon/",
    image: "/images/listmenu/waxing.webp",
    desc: "A professional hair removal treatment using olive oil hot wax for smooth skin.",
    // New waxing menu, 1 Nov 2026 (owner).
    options: [
      { label: "Under Arms", price: "IDR 159.000" },
      { label: "Half Arms", price: "IDR 189.000" },
      { label: "Full Arms", price: "IDR 229.000" },
      { label: "Full Back", price: "IDR 519.000" },
      { label: "Stomach (Strip)", price: "IDR 159.000" },
      { label: "Half Legs", price: "IDR 249.000" },
      { label: "Full Legs", price: "IDR 599.000" },
      { label: "Bikini", price: "IDR 299.000" },
      { label: "Brazilian", price: "IDR 379.000" },
      { label: "Eyebrow", price: "IDR 99.000" },
      { label: "Upper Lip", price: "IDR 99.000" },
    ],
  },
];
