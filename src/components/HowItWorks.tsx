import Link from "next/link";
import { site } from "@/lib/site";

export function HowItWorks({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={
        compact
          ? "border border-line bg-porcelain/70 p-6"
          : "border-y border-line bg-porcelain/60"
      }
    >
      <div className={compact ? undefined : "site-shell py-14 md:py-16"}>
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-leaf">
          How Petalswift works
        </p>
        <h2
          className={`font-display mt-3 tracking-[-0.03em] text-ink ${
            compact ? "text-2xl" : "text-3xl md:text-5xl"
          }`}
        >
          A florist marketplace—not a wire gatherer.
        </h2>
        <p
          className={`mt-4 max-w-3xl leading-relaxed text-ink-soft ${
            compact ? "text-sm" : "text-base md:text-lg"
          }`}
        >
          {site.howItWorks}
        </p>
        <ul
          className={`mt-6 grid gap-4 ${compact ? "" : "md:grid-cols-3"} text-sm text-ink-soft`}
        >
          <li className="border-t border-line pt-3 transition-transform duration-500 ease-out hover:-translate-y-0.5">
            <span className="font-semibold text-ink">New York City</span>
            <span className="mt-1 block">{site.marketStatus.nyc}</span>
          </li>
          <li className="border-t border-line pt-3 transition-transform duration-500 ease-out hover:-translate-y-0.5">
            <span className="font-semibold text-ink">Los Angeles</span>
            <span className="mt-1 block">{site.marketStatus.losAngeles}</span>
          </li>
          <li className="border-t border-line pt-3 transition-transform duration-500 ease-out hover:-translate-y-0.5">
            <span className="font-semibold text-ink">Nationwide</span>
            <span className="mt-1 block">{site.marketStatus.nationwide}</span>
          </li>
        </ul>
        {!compact ? (
          <p className="mt-6 max-w-3xl text-sm text-ink-soft">
            {site.opsMaturity}{" "}
            <Link href="/readiness" className="font-semibold text-leaf hover:underline">
              Market readiness
            </Link>
            {" · "}
            <Link href="/order" className="font-semibold text-leaf hover:underline">
              How to order
            </Link>
            .
          </p>
        ) : null}
      </div>
    </section>
  );
}
