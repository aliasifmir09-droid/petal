import type { MarketLanding } from "@/lib/market-landings";
import { site } from "@/lib/site";

export const losAngeles = {
  name: "Los Angeles",
  region: "CA",
  path: "/los-angeles",
  orderCutoff: "2:00pm PT",
  christmasEveCutoff: "11:00am PT",
} as const;

export type LaArea = {
  slug: "central" | "eastside" | "westside" | "valley";
  name: string;
  headline: string;
  blurb: string;
  seoExtra: string;
  fee: number;
  sameDayWindow: string;
  nextDayWindow: string;
};

export type LaNeighborhood = {
  slug: string;
  name: string;
  areaSlug: LaArea["slug"];
  /** Wording inside the citywide delivery sentence. */
  listLabel: string;
  headline: string;
  blurb: string;
  tips: string[];
  landmarks: string[];
};

export const laAreas: LaArea[] = [
  {
    slug: "central",
    name: "Central Los Angeles",
    headline: "Planned central Los Angeles coverage — coming soon.",
    blurb:
      "Planned coverage: Downtown towers, Hollywood buildings, Koreatown residences, and Mid-Wilshire apartments inside the City of Los Angeles. Not orderable until a verified local partner is live.",
    seoExtra:
      "Central Los Angeles delivery is $16, with a same-day window of 4:00–8:00pm PT when LA launches (planned cutoff 2:00pm PT).",
    fee: 16,
    sameDayWindow: "4:00–8:00pm PT",
    nextDayWindow: "10:00am–6:00pm PT",
  },
  {
    slug: "eastside",
    name: "Eastside",
    headline: "Eastside Los Angeles — coming soon.",
    blurb:
      "Planned: Silver Lake, Echo Park, Los Feliz, and Highland Park—hillside houses and walk-ups with clear buzzer notes.",
    seoExtra:
      "Eastside delivery is $16. Same-day window 4:00–8:00pm PT. LA coming soon (planned cutoff 2:00pm PT).",
    fee: 16,
    sameDayWindow: "4:00–8:00pm PT",
    nextDayWindow: "10:00am–6:00pm PT",
  },
  {
    slug: "westside",
    name: "Westside",
    headline: "Coming soon — Westside Los Angeles florist delivery.",
    blurb:
      "Venice, Brentwood, and Westwood are inside the City of Los Angeles. Planned Westside coverage with building notes and a published fee—not orderable yet.",
    seoExtra:
      "Westside delivery is $18. Same-day window 5:00–9:00pm PT when ordered by 2:00pm PT.",
    fee: 18,
    sameDayWindow: "5:00–9:00pm PT",
    nextDayWindow: "10:00am–7:00pm PT",
  },
  {
    slug: "valley",
    name: "San Fernando Valley",
    headline: "Coming soon — flowers in the Los Angeles Valley neighborhoods.",
    blurb:
      "Sherman Oaks and Studio City are in the City of Los Angeles. Petalswift plans to deliver there with a Valley fee and a same-day window.",
    seoExtra:
      "Valley delivery is $18. Same-day window 5:00–9:00pm PT. LA coming soon (planned cutoff 2:00pm PT).",
    fee: 18,
    sameDayWindow: "5:00–9:00pm PT",
    nextDayWindow: "11:00am–6:00pm PT",
  },
];

