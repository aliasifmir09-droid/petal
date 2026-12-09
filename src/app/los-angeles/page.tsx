import type { Metadata } from "next";
import Link from "next/link";
import { CityEntityGuide } from "@/components/CityEntityGuide";
import { JsonLd } from "@/components/JsonLd";
import { LocalNap } from "@/components/LocalNap";
import {
  laCampuses,
  laFaqs,
  laHospitals,
  laNeighborhoodsHighlight,
} from "@/lib/local-entities";
import {
  laAreas,
  laNeighborhoodsInArea,
  laNeighborhoodPath,
  losAngeles,
} from "@/lib/los-angeles";
import { site } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchemaFrom,
  flowerDeliveryServiceSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "Los Angeles Flower Delivery — Coming Soon | Petalswift",
  },
  description:
    "Los Angeles coming soon. Petalswift will launch City of LA same-day only after a verified local florist partner meets our standards. Join the launch list. Beverly Hills and Santa Monica not included.",
  alternates: { canonical: "/los-angeles" },
  keywords: [
    "Los Angeles flower delivery coming soon",
    "LA florist delivery",
    "Hollywood flower delivery",
    "Silver Lake flowers",
    "Los Angeles hospital flower delivery",
  ],
};

export default function LosAngelesIndexPage() {
  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Los Angeles flower delivery", path: "/los-angeles" },
          ]),
          flowerDeliveryServiceSchema(),
          faqSchemaFrom(laFaqs),
        ]}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          City of Los Angeles · not orderable yet
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Los Angeles coming soon.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {site.marketStatus.losAngeles} These pages are neighborhood coverage
          maps for planning—not an active order surface. Beverly Hills and Santa
          Monica are outside City of LA limits. NYC is the only orderable
          market. NYC orders open {site.ordersStartDate} with cutoff{" "}
          {site.orderCutoff}—that date is for New York City, not Los Angeles.
        </p>
        <p className="mt-4 max-w-2xl rounded-xl border border-line bg-porcelain/70 p-4 text-sm text-ink-soft">
          Before LA goes live you will see: partner shop name, local photos,
          hours, and support coverage on this page. Until then, do not expect
          same-day LA checkout.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            Join the LA launch list
          </Link>
          <Link
            href="/order"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Order NYC instead
          </Link>
        </div>
      </section>

      <section className="site-shell grid gap-8 pb-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-8 md:grid-cols-2">
          {laAreas.map((area) => (
            <div key={area.slug} className="border border-line bg-porcelain/70 p-6">
              <h2 className="font-display text-2xl tracking-[-0.02em] text-ink">
                <Link href={`/los-angeles/${area.slug}`} className="hover:text-leaf">
                  {area.name}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{area.blurb}</p>
              <p className="mt-2 text-sm font-semibold text-ink">
                Planned when live: ${area.fee} · {area.sameDayWindow}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                Not orderable yet — coverage map only.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {laNeighborhoodsInArea(area.slug).map((n) => (
                  <li key={n.slug}>
                    <Link
                      href={laNeighborhoodPath(n)}
                      className="font-semibold text-leaf hover:underline"
                    >
                      {n.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <LocalNap />
      </section>

      <CityEntityGuide
        cityLabel="Los Angeles"
        cutoff={losAngeles.orderCutoff}
        neighborhoods={laNeighborhoodsHighlight}
        neighborhoodHref="/los-angeles"
        hospitals={laHospitals}
        campuses={laCampuses}
        faqs={laFaqs}
        comingSoon
        secondaryLinks={[
          { href: "/contact", label: "Join launch list" },
          { href: "/order", label: "Order NYC" },
          { href: "/mothers-day", label: "Mother’s Day NYC" },
          { href: "/google-business", label: "Google Business" },
        ]}
      />

      <div className="site-shell pb-24" />
    </div>
  );
}
