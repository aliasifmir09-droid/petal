/**
 * Checkout shipping step — single source of truth for labels, fees, and FAQs.
 * Must match site.opsTruth (NYC only until LA partner + checkout are live).
 * Petalswift is custom Next.js (not Shopify/Woo); wire these into /cart.
 */

import { site } from "@/lib/site";

export const FREE_DELIVERY_THRESHOLD = 100;
export const STANDARD_DELIVERY_FEE = 15;
export const RUSH_UPGRADE_FEE = 20;

/** Standard same-day order-by time (NYC — only orderable market). */
export const STANDARD_CUTOFF = site.opsTruth.cutoff;
/** @deprecated Use STANDARD_CUTOFF — kept for older imports. */
export const STANDARD_CUTOFF_LOCAL = STANDARD_CUTOFF;
/** Standard same-day deliver-by. */
export const STANDARD_DELIVER_BY = site.opsTruth.deliverBy;
/** Express / evening rush order-by. */
export const RUSH_CUTOFF = site.opsTruth.expressUntil;
/** @deprecated Use RUSH_CUTOFF — kept for older imports. */
export const RUSH_CUTOFF_LOCAL = RUSH_CUTOFF;

export const CHECKOUT_TRUST_LINE =
  '100% Transparent Pricing: Never any surprise "service," "relay," or holiday surge fees. You’ll receive a photo of your exact arrangement by text before it leaves the flower shop. NYC five-borough delivery only until Los Angeles has a verified partner.';

export type DeliveryOptionId = "standard" | "free" | "rush";

export type DeliveryOption = {
  id: DeliveryOptionId;
  title: string;
  description: string;
  /** Amount charged for this selection. */
  price: number;
  /** Shown next to the title (e.g. $15.00 or FREE). */
  priceLabel: string;
  available: boolean;
  /** Auto-selected when cart qualifies. */
  autoSelected?: boolean;
};

export function qualifiesForFreeDelivery(subtotal: number) {
  return subtotal >= FREE_DELIVERY_THRESHOLD;
}

/** Rush total: $35 under $100, or $20 when free delivery is unlocked. */
export function rushDeliveryPrice(subtotal: number) {
  return qualifiesForFreeDelivery(subtotal)
    ? RUSH_UPGRADE_FEE
    : STANDARD_DELIVERY_FEE + RUSH_UPGRADE_FEE;
}

export function getCheckoutDeliveryOptions(subtotal: number): DeliveryOption[] {
  const free = qualifiesForFreeDelivery(subtotal);

  return [
    {
      id: "standard",
      title: "Standard Same-Day Hand Delivery — $15.00",
      description: `Order by ${STANDARD_CUTOFF} for guaranteed NYC hand delivery by ${STANDARD_DELIVER_BY}. Includes pre-delivery bouquet photo via SMS.`,
      price: STANDARD_DELIVERY_FEE,
      priceLabel: "$15.00",
      available: !free,
      autoSelected: !free,
    },
    {
      id: "free",
      title: "Free Same-Day Hand Delivery — $0.00 (FREE)",
      description: `Unlocked automatically on NYC orders $100+. Order by ${STANDARD_CUTOFF} for hand delivery by ${STANDARD_DELIVER_BY}. Includes pre-delivery bouquet photo via SMS.`,
      price: 0,
      priceLabel: "$0.00 (FREE)",
      available: free,
      autoSelected: free,
    },
    {
      id: "rush",
      title:
        "2-Hour Express / After-Hours Rush Delivery — +$20.00 (Total $35 under $100, or $20 on orders $100+)",
      description: `Priority 2-hour courier dispatch or late-evening NYC delivery for orders placed up to ${RUSH_CUTOFF}.`,
      price: rushDeliveryPrice(subtotal),
      priceLabel: free ? "+$20.00" : "$35.00",
      available: true,
      autoSelected: false,
    },
  ];
}

export function defaultDeliveryOptionId(subtotal: number): DeliveryOptionId {
  return qualifiesForFreeDelivery(subtotal) ? "free" : "standard";
}

export function deliveryOptionById(
  subtotal: number,
  id: DeliveryOptionId,
): DeliveryOption {
  const options = getCheckoutDeliveryOptions(subtotal);
  const found = options.find((o) => o.id === id && o.available);
  if (found) return found;
  return options.find((o) => o.autoSelected) ?? options[0];
}

/** Exact FAQ copy for /faq and /delivery. */
export const deliveryPricingFaqs = [
  {
    question: "How much does same-day delivery cost?",
    answer:
      "In New York City we offer FREE same-day hand delivery on all orders of $100 or more. For orders under $100, we charge a simple flat $15 delivery fee. Need flowers fast or after work? Upgrade to our 2-Hour Express / Evening Rush window (available until 6:30pm ET) for an additional $20. Los Angeles is not orderable yet.",
  },
  {
    question: 'Do you charge extra "service" or "relay" fees at checkout?',
    answer:
      "Never. Unlike traditional flower networks that add $15–$30 in hidden handling or relay charges on the final checkout screen, the price you see on Petalswift is all-in (plus standard local sales tax).",
  },
  {
    question: "What is your cutoff time for same-day delivery?",
    answer:
      "For New York City, place your order by 2:00pm ET for standard same-day delivery by 7:00pm. If you miss the 2:00pm ET cutoff, select our Express / Evening Rush option up to 6:30pm ET for same-night delivery. Los Angeles has no live cutoff until a partner and checkout are ready.",
  },
  {
    question: "How are my flowers delivered?",
    answer:
      "Every NYC Petalswift order is freshly arranged in water from our Jackson Heights atelier or a partner shop under Petalswift recipes—never shipped overnight in a dry cardboard box. Before your bouquet leaves the shop, we text you a photo of the finished arrangement, and our courier hands it directly to your recipient or building concierge.",
  },
] as const;

/** Florist payout rules for /sell. */
export const floristPayoutRules = {
  title: "Simple, Transparent Florist Payouts",
  points: [
    "You keep 75%–80% of the arrangement price on every order—with zero monthly fees or listing charges.",
    "When a customer selects Standard Delivery, the $15 delivery fee is routed directly to cover courier/driver dispatch.",
    "On $100+ Free Delivery orders, Petalswift subsidizes the standard delivery cost out of our platform fee so your arrangement payout is never reduced.",
  ],
} as const;
