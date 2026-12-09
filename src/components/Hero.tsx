import Image from "next/image";
import Link from "next/link";
import { AstronautMascot } from "@/components/AstronautMascot";
import { site } from "@/lib/site";

const promos = [
  {
    href: "/mothers-day",
    badge: `Mother’s Day ${site.mothersDayShort}`,
    title: "Mother’s Day flower delivery NYC",
    cta: "Shop Mother’s Day",
    tone: "blue" as const,
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Petalswift Mother’s Day flower bouquet for New York City",
  },
  {
    href: "/flower-bouquets",
    badge: "From $78",
    title: "Flower bouquet delivery NYC",
    cta: "Shop bouquets",
    tone: "blue" as const,
    image:
      "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Flower bouquet gift for New York City delivery",
  },
  {
    href: "/delivery",
    badge: "Five boroughs",
    title: "NYC same-day fees — free at $100+",
    cta: "See delivery fees",
    tone: "blue" as const,
    image:
      "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Same-day bouquet delivery across New York City boroughs",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-canvas pb-6 pt-4 md:pb-8 md:pt-5">
      <div className="site-shell">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 md:mb-5">
          <p className="text-sm text-ink-soft">
            <span className="font-semibold text-ink">{site.name}</span> · Orders
            open {site.ordersStartDate} · New York City · {site.activeCampaign}
          </p>
          <Link
            href="/order"
            className="text-sm font-semibold text-leaf underline-offset-2 hover:underline"
          >
            Start an order →
          </Link>
        </div>

        <div className="hero-stagger grid gap-4 md:grid-cols-12 md:gap-5 lg:gap-6">
          <div className="precious-sheen relative overflow-hidden rounded-xl bg-gradient-to-br from-porcelain via-canvas to-mist/40 md:col-span-5 md:min-h-[420px]">
            <div className="astronaut-hero-glow" aria-hidden />
            <div className="relative z-[1] grid h-full min-h-[360px] grid-rows-[1fr_auto] md:min-h-[420px]">
              <div className="flex items-end justify-center px-3 pt-4 md:px-5 md:pt-5">
                <div className="w-full max-w-[240px] md:max-w-[260px]">
                  <AstronautMascot variant="hero" />
                </div>
              </div>
              <div className="relative z-[2] p-5 pt-1 md:p-7 md:pt-2">
                <span className="inline-flex w-fit rounded-md bg-petal px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-ink">
                  Free delivery $100+
                </span>
                <h1 className="mt-2 max-w-sm text-3xl font-bold leading-tight tracking-[-0.02em] text-ink md:text-4xl">
                  Same-day flower delivery NYC
                </h1>
                <p className="mt-2 max-w-sm text-sm text-ink-soft">
                  Order by 2:00pm ET · $15 under $100 · FREE at $100+. Bouquet
                  in hand — every time.
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link href="/same-day-flower-delivery-nyc" className="btn-spark">
                    Shop same-day NYC
                  </Link>
                  <Link
                    href="/subscribe"
                    className="inline-flex items-center text-sm font-semibold text-leaf underline-offset-2 hover:underline"
                  >
                    Autoship without a subscription →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 md:col-span-7 md:grid-cols-3 md:gap-5 lg:gap-6">
            {promos.map((promo) => (
              <Link
                key={promo.href}
                href={promo.href}
                className={`precious-card group flex min-h-[280px] flex-col overflow-hidden rounded-xl md:min-h-[420px] ${
                  promo.tone === "blue"
                    ? "bg-leaf-deep text-porcelain"
                    : "bg-porcelain text-ink"
                }`}
              >
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <span
                    className={`inline-flex w-fit rounded-md px-2 py-1 text-[0.65rem] font-bold uppercase tracking-[0.08em] ${
                      promo.tone === "blue"
                        ? "bg-white/15 text-porcelain"
                        : "bg-canvas text-ink"
                    }`}
                  >
                    {promo.badge}
                  </span>
                  <h2 className="mt-4 text-xl font-bold leading-snug tracking-[-0.02em] md:text-2xl">
                    {promo.title}
                  </h2>
                  <span
                    className={`mt-3 text-sm font-semibold underline underline-offset-4 ${
                      promo.tone === "blue" ? "text-petal" : "text-leaf"
                    }`}
                  >
                    {promo.cta}
                  </span>
                </div>
                <div className="relative mt-auto h-36 md:h-44">
                  <Image
                    src={promo.image}
                    alt={promo.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 22vw"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 right-2 z-20 hidden lg:block xl:right-6">
        <div className="pointer-events-auto drop-shadow-xl">
          <AstronautMascot variant="float" href="/arrangements" />
        </div>
      </div>
    </section>
  );
}
