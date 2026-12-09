import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BouquetShelf } from "@/components/BouquetShelf";
import { DeliveryChecker } from "@/components/DeliveryChecker";
import { JsonLd } from "@/components/JsonLd";
import { productsForBouquet } from "@/lib/bouquet-landings";
import { products } from "@/lib/catalog";
import {
  getMarketLanding,
  marketLandingFee,
  marketLandingLinks,
  marketLandingPath,
  marketLandings,
} from "@/lib/market-landings";
import { losAngeles } from "@/lib/los-angeles";
import { site } from "@/lib/site";
import { breadcrumbSchema, faqSchemaFrom, itemListSchema } from "@/lib/structured-data";

function defaultMarketFaqs(page: NonNullable<ReturnType<typeof getMarketLanding>>) {
  const place =
    page.neighborhoodSlug?.replace(/-/g, " ") ||
    page.boroughSlug?.replace(/-/g, " ") ||
    (page.cityName === "Los Angeles" ? "Los Angeles" : "New York City");
  const label = place.replace(/\b\w/g, (c) => c.toUpperCase());
  if (page.cityName === "Los Angeles") {
    return [
      {
        question: `Can I order flower delivery in ${label} today?`,
        answer:
          "Los Angeles is coming soon. Join the launch list on /contact, or order New York City same-day delivery instead.",
      },
      {
        question: `What will ${label} delivery cost?`,
        answer:
          "Planned City of LA fees publish by area before you pay (Central/Eastside from $16; Westside/Valley $18). No relay charges.",
      },
    ];
  }
  return [
    {
      question: `Do you deliver flowers same-day in ${label}?`,
      answer: `Yes. Order by ${site.orderCutoff} for hand delivery by 7:00pm. Express / Evening Rush is available until ${site.rushCutoff}.`,
    },
    {
      question: `How much is flower delivery in ${label}?`,
      answer: `Flat $${site.deliveryFeeFrom} under $${site.freeDeliveryThreshold}. FREE same-day hand delivery at $${site.freeDeliveryThreshold}+. Express +$20. No service or relay fees.`,
    },
  ];
}

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return marketLandings.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getMarketLanding(slug);
  if (!page) return {};
  const path = marketLandingPath(page);
  const canonical = page.canonicalPath ?? path;
  const title =
    page.title.includes("| Petalswift") || /Petalswift\s*$/i.test(page.title)
      ? { absolute: page.title }
      : page.title;
  return {
    title,
    description: page.description,
    alternates: {
      canonical,
      languages: { "en-US": canonical, "x-default": canonical },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `${site.url}${canonical}`,
    },
  };
}

export default async function MarketLandingPage({ params }: Props) {
  const { slug } = await params;
  const page = getMarketLanding(slug);
  if (!page) notFound();

  const path = marketLandingPath(page);
  const fee = marketLandingFee(page);
  const links = marketLandingLinks(page);
  const isLosAngeles =
    page.cityName === "Los Angeles" || Boolean(page.areaSlug);
  const canShowCatalog =
    page.serveBoth || !isLosAngeles || site.laOrdersLive;
  const matched = page.match && canShowCatalog ? productsForBouquet(page) : [];
  const bouquets = !canShowCatalog
    ? []
    : matched.length > 0
      ? matched
      : products.filter((product) => product.bestseller).slice(0, 6);
  const faqs = page.faqs ?? defaultMarketFaqs(page);

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: page.title, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: page.h1,
            description: page.lead,
            url: `${site.url}${path}`,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: page.serveBoth
              ? [
                  { "@type": "City", name: "New York City" },
                  { "@type": "City", name: "Los Angeles" },
                ]
              : {
                  "@type": "City",
                  name: page.cityName ?? "New York City",
                },
            offers: fee
              ? {
                  "@type": "Offer",
                  priceCurrency: "USD",
                  price: fee.fee.toFixed(2),
                  description:
                    "label" in fee && fee.label
                      ? `${fee.label}. Same-day window ${fee.sameDayWindow}.`
                      : `Delivery fee $${fee.fee}. Same-day window ${fee.sameDayWindow}.`,
                }
              : undefined,
          },
          faqSchemaFrom(faqs),
          ...(bouquets.length
            ? [itemListSchema(bouquets.map((product) => product.slug))]
            : []),
        ]}
      />
      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          {page.kicker}
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          {page.h1}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {page.lead}
        </p>
        <ul className="mt-6 max-w-2xl space-y-3 text-sm leading-relaxed text-ink-soft md:text-base">
          {page.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        {fee ? (
          <p className="mt-6 text-sm font-semibold text-ink">
            {"label" in fee && fee.label
              ? `${fee.label} · ${fee.sameDayWindow}`
              : `Delivery fee $${fee.fee} · same-day window ${fee.sameDayWindow}`}{" "}
            · order by{" "}
            {page.cityName === "Los Angeles"
              ? losAngeles.orderCutoff
              : site.orderCutoff}
          </p>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="btn-spark">
              {link.label}
            </Link>
          ))}
        </div>
      </section>
      <BouquetShelf products={bouquets} />
      <section className="site-shell pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          {page.title.split(/[—,]/)[0].trim()} FAQ
        </h2>
        <div className="mt-8 max-w-3xl space-y-6">
          {faqs.map((faq) => (
            <article key={faq.question}>
              <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft md:text-base">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="site-shell pb-20">
        <DeliveryChecker />
      </section>
    </div>
  );
}
