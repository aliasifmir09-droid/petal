import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PartnerBadgeTool } from "@/components/PartnerBadgeTool";
import { getLiveSellers } from "@/lib/sellers";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: { absolute: "Official Same-Day Partner Badge | Petalswift" },
  description:
    "Embed the Official Petalswift Same-Day Partner badge on your florist website—links back to your Petalswift shop for local SEO.",
  alternates: { canonical: "/sell/partner-badge" },
};

export default function PartnerBadgePage() {
  const shops = getLiveSellers();

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sell", path: "/sell" },
          { name: "Partner badge", path: "/sell/partner-badge" },
        ])}
      />
      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Partner backlinks
        </p>
        <h1 className="font-display mt-4 max-w-3xl text-5xl tracking-[-0.035em] text-ink md:text-6xl">
          Official Petalswift Same-Day Partner badge.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
          Embed this badge on your florist website. It links back to your
          Petalswift shop page—building local trust signals and neighborhood
          SEO equity.
        </p>
      </section>
      <PartnerBadgeTool shops={shops} />
    </div>
  );
}
