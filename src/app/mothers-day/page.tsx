import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { DeliveryChecker } from "@/components/DeliveryChecker";
import { JsonLd } from "@/components/JsonLd";
import { ShopMarketplace } from "@/components/ShopMarketplace";
import { productsForOccasion } from "@/lib/catalog";
import { mothersDayFaqs, site } from "@/lib/site";
import {
  breadcrumbSchema,
  flowerDeliveryServiceSchema,
  howToOrderSchema,
  itemListSchema,
  mothersDayFaqSchema,
  speakableSchema,
} from "@/lib/structured-data";

const featuredSlugs = () => {
  const romance = productsForOccasion("romance");
  const thankYou = productsForOccasion("thank-you");
  const mothersDay = productsForOccasion("mothers-day");
  return [...mothersDay, ...romance, ...thankYou]
    .filter(
      (product, index, list) =>
        list.findIndex((p) => p.slug === product.slug) === index,
    )
    .slice(0, 12)
    .map((p) => p.slug);
};

export const metadata: Metadata = {
  title: {
    absolute: "Mother’s Day Flowers NYC — Free at $100+ | Petalswift",
  },
  description:
    "Mother’s Day flower delivery NYC. Orders open May 1, 2027. Same-day by 2:00pm ET · FREE delivery at $100+. Call (917) 460-5550. Los Angeles coming soon.",
  keywords: [
    "Mother’s Day flower delivery NYC",
    "Mother’s Day flowers New York",
    "same day Mother’s Day flowers Manhattan",
    "Mother’s Day bouquet Brooklyn",
    "Mother’s Day flowers Los Angeles",
    "Mother’s Day hatbox NYC",
  ],
  alternates: {
    canonical: "/mothers-day",
    languages: {
      "en-US": "/mothers-day",
      "x-default": "/mothers-day",
    },
  },
  openGraph: {
    title: "Mother’s Day Flowers NYC — Free at $100+ | Petalswift",
    description: site.holidayNote,
    url: "/mothers-day",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mother’s Day Flowers NYC — Free at $100+ | Petalswift",
    description: site.holidayNote,
  },
};

export default function MothersDayPage() {
  const productSlugs = featuredSlugs();

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Mother’s Day Flowers", path: "/mothers-day" },
          ]),
          mothersDayFaqSchema(),
          howToOrderSchema(),
          flowerDeliveryServiceSchema(),
          speakableSchema([".md-headline", ".md-summary", ".md-ops"], {
            name: "Mother’s Day Flower Delivery NYC | Petalswift",
            path: "/mothers-day",
          }),
          itemListSchema(productSlugs),
        ]}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Mother&apos;s Day {site.mothersDayDate} · Orders from{" "}
          {site.ordersStartDate}
        </p>
        <h1 className="md-headline font-display mt-4 max-w-5xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Mother&apos;s Day flower delivery across New York City.
        </h1>
        <p className="md-summary mt-6 max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg">
          Petalswift opens orders on {site.ordersStartDate}—eight days before
          Mother&apos;s Day {site.mothersDayDate}. Same-day bouquets, hatboxes,
          vase arrangements, and lily-free gifts for all five NYC boroughs.
          Order by {site.orderCutoff} for delivery by {site.deliveryBy}.{" "}
          {site.comingSoonLa}
        </p>
        <div className="md-ops mt-8 flex flex-wrap gap-3">
          <Link
            href="/order"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            How to order
          </Link>
          <a
            href={`tel:${site.phone}`}
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Call {site.phoneDisplay}
          </a>
          <ContactEmail
            subject="Mother’s Day flower order"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Email the atelier
          </ContactEmail>
        </div>
        <p className="mt-5 text-sm text-ink-soft">{site.holidayNote}</p>
      </section>

      <section className="site-shell grid gap-8 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative min-h-[320px] overflow-hidden bg-mist/30 md:min-h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1600&q=80"
            alt="Mother’s Day floral arrangement ready for NYC delivery"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 55vw"
            priority
          />
        </div>
        <div className="border border-line bg-porcelain/70 p-6 md:p-8">
          <p className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft/75">
            Operations for Mother&apos;s Day 2027
          </p>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-ink-soft md:text-base">
            <li>
              <strong className="text-ink">Taking orders from:</strong>{" "}
              {site.ordersStartDate} ({site.holidaySeason})
            </li>
            <li>
              <strong className="text-ink">Mother&apos;s Day:</strong>{" "}
              {site.mothersDayDate}
            </li>
            <li>
              <strong className="text-ink">Same-day cutoff:</strong>{" "}
              {site.orderCutoff} (NYC) · Express until {site.rushCutoff}
            </li>
            <li>
              <strong className="text-ink">Los Angeles:</strong>{" "}
              {site.comingSoonLa}
            </li>
            <li>
              <strong className="text-ink">Delivery fees:</strong> from $
              {site.deliveryFeeFrom}, shown before you pay
            </li>
            <li>
              <strong className="text-ink">Office:</strong>{" "}
              {site.address.streetAddress}, {site.address.addressLocality}, NY{" "}
              {site.address.postalCode}
            </li>
          </ul>
          <div className="mt-8">
            <DeliveryChecker />
          </div>
        </div>
      </section>

      <ShopMarketplace
        initialOccasion="mothers-day"
        heading="Mother’s Day arrangements ready to send."
        intro="Soft romance and thank-you compositions that travel well to homes, lobbies, and brunch tables. Filter by style, color, bloom, or recipient. Checkout unlocks May 1, 2027."
      />

      <section className="site-shell grid gap-6 pb-24 pt-8 md:grid-cols-3">
        {mothersDayFaqs.map((faq) => (
          <article
            key={faq.question}
            className="border border-line bg-porcelain/60 p-6"
          >
            <h3 className="font-display text-xl tracking-[-0.02em] text-ink">
              {faq.question}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {faq.answer}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
