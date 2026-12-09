import { site } from "@/lib/site";

export type LocalPlace = {
  name: string;
  area: string;
  note?: string;
};

export type CityDeliveryFaq = {
  question: string;
  answer: string;
};

/** Google Business Profile setup checklist (ops — Jackson Heights NAP). */
export const gbpChecklist = [
  {
    id: "claim",
    title: "Claim or create the Business Profile",
    detail: `Use exact name “${site.name}” (brand) and legal “${site.legalName}” in additional info if asked. Category: Florist.`,
    owner: "Ops",
  },
  {
    id: "nap",
    title: "Lock NAP to the office address",
    detail: `${site.address.streetAddress}, ${site.address.addressLocality}, ${site.address.addressRegion} ${site.address.postalCode}. Mark as office / delivery only — not a walk-in shop.`,
    owner: "Ops",
  },
  {
    id: "phone",
    title: "Verify phone and website",
    detail: `Primary phone ${site.phoneDisplay}. Website ${site.url}. Hours Mon–Sun ${site.openingHours.opens}–${site.openingHours.closes} ET.`,
    owner: "Ops",
  },
  {
    id: "service-area",
    title: "Set service areas (NYC only for now)",
    detail:
      "New York City — all five boroughs only. Do not add City of Los Angeles, Beverly Hills, Santa Monica, or nationwide until a verified LA florist partner and checkout are live. Premature multi-city service areas create the same trust conflict as mismatched launch dates.",
    owner: "Ops",
  },
  {
    id: "directories",
    title: "Verify directory NAP matches the site",
    detail: `Yelp, Apple Maps, Bing Places, and any florist directories must show identical name “${site.name}”, address ${site.address.streetAddress}, ${site.address.addressLocality}, ${site.address.addressRegion} ${site.address.postalCode}, phone ${site.phoneDisplay}, and website ${site.url}. Suspend or correct any listing that shows LA as live or invents a different open date.`,
    owner: "Ops",
  },
  {
    id: "photos",
    title: "Upload owned photos",
    detail:
      "Logo, office exterior if appropriate, composed bouquets, packaging, courier handoff. No competitor or watermarked images.",
    owner: "Brand",
  },
  {
    id: "products",
    title: "Add products / services",
    detail:
      "Same-day flower delivery, Mother’s Day flowers, birthday bouquets, corporate florals. Link to /mothers-day and /arrangements.",
    owner: "Merch",
  },
  {
    id: "posts",
    title: "Weekly GBP posts until May 1",
    detail:
      "Cutoff reminders, borough fees, Mother’s Day 2027 countdown. Link to /launch and /order.",
    owner: "Brand",
  },
  {
    id: "reviews",
    title: "Review policy",
    detail:
      "Request reviews only after real deliveries from May 1, 2027. Never invent ratings or buy reviews.",
    owner: "Ops",
  },
  {
    id: "sameAs",
    title: "Wire sameAs when profiles are live",
    detail:
      "After Instagram / Facebook / GBP URLs are public, add them to site.sameAs so Organization schema matches.",
    owner: "Web",
  },
] as const;

export const nycNeighborhoodsHighlight = [
  "Upper East Side",
  "Upper West Side",
  "Midtown",
  "Chelsea",
  "West Village",
  "SoHo",
  "Harlem",
  "Tribeca",
  "Financial District",
  "Williamsburg",
  "Park Slope",
  "Brooklyn Heights",
  "DUMBO",
  "Astoria",
  "Long Island City",
  "Forest Hills",
  "Riverdale",
  "St. George",
];

export const nycHospitals: LocalPlace[] = [
  {
    name: "NYU Langone Hospitals",
    area: "Manhattan",
    note: "Desk / lobby handoffs; confirm unit flower policy before ordering.",
  },
  {
    name: "NewYork-Presbyterian / Weill Cornell",
    area: "Upper East Side",
    note: "Front desk delivery; ICUs usually do not accept flowers.",
  },
  {
    name: "Mount Sinai Hospital",
    area: "Upper East Side",
    note: "Call ahead for visitor desk rules.",
  },
  {
    name: "Bellevue Hospital Center",
    area: "Kips Bay",
    note: "Lobby delivery preferred.",
  },
  {
    name: "Lenox Hill Hospital",
    area: "Upper East Side",
    note: "Confirm service desk hours on holidays.",
  },
  {
    name: "Memorial Sloan Kettering Cancer Center",
    area: "Upper East Side",
    note: "Follow campus gift guidelines.",
  },
  {
    name: "NewYork-Presbyterian Brooklyn Methodist",
    area: "Park Slope",
    note: "Brooklyn same-day when ordered by 2:00pm ET (Express until 6:30pm).",
  },
  {
    name: "Mount Sinai Queens",
    area: "Astoria",
    note: "Queens: $15 under $100 / FREE at $100+; add floor and desk notes.",
  },
];

