import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Single crawlable trust strip — city, open date, cutoff, fees, phone.
 * Keep identical facts on homepage, about, order, delivery, readiness.
 */
export function OpsTruthBar({ compact = false }: { compact?: boolean }) {
  const t = site.opsTruth;

  return (
    <section
      className={
        compact
          ? "border border-line bg-porcelain/80 px-4 py-4"
          : "border-y border-line bg-porcelain/90"
      }
      aria-label="Petalswift delivery facts"
    >
      <div className={compact ? undefined : "site-shell py-5 md:py-6"}>
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-leaf">
          Official facts · one answer everywhere
        </p>
        <p className="mt-2 max-w-4xl text-sm font-semibold text-ink md:text-base">
          {t.oneLiner}
        </p>
        <dl className="mt-4 grid gap-3 text-sm text-ink-soft sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-[0.65rem] uppercase tracking-[0.16em] text-ink-soft/70">
              Active market
            </dt>
            <dd className="mt-1 font-semibold text-ink">{t.activeMarket}</dd>
          </div>
          <div>
            <dt className="text-[0.65rem] uppercase tracking-[0.16em] text-ink-soft/70">
              Same-day cutoff
            </dt>
            <dd className="mt-1 font-semibold text-ink">
              {t.cutoff} · by {t.deliverBy}
            </dd>
          </div>
          <div>
            <dt className="text-[0.65rem] uppercase tracking-[0.16em] text-ink-soft/70">
              Delivery fees
            </dt>
            <dd className="mt-1 font-semibold text-ink">
              {t.feeUnder100} under $100 · FREE {t.freeAt}
            </dd>
          </div>
          <div>
            <dt className="text-[0.65rem] uppercase tracking-[0.16em] text-ink-soft/70">
              Phone · hours
            </dt>
            <dd className="mt-1 font-semibold text-ink">
              <a href={`tel:${site.phone}`} className="hover:text-leaf">
                {t.phone}
              </a>
              <span className="mt-0.5 block text-xs font-normal text-ink-soft">
                {t.hours}
              </span>
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-xs leading-relaxed text-ink-soft">
          Fulfilled by {t.fulfilledBy}. {t.activeMarketDetail}{" "}
          <Link href="/readiness" className="font-semibold text-leaf hover:underline">
            Market readiness
          </Link>
          {" · "}
          <Link href="/google-business" className="font-semibold text-leaf hover:underline">
            Google Business checklist
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
