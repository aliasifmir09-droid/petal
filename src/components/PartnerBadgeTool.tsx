"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { partnerBadgeSnippet } from "@/lib/hyperlocal-seo";
import type { SellerShop } from "@/lib/sellers";
import { site } from "@/lib/site";

export function PartnerBadgeTool({ shops }: { shops: SellerShop[] }) {
  const [shopSlug, setShopSlug] = useState(shops[0]?.slug ?? "petalswift-atelier");
  const shop = shops.find((s) => s.slug === shopSlug) ?? shops[0];
  const href = shop ? `/sell/shops/${shop.slug}` : "/sell/shops";
  const snippet = useMemo(
    () =>
      partnerBadgeSnippet({
        shopName: shop?.name ?? site.name,
        href,
      }),
    [shop?.name, href],
  );

  return (
    <section className="site-shell grid gap-10 pb-24 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-4">
        <label className="block text-sm text-ink-soft">
          Partner shop
          <select
            className="mt-2 w-full border border-ink/15 bg-white px-3 py-2 text-ink"
            value={shopSlug}
            onChange={(e) => setShopSlug(e.target.value)}
          >
            {shops.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <div
          className="border border-line bg-porcelain/70 p-6"
          // Partner-controlled preview of the embed snippet we generate above.
          dangerouslySetInnerHTML={{ __html: snippet }}
        />
        <p className="text-xs text-ink-soft">
          Preview only. Copy the HTML snippet for your site. Prefer linking to
          your shop or a Phase 1 neighborhood page such as{" "}
          <Link href="/nyc/manhattan/midtown" className="text-leaf hover:underline">
            Midtown
          </Link>
          .
        </p>
      </div>
      <div>
        <p className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft/75">
          HTML snippet
        </p>
        <textarea
          readOnly
          className="mt-3 h-64 w-full border border-line bg-white p-4 font-mono text-xs text-ink"
          value={snippet}
          onFocus={(e) => e.currentTarget.select()}
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/sell" className="btn-brand">
            Sell on Petalswift
          </Link>
          <Link href="/local-seo" className="btn-spark">
            Local SEO plan
          </Link>
        </div>
      </div>
    </section>
  );
}
