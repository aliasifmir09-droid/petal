import { boroughs, type Borough } from "@/lib/site";
import { deliveryFeeForBorough } from "@/lib/ops";

export type NeighborhoodGuide = {
  slug: string;
  name: string;
  boroughSlug: Borough["slug"];
  headline: string;
  blurb: string;
  tips: string[];
  landmarks: string[];
  keywords: string[];
  /** Hyper-local SEO priority (1 = Phase 1, 2 = Phase 2). */
  seoPhase?: 1 | 2;
  /**
   * Core ranking neighborhoods only (real local delivery notes).
   * Non-core pages stay live but are noindex until content is unique enough.
   */
  rankCore?: boolean;
  /** Common delivery ZIPs for this neighborhood (plain HTML for ranking). */
  zips?: string[];
  hospitals?: string[];
  offices?: string[];
  /** Extra unique paragraphs — keeps pages out of doorway territory. */
  localDetail?: string;
};

/** High-intent NYC neighborhood pages — unique copy per area (not doorway spam). */
export const neighborhoods: NeighborhoodGuide[] = [
  {
    slug: "midtown",
    name: "Midtown",
    boroughSlug: "manhattan",
    rankCore: true,
    headline: "Free same-day flower delivery in Midtown Manhattan ($100+).",
    blurb:
      "Hotel desks, corporate lobbies, and timed Midtown handoffs—Petalswift delivers vase-ready bouquets with clear recipient notes for doormen and concierges. Under $100: flat $15. $100+: FREE same-day. Express until 6:30pm ET.",
    localDetail:
      "Midtown buyers are often executive assistants ordering for client meetings near Grand Central, Rockefeller Center, or Times Square hotels. We text a pre-delivery bouquet photo before the courier leaves so you can approve the look before it hits the desk.",
    tips: [
      "Add lobby, suite, and recipient mobile number for faster Midtown handoffs.",
      "Order by 2:00pm ET for hand delivery by 7:00pm; Express / Evening Rush until 6:30pm ET.",
      "Corporate and hotel amenity sends are common—ask for note cards at checkout.",
      "For after-5pm arrivals, select 2-Hour Express / After-Hours Rush (+$20).",
    ],
    landmarks: ["Times Square hotels", "Grand Central offices", "Bryant Park area", "Rockefeller Center"],
    zips: ["10016", "10017", "10018", "10019", "10020", "10022", "10036"],
    hospitals: ["NYU Langone (Midtown East / East 30s)", "Mount Sinai (UES — nearby hospital sends)"],
    offices: ["Grand Central corridor", "Bryant Park towers", "Rockefeller Center"],
    keywords: [
      "Midtown flower delivery",
      "same day flower delivery Midtown Manhattan",
      "free same day flower delivery Midtown",
      "late evening flower delivery Midtown",
      "2 hour rush flower delivery Midtown Manhattan",
      "same day birthday flowers Midtown",
    ],
  },
  {
    slug: "upper-east-side",
    name: "Upper East Side",
    boroughSlug: "manhattan",
    rankCore: true,
    headline: "Upper East Side same-day florist delivery—free at $100+.",
    blurb:
      "Doorman buildings from Midtown to the park—UES deliveries need accurate buzzers and building notes. Flat $15 under $100, FREE at $100+, Express until 6:30pm ET.",
    localDetail:
      "Upper East Side orders skew anniversary, sympathy, and hospital-adjacent gifts near Museum Mile. Couriers log concierge handoffs in water—never a dry box left on a freezing stoop.",
    tips: [
      "Include doorman desk instructions and apartment number.",
      "Anniversary and sympathy sends are frequent—lily-free options available.",
      "Hospital desks (e.g. Mount Sinai): confirm unit flower policy before ordering.",
      "Order by 2:00pm ET for standard same-day; Express until 6:30pm ET.",
    ],
    landmarks: ["Museum Mile", "Doorman residences", "Park Avenue apartments"],
    zips: ["10021", "10028", "10065", "10075", "10128"],
    hospitals: ["Mount Sinai Hospital", "Lenox Hill Hospital"],
    offices: ["Park Avenue professional suites", "Madison Avenue offices"],
    keywords: [
      "Upper East Side flower delivery",
      "free same day flower delivery Upper East Side",
      "same day birthday flowers Upper East Side",
      "late evening flower delivery UES",
      "sympathy flowers same day Upper East Side",
    ],
  },
  {
    slug: "soho",
    name: "SoHo",
    boroughSlug: "manhattan",
    rankCore: true,
    headline: "SoHo same-day flower delivery for lofts and boutiques.",
    blurb:
      "Cast-iron lofts, boutique hotels, and gallery dinners in SoHo—Petalswift delivers garden-style and architectural bouquets with walk-up and freight-elevator notes. $15 under $100 · FREE at $100+ · Express +$20.",
    localDetail:
      "SoHo and nearby West Village share last-minute dinner-party demand. We prioritize handoffs that clear loft freight elevators and boutique hotel desks before evening seatings.",
    tips: [
      "Lofts: add floor, freight elevator hours, and buzzer code.",
      "Boutique hotels: guest name as registered + “hold at front desk.”",
      "Order by 2:00pm ET for standard; Express until 6:30pm for late evenings.",
      "Hand-tied and hatbox styles photograph well for SoHo entertaining.",
    ],
    landmarks: ["Broadway loft buildings", "Prince Street boutiques", "Cast-iron district"],
    hospitals: ["Nearby downtown urgent care — confirm before hospital sends"],
    offices: ["Creative agencies", "Showroom floors"],
    keywords: [
      "free same day flower delivery SoHo",
      "late night flower delivery SoHo",
      "same day birthday flowers SoHo",
      "2 hour rush flower delivery SoHo NYC",
    ],
  },
  {
    slug: "financial-district",
    name: "Financial District",
    boroughSlug: "manhattan",
    rankCore: true,
    headline: "Financial District same-day & after-work rush flower delivery.",
    blurb:
      "Office towers and FiDi residences—Petalswift handles timed lobby handoffs for assistants and after-5pm apology or celebration sends. Flat $15 under $100, FREE at $100+, Express until 6:30pm ET.",
    localDetail:
      "Financial District buyers often need 2-hour rush when a meeting runs late. Security desks want recipient company name and photo ID notes—add both in delivery instructions.",
    tips: [
      "Name the lobby security desk and company / suite.",
      "For after-5pm Manhattan arrivals, choose Express / Evening Rush.",
      "Order by 2:00pm ET for standard hand delivery by 7:00pm.",
      "Compact Signature sizes clear turnstiles and elevator lobbies cleanly.",
    ],
    landmarks: ["Wall Street offices", "Battery Park residences", "Water Street towers"],
    hospitals: ["NewYork-Presbyterian Lower Manhattan vicinity"],
    offices: ["Wall Street", "World Trade area offices", "Battery Park City"],
    keywords: [
      "late evening flower delivery Financial District",
      "same day flowers after 5pm FiDi",
      "2 hour rush flower delivery Financial District",
      "free same day flower delivery FiDi",
    ],
  },
  {
    slug: "upper-west-side",
    name: "Upper West Side",
    boroughSlug: "manhattan",
    rankCore: true,
    headline: "Upper West Side flower delivery, same day.",
    blurb:
      "Brownstones and high-rises near the park—Petalswift delivers composed bouquets across the Upper West Side with SMS/email tracking.",
    tips: [
      "Walk-ups: add floor and buzzer code in delivery notes.",
      "Weekend host gifts and birthday sends are popular—Signature size fits most UWS tables.",
      "Same-day cutoff is 2:00pm ET most days.",
    ],
    landmarks: ["Amsterdam Ave residences", "Lincoln Center area", "Central Park West"],
    keywords: ["Upper West Side flower delivery", "UWS same-day florist"],
  },
  {
    slug: "west-village",
    name: "West Village",
    boroughSlug: "manhattan",
    rankCore: true,
    headline: "West Village same-day flower delivery—free at $100+.",
    blurb:
      "Townhouses and walk-ups in the West Village need careful handoff notes. Petalswift delivers garden-style and lily-free options same day across downtown Manhattan with $15 / FREE $100+ / Express pricing.",
    localDetail:
      "West Village romance and thank-you sends spike Thursday–Saturday. Couriers call walk-ups; arrangements leave in water so stems stay fresh on narrow stoops.",
    tips: [
      "Add stoop vs. doorman preference and intercom details.",
      "Romance and thank-you bouquets are frequent—hand-tied styles travel well.",
      "Order by 2:00pm ET for standard; Express until 6:30pm ET for late evenings.",
      "Pair with SoHo loft deliveries when sending to nearby dinner parties.",
    ],
    landmarks: ["Bleecker Street", "Hudson Street townhouses", "Washington Square vicinity"],
    hospitals: ["Lenox Health Greenwich Village vicinity"],
    offices: ["Hudson Square studios", "Village professional offices"],
    keywords: [
      "free same day flower delivery West Village",
      "late night flower delivery West Village",
      "same day birthday flowers West Village",
      "anniversary bouquet delivery West Village",
    ],
  },
  {
    slug: "chelsea",
    name: "Chelsea",
    boroughSlug: "manhattan",
    rankCore: true,
    headline: "Chelsea flower delivery for galleries and homes.",
    blurb:
      "Gallery openings, loft dinners, and Chelsea residences—Petalswift delivers architectural and soft pastel arrangements with same-day Midtown-adjacent windows.",
    tips: [
      "Office and gallery lobbies: name the front desk contact.",
      "Architectural whites work well for Chelsea loft entertaining.",
      "Corporate gifting available with brand-safe note cards.",
    ],
    landmarks: ["Chelsea galleries", "High Line residences", "Office buildings west of 7th"],
    keywords: ["Chelsea flower delivery NYC", "gallery flowers Chelsea"],
  },
  {
    slug: "williamsburg",
    name: "Williamsburg",
    boroughSlug: "brooklyn",
    rankCore: true,
    headline: "Williamsburg same-day flower delivery—free at $100+.",
    blurb:
      "Lofts, walk-ups, and waterfront buildings—Petalswift delivers same-day flowers across Williamsburg. Citywide: $15 under $100, FREE at $100+, Express +$20 until 6:30pm ET.",
    tips: [
      "Many buildings need courier codes—add them in notes.",
      "Garden-style and lily-free bouquets are popular for weekend hosts.",
      "Order by 2:00pm ET for standard; Express until 6:30pm ET.",
    ],
    landmarks: ["Bedford Ave", "Waterfront towers", "McCarren vicinity"],
    keywords: [
      "free same day flower delivery Williamsburg",
      "late night flower delivery Williamsburg",
      "same-day florist Williamsburg Brooklyn",
    ],
  },
  {
    slug: "park-slope",
    name: "Park Slope",
    boroughSlug: "brooklyn",
    rankCore: true,
    headline: "Park Slope florist delivery, same day.",
    blurb:
      "Stoops and brownstones across Park Slope—Petalswift brings composed bouquets with clear fees and careful handoffs for walk-ups.",
    tips: [
      "Note stoop leave-vs-buzzer preferences for brownstones.",
      "Family celebrations and teacher gifts are common—Classic and Signature sizes fit well.",
      "Confirm Brooklyn ZIP for fee before payment.",
    ],
    landmarks: ["Prospect Park West", "7th Avenue shops", "Brownstone blocks"],
    keywords: ["Park Slope flower delivery", "Brooklyn brownstone florist"],
  },
  {
    slug: "brooklyn-heights",
    name: "Brooklyn Heights",
    boroughSlug: "brooklyn",
    rankCore: true,
    headline: "Brooklyn Heights same-day flower delivery.",
    blurb:
      "Historic blocks and waterfront views—Petalswift delivers elegant arrangements to Brooklyn Heights residences and offices same day when ordered by cutoff.",
    tips: [
      "Doorman and co-op desks: include recipient full name as listed.",
      "Sympathy and congratulations sends are frequent—ask for lily-free if needed.",
      "Same-day Brooklyn window shown at checkout.",
    ],
    landmarks: ["Promenade residences", "Montague Street", "Court Street offices"],
    keywords: ["Brooklyn Heights flower delivery", "same-day florist Brooklyn Heights"],
  },
  {
    slug: "dumbo",
    name: "DUMBO",
    boroughSlug: "brooklyn",
    rankCore: true,
    headline: "DUMBO flower delivery for lofts and offices.",
    blurb:
      "Waterfront lofts and tech offices in DUMBO—Petalswift delivers presentation-ready bouquets with timed handoff notes. $15 under $100 · FREE at $100+.",
    tips: [
      "Office floors need suite numbers and reception contacts.",
      "Architectural arrangements photograph well for loft entertaining.",
      "Order by 2:00pm ET for standard; Express until 6:30pm ET.",
    ],
    landmarks: ["Waterfront towers", "Bridge views apartments", "Jay Street offices"],
    keywords: [
      "free same day flower delivery DUMBO",
      "2 hour rush flower delivery DUMBO",
      "Brooklyn loft florist",
    ],
  },
  {
    slug: "astoria",
    name: "Astoria",
    boroughSlug: "queens",
    rankCore: true,
    headline: "Astoria same-day flower delivery—free at $100+.",
    blurb:
      "Close to our Queens atelier—Astoria gets some of Petalswift’s fastest same-day windows. Citywide delivery: $15 under $100, FREE at $100+, Express +$20.",
    tips: [
      "Walk-ups: add buzzer and floor details.",
      "Order by 2:00pm ET for hand delivery by 7:00pm.",
      "Taking orders from May 1, 2027.",
    ],
    landmarks: ["Ditmars residences", "Steinway corridor", "Astoria Park area"],
    keywords: [
      "free same day flower delivery Astoria",
      "late night flower delivery Astoria",
      "Queens florist Astoria same-day",
    ],
  },
  {
    slug: "long-island-city",
    name: "Long Island City",
    boroughSlug: "queens",
    rankCore: true,
    headline: "Long Island City same-day florist delivery.",
    blurb:
      "High-rises and waterfront towers in LIC—Petalswift delivers same-day bouquets with lobby-friendly packaging and $15 / free $100+ citywide pricing.",
    tips: [
      "Tower lobbies: include building name and package room instructions.",
      "Corporate studio gifts are common—Signature size recommended.",
      "Order by 2:00pm ET; Express until 6:30pm ET.",
    ],
    landmarks: ["Waterfront towers", "Court Square offices", "Vernon Blvd residences"],
    keywords: [
      "free same day flower delivery Long Island City",
      "2 hour rush flower delivery LIC",
      "Long Island City florist same-day",
    ],
  },
  {
    slug: "forest-hills",
    name: "Forest Hills",
    boroughSlug: "queens",
    rankCore: true,
    headline: "Forest Hills same-day flower delivery.",
    blurb:
      "Homes and co-ops in Forest Hills—Petalswift delivers composed bouquets with Queens fees and clear building notes.",
    tips: [
      "Co-op desks: list resident name exactly as on file.",
      "Holiday centerpieces and sympathy sprays available—order early for Christmas.",
      "Same-day cutoff 2:00pm ET most days.",
    ],
    landmarks: ["Austin Street area", "Forest Hills Gardens vicinity", "Queens Blvd residences"],
    keywords: ["Forest Hills flower delivery", "Queens florist Forest Hills"],
  },
  {
    slug: "flushing",
    name: "Flushing",
    boroughSlug: "queens",
    rankCore: true,
    headline: "Flushing flower delivery, same day.",
    blurb:
      "Family celebrations and congratulations across Flushing—Petalswift routes same-day Queens deliveries with transparent fees.",
    tips: [
      "Add language preference notes if helpful for building staff handoff.",
      "Grand size works well for family gatherings.",
      "Confirm Queens ZIP for fee and window.",
    ],
    landmarks: ["Main Street corridor", "Residential towers", "Family homes"],
    keywords: ["Flushing flower delivery", "same-day florist Flushing Queens"],
  },
  {
    slug: "riverdale",
    name: "Riverdale",
    boroughSlug: "bronx",
    rankCore: false,
    headline: "Riverdale same-day flower delivery.",
    blurb:
      "Homes and residences in Riverdale—Petalswift delivers composed bouquets across the Bronx with published fees and building-access notes.",
    tips: [
      "Gate and buzzer details help couriers on first attempt.",
      "Sympathy and congratulations are common—lily-free on request.",
      "Bronx same-day when ordered by 2:00pm ET.",
    ],
    landmarks: ["Riverdale residences", "Family homes", "Campus-area gifts"],
    keywords: ["Riverdale flower delivery", "Bronx florist Riverdale"],
  },
  {
    slug: "mott-haven",
    name: "Mott Haven",
    boroughSlug: "bronx",
    rankCore: false,
    headline: "Mott Haven florist delivery, same day.",
    blurb:
      "Lofts and new residences in Mott Haven—Petalswift delivers same-day flowers with Bronx windows and SMS updates.",
    tips: [
      "New buildings often need package-room instructions.",
      "Architectural styles suit loft entertaining.",
      "Order by 2:00pm ET for same-day Bronx delivery.",
    ],
    landmarks: ["Waterfront lofts", "Residential developments", "Local studios"],
    keywords: ["Mott Haven flower delivery", "South Bronx florist same-day"],
  },
  {
    slug: "st-george",
    name: "St. George",
    boroughSlug: "staten-island",
    rankCore: false,
    headline: "St. George Staten Island flower delivery.",
    blurb:
      "Ferry-adjacent St. George and nearby neighborhoods—Petalswift delivers with Staten Island fees and same-day options when ordered by cutoff.",
    tips: [
      "Staten Island fee starts higher—shown before checkout.",
      "Next-day is often smoothest on peak weekends; same-day still available most weekdays.",
      "Christmas Eve needs earlier ordering (11:00am ET cutoff).",
    ],
    landmarks: ["St. George ferry area", "Local residences", "Downtown SI offices"],
    keywords: ["St. George flower delivery", "Staten Island florist St George"],
  },
  {
    slug: "bushwick",
    name: "Bushwick",
    boroughSlug: "brooklyn",
    rankCore: false,
    headline: "Bushwick same-day flower delivery.",
    blurb:
      "Lofts, walk-ups, and studio buildings in Bushwick—Petalswift delivers composed bouquets with Brooklyn fees and same-day windows when ordered by cutoff.",
    tips: [
      "Many Bushwick buildings need a buzzer code—add it in delivery notes.",
      "Garden-style and lily-free bouquets travel well for weekend hosts.",
      "Order by 2:00pm ET for same-day Bushwick delivery.",
    ],
    landmarks: ["Myrtle-Broadway area", "Warehouse lofts", "Residential walk-ups"],
    keywords: ["Bushwick flower delivery", "same-day florist Bushwick Brooklyn"],
  },
  {
    slug: "harlem",
    name: "Harlem",
    boroughSlug: "manhattan",
    rankCore: false,
    headline: "Harlem same-day flower delivery — free at $100+.",
    blurb:
      "Brownstones and residences across Harlem—Petalswift delivers same-day bouquets with Manhattan fees ($15 under $100 · FREE at $100+), doorman notes, and a 2:00pm ET order cutoff most days.",
    localDetail:
      "Harlem orders often land on brownstone stoops near 125th Street, residential avenues, and campus-adjacent buildings. Couriers need a clear buzzer or doorman note—walk-ups without a code stall the first attempt. Celebrations, housewarmings, and sympathy sends are all common; lily-free options are available when fragrance matters indoors.",
    tips: [
      "Include buzzer, floor, or doorman instructions for the first handoff.",
      "Celebrations and sympathy sends are common—lily-free on request.",
      "Order by 2:00pm ET for hand delivery by 7:00pm; Express until 6:30pm ET.",
      "Pre-delivery bouquet photo by SMS before the courier leaves.",
    ],
    landmarks: [
      "125th Street corridor",
      "Brownstone blocks",
      "Residential avenues",
      "Morningside Heights edge",
    ],
    zips: ["10026", "10027", "10030", "10037", "10039"],
    hospitals: ["Harlem Hospital Center", "Mount Sinai (nearby UES hospital sends)"],
    offices: ["125th Street commercial corridor", "Residential co-op desks"],
    keywords: [
      "Harlem flower delivery",
      "same-day florist Harlem NYC",
      "flower delivery Harlem",
      "Harlem florist",
      "flower shop Harlem",
      "flower delivery Harlem NYC",
    ],
  },
  {
    slug: "tribeca",
    name: "Tribeca",
    boroughSlug: "manhattan",
    rankCore: true,
    headline: "Tribeca flower delivery — same-day, free at $100+.",
    blurb:
      "Loft buildings and Tribeca hotels—Petalswift delivers same-day bouquets with freight-elevator notes, concierge handoffs, and Manhattan pricing ($15 under $100 · FREE at $100+).",
    localDetail:
      "Tribeca orders often go to converted lofts near Hudson River Park and hotel desks by Chambers Street. Couriers need floor, freight hours, and a mobile for the recipient when the lobby is unstaffed after 6pm.",
    tips: [
      "Add freight elevator hours and floor for loft buildings.",
      "Hotel sends: guest name as registered + hold at front desk.",
      "Order by 2:00pm ET for hand delivery by 7:00pm; Express until 6:30pm ET.",
      "Pre-delivery bouquet photo by SMS before dispatch.",
    ],
    landmarks: ["Hudson River Park edge", "Chambers Street hotels", "Loft conversions"],
    zips: ["10007", "10013"],
    hospitals: ["NewYork-Presbyterian Lower Manhattan vicinity"],
    offices: ["Tribeca creative offices", "Film and media lofts"],
    keywords: [
      "Tribeca flower delivery",
      "same-day florist Tribeca",
      "flower delivery Tribeca NYC",
      "Tribeca florist",
    ],
  },
  {
    slug: "greenpoint",
    name: "Greenpoint",
    boroughSlug: "brooklyn",
    rankCore: false,
    headline: "Greenpoint flower delivery — same-day Brooklyn handoffs.",
    blurb:
      "Walk-ups and waterfront buildings in Greenpoint—Petalswift delivers same-day with buzzer codes, package-room notes, and Brooklyn fees ($15 under $100 · FREE at $100+).",
    localDetail:
      "Greenpoint shares last-mile routes with Williamsburg. Couriers need a working buzzer or door code; many buildings lack a staffed desk after early evening.",
    tips: [
      "Include buzzer or door code for walk-ups.",
      "Waterfront towers: name the package room when used.",
      "Order by 2:00pm ET for standard same-day; Express until 6:30pm ET.",
      "Hand-tied and hatbox styles suit Greenpoint dinner parties.",
    ],
    landmarks: ["Manhattan Avenue", "Waterfront towers", "McCarren Park edge"],
    zips: ["11222"],
    keywords: [
      "Greenpoint flower delivery",
      "same-day florist Greenpoint Brooklyn",
      "flower delivery Greenpoint",
    ],
  },
  {
    slug: "fort-greene",
    name: "Fort Greene",
    boroughSlug: "brooklyn",
    rankCore: false,
    headline: "Fort Greene flower delivery — same-day brownstones.",
    blurb:
      "Brownstones and co-ops around Fort Greene Park—Petalswift delivers same-day bouquets with stoop and vestibule notes. $15 under $100 · FREE at $100+.",
    localDetail:
      "Fort Greene and nearby Clinton Hill share brownstone stoops and co-op vestibules. Leave a clear phone number; many buildings do not accept unsupervised lobby drops.",
    tips: [
      "Name the stoop, vestibule, or co-op desk.",
      "Celebrations near BAM and Fort Greene Park are common.",
      "Order by 2:00pm ET; Express until 6:30pm ET when capacity allows.",
    ],
    landmarks: ["Fort Greene Park", "BAM corridor", "Brownstone blocks"],
    zips: ["11205", "11217"],
    keywords: [
      "Fort Greene flower delivery",
      "same-day florist Fort Greene Brooklyn",
      "flower delivery Fort Greene",
    ],
  },
  {
    slug: "cobble-hill",
    name: "Cobble Hill",
    boroughSlug: "brooklyn",
    rankCore: false,
    headline: "Cobble Hill flower delivery — same-day Brooklyn.",
    blurb:
      "Tree-lined Cobble Hill and nearby Carroll Gardens—same-day vase-ready bouquets with stoop notes and Brooklyn pricing.",
    localDetail:
      "Cobble Hill orders often land on brownstone stoops near Court Street. Couriers prefer a mobile for the recipient when no one answers the first buzz.",
    tips: [
      "Include stoop or basement entrance notes.",
      "Anniversary and host gifts are frequent.",
      "Order by 2:00pm ET for hand delivery by 7:00pm.",
    ],
    landmarks: ["Court Street", "Cobble Hill Park", "Brownstone streets"],
    zips: ["11201", "11231"],
    keywords: [
      "Cobble Hill flower delivery",
      "same-day florist Cobble Hill Brooklyn",
      "flower delivery Cobble Hill",
    ],
  },
  {
    slug: "sunnyside",
    name: "Sunnyside",
    boroughSlug: "queens",
    rankCore: false,
    headline: "Sunnyside flower delivery — same-day Queens.",
    blurb:
      "Sunnyside Gardens and nearby apartments—Petalswift delivers same-day from our Jackson Heights atelier with Queens fees and clear buzzer notes.",
    localDetail:
      "Sunnyside sits a short run from the atelier. Co-ops and garden apartments need accurate entrance notes; many buildings close early on weekends.",
    tips: [
      "Add courtyard or garden-apartment entrance details.",
      "Order by 2:00pm ET for same-day Queens delivery.",
      "Express until 6:30pm ET when capacity remains.",
    ],
    landmarks: ["Sunnyside Gardens", "Queens Boulevard corridor", "Skillman Avenue"],
    zips: ["11104"],
    keywords: [
      "Sunnyside flower delivery",
      "same-day florist Sunnyside Queens",
      "flower delivery Sunnyside NYC",
    ],
  },
  {
    slug: "ridgewood",
    name: "Ridgewood",
    boroughSlug: "queens",
    rankCore: false,
    headline: "Ridgewood flower delivery — same-day Queens.",
    blurb:
      "Walk-ups and co-ops across Ridgewood—same-day bouquets with buzzer codes, package rooms, and published Queens delivery fees.",
    localDetail:
      "Ridgewood borders Bushwick; couriers need a working intercom. Many buildings lack doormen—recipient mobile numbers prevent failed first attempts.",
    tips: [
      "Include intercom code and floor.",
      "Order by 2:00pm ET for standard same-day.",
      "Pre-delivery photo by SMS before the courier leaves.",
    ],
    landmarks: ["Myrtle Avenue", "Fresh Pond Road", "Residential walk-ups"],
    zips: ["11385"],
    keywords: [
      "Ridgewood flower delivery",
      "same-day florist Ridgewood Queens",
      "flower delivery Ridgewood NYC",
    ],
  },
  {
    slug: "fordham",
    name: "Fordham",
    boroughSlug: "bronx",
    rankCore: false,
    headline: "Fordham flower delivery — same-day Bronx.",
    blurb:
      "Campus-area and residential Fordham—Petalswift delivers same-day bouquets with Bronx fees ($15 under $100 · FREE at $100+) and clear lobby notes.",
    localDetail:
      "Fordham orders often serve families and campus-adjacent apartments near the Grand Concourse. Building desks need the recipient’s full name as registered.",
    tips: [
      "Name the lobby desk or apartment buzzer.",
      "Order by 2:00pm ET for same-day Bronx delivery.",
      "Express until 6:30pm ET when capacity allows.",
    ],
    landmarks: ["Fordham Road", "Grand Concourse residences", "Campus-adjacent apartments"],
    zips: ["10458", "10468"],
    keywords: [
      "Fordham flower delivery",
      "same-day florist Fordham Bronx",
      "flower delivery Fordham NYC",
    ],
  },
  {
    slug: "todt-hill",
    name: "Todt Hill",
    boroughSlug: "staten-island",
    rankCore: false,
    headline: "Todt Hill flower delivery — same-day Staten Island.",
    blurb:
      "Homes across Todt Hill—Petalswift delivers same-day with driveway and gate notes, published Staten Island fees, and SMS updates.",
    localDetail:
      "Todt Hill homes often sit behind gates or long driveways. Leave a gate code and a mobile so the courier can confirm the handoff without a second trip.",
    tips: [
      "Include gate code and driveway instructions.",
      "Order by 2:00pm ET for same-day Staten Island delivery.",
      "Peak holidays may need earlier ordering—confirm before pay.",
    ],
    landmarks: ["Residential hills", "Private driveways", "Family homes"],
    zips: ["10304"],
    keywords: [
      "Todt Hill flower delivery",
      "same-day florist Todt Hill Staten Island",
      "flower delivery Todt Hill",
    ],
  },
  {
    slug: "new-dorp",
    name: "New Dorp",
    boroughSlug: "staten-island",
    rankCore: false,
    headline: "New Dorp flower delivery — same-day Staten Island.",
    blurb:
      "New Dorp residences and celebrations—same-day bouquets with clear house numbers, published fees, and order-by 2:00pm ET windows.",
    localDetail:
      "New Dorp sends are often birthday and family celebrations. House numbers and cross streets help couriers on wider SI blocks.",
    tips: [
      "Add house number and nearest cross street.",
      "Order by 2:00pm ET for same-day delivery.",
      "Express until 6:30pm ET when capacity remains.",
    ],
    landmarks: ["New Dorp Lane", "Residential blocks", "Family homes"],
    zips: ["10306"],
    keywords: [
      "New Dorp flower delivery",
      "same-day florist New Dorp Staten Island",
      "flower delivery New Dorp",
    ],
  },
];

