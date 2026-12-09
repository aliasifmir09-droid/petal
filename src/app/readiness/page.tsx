import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { OpsTruthBar } from "@/components/OpsTruthBar";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "Market Readiness | Petalswift NYC First Strategy",
  },
  description:
    "Honest Petalswift market readiness: NYC only until a real LA partner is live. Official line: orders May 1, 2027; 2:00pm ET standard / 6:30pm ET Express. One NAP, fee, and cutoff everywhere.",
  alternates: { canonical: "/readiness" },
  robots: { index: true, follow: true },
};

const markets = [
  {
    name: "New York City",
    site: "7/10",
    ops: "4/10",
    problem:
      "Coverage + pricing are clearer; still needs reviews, GBP, and pilot delivery proof.",
    next: "Win NYC first — 20+ pilot deliveries, verified reviews, courier photos.",
  },
  {
    name: "Los Angeles",
    site: "4/10",
    ops: "2/10",
    problem:
      "Coverage maps exist, but public partner proof (name, photos, hours) is not live yet.",
    next: "Signed partner + LA proof before any aggressive LA ads.",
  },
  {
    name: "Nationwide",
    site: "1/10",
    ops: "1/10",
    problem: "Not available. Broad national language is intentionally limited.",
    next: "Expand only after NYC proof and real LA operations.",
  },
];

const nycNeeds = [
  "Verified Google Business Profile with owned photos (NYC service area only)",
  "Identical NAP / fees / cutoff on every page, ad, and directory",
  "50–100 verified reviews as an early milestone (never invented)",
  "Delivery photos and customer-submitted bouquet photos after real handoffs",
  "Courier tracking + delivery confirmation",
  "Borough capacity and substitution clarity on peak days",
  "Corporate accounts (hotels, offices, restaurants, agents)",
  "Phone coverage during delivery hours",
];

const laNeeds = [
  "Signed Los Angeles florist / fulfillment partner (no LA open date until then)",
  "Working LA checkout — not just coverage maps",
  "Local flower sourcing and daily inventory in PT",
  "LA courier network and emergency remake plan",
  "LA-specific photography and reviews after real deliveries",
  "Coverage expansion only after City of LA works (Beverly Hills, Santa Monica later)",
];

const techNeeds = [
  "Real-time ZIP eligibility + capacity",
  "Inventory-aware product availability",
  "Florist routing by city",
  "Courier tracking with delivery photo",
  "Automatic SMS/email updates (already promised — wire end-to-end)",
  "Review request after every completed delivery",
  "Corporate gifting portal + recurring subscriptions",
];

/** Competitor-informed trust ladder — structure first, authority earned. */
const trustLadder = [
  {
    title: "1. One answer everywhere",
    detail:
      "Active market, ZIP coverage, cutoff, fees, phone, hours, and who fulfills — identical on homepage, About, LA pages, GBP, and checkout. One open date only: May 1, 2027 for NYC orders. Never publish a separate LA open date until a verified partner and checkout are live.",
  },
  {
    title: "2. NYC only until LA is real",
    detail:
      "Scotts Flowers, PlantShed, Dottie’s, and Pink Clover win with a live address, cutoffs, and fulfilled orders. Do not advertise LA checkout until a named partner, photos, hours, and payment path exist.",
  },
  {
    title: "3. Directories + Google Business",
    detail:
      "Claim and verify GBP with Jackson Heights NAP and five-borough service areas only. Match Yelp, Apple Maps, Bing, and florist directories. Suspend listings that invent LA-live or alternate open dates.",
  },
  {
    title: "4. Earn reviews after deliveries",
    detail:
      "Build real NYC order history, then request honest Google reviews and customer photos. Never invent ratings. Competitors’ 1,000+ reviews are years of fulfilled volume—not a page template.",
  },
  {
    title: "5. Useful catalog + local pages",
    detail:
      "Expand products, prices, occasion pages, borough pages, FAQs, delivery proof, and local partnerships after facts are locked—not before.",
  },
  {
    title: "6. Earn links",
    detail:
      "Venues, hotels, wedding planners, offices, hospitals, and local publications. Authority comes from mentions tied to real service—not more thin SEO URLs.",
  },
];

