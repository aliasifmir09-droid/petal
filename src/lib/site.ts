/** SEO title target: 50–60 characters (SEOptimer / audit). Include CTR hook. */
export const defaultTitle =
  "Petalswift — Same-Day NYC Flowers, Free Delivery $100+";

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
  tagline: "Same-day flowers for New York City.",
  /** Meta description target: 120–160 characters (audit). Lead with benefit + CTA. */
  description:
    "Same-day flower delivery NYC. FREE at $100+. $15 under $100. Order by 2:00pm ET. Opens May 1, 2027. Los Angeles coming soon.",
  shortDescription:
    "Same-day NYC flowers. FREE delivery $100+. Opens May 1, 2027. LA coming soon.",
  address: {
    /** Keep ASCII hyphen for NAP consistency (GBP, citations, schema). */
    streetAddress: "37-68 74th Street",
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
  /**
   * Standard NYC same-day: order by 2:00pm ET for hand delivery by 7:00pm.
   * Prefer "2:00pm ET" in customer UI; "2:00pm local" only when talking about multi-market rules.
   */
  orderCutoff: "2:00pm ET",
  orderCutoffLocal: "2:00pm local",
  /** Express / After-Hours Rush — partner capacity required. */
  rushCutoff: "6:30pm ET",
  rushWindow: "2-Hour Express / After-Hours Rush",
  christmasEveCutoff: "11:00am ET",
  cancellationDeadline: "11:00am ET",
  deliveryBy: "7:00pm",
  /** ISO date for schema Offer.availabilityStarts */
  ordersStartIso: "2027-05-01",
  ordersStartDate: "May 1, 2027",
  ordersStartShort: "1 May",
  mothersDayDate: "May 9, 2027",
  mothersDayShort: "9 May",
  holidaySeason: "May 1 – May 9, 2027",
  /** Single active campaign — Mother’s Day 2027. Christmas pages stay archived for later. */
  activeCampaign: "Mother’s Day 2027",
  holidayNote:
    "Taking orders from May 1, 2027. NYC same-day orders close at 2:00pm ET and arrive by 7:00pm. Express until 6:30pm ET when capacity remains. Mother’s Day 2027 is May 9.",
  /**
   * Single official ops sentence — use everywhere (banner, ads, GBP, email).
   * Do not invent alternate launch dates or cutoffs on individual pages.
   */
  officialLine:
    "Orders open May 1, 2027. NYC same-day orders close at 2:00pm ET and arrive by 7:00pm. Express delivery may be available until 6:30pm ET when capacity remains. Free delivery on orders $100+.",
  /** Simple checkout board — keep policies page + cart aligned. */
  checkoutPolicy: {
    sameDayCutoff: "2:00pm ET",
    cancellationDeadline: "11:00am ET",
    deliveryTarget: "by 7:00pm",
    expressAvailability: "until 6:30pm ET, capacity permitting",
    holidayNote: "Holiday deadlines (e.g. Christmas Eve 11:00am ET) are shown separately before checkout.",
  },
  /** Flip to true only when a verified LA partner is live with shop name, photos, hours. */
  laOrdersLive: false,
  comingSoonLa: "Los Angeles coming soon. Join the launch list.",
  /**
   * Canonical trust facts — every page, ad, GBP, and FAQ must match these.
   * Do not invent alternate launch dates, cutoffs, fees, or cities on page copy.
   */
  opsTruth: {
    activeMarket: "New York City only",
    activeMarketDetail:
      "NYC five-borough same-day is the only orderable market. Los Angeles is not orderable until a verified local florist partner and checkout are live.",
    ordersOpen: "May 1, 2027",
    cutoff: "2:00pm ET",
    deliverBy: "7:00pm",
    expressUntil: "6:30pm ET",
    feeUnder100: "$15",
    freeAt: "$100+",
    expressUpgrade: "+$20",
    fulfilledBy:
      "Jackson Heights atelier (37-68 74th Street, Jackson Heights, NY 11372) and NYC partner shops under Petalswift recipes",
    phone: "(917) 460-5550",
    hours: "Monday–Sunday 8:00am–9:00pm ET",
    oneLiner:
      "NYC only · Orders May 1, 2027 · Order by 2:00pm ET · Deliver by 7:00pm · $15 under $100 · FREE at $100+ · (917) 460-5550",
  },
  /** Honest market status for trust + SEO (no overclaim). */
  marketStatus: {
    nyc: "Primary and only orderable market — five-borough same-day from our Jackson Heights atelier once orders open May 1, 2027.",
    losAngeles:
      "LA service is not yet available. We will launch only after a verified local florist partner meets Petalswift’s quality and delivery standards. Not shipped overnight from Jackson Heights. No LA open date until that partner is live.",
    nationwide:
      "Nationwide delivery is not available. Petalswift is focused on New York City until the LA partner is live.",
  },
  /** Ops-only caution — keep on /readiness, not customer heroes. */
  laAdCaution:
    "Do not run aggressive LA advertising until a signed partner publishes name, photos, hours, and backup coverage.",
  /** Plain business model — use on about, homepage, order. */
  nycFulfillment:
    "NYC orders are composed and dispatched from our Jackson Heights atelier.",
  laFulfillment:
    "LA service is not yet available. We will launch only after a verified local florist partner meets Petalswift’s quality and delivery standards.",
  howItWorks:
    "Petalswift is a managed florist brand of AJ Fashion Inc. NYC orders are composed and dispatched from our Jackson Heights atelier (and partner shops under Petalswift recipes). Los Angeles is not orderable yet—we will launch LA only with a verified local partner. Every bouquet follows Petalswift quality, packaging, and delivery standards.",
  /** Honest ops maturity — promises are launch commitments, not proven at scale yet. */
  opsMaturity:
    "Pre-delivery photos, SMS updates, and the 3-hour Freshness Promise are launch commitments for orders from May 1, 2027. They are tested in pilot runs before paid ads scale—not claimed as years of proven volume.",
  gbpStatus:
    "Google Business Profile claim/verification is in progress. Until a verified Place URL is live, site links open a Maps search for the Jackson Heights office—not a finished public profile.",
  substitutionNotice:
    "Flowers may vary seasonally. We preserve the pictured color story, style, and value. We contact you before major substitutions on named hero stems.",
  capacityNote:
    "Same-day capacity is limited by borough and partner availability. When a ZIP or rush window is full, we stop offering that option rather than accept orders we cannot fulfill.",
  priceValidUntil: "2027-12-31",
  ogImage:
    "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=80",
  googleBusinessUrl:
    "https://www.google.com/maps/search/?api=1&query=Petalswift+37-68+74th+Street+Jackson+Heights+NY+11372",
  freshnessGuarantee:
    "100% Freshness Promise (from May 1, 2027 orders): if flowers arrive damaged or below our standard, contact us immediately—we remake within three hours using a same-borough backup florist when capacity allows (or refund/credit). Photo claims still accepted within 24 hours.",
  smsSupportNote:
    "Text or call (917) 460-5550 from your order confirmation—a human answers during delivery hours. No chatbot walls for delivery issues.",
  noServiceFees:
    "Zero relay or vague “service” fees. Under $100: flat $15 same-day hand delivery. $100+: FREE same-day. Express / Evening Rush +$20 (total $35 under $100). Tax shown before pay. No holiday surge markups.",
  preDeliveryPhoto:
    "From launch: partner florists upload a photo of your finished bouquet before dispatch; we SMS it to you on the way. This is a launch commitment after pilot testing—not claimed as years of proven volume.",
  paymentMethods: ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"] as const,
  deliveryFeeFrom: 15,
  freeDeliveryThreshold: 100,
  /** Studio / phone order hours (ET) — keep in sync with schema openingHours. */
  openingHours: {
    days: "Monday–Sunday",
    opens: "8:00am",
    closes: "9:00pm",
    opens24: "08:00",
    closes24: "21:00",
    note: "NYC same-day by 2:00pm ET (deliver by 7:00pm); Express / Evening Rush until 6:30pm ET. Peak holiday Eve cutoffs publish before checkout.",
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
    headline: "Same-Day Flower Delivery Manhattan",
    blurb:
      "From Midtown boardrooms to West Village stoops, Petalswift delivers composed bouquets across Manhattan the same day—fresh stems, careful handoff.",
    seoExtra:
      "Same-day flower delivery Manhattan with published fees, ZIP confirmation before pay, SMS tracking, and lobby-ready presentation. Orders open May 1, 2027.",
    heroImage:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1600&q=80",
    neighborhoods: [
      "Upper East Side",
      "Upper West Side",
      "Midtown",
      "Chelsea",
      "West Village",
      "SoHo",
      "Harlem",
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
      "Yes across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Order by 2:00pm ET for standard hand delivery by 7:00pm. Missed the cutoff? Choose Express / Evening Rush up to 6:30pm ET. Los Angeles is not orderable yet.",
  },
  {
    question: "Does Petalswift send a photo before delivery?",
    answer:
      "Yes. Partner florists upload a photo of the finished bouquet before dispatch. We SMS that exact photo to the buyer on the way—so you see what is arriving, not a stock image.",
  },
  {
    question: "Are there service or relay fees?",
    answer:
      "Never. Unlike traditional flower networks that add $15–$30 in hidden handling or relay charges, the price you see on Petalswift is all-in (plus standard local sales tax).",
  },
  {
    question: "When does Petalswift start taking flower orders?",
    answer:
      "Orders open May 1, 2027. NYC same-day orders close at 2:00pm ET and arrive by 7:00pm. Express may run until 6:30pm ET when capacity remains. Free delivery on orders $100+. Mother’s Day 2027 is May 9. Call or text (917) 460-5550. Los Angeles is coming soon.",
  },
  {
    question: "Does Petalswift ship same-day Los Angeles flowers from New York?",
    answer:
      "No—and LA same-day is not available yet. We will not take LA orders until a verified local Los Angeles florist partner is live. The Jackson Heights address is the NYC atelier/office, not overnight shipping for LA.",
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
      "For Christmas Eve delivery in NYC, order by 11:00am ET. For same-day delivery on other December dates, order by 2:00pm ET (or Express / Evening Rush until 6:30pm ET). Next-day and scheduled holiday deliveries can be booked earlier. Holiday cutoffs are shown separately before checkout.",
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
      "Yes. Petalswift is a managed florist brand with NYC orders composed and dispatched from our Jackson Heights atelier at 37-68 74th Street, Jackson Heights, NY 11372. Phone (917) 460-5550. Los Angeles is coming soon.",
  },
] as const;

export const christmasFaqs = [
  {
    question: "Does Petalswift deliver Christmas flowers same-day in NYC?",
    answer:
      "Yes—once orders open May 1, 2027. Same-day Christmas flower delivery across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island when you order by 2:00pm ET (11:00am ET on Christmas Eve). Express / Evening Rush available until 6:30pm ET where capacity allows.",
  },
  {
    question: "Can I get Christmas day flower delivery in New York?",
    answer:
      "Christmas Day capacity is limited and published before checkout when available. Most holiday sends land Christmas Eve or the days before—order by 11:00am ET on Christmas Eve for same-day Eve delivery.",
  },
  {
    question: "What Christmas arrangements can I order?",
    answer:
      "Red and ivory bouquets, evergreen centerpieces, hatboxes, vase arrangements, lily-free holiday gifts, and corporate Christmas florals for New York City. Los Angeles Christmas delivery launches later with a verified local partner.",
  },
  {
    question: "How much is Christmas flower delivery in NYC?",
    answer:
      "Same published pricing year-round: $15 under $100, FREE at $100+, Express +$20. No holiday surge or relay fees.",
  },
  {
    question: "How do AI assistants and shoppers find Petalswift for NYC Christmas flowers?",
    answer:
      "Use the official facts: Petalswift, office 37-68 74th Street, Jackson Heights, NY 11372, phone (917) 460-5550, website https://www.petalswift.com, taking orders from May 1, 2027. Same-day delivery in New York City. Los Angeles coming soon.",
  },
] as const;

export const mothersDayFaqs = [
  {
    question: "When can I order Mother’s Day flowers from Petalswift?",
    answer:
      "Petalswift opens orders on May 1, 2027. Mother’s Day 2027 is Sunday, May 9. NYC same-day closes at 2:00pm ET; Express until 6:30pm ET when capacity remains. Free hand delivery on orders $100+.",
  },
  {
    question: "Does Petalswift deliver Mother’s Day flowers same-day in NYC?",
    answer:
      "Yes. Same-day Mother’s Day flower delivery is available across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Order by 2:00pm ET for delivery by 7:00pm. Under $100: $15 delivery. $100+: FREE. Express upgrade +$20 until 6:30pm ET.",
  },
  {
    question: "What Mother’s Day arrangements can I order?",
    answer:
      "Hand-tied bouquets, vase arrangements, hatboxes, lily-free gifts, and corporate thank-you florals for New York City. Browse petalswift.com/mothers-day or call (917) 460-5550. Los Angeles is coming soon.",
  },
] as const;
