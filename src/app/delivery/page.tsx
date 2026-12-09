import type { Metadata } from "next";
import Link from "next/link";
import { DeliveryChecker } from "@/components/DeliveryChecker";
import { JsonLd } from "@/components/JsonLd";
import { OpsTruthBar } from "@/components/OpsTruthBar";
import {
  FREE_DELIVERY_THRESHOLD,
  RUSH_UPGRADE_FEE,
  STANDARD_DELIVERY_FEE,
  deliveryPricingFaqs,
  getCheckoutDeliveryOptions,
} from "@/lib/checkout-delivery";
import { deliveryZones } from "@/lib/ops";
import { boroughs, site } from "@/lib/site";
import { breadcrumbSchema, faqSchemaFrom } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "NYC Same-Day Delivery Fees — Free at $100+ | Petalswift",
  },
  description:
    "FREE same-day hand delivery at $100+. Flat $15 under $100. Express +$20 until 6:30pm ET. Order by 2:00pm ET for delivery by 7:00pm. Los Angeles coming soon.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  const optionExamples = getCheckoutDeliveryOptions(80);

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "New York City delivery", path: "/delivery" },
          ]),
          faqSchemaFrom(deliveryPricingFaqs),
        ]}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Delivery &amp; pricing
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Simple delivery—$15, free at ${FREE_DELIVERY_THRESHOLD}+, or Express.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {site.officialLine} Zero relay or “service” fees.{" "}
          <Link href="/cart" className="font-semibold text-leaf hover:underline">
            See options in checkout
          </Link>
          .
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          {site.capacityNote} Exact same-day availability is confirmed after ZIP
          entry. {site.opsMaturity}
        </p>
      </section>

      <div className="site-shell pb-10">
        <OpsTruthBar compact />
      </div>

      <section className="site-shell grid gap-4 pb-16 md:grid-cols-3">
        {[
          {
            title: "Standard Same-Day Hand Delivery",
            price: `$${STANDARD_DELIVERY_FEE}.00`,
            body: `NYC orders under $100. Order by ${site.opsTruth.cutoff} for hand delivery by ${site.opsTruth.deliverBy}. Includes pre-delivery bouquet photo via SMS.`,
          },
          {
            title: "Free Same-Day Hand Delivery",
            price: "$0.00 (FREE)",
            body: `Unlocked automatically on NYC orders $${FREE_DELIVERY_THRESHOLD}+. Same ${site.opsTruth.cutoff} → ${site.opsTruth.deliverBy} window and pre-delivery photo.`,
          },
          {
            title: "2-Hour Express / After-Hours Rush",
            price: `+$${RUSH_UPGRADE_FEE}.00`,
            body: `Priority 2-hour or late-evening NYC delivery for orders placed up to ${site.opsTruth.expressUntil}. Total $${STANDARD_DELIVERY_FEE + RUSH_UPGRADE_FEE} under $100, or $${RUSH_UPGRADE_FEE} on orders $100+.`,
          },
        ].map((card) => (
          <article key={card.title} className="border border-line bg-porcelain/70 p-5">
            <h2 className="font-display text-2xl text-ink">{card.title}</h2>
            <p className="mt-3 text-2xl font-semibold text-ink">{card.price}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{card.body}</p>
          </article>
        ))}
      </section>

      <section className="site-shell max-w-3xl space-y-8 pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Delivery &amp; pricing FAQ
        </h2>
        {deliveryPricingFaqs.map((faq) => (
          <article key={faq.question} className="border-b border-line pb-8">
            <h3 className="font-display text-2xl tracking-[-0.02em] text-ink">
              {faq.question}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">{faq.answer}</p>
          </article>
        ))}
        <p className="text-sm text-ink-soft">
          Checkout also shows:{" "}
          <span className="text-ink">{optionExamples[0].title}</span> when your
          cart is under $100.
        </p>
      </section>

      <section className="site-shell pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Borough timing windows
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-ink-soft">
          Fees are no longer borough-based—the $15 / free $100+ / Express rules
          above apply citywide. Windows below show typical handoff ranges.
        </p>
        <div className="mt-8 overflow-x-auto border border-line">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-porcelain/80 text-[0.7rem] uppercase tracking-[0.14em] text-ink-soft">
              <tr>
                <th className="px-4 py-3 font-medium">Borough</th>
                <th className="px-4 py-3 font-medium">Same-day window</th>
                <th className="px-4 py-3 font-medium">Next-day window</th>
              </tr>
            </thead>
            <tbody>
              {deliveryZones.map((zone) => (
                <tr key={zone.slug} className="border-t border-line">
                  <td className="px-4 py-4">
                    <Link
                      href={`/nyc/${zone.slug}`}
                      className="text-ink hover:text-leaf"
                    >
                      {zone.borough}
                    </Link>
                    <p className="mt-1 text-xs text-ink-soft">{zone.notes}</p>
                  </td>
                  <td className="px-4 py-4 text-ink-soft">{zone.sameDayWindow}</td>
                  <td className="px-4 py-4 text-ink-soft">{zone.nextDayWindow}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-y border-line bg-porcelain/60 py-16">
        <div className="site-shell grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
              Borough coverage
            </h2>
            <ul className="mt-8 space-y-4">
              {boroughs.map((borough) => (
                <li
                  key={borough.slug}
                  className="border-b border-line pb-4 text-lg text-ink-soft"
                >
                  <Link
                    href={`/nyc/${borough.slug}`}
                    className="transition-colors hover:text-ink"
                  >
                    {borough.name} flower delivery
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <DeliveryChecker />
        </div>
      </section>

      <section className="site-shell flex flex-wrap gap-3 py-16">
        <Link
          href="/cart"
          className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
        >
          Open checkout shipping step
        </Link>
        <Link
          href="/faq"
          className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-ink/35"
        >
          Full FAQ
        </Link>
      </section>
    </div>
  );
}
