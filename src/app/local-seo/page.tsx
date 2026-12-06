import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { priorityNeighborhoods } from "@/lib/hyperlocal-seo";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Hyper-Local SEO Plan — NYC & LA Neighborhoods",
  description:
    "Petalswift hyper-local SEO priorities: neighborhood + free same-day / late evening keywords for NYC and City of Los Angeles—not broad national flower delivery terms.",
  alternates: { canonical: "/local-seo" },
  robots: { index: true, follow: true },
};

export default function LocalSeoPage() {
  const nyc1 = priorityNeighborhoods.filter((n) => n.city === "nyc" && n.phase === 1);
  const nyc2 = priorityNeighborhoods.filter((n) => n.city === "nyc" && n.phase === 2);
  const la1 = priorityNeighborhoods.filter((n) => n.city === "la" && n.phase === 1);
  const la2 = priorityNeighborhoods.filter((n) => n.city === "la" && n.phase === 2);

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Local SEO", path: "/local-seo" },
        ])}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Organic search strategy
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Win neighborhoods—not national head terms.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          Petalswift targets hyper-local neighborhood + high-intent modifiers
          (“free same day flower delivery [Neighborhood]”, “late night flower
          delivery [Neighborhood]”) instead of fighting 1-800-Flowers on broad
          “flower delivery” queries. {site.officialLine}
        </p>
      </section>

      <section className="site-shell grid gap-10 pb-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl text-ink">NYC Phase 1</h2>
          <ul className="mt-6 space-y-3 text-sm text-ink-soft">
            {nyc1.map((n) => (
              <li key={n.name} className="border-t border-line pt-3">
                {n.path ? (
                  <Link href={n.path} className="font-semibold text-leaf hover:underline">
                    {n.name}
                  </Link>
                ) : (
                  <span className="font-semibold text-ink">{n.name}</span>
                )}
                <span className="mt-1 block">{n.note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl text-ink">NYC Phase 2</h2>
          <ul className="mt-6 space-y-3 text-sm text-ink-soft">
            {nyc2.map((n) => (
              <li key={n.name} className="border-t border-line pt-3">
                {n.path ? (
                  <Link href={n.path} className="font-semibold text-leaf hover:underline">
                    {n.name}
                  </Link>
                ) : (
                  <span className="font-semibold text-ink">{n.name}</span>
                )}
                <span className="mt-1 block">{n.note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl text-ink">LA Phase 1 (City of LA)</h2>
          <ul className="mt-6 space-y-3 text-sm text-ink-soft">
            {la1.map((n) => (
              <li key={n.name} className="border-t border-line pt-3">
                {n.path ? (
                  <Link href={n.path} className="font-semibold text-leaf hover:underline">
                    {n.name}
                  </Link>
                ) : (
                  <span className="font-semibold text-ink">{n.name}</span>
                )}
                <span className="mt-1 block">{n.note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl text-ink">LA expansion (not claimed live)</h2>
          <p className="mt-3 text-sm text-ink-soft">
            {site.marketStatus.losAngeles}
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink-soft">
            {la2.map((n) => (
              <li key={n.name} className="border-t border-line pt-3">
                <span className="font-semibold text-ink">{n.name}</span>
                <span className="mt-1 block">{n.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-porcelain/60 py-16">
        <div className="site-shell max-w-3xl">
          <h2 className="font-display text-3xl text-ink">Three-part action plan</h2>
          <ol className="mt-8 list-decimal space-y-6 pl-5 text-sm leading-relaxed text-ink-soft md:text-base">
            <li>
              <strong className="text-ink">Upgrade neighborhood pages</strong> —
              unique local copy, hospitals/offices, FAQ schema for “How much is
              flower delivery to [Neighborhood]?”, partner bouquet photos. See{" "}
              <Link href="/nyc/manhattan/midtown" className="text-leaf hover:underline">
                Midtown
              </Link>
              ,{" "}
              <Link href="/nyc/manhattan/soho" className="text-leaf hover:underline">
                SoHo
              </Link>
              ,{" "}
              <Link
                href="/nyc/manhattan/financial-district"
                className="text-leaf hover:underline"
              >
                FiDi
              </Link>
              .
            </li>
            <li>
              <strong className="text-ink">Guides for gift buyers</strong> —{" "}
              <Link href="/guides" className="text-leaf hover:underline">
                hospital, hotel, and fee-comparison guides
              </Link>
              .
            </li>
            <li>
              <strong className="text-ink">Local backlinks &amp; indexing</strong> —{" "}
              <Link href="/sell/partner-badge" className="text-leaf hover:underline">
                Official Same-Day Partner badge
              </Link>{" "}
              for florist sites; submit{" "}
              <Link href="/sitemap.xml" className="text-leaf hover:underline">
                /sitemap.xml
              </Link>{" "}
              in Google Search Console and inspect Phase 1 URLs.
            </li>
          </ol>
          <p className="mt-8 text-sm text-ink-soft">
            High-intent keyword landings:{" "}
            <Link
              href="/free-same-day-flower-delivery-manhattan"
              className="text-leaf hover:underline"
            >
              free same-day Manhattan
            </Link>
            ,{" "}
            <Link
              href="/late-evening-flower-delivery-nyc"
              className="text-leaf hover:underline"
            >
              late evening NYC
            </Link>
            ,{" "}
            <Link
              href="/no-hidden-fee-flower-delivery-los-angeles"
              className="text-leaf hover:underline"
            >
              no hidden fee LA
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
