import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { NeighborhoodOccasionLinks } from "@/components/NeighborhoodOccasionLinks";
import { laNeighborhoodFaqs } from "@/lib/hyperlocal-seo";
import {
  getLaArea,
  getLaNeighborhood,
  laNeighborhoodPath,
  laNeighborhoods,
  laNeighborhoodsInArea,
  laZipsForNeighborhood,
  losAngeles,
} from "@/lib/los-angeles";
import { site } from "@/lib/site";
import { breadcrumbSchema, faqSchemaFrom } from "@/lib/structured-data";

type Props = {
  params: Promise<{ area: string; neighborhood: string }>;
};

export function generateStaticParams() {
  return laNeighborhoods.map((n) => ({
    area: n.areaSlug,
    neighborhood: n.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area, neighborhood } = await params;
  const n = getLaNeighborhood(area, neighborhood);
  if (!n) return {};
  const path = laNeighborhoodPath(n);
  const description =
    `${n.name} flower delivery Los Angeles — coming soon. Planned City of LA coverage. ${n.blurb}`.slice(
      0,
      160,
    );
  return {
    title: {
      absolute: `${n.name} Flower Delivery Los Angeles — Coming Soon | Petalswift`,
    },
    description,
    alternates: {
      canonical: path,
      languages: { "en-US": path, "x-default": path },
    },
    openGraph: {
      title: `${n.name} Flower Delivery LA — Coming Soon`,
      description,
      url: `${site.url}${path}`,
    },
  };
}

export default async function LosAngelesNeighborhoodPage({ params }: Props) {
  const { area, neighborhood } = await params;
  const n = getLaNeighborhood(area, neighborhood);
  if (!n) notFound();
  const zone = getLaArea(n.areaSlug);
  if (!zone) notFound();
  const siblings = laNeighborhoodsInArea(n.areaSlug).filter(
    (s) => s.slug !== n.slug,
  );
  const zips = laZipsForNeighborhood(n);
  const faqs = laNeighborhoodFaqs(n.name, zone.fee, zone.sameDayWindow);

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Los Angeles", path: "/los-angeles" },
            { name: zone.name, path: `/los-angeles/${zone.slug}` },
            { name: n.name, path: laNeighborhoodPath(n) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${n.name} flower delivery Los Angeles (coming soon)`,
            description: n.blurb,
            url: `${site.url}${laNeighborhoodPath(n)}`,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: {
              "@type": "Place",
              name: `${n.name}, Los Angeles, CA`,
            },
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: zone.fee.toFixed(2),
              availability: "https://schema.org/PreOrder",
              description: `Planned delivery fee $${zone.fee}. Planned same-day window ${zone.sameDayWindow}. Not orderable until partner launch.`,
            },
          },
          faqSchemaFrom(faqs),
        ]}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          {n.name} · Los Angeles · coming soon · not orderable
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          {n.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {n.blurb}
        </p>
        {n.localDetail ? (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft md:text-base">
            {n.localDetail}
          </p>
        ) : null}
        <p className="mt-4 max-w-2xl rounded-xl border border-line bg-porcelain/70 p-4 text-sm text-ink-soft">
          {site.marketStatus.losAngeles} NYC is the only orderable market —
          orders open {site.ordersStartDate}, cutoff {site.orderCutoff}.
        </p>

        <dl className="mt-8 grid gap-3 border border-line bg-porcelain/70 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-ink-soft">Planned fee</dt>
            <dd className="mt-1 text-lg font-semibold text-ink">${zone.fee}</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Planned window</dt>
            <dd className="mt-1 font-semibold text-ink">{zone.sameDayWindow}</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Planned cutoff</dt>
            <dd className="mt-1 font-semibold text-ink">
              {losAngeles.orderCutoff}
            </dd>
          </div>
          <div>
            <dt className="text-ink-soft">Coverage ZIPs</dt>
            <dd className="mt-1 font-semibold text-ink">
              {zips.length ? zips.join(", ") : "City of LA only"}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-brand">
            Join the LA launch list
          </Link>
          <Link href="/order" className="btn-spark">
            Order NYC instead
          </Link>
          <a
            href={`tel:${site.phone}`}
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink hover:border-ink/35"
          >
            Call {site.phoneDisplay}
          </a>
        </div>
      </section>

      <NeighborhoodOccasionLinks placeName={n.name} />

      {(n.hospitals?.length || n.offices?.length) ? (
        <section className="site-shell grid gap-8 pb-14 md:grid-cols-2">
          {n.hospitals?.length ? (
            <div className="border border-line bg-porcelain/50 p-5">
              <h2 className="font-display text-2xl text-ink">
                Hospitals near {n.name}
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                {n.hospitals.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {n.offices?.length ? (
            <div className="border border-line bg-porcelain/50 p-5">
              <h2 className="font-display text-2xl text-ink">
                Offices &amp; handoff notes
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                {n.offices.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      <section className="border-y border-line bg-porcelain/60 py-16">
        <div className="site-shell grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl tracking-[-0.03em] text-ink">
              Delivery notes for {n.name}
            </h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink-soft">
              {n.tips.map((tip) => (
                <li key={tip} className="border-l-2 border-leaf/40 pl-4">
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl tracking-[-0.03em] text-ink">
              Nearby landmarks
            </h2>
            <ul className="mt-6 space-y-2 text-sm text-ink-soft">
              {n.landmarks.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-soft">
              Area guide:{" "}
              <Link
                href={`/los-angeles/${zone.slug}`}
                className="font-semibold text-leaf hover:underline"
              >
                {zone.name}
              </Link>
              {" · "}
              <Link
                href="/los-angeles"
                className="font-semibold text-leaf hover:underline"
              >
                All Los Angeles
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="site-shell max-w-3xl space-y-8 py-16">
        <h2 className="font-display text-3xl text-ink">
          {n.name} flower delivery FAQ
        </h2>
        {faqs.map((faq) => (
          <article key={faq.question} className="border-b border-line pb-6">
            <h3 className="font-display text-2xl text-ink">{faq.question}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
              {faq.answer}
            </p>
          </article>
        ))}
      </section>

      {siblings.length > 0 ? (
        <section className="site-shell pb-20">
          <h2 className="font-display text-3xl text-ink">
            More {zone.name} neighborhoods
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link
                  href={laNeighborhoodPath(s)}
                  className="inline-flex border border-line px-4 py-2 text-sm text-ink hover:border-leaf hover:text-leaf"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
