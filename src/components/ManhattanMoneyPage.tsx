import Image from "next/image";
import Link from "next/link";
import { DeliveryChecker } from "@/components/DeliveryChecker";
import { FreshnessGuarantee } from "@/components/FreshnessGuarantee";
import { JsonLd } from "@/components/JsonLd";
import { NeighborhoodOccasionLinks } from "@/components/NeighborhoodOccasionLinks";
import { products } from "@/lib/catalog";
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from "@/lib/checkout-delivery";
import {
  neighborhoodPath,
  neighborhoodsInBorough,
} from "@/lib/neighborhoods";
import { deliveryFeeForBorough } from "@/lib/ops";
import { site } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchemaFrom,
  itemListSchema,
  organizationSchema,
  productSchema,
} from "@/lib/structured-data";

/** Primary Manhattan money neighborhoods — unique delivery intent each. */
const MANHATTAN_MONEY_NEIGHBORHOODS = [
  "upper-east-side",
  "upper-west-side",
  "midtown",
  "chelsea",
  "west-village",
  "soho",
  "tribeca",
  "financial-district",
] as const;

const MANHATTAN_FAQS = [
  {
    question: "Do you offer same-day flower delivery in Manhattan?",
    answer: `Yes once orders open ${site.ordersStartDate}. Order by ${site.orderCutoff} for hand delivery by ${site.deliveryBy}. Express / Evening Rush may run until ${site.rushCutoff} when capacity allows.`,
  },
  {
    question: "How much is Manhattan flower delivery?",
    answer: `$${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD}. FREE same-day hand delivery at $${FREE_DELIVERY_THRESHOLD}+. Express upgrade +$20. No relay or hidden service fees.`,
  },
  {
    question: "Which Manhattan neighborhoods do you cover?",
    answer:
      "Midtown, Upper East Side, Upper West Side, Chelsea, West Village, SoHo, Tribeca, Financial District, Harlem, and more. Enter the ZIP before pay to confirm the window.",
  },
  {
    question: "Where are Petalswift flowers composed for Manhattan?",
    answer: `${site.nycFulfillment} Office: ${site.address.streetAddress}, ${site.address.addressLocality}, ${site.address.addressRegion} ${site.address.postalCode}. Phone ${site.phoneDisplay}.`,
  },
] as const;

const FEATURED_SLUGS = [
  "manhattan-morning",
  "midtown-lily-tower",
  "chelsea-citrus",
  "chelsea-tulip-run",
  "west-village-whisper",
] as const;

/**
 * Single Manhattan money page — title/H1 aligned, visible fees/cutoff,
 * ZIP checker, phone, checkout CTA, freshness, products, schema.
 */
