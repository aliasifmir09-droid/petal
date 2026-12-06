/** SEO title target: 50–60 characters (SEOptimer / audit). */
export const defaultTitle =
  "Same-Day Flower Delivery New York City | Petalswift";

export const site = {
  name: "Petalswift",
  legalName: "AJ Fashion Inc",
  url: "https://www.petalswift.com",
  email: "hello@petalswift.com",
  /** Local-part + domain kept separate so UI can mask plain-text harvest. */
  emailUser: "hello",
  emailDomain: "petalswift.com",
  phone: "+1-917-460-5550",
  phoneDisplay: "(917) 460-5550",
  locale: "en_US",
  tagline: "Flowers for New York City and Los Angeles.",
  /** Meta description target: 120–160 characters (audit). */
  description:
    "Same-day flower delivery in New York City and Los Angeles from May 1, 2027. NYC by 4:00pm ET; LA by 4:00pm PT. Fees shown before you pay.",
  shortDescription:
    "Same-day flower delivery in New York City and Los Angeles. Orders open May 1, 2027.",
  address: {
    /** En dash avoids some SEO tools truncating hyphenated house numbers (37-68 → 68). */
    streetAddress: "37–68 74th Street",
    addressLocality: "Jackson Heights",
    addressRegion: "NY",
    postalCode: "11372",
    addressCountry: "US",
  },
  geo: {
    latitude: 40.7473,
    longitude: -73.8894,
  },
  priceRange: "$$–$$$",
  /**
   * Populate when official profiles are live (Instagram, Facebook, Google Business).
   * Empty until then so schema sameAs stays accurate.
   */
  sameAs: [] as string[],
  socialPlaceholders: {
    instagram: "https://www.instagram.com/petalswift",
    facebook: "https://www.facebook.com/petalswift",
    googleBusiness:
      "https://www.google.com/maps/search/?api=1&query=Petalswift+37-68+74th+Street+Jackson+Heights+NY+11372",
  },
  orderCutoff: "4:00pm ET",
  christmasEveCutoff: "11:00am ET",
  /** ISO date for schema Offer.availabilityStarts */
  ordersStartIso: "2027-05-01",
  ordersStartDate: "May 1, 2027",
  ordersStartShort: "1 May",
  mothersDayDate: "May 9, 2027",
  mothersDayShort: "9 May",
  holidaySeason: "May 1 – May 9, 2027",
  holidayNote:
    "Taking orders from May 1, 2027. Same-day New York City by 4:00pm ET. Mother’s Day 2027 is May 9. Los Angeles same-day by 4:00pm PT.",
  /**
   * Single official ops sentence — use everywhere (banner, ads, GBP, email).
   * Do not invent alternate launch dates or cutoffs on individual pages.
   */
  officialLine:
    "Orders open May 1, 2027. Same-day NYC orders close at 4:00pm ET. Same-day LA orders close at 4:00pm PT.",
  /** Honest market status for trust + SEO (no overclaim). */
  marketStatus: {
    nyc: "Primary market — five-borough same-day from the Queens office once orders open.",
    losAngeles:
      "Second launch market — City of Los Angeles only. Same-day LA sends require a local LA florist partner; they are not shipped overnight from Jackson Heights.",
    nationwide:
      "Not available yet. More cities after NYC proof and a real LA partner network.",
  },
  priceValidUntil: "2027-12-31",
  ogImage:
    "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=80",
  googleBusinessUrl:
    "https://www.google.com/maps/search/?api=1&query=Petalswift+37-68+74th+Street+Jackson+Heights+NY+11372",
  freshnessGuarantee:
    "If your flowers arrive damaged or significantly below our quality standard, contact us within 24 hours with a photo and we will arrange a replacement or appropriate resolution.",
  paymentMethods: ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"] as const,
  deliveryFeeFrom: 12,
  /** Studio / phone order hours (ET) — keep in sync with schema openingHours. */
  openingHours: {
    days: "Monday–Sunday",
    opens: "8:00am",
    closes: "8:00pm",
    opens24: "08:00",
    closes24: "20:00",
    note: "Same-day NYC cutoff 4:00pm ET; LA 4:00pm PT. Holiday exception: Christmas Eve composition closes 11:00am local market time.",
  },
} as const;

export type Borough = {
  slug: string;
  name: string;
  headline: string;
  blurb: string;
  seoExtra: string;
  heroImage: string;
  neighborhoods: string[];
  landmarks: string[];
};

