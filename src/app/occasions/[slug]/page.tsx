import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ShopMarketplace } from "@/components/ShopMarketplace";
import { getOccasion, occasions, products } from "@/lib/catalog";
import { site } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchemaFrom,
  itemListSchema,
} from "@/lib/structured-data";

type Props = {
  params: Promise<{ slug: string }>;
};

const moneyPageByOccasion: Record<string, { href: string; label: string }> = {
  birthday: {
    href: "/birthday-flower-bouquet",
    label: "Birthday Bouquet NYC",
  },
  "mothers-day": {
    href: "/mothers-day",
    label: "Mother’s Day Flowers NYC",
  },
  christmas: {
    href: "/christmas",
    label: "Christmas Flower Delivery NYC",
  },
};

export async function generateStaticParams() {
  return occasions.map((occasion) => ({ slug: occasion.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const occasion = getOccasion(slug);
  if (!occasion) return { title: "Occasions" };
  const money = moneyPageByOccasion[occasion.slug];
  const title =
    occasion.slug === "mothers-day"
      ? "Shop Mother’s Day Flower Styles NYC | Petalswift"
      : occasion.slug === "christmas"
        ? "Shop Christmas Flower Styles NYC | Petalswift"
        : `${occasion.seoTitle} | Petalswift`;
  return {
    title: { absolute: title },
    description: `${occasion.seoTitle}. Same-day delivery in New York City. Order by ${site.orderCutoff}. Fees shown before you pay. Opens ${site.ordersStartDate}.`,
    alternates: {
      canonical: money?.href ?? `/occasions/${occasion.slug}`,
    },
  };
}

export default async function OccasionPage({ params }: Props) {
  const { slug } = await params;
  const occasion = getOccasion(slug);
  if (!occasion) notFound();
  const money = moneyPageByOccasion[occasion.slug];
  const matched = products
    .filter((product) => product.occasions.includes(occasion.slug))
    .slice(0, 8)
    .map((product) => product.slug);
  const heading =
    occasion.slug === "mothers-day"
      ? "Shop Mother’s Day Flower Styles NYC"
      : occasion.slug === "christmas"
        ? "Shop Christmas Flower Styles NYC"
        : occasion.seoTitle;

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Marketplace", path: "/shop" },
            { name: occasion.name, path: `/occasions/${occasion.slug}` },
          ]),
          itemListSchema(matched),
          faqSchemaFrom([
            {
              question: `Can I get ${occasion.name.toLowerCase()} flowers same-day in NYC?`,
              answer: `Yes once orders open ${site.ordersStartDate}. Order by ${site.orderCutoff} for hand delivery by 7:00pm. Express may run until ${site.rushCutoff}.`,
            },
            {
              question: `Where is the main ${occasion.name.toLowerCase()} page?`,
              answer: money
                ? `The commercial page is ${site.url}${money.href}. This page filters the catalog by ${occasion.name.toLowerCase()}.`
                : `Browse matching bouquets here or start at ${site.url}/flower-bouquets.`,
            },
          ]),
        ]}
      />
      {money ? (
        <div className="site-shell pb-4 text-sm text-ink-soft">
          Main commercial page:{" "}
          <Link href={money.href} className="font-semibold text-leaf hover:underline">
            {money.label}
          </Link>
        </div>
      ) : null}
      <ShopMarketplace
        initialOccasion={occasion.slug}
        heading={heading}
        intro={occasion.blurb}
      />
    </div>
  );
}