export function ManhattanMoneyPage() {
  const zone = deliveryFeeForBorough("manhattan");
  const guides = neighborhoodsInBorough("manhattan");
  const moneyGuides = MANHATTAN_MONEY_NEIGHBORHOODS.map((slug) =>
    guides.find((g) => g.slug === slug),
  ).filter(Boolean);
  const featured = FEATURED_SLUGS.map((slug) =>
    products.find((p) => p.slug === slug),
  ).filter((p): p is (typeof products)[number] => Boolean(p));
  const productSchemas = FEATURED_SLUGS.map((slug) => productSchema(slug)).filter(
    (schema): schema is NonNullable<ReturnType<typeof productSchema>> =>
      Boolean(schema),
  );

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "NYC", path: "/nyc" },
            { name: "Manhattan", path: "/nyc/manhattan" },
          ]),
          organizationSchema(),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Same-Day Flower Delivery Manhattan",
            serviceType: "Same-day flower delivery",
            provider: { "@id": `${site.url}/#organization` },
            areaServed: {
              "@type": "Borough",
              name: "Manhattan",
              containedInPlace: {
                "@type": "City",
                name: "New York",
              },
            },
            description: `Same-day flower delivery across Manhattan. $${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD}, FREE at $${FREE_DELIVERY_THRESHOLD}+. Order by ${site.orderCutoff}. Orders open ${site.ordersStartDate}.`,
            url: `${site.url}/nyc/manhattan`,
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: STANDARD_DELIVERY_FEE.toFixed(2),
              availability: "https://schema.org/PreOrder",
              availabilityStarts: site.ordersStartIso,
              description: `$${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD}; FREE at $${FREE_DELIVERY_THRESHOLD}+. Same-day window ${zone?.sameDayWindow ?? "by 7:00pm"}.`,
            },
          },
          itemListSchema([...FEATURED_SLUGS]),
          faqSchemaFrom(MANHATTAN_FAQS),
          ...productSchemas,
        ]}
      />

      <section className="site-shell pb-10">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Manhattan · New York City · orders open {site.ordersStartDate}
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Same-Day Flower Delivery Manhattan
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          Hand-delivered bouquets across Midtown, the Upper East and West Sides,
          Chelsea, West Village, SoHo, Tribeca, and the Financial District.
          Visible prices, published cutoff, and ZIP confirmation before you pay.
        </p>

        <dl className="mt-8 grid gap-3 border border-line bg-porcelain/70 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-ink-soft">Delivery fee</dt>
            <dd className="mt-1 text-lg font-semibold text-ink">
              ${STANDARD_DELIVERY_FEE} · FREE ${FREE_DELIVERY_THRESHOLD}+
            </dd>
          </div>
          <div>
            <dt className="text-ink-soft">Same-day cutoff</dt>
            <dd className="mt-1 text-lg font-semibold text-ink">
              {site.orderCutoff}
            </dd>
          </div>
          <div>
            <dt className="text-ink-soft">Deliver by</dt>
            <dd className="mt-1 text-lg font-semibold text-ink">
              {site.deliveryBy} · Express {site.rushCutoff}
            </dd>
          </div>
          <div>
            <dt className="text-ink-soft">Phone</dt>
            <dd className="mt-1 text-lg font-semibold text-ink">
              <a href={`tel:${site.phone}`} className="hover:text-leaf">
                {site.phoneDisplay}
              </a>
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-sm text-ink-soft">
          Orders open {site.ordersStartDate}. {site.nycFulfillment} Window{" "}
          {zone?.sameDayWindow ?? "by 7:00pm"}.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/cart" className="btn-brand">
            Open cart
          </Link>
          <Link href="/arrangements" className="btn-spark">
            Shop Manhattan bouquets
          </Link>
          <a
            href={`tel:${site.phone}`}
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink hover:border-ink/35"
          >
            Call {site.phoneDisplay}
          </a>
          <Link
            href="/order"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink hover:border-ink/35"
          >
            How to order
          </Link>
        </div>
      </section>

      <section className="site-shell grid gap-8 pb-14 lg:grid-cols-[1.1fr_0.9fr]">
        <DeliveryChecker />
        <FreshnessGuarantee />
      </section>

      <section className="site-shell pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Manhattan bouquets with prices
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-ink-soft">
          Real product pages with Classic / Signature / Grand pricing. Browse
          now; checkout opens {site.ordersStartDate}.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                <p className="mt-1 text-sm font-semibold text-ink">
                  From ${product.price}
                  {product.sameDay ? " · Same-day eligible" : ""}
                </p>
                <p className="mt-2 text-sm text-ink-soft">{product.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/arrangements"
            className="font-semibold text-leaf hover:underline"
          >
            View all arrangements →
          </Link>
        </div>
      </section>

      <NeighborhoodOccasionLinks placeName="Manhattan" />

      <section className="border-y border-line bg-porcelain/60 py-16">
        <div className="site-shell">
          <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
            Manhattan neighborhood guides
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-ink-soft">
            Separate pages only where lobbies, hospitals, or handoff notes
            differ—each links back here to order.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {moneyGuides.map((n) =>
              n ? (
                <li key={n.slug} className="border border-line bg-canvas/40 p-4">
                  <Link
                    href={neighborhoodPath(n)}
                    className="font-display text-xl text-ink hover:text-leaf"
                  >
                    {n.name}
                  </Link>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                    {n.blurb.slice(0, 110)}…
                  </p>
                </li>
              ) : null,
            )}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">
            Also covering Harlem and other Manhattan ZIPs—confirm with the ZIP
            checker above.{" "}
            <Link href="/nyc" className="font-semibold text-leaf hover:underline">
              All NYC boroughs
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="site-shell max-w-3xl space-y-8 py-16">
        <h2 className="font-display text-3xl text-ink">
          Manhattan flower delivery FAQ
        </h2>
        {MANHATTAN_FAQS.map((faq) => (
          <article key={faq.question} className="border-b border-line pb-6">
            <h3 className="font-display text-2xl text-ink">{faq.question}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
              {faq.answer}
            </p>
          </article>
        ))}
      </section>

      <section className="site-shell border border-line bg-leaf px-6 py-10 text-porcelain md:px-10 mb-24">
        <h2 className="font-display text-3xl tracking-[-0.03em] md:text-4xl">
          Ready to send in Manhattan?
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-porcelain/85 md:text-base">
          Orders open {site.ordersStartDate}. Order by {site.orderCutoff} for
          same-day hand delivery by {site.deliveryBy}. Call{" "}
          <a href={`tel:${site.phone}`} className="underline">
            {site.phoneDisplay}
          </a>{" "}
          or open checkout when launch day arrives.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/cart"
            className="inline-flex bg-porcelain px-7 py-3.5 text-sm font-semibold text-ink"
          >
            Go to cart
          </Link>
          <Link
            href="/same-day-flower-delivery-nyc"
            className="inline-flex border border-porcelain/40 px-7 py-3.5 text-sm text-porcelain"
          >
            NYC same-day hub
          </Link>
        </div>
      </section>
    </div>
  );
}
