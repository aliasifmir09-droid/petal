import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactEmail } from "@/components/ContactEmail";
import { JsonLd } from "@/components/JsonLd";
import { NeighborhoodOccasionLinks } from "@/components/NeighborhoodOccasionLinks";
import { products } from "@/lib/catalog";
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from "@/lib/checkout-delivery";
import { nycNeighborhoodFaqs } from "@/lib/hyperlocal-seo";
import {
  getNeighborhood,
  neighborhoodDelivery,
  neighborhoodPath,
  neighborhoods,
  neighborhoodsInBorough,
  productSlugsForNeighborhood,
} from "@/lib/neighborhoods";
import { marketLandings } from "@/lib/market-landings";
import { getFeaturedSellersForBorough } from "@/lib/sellers";
import { site } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchemaFrom,
  itemListSchema,
  productSchema,
} from "@/lib/structured-data";

type Props = {
  params: Promise<{ borough: string; neighborhood: string }>;
};

export function generateStaticParams() {
  return neighborhoods.map((n) => ({
    borough: n.boroughSlug,
    neighborhood: n.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { borough: boroughSlug, neighborhood: neighborhoodSlug } = await params;
  const n = getNeighborhood(boroughSlug, neighborhoodSlug);
  if (!n) return {};
  const title = {
    absolute: `${n.name} Flower Delivery | Petalswift`,
  };
  const description = `Flower delivery in ${n.name}. $${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD} · FREE at $${FREE_DELIVERY_THRESHOLD}+. Order by ${site.orderCutoff}. ${n.blurb}`.slice(
    0,
    160,
  );
  return {
    title,
    description,
    keywords: n.keywords,
    robots: n.rankCore === false ? { index: false, follow: true } : undefined,
    alternates: {
      canonical: neighborhoodPath(n),
      languages: {
        "en-US": neighborhoodPath(n),
        "x-default": neighborhoodPath(n),
      },
    },
    openGraph: {
      title: `${n.name} Flower Delivery | Petalswift`,
      description,
      url: `${site.url}${neighborhoodPath(n)}`,
    },
  };
}

export default async function NeighborhoodPage({ params }: Props) {
  const { borough: boroughSlug, neighborhood: neighborhoodSlug } = await params;
  const n = getNeighborhood(boroughSlug, neighborhoodSlug);
  if (!n) notFound();

  const { borough, zone } = neighborhoodDelivery(n);
  if (!borough || !zone) notFound();

  const siblings = neighborhoodsInBorough(n.boroughSlug).filter(
    (s) => s.slug !== n.slug,
  );
  const faqs = nycNeighborhoodFaqs(n.name);
  const preferredSlugs = productSlugsForNeighborhood(n);
  const featured =
    preferredSlugs.length > 0
      ? preferredSlugs
          .map((slug) => products.find((p) => p.slug === slug))
          .filter((p): p is (typeof products)[number] => Boolean(p))
          .slice(0, 3)
      : products.filter((p) => p.bestseller).slice(0, 3);
  const shops = getFeaturedSellersForBorough(n.boroughSlug).slice(0, 2);
  const keywordLanding = marketLandings.find(
    (page) =>
      page.boroughSlug === n.boroughSlug && page.neighborhoodSlug === n.slug,
  );
  const listSlugs =
    preferredSlugs.length > 0 ? preferredSlugs : featured.map((p) => p.slug);
  const productSchemas = listSlugs
    .map((slug) => productSchema(slug))
    .filter(
      (schema): schema is NonNullable<ReturnType<typeof productSchema>> =>
        Boolean(schema),
    );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Same-day flower delivery in ${n.name}, ${borough.name}`,
    provider: {
      "@type": "Florist",
      name: site.name,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.streetAddress,
        addressLocality: site.address.addressLocality,
        addressRegion: site.address.addressRegion,
        postalCode: site.address.postalCode,
        addressCountry: site.address.addressCountry,
      },
    },
    areaServed: {
      "@type": "Place",
      name: `${n.name}, ${borough.name}, NY`,
    },
    description: n.blurb,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: String(STANDARD_DELIVERY_FEE),
      description: `$${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD}; FREE at $${FREE_DELIVERY_THRESHOLD}+. Same-day window ${zone.sameDayWindow}.`,
    },
  };

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "NYC", path: "/nyc" },
            { name: borough.name, path: `/nyc/${borough.slug}` },
            { name: n.name, path: neighborhoodPath(n) },
          ]),
          serviceSchema,
          faqSchemaFrom(faqs),
          itemListSchema(listSlugs),
          ...productSchemas,
        ]}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          {borough.name} · {n.name} flower delivery · same-day · orders{" "}
          {site.ordersStartDate}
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
        <p className="mt-4 text-sm text-ink-soft">
          Order by {site.orderCutoff} for hand delivery by {site.deliveryBy}.
          Express until {site.rushCutoff}. Call{" "}
          <a href={`tel:${site.phone}`} className="font-semibold text-leaf hover:underline">
            {site.phoneDisplay}
          </a>
          .
        </p>

        <dl className="mt-8 grid gap-3 border border-line bg-porcelain/70 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-ink-soft">Delivery</dt>
            <dd className="mt-1 text-lg font-semibold text-ink">
              ${STANDARD_DELIVERY_FEE} / FREE ${FREE_DELIVERY_THRESHOLD}+
            </dd>
          </div>
          <div>
            <dt className="text-ink-soft">Same-day window</dt>
            <dd className="mt-1 font-semibold text-ink">{zone.sameDayWindow}</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Cutoffs</dt>
            <dd className="mt-1 font-semibold text-ink">
              {site.orderCutoff} · Express {site.rushCutoff}
            </dd>
          </div>
          <div>
            <dt className="text-ink-soft">Coverage ZIPs</dt>
            <dd className="mt-1 font-semibold text-ink">
              {n.zips?.length ? n.zips.join(", ") : "Confirm ZIP before pay"}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          {n.boroughSlug === "manhattan" ? (
            <Link href="/nyc/manhattan" className="btn-brand">
              Order Manhattan flowers
            </Link>
          ) : (
            <Link href="/arrangements" className="btn-brand">
              Shop arrangements
            </Link>
          )}
          {keywordLanding ? (
            <Link href={`/${keywordLanding.slug}`} className="btn-spark">
              {n.name} flower delivery
            </Link>
          ) : (
            <Link href="/cart" className="btn-spark">
              Open cart
            </Link>
          )}
          <a
            href={`tel:${site.phone}`}
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink hover:border-ink/35"
          >
            Call {site.phoneDisplay}
          </a>
        </div>
        {n.boroughSlug === "manhattan" ? (
          <p className="mt-4 text-sm text-ink-soft">
            Manhattan ordering hub:{" "}
            <Link
              href="/nyc/manhattan"
              className="font-semibold text-leaf hover:underline"
            >
              Manhattan Flower Delivery
            </Link>
            — fees, ZIP checker, and checkout.
          </p>
        ) : null}
      </section>

      <NeighborhoodOccasionLinks placeName={n.name} />

      {(n.hospitals?.length || n.offices?.length) ? (
        <section className="site-shell grid gap-8 pb-14 md:grid-cols-2">
          {n.hospitals?.length ? (
            <div className="border border-line bg-porcelain/50 p-5">
              <h2 className="font-display text-2xl text-ink">
                Hospitals &amp; care desks near {n.name}
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                {n.hospitals.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ink-soft">
                Confirm unit flower policies before hospital sends.{" "}
                <Link
                  href="/guides/mount-sinai-hospital-flower-delivery-nyc"
                  className="font-semibold text-leaf hover:underline"
                >
                  Mount Sinai guide
                </Link>
              </p>
            </div>
          ) : null}
          {n.offices?.length ? (
            <div className="border border-line bg-porcelain/50 p-5">
              <h2 className="font-display text-2xl text-ink">
                Office hubs &amp; handoff notes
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
              Ordering tips for {n.name}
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
              Office: {site.address.streetAddress}. Email{" "}
              <ContactEmail className="text-leaf hover:underline" /> or see{" "}
              <Link
                href="/delivery"
                className="font-semibold text-leaf hover:underline"
              >
                delivery &amp; pricing
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="site-shell py-16">
        <h2 className="font-display text-3xl text-ink">
          Partner bouquets for {n.name}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-ink-soft">
          Arrangements composed by local marketplace partners—photos represent
          real styles we fulfill for {borough.name} ZIPs.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {featured.map((product) => (
            <Link
              key={product.slug}
              href={`/shop/${product.slug}`}
              className="group border border-line bg-porcelain/40"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-mist/30">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
              </div>
              <div className="p-4">
                <p className="font-display text-xl text-ink">{product.name}</p>
                <p className="mt-1 text-sm text-ink-soft">From ${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
        {shops.length > 0 ? (
          <ul className="mt-8 space-y-2 text-sm text-ink-soft">
            {shops.map((shop) => (
              <li key={shop.slug}>
                Sold with{" "}
                <Link
                  href={`/sell/shops/${shop.slug}`}
                  className="font-semibold text-leaf hover:underline"
                >
                  {shop.name}
                </Link>
                {shop.neighborhood ? ` · ${shop.neighborhood}` : ""}
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <section className="site-shell max-w-3xl space-y-8 pb-16">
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
        <section className="site-shell py-16">
          <h2 className="font-display text-3xl text-ink">
            More {borough.name} neighborhoods
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link
                  href={neighborhoodPath(s)}
                  className="inline-flex border border-line px-4 py-2 text-sm text-ink hover:border-leaf hover:text-leaf"
                >
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`/nyc/${borough.slug}`}
                className="inline-flex px-4 py-2 text-sm font-semibold text-leaf hover:underline"
              >
                All {borough.name} →
              </Link>
            </li>
          </ul>
        </section>
      ) : null}
    </div>
  );
}
