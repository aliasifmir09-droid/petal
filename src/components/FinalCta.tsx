import Link from "next/link";
import { AstronautMascot } from "@/components/AstronautMascot";
import { site } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="section-gap">
      <div className="site-shell">
        <div className="precious-sheen relative overflow-hidden border border-line bg-porcelain px-8 py-16 md:px-16 md:py-24">
          <div
            aria-hidden
            className="precious-glow-breathe pointer-events-none absolute -right-16 top-0 h-72 w-72 rounded-full bg-petal/30 blur-3xl"
          />
          <div
            aria-hidden
            className="precious-glow-breathe pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-leaf/15 blur-3xl"
          />
          <div className="precious-ambient" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-12">
            <div>
              <p className="font-display text-4xl tracking-[-0.035em] text-ink md:text-6xl">
                Same-day flowers for New York City.
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
                Orders open {site.ordersStartDate}. Shop Mother&apos;s Day early,
                browse arrangements now, or call the atelier when checkout goes
                live. {site.nycFulfillment} {site.comingSoonLa}
              </p>
              <div className="mt-11 flex flex-wrap gap-4">
                <Link href="/mothers-day" className="btn-spark">
                  Mother&apos;s Day flowers
                </Link>
                <Link href="/order" className="btn-brand">
                  How to order
                </Link>
                <a
                  href={`tel:${site.phone}`}
                  className="inline-flex border border-ink/15 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-leaf hover:text-leaf"
                >
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="mx-auto hidden w-[160px] sm:block md:mx-0 md:w-[200px]">
              <AstronautMascot variant="companion" href="/arrangements" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
