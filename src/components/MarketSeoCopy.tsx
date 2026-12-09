import Link from "next/link";
import { LocalNap } from "@/components/LocalNap";
import { faqs, site } from "@/lib/site";

/** People-first keyword copy + FAQ for Google discovery (SEO Starter Guide). */
export function MarketSeoCopy() {
  const topFaqs = faqs.slice(0, 4);

  return (
    <section className="border-y border-line bg-canvas">
      <div className="site-shell grid gap-12 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-20">
        <div>
          <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
            Same-day flower delivery in New York City
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            Petalswift is a New York City florist for same-day flower delivery
            across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island.{" "}
            {site.nycFulfillment} FREE same-day hand delivery on orders $
            {site.freeDeliveryThreshold}+; flat ${site.deliveryFeeFrom} under $
            {site.freeDeliveryThreshold}. Order by {site.orderCutoff} for hand
            delivery by {site.deliveryBy}. Orders open {site.ordersStartDate}.{" "}
            {site.comingSoonLa}{" "}
            <Link href="/readiness" className="font-semibold text-leaf hover:underline">
              See market readiness
            </Link>
            .
          </p>
          <ul className="mt-6 space-y-2 text-sm text-ink-soft md:text-base">
            <li>
              <Link
                href="/same-day-flower-delivery-nyc"
                className="font-semibold text-leaf hover:underline"
              >
                Same-day flower delivery NYC
              </Link>{" "}
              — five boroughs, FREE at ${site.freeDeliveryThreshold}+, order by{" "}
              {site.orderCutoff}.
            </li>
            <li>
              <Link
                href="/flower-delivery-nyc"
                className="font-semibold text-leaf hover:underline"
              >
                Flower delivery NYC
              </Link>{" "}
              — transparent fees, SMS updates, and phone ordering from{" "}
              {site.ordersStartDate}.
            </li>
            <li>
              <Link href="/mothers-day" className="font-semibold text-leaf hover:underline">
                Mother&apos;s Day flower delivery NYC
              </Link>{" "}
              — orders open {site.ordersStartDate} for Mother&apos;s Day{" "}
              {site.mothersDayDate}.
            </li>
            <li>
              <Link
                href="/flower-delivery-brooklyn-ny"
                className="font-semibold text-leaf hover:underline"
              >
                Flower delivery Brooklyn
              </Link>
              {" · "}
              <Link
                href="/flower-delivery-manhattan-ny"
                className="font-semibold text-leaf hover:underline"
              >
                Manhattan
              </Link>
              {" · "}
              <Link
                href="/flower-delivery-harlem-nyc"
                className="font-semibold text-leaf hover:underline"
              >
                Harlem
              </Link>
              {" · "}
              <Link
                href="/florist-queens-ny"
                className="font-semibold text-leaf hover:underline"
              >
                Queens florist
              </Link>
              {" — "}
              neighborhood pages with the same $15 / free $100+ pricing.
            </li>
            <li>
              <Link href="/christmas" className="font-semibold text-leaf hover:underline">
                Christmas flower delivery NYC
              </Link>{" "}
              — Eve cutoff {site.christmasEveCutoff}, FREE at $
              {site.freeDeliveryThreshold}+.
            </li>
            <li>
              <Link href="/subscribe" className="font-semibold text-leaf hover:underline">
                Autoship without a subscription
              </Link>{" "}
              — schedule up to 30 days, same ${site.deliveryFeeFrom} / free $
              {site.freeDeliveryThreshold}+ rates, skip anytime.
            </li>
            <li>
              <Link
                href="/flower-bouquets"
                className="font-semibold text-leaf hover:underline"
              >
                Flower bouquet delivery NYC
              </Link>{" "}
              — hand-tied, rose, birthday, and luxury bunches from $78.
            </li>
            <li>
              <Link href="/delivery" className="font-semibold text-leaf hover:underline">
                NYC delivery fees &amp; windows
              </Link>{" "}
              — ${site.deliveryFeeFrom} under ${site.freeDeliveryThreshold} · FREE
              at ${site.freeDeliveryThreshold}+ · Express +$20 until {site.rushCutoff}.
            </li>
            <li>
              <Link href="/los-angeles" className="font-semibold text-leaf hover:underline">
                Los Angeles flower delivery
              </Link>{" "}
              — {site.comingSoonLa}
            </li>
            <li>
              <Link href="/nyc" className="font-semibold text-leaf hover:underline">
                New York City borough guides
              </Link>{" "}
              — Manhattan through Staten Island.
            </li>
          </ul>

          <div className="mt-10 space-y-6">
            {topFaqs.map((faq) => (
              <article key={faq.question}>
                <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft md:text-base">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm">
            <Link href="/faq" className="font-semibold text-leaf hover:underline">
              More NYC flower delivery FAQs →
            </Link>
          </p>
        </div>
        <LocalNap />
      </div>
    </section>
  );
}
