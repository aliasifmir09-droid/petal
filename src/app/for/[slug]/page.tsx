import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ShopMarketplace } from "@/components/ShopMarketplace";
import { getRecipient, recipients } from "@/lib/catalog";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return recipients.map((recipient) => ({ slug: recipient.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipient = getRecipient(slug);
  if (!recipient) return { title: "Recipients" };
  return {
    title: `Flowers ${recipient.name} | NYC & LA Delivery`,
    description: `Send flowers ${recipient.name.toLowerCase()} with same-day delivery in New York City and Los Angeles from ${site.name}.`,
    alternates: { canonical: `/for/${recipient.slug}` },
  };
}

export default async function RecipientPage({ params }: Props) {
  const { slug } = await params;
  const recipient = getRecipient(slug);
  if (!recipient) notFound();

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Categories", path: "/categories" },
          { name: recipient.name, path: `/for/${recipient.slug}` },
        ])}
      />
      <ShopMarketplace
        initialRecipient={recipient.slug}
        heading={`Flowers ${recipient.name.toLowerCase()} in NYC and LA.`}
        intro={`Bouquets and arrangements chosen for ${recipient.name.replace(/^For\s+/i, "").toLowerCase()} recipients, with same-day delivery across New York City and Los Angeles. Orders open ${site.ordersStartDate}.`}
      />
    </div>
  );
}
