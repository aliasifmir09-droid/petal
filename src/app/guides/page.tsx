import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { localGuides } from "@/lib/hyperlocal-seo";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Local Flower Delivery Guides — NYC & LA",
  description:
    "Hospital, hotel, and fee-comparison guides for Petalswift same-day flower delivery in New York City and Los Angeles.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Local guides
        </p>
        <h1 className="font-display mt-4 max-w-3xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Guides gift buyers and assistants actually search.
        </h1>
        <p className="mt-6 max-w-2xl text-base text-ink-soft md:text-lg">
          Hospital rules, hotel desks, and transparent fee comparisons—built to
          earn links and convert high-intent local searches.
        </p>
      </section>
      <section className="site-shell grid gap-4 pb-24 md:grid-cols-2">
        {localGuides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="border border-line bg-porcelain/60 p-6 transition-colors hover:border-leaf"
          >
            <p className="text-[0.7rem] uppercase tracking-[0.16em] text-ink-soft">
              {guide.kind} · {guide.city}
            </p>
            <h2 className="font-display mt-3 text-2xl text-ink">{guide.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {guide.description}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
