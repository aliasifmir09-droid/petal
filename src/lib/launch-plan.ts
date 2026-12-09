import { site } from "@/lib/site";

/**
 * Petalswift May 1, 2027 launch + ranking plan.
 * Volumes are industry public estimates (global/US florist keywords).
 * Local NYC/LA targets are conservative goals for a new domain.
 */

export type KeywordTarget = {
  keyword: string
  market: "global" | "nyc" | "la" | "us-seasonal"
  /** Approximate monthly searches from public florist keyword reports */
  monthlySearches: number
  /** Launch-week ranking goal (Google organic) */
  may1RankGoal: string
  primaryUrl: string
}

export type Milestone = {
  id: string
  month: string
  endDate: string
  title: string
  focus: string
  kpis: { label: string; target: string }[]
}

export type OrderTarget = {
  window: string
  orders: string
  organicShare: string
  notes: string
}

export const launch = {
  brand: site.name,
  domain: site.url,
  ordersOpen: site.ordersStartDate,
  ordersOpenIso: site.ordersStartIso,
  mothersDay: site.mothersDayDate,
  rankingWindow: "Dec 6, 2026 → May 1, 2027",
  /** Locked plan date — avoid runtime `new Date()` in static pages. */
  planLockIso: "2026-12-06",
  daysUntilOrders: 146,
} as const

/** Public demand anchors used to size ranking goals. */
export const demandAnchors = [
  {
    keyword: "same day flower delivery",
    monthlySearches: 74000,
    note: "Global intent term — too competitive for page 1 at launch; feed long-tail pages.",
  },
  {
    keyword: "mothers day flowers",
    monthlySearches: 74000,
    note: "Seasonal US spike into early May — primary launch commercial season.",
  },
  {
    keyword: "flower delivery",
    monthlySearches: 673000,
    note: "Head term — brand + local variants only until domain authority grows.",
  },
  {
    keyword: "same day flower delivery near me",
    monthlySearches: 2400,
    note: "Local/near-me intent — win via GBP + neighborhood pages.",
  },
] as const

export const keywordTargets: KeywordTarget[] = [
  {
    keyword: "same day flower delivery NYC",
    market: "nyc",
    monthlySearches: 1900,
    may1RankGoal: "Top 20",
    primaryUrl: "/same-day-flower-delivery-nyc",
  },
  {
    keyword: "flower delivery NYC",
    market: "nyc",
    monthlySearches: 4400,
    may1RankGoal: "Top 30",
    primaryUrl: "/flower-delivery-nyc",
  },
  {
    keyword: "Christmas flower delivery NYC",
    market: "us-seasonal",
    monthlySearches: 2400,
    may1RankGoal: "Top 20",
    primaryUrl: "/christmas",
  },
  {
    keyword: "Harlem flower delivery",
    market: "nyc",
    monthlySearches: 480,
    may1RankGoal: "Top 10",
    primaryUrl: "/flower-delivery-harlem-nyc",
  },
  {
    keyword: "Mother’s Day flower delivery NYC",
    market: "us-seasonal",
    monthlySearches: 1600,
    may1RankGoal: "Top 10",
    primaryUrl: "/mothers-day",
  },
  {
    keyword: "same day flower delivery Los Angeles",
    market: "la",
    monthlySearches: 1300,
    may1RankGoal: "Top 20",
    primaryUrl: "/same-day-flower-delivery-los-angeles",
  },
  {
    keyword: "flower delivery Brooklyn",
    market: "nyc",
    monthlySearches: 720,
    may1RankGoal: "Top 10",
    primaryUrl: "/flower-delivery-brooklyn-ny",
  },
  {
    keyword: "flower delivery Manhattan",
    market: "nyc",
    monthlySearches: 880,
    may1RankGoal: "Top 10",
    primaryUrl: "/nyc/manhattan",
  },
  {
    keyword: "Queens florist",
    market: "nyc",
    monthlySearches: 480,
    may1RankGoal: "Top 5",
    primaryUrl: "/florist-queens-ny",
  },
  {
    keyword: "flower bouquet delivery NYC",
    market: "nyc",
    monthlySearches: 590,
    may1RankGoal: "Top 10",
    primaryUrl: "/flower-bouquets",
  },
  {
    keyword: "rose bouquets NYC",
    market: "nyc",
    monthlySearches: 320,
    may1RankGoal: "Top 10",
    primaryUrl: "/rose-bouquet",
  },
  {
    keyword: "birthday flower bouquet NYC",
    market: "nyc",
    monthlySearches: 260,
    may1RankGoal: "Top 10",
    primaryUrl: "/birthday-flower-bouquet",
  },
  {
    keyword: "luxury bouquets NYC",
    market: "nyc",
    monthlySearches: 210,
    may1RankGoal: "Top 10",
    primaryUrl: "/luxury-bouquets-nyc",
  },
  {
    keyword: "flower arrangements NYC",
    market: "nyc",
    monthlySearches: 480,
    may1RankGoal: "Top 20",
    primaryUrl: "/arrangements",
  },
]

