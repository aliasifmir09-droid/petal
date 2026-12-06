import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeliveryChecker } from "@/components/DeliveryChecker";
import { JsonLd } from "@/components/JsonLd";
import {
  getLaArea,
  getLaNeighborhood,
  laNeighborhoodPath,
  laNeighborhoods,
  laNeighborhoodsInArea,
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
  const description = `${n.blurb} Order by ${losAngeles.orderCutoff}.`.slice(
    0,
    160,
  );
  return {
    title: `${n.name} Flower Delivery, Los Angeles`,
    description,
    alternates: {
      canonical: path,
      languages: { "en-US": path, "x-default": path },
    },
    openGraph: {
      title: n.headline,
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

  const faqs = [
    {
      question: `How much is flower delivery to ${n.name}, Los Angeles?`,
      answer: `Published ${zone.name} delivery fee is $${zone.fee}. No relay or vague “service” fees. Same-day window ${zone.sameDayWindow} when ordered by ${losAngeles.orderCutoff}.`,
    },
    {
      question: `Does Petalswift deliver same-day to ${n.name}?`,
      answer: `Yes inside the City of Los Angeles when a local LA florist partner has capacity. ${site.marketStatus.losAngeles}`,
    },
    {
      question: "Do you deliver to Beverly Hills or Santa Monica?",
      answer:
        "Those cities are outside our live City of Los Angeles coverage. They are expansion zones—we do not publish fake-local pages claiming service there yet.",
    },
  ];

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
            name: n.headline,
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
              description: `Delivery fee $${zone.fee}. Same-day window ${zone.sameDayWindow}.`,
            },
          },
          faqSchemaFrom(faqs),
        ]}
      />
      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          {n.name} · Los Angeles
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          {n.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {n.blurb}
        </p>
        <p className="mt-4 text-sm font-semibold text-ink">
          ${zone.fee} · {zone.sameDayWindow} · order by {losAngeles.orderCutoff}
        </p>
        <ul className="mt-6 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
          {n.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-soft">
          Nearby: {n.landmarks.join(", ")}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          {siblings.map((s) => (
            <Link
              key={s.slug}
              href={laNeighborhoodPath(s)}
              className="font-semibold text-leaf hover:underline"
            >
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="site-shell max-w-3xl space-y-6 pb-12">
        <h2 className="font-display text-3xl text-ink">
          {n.name} delivery FAQ
        </h2>
        {faqs.map((faq) => (
          <article key={faq.question} className="border-b border-line pb-5">
            <h3 className="font-display text-2xl text-ink">{faq.question}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {faq.answer}
            </p>
          </article>
        ))}
        <p className="text-sm text-ink-soft">
          More strategy:{" "}
          <Link href="/local-seo" className="font-semibold text-leaf hover:underline">
            hyper-local SEO priorities
          </Link>{" "}
          ·{" "}
          <Link
            href="/no-hidden-fee-flower-delivery-los-angeles"
            className="font-semibold text-leaf hover:underline"
          >
            no hidden fee LA
          </Link>
          .
        </p>
      </section>

      <section className="site-shell pb-20">
        <DeliveryChecker />
      </section>
    </div>
  );
}