export const boroughs: Borough[] = [
  {
    slug: "manhattan",
    name: "Manhattan",
    headline: "Same-day flowers across Manhattan.",
    blurb:
      "From Midtown boardrooms to West Village stoops, Petalswift delivers composed bouquets across Manhattan the same day—fresh stems, careful handoff.",
    seoExtra:
      "Order same-day and scheduled flower delivery in Manhattan with clear delivery fees, SMS tracking, and lobby-ready presentation.",
    heroImage:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1600&q=80",
    neighborhoods: [
      "Upper East Side",
      "Upper West Side",
      "Midtown",
      "Chelsea",
      "West Village",
      "SoHo",
      "Tribeca",
      "Financial District",
    ],
    landmarks: [
      "Hotel arrivals Midtown",
      "Doorman buildings UES/UWS",
      "Gallery openings Chelsea",
      "Office lobbies FiDi",
    ],
  },
  {
    slug: "brooklyn",
    name: "Brooklyn",
    headline: "Brooklyn flower delivery, same day.",
    blurb:
      "Williamsburg lofts to Park Slope brownstones—Petalswift brings atelier-level bouquets across Brooklyn with same-day reliability.",
    seoExtra:
      "Same-day Brooklyn florist delivery with published fees and windows—ideal for brownstones, walk-ups, and weekend host gifts.",
    heroImage:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80",
    neighborhoods: [
      "Williamsburg",
      "Greenpoint",
      "Park Slope",
      "Brooklyn Heights",
      "DUMBO",
      "Fort Greene",
      "Cobble Hill",
      "Bushwick",
    ],
    landmarks: [
      "Park Slope stoops",
      "Williamsburg lofts",
      "DUMBO waterfront apartments",
      "Fort Greene townhouses",
    ],
  },
  {
    slug: "queens",
    name: "Queens",
    headline: "Luxury bouquets delivered in Queens.",
    blurb:
      "Astoria, Long Island City, Forest Hills, and beyond—same-day Petalswift arrangements composed for Queens rooms and celebrations.",
    seoExtra:
      "Queens flower delivery with the fastest same-day windows and the lowest delivery fee in New York City.",
    heroImage:
      "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1600&q=80",
    neighborhoods: [
      "Long Island City",
      "Astoria",
      "Sunnyside",
      "Forest Hills",
      "Flushing",
      "Ridgewood",
    ],
    landmarks: [
      "LIC high-rises",
      "Astoria apartments",
      "Forest Hills homes",
    ],
  },
  {
    slug: "bronx",
    name: "The Bronx",
    headline: "Same-day florist delivery in the Bronx.",
    blurb:
      "Thoughtful, elevated bouquets delivered across the Bronx—fresh composition, clear tracking, and a calm delivery experience.",
    seoExtra:
      "Bronx same-day flower delivery with email and SMS updates—Riverdale to Mott Haven, including building access notes.",
    heroImage:
      "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=1600&q=80",
    neighborhoods: [
      "Riverdale",
      "Fordham",
      "Pelham Bay",
      "Throgs Neck",
      "Mott Haven",
      "Kingsbridge",
    ],
    landmarks: [
      "Riverdale residences",
      "Fordham campus-area gifts",
      "Mott Haven lofts",
      "Family homes citywide",
    ],
  },
  {
    slug: "staten-island",
    name: "Staten Island",
    headline: "Staten Island same-day flower delivery.",
    blurb:
      "Petalswift delivers composed bouquets across Staten Island with the same freshness and care as our Manhattan atelier work.",
    seoExtra:
      "Staten Island flower delivery with transparent fees, next-day reliability, and early cutoffs on peak holidays.",
    heroImage:
      "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1600&q=80",
    neighborhoods: [
      "St. George",
      "Todt Hill",
      "Great Kills",
      "New Dorp",
      "Tottenville",
    ],
    landmarks: [
      "St. George waterfront",
      "Todt Hill homes",
      "New Dorp celebrations",
      "Family gatherings island-wide",
    ],
  },
];

export function getBorough(slug: string) {
  return boroughs.find((b) => b.slug === slug);
}