export const laNeighborhoods: LaNeighborhood[] = [
  {
    slug: "downtown",
    name: "Downtown",
    areaSlug: "central",
    listLabel: "Downtown",
    headline: "Coming soon — Downtown Los Angeles flower delivery (DTLA).",
    blurb:
      "Lofts and hotel desks in Downtown Los Angeles—high-intent searches for no-hidden-fee same-day hand delivery. Name the front desk and the unit so the first handoff sticks. City of LA partner fulfillment only.",
    tips: [
      "Include the building name and suite.",
      "Order by 2:00pm PT for same-day Downtown delivery.",
      "Central Los Angeles fee is $16—published before pay, no relay fees.",
      "Hotel amenity sends: guest name as registered + hold at front desk.",
    ],
    landmarks: ["Historic Core lofts", "South Park towers", "Hotel desks", "Arts District"],
  },
  {
    slug: "hollywood",
    name: "Hollywood",
    areaSlug: "central",
    listLabel: "Hollywood",
    headline: "Coming soon — Hollywood flower delivery.",
    blurb:
      "Apartments and production offices in Hollywood. Add the gate or buzzer. Petalswift plans to deliver on the central Los Angeles fee.",
    tips: [
      "Gate codes belong in the delivery note.",
      "Signature size fits most Hollywood apartments.",
      "Same-day window 4:00–8:00pm PT.",
    ],
    landmarks: ["Hollywood Boulevard area", "Production offices", "Residential courts"],
  },
  {
    slug: "koreatown",
    name: "Koreatown",
    areaSlug: "central",
    listLabel: "Koreatown",
    headline: "Coming soon — Koreatown flower delivery.",
    blurb:
      "High-rises in Koreatown need the resident’s name as the desk has it. Petalswift plans to deliver inside the City of Los Angeles.",
    tips: [
      "List the tower and the apartment number.",
      "Celebrations and congratulations are common.",
      "LA coming soon (planned cutoff 2:00pm PT).",
    ],
    landmarks: ["Wilshire towers", "Residential high-rises", "Local celebrations"],
  },
  {
    slug: "mid-wilshire",
    name: "Mid-Wilshire",
    areaSlug: "central",
    listLabel: "Mid-Wilshire",
    headline: "Coming soon — Mid-Wilshire flower delivery.",
    blurb:
      "Museum-adjacent apartments and houses in Mid-Wilshire. Classic and Signature sizes fit these rooms.",
    tips: [
      "Doorman buildings need the resident’s listed name.",
      "Central fee $16, window 4:00–8:00pm PT.",
      "Lily-free is available on request.",
    ],
    landmarks: ["Miracle Mile apartments", "Residential streets", "Museum-adjacent homes"],
  },
  {
    slug: "silver-lake",
    name: "Silver Lake",
    areaSlug: "eastside",
    listLabel: "Silver Lake",
    headline: "Coming soon — Silver Lake flower delivery.",
    blurb:
      "Hillside houses and small buildings in Silver Lake. Stairs and gate codes belong in the note. Eastside fee $16 published before pay—City of Los Angeles partner fulfillment.",
    tips: [
      "Add stair or gate details for the first attempt.",
      "Garden-style bouquets are a frequent host gift.",
      "Eastside fee is $16—no relay or service fees.",
      "Order by 2:00pm PT for same-day Silver Lake delivery.",
    ],
    landmarks: ["Reservoir streets", "Hillside houses", "Sunset-adjacent homes"],
  },
  {
    slug: "echo-park",
    name: "Echo Park",
    areaSlug: "eastside",
    listLabel: "Echo Park",
    headline: "Coming soon — Echo Park flower delivery.",
    blurb:
      "Walk-ups around Echo Park. A buzzer and floor number keep the handoff short.",
    tips: [
      "Walk-ups need a floor and buzzer.",
      "Order by 2:00pm PT for same-day.",
      "Window 4:00–8:00pm PT.",
    ],
    landmarks: ["Echo Park streets", "Walk-up residences", "Local houses"],
  },
  {
    slug: "los-feliz",
    name: "Los Feliz",
    areaSlug: "eastside",
    listLabel: "Los Feliz",
    headline: "Coming soon — Los Feliz florist delivery.",
    blurb:
      "Houses and courtyard apartments in Los Feliz. Petalswift plans to deliver composed bouquets with the Eastside fee.",
    tips: [
      "Courtyard gates need a code.",
      "Anniversary and host gifts are common.",
      "Same-day cutoff is 2:00pm PT.",
    ],
    landmarks: ["Los Feliz Boulevard area", "Hillside homes", "Courtyard apartments"],
  },
  {
    slug: "highland-park",
    name: "Highland Park",
    areaSlug: "eastside",
    listLabel: "Highland Park",
    headline: "Coming soon — Highland Park flower delivery.",
    blurb:
      "Houses in Highland Park, inside the City of Los Angeles. Petalswift plans to deliver same-day when LA launches (planned cutoff 2:00pm PT).",
    tips: [
      "House numbers and porch notes help the courier.",
      "Eastside fee $16.",
      "Next-day window is 10:00am–6:00pm PT.",
    ],
    landmarks: ["York Boulevard area", "Residential blocks", "Family houses"],
  },
  {
    slug: "venice",
    name: "Venice",
    areaSlug: "westside",
    listLabel: "Venice",
    headline: "Coming soon — Venice Los Angeles flower delivery.",
    blurb:
      "Walk streets and small buildings in Venice. This is the City of Los Angeles, not a separate beach city. Westside fee is $18.",
    tips: [
      "Add the walk-street or gate if there is one.",
      "LA coming soon (planned cutoff 2:00pm PT).",
      "Window 5:00–9:00pm PT.",
    ],
    landmarks: ["Walk streets", "Abbot Kinney area homes", "Canals-adjacent houses"],
  },
  {
    slug: "brentwood",
    name: "Brentwood",
    areaSlug: "westside",
    listLabel: "Brentwood",
    headline: "Coming soon — Brentwood flower delivery (City of LA).",
    blurb:
      "Houses and gated entries in Brentwood—Phase 1 Westside SEO focus for luxury same-day hand delivery. Put the gate code in the note. Westside fee $18, published before pay.",
    tips: [
      "Gated entries need a code or a call box name.",
      "Signature and Grand sizes suit these rooms.",
      "Same-day window 5:00–9:00pm PT when ordered by 2:00pm PT.",
      "Beverly Hills and Santa Monica are adjacent expansion zones—not claimed live yet.",
    ],
    landmarks: ["Residential streets", "Gated houses", "Family homes"],
  },
  {
    slug: "westwood",
    name: "Westwood",
    areaSlug: "westside",
    listLabel: "Westwood",
    headline: "Coming soon — Westwood flower delivery.",
    blurb:
      "Apartments and offices in Westwood. Name the desk and the unit. Westside delivery is $18.",
    tips: [
      "Office floors need a suite number.",
      "Order by 2:00pm PT for same-day.",
      "Lily-free options are listed in the catalog.",
    ],
    landmarks: ["Village apartments", "Office suites", "Residential towers"],
  },
  {
    slug: "sherman-oaks",
    name: "Sherman Oaks",
    areaSlug: "valley",
    listLabel: "Sherman Oaks",
    headline: "Coming soon — Sherman Oaks flower delivery.",
    blurb:
      "Sherman Oaks is in the City of Los Angeles. Houses and condos near Ventura Boulevard will use the planned Valley fee of $18 once a verified partner is live—not overnight shipping from NYC.",
    tips: [
      "Add a gate or buzzer when the building has one.",
      "ZIPs 91423 and 91403 are in the planned range.",
      "LA coming soon (planned cutoff 2:00pm PT, window 5:00–9:00pm PT).",
      "Need flowers today? NYC same-day is the orderable market from May 1, 2027.",
    ],
    landmarks: [
      "Ventura Boulevard area",
      "Residential streets",
      "Condo buildings",
      "Sherman Oaks Galleria corridor",
    ],
  },
  {
    slug: "studio-city",
    name: "Studio City",
    areaSlug: "valley",
    listLabel: "Studio City",
    headline: "Coming soon — Studio City flower delivery.",
    blurb:
      "Houses and courtyard buildings in Studio City. Petalswift plans to deliver inside the City of Los Angeles with the Valley fee.",
    tips: [
      "Courtyard codes belong in the note.",
      "Host gifts and birthdays are typical.",
      "Same-day cutoff 2:00pm PT.",
    ],
    landmarks: ["Ventura corridor homes", "Courtyard buildings", "Hillside streets"],
  },
];

