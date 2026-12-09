import {
  FREE_DELIVERY_THRESHOLD,
  RUSH_UPGRADE_FEE,
  STANDARD_DELIVERY_FEE,
} from "@/lib/checkout-delivery";
import { site } from "@/lib/site";

/**
 * Hyper-local SEO strategy: win neighborhood + high-intent modifiers
 * instead of broad national "flower delivery" head terms.
 */

export type SeoPhase = 1 | 2;

export type PriorityNeighborhood = {
  city: "nyc" | "la";
  phase: SeoPhase;
  name: string;
  /** Existing app path when live; null if expansion / out of City of LA. */
  path: string | null;
  note: string;
};

export const priorityNeighborhoods: PriorityNeighborhood[] = [
  // NYC Phase 1
  {
    city: "nyc",
    phase: 1,
    name: "Midtown Manhattan",
    path: "/nyc/manhattan/midtown",
    note: "Corporate assistants, hotels, timed lobbies.",
  },
  {
    city: "nyc",
    phase: 1,
    name: "Upper East Side",
    path: "/nyc/manhattan/upper-east-side",
    note: "Doorman buildings and $100+ gift buyers.",
  },
  {
    city: "nyc",
    phase: 1,
    name: "SoHo",
    path: "/nyc/manhattan/soho",
    note: "Lofts, boutiques, last-minute dinner guests.",
  },
  {
    city: "nyc",
    phase: 1,
    name: "West Village",
    path: "/nyc/manhattan/west-village",
    note: "Townhouses and walk-up romance sends.",
  },
  {
    city: "nyc",
    phase: 1,
    name: "Financial District",
    path: "/nyc/manhattan/financial-district",
    note: "Office towers and after-work rush.",
  },
  // NYC Phase 2
  {
    city: "nyc",
    phase: 2,
    name: "Williamsburg",
    path: "/nyc/brooklyn/williamsburg",
    note: "Waterfront towers and weekend hosts.",
  },
  {
    city: "nyc",
    phase: 2,
    name: "DUMBO",
    path: "/nyc/brooklyn/dumbo",
    note: "Lofts and tech offices.",
  },
  {
    city: "nyc",
    phase: 2,
    name: "Astoria",
    path: "/nyc/queens/astoria",
    note: "Near Queens atelier — fast windows.",
  },
  {
    city: "nyc",
    phase: 2,
    name: "Long Island City",
    path: "/nyc/queens/long-island-city",
    note: "High-rises and package-room handoffs.",
  },
  // LA Phase 1 — City of Los Angeles only (honest coverage)
  {
    city: "la",
    phase: 1,
    name: "Brentwood",
    path: "/los-angeles/westside/brentwood",
    note: "City of LA Westside — luxury same-day handoffs.",
  },
  {
    city: "la",
    phase: 1,
    name: "Downtown LA (DTLA)",
    path: "/los-angeles/central/downtown",
    note: "Towers, hotels, loft desks.",
  },
  {
    city: "la",
    phase: 1,
    name: "Silver Lake",
    path: "/los-angeles/eastside/silver-lake",
    note: "Hillside houses and walk-ups.",
  },
  {
    city: "la",
    phase: 1,
    name: "Hollywood / Mid-Wilshire",
    path: "/los-angeles/central/hollywood",
    note: "City of LA — entertainment and residential.",
  },
  // LA expansion (not claimed as live City of LA delivery)
  {
    city: "la",
    phase: 2,
    name: "West Hollywood",
    path: null,
    note: "Adjacent city — partner expansion after City of LA proof.",
  },
  {
    city: "la",
    phase: 2,
    name: "Beverly Hills",
    path: null,
    note: "Outside City of LA — not claimed until a local partner covers it.",
  },
  {
    city: "la",
    phase: 2,
    name: "Santa Monica",
    path: null,
    note: "Outside City of LA — expansion zone only.",
  },
  {
    city: "la",
    phase: 2,
    name: "Culver City",
    path: null,
    note: "Outside City of LA — expansion zone only.",
  },
  {
    city: "la",
    phase: 2,
    name: "Pasadena",
    path: null,
    note: "Outside City of LA — expansion zone only.",
  },
];

