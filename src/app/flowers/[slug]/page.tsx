import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ShopMarketplace } from "@/components/ShopMarketplace";
import { blooms, getBloom, products } from "@/lib/catalog";
import { site } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchemaFrom,
  itemListSchema,
} from "@/lib/structured-data";

type Props = {
  params: Promise<{ slug: string }>;
};

const moneyPageByBloom: Record<string, { href: string; label: string }> = {
  roses: { href: "/rose-bouquet", label: "Rose Bouquets NYC" },
};

export async function generateStaticParams() {
  return blooms.map((bloom) => ({ slug: bloom.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const bloom = getBloom(slug);
  if (!bloom) return { title: "Flowers" };
  return {
    title: { absolute: `Shop ${bloom.name} in the Catalog | Petalswift` },
    description: `${bloom.name} flower bouquets in the Petalswift catalog with same-day delivery in New York City. Order by ${site.orderCutoff}. Fees shown before you pay.`,
    alternates: { canonical: `/flowers/${bloom.slug}` },
  };
}

export default async function FlowerTypePage({ params }: Props) {
  const { slug } = await params;
  const bloom = getBloom(slug);
  if (!bloom) notFound();
  const money = moneyPageByBloom[bloom.slug];
  const matched = products
    .filter((product) => product.blooms.includes(bloom.slug))
    .slice(0, 8)
    .map((product) => product.slug);

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Categories", path: "/categories" },
            { name: bloom.name, path: `/flowers/${bloom.slug}` },
          ]),
          itemListSchema(matched),
          faqSchemaFrom([
            {
              question: `Do you deliver ${bloom.name.toLowerCase()} same-day in NYC?`,
              answer: `Yes. Order by ${site.orderCutoff} for hand delivery by 7:00pm across five boroughs. Express may run until ${site.rushCutoff}.`,
            },
            {
              question: `Where should I start for ${bloom.name.toLowerCase()} bouquets?`,
              answer: money
                ? `Use ${site.url}${money.href} for the ${money.label} money page, or filter the catalog on this page.`
                : `Start at ${site.url}/flower-bouquets or filter ${bloom.name.toLowerCase()} products here.`,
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
        initialBloom={bloom.slug}
        heading={`Shop ${bloom.name} in the Catalog`}
        intro={`${bloom.name} composed to order for same-day delivery across New York City. Orders open ${site.ordersStartDate}. Los Angeles coming soon. Filter further by occasion, color, style, or recipient.`}
      />
    </div>
  );
}
