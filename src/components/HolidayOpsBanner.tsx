import Link from "next/link";
import { site } from "@/lib/site";

export function HolidayOpsBanner() {
  return (
    <section className="border-b border-line bg-leaf text-porcelain">
      <div className="site-shell flex flex-col gap-3 py-2.5 md:flex-row md:items-center md:justify-between md:py-3">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm leading-relaxed md:text-[0.95rem]">
          <span className="inline-flex rounded-md bg-petal px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-ink">
            Launch notice
          </span>
          <span>
            <span className="font-semibold text-porcelain">
              {site.officialLine}
            </span>{" "}
            Mother&apos;s Day {site.mothersDayDate}. Browse now; checkout opens
            on launch day.
          </span>
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/mothers-day"
            className="inline-flex rounded-full bg-petal px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-petal-deep"
          >
            Mother&apos;s Day
          </Link>
          <Link
            href="/order"
            className="inline-flex rounded-full border border-porcelain/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-porcelain transition-colors hover:bg-white/10"
          >
            How orders work
          </Link>
        </div>
      </div>
    </section>
  );
}
