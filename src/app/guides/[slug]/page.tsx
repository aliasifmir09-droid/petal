import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { getLocalGuide, localGuides } from "@/lib/hyperlocal-seo";
import { site } from "@/lib/site";
import { breadcrumbSchema, faqSchemaFrom } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return localGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getLocalGuide(slug);
  if (!guide) return { title: "Guides" };
  return {
    title: guide.title.length > 60 ? `${guide.title.slice(0, 57)}…` : guide.title,
    description: guide.description.slice(0, 160),
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: `/guides/${guide.slug}`,
      type: "article",
    },
  };
}

export default async function LocalGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getLocalGuide(slug);
  if (!guide) notFound();

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            datePublished: "2026-12-06",
            dateModified: "2026-12-06",
            author: { "@type": "Organization", name: site.name },
            mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
          },
          faqSchemaFrom(guide.faqs),
        ]}
      />

      <article className="site-shell max-w-3xl pb-20">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Local guide · {guide.kind}
        </p>
        <h1 className="font-display mt-4 text-5xl tracking-[-0.035em] text-ink md:text-6xl">
          {guide.h1}
        </h1>
        <p className="mt-6 text-base leading-relaxed text-ink-soft md:text-lg">
          {guide.lead}
        </p>

        <div className="mt-12 space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-3xl text-ink">{section.heading}</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {guide.faqs.length > 0 ? (
          <section className="mt-14 space-y-6 border-t border-line pt-10">
            <h2 className="font-display text-3xl text-ink">FAQ</h2>
            {guide.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-display text-2xl text-ink">{faq.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
                  {faq.answer}
                </p>
              </div>
            ))}
          </section>
        ) : null}

        <ul className="mt-12 flex flex-wrap gap-3">
          {guide.relatedPaths.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex border border-line px-4 py-2 text-sm text-ink hover:border-leaf hover:text-leaf"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={`tel:${site.phone}`}
              className="inline-flex bg-leaf px-4 py-2 text-sm text-porcelain hover:bg-leaf-deep"
            >
              Call {site.phoneDisplay}
            </a>
          </li>
        </ul>
      </article>
    </div>
  );
}
