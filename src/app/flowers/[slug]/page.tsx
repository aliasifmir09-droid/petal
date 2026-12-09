import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ShopMarketplace } from "@/components/ShopMarketplace";
import { blooms, getBloom } from "@/lib/catalog";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blooms.map((bloom) => ({ slug: bloom.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const bloom = getBloom(slug);
  if (!bloom) return { title: "Flowers" };
  return {
    title: `${bloom.name} Flower Delivery NYC`,
    description: `${bloom.name} flower bouquets with same-day delivery in New York City from ${site.name}. Order by ${site.orderCutoff}. Fees shown before you pay. Los Angeles coming soon.`,
    alternates: { canonical: `/flowers/${bloom.slug}` },
  };
}

export default async function FlowerTypePage({ params }: Props) {
  const { slug } = await params;
  const bloom = getBloom(slug);
  if (!bloom) notFound();

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Categories", path: "/categories" },
          { name: bloom.name, path: `/flowers/${bloom.slug}` },
        ])}
      />
      <ShopMarketplace
        initialBloom={bloom.slug}
        heading={`${bloom.name} for New York City.`}
        intro={`${bloom.name} composed to order for same-day delivery across New York City. Orders open ${site.ordersStartDate}. Los Angeles coming soon. Filter further by occasion, color, style, or recipient.`}
      />
    </div>
  );
}
