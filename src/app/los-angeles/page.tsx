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
    absolute: "Same-Day Flower Delivery Los Angeles | Petalswift",
  },
  description:
    "Same-day Petalswift flower delivery in the City of Los Angeles. Downtown to Studio City. Order by 4:00pm PT. Fees from $16. Beverly Hills and Santa Monica not included.",
  alternates: { canonical: "/los-angeles" },
  keywords: [
    "same day flower delivery Los Angeles",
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
          City of Los Angeles · launch market
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Same-day flower delivery in Los Angeles.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {site.officialLine} Petalswift serves the City of Los Angeles only—
          Beverly Hills and Santa Monica are outside this launch. Same-day LA
          orders are fulfilled by a local Los Angeles florist partner (not
          shipped overnight from the Jackson Heights office). Headquarters
          remains {site.address.streetAddress}, {site.address.addressLocality}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/order"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            How to order
          </Link>
          <Link
            href="/same-day-flower-delivery-los-angeles"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Same-day LA guide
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
                ${area.fee} · {area.sameDayWindow}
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
        secondaryLinks={[
          { href: "/occasions/get-well", label: "Get well" },
          { href: "/occasions/sympathy", label: "Sympathy" },
          { href: "/mothers-day", label: "Mother’s Day" },
          { href: "/google-business", label: "Google Business" },
        ]}
      />

      <div className="site-shell pb-24" />
    </div>
  );
}