export function getNeighborhood(boroughSlug: string, neighborhoodSlug: string) {
  return neighborhoods.find(
    (n) => n.boroughSlug === boroughSlug && n.slug === neighborhoodSlug,
  );
}

export function neighborhoodsInBorough(boroughSlug: string) {
  return neighborhoods.filter((n) => n.boroughSlug === boroughSlug);
}

export function neighborhoodPath(n: NeighborhoodGuide) {
  return `/nyc/${n.boroughSlug}/${n.slug}`;
}

export function neighborhoodDelivery(n: NeighborhoodGuide) {
  const borough = boroughs.find((b) => b.slug === n.boroughSlug);
  const zone = deliveryFeeForBorough(n.boroughSlug);
  return { borough, zone };
}

export function slugifyNeighborhoodName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Product slugs suited to each Manhattan neighborhood (unique intent). */
const manhattanProductMap: Record<string, string[]> = {
  midtown: ["midtown-lily-tower", "manhattan-morning", "chelsea-citrus"],
  "upper-east-side": ["manhattan-morning", "west-village-whisper", "chelsea-tulip-run"],
  "upper-west-side": ["west-village-whisper", "manhattan-morning", "chelsea-tulip-run"],
  chelsea: ["chelsea-citrus", "chelsea-tulip-run", "manhattan-morning"],
  "west-village": ["west-village-whisper", "chelsea-tulip-run", "manhattan-morning"],
  soho: ["chelsea-citrus", "west-village-whisper", "manhattan-morning"],
  tribeca: ["manhattan-morning", "chelsea-citrus", "west-village-whisper"],
  "financial-district": ["midtown-lily-tower", "manhattan-morning", "chelsea-citrus"],
  harlem: ["manhattan-morning", "west-village-whisper", "chelsea-tulip-run"],
};

export function productSlugsForNeighborhood(n: NeighborhoodGuide) {
  if (n.boroughSlug === "manhattan" && manhattanProductMap[n.slug]) {
    return manhattanProductMap[n.slug];
  }
  return [] as string[];
}