const laZipLabels: Record<string, { areaSlug: LaArea["slug"]; label: string }> = {
  "90012": { areaSlug: "central", label: "Downtown" },
  "90013": { areaSlug: "central", label: "Downtown" },
  "90014": { areaSlug: "central", label: "Downtown" },
  "90015": { areaSlug: "central", label: "Downtown" },
  "90017": { areaSlug: "central", label: "Downtown" },
  "90028": { areaSlug: "central", label: "Hollywood" },
  "90038": { areaSlug: "central", label: "Hollywood" },
  "90004": { areaSlug: "central", label: "Koreatown" },
  "90005": { areaSlug: "central", label: "Koreatown" },
  "90006": { areaSlug: "central", label: "Koreatown" },
  "90010": { areaSlug: "central", label: "Koreatown" },
  "90019": { areaSlug: "central", label: "Mid-Wilshire" },
  "90036": { areaSlug: "central", label: "Mid-Wilshire" },
  "90026": { areaSlug: "eastside", label: "Echo Park" },
  "90039": { areaSlug: "eastside", label: "Silver Lake" },
  "90027": { areaSlug: "eastside", label: "Los Feliz" },
  "90029": { areaSlug: "eastside", label: "Los Feliz" },
  "90042": { areaSlug: "eastside", label: "Highland Park" },
  "90291": { areaSlug: "westside", label: "Venice" },
  "90049": { areaSlug: "westside", label: "Brentwood" },
  "90024": { areaSlug: "westside", label: "Westwood" },
  "90025": { areaSlug: "westside", label: "Westwood" },
  "91423": { areaSlug: "valley", label: "Sherman Oaks" },
  "91403": { areaSlug: "valley", label: "Sherman Oaks" },
  "91604": { areaSlug: "valley", label: "Studio City" },
  "91602": { areaSlug: "valley", label: "Studio City" },
};