export default function ReadinessPage() {
  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Market readiness", path: "/readiness" },
        ])}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Honest status · {site.name}
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          The site must not look more mature than the operation.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          Safest launch position: a new NYC florist with focused same-day
          service; LA only through a verified local partner. Official line
          (every page, ad, and Google listing must match):{" "}
          <strong className="text-ink">{site.officialLine}</strong>
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          {site.howItWorks} {site.opsMaturity} {site.capacityNote}{" "}
          {site.laAdCaution}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/google-business"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            Google Business checklist
          </Link>
          <Link
            href="/launch"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Ranking plan
          </Link>
          <Link
            href="/policies"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Substitution &amp; freshness
          </Link>
        </div>
      </section>

      <OpsTruthBar />

      <section className="site-shell pb-16 pt-12">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Trust before more SEO pages
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft md:text-base">
          Ranking florists combine live operations, brand history, real reviews,
          local proof, catalogs, and useful city pages. Petalswift can copy their
          structure now; authority still has to be earned through fulfilled NYC
          orders.
        </p>
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {trustLadder.map((step) => (
            <li key={step.title} className="border border-line bg-porcelain/60 p-5">
              <h3 className="font-display text-xl tracking-[-0.02em] text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="site-shell pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Current readiness
        </h2>
        <div className="mt-8 overflow-x-auto border border-line">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-canvas text-[0.7rem] uppercase tracking-[0.14em] text-ink-soft">
              <tr>
                <th className="px-4 py-3 font-medium">Market</th>
                <th className="px-4 py-3 font-medium">Website</th>
                <th className="px-4 py-3 font-medium">Operations</th>
                <th className="px-4 py-3 font-medium">Main problem</th>
                <th className="px-4 py-3 font-medium">Next move</th>
              </tr>
            </thead>
            <tbody>
              {markets.map((m) => (
                <tr key={m.name} className="border-t border-line align-top">
                  <td className="px-4 py-4 font-semibold text-ink">{m.name}</td>
                  <td className="px-4 py-4 text-ink">{m.site}</td>
                  <td className="px-4 py-4 text-ink">{m.ops}</td>
                  <td className="px-4 py-4 text-ink-soft">{m.problem}</td>
                  <td className="px-4 py-4 text-ink-soft">{m.next}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="site-shell grid gap-10 pb-16 lg:grid-cols-3">
        <article className="border border-line bg-porcelain/60 p-6">
          <h2 className="font-display text-2xl tracking-[-0.02em] text-ink">
            Win NYC first
          </h2>
          <p className="mt-3 text-sm text-ink-soft">{site.marketStatus.nyc}</p>
          <ul className="mt-5 space-y-2 text-sm text-ink">
            {nycNeeds.map((item) => (
              <li key={item} className="border-t border-line pt-2">
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="border border-line bg-porcelain/60 p-6">
          <h2 className="font-display text-2xl tracking-[-0.02em] text-ink">
            Make LA real
          </h2>
          <p className="mt-3 text-sm text-ink-soft">{site.marketStatus.losAngeles}</p>
          <ul className="mt-5 space-y-2 text-sm text-ink">
            {laNeeds.map((item) => (
              <li key={item} className="border-t border-line pt-2">
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="border border-line bg-porcelain/60 p-6">
          <h2 className="font-display text-2xl tracking-[-0.02em] text-ink">
            Nationwide later
          </h2>
          <p className="mt-3 text-sm text-ink-soft">{site.marketStatus.nationwide}</p>
          <ul className="mt-5 space-y-2 text-sm text-ink">
            {techNeeds.map((item) => (
              <li key={item} className="border-t border-line pt-2">
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="site-shell pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          SEOptimer follow-ups
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft md:text-base">
          On-page and GEO already score well. Remaining gaps are mostly off-page
          and DNS—not more neighborhood pages.
        </p>
        <ul className="mt-6 max-w-2xl space-y-3 text-sm text-ink">
          <li className="border-t border-line pt-3">
            <strong>High:</strong> link building — local citations, press, and
            directory NAP matches (see{" "}
            <Link href="/press" className="text-leaf hover:underline">
              /press
            </Link>
            ).
          </li>
          <li className="border-t border-line pt-3">
            <strong>Medium:</strong> homepage title / H1 / meta now share
            “same-day flower delivery” + “New York City”.
          </li>
          <li className="border-t border-line pt-3">
            <strong>Ops:</strong> GA4 env on Vercel, SPF/DMARC DNS, real social
            profiles before filling <code className="text-ink-soft">sameAs</code>.
          </li>
        </ul>
      </section>

      <section className="site-shell border border-line bg-leaf px-6 py-10 text-porcelain md:px-10 mb-24">
        <h2 className="font-display text-3xl tracking-[-0.03em] md:text-4xl">
          Direct conclusion
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-porcelain/85 md:text-base">
          Petalswift is strongest in brand concept, product presentation, and SEO
          structure. It is weakest in proof, local LA operations, and (previously)
          launch consistency. Strategy: lock one ops line, win NYC, stand up a
          real LA partner, then build a vetted multi-city florist network—only
          then claim nationwide leadership.
        </p>
      </section>
    </div>
  );
}
