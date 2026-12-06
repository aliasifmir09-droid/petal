import {
  PLATFORM_COMMISSION_PERCENT,
  type SellerShop,
  type SellerStatus,
} from "@/lib/sellers";

/** First-wave white-glove capacity. */
export const FOUNDING_PARTNER_SLOTS = 20;

/** 0% platform fee on the first N completed marketplace orders. */
export const FOUNDING_FREE_ORDER_CREDITS = 10;

export type PayoutMethod = "paypal" | "bank" | "unset";

export type FoundingInvite = {
  /** Opaque magic-link token — never put email in the URL. */
  token: string;
  slot: number;
  /** Pre-built from public site / Instagram before outreach. */
  shopName: string;
  ownerName: string;
  email: string;
  phone: string;
  borough: string;
  neighborhood: string;
  addressLine: string;
  hours: string;
  blurb: string;
  specialties: string[];
  sameDay: boolean;
  image: string;
  imageAlt: string;
  /** Suggested delivery ZIPs the florist confirms on claim. */
  suggestedZips: string[];
  /** Where ops pulled the draft profile from. */
  sourcedFrom: string;
  freeOrderCredits: number;
};

/**
 * Pre-built founding invites.
 * Slots 1–2 match live partner shops (re-claim / payout connect).
 * Slots 3+ are ops draft templates — emails use .example and stay noindex.
 * Ops send: https://www.petalswift.com/sell/invite/{token}
 */
export const foundingInvites: FoundingInvite[] = [
  {
    token: "ps-wg-greenpoint-stem",
    slot: 1,
    shopName: "Greenpoint Stem Co.",
    ownerName: "Maya Ortiz",
    email: "maya@greenpointstem.example",
    phone: "+1-718-555-0142",
    borough: "brooklyn",
    neighborhood: "Greenpoint",
    addressLine: "Greenpoint, Brooklyn, NY",
    hours: "Tue–Sun 9:00am–6:00pm ET",
    blurb:
      "Garden-forward hand-ties and vase arrangements with wild texture—ideal for brownstones and host gifts.",
    specialties: ["Garden style", "Lily-free", "Weekend host gifts"],
    sameDay: true,
    image:
      "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Garden-style bouquet from Greenpoint Stem Co.",
    suggestedZips: ["11222", "11211", "11249", "11205"],
    sourcedFrom: "Live marketplace partner · payout connect via magic link",
    freeOrderCredits: FOUNDING_FREE_ORDER_CREDITS,
  },
  {
    token: "ps-wg-chelsea-cut",
    slot: 2,
    shopName: "Chelsea Cut Flowers",
    ownerName: "James Park",
    email: "james@chelseacut.example",
    phone: "+1-212-555-0198",
    borough: "manhattan",
    neighborhood: "Chelsea",
    addressLine: "Chelsea, Manhattan, NY",
    hours: "Mon–Sat 8:00am–7:00pm ET",
    blurb:
      "Architectural whites and corporate lobby florals with timed Midtown and hotel handoffs.",
    specialties: ["Corporate", "Hotel arrivals", "White architectural"],
    sameDay: true,
    image:
      "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Architectural white arrangement from Chelsea Cut Flowers",
    suggestedZips: ["10001", "10011", "10018", "10036"],
    sourcedFrom: "Live marketplace partner · payout connect via magic link",
    freeOrderCredits: FOUNDING_FREE_ORDER_CREDITS,
  },
  {
    token: "ps-wg-astoria-petal",
    slot: 3,
    shopName: "Astoria Petal Room",
    ownerName: "Elena Papadopoulos",
    email: "elena@astoriapetals.example",
    phone: "+1-718-555-0166",
    borough: "queens",
    neighborhood: "Astoria",
    addressLine: "Astoria, Queens, NY",
    hours: "Wed–Sun 10:00am–6:00pm ET",
    blurb:
      "Bright seasonal wraps and lily-free sympathy pieces for Astoria apartments and LIC handoffs.",
    specialties: ["Same-day Queens", "Sympathy", "Birthday wraps"],
    sameDay: true,
    image:
      "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Bright seasonal wrap from Astoria Petal Room",
    suggestedZips: ["11102", "11103", "11105", "11106", "11101"],
    sourcedFrom: "Instagram highlights + Queens directory listing",
    freeOrderCredits: FOUNDING_FREE_ORDER_CREDITS,
  },
  {
    token: "ps-wg-park-slope-stem",
    slot: 4,
    shopName: "Park Slope Stem & Stone",
    ownerName: "Priya Shah",
    email: "priya@parkslopeStem.example",
    phone: "+1-718-555-0177",
    borough: "brooklyn",
    neighborhood: "Park Slope",
    addressLine: "Park Slope, Brooklyn, NY",
    hours: "Tue–Sat 9:00am–5:30pm ET",
    blurb:
      "Stoop-ready bouquets and low centerpieces for Park Slope dinners and baby welcomes.",
    specialties: ["Host gifts", "Baby congratulations", "Sustainable wraps"],
    sameDay: true,
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Park Slope stoop bouquet",
    suggestedZips: ["11215", "11217", "11238", "11225"],
    sourcedFrom: "Public website shop page + Instagram grid",
    freeOrderCredits: FOUNDING_FREE_ORDER_CREDITS,
  },
  {
    token: "ps-wg-ues-atelier",
    slot: 5,
    shopName: "Upper East Blooms",
    ownerName: "Claire Whitman",
    email: "claire@uesblooms.example",
    phone: "+1-212-555-0133",
    borough: "manhattan",
    neighborhood: "Upper East Side",
    addressLine: "Upper East Side, Manhattan, NY",
    hours: "Mon–Fri 8:30am–6:00pm ET · Sat 9:00am–3:00pm ET",
    blurb:
      "Doorman-building classics and soft pastel Signature arrangements for UES residences and clinics.",
    specialties: ["Doorman handoffs", "Get well", "Pastel Signature"],
    sameDay: true,
    image:
      "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Soft pastel Signature arrangement",
    suggestedZips: ["10021", "10028", "10075", "10128"],
    sourcedFrom: "Instagram + hospital gift desk referral list",
    freeOrderCredits: FOUNDING_FREE_ORDER_CREDITS,
  },
  {
    token: "ps-wg-williamsburg-cut",
    slot: 6,
    shopName: "Williamsburg Cut Co.",
    ownerName: "Noah Levine",
    email: "noah@wburgcut.example",
    phone: "+1-718-555-0188",
    borough: "brooklyn",
    neighborhood: "Williamsburg",
    addressLine: "Williamsburg, Brooklyn, NY",
    hours: "Daily 10:00am–7:00pm ET",
    blurb:
      "Modern color-blocked bouquets for lofts, galleries, and weekend hosts across North Brooklyn.",
    specialties: ["Modern color", "Gallery openings", "Same-day Brooklyn"],
    sameDay: true,
    image:
      "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern color-blocked bouquet",
    suggestedZips: ["11211", "11249", "11206", "11237"],
    sourcedFrom: "Public Shopify theme + Instagram Reels",
    freeOrderCredits: FOUNDING_FREE_ORDER_CREDITS,
  },
  {
    token: "ps-wg-riverdale-house",
    slot: 7,
    shopName: "Riverdale House Flowers",
    ownerName: "Diana Kwon",
    email: "diana@riverdalehouse.example",
    phone: "+1-718-555-0121",
    borough: "bronx",
    neighborhood: "Riverdale",
    addressLine: "Riverdale, Bronx, NY",
    hours: "Thu–Mon 9:00am–5:00pm ET",
    blurb:
      "Home-scale arrangements and sympathy pieces for Riverdale residences and Fordham-area gifts.",
    specialties: ["Sympathy", "Family homes", "Bronx same-day"],
    sameDay: true,
    image:
      "https://images.unsplash.com/photo-1496060169240-601a1215836d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Home-scale Riverdale arrangement",
    suggestedZips: ["10463", "10471", "10468"],
    sourcedFrom: "Neighborhood Facebook shop + website contact page",
    freeOrderCredits: FOUNDING_FREE_ORDER_CREDITS,
  },
  {
    token: "ps-wg-st-george-stem",
    slot: 8,
    shopName: "St. George Stem Studio",
    ownerName: "Marcus Bell",
    email: "marcus@stgeorgestem.example",
    phone: "+1-718-555-0190",
    borough: "staten-island",
    neighborhood: "St. George",
    addressLine: "St. George, Staten Island, NY",
    hours: "Tue–Sat 9:00am–5:00pm ET",
    blurb:
      "Ferry-corridor same-day bouquets and celebration pieces for St. George and nearby SI homes.",
    specialties: ["Staten Island same-day", "Celebrations", "Ferry handoffs"],
    sameDay: true,
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Staten Island celebration bouquet",
    suggestedZips: ["10301", "10304", "10305", "10310"],
    sourcedFrom: "Public Google photos + Instagram",
    freeOrderCredits: FOUNDING_FREE_ORDER_CREDITS,
  },
];