export function getLaArea(slug: string) {
  return laAreas.find((area) => area.slug === slug);
}

export function getLaNeighborhood(areaSlug: string, neighborhoodSlug: string) {
  return laNeighborhoods.find(
    (n) => n.areaSlug === areaSlug && n.slug === neighborhoodSlug,
  );
}

export function laNeighborhoodsInArea(areaSlug: string) {
  return laNeighborhoods.filter((n) => n.areaSlug === areaSlug);
}

export function laNeighborhoodPath(n: LaNeighborhood) {
  return `/los-angeles/${n.areaSlug}/${n.slug}`;
}

export function lookupLaZip(zip: string) {
  const hit = laZipLabels[zip];
  if (!hit) return null;
  const area = getLaArea(hit.areaSlug);
  if (!area) return null;
  return { ...hit, area };
}

export const laMarketLandings: MarketLanding[] = [
  {
    slug: "same-day-flower-delivery-los-angeles",
    title: "Same-Day Flower Delivery LA — Coming Soon",
    description:
      "Same-day flower delivery Los Angeles (City of LA) — coming soon. Not orderable until a verified local florist partner and checkout are live. Planned cutoff 2:00pm PT. No LA open date until then. Fees by area before you pay.",
    h1: "Same-day flower delivery in Los Angeles — coming soon.",
    kicker: "City of Los Angeles · coming soon · not orderable",
    cityName: "Los Angeles",
    lead: `${site.comingSoonLa} ${site.marketStatus.losAngeles} Planned fees will publish by area before you pay. NYC orders open ${site.ordersStartDate} with cutoff ${site.orderCutoff}.`,
    details: [
      "Planned: Central Los Angeles and the Eastside $16, window 4:00–8:00pm PT — after a verified partner is live.",
      "Planned: Westside and San Fernando Valley neighborhoods in the city $18, window 5:00–9:00pm PT.",
      "Beverly Hills, Santa Monica, and other separate cities are not included. Nationwide delivery is not available. Order NYC today once orders open.",
    ],
  },
  {
    slug: "flower-delivery-los-angeles",
    title: "Flower Delivery Los Angeles — Coming Soon",
    description:
      "Flower delivery Los Angeles inside city limits — coming soon. Neighborhood guides and planned fees for when a verified local partner is live. Call (917) 460-5550 for the NYC launch list.",
    h1: "Flower delivery in the City of Los Angeles — coming soon.",
    kicker: "Los Angeles · coming soon · not orderable",
    cityName: "Los Angeles",
    lead: "Los Angeles is the planned second market after New York City. It is not orderable yet. When live, same-day LA sends will use a verified local Los Angeles florist partner—not overnight shipping from Queens.",
    details: [
      "Phone (917) 460-5550. Contact form: petalswift.com/contact.",
      "Company office: 37-68 74th Street, Jackson Heights, NY 11372 (not an LA walk-in shop).",
      "Nationwide delivery is not available yet. Win NYC first, then real LA ops.",
    ],
  },
  {
    slug: "florist-los-angeles-ca",
    title: "Florist in Los Angeles, CA",
    description:
      "Los Angeles florist delivery from Petalswift is coming soon. Planned City of LA coverage: Downtown, Hollywood, the Eastside, Venice, Brentwood, Sherman Oaks, and Studio City.",
    h1: "A florist for the City of Los Angeles.",
    kicker: "Los Angeles, CA",
    cityName: "Los Angeles",
    lead: "Search “florist Los Angeles” and the city is Los Angeles itself. Petalswift will cover neighborhoods inside that city after a verified local partner is live—not orderable yet.",
    details: [
      "Downtown, Hollywood, Koreatown, and Mid-Wilshire share the $16 central fee.",
      "Silver Lake, Echo Park, Los Feliz, and Highland Park are Eastside, also $16.",
      "Venice, Brentwood, Westwood, Sherman Oaks, and Studio City are $18.",
    ],
  },
  {
    slug: "flowers-near-me-los-angeles",
    title: "Flowers Near Me Los Angeles",
    description:
      "Flowers near you in Los Angeles: enter a City of Los Angeles ZIP. 90028, 90026, 90291, and 91604 are in range. 90210 is not.",
    h1: "Flowers near you in Los Angeles.",
    kicker: "Los Angeles ZIP check",
    cityName: "Los Angeles",
    lead: "If the address is in the City of Los Angeles, check the ZIP. Hollywood 90028, Echo Park 90026, Venice 90291, and Studio City 91604 are in the launch. Beverly Hills 90210 is a different city and is not in range yet.",
    details: [
      "Same-day when ordered by 2:00pm PT.",
      "The delivery checker names the area and the fee.",
      "More cities, then nationwide, come after New York City and Los Angeles.",
    ],
  },
  {
    slug: "flower-delivery-downtown-los-angeles",
    title: "Flower Delivery Downtown Los Angeles",
    description:
      "Downtown Los Angeles flower delivery, $16. Same-day window 4:00–8:00pm PT. Add the building and suite.",
    h1: "Flower delivery in Downtown Los Angeles.",
    kicker: "Downtown · Central Los Angeles",
    cityName: "Los Angeles",
    areaSlug: "central",
    neighborhoodSlug: "downtown",
    lead: "Lofts and hotels in Downtown Los Angeles. Put the building name and suite in the note. The central fee is $16.",
    details: [
      "ZIPs include 90012, 90013, 90014, 90015, and 90017.",
      "Order by 2:00pm PT for same-day.",
      "Window 4:00–8:00pm PT.",
    ],
  },
  {
    slug: "flower-delivery-hollywood-los-angeles",
    title: "Flower Delivery Hollywood",
    description:
      "Hollywood flower delivery inside the City of Los Angeles. Fee $16. Same-day 4:00–8:00pm PT. LA coming soon (planned cutoff 2:00pm PT).",
    h1: "Flower delivery in Hollywood.",
    kicker: "Hollywood · Los Angeles",
    cityName: "Los Angeles",
    areaSlug: "central",
    neighborhoodSlug: "hollywood",
    lead: "Hollywood apartments and offices. Gate codes belong in the note. This is Los Angeles, and the central fee is $16.",
    details: [
      "90028 and 90038 are in range.",
      "Signature size is the usual apartment gift.",
      "Same-day window 4:00–8:00pm PT.",
    ],
  },
  {
    slug: "flower-delivery-silver-lake-los-angeles",
    title: "Flower Delivery Silver Lake",
    description:
      "Silver Lake flower delivery, Eastside Los Angeles. Fee $16. Tell us about stairs and gates. LA coming soon (planned cutoff 2:00pm PT).",
    h1: "Flower delivery in Silver Lake.",
    kicker: "Silver Lake · Eastside",
    cityName: "Los Angeles",
    areaSlug: "eastside",
    neighborhoodSlug: "silver-lake",
    lead: "Hillside houses in Silver Lake. Stairs and gates go in the delivery note. Eastside fee is $16.",
    details: [
      "90039 is the usual Silver Lake ZIP in this launch.",
      "LA coming soon (planned cutoff 2:00pm PT).",
      "Window 4:00–8:00pm PT.",
    ],
  },
  {
    slug: "flower-delivery-venice-los-angeles",
    title: "Flower Delivery Venice, Los Angeles",
    description:
      "Venice flower delivery in the City of Los Angeles, not Santa Monica. Westside fee $18. Window 5:00–9:00pm PT.",
    h1: "Flower delivery in Venice, Los Angeles.",
    kicker: "Venice · Westside",
    cityName: "Los Angeles",
    areaSlug: "westside",
    neighborhoodSlug: "venice",
    lead: "Venice walk streets are in the City of Los Angeles. Santa Monica is a different city and is not included. Westside fee is $18.",
    details: [
      "90291 is in range.",
      "Add the walk-street or gate.",
      "Order by 2:00pm PT for the 5:00–9:00pm PT window.",
    ],
  },
  {
    slug: "flower-delivery-sherman-oaks",
    title: "Sherman Oaks Flower Delivery — Coming Soon",
    description:
      "Sherman Oaks flower delivery is coming soon in the City of Los Angeles. Planned Valley fee $18, same-day 5:00–9:00pm PT. Join the launch list.",
    h1: "Sherman Oaks flower delivery — coming soon.",
    kicker: "Sherman Oaks · Valley · coming soon",
    cityName: "Los Angeles",
    areaSlug: "valley",
    neighborhoodSlug: "sherman-oaks",
    lead: "Sherman Oaks (91423 / 91403) is inside the City of Los Angeles. Petalswift will deliver here only after a verified Valley partner is live—not overnight shipping. Planned Valley fee is $18 with a 5:00–9:00pm PT window.",
    details: [
      "Houses, condos, and Ventura Boulevard-area addresses are in the planned range.",
      "Add a gate or buzzer code when the building has one.",
      "Planned same-day cutoff 2:00pm PT once LA orders open.",
      "Need flowers today? New York City same-day delivery is live for order intake from May 1, 2027.",
    ],
    faqs: [
      {
        question: "Can I order same-day flower delivery in Sherman Oaks today?",
        answer:
          "Not yet. Los Angeles / Sherman Oaks is coming soon. Join the launch list on /contact, or order New York City delivery instead.",
      },
      {
        question: "How much will Sherman Oaks flower delivery cost?",
        answer:
          "Planned Valley fee is $18 once a verified partner is live. Exact fees will publish before you pay—no relay charges.",
      },
      {
        question: "Is Sherman Oaks in Petalswift’s Los Angeles coverage?",
        answer:
          "Yes—Sherman Oaks is inside the City of Los Angeles. Beverly Hills and Santa Monica are not included.",
      },
    ],
  },
  {
    slug: "flower-delivery-studio-city",
    title: "Flower Delivery Studio City",
    description:
      "Studio City flower delivery, City of Los Angeles. Fee $18. Same-day 5:00–9:00pm PT when ordered by 2:00pm PT.",
    h1: "Flower delivery in Studio City.",
    kicker: "Studio City · Valley",
    cityName: "Los Angeles",
    areaSlug: "valley",
    neighborhoodSlug: "studio-city",
    lead: "Studio City houses and courtyards are in Los Angeles. The Valley fee is $18.",
    details: [
      "91604 and 91602 are in range.",
      "Courtyard codes belong in the note.",
      "Same-day cutoff is 2:00pm PT.",
    ],
  },
];
