import Link from "next/link";
import { nycEdge } from "@/lib/nyc-edge";
import { boroughs, site } from "@/lib/site";

export function NycPromise() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-leaf text-porcelain">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-petal/15 blur-3xl"
      />
      <div className="site-shell section-gap">
        <div className="max-w-2xl">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-petal">
            Built for New York City
          </p>
          <h2 className="font-display mt-5 text-4xl leading-[1.02] tracking-[-0.035em] md:text-6xl">
            Not another wire-service gatherer.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-porcelain/72 md:text-lg">
            All-in prices, Express until {site.rushCutoff}, doorman handoffs in
            water, and humans on SMS. Pre-delivery photos and remake SLAs are
            launch commitments from {site.ordersStartDate}—after pilot testing.
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3 lg:grid-cols-5">
          {nycEdge.pillars.map((pillar) => (
            <div key={pillar.slug}>
              <h3 className="font-display text-xl tracking-[-0.025em] md:text-2xl">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-porcelain/70">
                {pillar.buyerSees}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-x-6 gap-y-3 text-sm text-porcelain/80">
          {boroughs.map((borough) => (
            <Link
              key={borough.slug}
              href={`/nyc/${borough.slug}`}
              className="underline-offset-4 hover:text-porcelain hover:underline"
            >
              {borough.name}
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/nyc-edge"
            className="inline-flex bg-porcelain px-7 py-3.5 text-sm text-leaf transition-colors hover:bg-white"
          >
            See the NYC edge
          </Link>
          <Link
            href="/delivery"
            className="inline-flex border border-porcelain/40 px-7 py-3.5 text-sm text-porcelain transition-colors hover:border-porcelain"
          >
            Fees &amp; windows
          </Link>
        </div>
      </div>
    </section>
  );
}
