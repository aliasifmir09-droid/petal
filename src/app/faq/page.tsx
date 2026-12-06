import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { JsonLd } from "@/components/JsonLd";
import { deliveryPricingFaqs } from "@/lib/checkout-delivery";
import { faqs, site } from "@/lib/site";
import { breadcrumbSchema, faqSchemaFrom } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "FAQ — Same-Day NYC Flower Delivery",
  description:
    "Petalswift FAQ: free delivery at $100+, $15 under $100, Express until 6:30pm, no service fees, pre-delivery photos, and same-day NYC hand delivery.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const combined = [...deliveryPricingFaqs, ...faqs];

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
          faqSchemaFrom(combined),
        ]}
      />

      <section className="site-shell pb-10">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          FAQ
        </p>
        <h1 className="font-display mt-4 max-w-3xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Clear answers for New York orders.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          Still need help? Call{" "}
          <a href={`tel:${site.phone}`} className="text-leaf hover:underline">
            {site.phoneDisplay}
          </a>{" "}
          or email <ContactEmail className="text-leaf hover:underline" />. For
          five-borough SEO answers see the{" "}
          <Link href="/qa" className="font-semibold text-leaf hover:underline">
            NYC Q&amp;A hub
          </Link>{" "}
          and{" "}
          <Link href="/blog" className="font-semibold text-leaf hover:underline">
            flower delivery blog
          </Link>
          .
        </p>
      </section>

      <section className="site-shell max-w-3xl space-y-8 pb-12">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink">
          Delivery &amp; pricing
        </h2>
        {deliveryPricingFaqs.map((faq) => (
          <article key={faq.question} className="border-b border-line pb-8">
            <h3 className="font-display text-2xl tracking-[-0.025em] text-ink md:text-3xl">
              {faq.question}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              {faq.answer}
            </p>
          </article>
        ))}
      </section>

      <section className="site-shell max-w-3xl space-y-8 pb-28">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink">
          More questions
        </h2>
        {faqs.map((faq) => (
          <article key={faq.question} className="border-b border-line pb-8">
            <h3 className="font-display text-2xl tracking-[-0.025em] text-ink md:text-3xl">
              {faq.question}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              {faq.answer}
            </p>
          </article>
        ))}
        <Link
          href="/shop"
          className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
        >
          Shop bouquets
        </Link>
      </section>
    </div>
  );
}
