import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const promos = [
  {
    href: "/same-day-flower-delivery-nyc",
    badge: "Free delivery $100+",
    title: "Same-day flower delivery NYC",
    support:
      "Order by 2:00pm ET for delivery by 7:00pm. Flat $15 under $100 · FREE at $100+. Express until 6:30pm ET when capacity remains.",
    cta: "Shop same-day NYC",
    tone: "light" as const,
    image:
      "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Petalswift same-day flower delivery bouquet in New York City",
    featured: true,
  },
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
  const featured = promos.find((p) => p.featured)!;
  const rest = promos.filter((p) => !p.featured);

  return (
    <section className="bg-canvas pb-6 pt-4 md:pb-8 md:pt-5">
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

        <div className="grid gap-4 md:grid-cols-12 md:gap-5 lg:gap-6">
          <Link
            href={featured.href}
            className="group relative overflow-hidden rounded-xl bg-porcelain md:col-span-5 md:min-h-[420px]"
          >
            <div className="absolute inset-0">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            </div>
            <div className="relative flex h-full min-h-[320px] flex-col justify-end p-6 md:min-h-[420px] md:p-8">
              <span className="inline-flex w-fit rounded-md bg-petal px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-ink">
                {featured.badge}
              </span>
              <h1 className="mt-4 max-w-sm text-3xl font-bold leading-tight tracking-[-0.02em] text-porcelain md:text-4xl">
                {featured.title}
              </h1>
              {featured.support ? (
                <p className="mt-3 max-w-sm text-sm text-porcelain/85">
                  {featured.support}
                </p>
              ) : null}
              <span className="mt-4 text-sm font-semibold text-porcelain underline underline-offset-4">
                {featured.cta}
              </span>
            </div>
          </Link>

          <div className="grid gap-4 sm:grid-cols-3 md:col-span-7 md:grid-cols-3 md:gap-5 lg:gap-6">
            {rest.map((promo) => (
              <Link
                key={promo.href}
                href={promo.href}
                className={`group flex min-h-[280px] flex-col overflow-hidden rounded-xl md:min-h-[420px] ${
                  promo.tone === "blue" ? "bg-leaf-deep text-porcelain" : "bg-porcelain text-ink"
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
    </section>
  );
}