/** Local FAQ answers for NYC neighborhood pages (pricing + cutoffs). */
export function nycNeighborhoodFaqs(neighborhoodName: string) {
  return [
    {
      question: `How much is flower delivery to ${neighborhoodName}?`,
      answer: `Petalswift charges a flat $${STANDARD_DELIVERY_FEE} for same-day hand delivery on orders under $${FREE_DELIVERY_THRESHOLD}. Orders $${FREE_DELIVERY_THRESHOLD}+ unlock FREE same-day hand delivery automatically. Need speed? 2-Hour Express / Evening Rush is +$${RUSH_UPGRADE_FEE}. No service, relay, or holiday surge fees.`,
    },
    {
      question: `What is the same-day cutoff for ${neighborhoodName}?`,
      answer: `Order by ${site.orderCutoff} for standard hand delivery by 7:00pm. Missed that window? Choose Express / Evening Rush until ${site.rushCutoff} for same-night delivery.`,
    },
    {
      question: `Do you deliver late evening flowers to ${neighborhoodName}?`,
      answer: `Choose 2-Hour Express / After-Hours Rush (available until ${site.rushCutoff}) for later same-day handoffs when capacity allows. Arrangements leave in water with a pre-delivery bouquet photo by SMS—never a dry overnight box.`,
    },
    {
      question: `Is free same-day flower delivery available in ${neighborhoodName}?`,
      answer: `Yes on carts of $${FREE_DELIVERY_THRESHOLD} or more. Under $${FREE_DELIVERY_THRESHOLD}, delivery is a simple flat $${STANDARD_DELIVERY_FEE}.`,
    },
    {
      question: `Can I order birthday or anniversary flowers for ${neighborhoodName} same day?`,
      answer: `Yes for New York City once orders open ${site.ordersStartDate}, when you order by ${site.orderCutoff}. Shop birthday, anniversary, and romance collections, then enter the ${neighborhoodName} ZIP before pay to confirm the window.`,
    },
  ] as const;
}

/** Honest LA neighborhood FAQs — not orderable until partner + checkout. */
export function laNeighborhoodFaqs(
  neighborhoodName: string,
  fee: number,
  sameDayWindow: string,
) {
  return [
    {
      question: `Does Petalswift deliver flowers to ${neighborhoodName}, Los Angeles?`,
      answer: `Not yet. ${neighborhoodName} is inside planned City of LA coverage. Checkout opens only after a verified local florist partner is live. Join the launch list at petalswift.com/contact, or order New York City delivery instead.`,
    },
    {
      question: `What will flower delivery to ${neighborhoodName} cost?`,
      answer: `Planned fee is $${fee} with a same-day window of ${sameDayWindow} when LA launches (planned cutoff 2:00pm PT). No relay or vague “service” fees. Exact fees publish before you pay.`,
    },
    {
      question: `Is there a same-day cutoff for ${neighborhoodName} today?`,
      answer: `No live LA cutoff yet. When the partner launches, same-day orders are planned through 2:00pm PT. NYC same-day is the orderable market now—order by ${site.orderCutoff}.`,
    },
    {
      question: "Do you deliver to Beverly Hills or Santa Monica?",
      answer:
        "Those cities are outside City of Los Angeles limits and are not in the planned launch coverage.",
    },
  ] as const;
}

export type LocalGuide = {
  slug: string;
  title: string;
  description: string;
  city: "nyc" | "la" | "both";
  kind: "hospital" | "hotel" | "fees" | "keyword";
  h1: string;
  lead: string;
  sections: { heading: string; body: string }[];
  faqs: { question: string; answer: string }[];
  relatedPaths: { href: string; label: string }[];
};

