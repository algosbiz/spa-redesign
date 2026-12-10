// ⚠️  Content in this file was copied word-for-word from spabalimoon.com (September 2026).
// Please do not rewrite texts or prices without checking migration/migration-audit.md first.

    import type { PriceListItem } from "./types";

    /**
     * PRICE LIST — every treatment price lives here, once.
     *
     * Used by: the Pricelist page (/seminyak/), the Home Service page, the homepage
     * "Our Spa Menu" catalog and the price cards on each treatment page.
     *
     * HOW TO CHANGE A PRICE
     *   Find the treatment below and edit `price` (in Rupiah, e.g. 159_000 = "159.000").
     *   Every page that shows this price updates automatically.
     *
     * WHY ARE THERE SEVERAL NAMES / DESCRIPTIONS?
     *   The old website described the same treatment slightly differently on each page.
     *   To keep the existing content exactly, each page keeps its own wording:
     *     pricelist...   -> /seminyak/
     *     homeService... -> /outcall-home-service-massage/
     *     home...        -> homepage catalog
     *   A page-specific label (homeServiceLabel / homeLabel) is stored whenever the old page wrote it differently.
     */
    export const priceList: PriceListItem[] = [
  {
    id: "aloe-vera-massage",
    category: "massage",
    pageSlug: "sunburn-massage",
    image: { src: "/images/listmenu/aloeveramassage.webp", alt: "Aloe Vera Massage", width: 630, height: 580 },
    options: [
      { label: "1 Hour", price: 269_000 },
    ],
    pricelistName: "Aloe Vera Massage",
    pricelistDescription: "A soothing massage that helps calm the skin, reduce irritation, and support gentle recovery after travel or sun exposure.",
    homeServiceName: "Aloe Vera Massage",
    homeServiceDescription: "Using cooling aloe vera to help soothe the skin and support gentle recovery.",
    homeName: "Aloe Vera Massage",
    homeDescription: "A cooling full-body massage that soothes the skin and supports gentle recovery.",
  },
  {
    id: "aromatherapy-massage",
    category: "massage",
    image: { src: "/images/listmenu/aromatherapymassage.webp", alt: "Aromatherapy Massage", width: 630, height: 580 },
    // PRICE-06: the live site changed these on 2026-09-25 (1.5 Hours 239K → 339K, 2 Hours 339K → 439K).
    options: [
      { label: "1 Hour", price: 239_000 },
      { label: "1.5 Hours", price: 349_000 },
      { label: "2 Hours", price: 459_000 },
    ],
    pricelistName: "Aromatherapy Massage",
    pricelistDescription: "A calming massage that uses essential oils and gentle strokes to ease tension and support circulation.",
    homeServiceName: "Aromatherapy Massage",
    homeServiceDescription: "Essential oils combined with gentle movements promote calm and body relaxation.",
    homeName: "Aromatherapy Massage",
    homeDescription: "A gentle full-body massage combining essential oils with slow and calming movements.",
  },
  {
    id: "balinese-massage",
    category: "massage",
    pageSlug: "balinese-massage",
    image: { src: "/images/listmenu/balinesemassage.webp", alt: "Balinese Massage", width: 630, height: 580 },
    options: [
      { label: "1 Hour", price: 189_000 },
      { label: "1.5 Hours", price: 279_000 },
      { label: "2 Hours", price: 359_000 },
      { label: "1 Hour Aloe Vera", price: 229_000, homeLabel: "1 Hour with Aloe Vera" },
    ],
    pricelistName: "Balinese Massage - Relaxing",
    pricelistDescription: "A holistic massage that combines flowing movements, gentle stretches, and aromatherapy to encourage deep relaxation.",
    homeServiceName: "Balinese Massage",
    homeServiceDescription: "Designed to calm the body with steady pressure, gentle stretching, and aromatic oils.",
    homeName: "Balinese Massage",
    homeDescription: "A calming full-body massage with steady pressure, gentle stretches, and aromatic oils.",
  },
  {
    id: "back-massage",
    category: "massage",
    image: { src: "/images/listmenu/backmassage.webp", alt: "Back Massage", width: 630, height: 580 },
    options: [
      { label: "30 Minutes", price: 90_000 },
      { label: "1 Hour", price: 199_000 },
      { label: "1.5 Hours", price: 259_000 },
      { label: "2 Hours", price: 339_000 },
    ],
    pricelistName: "Back Massage",
    pricelistDescription: "A focused massage that targets back tension to improve circulation and restore comfort.",
    homeServiceName: "Back Massage",
    homeServiceDescription: "Focusing on the upper body to help relieve tightness and restore comfort.",
    homeName: "Back Massage",
    homeDescription: "A targeted upper-body massage focused on easing tightness and restoring comfort.",
  },
  {
    id: "cellulite-massage",
    category: "massage",
    pageSlug: "anti-cellulite-massage",
    image: { src: "/images/listmenu/cellulitemassage.webp", alt: "Cellulite Massage", width: 630, height: 580 },
    // PRICE-06: the live site changed these on 2026-09-25 (1.5 Hours 450K → 520K, new 2 Hours 695K).
    options: [
      { label: "1 Hour", price: 389_000 },
      { label: "1.5 Hours", price: 569_000 },
      { label: "2 Hours", price: 739_000 },
    ],
    pricelistName: "Cellulite Massage",
    pricelistDescription: "A targeted massage that helps stimulate circulation and support firmer-looking skin.",
    homeServiceName: "Cellulite Massage",
    homeServiceDescription: "Targeting specific areas to help stimulate circulation and support skin firmness.",
    homeName: "Cellulite Massage",
    homeDescription: "A targeted full-body massage designed to stimulate circulation and improve skin tone.",
  },
  {
    // Added 24 Oct (owner): cupping, 1 hour. 1 Nov (owner): dry 500.000 →
    // 499.000, wet cupping added at 649.000, and the combo, which read as
    // "2 hours with massage", now names both hours: 1 hour Balinese + 1 hour
    // dry cupping, 600.000 → 599.000 (499.000 + 189.000 = 688.000 separately since Dec 2026).
    // 9 Nov (owner): the cupping itself is 30 minutes, not 1 hour; prices
    // unchanged (30 Min Dry 499.000, 30 Min Wet 649.000, 1 Hour Balinese +
    // 30 Min Dry 599.000).
    // No plain "1 Hour" label, so the menus list all three lines.
    id: "cupping-therapy",
    category: "massage",
    pageSlug: "cupping-therapy",
    image: { src: "/images/listmenu/cuppingtherapy.webp", alt: "Cupping Therapy", width: 630, height: 580 },
    options: [
      { label: "30 Min Dry Cupping", price: 499_000 },
      { label: "30 Min Wet Cupping", price: 649_000 },
      { label: "1 Hour Balinese Massage + 30 Min Dry Cupping", price: 599_000 },
    ],
    pricelistName: "Cupping Therapy",
    pricelistDescription: "Solid cups and a hand pump create gentle suction on your back and shoulders, with no flame: dry cupping, wet cupping, or dry cupping with a 1-hour Balinese massage.",
    homeServiceName: "Cupping Therapy",
    homeServiceDescription: "Solid cups and a hand pump create gentle suction on your back and shoulders, with no flame: dry cupping, wet cupping, or dry cupping with a 1-hour Balinese massage.",
    homeName: "Cupping Therapy",
    homeDescription: "Solid cups and a hand pump create gentle suction on your back and shoulders, with no flame: dry or wet cupping.",
  },
  {
    id: "deep-tissue-massage",
    category: "massage",
    pageSlug: "deep-tissue-massage",
    image: { src: "/images/listmenu/deeptissuemassage.webp", alt: "Deep Tissue Massage", width: 630, height: 580 },
    options: [
      { label: "1 Hour", price: 279_000 },
      { label: "1.5 Hours", price: 409_000 },
      { label: "2 Hours", price: 529_000 }, // added 24 Oct (owner)
    ],
    pricelistName: "Deep Tissue Massage",
    pricelistDescription: "A therapeutic massage that uses deeper pressure to ease muscle stiffness and release tension.",
    homeServiceName: "Deep Tissue Massage",
    homeServiceDescription: "Focused on deeper pressure to help release muscle knots and support better movement.",
    homeName: "Deep Tissue Massage",
    homeDescription: "A focused full-body massage using deeper pressure to release knots and improve mobility.",
  },
  {
    id: "foot-reflexology",
    category: "massage",
    pageSlug: "foot-reflexology",
    image: { src: "/images/listmenu/footreflexology.webp", alt: "Foot Reflexology", width: 630, height: 580 },
    options: [
      { label: "30 Minutes", price: 99_000 },
      { label: "1 Hour", price: 169_000 },
      { label: "1.5 Hours", price: 239_000 },
    ],
    pricelistName: "Foot Reflexology",
    pricelistDescription: "A focused massage applying pressure to reflex points on the feet to support circulation and relaxation.",
    homeServiceName: "Foot Reflexology",
    homeServiceDescription: "Applying pressure to reflex points on the feet to help restore body balance.",
    homeName: "Foot Reflexology",
    homeDescription: "A focused lower-body massage applying pressure to reflex points on the feet.",
  },
  {
    id: "foot-massage",
    category: "massage",
    pageSlug: "foot-massage",
    image: { src: "/images/listmenu/footmassage.webp", alt: "Foot Massage", width: 630, height: 580 },
    options: [
      { label: "1 Hour", price: 159_000 },
      { label: "1.5 Hours", price: 239_000 },
      { label: "2 Hours", price: 330_000 },
    ],
    pricelistName: "Foot Massage",
    pricelistDescription: "A relieving massage that focuses on the soles, heels, and ankles to reduce stiffness.",
    homeServiceName: "Foot Massage",
    homeServiceDescription: "A focused massage on the soles, heels, and ankles to ease stiffness and restore comfort.",
    homeName: "Foot Massage",
    homeDescription: "A focused massage on the soles, heels, and ankles to ease stiffness and restore comfort.",
  },
  {
    id: "four-hand-massage",
    category: "massage",
    image: { src: "/images/listmenu/fourhandmassage.webp", alt: "Four Hand Massage", width: 630, height: 580 },
    options: [
      { label: "1 Hour", price: 339_000 },
      { label: "1.5 Hours", price: 499_000 },
      { label: "2 Hours", price: 669_000 },
    ],
    pricelistName: "Four Hand Massage",
    pricelistDescription: "A coordinated massage performed by two therapists working in harmony for deeper relaxation.",
    homeServiceName: "Four Hand Massage",
    homeServiceDescription: "Delivered by two therapists working together in synchronised movements.",
    homeName: "Four Hand Massage",
    homeDescription: "A synchronised full-body massage delivered by two therapists working in harmony.",
  },
  {
    id: "herbal-massage",
    category: "massage",
    image: { src: "/images/listmenu/herbalmassage.webp", alt: "Herbal Massage", width: 630, height: 580 },
    options: [
      { label: "1 Hour", price: 289_000 },
      { label: "2 Hours", price: 549_000 },
    ],
    pricelistName: "Herbal Massage",
    pricelistDescription: "A comforting massage using herbal techniques to support relaxation, circulation, and muscle relief.",
    homeServiceName: "Herbal Massage",
    homeServiceDescription: "Using herbal ingredients to support relaxation and encourage circulation.",
    homeName: "Herbal Massage",
    homeDescription: "A comforting full-body massage with herbal ingredients to support relaxation and circulation.",
  },
  {
    id: "hot-stone-massage",
    category: "massage",
    pageSlug: "hot-stone-massage",
    image: { src: "/images/listmenu/hotstonemassage.webp", alt: "Hot Stone Massage", width: 630, height: 580 },
    // PRICE-06: the live site changed these on 2026-09-25 (1.5 Hours 370K → 380K, 2 Hours 439K → 495K).
    options: [
      { label: "1 Hour", price: 269_000 },
      { label: "1.5 Hours", price: 389_000 },
      { label: "2 Hours", price: 509_000 },
    ],
    pricelistName: "Hot Stone Massage",
    pricelistDescription: "A soothing massage using heated basalt stones to relax muscles and encourage circulation.",
    homeServiceName: "Hot Stone Massage",
    homeServiceDescription: "Using heated stones to help relax muscles and support healthy circulation.",
    homeName: "Hot Stone Massage",
    homeDescription: "A soothing full-body massage using heated stones to relax muscles and support circulation.",
  },
  {
    id: "head-massage",
    category: "massage",
    pageSlug: "head-massage",
    image: { src: "/images/listmenu/headmassage.webp", alt: "Head Massage", width: 630, height: 580 },
    options: [
      // Added 24 Oct (owner): the 30-minute head massage from the packages, on every menu.
      { label: "30 Minutes", price: 90_000 },
      { label: "1 Hour", price: 169_000 },
      { label: "1.5 Hours", price: 249_000 },
      { label: "2 Hours", price: 330_000 },
    ],
    pricelistName: "Head Massage",
    pricelistDescription: "A calming massage that helps release tension around the head and scalp.",
    homeServiceName: "Head Massage",
    homeServiceDescription: "Focused on the head area to help release built-up stress and promote mental ease.",
    homeName: "Head Massage",
    homeDescription: "A focused head massage that helps release built-up stress and quiet the mind.",
  },
  {
    id: "lymphatic-massage",
    category: "massage",
    pageSlug: "lymphatic-drainage-massage",
    image: { src: "/images/listmenu/lymphaticmassage.webp", alt: "Lymphatic Massage", width: 630, height: 580 },
    options: [
      { label: "1 Hour", price: 329_000 },
      { label: "1.5 Hours", price: 479_000 },
      { label: "2 Hours", price: 629_000 },
    ],
    pricelistName: "Lymphatic Massage",
    pricelistDescription: "A gentle massage that supports natural drainage, circulation, and overall body balance.",
    homeServiceName: "Lymphatic Massage",
    homeServiceDescription: "Applied gently to support natural drainage and promote healthy circulation.",
    homeName: "Lymphatic Massage",
    homeDescription: "A gentle full-body massage that supports drainage and healthy circulation.",
  },
  {
    id: "organic-warm-candle-oil-massage",
    category: "massage",
    pageSlug: "warm-candle-massage",
    image: {
      src: "/images/listmenu/organicwarmcandle.webp",
      alt: "Natural Warm Candle Massage",
      width: 630,
      height: 580,
    },
    options: [
      {
        label: "1 Hour",
        price: 319_000,
        homeServiceLabel: "1 Hour",
        homeLabel: "1 Hour",
      },
      {
        label: "1.5 Hours",
        price: 459_000,
        homeServiceLabel: "1.5 Hours",
        homeLabel: "1.5 Hours",
      },
      {
        label: "2 Hours",
        price: 609_000,
        homeServiceLabel: "2 Hours",
        homeLabel: "2 Hours",
      },
    ],
    pricelistName: "Natural Warm Candle Massage",
    // Named and described with the owner, 24 Oct (was "Organic Warm Candle Oil Massage").
    pricelistDescription: "Our richest massage oil: lukewarm wax from a 100% natural shea butter candle, scented with aromas like frangipani, dripped onto your skin and massaged in.",
    homeServiceName: "Natural Warm Candle Massage",
    homeServiceDescription: "Our richest massage oil, at your villa: lukewarm wax from a 100% natural shea butter candle, dripped onto your skin and massaged in.",
    homeName: "Natural Warm Candle Massage",
    homeDescription: "Lukewarm wax from a natural shea butter candle, dripped onto your skin and massaged in.",
  },
  {
    id: "four-hand-warm-candle",
    category: "massage",
    image: { src: "/images/listmenu/organicwarmcandle.webp", alt: "Four Hand Warm Candle Massage", width: 630, height: 580 },
    options: [
      {
        label: "1 Hour · Four Hand Warm Candle",
        price: 539_000,
        homeServiceLabel: "1 Hour – Four Hand Warm Candle",
        homeLabel: "1 Hour",
      },
      {
        label: "1.5 Hours · Four Hand Warm Candle",
        price: 799_000,
        homeServiceLabel: "1.5 Hours – Four Hand Warm Candle",
        homeLabel: "1.5 Hours",
      },
      {
        label: "2 Hours · Four Hand Warm Candle",
        price: 999_000,
        homeServiceLabel: "2 Hours – Four Hand Warm Candle",
        homeLabel: "2 Hours",
      },
    ],
    pricelistParentId: "organic-warm-candle-oil-massage",
    pricelistName: "Four Hand Warm Candle Massage",
    pricelistDescription: "Two therapists at once, with lukewarm wax from our natural shea butter candles dripped onto your skin and massaged in.",
    homeServiceName: "Four Hand Warm Candle Massage",
    homeServiceDescription: "Two therapists at once, with lukewarm wax from our natural shea butter candles dripped onto your skin and massaged in.",
    homeName: "Four Hand Warm Candle Massage",
    homeDescription: "Two therapists at once, with lukewarm wax from our natural shea butter candles dripped onto your skin and massaged in.",
  },
  {
    id: "shiatsu-massage",
    category: "massage",
    pageSlug: "shiatsu-massage",
    image: { src: "/images/listmenu/shiatsumassage.webp", alt: "Shiatsu Massage", width: 630, height: 580 },
    options: [
      { label: "30 Minutes", price: 119_000 },
      { label: "1 Hour", price: 219_000 },
      { label: "1.5 Hours", price: 329_000 },
    ],
    pricelistName: "Shiatsu Massage",
    pricelistDescription: "A traditional Japanese massage using oil-free pressure-point techniques to release tension.",
    homeServiceName: "Shiatsu Massage",
    homeServiceDescription: "Using Japanese pressure-point techniques without oil to help ease body tension.",
    homeName: "Shiatsu Massage",
    homeDescription: "An oil-free full-body massage using Japanese pressure-point techniques to ease tension.",
  },
  {
    id: "sport-massage",
    category: "massage",
    pageSlug: "sport-massage",
    image: { src: "/images/listmenu/sportmassage.webp", alt: "Sports Massage", width: 630, height: 580 },
    options: [
      { label: "1 Hour", price: 279_000 },
      { label: "1.5 Hours", price: 409_000 },
    ],
    pricelistName: "Sport Massage",
    pricelistDescription: "A focused massage designed to relieve muscle tightness and support mobility.",
    homeServiceName: "Sport Massage",
    // PRICE-07: live Home Service text since 2026-09-26 (was "A focused massage designed to relieve muscle tightness and support mobility.").
    homeServiceDescription: "Targeted to ease muscle soreness, reduce stiffness, and support physical recovery.",
    homeName: "Sports Massage",
    homeDescription: "A targeted full-body massage to ease soreness, reduce stiffness, and support recovery.",
  },
  {
    id: "traditional-massage",
    category: "massage",
    pageSlug: "traditional-massage",
    image: { src: "/images/listmenu/traditionalmassage.webp", alt: "Traditional Massage", width: 630, height: 580 },
    options: [
      { label: "30 Minutes", price: 109_000 },
      { label: "1 Hour", price: 199_000 },
      { label: "1.5 Hours", price: 289_000 },
      { label: "2 Hours", price: 379_000 },
    ],
    pricelistName: "Traditional Massage - Strong",
    pricelistDescription: "A firmer massage using deeper pressure for a more intense muscle release.",
    homeServiceName: "Traditional Massage",
    homeServiceDescription: "Focused on firmer pressure to help release muscle tension throughout the body.",
    homeName: "Traditional Massage",
    homeDescription: "A firmer full-body massage using deeper pressure to release muscle tension.",
  },
  {
    id: "thai-massage",
    category: "massage",
    pageSlug: "thai-massage",
    image: { src: "/images/listmenu/thaimassage.webp", alt: "Thai Massage", width: 630, height: 580 },
    options: [
      { label: "30 Minutes", price: 169_000 },
      { label: "1 Hour", price: 299_000 },
      { label: "1.5 Hours", price: 429_000 },
    ],
    pricelistName: "Thai Massage",
    pricelistDescription: "A traditional oil-free massage using assisted stretches and deep pressure techniques.",
    homeServiceName: "Thai Massage",
    homeServiceDescription: "Performed without oil, combining assisted stretches and rhythmic pressure techniques.",
    homeName: "Thai Massage",
    homeDescription: "An oil-free full-body massage combining assisted stretches and rhythmic pressure.",
  },
  {
    id: "coconut-oil-massage",
    category: "massage",
    pageSlug: "coconut-oil-massage",
    image: {
      src: "/images/listmenu/coconutoilmassage.webp",
      alt: "Virgin Cold-Press Coconut Oil Massage",
      width: 630,
      height: 580,
    },
    options: [
      { label: "1 Hour", price: 319_000 },
      { label: "1.5 Hours", price: 459_000 },
      { label: "2 Hours", price: 609_000 },
    ],
    pricelistName: "Virgin Cold-Press Coconut Oil Massage",
    pricelistDescription: "A nourishing massage using pure coconut oil to relax muscles and soften the skin.",
    homeServiceName: "Virgin Cold-Press Coconut Oil Massage",
    homeServiceDescription: "Using pure coconut oil to help nourish the skin and promote deep relaxation.",
    homeName: "Virgin Cold-Press Coconut Oil Massage",
    homeDescription: "A nourishing full-body massage using pure coconut oil to promote deep relaxation.",
  },
  {
    id: "bali-moon-tea-tree-facial",
    category: "beauty",
    pageSlug: "facial",
    image: { src: "/images/listmenu/balimoonteatreefacial.webp", alt: "Bali Moon Tea Tree Facial", width: 630, height: 580 },
    options: [
      { label: "Price", price: 196_000, homeLabel: "Facial Treatment" },
    ],
    pricelistName: "Bali Moon Tea Tree Facial",
    pricelistDescription: "A purifying facial treatment for oily or blemish-prone skin using clay, tea tree care, and nourishing oils to restore balance. Benefits:",
    pricelistBenefits: [
      "Regulates shine and excess oil",
      "Aids in decreasing redness and breakouts",
      "Soothes and refreshes the skin",
      "Maintains balanced hydration",
    ],
    homeServiceName: "Bali Moon Tea Tree Facial",
    homeServiceDescription: "Purifying facial care for oily or blemish-prone skin using clay and tea tree–based products. Benefits:",
    homeServiceBenefits: [
      "Helps control excess oil",
      "Supports clearer-looking skin",
      "Calms and refreshes the face",
      "Maintains healthy hydration",
    ],
    homeName: "Bali Moon Tea Tree Facial",
    homeDescription: "A purifying facial treatment for oily or blemish-prone skin using clay and tea tree care.",
    homeBenefits: [
      "Helps control excess oil",
      "Supports clearer-looking skin",
      "Calms and refreshes the face",
      "Maintains healthy hydration",
    ],
  },
  {
    id: "bali-moon-gold-facial",
    category: "beauty",
    pageSlug: "facial",
    image: { src: "/images/listmenu/balimoongoldfacial.webp", alt: "Bali Moon Gold Facial", width: 630, height: 580 },
    options: [
      { label: "Price", price: 269_000, homeLabel: "Facial Treatment" },
    ],
    pricelistName: "Bali Moon Gold Facial",
    pricelistDescription: "A restorative facial treatment using gold and argan oil to enhance radiance, hydration, and skin firmness. Benefits:",
    pricelistBenefits: [
      "Restores a natural glow",
      "Smooths and firms the skin",
      "Provides deep hydration",
      "Enhances overall skin vitality",
    ],
    homeServiceName: "Bali Moon Gold Facial",
    homeServiceDescription: "Premium facial care using gold and argan oil to support skin radiance and firmness. Benefits:",
    homeServiceBenefits: [
      "Boosts natural glow",
      "Improves skin smoothness and elasticity",
      "Deeply moisturises",
      "Revives overall skin vitality",
    ],
    homeName: "Bali Moon Gold Facial",
    homeDescription: "A premium facial treatment using gold and argan oil to support radiance and skin firmness.",
    homeBenefits: [
      "Boosts natural glow",
      "Improves skin smoothness and elasticity",
      "Deeply moisturises",
      "Revives overall skin vitality",
    ],
  },
  {
    id: "body-scrub",
    category: "beauty",
    pageSlug: "body-scrub",
    image: { src: "/images/listmenu/bodyscrub.webp", alt: "Body Scrub", width: 630, height: 580 },
    options: [
      { label: "Body Massage & Scrub · Start From", price: 169_000 },
      { label: "Chocolate", price: 169_000 },
      { label: "Coconut", price: 169_000 },
      { label: "Strawberry", price: 169_000 },
      { label: "Bengkoang", price: 169_000 },
      { label: "Jasmine", price: 169_000 },
      { label: "Green Tea", price: 169_000 },
      { label: "Spa Sari", price: 169_000 },
      { label: "Additional Body Mask", price: 100_000 },
    ],
    pricelistName: "Body Scrub",
    pricelistDescription: "A refreshing treatment that gently exfoliates the skin, leaving it smooth, clean, and renewed.",
    homeServiceName: "Body Scrub",
    homeServiceDescription: "Gently exfoliating the skin to help refresh the body and leave the skin smooth and clean.",
    homeName: "Body Scrub",
    homeDescription: "A gentle exfoliation treatment to refresh the skin and leave it smooth and clean.",
  },
  {
    id: "foot-scrub",
    category: "beauty",
    image: { src: "/images/listmenu/footscrub.webp", alt: "Foot Scrub", width: 630, height: 580 },
    options: [
      { label: "30 Minutes", price: 100_000 },
    ],
    pricelistName: "Foot Scrub",
    pricelistDescription: "A short exfoliating treatment that smooths rough skin on the feet and leaves them feeling refreshed.",
    homeServiceName: "Foot Scrub",
    homeServiceDescription: "Exfoliating the feet to help soften rough skin and leave them feeling refreshed.",
    homeName: "Foot Scrub",
    homeDescription: "A short exfoliating treatment that softens rough skin and leaves the feet refreshed.",
  },
  {
    id: "biokos-facial",
    category: "beauty",
    image: { src: "/images/listmenu/biokosfacial.webp", alt: "Biokos Facial", width: 630, height: 580 },
    options: [
      { label: "Biokos", price: 179_000 },
      { label: "Mustika Ratu", price: 169_000 },
      { label: "Sari Ayu", price: 169_000 },
      { label: "Viva", price: 169_000 },
    ],
    pricelistName: "Biokos Facial",
    // PRICE-07: live /seminyak/ text since 2026-09-26 (was "Spa Facials For Dry, Normal & Oily Face").
    pricelistDescription: "A customised facial treatment for dry, normal, or oily skin, including a facial massage and mask.",
    homeServiceName: "Biokos Facial",
    // PRICE-07: live Home Service text since 2026-09-26 (was "Spa Facials For Dry, Normal & Oily Face").
    homeServiceDescription: "Custom facial care adjusted for dry, normal, or oily skin, including facial massage and mask application.",
    homeName: "Biokos Facial",
    homeDescription: "Spa Facials For Dry, Normal & Oily Face A custom facial treatment for dry, normal, or oily skin, including a facial massage and mask.",
  },
  {
    id: "cream-bath",
    category: "beauty",
    pageSlug: "creambath",
    image: { src: "/images/listmenu/creambath.webp", alt: "Hair Cream Bath", width: 630, height: 580 },
    options: [
      { label: "Ginseng", price: 165_000 },
      { label: "Avocado", price: 165_000 },
      { label: "Aloe Vera", price: 165_000 },
      { label: "L'Oreal", price: 195_000, homeServiceLabel: "L’Oreal" },
      { label: "NR", price: 165_000 },
      { label: "Hair Mask", price: 165_000 },
    ],
    pricelistName: "Creambath & Hair Mask",
    pricelistDescription: "A nourishing hair treatment that includes cleansing, conditioning, and a relaxing head massage.",
    homeServiceName: "Cream Bath",
    homeServiceDescription: "Caring for the hair and scalp through cleansing, conditioning, and relaxation.",
    homeName: "Hair Cream Bath",
    homeDescription: "A nourishing hair treatment that cleanses, conditions, and relaxes the scalp.",
  },
  {
    // Added 1 Nov (owner): until then braiding was priced only on its own page
    // (279.000 / 379.000 / 469.000); new prices, now on every menu, at the spa
    // and as home service.
    id: "hair-braiding",
    category: "beauty",
    pageSlug: "hair-braiding",
    image: { src: "/images/beauty/hair-braiding/hairbraiding-3.webp", alt: "Hair Braiding", width: 630, height: 580 },
    options: [
      // 10 Dec 2026 (owner): lower prices, and extensions priced (were "message us").
      { label: "Short Hair", price: 299_000 },
      { label: "Medium Hair", price: 399_000 },
      { label: "Long Hair", price: 499_000 },
      { label: "Medium Hair with Extensions", price: 599_000 },
      { label: "Long Hair with Extensions", price: 799_000 },
    ],
    pricelistName: "Hair Braiding",
    pricelistDescription: "Braids for the beach, events or everyday wear, priced by hair length, with extensions on selected styles.",
    homeServiceName: "Hair Braiding",
    homeServiceDescription: "Braids for the beach, events or everyday wear, priced by hair length, at your villa or hotel.",
    homeName: "Hair Braiding",
    homeDescription: "Braids for the beach, events or everyday wear, priced by hair length.",
  },
  {
    id: "ear-candle",
    category: "beauty",
    pageSlug: "ear-candle",
    image: { src: "/images/listmenu/earcandle.webp", alt: "Ear Candle", width: 630, height: 580 },
    options: [
      { label: "30 Minutes", price: 159_000 },
    ],
    pricelistName: "Ear Candle",
    pricelistDescription: "A gentle traditional treatment designed to promote comfort and relaxation.",
    homeServiceName: "Ear Candle",
    homeServiceDescription: "Providing a traditional ear candle experience focused on comfort and gentle relaxation.",
    homeName: "Ear Candle",
    homeDescription: "A traditional ear candle treatment focused on comfort and gentle relaxation.",
  },
  {
    id: "eyelash",
    category: "beauty",
    image: { src: "/images/listmenu/eyelash.webp", alt: "Eyelash", width: 630, height: 580 },
    options: [
      { label: "Normal Eyelash", price: 299_000 },
      { label: "Volume", price: 359_000 },
      { label: "Mega Volume", price: 399_000 },
    ],
    note: "TODO PRICE-04: Eyelash is on the Home Service page and homepage catalog, but NOT on the Pricelist page.",
    homeServiceName: "Eyelash",
    homeServiceDescription: "Enhancing the appearance of lashes with a simple and neat beauty treatment.",
    homeName: "Eyelash",
    homeDescription: "A simple beauty treatment designed to enhance lash length and fullness.",
  },
  {
    id: "manicure-pedicure",
    category: "beauty",
    pageSlug: "manicure-pedicure",
    image: { src: "/images/listmenu/manicurepedicure.webp", alt: "Manicure Pedicure", width: 630, height: 580 },
    options: [
      { label: "Manicure & Pedicure", price: 238_000 },
      { label: "Manicure", price: 99_000 },
      { label: "Pedicure", price: 139_000 },
      { label: "Nail Color Feet & Hands", price: 138_000 },
      { label: "Nail Color Feet or Hands", price: 69_000 },
      { label: "Nail Remover Feet & Hands", price: 98_000 },
      { label: "Nail Gel Feet & Hands", price: 438_000 },
      { label: "Nail Gel Feet or Hands", price: 219_000 },
    ],
    pricelistName: "Manicure Pedicure",
    pricelistDescription: "A grooming treatment for hands and feet, including nail care, cuticle work, and polish.",
    homeServiceName: "Manicure Pedicure",
    homeServiceDescription: "Providing complete hand and foot care with a clean and polished finish.",
    homeName: "Manicure Pedicure",
    homeDescription: "A complete hand and foot treatment finished neatly with polish.",
  },
  {
    id: "waxing",
    category: "beauty",
    pageSlug: "waxing-salon",
    image: { src: "/images/listmenu/waxing.webp", alt: "Waxing", width: 630, height: 580 },
    // New waxing menu, 1 Nov 2026 (owner), in the owner's order: "Arms" became
    // half and full arms, "Back (from 139.000)" was dropped, and stomach (strip),
    // bikini, eyebrow and upper lip were added. The owner's round prices less
    // 1k, to end in 9 like the rest of the menu (160 → 159, 100 → 99); bikini
    // 285 and Brazilian 375 as given.
    options: [
      { label: "Under Arms", price: 159_000 },
      { label: "Half Arms", price: 189_000 },
      { label: "Full Arms", price: 229_000 },
      { label: "Full Back", price: 519_000 },
      { label: "Stomach (Strip)", price: 159_000 },
      { label: "Half Legs", price: 249_000 },
      { label: "Full Legs", price: 599_000 },
      { label: "Bikini", price: 299_000 },
      // PRICE-07: 269K → 350K on 2026-09-26; 375K since 1 Nov 2026; 379K since 9 Nov.
      // 9 Nov 2026 (owner): full back 419K → 519K, full legs 349K → 599K,
      // bikini 285K → 299K, Brazilian 375K → 379K.
      { label: "Waxing Brazilian", price: 379_000 },
      { label: "Eyebrow", price: 99_000 },
      { label: "Upper Lip", price: 99_000 },
    ],
    pricelistName: "Waxing",
    pricelistDescription: "A hair removal treatment using hot wax to leave the skin smooth and clean.",
    homeServiceName: "Waxing",
    homeServiceDescription: "Removing unwanted hair using olive oil hot wax for smooth and well-cared-for skin.",
    homeName: "Waxing",
    homeDescription: "A professional hair removal treatment using olive oil hot wax for smooth skin.",
  },
  {
    id: "couple-balinese-massage",
    category: "couple",
    pageSlug: "couple-spa",
    image: { src: "/images/listmenu/couplebalinesemassage.webp", alt: "Couple Massage Balinese", width: 630, height: 580 },
    options: [
      {
        label: "1 Hour · Balinese Massage · 2 Pax",
        price: 379_000,
        homeServiceLabel: "1 Hour – Balinese Massage · 2 pax",
        homeLabel: "1 Hour · 2 pax",
      },
      {
        label: "1.5 Hours · Balinese Massage · 2 Pax",
        price: 559_000,
        homeServiceLabel: "1.5 Hours – Balinese Massage · 2 pax",
        homeLabel: "1.5 Hours · 2 pax",
      },
      {
        label: "2 Hours · Balinese Massage · 2 Pax",
        price: 719_000,
        homeServiceLabel: "2 Hours – Balinese Massage · 2 pax",
        homeLabel: "2 Hours · 2 pax",
      },
    ],
    pricelistName: "Couple Balinese Massage",
    pricelistDescription: "A side-by-side massage using steady pressure and flowing movements for shared relaxation.",
    homeServiceName: "Couple Balinese Massage",
    // PRICE-07: live Home Service text since 2026-09-26 (was "Performed side by side using steady pressure and flowing techniques for shared relaxation.").
    homeServiceDescription: "Designed for two to relax together while easing the body and sharing a calm moment.",
    homeName: "Couple Massage Balinese",
    homeDescription: "A side-by-side massage using steady pressure and flowing movements for shared relaxation.",
  },
  {
    id: "couple-traditional-massage",
    category: "couple",
    pageSlug: "couple-spa",
    image: {
      src: "/images/listmenu/coupletraditionalmassage.webp",
      alt: "Couple Traditional Massage",
      width: 630,
      height: 580,
    },
    options: [
      {
        label: "1 Hour · Traditional Massage · 2 Pax",
        price: 399_000,
        homeServiceLabel: "1 Hour – Traditional Massage · 2 pax",
        homeLabel: "1 Hour · 2 pax",
      },
      {
        label: "1.5 Hours · Traditional Massage · 2 Pax",
        price: 579_000,
        homeServiceLabel: "1.5 Hours – Traditional Massage · 2 pax",
        homeLabel: "1.5 Hours · 2 pax",
      },
      {
        label: "2 Hours · Traditional Massage · 2 Pax",
        price: 759_000,
        homeServiceLabel: "2 Hours – Traditional Massage · 2 pax",
        homeLabel: "2 Hours · 2 pax",
      },
    ],
    pricelistName: "Couple Traditional Massage",
    pricelistDescription: "A side-by-side massage with firmer pressure to help release tension together.",
    homeServiceName: "Couple Traditional Massage",
    homeServiceDescription: "Applied with firmer pressure to help reduce tension while relaxing together.",
    homeName: "Couple Traditional Massage",
    homeDescription: "A side-by-side massage with firmer pressure to help release tension together.",
  },
  {
    id: "couple-deep-tissue-massage",
    category: "couple",
    pageSlug: "couple-spa",
    image: {
      src: "/images/listmenu/coupledeeptissumassage.webp",
      alt: "Couple Deep Tissue Massage",
      width: 630,
      height: 580,
    },
    options: [
      {
        label: "1 Hour · Deep Tissue Massage · 2 Pax",
        price: 559_000,
        homeServiceLabel: "1 Hour – Deep Tissue Massage · 2 pax",
        homeLabel: "1 Hour · 2 pax",
      },
      {
        label: "1.5 Hours · Deep Tissue Massage · 2 Pax",
        price: 819_000,
        homeServiceLabel: "1.5 Hours – Deep Tissue Massage · 2 pax",
        homeLabel: "1.5 Hours · 2 pax",
      },
      {
        // 9 Nov (owner): 2 hours for two, as the single 2-hour deep tissue (518.000).
        label: "2 Hours · Deep Tissue Massage · 2 Pax",
        price: 1_059_000,
        homeServiceLabel: "2 Hours – Deep Tissue Massage · 2 pax",
        homeLabel: "2 Hours · 2 pax",
      },
    ],
    pricelistName: "Couple Deep Tissue Massage",
    pricelistDescription: "A deeper-pressure massage for two, focused on easing tight muscles and improving comfort.",
    homeServiceName: "Couple Deep Tissue Massage",
    homeServiceDescription: "Delivered with deeper pressure for two, aimed at easing tight muscles and improving comfort.",
    homeName: "Couple Deep Tissue Massage",
    homeDescription: "A deeper-pressure massage for two, focused on easing tight muscles and improving comfort.",
  },
  {
    id: "couple-warm-candle-massage",
    category: "couple",
    pageSlug: "couple-spa",
    image: { src: "/images/listmenu/couplewarmcandle-2.webp", alt: "Couple Warm Candle Massage", width: 630, height: 580 },
    options: [
      {
        label: "1 Hour · Warm Candle Massage · 2 Pax",
        price: 639_000,
        homeServiceLabel: "1 Hour – Warm Candle Massage · 2 pax",
        homeLabel: "1 Hour · 2 pax",
      },
      {
        label: "1.5 Hours · Warm Candle Massage · 2 Pax",
        price: 919_000,
        homeServiceLabel: "1.5 Hours – Warm Candle Massage · 2 pax",
        homeLabel: "1.5 Hours · 2 pax",
      },
      {
        label: "2 Hours · Warm Candle Massage · 2 Pax",
        price: 1_219_000,
        homeServiceLabel: "2 Hours – Warm Candle Massage · 2 pax",
        homeLabel: "2 Hours · 2 pax",
      },
    ],
    pricelistName: "Couple Warm Candle Massage",
    pricelistDescription: "Two warm candle massages side by side: lukewarm wax from a natural shea butter candle, dripped onto the skin and massaged in.",
    homeServiceName: "Couple Warm Candle Massage",
    // PRICE-07: live Home Service text since 2026-09-26 (was "Using gently warmed candle oils to help soften muscles and create a calming shared experience.").
    homeServiceDescription: "Two warm candle massages side by side: lukewarm wax from a natural shea butter candle, dripped onto the skin and massaged in.",
    homeName: "Couple Warm Candle Massage",
    homeDescription: "A comforting couple’s massage using gently heated candle oils to soften muscles and create a sense of calm.",
  },
];

    /** Find one price-list item by id. Stops the build with a clear message if the id is wrong. */
    export function getPriceItem(id: string): PriceListItem {
      const item = priceList.find((entry) => entry.id === id);
      if (!item) {
        throw new Error(`Price list item "${id}" not found in src/data/pricelist.ts`);
      }
      return item;
    }

    /**
     * Get one price, e.g. priceOf("balinese-massage", "1 Hour") -> 159000.
     * Treatment pages use this so a price is only ever typed once.
     */
    export function priceOf(id: string, label: string): number {
      const option = getPriceItem(id).options.find((entry) => entry.label === label);
      if (!option) {
        throw new Error(`Price "${label}" not found for "${id}" in src/data/pricelist.ts`);
      }
      return option.price;
    }
    