import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LocalNap } from "@/components/LocalNap";
import { gbpChecklist } from "@/lib/local-entities";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "Google Business Profile Checklist | Petalswift NYC",
  },
  description:
    "Petalswift Google Business Profile checklist: claim and verify the Jackson Heights office NAP, NYC service areas, hours, photos, and review rules before May 1, 2027.",
  alternates: { canonical: "/google-business" },
};

export default function GoogleBusinessPage() {
  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Google Business Profile", path: "/google-business" },
        ])}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Local SEO · before {site.ordersStartDate}
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Google Business Profile checklist.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {site.gbpStatus} Claim the profile with the exact office NAP below.
          Service area for launch is New York City five boroughs only—never add
          Los Angeles until a verified partner and checkout are live. Do not
          mark this address as a walk-in flower shop. Directory listings (Yelp,
          Apple Maps, Bing, florist sites) must match the same name, address,
          phone, hours, and website.
        </p>
        <p className="mt-4 max-w-2xl text-sm font-semibold text-ink">
          {site.opsTruth.oneLiner}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={site.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            Open office on Google Maps
          </a>
          <Link
            href="/launch"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Launch ranking plan
          </Link>
        </div>
      </section>

      <section className="site-shell grid gap-10 pb-16 lg:grid-cols-[0.9fr_1.1fr]">
        <LocalNap />
        <div>
          <h2 className="font-display text-3xl tracking-[-0.03em] text-ink">
            Setup steps
          </h2>
          <ol className="mt-6 space-y-5">
            {gbpChecklist.map((item, index) => (
              <li key={item.id} className="border-t border-line pt-5">
                <p className="text-[0.7rem] uppercase tracking-[0.16em] text-ink-soft/75">
                  {index + 1}. {item.owner}
                </p>
                <h3 className="mt-2 font-display text-2xl tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="site-shell border border-line bg-leaf px-6 py-10 text-porcelain md:px-10 mb-24">
        <h2 className="font-display text-3xl tracking-[-0.03em] md:text-4xl">
          After the profile is live
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-porcelain/80 md:text-base">
          Add the public Google Business URL to{" "}
          <code className="text-porcelain">site.sameAs</code> so Organization
          schema matches directories. Keep weekly posts through Mother&apos;s Day{" "}
          {site.mothersDayDate}.
        </p>
      </section>
    </div>
  );
}
