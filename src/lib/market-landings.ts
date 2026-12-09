import { bouquetLandings } from "@/lib/bouquet-landings";
import {
  getLaArea,
  getLaNeighborhood,
  laMarketLandings,
  laNeighborhoodPath,
  losAngeles,
} from "@/lib/los-angeles";
import { neighborhoodPath, neighborhoods } from "@/lib/neighborhoods";
import { deliveryFeeForBorough } from "@/lib/ops";
import { site } from "@/lib/site";

export type MarketLanding = {
  slug: string;
  /** Title before the site template adds “| Petalswift”. */
  title: string;
  description: string;
  h1: string;
  kicker: string;
  lead: string;
  details: string[];
  /**
   * When set, this URL consolidates to a stronger money page
   * (synonyms / twins keep the page for users but hand ranking to the winner).
   */
  canonicalPath?: string;
  /** Schema city. New York City is the default for existing pages. */
  cityName?: "New York City" | "Los Angeles";
  boroughSlug?: string;
  /** Los Angeles area slug when this page is not a New York City borough page. */
  areaSlug?: string;
  neighborhoodSlug?: string;
  /** Keyword page that serves both launch cities. */
  serveBoth?: boolean;
  /** Catalog slice shown on collection-style keyword pages. */
  match?: {
    occasion?: string;
    bloom?: string;
    styles?: string[];
    /** Signature, Grand, or $98 and up. */
    luxury?: boolean;
    sameDay?: boolean;
  };
  faqs?: { question: string; answer: string }[];
};

/**
 * Keyword URLs in the same shape Petshiwu publishes for local search
 * (`/pet-supplies-queens-ny`, `/pet-supplies-jackson-heights-ny`, …),
 * written for flowers and only the facts Petalswift already publishes.
 */
