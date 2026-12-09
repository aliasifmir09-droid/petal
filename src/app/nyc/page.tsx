import type { Metadata } from "next";
import Link from "next/link";
import { CityEntityGuide } from "@/components/CityEntityGuide";
import { DeliveryChecker } from "@/components/DeliveryChecker";
import { JsonLd } from "@/components/JsonLd";
import { LocalNap } from "@/components/LocalNap";
import {
  nycCampuses,
  nycFaqs,
  nycHospitals,
  nycNeighborhoodsHighlight,
} from "@/lib/local-entities";
import { boroughs, site } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchemaFrom,
  flowerDeliveryServiceSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "NYC Flower Delivery Guides — 5 Boroughs | Petalswift",
  },
  description:
    "Borough and neighborhood flower delivery guides for NYC. Fees, windows, hospitals, and handoff notes. Order hub: flower delivery NYC — FREE at $100+.",
  alternates: { canonical: "/nyc" },
  keywords: [
    "NYC flower delivery guides",
    "same day flower delivery NYC",
    "flower delivery Manhattan",
    "Brooklyn flower delivery",
    "Queens florist",
    "Harlem flower delivery",
    "NYC hospital flower delivery",
  ],
};

export default function NycIndexPage() {
  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "NYC flower delivery", path: "/nyc" },
          ]),
          flowerDeliveryServiceSchema(),
          faqSchemaFrom(nycFaqs),
        ]}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          New York City · five boroughs
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          New York City flower delivery guides by borough.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {site.officialLine} {site.marketStatus.nyc} Delivery is $
          {site.deliveryFeeFrom} under ${site.freeDeliveryThreshold}, FREE at $
          {site.freeDeliveryThreshold}+, with Express +$20 until {site.rushCutoff}.
          For the main commercial page, see{" "}
          <Link
            href="/flower-delivery-nyc"
            className="font-semibold text-leaf hover:underline"
          >
            flower delivery NYC
          </Link>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/nyc/manhattan"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            Same-day Manhattan
          </Link>
          <Link
            href="/flower-delivery-nyc"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Flower delivery NYC
          </Link>
          <Link
            href="/order"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            How to order
          </Link>
          <Link
            href="/delivery"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Fees &amp; windows
          </Link>
        </div>
      </section>

      <section className="site-shell grid gap-8 pb-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {boroughs.map((borough) => (
            <Link
              key={borough.slug}
              href={`/nyc/${borough.slug}`}
              className="group border border-line bg-porcelain/70 p-5 transition-colors hover:border-leaf"
            >
              <h2 className="font-display text-2xl tracking-[-0.02em] text-ink">
                {borough.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {borough.seoExtra}
              </p>
              <span className="mt-4 inline-flex text-sm text-leaf underline-offset-4 group-hover:underline">
                {borough.name} delivery →
              </span>
            </Link>
          ))}
        </div>
        <div className="space-y-6">
          <LocalNap />
          <DeliveryChecker />
        </div>
      </section>

      <CityEntityGuide
        cityLabel="New York City"
        cutoff={site.orderCutoff}
        neighborhoods={nycNeighborhoodsHighlight}
        neighborhoodHref="/delivery-zips"
        hospitals={nycHospitals}
        campuses={nycCampuses}
        faqs={nycFaqs}
        secondaryLinks={[
          { href: "/flower-delivery-nyc", label: "Flower delivery NYC" },
          { href: "/flower-delivery-harlem-nyc", label: "Harlem" },
          { href: "/christmas", label: "Christmas" },
          { href: "/mothers-day", label: "Mother’s Day" },
          { href: "/occasions/get-well", label: "Get well" },
          { href: "/google-business", label: "Google Business" },
        ]}
      />

      <div className="site-shell pb-24" />
    </div>
  );
}
