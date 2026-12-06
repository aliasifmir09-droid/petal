import { site } from "@/lib/site";

/**
 * NYC #1 differentiators vs national wire services and boxed-flower brands.
 * Customer-facing promises — enforce in seller portal + courier ops.
 */

export const nycEdge = {
  title: "Why Petalswift wins New York City",
  lead:
    "National wire services and boxed-flower brands frustrate NYC buyers with fake-local sites, surprise fees, wilted stems, and dry boxes. Petalswift fills those gaps with verified local transparency, all-in pricing, and late-day rush delivery.",
  pillars: [
    {
      slug: "pre-delivery-photo",
      title: "Guaranteed pre-delivery bouquet photo",
      problem:
        "Buyers hate spending $100+ without knowing what actually arrives—bait-and-switch is the #1 complaint against order-gatherer sites.",
      promise:
        "Every partner florist uploads a photo of the finished Classic, Signature, or Grand arrangement in the vendor portal before the courier leaves. We SMS that exact photo to the buyer on the way.",
      buyerSees: "SMS with the real bouquet photo before handoff",
      sellerMust: "Upload dispatch photo — required to release the order",
    },
    {
      slug: "all-in-pricing",
      title: "All-in transparent pricing — zero service fees",
      problem:
        "Carts jump $30–$40 at checkout from vague “service” or “relay” fees; Wirecutter called out holiday surge markups on major wire brands.",
      promise:
        "No relay or vague “service” fees. Each product shows bouquet price + flat borough delivery before pay. Queens all-in examples fold the $12 delivery into the tier floor. Arrangement prices do not get quiet holiday surges. Tax is shown before pay.",
      buyerSees: "Bouquet + flat borough fee before pay — never a surprise relay line",
      sellerMust: "No add-on “service” fees — platform fee stays on the partner side",
    },
    {
      slug: "after-work-rush",
      title: "After-Work Rush — until 6:30pm ET",
      problem:
        "Most NYC florists cut online same-day by 1–2pm. Dinner parties, apologies, and forgotten anniversaries happen after work.",
      promise: `Standard same-day still closes at ${site.orderCutoff}. After-Work Rush: order by ${site.rushCutoff} for 2-hour delivery when a late-open partner has evening capacity (Manhattan, Brooklyn, Queens first). Any rush add-on is a published line item—never a hidden service fee.`,
      buyerSees: `2-hour rush when capacity allows · order by ${site.rushCutoff}`,
      sellerMust: "Late-closing shops (open to 8–9pm) opt into rush capacity by evening",
    },
    {
      slug: "nyc-handoff",
      title: "NYC-smart doorman & walk-up handoffs",
      problem:
        "Boxed brands leave dry packages in lobbies or on freezing stoops—flowers cook or freeze before the recipient sees them.",
      promise:
        "Couriers log high-rise concierge handoffs or call walk-ups. Arrangements leave in water—freshly composed by a neighborhood florist minutes before arrival—never overnight in a dry cardboard box.",
      buyerSees: "In-water vase or water vial · concierge / call-on-arrival notes",
      sellerMust: "Compose in water; courier checklist: doorman code or recipient call",
    },
    {
      slug: "human-support",
      title: "Real human support — not chatbot walls",
      problem:
        "Reviewers slam automated bots that refuse refunds when flowers arrive damaged.",
      promise: `Text or call ${site.phoneDisplay} from your order confirmation. Humans answer during delivery hours. 100% Freshness Promise: we remake any subpar arrangement within three hours using a backup florist in the same borough when capacity allows.`,
      buyerSees: "SMS/phone to a person · 3-hour remake SLA",
      sellerMust: "Backup remake partners on call for peak evenings",
    },
  ],
} as const;

export type NycEdgePillar = (typeof nycEdge.pillars)[number];
