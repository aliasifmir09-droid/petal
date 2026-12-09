import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeliveryChecker } from "@/components/DeliveryChecker";
import { JsonLd } from "@/components/JsonLd";
import { ManhattanMoneyPage } from "@/components/ManhattanMoneyPage";
import { Reviews } from "@/components/Reviews";
import { postsByBorough } from "@/lib/blog";
import { products } from "@/lib/catalog";
import {
  neighborhoodPath,
  neighborhoodsInBorough,
} from "@/lib/neighborhoods";
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from "@/lib/checkout-delivery";
import { deliveryFeeForBorough } from "@/lib/ops";
import { qaByBorough } from "@/lib/qa";
import { getFeaturedSellersForBorough } from "@/lib/sellers";
import { boroughs, getBorough, site } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchemaFrom,
  itemListSchema,
} from "@/lib/structured-data";

type Props = {
  params: Promise<{ borough: string }>;
};

export async function generateStaticParams() {
  return boroughs.map((borough) => ({ borough: borough.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { borough: slug } = await params;
  const borough = getBorough(slug);
  if (!borough) return { title: "NYC Delivery" };

  /** Manhattan money page keeps the commercial title; other boroughs are guides. */
  const boroughTitle =
    slug === "manhattan"
      ? "Manhattan Flower Delivery | Petalswift"
      : slug === "staten-island"
        ? "Staten Island Flower Delivery Guide | Petalswift"
        : `${borough.name} Flower Delivery Guide | Petalswift`;
  const description =
    `${borough.name} flower delivery. $${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD} · FREE at $${FREE_DELIVERY_THRESHOLD}+. Order by ${site.orderCutoff}. Orders open ${site.ordersStartDate}.`.slice(
      0,
      160,
    );
  return {
    title: { absolute: boroughTitle },
    description,
    alternates: { canonical: `/nyc/${borough.slug}` },
    openGraph: {
      title: boroughTitle,
      description,
      url: `${site.url}/nyc/${borough.slug}`,
      images: [
        {
          url: borough.heroImage,
          alt: `${borough.name} flower delivery`,
        },
      ],
    },
  };
}

export default async function BoroughPage({ params }: Props) {
  const { borough: slug } = await params;
  const borough = getBorough(slug);
  if (!borough) notFound();

  if (slug === "manhattan") {
    return <ManhattanMoneyPage />;
  }

  const zone = deliveryFeeForBorough(slug);
  const featured = products.filter((p) => p.bestseller).slice(0, 4);
  const featuredShops = getFeaturedSellersForBorough(slug);
  const relatedPosts = postsByBorough(slug).slice(0, 3);
  const relatedQa = qaByBorough(slug).slice(0, 4);

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "NYC Boroughs", path: "/nyc" },
            { name: borough.name, path: `/nyc/${borough.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Same-day flower delivery in ${borough.name}`,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: {
              "@type": "AdministrativeArea",
              name: `${borough.name}, New York`,
            },
            description: `${borough.blurb} ${borough.seoExtra}`,
            url: `${site.url}/nyc/${borough.slug}`,
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: STANDARD_DELIVERY_FEE.toFixed(2),
              description: `$${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD}; FREE at $${FREE_DELIVERY_THRESHOLD}+. Same-day window ${zone?.sameDayWindow ?? "by 7:00pm"}.`,
            },
          },
          itemListSchema(featured.map((product) => product.slug)),
          faqSchemaFrom([
            {
              question: `Do you offer same-day flower delivery in ${borough.name}?`,
              answer: `Yes once orders open ${site.ordersStartDate}. Order by ${site.orderCutoff} for hand delivery by 7:00pm. Express / Evening Rush may run until ${site.rushCutoff} when capacity allows.`,
            },
            {
              question: `How much is ${borough.name} flower delivery?`,
              answer: `$${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD}. FREE same-day hand delivery at $${FREE_DELIVERY_THRESHOLD}+. Express upgrade +$20. No relay or hidden service fees.`,
            },
            {
              question: `Where are Petalswift flowers composed for ${borough.name}?`,
              answer: `${site.nycFulfillment} Office: ${site.address.streetAddress}, ${site.address.addressLocality}, ${site.address.addressRegion} ${site.address.postalCode}. Phone ${site.phoneDisplay}.`,
            },
          ]),
        ]}
      />

      <section className="site-shell grid gap-10 pb-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
            {borough.name} · NYC flower delivery
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
            {borough.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            {borough.blurb}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft md:text-base">
            {borough.seoExtra}
          </p>
          <dl className="mt-8 grid gap-3 border border-line bg-porcelain/70 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-ink-soft/70">Delivery</dt>
              <dd className="mt-1 text-lg text-ink">
                ${STANDARD_DELIVERY_FEE} / FREE ${FREE_DELIVERY_THRESHOLD}+
              </dd>
            </div>
            <div>
              <dt className="text-ink-soft/70">Same-day window</dt>
              <dd className="mt-1 text-ink">
                {zone?.sameDayWindow ?? "Hand delivery by 7:00pm"}
              </dd>
            </div>
            <div>
              <dt className="text-ink-soft/70">Cutoff</dt>
              <dd className="mt-1 text-ink">
                {site.orderCutoff} · Express {site.rushCutoff}
              </dd>
            </div>
            <div>
              <dt className="text-ink-soft/70">Next-day window</dt>
              <dd className="mt-1 text-ink">
                {zone?.nextDayWindow ?? "Scheduled next day"}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-ink-soft">
            Order by {site.orderCutoff} · Call{" "}
            <a href={`tel:${site.phone}`} className="text-leaf hover:underline">
              {site.phoneDisplay}
            </a>
            {" · "}
            <Link href="/updates" className="text-leaf hover:underline">
              Email & SMS updates
            </Link>
          </p>
        </div>
        <div className="relative min-h-[280px] overflow-hidden bg-mist/30">
          <Image
            src={borough.heroImage}
            alt={`Flower delivery atmosphere for ${borough.name}`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
            priority
          />
        </div>
      </section>

      <section className="border-y border-line bg-porcelain/60 py-16">
        <div className="site-shell grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
              Neighborhoods we serve in {borough.name}
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {borough.neighborhoods.map((neighborhood) => {
                const guide = neighborhoodsInBorough(borough.slug).find(
                  (n) =>
                    n.name.toLowerCase() === neighborhood.toLowerCase() &&
                    n.rankCore !== false,
                );
                return (
                  <li
                    key={neighborhood}
                    className="border-b border-line pb-3 text-ink-soft"
                  >
                    {guide ? (
                      <Link
                        href={neighborhoodPath(guide)}
                        className="font-semibold text-ink hover:text-leaf"
                      >
                        {neighborhood} flower delivery
                      </Link>
                    ) : (
                      neighborhood
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
              Common delivery moments
            </h2>
            <ul className="mt-8 space-y-3">
              {borough.landmarks.map((item) => (
                <li
                  key={item}
                  className="border-b border-line pb-3 text-ink-soft"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-ink-soft">
              {zone?.notes} Routed with
              borough-level care—not a generic national network.
            </p>
          </div>
        </div>
      </section>

      {featuredShops.length > 0 ? (
        <section className="site-shell border-b border-line py-14">
          <p className="text-[0.7rem] uppercase tracking-[0.18em] text-leaf">
            Founding partner florists
          </p>
          <h2 className="font-display mt-3 text-3xl tracking-[-0.03em] text-ink md:text-4xl">
            Featured shops for {borough.name}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-ink-soft md:text-base">
            Early Petalswift partners appear here first—local makers with same-day
            capacity in this borough.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {featuredShops.map((shop) => (
              <li key={shop.slug} className="border border-line bg-porcelain/70 p-5">
                <Link
                  href={`/sell/shops/${shop.slug}`}
                  className="font-display text-2xl tracking-[-0.02em] text-ink hover:text-leaf"
                >
                  {shop.name}
                </Link>
                <p className="mt-2 text-sm text-ink-soft">
                  {shop.neighborhood}
                  {shop.foundingPartner ? " · Founding partner" : ""}
                  {shop.sameDay ? " · Same-day" : ""}
                </p>
                <p className="mt-2 text-sm text-ink-soft">{shop.blurb}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="site-shell py-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Popular bouquets for {borough.name}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {featured.map((bouquet) => (
            <li key={bouquet.slug} className="border border-line p-4">
              <Link
                href={`/shop/${bouquet.slug}`}
                className="font-display text-2xl tracking-[-0.02em] text-ink hover:text-leaf"
              >
                {bouquet.name}
              </Link>
              <p className="mt-2 text-sm text-ink-soft">
                ${bouquet.price} · {bouquet.size}
                {bouquet.sameDay ? " · Same-day" : ""}
              </p>
              <p className="mt-2 text-sm text-ink-soft">{bouquet.blurb}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/arrangements"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            Shop arrangements
          </Link>
          <Link
            href="/delivery"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-ink/35"
          >
            All delivery fees
          </Link>
          <Link
            href="/policies"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-ink/35"
          >
            Policies
          </Link>
        </div>
      </section>

      <section className="site-shell grid gap-10 border-t border-line py-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl text-ink">
            {borough.name} flower delivery guides
          </h2>
          <ul className="mt-6 space-y-3">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-semibold text-leaf hover:underline"
                >
                  {post.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" className="text-sm text-ink-soft hover:text-leaf">
                All NYC flower blog posts →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl text-ink">{borough.name} Q&amp;A</h2>
          <ul className="mt-6 space-y-3">
            {relatedQa.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/qa/${item.slug}`}
                  className="font-semibold text-leaf hover:underline"
                >
                  {item.question}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/qa" className="text-sm text-ink-soft hover:text-leaf">
                Full NYC Q&amp;A hub →
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <div className="site-shell pb-16">
        <DeliveryChecker />
      </div>

      <Reviews
        limit={3}
        heading={`Delivery feedback from across NYC—including ${borough.name}`}
      />
    </div>
  );
}
