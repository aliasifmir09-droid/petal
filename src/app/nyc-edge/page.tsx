import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { nycEdge } from "@/lib/nyc-edge";
import { sizeTiers } from "@/lib/ops";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "NYC Flower Delivery Done Right | Petalswift Edge",
  },
  description:
    "Petalswift vs wire services and boxed flowers: pre-delivery bouquet photos, all-in pricing with zero service fees, After-Work Rush until 6:30pm ET, doorman handoffs in water, and human SMS support.",
  alternates: { canonical: "/nyc-edge" },
  keywords: [
    "NYC flower delivery no fees",
    "same day flowers after work NYC",
    "pre-delivery flower photo",
    "local florist New York City",
    "doorman flower delivery NYC",
  ],
};

export default function NycEdgePage() {
  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "NYC edge", path: "/nyc-edge" },
        ])}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-leaf">
          Number one in New York City · playbook
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          {nycEdge.title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {nycEdge.lead}
        </p>
        <p className="mt-4 max-w-2xl text-sm text-ink-soft">
          {site.officialLine}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/arrangements"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            Shop arrangements
          </Link>
          <Link
            href="/order"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            How orders work
          </Link>
          <Link
            href="/sell/white-glove"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Partner florists
          </Link>
        </div>
      </section>

      <section className="site-shell grid gap-6 pb-16">
        {nycEdge.pillars.map((pillar, index) => (
          <article
            key={pillar.slug}
            id={pillar.slug}
            className="border border-line bg-porcelain/70 p-6 md:p-8"
          >
            <p className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft">
              {index + 1} · {pillar.slug.replace(/-/g, " ")}
            </p>
            <h2 className="font-display mt-3 text-3xl tracking-[-0.03em] text-ink md:text-4xl">
              {pillar.title}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft md:text-base">
              <span className="font-semibold text-ink">The failure we fix: </span>
              {pillar.problem}
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink md:text-base">
              <span className="font-semibold">Petalswift promise: </span>
              {pillar.promise}
            </p>
            <dl className="mt-6 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-ink-soft/70">Buyer sees</dt>
                <dd className="mt-1 text-ink">{pillar.buyerSees}</dd>
              </div>
              <div>
                <dt className="text-ink-soft/70">Partner must</dt>
                <dd className="mt-1 text-ink">{pillar.sellerMust}</dd>
              </div>
            </dl>
          </article>
        ))}
      </section>

      <section className="border-y border-line bg-canvas">
        <div className="site-shell py-14">
          <h2 className="font-display text-3xl text-ink md:text-4xl">
            All-in tier floors (NYC)
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-ink-soft md:text-base">
            {site.noServiceFees} Examples below use the tier guide price plus Queens
            $12 delivery—individual bouquets may list lower or higher.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {sizeTiers.map((tier) => (
              <article key={tier.name} className="border border-line bg-porcelain p-5">
                <h3 className="font-display text-2xl text-ink">{tier.name}</h3>
                <p className="mt-2 text-sm text-ink-soft">{tier.stemGuide}</p>
                <p className="mt-4 text-2xl font-semibold text-ink">
                  From ${tier.allInFrom}
                </p>
                <p className="mt-1 text-xs text-ink-soft">
                  Guide ${tier.priceFrom}+$12 Queens delivery · other boroughs add
                  their flat fee before pay
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-soft">
            After-Work Rush: order by {site.rushCutoff} for {site.rushWindow} where
            partners have evening capacity.{" "}
            <Link href="/policies#rush" className="font-semibold text-leaf hover:underline">
              Rush policy
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="site-shell py-16 md:py-20">
        <h2 className="font-display max-w-3xl text-4xl text-ink md:text-5xl">
          Built against wire-service failures—not another gatherer site.
        </h2>
        <p className="mt-5 max-w-2xl text-ink-soft">
          Real neighborhood florists. Photos before dispatch. Humans on SMS. Flowers
          in water. Prices that do not jump at checkout.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/policies" className="btn-spark">
            Read full policies
          </Link>
          <a href={`tel:${site.phone}`} className="btn-brand">
            Human line · {site.phoneDisplay}
          </a>
        </div>
      </section>
    </div>
  );
}
