import Link from "next/link";
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from "@/lib/checkout-delivery";
import { site } from "@/lib/site";

const items = [
  {
    title: "Clear delivery pricing",
    body: `$${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD}. FREE at $${FREE_DELIVERY_THRESHOLD}+. No relay fees.`,
    href: "/delivery",
  },
  {
    title: "Cutoffs you can trust",
    body: `Order by ${site.orderCutoff} for hand delivery by 7:00pm · Express until ${site.rushCutoff}.`,
    href: "/delivery",
  },
  {
    title: "Launch commitments",
    body: "Pre-delivery photo + SMS updates start with paid orders May 1—after pilot testing.",
    href: "/readiness",
  },
  {
    title: "Human SMS support",
    body: `Text ${site.phoneDisplay} · Freshness remake when capacity allows.`,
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
