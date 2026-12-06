import Link from "next/link";
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from "@/lib/checkout-delivery";
import { site } from "@/lib/site";

const items = [
  {
    title: "Pre-delivery photo",
    body: site.preDeliveryPhoto,
    href: "/nyc-edge#pre-delivery-photo",
  },
  {
    title: "Clear delivery pricing",
    body: `$${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD}. FREE at $${FREE_DELIVERY_THRESHOLD}+. No relay fees.`,
    href: "/delivery",
  },
  {
    title: "Express until 6:30pm",
    body: `Order by ${site.orderCutoff} standard · Express / Evening Rush until ${site.rushCutoff}.`,
    href: "/delivery",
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