export const localGuides: LocalGuide[] = [
  {
    slug: "mount-sinai-hospital-flower-delivery-nyc",
    title: "How to Send Flowers to Mount Sinai Hospital NYC",
    description:
      "Room and ICU rules for Mount Sinai flower delivery in NYC—same-day options, desk handoffs, and Petalswift cutoffs.",
    city: "nyc",
    kind: "hospital",
    h1: "How to send flowers to Mount Sinai Hospital (NYC).",
    lead: "Families and assistants search this exact phrase before buying. Petalswift delivers same-day to Upper East Side hospital desks when building policy allows, with clear recipient + room notes.",
    sections: [
      {
        heading: "Confirm hospital gift rules first",
        body: "Mount Sinai campuses may limit flowers in ICU or certain units. Call the nurses’ station or gift policy line before ordering. If flowers are restricted, we can hold for home delivery or schedule after discharge.",
      },
      {
        heading: "What to put in the delivery notes",
        body: "Patient full name as registered, building or pavilion, floor/room if allowed, and a mobile number for the courier. Prefer Classic or Signature sizes that fit bedside tables—avoid oversized Grand designs for shared rooms.",
      },
      {
        heading: "Same-day timing",
        body: `${site.officialLine} For UES hospital desks, order earlier in the day when possible so security and volunteer desks can accept the handoff.`,
      },
      {
        heading: "Pricing without surprise fees",
        body: `Delivery is $${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD}, FREE at $${FREE_DELIVERY_THRESHOLD}+, Express +$${RUSH_UPGRADE_FEE}. Never a relay or “service” fee at checkout.`,
      },
    ],
    faqs: [
      {
        question: "Can I send flowers to Mount Sinai ICU?",
        answer:
          "Often no—ICU and some units ban fresh flowers. Confirm with the unit before ordering. We can redirect to a home address the same day when capacity allows.",
      },
      {
        question: "How fast can Petalswift deliver to Mount Sinai?",
        answer: `Standard same-day by ${site.orderCutoff}; Express / Evening Rush until ${site.rushCutoff}.`,
      },
    ],
    relatedPaths: [
      { href: "/nyc/manhattan/upper-east-side", label: "Upper East Side delivery" },
      { href: "/delivery", label: "Delivery & pricing" },
      { href: "/corporate", label: "Corporate & timed sends" },
    ],
  },
  {
    slug: "cedars-sinai-flower-delivery-los-angeles",
    title: "Sending Flowers to Cedars-Sinai Los Angeles",
    description:
      "Cedars-Sinai flower delivery tips for City of Los Angeles—desk rules, same-day cutoffs, and honest coverage notes.",
    city: "la",
    kind: "hospital",
    h1: "Sending flowers to Cedars-Sinai (Los Angeles).",
    lead: "Cedars-Sinai sits next to West Hollywood—Petalswift same-day LA sends require a City of Los Angeles florist partner. We publish honest coverage: Beverly Hills and West Hollywood are expansion zones until a partner is live.",
    sections: [
      {
        heading: "Confirm unit policy",
        body: "Many hospital units restrict flowers. Call the information desk before you order. If the unit declines, we can schedule home delivery in a City of LA ZIP instead.",
      },
      {
        heading: "Coverage honesty",
        body: `${site.marketStatus.losAngeles} Adjacent cities (Beverly Hills, West Hollywood, Santa Monica) are not claimed as live delivery until a local partner covers them.`,
      },
      {
        heading: "What works for hospital desks",
        body: "Compact Classic or Signature arrangements, clear patient name, and a callback number. Avoid lilies if fragrance-sensitive wards request it.",
      },
    ],
    faqs: [
      {
        question: "Does Petalswift deliver to Cedars-Sinai today?",
        answer:
          "Same-day LA delivery depends on an active City of Los Angeles florist partner and hospital acceptance. Call (917) 460-5550 to confirm the day’s capacity.",
      },
    ],
    relatedPaths: [
      { href: "/los-angeles/westside/brentwood", label: "Brentwood delivery" },
      { href: "/los-angeles", label: "Los Angeles coverage" },
      { href: "/delivery", label: "Delivery & pricing" },
    ],
  },
  {
    slug: "beverly-hills-hotel-flower-delivery",
    title: "Sending Flowers to Beverly Hills Hotels",
    description:
      "Hotel desk flower delivery tips for Beverly Hills—honest Petalswift coverage notes and City of LA alternatives.",
    city: "la",
    kind: "hotel",
    h1: "Sending flowers to Beverly Hills hotels.",
    lead: "Assistants search this phrase constantly. Petalswift does not claim Beverly Hills same-day delivery until a local partner is live—here is how to plan hotel desk handoffs and nearby City of LA options.",
    sections: [
      {
        heading: "Hotel desk essentials",
        body: "Guest full name as registered, arrival date, hotel name, and “hold at front desk” in notes. Compact vase arrangements travel better than oversized centerpieces for lobby holds.",
      },
      {
        heading: "Coverage today",
        body: "Beverly Hills is outside the City of Los Angeles boundary we currently serve. For live City of LA handoffs, use Brentwood, Westwood, or Downtown LA pages—or call us to confirm partner expansion.",
      },
      {
        heading: "When Beverly Hills goes live",
        body: "Founding LA partners will unlock adjacent luxury ZIPs. Until then we refuse to bait-and-switch with fake-local pages.",
      },
    ],
    faqs: [
      {
        question: "Can Petalswift deliver same-day to the Beverly Hills Hotel?",
        answer:
          "Not as a claimed City of LA route yet. Call (917) 460-5550 for partner status; otherwise choose a City of LA address or schedule once coverage expands.",
      },
    ],
    relatedPaths: [
      { href: "/los-angeles/westside/brentwood", label: "Brentwood (City of LA)" },
      { href: "/los-angeles/central/downtown", label: "Downtown LA hotels" },
      { href: "/local-seo", label: "Hyper-local SEO priorities" },
    ],
  },
  {
    slug: "nyc-flower-delivery-fees-compared",
    title: "NYC Flower Delivery Fees Compared: Hidden Service Charges vs $15 Flat",
    description:
      "Why wire-service “service” and relay fees cost $15–$30 extra—and how Petalswift’s $15 / free $100+ model stays transparent.",
    city: "nyc",
    kind: "fees",
    h1: "NYC flower delivery fees compared.",
    lead: "Wire networks often look cheap on product cards, then add vague service or relay charges on the final screen. Petalswift publishes delivery before you pay.",
    sections: [
      {
        heading: "The $30 surprise",
        body: "Traditional flower networks commonly add $15–$30 in handling or relay fees after you pick a bouquet. Holiday surges can stack on top. Shoppers only notice at checkout.",
      },
      {
        heading: "Petalswift’s published model",
        body: `Under $${FREE_DELIVERY_THRESHOLD}: flat $${STANDARD_DELIVERY_FEE} Standard Same-Day Hand Delivery. $${FREE_DELIVERY_THRESHOLD}+: FREE same-day. Express / Evening Rush +$${RUSH_UPGRADE_FEE}. Tax is shown before pay. Zero relay or “service” lines.`,
      },
      {
        heading: "Who this helps",
        body: "Corporate assistants ordering Midtown lobbies, UES doorman gifts, and last-minute dinner parties in SoHo / West Village—buyers who hate bait-and-switch pricing.",
      },
      {
        heading: "How to verify before you buy",
        body: "Open /cart with a sample bouquet, watch the shipping step auto-select Free at $100+, and read the trust line under place order. Compare that to a wire-service final screen.",
      },
    ],
    faqs: [
      {
        question: "Does Petalswift charge relay fees?",
        answer:
          "Never. The price you see is all-in aside from standard local sales tax.",
      },
      {
        question: "Is delivery really free at $100?",
        answer: `Yes—Free Same-Day Hand Delivery auto-selects on orders $${FREE_DELIVERY_THRESHOLD}+.`,
      },
    ],
    relatedPaths: [
      { href: "/delivery", label: "Delivery & pricing" },
      { href: "/faq", label: "FAQ" },
      { href: "/nyc-edge", label: "NYC edge vs wire services" },
    ],
  },
];

export function getLocalGuide(slug: string) {
  return localGuides.find((g) => g.slug === slug);
}

/** HTML snippet shops embed — links back to their Petalswift shop or neighborhood page. */
export function partnerBadgeSnippet(opts: {
  shopName: string;
  href: string;
}) {
  const safeHref = opts.href.startsWith("http")
    ? opts.href
    : `${site.url}${opts.href.startsWith("/") ? "" : "/"}${opts.href}`;
  return `<!-- Petalswift Official Same-Day Partner badge -->
<a href="${safeHref}" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;padding:12px 16px;border:1px solid #d5d0c8;background:#f7f4ef;color:#1a1a1a;text-decoration:none;font-family:Georgia,serif;font-size:14px;line-height:1.35;">
  <span style="display:inline-block;width:10px;height:10px;border-radius:999px;background:#2f6b4f;"></span>
  <span><strong>Official Petalswift Same-Day Partner</strong><br /><span style="font-size:12px;opacity:.8;">${opts.shopName} · Fresh local hand delivery</span></span>
</a>`;
}