export function getFoundingInvite(token: string) {
  return foundingInvites.find((i) => i.token === token);
}

export function foundingSlotsRemaining() {
  return Math.max(0, FOUNDING_PARTNER_SLOTS - foundingInvites.length);
}

export function inviteToShopDraft(
  invite: FoundingInvite,
  overrides: {
    status?: SellerStatus;
    deliveryZips?: string[];
    payoutMethod?: PayoutMethod;
    payoutHandle?: string;
  } = {},
): SellerShop & {
  foundingPartner: true;
  featured: true;
  freeOrderCredits: number;
  deliveryZips: string[];
  hours: string;
  payoutMethod: PayoutMethod;
  payoutHandle: string;
} {
  return {
    slug: invite.token.replace(/^ps-wg-/, ""),
    name: invite.shopName,
    ownerName: invite.ownerName,
    email: invite.email,
    phone: invite.phone,
    borough: invite.borough,
    neighborhood: invite.neighborhood,
    addressLine: invite.addressLine,
    blurb: invite.blurb,
    specialties: invite.specialties,
    sameDay: invite.sameDay,
    status: overrides.status ?? "approved",
    commissionPercent: 0,
    joined: new Date().toISOString().slice(0, 10),
    image: invite.image,
    imageAlt: invite.imageAlt,
    foundingPartner: true,
    featured: true,
    freeOrderCredits: invite.freeOrderCredits,
    deliveryZips: overrides.deliveryZips ?? invite.suggestedZips,
    hours: invite.hours,
    payoutMethod: overrides.payoutMethod ?? "unset",
    payoutHandle: overrides.payoutHandle ?? "",
  };
}

export function foundingPerkCopy(credits = FOUNDING_FREE_ORDER_CREDITS) {
  return `0% commission on your first ${credits} completed marketplace orders, then ${PLATFORM_COMMISSION_PERCENT}%. Featured placement on your borough and neighborhood pages while founding credits remain.`;
}