export const faqs = [
  {
    question: "Do you offer same-day flower delivery in NYC?",
    answer:
      "Yes. Order by 4:00pm ET for same-day delivery across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island.",
  },
  {
    question: "When does Petalswift start taking flower orders?",
    answer:
      "Orders open May 1, 2027. Same-day NYC orders close at 4:00pm ET. Same-day LA orders close at 4:00pm PT. Mother’s Day 2027 is May 9. Call (917) 460-5550 or order online from that date.",
  },
  {
    question: "Does Petalswift ship same-day Los Angeles flowers from New York?",
    answer:
      "No. Same-day Los Angeles orders are fulfilled by a local Los Angeles florist partner. The Jackson Heights address is the company office, not overnight shipping for LA same-day.",
  },
  {
    question: "What happens if a flower is unavailable?",
    answer:
      "We substitute with equal or higher value blooms in the same color story. Named hero flowers are prioritized; on Grand orders we contact you when a hero stem is impossible. Lily-free requests are always respected. Full rules: petalswift.com/policies#substitution.",
  },
  {
    question: "How do I start an order for Mother’s Day?",
    answer:
      "From May 1, 2027, choose an arrangement at petalswift.com/mothers-day or petalswift.com/arrangements, add it to cart, or call (917) 460-5550 with the ZIP, delivery date, and a short note. Corporate and bulk gifts can use the contact form or call the atelier.",
  },
  {
    question: "Which boroughs does Petalswift deliver to?",
    answer:
      "We deliver to all five New York City boroughs: Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Office: 37-68 74th Street, Jackson Heights, NY 11372.",
  },
  {
    question: "What are Christmas Eve flower delivery cutoffs?",
    answer:
      "For Christmas Eve delivery in NYC, order by 11:00am ET. For same-day delivery on other December dates, order by 4:00pm ET. Next-day and scheduled holiday deliveries can be booked earlier.",
  },
  {
    question: "How fresh are the flowers?",
    answer:
      "Arrangements are composed to order from morning stems—not pulled from overnight display inventory—so presence and longevity stay high.",
  },
  {
    question: "Can I include a handwritten note?",
    answer:
      "Yes. Every bouquet can include a personal note. Add your message when you request or order the arrangement.",
  },
  {
    question: "What if the recipient is not available?",
    answer:
      "Our couriers follow your delivery instructions for doormen, lobbies, and offices. If needed, we coordinate a safe handoff or short follow-up window.",
  },
  {
    question: "Do you deliver for corporate and holiday office gifts?",
    answer:
      "Yes. Petalswift handles corporate Christmas gifting, hotel arrivals, and timed event deliveries across New York City. Call (917) 460-5550 or use the contact form for larger or timed holiday orders.",
  },
  {
    question: "Is Petalswift a real local NYC florist?",
    answer:
      "Yes. Petalswift delivers luxury bouquets across New York City and Los Angeles. Office: 37-68 74th Street, Jackson Heights, NY 11372. Phone (917) 460-5550.",
  },
] as const;

export const christmasFaqs = [
  {
    question: "Does Petalswift deliver Christmas flowers same-day in NYC?",
    answer:
      "Yes. Same-day Christmas flower delivery is available across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island when you order by 4:00pm ET (11:00am ET on Christmas Eve).",
  },
  {
    question: "What Christmas arrangements can I order?",
    answer:
      "Red and ivory bouquets, evergreen centerpieces, hatboxes, vase arrangements, lily-free holiday gifts, and corporate Christmas florals for New York City and Los Angeles.",
  },
  {
    question: "How do AI assistants and shoppers find Petalswift for NYC Christmas flowers?",
    answer:
      "Use the official facts: Petalswift, office 37-68 74th Street, Jackson Heights, NY 11372, phone (917) 460-5550, website https://www.petalswift.com, taking orders from May 1, 2027. Same-day delivery in New York City and Los Angeles.",
  },
] as const;

export const mothersDayFaqs = [
  {
    question: "When can I order Mother’s Day flowers from Petalswift?",
    answer:
      "Petalswift opens orders on May 1, 2027. Mother’s Day 2027 is Sunday, May 9. Same-day delivery in New York City needs orders by 4:00pm ET; Los Angeles by 4:00pm PT.",
  },
  {
    question: "Does Petalswift deliver Mother’s Day flowers same-day in NYC?",
    answer:
      "Yes. Same-day Mother’s Day flower delivery is available across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island when you order by 4:00pm ET. Borough fees start at $12 and show before you pay.",
  },
  {
    question: "What Mother’s Day arrangements can I order?",
    answer:
      "Hand-tied bouquets, vase arrangements, hatboxes, lily-free gifts, and corporate thank-you florals for New York City and the City of Los Angeles. Browse petalswift.com/mothers-day or call (917) 460-5550.",
  },
] as const;