export const marketLandings: MarketLanding[] = [
  {
    slug: "same-day-flower-delivery-nyc",
    title: "Same-Day Flower Delivery NYC | Petalswift",
    description:
      "Same-day flower delivery NYC across five boroughs. FREE at $100+. $15 under $100. Order by 2:00pm ET for hand delivery by 7:00pm. Opens May 1, 2027.",
    h1: "Same-Day Flower Delivery NYC",
    kicker: "Five boroughs · 2:00pm ET · free at $100+",
    match: { sameDay: true },
    lead: `Petalswift composes bouquets to order at ${site.address.streetAddress}, ${site.address.addressLocality}, and delivers them the same day across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island when you order by ${site.orderCutoff}.`,
    details: [
      "Delivery: $15 under $100, FREE same-day hand delivery at $100+, Express / Evening Rush +$20 until 6:30pm ET.",
      "Classic, Signature, and Grand sizes, plus hatboxes and lily-free gifts.",
      `Taking orders from ${site.ordersStartDate}. Christmas Eve cutoff is ${site.christmasEveCutoff}.`,
      "Pre-delivery bouquet photo by SMS. Arrangements leave in water—never a dry overnight box.",
    ],
    faqs: [
      {
        question: "Is same-day flower delivery available in NYC?",
        answer:
          "Yes across all five boroughs when you order by 2:00pm ET. Express / Evening Rush extends until 6:30pm ET.",
      },
      {
        question: "How much is same-day flower delivery NYC?",
        answer:
          "Flat $15 under $100. FREE at $100+. Express upgrade +$20. No service or relay fees.",
      },
      {
        question: "What is the difference between this page and flower delivery NYC?",
        answer:
          "This page is the same-day cutoff page. The flower delivery NYC page covers citywide fees, phone ordering, and borough handoffs.",
      },
    ],
  },
  {
    slug: "flower-delivery-nyc",
    title: "NYC Flower Delivery | Same-Day Flowers | Petalswift",
    description:
      "NYC flower delivery across five boroughs. Same-day handoffs, FREE at $100+, flat $15 under $100. Order by 2:00pm ET. Call (917) 460-5550.",
    h1: "NYC Flower Delivery",
    kicker: "Same-day · free delivery $100+",
    match: { sameDay: true },
    lead: `Petalswift handles flower delivery NYC from ${site.address.streetAddress}, ${site.address.addressLocality}. The office is not a walk-in shop. Bouquets are composed to order, then handed off same-day across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island with $15 under $100 or FREE at $100+.`,
    details: [
      `Phone ${site.phoneDisplay}. Email ${site.email}. Orders open ${site.ordersStartDate}.`,
      "Standard same-day: order by 2:00pm ET for hand delivery by 7:00pm. Express / Evening Rush +$20 until 6:30pm ET.",
      "Add doorman, buzzer, suite, or lobby notes so the first handoff sticks—especially Midtown hotels and Harlem brownstones.",
      "Pre-delivery bouquet photo by SMS on every hand delivery. Arrangements leave in water, never a dry overnight box.",
      "Borough guides cover fees and windows; neighborhood pages cover desk and buzzer details.",
    ],
    faqs: [
      {
        question: "Does Petalswift do flower delivery in NYC?",
        answer:
          "Yes. Petalswift delivers flowers same-day across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island when you order by 2:00pm ET (Express until 6:30pm ET).",
      },
      {
        question: "How much is flower delivery NYC?",
        answer:
          "Flat $15 under $100. FREE same-day hand delivery at $100+. Express / Evening Rush is +$20. No service, relay, or holiday surge fees.",
      },
      {
        question: "What is the same-day cutoff for flower delivery NYC?",
        answer:
          "Order by 2:00pm ET for hand delivery by 7:00pm. Christmas Eve cutoff is 11:00am ET. Express is available until 6:30pm ET when partners have capacity.",
      },
      {
        question: "Is flower delivery free in New York City?",
        answer:
          "Yes on carts of $100 or more. Under $100, delivery is a single flat $15.",
      },
    ],
  },
  {
    slug: "online-florist-nyc",
    title: "Online Florist NYC",
    description:
      "Order from an online New York City florist. Petalswift delivers same-day across five boroughs. Fees are shown before checkout.",
    h1: "An online florist for New York City.",
    kicker: "Order online · composed in Queens",
    lead: "Choose a bouquet, a size, and a ZIP. Petalswift routes it across New York City with delivery options ($15 / free $100+ / Express) and the window printed before you pay.",
    details: [
      "Filter the catalog by occasion, style, color, and bloom.",
      "Hatboxes, hand-tied bouquets, and vase arrangements are listed with prices.",
      "Corporate and timed sends can email the atelier.",
    ],
  },
  {
    slug: "flowers-near-me-nyc",
    title: "Flowers Near Me NYC",
    description:
      "Looking for flowers near you in New York City? Petalswift delivers to Queens, Brooklyn, Manhattan, the Bronx, and Staten Island.",
    h1: "Flowers near you in New York City.",
    kicker: "Local atelier · citywide delivery",
    lead: "If you are in New York City and searching for flowers nearby, Petalswift delivers. The office is not a walk-in cooler.",
    details: [
      `Same-day in the neighborhood list below when ordered by ${site.orderCutoff}.`,
      "Enter a ZIP on the homepage to confirm we cover it.",
      "Neighborhood guides name the handoff details that matter on that block.",
    ],
  },
  {
    slug: "luxury-bouquets-nyc",
    title: "Luxury Bouquets NYC | Petalswift",
    description:
      "Luxury bouquets in New York City: Classic, Signature, and Grand compositions from $72, delivered same-day.",
    h1: "Luxury Bouquets NYC",
    kicker: "Classic · Signature · Grand",
    lead: "Price follows stem count and presence in the room. Classic is about 15–20 stems, Signature 25–35, and Grand is statement scale for tables, suites, and client gifts.",
    details: [
      "Soft garden roses, architectural whites, and holiday color are in the catalog.",
      "A note card can go with every bouquet.",
      `Same-day luxury delivery follows the ${site.orderCutoff} cutoff (Express until ${site.rushCutoff}).`,
    ],
  },
  {
    slug: "florist-queens-ny",
    title: "Queens Flower Delivery | Petalswift",
    description:
      "Queens florist near Jackson Heights. Same-day flower delivery FREE at $100+. $15 under $100. Order by 2:00pm ET.",
    h1: "Queens Flower Delivery",
    kicker: "Queens · office in Jackson Heights",
    boroughSlug: "queens",
    lead: "Petalswift’s Queens florist office is at 37-68 74th Street, Jackson Heights. Same-day hand delivery uses citywide pricing ($15 under $100 / FREE at $100+), with a typical window of 4:00–8:00pm ET.",
    details: [
      "Astoria, Long Island City, Forest Hills, and Flushing each have a delivery guide.",
      "Walk-ups need a floor and buzzer. Towers need the package room or desk name.",
      "Local questions: (917) 460-5550 or petalswift.com/contact.",
    ],
  },
  {
    slug: "flower-delivery-brooklyn-ny",
    title: "Brooklyn Flower Delivery | Petalswift",
    description:
      "Same-day flower delivery Brooklyn. FREE at $100+. $15 under $100. Williamsburg, Park Slope, Heights, DUMBO, Bushwick.",
    h1: "Brooklyn Flower Delivery",
    kicker: "Brooklyn · free delivery $100+",
    boroughSlug: "brooklyn",
    lead: "Petalswift delivers composed bouquets across Brooklyn the same day when you order by 2:00pm ET. Citywide pricing: $15 under $100, FREE at $100+, with a typical 5:00–9:00pm ET window.",
    details: [
      "Brownstones, lofts, and waterfront towers are all in range.",
      "Add stoop versus buzzer instructions so the courier does not guess.",
      "Williamsburg, Park Slope, Brooklyn Heights, DUMBO, and Bushwick have their own pages.",
    ],
  },
  {
    slug: "flower-delivery-manhattan-ny",
    title: "Manhattan Flower Delivery | Petalswift",
    description:
      "Same-day flower delivery Manhattan. FREE at $100+. Midtown, UES, West Village, Chelsea, Harlem. Order by 2:00pm ET.",
    h1: "Manhattan Flower Delivery",
    kicker: "Manhattan · free delivery $100+",
    canonicalPath: "/nyc/manhattan",
    boroughSlug: "manhattan",
    match: { sameDay: true },
    lead: "Hotel desks, doorman buildings, Harlem brownstones, and downtown walk-ups. Citywide pricing: $15 under $100 or FREE at $100+. Typical same-day window 5:00–9:00pm ET when ordered by 2:00pm ET.",
    details: [
      "Name the recipient the way the desk has them listed.",
      "Lobby, suite, and mobile number shorten Midtown handoffs.",
      "Guides cover the Upper East Side, Upper West Side, West Village, Chelsea, Midtown, SoHo, FiDi, and Harlem.",
      "Birthday, corporate, and sympathy sends are frequent—lily-free options are in the catalog.",
    ],
    faqs: [
      {
        question: "Do you deliver flowers same-day in Manhattan?",
        answer:
          "Yes. Order by 2:00pm ET for hand delivery by 7:00pm across Midtown, UES, UWS, Harlem, Chelsea, West Village, SoHo, and FiDi. Express until 6:30pm ET.",
      },
      {
        question: "How much is flower delivery in Manhattan?",
        answer:
          "Flat $15 under $100. FREE at $100+. Express / Evening Rush +$20. No relay or service fees.",
      },
      {
        question: "Can I send birthday flowers in Manhattan today?",
        answer:
          "Yes when you order by the same-day cutoff. Add doorman or buzzer notes so the first handoff sticks.",
      },
    ],
  },
  {
    slug: "flower-delivery-bronx-ny",
    title: "Bronx Flower Delivery | Petalswift",
    description:
      "Same-day flower delivery Bronx. FREE at $100+. $15 under $100. Riverdale & Mott Haven. Order by 2:00pm ET.",
    h1: "Bronx Flower Delivery",
    kicker: "The Bronx · free delivery $100+",
    boroughSlug: "bronx",
    lead: "Petalswift delivers to the Bronx with citywide pricing: $15 under $100 or FREE at $100+. Typical same-day window 5:00–8:30pm ET when you order by 2:00pm ET.",
    details: [
      "Gate codes and buzzers belong in the delivery note.",
      "Riverdale and Mott Haven have neighborhood pages.",
      "Lily-free options are available when the room needs them.",
    ],
  },
  {
    slug: "flower-delivery-staten-island-ny",
    title: "Staten Island Flower Delivery | Petalswift",
    description:
      "Same-day flower delivery Staten Island. FREE at $100+. $15 under $100. St. George and nearby. Order by 2:00pm ET.",
    h1: "Staten Island Flower Delivery",
    kicker: "Staten Island · free delivery $100+",
    boroughSlug: "staten-island",
    lead: "Staten Island is the longest run. Citywide pricing still applies: $15 under $100 or FREE at $100+. Typical same-day window 5:00–8:00pm ET; next-day is often smoother on peak weekends.",
    details: [
      "Order by 2:00pm ET for same-day. Christmas Eve cutoff is 11:00am ET.",
      "St. George has its own delivery guide.",
      "The fee is shown before payment, not after.",
    ],
  },
  {
    slug: "flower-delivery-astoria-queens-ny",
    title: "Flower Delivery Astoria, Queens",
    description:
      "Same-day Astoria flower delivery. FREE at $100+. $15 under $100. Ditmars and Steinway. Order by 2:00pm ET.",
    h1: "Flower delivery in Astoria, Queens.",
    kicker: "Astoria · free delivery $100+",
    boroughSlug: "queens",
    neighborhoodSlug: "astoria",
    lead: "Astoria is a short run from the atelier. Walk-ups need a buzzer and floor. Citywide pricing: $15 under $100 or FREE at $100+.",
    details: [
      "Ditmars, Steinway, and Astoria Park-area addresses are in range.",
      "Same-day when ordered by 2:00pm ET.",
      "See the Astoria neighborhood guide for handoff notes.",
    ],
  },
  {
    slug: "flower-delivery-long-island-city-queens-ny",
    title: "Flower Delivery Long Island City",
    description:
      "LIC flower delivery for towers and offices. FREE at $100+. $15 under $100. Lobby notes help the handoff.",
    h1: "Flower delivery in Long Island City.",
    kicker: "Long Island City · free delivery $100+",
    boroughSlug: "queens",
    neighborhoodSlug: "long-island-city",
    lead: "LIC towers want a building name and a package-room or desk contact. Petalswift sends lobby-ready bouquets with citywide $15 / free $100+ pricing.",
    details: [
      "Court Square and Vernon Boulevard addresses are covered.",
      "Signature size is the usual office and host gift.",
      "Same-day window for Queens is 4:00–8:00pm ET.",
    ],
  },
  {
    slug: "flower-delivery-williamsburg-brooklyn-ny",
    title: "Flower Delivery Williamsburg",
    description:
      "Same-day Williamsburg flower delivery. FREE at $100+. $15 under $100. Lofts and walk-ups. Order by 2:00pm ET.",
    h1: "Flower delivery in Williamsburg, Brooklyn.",
    kicker: "Williamsburg · free delivery $100+",
    boroughSlug: "brooklyn",
    neighborhoodSlug: "williamsburg",
    lead: "Lofts and walk-ups along Bedford and the waterfront. Add the courier code. Citywide pricing: $15 under $100 or FREE at $100+.",
    details: [
      "Garden-style and lily-free bouquets are common weekend sends.",
      "Order by 2:00pm ET for same-day.",
      "The Williamsburg guide lists the handoff details.",
    ],
  },
  {
    slug: "flower-delivery-park-slope-brooklyn-ny",
    title: "Flower Delivery Park Slope",
    description:
      "Park Slope flower delivery for brownstones and stoops. FREE at $100+. $15 under $100. Same-day by 2:00pm ET.",
    h1: "Flower delivery in Park Slope.",
    kicker: "Park Slope · free delivery $100+",
    boroughSlug: "brooklyn",
    neighborhoodSlug: "park-slope",
    lead: "Stoops along Prospect Park West and 7th Avenue need a leave-versus-buzzer note. Citywide pricing: $15 under $100 or FREE at $100+.",
    details: [
      "Classic and Signature sizes fit most Slope rooms.",
      "Teacher gifts and family celebrations are typical.",
      "Confirm the Brooklyn ZIP before payment.",
    ],
  },
  {
    slug: "flower-delivery-upper-west-side-nyc",
    title: "Flower Delivery Upper West Side",
    description:
      "Upper West Side flower delivery. FREE at $100+. $15 under $100. Doorman buildings and walk-ups. Order by 2:00pm ET.",
    h1: "Flower delivery on the Upper West Side.",
    kicker: "Upper West Side · free delivery $100+",
    boroughSlug: "manhattan",
    neighborhoodSlug: "upper-west-side",
    lead: "Central Park West, Amsterdam, and the blocks near Lincoln Center. Doorman desks need the resident’s name. Walk-ups need a floor and buzzer. Citywide: $15 under $100 or FREE at $100+.",
    details: [
      "Typical same-day window 5:00–9:00pm ET.",
      "Signature size is the usual host and birthday send.",
      "Order by 2:00pm ET for same-day.",
    ],
  },
  {
    slug: "flower-delivery-upper-east-side-nyc",
    title: "Flower Delivery Upper East Side",
    description:
      "Upper East Side flower delivery for doorman buildings. FREE at $100+. $15 under $100. Order by 2:00pm ET.",
    h1: "Flower delivery on the Upper East Side.",
    kicker: "Upper East Side · free delivery $100+",
    boroughSlug: "manhattan",
    neighborhoodSlug: "upper-east-side",
    lead: "Park Avenue and Museum Mile buildings want the name on the desk list and the apartment number. Citywide pricing: $15 under $100 or FREE at $100+.",
    details: [
      "Anniversary and sympathy sends are common. Lily-free is available.",
      "Same-day window 5:00–9:00pm ET.",
      "The Upper East Side guide has the handoff notes.",
    ],
  },
  {
    slug: "flower-delivery-dumbo-brooklyn-ny",
    title: "Flower Delivery DUMBO, Brooklyn",
    description:
      "DUMBO flower delivery for lofts and offices. FREE at $100+. $15 under $100. Add suite and reception notes.",
    h1: "Flower delivery in DUMBO.",
    kicker: "DUMBO · free delivery $100+",
    boroughSlug: "brooklyn",
    neighborhoodSlug: "dumbo",
    lead: "Waterfront lofts and Jay Street offices. Put the suite and the front-desk name in the note. Citywide: $15 under $100 or FREE at $100+.",
    details: [
      "Architectural arrangements suit loft rooms.",
      "Same-day when ordered by 2:00pm ET.",
      "Window 5:00–9:00pm ET.",
    ],
  },
  {
    slug: "flower-delivery-west-village-nyc",
    title: "Flower Delivery West Village",
    description:
      "West Village flower delivery for townhouses and walk-ups. FREE at $100+. $15 under $100. Add stoop notes.",
    h1: "Flower delivery in the West Village.",
    kicker: "West Village · free delivery $100+",
    boroughSlug: "manhattan",
    neighborhoodSlug: "west-village",
    lead: "Townhouses around Bleecker and Hudson need a stoop-versus-intercom note. Citywide pricing: $15 under $100 or FREE at $100+.",
    details: [
      "Romance and thank-you sends are the usual order.",
      "Friday same-day needs the 2:00pm ET cutoff.",
      "See the West Village guide for block-level notes.",
    ],
  },
  {
    slug: "flower-delivery-chelsea-nyc",
    title: "Flower Delivery Chelsea, NYC",
    description:
      "Chelsea flower delivery for galleries, lofts, and homes. FREE at $100+. $15 under $100. Order by 2:00pm ET.",
    h1: "Flower delivery in Chelsea.",
    kicker: "Chelsea · free delivery $100+",
    boroughSlug: "manhattan",
    neighborhoodSlug: "chelsea",
    lead: "Gallery openings and loft dinners in Chelsea. Name the front desk if it is an office or gallery. Citywide: $15 under $100 or FREE at $100+.",
    details: [
      "Architectural whites are a common Chelsea choice.",
      "High Line residences are in the Manhattan window.",
      "Order by 2:00pm ET for same-day.",
    ],
  },
  {
    slug: "flower-delivery-brooklyn-heights-ny",
    title: "Flower Delivery Brooklyn Heights",
    description:
      "Brooklyn Heights flower delivery for co-ops and the Promenade. FREE at $100+. $15 under $100.",
    h1: "Flower delivery in Brooklyn Heights.",
    kicker: "Brooklyn Heights · free delivery $100+",
    boroughSlug: "brooklyn",
    neighborhoodSlug: "brooklyn-heights",
    lead: "Promenade residences and Montague Street. Co-op desks need the resident’s name as listed. Citywide: $15 under $100 or FREE at $100+.",
    details: [
      "Sympathy and congratulations are frequent. Ask for lily-free if needed.",
      "Same-day window 5:00–9:00pm ET.",
      "The Brooklyn Heights guide has the rest of the handoff notes.",
    ],
  },
  {
    slug: "flower-delivery-forest-hills-queens-ny",
    title: "Flower Delivery Forest Hills",
    description:
      "Forest Hills flower delivery for homes and co-ops. FREE at $100+. $15 under $100. Order by 2:00pm ET.",
    h1: "Flower delivery in Forest Hills.",
    kicker: "Forest Hills · free delivery $100+",
    boroughSlug: "queens",
    neighborhoodSlug: "forest-hills",
    lead: "Co-ops near Austin Street and homes toward Forest Hills Gardens. Use the resident’s name as the desk has it. Citywide: $15 under $100 or FREE at $100+.",
    details: [
      "Holiday centerpieces and sympathy designs are available.",
      "Same-day cutoff is 2:00pm ET.",
      "Window 4:00–8:00pm ET.",
    ],
  },
  {
    slug: "flower-delivery-flushing-queens-ny",
    title: "Flower Delivery Flushing, Queens",
    description:
      "Flushing flower delivery. FREE at $100+. $15 under $100. Grand sizes for family gatherings. Order by 2:00pm ET.",
    h1: "Flower delivery in Flushing.",
    kicker: "Flushing · free delivery $100+",
    boroughSlug: "queens",
    neighborhoodSlug: "flushing",
    lead: "Family celebrations around Main Street and the residential towers. Citywide pricing: $15 under $100 or FREE at $100+.",
    details: [
      "A short note for building staff helps the handoff.",
      "Grand size is the usual family-gathering choice.",
      "Confirm the Queens ZIP before payment.",
    ],
  },
  {
    slug: "flower-delivery-harlem-nyc",
    title: "Harlem Flower Delivery — Same-Day NYC",
    description:
      "Harlem flower delivery for brownstones and residences. Same-day FREE at $100+, $15 under $100. Order by 2:00pm ET. Call (917) 460-5550.",
    h1: "Same-day flower delivery in Harlem, NYC.",
    kicker: "Harlem · free delivery $100+",
    boroughSlug: "manhattan",
    neighborhoodSlug: "harlem",
    match: { sameDay: true },
    lead: "Petalswift delivers same-day flowers across Harlem—125th Street corridors, brownstone blocks, and residential avenues. Put the buzzer or doorman instruction in the note. Citywide pricing: $15 under $100 or FREE at $100+.",
    details: [
      "Order by 2:00pm ET for hand delivery by 7:00pm; Express until 6:30pm ET.",
      "Celebrations, housewarmings, and sympathy sends are all common—lily-free on request.",
      "Pre-delivery bouquet photo by SMS before the courier leaves.",
      "See the Harlem neighborhood guide for handoff notes, or the Manhattan borough page for citywide fees.",
    ],
    faqs: [
      {
        question: "Do you deliver flowers same-day in Harlem?",
        answer:
          "Yes. Petalswift delivers same-day flower delivery in Harlem when you order by 2:00pm ET. Express / Evening Rush is available until 6:30pm ET.",
      },
      {
        question: "How much is Harlem florist delivery?",
        answer:
          "Flat $15 under $100. FREE same-day hand delivery at $100+. No service or relay fees.",
      },
      {
        question: "Is there a Harlem flower shop I can walk into?",
        answer:
          "Petalswift’s office is in Jackson Heights and is not a walk-in Harlem shop. Bouquets are composed to order and delivered to Harlem addresses same-day.",
      },
    ],
  },
  {
    slug: "flower-delivery-bushwick-brooklyn-ny",
    title: "Flower Delivery Bushwick",
    description:
      "Bushwick flower delivery for lofts and walk-ups. $15 under $100 · FREE at $100+. Same-day by 2:00pm ET.",
    h1: "Flower delivery in Bushwick.",
    kicker: "Bushwick · Brooklyn",
    boroughSlug: "brooklyn",
    neighborhoodSlug: "bushwick",
    lead: "Warehouse lofts and walk-ups near Myrtle-Broadway. Buzzer codes belong in the note. Citywide delivery: $15 under $100, FREE at $100+.",
    details: [
      "Garden-style bouquets are a frequent weekend order.",
      "Order by 2:00pm ET for same-day; Express until 6:30pm ET.",
      "The Bushwick guide covers the handoff details.",
    ],
  },
  {
    slug: "free-same-day-flower-delivery-manhattan",
    title: "Free Same-Day Flower Delivery Manhattan | Petalswift",
    description:
      "Free same-day flower delivery in Manhattan on orders $100+. Under $100: flat $15. Express +$20 until 6:30pm ET.",
    h1: "Free same-day flower delivery in Manhattan ($100+).",
    kicker: "Manhattan · free at $100+",
    boroughSlug: "manhattan",
    lead: "Petalswift unlocks FREE same-day hand delivery automatically on Manhattan carts of $100 or more—no relay fees, no holiday surge lines.",
    details: [
      "Under $100: flat $15 Standard Same-Day Hand Delivery.",
      "Order by 2:00pm ET for hand delivery by 7:00pm.",
      "Express / Evening Rush +$20 until 6:30pm ET.",
      "Pre-delivery bouquet photo via SMS on every hand delivery.",
    ],
    faqs: [
      {
        question: "Is flower delivery free in Manhattan?",
        answer:
          "Yes on orders $100 or more. Under $100, delivery is a flat $15.",
      },
      {
        question: "Are there service fees?",
        answer:
          "Never. No service, relay, or holiday surge fees—tax shown before pay.",
      },
    ],
  },
  {
    slug: "late-evening-flower-delivery-nyc",
    title: "Late Evening Flower Delivery NYC",
    description:
      "Late evening flower delivery in NYC via 2-Hour Express / After-Hours Rush until 6:30pm ET. +$20 upgrade.",
    h1: "Late evening flower delivery across New York City.",
    kicker: "Express / Evening Rush · until 6:30pm ET",
    lead: "Missed the 2:00pm standard cutoff? Choose 2-Hour Express / After-Hours Rush for same-night hand delivery when partners have capacity.",
    details: [
      "Standard same-day closes at 2:00pm ET (deliver by 7:00pm).",
      "Express available until 6:30pm ET for +$20 ($35 total under $100).",
      "Ideal for Midtown lobbies, FiDi offices, and West Village dinner parties.",
      "Arrangements leave in water with a pre-delivery SMS photo.",
    ],
    faqs: [
      {
        question: "Can I get same-day flowers after 5pm in Manhattan?",
        answer:
          "Yes—select Express / Evening Rush when ordering up to 6:30pm ET time.",
      },
    ],
  },
  {
    slug: "flower-delivery-under-100-nyc",
    title: "Flower Delivery Under $100 NYC",
    description:
      "Flower delivery under $100 in NYC with a simple flat $15 fee—no hidden service or relay charges.",
    h1: "Flower delivery under $100 in NYC.",
    kicker: "Flat $15 · no hidden fees",
    lead: "Need a thoughtful send without clearing $100? Petalswift charges a single flat $15 for standard same-day hand delivery on carts under $100.",
    details: [
      "No relay or vague “service” fees at checkout.",
      "Upgrade to Express for +$20 (total $35 under $100).",
      "Hit $100+ and Free Same-Day Hand Delivery unlocks automatically.",
    ],
  },
  {
    slug: "no-hidden-fee-flower-delivery-los-angeles",
    title: "Los Angeles Flower Delivery — Coming Soon",
    description:
      "Los Angeles coming soon. Petalswift will publish City of LA area fees with no relay charges after a verified local partner is live. Join the launch list.",
    h1: "Los Angeles flower delivery — coming soon.",
    kicker: "City of Los Angeles · not orderable yet",
    cityName: "Los Angeles",
    lead: "LA service is not yet available. We will launch only after a verified local florist partner meets Petalswift’s quality and delivery standards—not overnight shipping from Queens. Planned fees will publish before you pay, with no relay charges.",
    details: [
      "Planned fees: Central / Eastside from $16; Westside / Valley $18 (published by area when live).",
      "Beverly Hills, Santa Monica, and West Hollywood stay outside City of LA limits.",
      "Join the launch list on /contact. NYC is the only orderable market today.",
    ],
    faqs: [
      {
        question: "Can I order Los Angeles flowers today?",
        answer:
          "No. Los Angeles is coming soon. Join the launch list, or order New York City delivery instead.",
      },
    ],
  },
  {
    slug: "2-hour-rush-flower-delivery-midtown-manhattan",
    title: "2 Hour Rush Flower Delivery Midtown Manhattan",
    description:
      "2-hour rush flower delivery in Midtown Manhattan via Petalswift Express until 6:30pm ET. +$20 upgrade.",
    h1: "2-hour rush flower delivery in Midtown Manhattan.",
    kicker: "Midtown · Express +$20",
    boroughSlug: "manhattan",
    neighborhoodSlug: "midtown",
    lead: "When a Midtown meeting or hotel amenity cannot wait, choose 2-Hour Express / After-Hours Rush—published +$20, never a surprise service line.",
    details: [
      "Available until 6:30pm ET when partners have capacity.",
      "Add lobby, suite, and recipient mobile for security desks.",
      "Standard option remains $15 under $100 or FREE at $100+.",
    ],
  },
  {
    slug: "same-day-birthday-flowers-upper-east-side",
    title: "Same Day Birthday Flowers Upper East Side",
    description:
      "Same-day birthday flowers for Upper East Side doorman buildings—$15 under $100, FREE at $100+, Express until 6:30pm.",
    h1: "Same-day birthday flowers on the Upper East Side.",
    kicker: "UES · birthday · same day",
    boroughSlug: "manhattan",
    neighborhoodSlug: "upper-east-side",
    match: { occasion: "birthday", sameDay: true },
    lead: "Doorman-ready birthday bouquets for the Upper East Side with pre-delivery photos and transparent delivery pricing.",
    details: [
      "Include desk instructions and apartment number.",
      "Order by 2:00pm ET; Express until 6:30pm ET.",
      "Lily-free options available for fragrance-sensitive homes.",
    ],
  },
  {
    slug: "flower-delivery-soho-nyc",
    title: "Flower Delivery SoHo NYC",
    description:
      "SoHo flower delivery for lofts and boutiques. Free same-day at $100+. Late evening Express until 6:30pm ET.",
    h1: "Flower delivery in SoHo, NYC.",
    kicker: "SoHo · Manhattan",
    boroughSlug: "manhattan",
    neighborhoodSlug: "soho",
    lead: "Cast-iron lofts and boutique hotels in SoHo—Petalswift delivers with freight-elevator notes and $15 / free $100+ pricing.",
    details: [
      "Add floor, freight elevator hours, and buzzer codes.",
      "Order by 2:00pm ET for standard; Express until 6:30pm.",
      "Pair with West Village dinner-party sends.",
    ],
  },
  {
    slug: "flower-delivery-financial-district-nyc",
    title: "Flower Delivery Financial District NYC",
    description:
      "Financial District flower delivery for offices and residences—after-5pm Express rush, free delivery at $100+.",
    h1: "Flower delivery in the Financial District.",
    kicker: "FiDi · Manhattan",
    boroughSlug: "manhattan",
    neighborhoodSlug: "financial-district",
    lead: "Wall Street lobbies and Battery Park residences—timed handoffs with security desk notes and Express until 6:30pm ET.",
    details: [
      "Name company, suite, and lobby security.",
      "Same-day flowers after 5pm: choose Express / Evening Rush.",
      "$15 under $100 · FREE at $100+.",
    ],
  },
  ...laMarketLandings,
  ...bouquetLandings,
];