export const milestones: Milestone[] = [
  {
    id: "dec-2026",
    month: "Dec 2026",
    endDate: "2026-12-31",
    title: "Index & facts lock",
    focus:
      "Lock May 1, 2027 order date sitewide. Submit sitemap. Claim Google Business Profile. GA4 + Search Console live.",
    kpis: [
      { label: "Indexed URLs (GSC)", target: "150+" },
      { label: "Organic sessions / mo", target: "50–150" },
      { label: "Keywords in top 100", target: "25+" },
      { label: "Core Web Vitals", target: "All green" },
    ],
  },
  {
    id: "jan-2027",
    month: "Jan 2027",
    endDate: "2027-01-31",
    title: "Long-tail coverage",
    focus:
      "Ship neighborhood + bouquet guides. Build 20 local citations. Start weekly blog cadence.",
    kpis: [
      { label: "Indexed URLs", target: "250+" },
      { label: "Organic sessions / mo", target: "200–400" },
      { label: "Keywords in top 50", target: "40+" },
      { label: "Referring domains", target: "15+" },
    ],
  },
  {
    id: "feb-2027",
    month: "Feb 2027",
    endDate: "2027-02-28",
    title: "Local pack push",
    focus:
      "GBP posts weekly. Photo proof of studio/ops. Valentine leftover content → Mother’s Day drafts.",
    kpis: [
      { label: "Organic sessions / mo", target: "500–900" },
      { label: "Local pack appearances", target: "8+ ZIPs" },
      { label: "Keywords in top 20", target: "25+" },
      { label: "Click-through rate (brand+local)", target: "≥3%" },
    ],
  },
  {
    id: "mar-2027",
    month: "Mar 2027",
    endDate: "2027-03-31",
    title: "Mid-tail page 2",
    focus:
      "Internal-link clusters for NYC/LA. Press kit outreach. Seller marketplace depth.",
    kpis: [
      { label: "Organic sessions / mo", target: "1,200–2,000" },
      { label: "Keywords in top 10", target: "15+" },
      { label: "Referring domains", target: "40+" },
      { label: "Product pages with schema", target: "100%" },
    ],
  },
  {
    id: "apr-2027",
    month: "Apr 2027",
    endDate: "2027-04-30",
    title: "Mother’s Day ramp",
    focus:
      "Mother’s Day hub live. Ads ready as backup. Checkout stress test. Email waitlist warm-up.",
    kpis: [
      { label: "Organic sessions / mo", target: "2,500–4,000" },
      { label: "Mother’s Day NYC rank", target: "Top 10" },
      { label: "Waitlist / inquiry emails", target: "300+" },
      { label: "Checkout success rate (test)", target: "≥98%" },
    ],
  },
  {
    id: "may-2027",
    month: "May 2027",
    endDate: "2027-05-09",
    title: "Orders open",
    focus:
      "May 1 orders live. Same-day ops for Mother’s Day May 9. Capture first reviews.",
    kpis: [
      { label: "Orders May 1–9", target: "40–80" },
      { label: "Organic share of orders", target: "35–50%" },
      { label: "Verified reviews published", target: "10+" },
      { label: "Same-day on-time rate", target: "≥95%" },
    ],
  },
]

