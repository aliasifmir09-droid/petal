import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { NeighborhoodOccasionLinks } from "@/components/NeighborhoodOccasionLinks";
import {
  getLaArea,
  laAreas,
  laNeighborhoodPath,
  laNeighborhoodsInArea,
  losAngeles,
} from "@/lib/los-angeles";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

type Props = {
  params: Promise<{ area: string }>;
};

export function generateStaticParams() {
  return laAreas.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area: slug } = await params;
  const area = getLaArea(slug);
  if (!area) return {};
  const path = `/los-angeles/${area.slug}`;
  const description =
    `${area.name} flower delivery Los Angeles — coming soon. Planned fee $${area.fee}. ${area.blurb}`.slice(
      0,
      160,
    );
  return {
    title: {
      absolute: `${area.name} Flower Delivery LA — Coming Soon | Petalswift`,
    },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${area.name} flower delivery | Petalswift`,
      description,
      url: `${site.url}${path}`,
    },
  };
}

export default async function LosAngelesAreaPage({ params }: Props) {
  const { area: slug } = await params;
  const area = getLaArea(slug);
  if (!area) notFound();
  const places = laNeighborhoodsInArea(area.slug);

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Los Angeles", path: "/los-angeles" },
            { name: area.name, path: `/los-angeles/${area.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${area.name} flower delivery (coming soon)`,
            description: area.blurb,
            url: `${site.url}/los-angeles/${area.slug}`,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: { "@type": "City", name: "Los Angeles" },
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: area.fee.toFixed(2),
              availability: "https://schema.org/PreOrder",
              description: `Planned delivery fee $${area.fee}. Same-day window ${area.sameDayWindow}. Not orderable until partner launch.`,
            },
          },
        ]}
      />
      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Los Angeles · {area.name} · coming soon
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          {area.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {area.blurb}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft md:text-base">
          {area.seoExtra}
        </p>
        <p className="mt-4 max-w-2xl rounded-xl border border-line bg-porcelain/70 p-4 text-sm text-ink-soft">
          {site.marketStatus.losAngeles} Need flowers now?{" "}
          <Link href="/order" className="font-semibold text-leaf hover:underline">
            Order NYC
          </Link>
          .
        </p>
        <dl className="mt-8 grid gap-3 border border-line bg-porcelain/70 p-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-ink-soft">Planned fee</dt>
            <dd className="mt-1 text-lg font-semibold text-ink">${area.fee}</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Planned window</dt>
            <dd className="mt-1 font-semibold text-ink">{area.sameDayWindow}</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Planned cutoff</dt>
            <dd className="mt-1 font-semibold text-ink">
              {losAngeles.orderCutoff}
            </dd>
          </div>
        </dl>
        <h2 className="font-display mt-12 text-3xl tracking-[-0.03em] text-ink">
          Neighborhoods in {area.name}
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {places.map((n) => (
            <li key={n.slug} className="border-b border-line pb-3">
              <Link
                href={laNeighborhoodPath(n)}
                className="font-semibold text-ink hover:text-leaf"
              >
                {n.name} flower delivery
              </Link>
              <p className="mt-1 text-sm text-ink-soft">{n.blurb}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-brand">
            Join the LA launch list
          </Link>
          <Link href="/los-angeles" className="btn-spark">
            All Los Angeles areas
          </Link>
        </div>
      </section>

      <NeighborhoodOccasionLinks placeName={area.name} />
    </div>
  );
}