export function getMarketLanding(slug: string) {
  return marketLandings.find((page) => page.slug === slug);
}

export function marketLandingPath(page: MarketLanding) {
  return `/${page.slug}`;
}

export function marketLandingLinks(page: MarketLanding) {
  const links: { href: string; label: string }[] = [
    { href: "/arrangements", label: "Shop arrangements" },
    { href: "/delivery", label: "Fees and windows" },
  ];
  if (page.serveBoth) {
    links.push(
      { href: "/nyc", label: "New York City" },
      { href: "/los-angeles", label: "Los Angeles" },
    );
  } else if (page.areaSlug) {
    links.push({ href: losAngeles.path, label: "Los Angeles guides" });
    links.push({
      href: `/los-angeles/${page.areaSlug}`,
      label: "Area delivery guide",
    });
    if (page.neighborhoodSlug) {
      const neighborhood = getLaNeighborhood(page.areaSlug, page.neighborhoodSlug);
      if (neighborhood) {
        links.push({
          href: laNeighborhoodPath(neighborhood),
          label: `${neighborhood.name} guide`,
        });
      }
    }
  } else {
    links.push({ href: "/nyc", label: "New York City guides" });
    if (page.boroughSlug) {
      links.push({
        href: `/nyc/${page.boroughSlug}`,
        label: "Borough delivery guide",
      });
    }
    if (page.boroughSlug && page.neighborhoodSlug) {
      const neighborhood = neighborhoods.find(
        (n) => n.boroughSlug === page.boroughSlug && n.slug === page.neighborhoodSlug,
      );
      if (neighborhood) {
        links.push({
          href: neighborhoodPath(neighborhood),
          label: `${neighborhood.name} guide`,
        });
      }
    }
  }

  if (bouquetLandings.some((item) => item.slug === page.slug)) {
    const bouquetWinners = [
      "flower-bouquets",
      "rose-bouquet",
      "birthday-flower-bouquet",
      "luxury-bouquets-nyc",
      "hand-tied-flower-bouquet",
      "lily-free-bouquets-nyc",
      "mixed-flower-bouquet",
    ];
    for (const winner of bouquetWinners) {
      if (winner === page.slug) continue;
      const other =
        bouquetLandings.find((item) => item.slug === winner) ??
        marketLandings.find((item) => item.slug === winner);
      if (!other) continue;
      links.push({ href: `/${other.slug}`, label: other.h1 });
      if (links.length >= 8) break;
    }
    links.push({ href: "/arrangements", label: "All flower arrangements" });
    links.push({ href: "/occasions/birthday", label: "Birthday flowers" });
    links.push({ href: "/flowers/roses", label: "Roses in the catalog" });
  }
  return links;
}

export function marketLandingFee(page: MarketLanding) {
  if (page.areaSlug || page.cityName === "Los Angeles") {
    if (page.areaSlug) {
      const area = getLaArea(page.areaSlug);
      return area ? { fee: area.fee, sameDayWindow: area.sameDayWindow } : null;
    }
    return null;
  }
  // NYC keyword pages use citywide cart pricing ($15 / free $100+), not legacy borough fees.
  if (page.boroughSlug || !page.cityName || page.cityName === "New York City") {
    const zone = page.boroughSlug
      ? deliveryFeeForBorough(page.boroughSlug)
      : null;
    return {
      fee: 15,
      label: "$15 under $100 · FREE at $100+",
      sameDayWindow: zone?.sameDayWindow ?? "Hand delivery by 7:00pm",
    };
  }
  return null;
}
