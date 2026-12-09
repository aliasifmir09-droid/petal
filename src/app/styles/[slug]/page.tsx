import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ShopMarketplace } from "@/components/ShopMarketplace";
import { getStyle, products, styles } from "@/lib/catalog";
import { site } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchemaFrom,
  itemListSchema,
} from "@/lib/structured-data";

type Props = {
  params: Promise<{ slug: string }>;
};

const styleSeo: Record<
  string,
  { title: string; heading: string; money?: { href: string; label: string } }
> = {
  "hand-tied": {
    title: "Shop Hand-Tied Styles NYC | Petalswift",
    heading: "Shop Hand-Tied Styles NYC",
    money: {
      href: "/hand-tied-flower-bouquet",
      label: "Hand-Tied Bouquets NYC",
    },
  },
  "lily-free": {
    title: "Shop Lily-Free Styles NYC | Petalswift",
    heading: "Shop Lily-Free Styles NYC",
    money: {
      href: "/lily-free-bouquets-nyc",
      label: "Lily-Free Bouquets NYC",
    },
  },
};

export async function generateStaticParams() {
  return styles.map((style) => ({ slug: style.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const style = getStyle(slug);
  if (!style) return { title: "Styles" };
  const seo = styleSeo[style.slug];
  const title = seo?.title ?? `Shop ${style.name} Styles NYC | Petalswift`;
  return {
    title: { absolute: title },
    description: `${style.blurb} Browse the catalog filter for ${style.name.toLowerCase()}. Same-day New York City delivery from Petalswift. Order by 2:00pm ET.`,
    alternates: { canonical: `/styles/${style.slug}` },
  };
}

export default async function StylePage({ params }: Props) {
  const { slug } = await params;
  const style = getStyle(slug);
  if (!style) notFound();
  const seo = styleSeo[style.slug];
  const money = seo?.money;
  const matched = products
    .filter((product) => product.styles.includes(style.slug))
    .slice(0, 8)
    .map((product) => product.slug);

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Arrangements", path: "/arrangements" },
            { name: style.name, path: `/styles/${style.slug}` },
          ]),
          itemListSchema(matched),
          faqSchemaFrom([
            {
              question: `Can I order ${style.name.toLowerCase()} flowers same-day in NYC?`,
              answer: `Yes. Filter ${style.name.toLowerCase()} styles here, then order by ${site.orderCutoff} for hand delivery by 7:00pm. Express may run until ${site.rushCutoff}.`,
            },
            {
              question: `Where is the main ${style.name.toLowerCase()} bouquet page?`,
              answer: money
                ? `The commercial ${money.label} page is ${site.url}${money.href}. This page is the catalog filter for ${style.name.toLowerCase()} styles.`
                : `Browse matching bouquets here or open ${site.url}/flower-bouquets for the main NYC flower bouquets collection.`,
            },
          ]),
        ]}
      />
      {money ? (
        <div className="site-shell pb-4 text-sm text-ink-soft">
          Looking for the money page?{" "}
          <Link href={money.href} className="font-semibold text-leaf hover:underline">
            {money.label}
          </Link>
        </div>
      ) : null}
      <ShopMarketplace
        initialStyle={style.slug}
        heading={seo?.heading ?? `Shop ${style.name} Styles NYC`}
        intro={style.blurb}
      />
    </div>
  );
}
