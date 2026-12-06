import Link from "next/link";
import { blooms, occasions, styles } from "@/lib/catalog";

const featuredOccasions = [
  "birthday",
  "anniversary",
  "romance",
  "mothers-day",
  "valentines-day",
  "congratulations",
  "get-well",
  "sympathy",
];

export function OccasionsStrip() {
  const spotlight = occasions.filter((o) => featuredOccasions.includes(o.slug));

  return (
    <section className="section-gap border-y border-line bg-porcelain">
      <div className="site-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-leaf">
              Shop every category
            </p>
            <h2 className="font-display mt-4 text-3xl tracking-[-0.03em] text-ink md:text-5xl">
              Occasions, flower types, and designs for NYC and LA.
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-sm font-semibold text-leaf underline-offset-4 hover:underline"
          >
            View all categories
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8 lg:gap-10">
          {spotlight.map((occasion) => (
            <Link
              key={occasion.slug}
              href={`/occasions/${occasion.slug}`}
              className="group border border-line bg-canvas/50 px-5 py-8 transition-colors hover:border-leaf hover:bg-porcelain md:px-6 md:py-10"
            >
              <p className="font-display text-xl tracking-[-0.02em] text-ink md:text-2xl">
                {occasion.name}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink-soft md:text-sm">
                {occasion.blurb}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/75">
            Flower types
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {blooms.map((bloom) => (
              <Link
                key={bloom.slug}
                href={`/flowers/${bloom.slug}`}
                className="border border-line bg-porcelain px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:border-leaf hover:text-leaf"
              >
                {bloom.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/75">
            Designs
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {styles.map((style) => (
              <Link
                key={style.slug}
                href={`/styles/${style.slug}`}
                className="border border-line bg-porcelain px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:border-leaf hover:text-leaf"
              >
                {style.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
