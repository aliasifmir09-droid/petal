import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ShopMarketplace } from "@/components/ShopMarketplace";
import { colors, getColor } from "@/lib/catalog";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return colors.map((color) => ({ slug: color.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const color = getColor(slug);
  if (!color) return { title: "Colors" };
  return {
    title: `${color.name} Flowers NYC & LA Delivery`,
    description: `${color.name} flower bouquets with same-day delivery in New York City and Los Angeles from ${site.name}.`,
    alternates: { canonical: `/colors/${color.slug}` },
  };
}

export default async function ColorPage({ params }: Props) {
  const { slug } = await params;
  const color = getColor(slug);
  if (!color) notFound();

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Categories", path: "/categories" },
          { name: color.name, path: `/colors/${color.slug}` },
        ])}
      />
      <ShopMarketplace
        initialColor={color.slug}
        heading={`${color.name} flowers for NYC and LA.`}
        intro={`Shop ${color.name.toLowerCase()} bouquets and arrangements with same-day windows in New York City and Los Angeles. Orders open ${site.ordersStartDate}.`}
      />
    </div>
  );
}
