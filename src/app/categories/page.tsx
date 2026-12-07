import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { categoryGroups } from "@/lib/category-groups";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "Flower Categories NYC | Petalswift Shop by Occasion",
  },
  description:
    "Shop Petalswift flower categories for New York City: occasion, flower type, color, design, and recipient. Same-day by 2:00pm ET from May 1, 2027. Los Angeles coming soon.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Categories", path: "/categories" },
        ])}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Petalswift · New York City &amp; Los Angeles
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Shop every flower category.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          Browse by occasion, flower type, color, design, and recipient—written
          for {site.name} same-day delivery in New York City. {site.comingSoonLa}
          Orders open {site.ordersStartDate}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/arrangements"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            All arrangements
          </Link>
          <Link
            href="/mothers-day"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Mother&apos;s Day
          </Link>
        </div>
      </section>

      <div className="site-shell space-y-16 pb-24">
        {categoryGroups.map((group) => (
          <section key={group.id} id={group.id}>
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
                  {group.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-ink-soft md:text-base">
                  {group.intro}
                </p>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {group.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border border-line bg-porcelain/70 px-4 py-5 transition-colors hover:border-leaf hover:bg-porcelain"
                >
                  <p className="text-sm font-semibold text-ink md:text-base">
                    {link.name}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