export const nycCampuses: LocalPlace[] = [
  { name: "Columbia University", area: "Morningside Heights" },
  { name: "New York University (NYU)", area: "Greenwich Village" },
  { name: "Barnard College", area: "Morningside Heights" },
  { name: "The Juilliard School", area: "Lincoln Center" },
  { name: "Cooper Union", area: "East Village" },
  { name: "Fordham University", area: "Lincoln Center / Bronx" },
  { name: "Pratt Institute", area: "Clinton Hill, Brooklyn" },
  { name: "Brooklyn College (CUNY)", area: "Midwood, Brooklyn" },
];

export const nycFaqs: CityDeliveryFaq[] = [
  {
    question: "What time do I have to order for same-day flower delivery in NYC?",
    answer: `Order by ${site.orderCutoff} for same-day delivery across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Orders open ${site.ordersStartDate}.`,
  },
  {
    question: "Which NYC neighborhoods does Petalswift deliver to?",
    answer:
      "All five boroughs, including Midtown, Upper East and West Sides, Chelsea, Williamsburg, Park Slope, Astoria, Long Island City, Riverdale, and St. George. Enter a ZIP before you pay to see the borough fee and window.",
  },
  {
    question: "Can Petalswift deliver flowers to NYC hospitals?",
    answer: `Yes for lobby and desk handoffs at major hospitals when policies allow. Call ${site.phoneDisplay} with the hospital name, desk instructions, and recipient. Most ICUs do not accept flowers.`,
  },
  {
    question: "How much is NYC flower delivery?",
    answer: `Published borough fees start at $${site.deliveryFeeFrom}. Exact fee and window appear after ZIP entry—before payment.`,
  },
];

export const laNeighborhoodsHighlight = [
  "Downtown",
  "Arts District",
  "Echo Park",
  "Silver Lake",
  "Los Feliz",
  "Hollywood",
  "Mid-Wilshire",
  "Koreatown",
  "Venice",
  "Mar Vista",
  "Brentwood (city)",
  "Sherman Oaks",
  "Studio City",
  "North Hollywood",
  "Eagle Rock",
];

export const laHospitals: LocalPlace[] = [
  {
    name: "Cedars-Sinai Medical Center",
    area: "Mid-City (City of LA addresses)",
    note: "Confirm desk policy; only City of Los Angeles delivery ZIPs.",
  },
  {
    name: "Keck Hospital of USC",
    area: "Health Sciences Campus",
    note: "Lobby handoffs preferred.",
  },
  {
    name: "Los Angeles General Medical Center",
    area: "Boyle Heights",
    note: "Eastside fee band; add building notes.",
  },
  {
    name: "Kaiser Permanente Los Angeles Medical Center",
    area: "Sunset / Hollywood area",
    note: "Call ahead for gift desk rules.",
  },
  {
    name: "Children’s Hospital Los Angeles",
    area: "East Hollywood",
    note: "Follow pediatric gift guidelines.",
  },
  {
    name: "Santa Monica / Beverly Hills hospitals",
    area: "Not served",
    note: "Santa Monica and Beverly Hills stay outside the City of LA launch.",
  },
];

export const laCampuses: LocalPlace[] = [
  { name: "University of Southern California (USC)", area: "University Park" },
  { name: "UCLA gifts to City of LA addresses", area: "Westwood city ZIPs only" },
  { name: "Loyola Marymount University", area: "Westchester" },
  { name: "Cal State Los Angeles", area: "University Hills" },
  { name: "Occidental College", area: "Eagle Rock" },
];

export const laFaqs: CityDeliveryFaq[] = [
  {
    question: "Can I order same-day flower delivery in Los Angeles today?",
    answer: `${site.comingSoonLa} ${site.laFulfillment} ${site.officialLine}`,
  },
  {
    question: "Are Los Angeles same-day flowers shipped from New York?",
    answer:
      "No. When LA launches, same-day orders will be fulfilled by a local Los Angeles florist partner—not overnight shipping from Jackson Heights. LA is not orderable yet.",
  },
  {
    question: "Which Los Angeles neighborhoods will Petalswift serve?",
    answer:
      "Planned City of Los Angeles coverage includes Downtown, Silver Lake, Hollywood, Venice, Sherman Oaks, and Studio City. Beverly Hills and Santa Monica will not be included.",
  },
  {
    question: "Can you deliver to Los Angeles hospitals?",
    answer: `Not yet. After LA launch, City of LA hospital lobbies may be available when policy allows. Call ${site.phoneDisplay} to join the launch list.`,
  },
  {
    question: "How much is Los Angeles flower delivery?",
    answer:
      "LA fees will publish when the partner is live (planned from about $16–$18 by area). Until then, LA checkout is closed.",
  },
];
