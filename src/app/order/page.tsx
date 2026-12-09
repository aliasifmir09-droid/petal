import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { OpsTruthBar } from "@/components/OpsTruthBar";
import { site } from "@/lib/site";
import {
  breadcrumbSchema,
  flowerDeliveryServiceSchema,
  howToOrderSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "Order Same-Day Flowers NYC — Opens May 1 | Petalswift",
  },
  description:
    "Order same-day NYC flowers from May 1, 2027. FREE delivery at $100+. Call (917) 460-5550 or shop online. Order by 2:00pm ET for hand delivery by 7:00pm. Los Angeles not orderable yet.",
  alternates: {
    canonical: "/order",
    languages: {
      "en-US": "/order",
      "x-default": "/order",
    },
  },
};

const steps = [
  {
    title: "1. Pick the arrangement",
    body: "Shop Mother’s Day, all arrangements, or call us with a color story, budget, and occasion.",
    href: "/mothers-day",
    cta: "Shop Mother’s Day",
  },
  {
    title: "2. Confirm ZIP + date",
    body: `Orders open ${site.ordersStartDate}. Same-day across five boroughs when ordered by ${site.orderCutoff}. Mother’s Day ${site.mothersDayDate}.`,
    href: "/delivery",
    cta: "Check delivery",
  },
  {
    title: "3. Checkout or call",
    body: `Add to cart online, or place the order by phone at ${site.phoneDisplay}. Corporate lists: email the atelier.`,
    href: "/cart",
    cta: "Open cart",
  },
];

export default function OrderPage() {
  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Start an order", path: "/order" },
          ]),
          howToOrderSchema(),
          flowerDeliveryServiceSchema(),
        ]}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Taking orders from {site.ordersStartDate} · {site.holidaySeason}
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Orders open May 1, 2027.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {site.officialLine} {site.nycFulfillment} Same-day bouquets,
          Mother&apos;s Day gifts, and corporate deliveries. Browse now;
          checkout opens on launch day. {site.comingSoonLa}
        </p>
        <div className="mt-8">
          <HowItWorks compact />
        </div>
        <div className="mt-8">
          <OpsTruthBar compact />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`tel:${site.phone}`}
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            Call {site.phoneDisplay}
          </a>
          <Link
            href="/mothers-day"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Mother&apos;s Day catalog
          </Link>
          <ContactEmail
            subject="Flower order NYC"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Email order
          </ContactEmail>
          <Link
            href="/contact"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            LA launch list
          </Link>
        </div>
      </section>

      <section className="site-shell grid gap-6 pb-16 md:grid-cols-3">
        {steps.map((step) => (
          <article
            key={step.title}
            className="border border-line bg-porcelain/70 p-6"
          >
            <h2 className="font-display text-2xl tracking-[-0.02em] text-ink">
              {step.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {step.body}
            </p>
            <Link
              href={step.href}
              className="mt-6 inline-flex text-sm text-leaf underline-offset-4 hover:underline"
            >
              {step.cta} →
            </Link>
          </article>
        ))}
      </section>

      <section className="site-shell border border-line bg-leaf px-6 py-10 text-porcelain md:px-10 mb-24">
        <h2 className="font-display text-3xl tracking-[-0.03em] md:text-4xl">
          NAP for maps, SEO, and AI answers
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-porcelain/80 md:text-base">
          Use these exact details everywhere—Google Business, directories, and AI
          assistants—so shoppers find the real local florist before orders open.
        </p>
        <dl className="mt-8 grid gap-4 text-sm md:grid-cols-2 md:text-base">
          <div>
            <dt className="text-porcelain/60">Name</dt>
            <dd>{site.name}</dd>
          </div>
          <div>
            <dt className="text-porcelain/60">Phone</dt>
            <dd>
              <a href={`tel:${site.phone}`} className="hover:underline">
                {site.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-porcelain/60">Address</dt>
            <dd>
              {site.address.streetAddress}, {site.address.addressLocality},{" "}
              {site.address.addressRegion} {site.address.postalCode}
            </dd>
          </div>
          <div>
            <dt className="text-porcelain/60">Website</dt>
            <dd>{site.url}</dd>
          </div>
          <div>
            <dt className="text-porcelain/60">Orders open</dt>
            <dd>{site.ordersStartDate}</dd>
          </div>
          <div>
            <dt className="text-porcelain/60">Mother&apos;s Day</dt>
            <dd>{site.mothersDayDate}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