export const orderTargets: OrderTarget[] = [
  {
    window: "May 1–9, 2027 (Mother’s Day week)",
    orders: "40–80",
    organicShare: "35–50%",
    notes: "Primary commercial proof window. Paid search only if organic is short.",
  },
  {
    window: "May 1–31, 2027 (first 30 days)",
    orders: "120–200",
    organicShare: "40–55%",
    notes: "Includes post–Mother’s Day birthday/anniversary demand.",
  },
  {
    window: "Jun–Aug 2027 (steady state)",
    orders: "80–140 / mo",
    organicShare: "50–65%",
    notes: "Neighborhood long-tail should carry most unpaid volume.",
  },
]

export const opsChecklist = [
  {
    item: "Google Search Console property + sitemap submitted",
    owner: "Web",
    due: "Dec 2026",
  },
  {
    item: "GA4 (NEXT_PUBLIC_GA_MEASUREMENT_ID) live on production",
    owner: "Web",
    due: "Dec 2026",
  },
  {
    item: "Google Business Profile claimed — follow /google-business checklist (Jackson Heights NAP)",
    owner: "Ops",
    due: "Dec 2026",
  },
  {
    item: "NYC + LA city entity pages reviewed (hospitals, campuses, cutoffs)",
    owner: "Web",
    due: "Dec 2026",
  },
  {
    item: "Official ops line locked sitewide (May 1, 2027 · NYC 2:00pm ET / Express 6:30pm ET) — see /readiness",
    owner: "Web",
    due: "Dec 2026",
  },
  {
    item: "Sign Los Angeles local florist partner before claiming LA same-day at scale",
    owner: "Ops",
    due: "Mar 2027",
  },
  {
    item: "White-glove: pre-build + magic-invite first 20 NYC florists (0% on first 10 orders)",
    owner: "Ops",
    due: "Feb 2027",
  },
  {
    item: "Enforce pre-delivery photo gate + SMS; After-Work Rush partners to 6:30pm ET",
    owner: "Ops",
    due: "Apr 2027",
  },
  {
    item: "All-in NYC tier pricing live at checkout (zero service/relay fees; no holiday surge)",
    owner: "Web",
    due: "Apr 2027",
  },
  {
    item: "Instagram + Facebook live; fill site.sameAs",
    owner: "Brand",
    due: "Mar 2027",
  },
  {
    item: "DNS: SPF + DMARC for petalswift.com (email deliverability / SEOptimer)",
    owner: "Ops",
    due: "Jan 2027",
  },
  {
    item: "Link building: 20 local citations + 5 editorial/press mentions (SEOptimer high priority)",
    owner: "Brand",
    due: "Mar 2027",
  },
  {
    item: "Set NEXT_PUBLIC_GA_MEASUREMENT_ID (and optional FB pixel) in Vercel production",
    owner: "Web",
    due: "Dec 2026",
  },
  {
    item: "Mother’s Day 2027 collection + ads creatives ready",
    owner: "Merch",
    due: "Apr 15, 2027",
  },
  {
    item: "Payment + same-day courier run-through in NYC (LA only after partner)",
    owner: "Ops",
    due: "Apr 20, 2027",
  },
  {
    item: "First 10 verified delivery reviews published (no fabricated reviews)",
    owner: "Ops",
    due: "May 15, 2027",
  },
] as const

export function currentMilestoneId(asOfIso: string = launch.planLockIso) {
  for (const m of milestones) {
    if (asOfIso <= m.endDate) return m.id
  }
  return milestones[milestones.length - 1].id
}
