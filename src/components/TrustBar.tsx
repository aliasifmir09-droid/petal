import Link from "next/link";
import { site } from "@/lib/site";

const items = [
  {
    title: "Pre-delivery photo",
    body: site.preDeliveryPhoto,
    href: "/nyc-edge#pre-delivery-photo",
  },
  {
    title: "All-in pricing",
    body: "Zero relay fees. Bouquet + flat borough fee before pay. No holiday surges.",
    href: "/nyc-edge#all-in-pricing",
  },
  {
    title: "After-Work Rush",
    body: `Order by ${site.rushCutoff} for 2-hour rush when evening partners have capacity.`,
    href: "/nyc-edge#after-work-rush",
  },
  {
    title: "Human SMS support",
    body: `Text ${site.phoneDisplay} · 3-hour Freshness Promise remake.`,
    href: "/nyc-edge#human-support",
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-line bg-porcelain">
      <div className="site-shell grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:py-8">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="rounded-xl border border-line bg-canvas/40 p-4 transition-colors hover:border-leaf"
          >
            <p className="text-sm font-semibold text-ink">{item.title}</p>
            <p className="mt-2 text-xs leading-relaxed text-ink-soft md:text-sm">
              {item.body}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
