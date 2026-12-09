import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const heroImage =
  "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=2000&q=80";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Hand-tied Petalswift bouquet ready for New York City delivery"
          fill
          priority
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/55 to-ink/25"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20"
          aria-hidden
        />
      </div>

      <div className="site-shell relative z-[1] flex min-h-[78vh] flex-col justify-end pb-14 pt-24 md:min-h-[86vh] md:pb-20 md:pt-28">
        <p className="font-display text-5xl leading-none tracking-[-0.04em] text-porcelain md:text-7xl lg:text-8xl">
          {site.name}
        </p>
        <h1 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.02em] text-porcelain md:mt-6 md:text-5xl">
          Same-day flower delivery NYC
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-porcelain/85 md:text-lg">
          Local atelier bouquets composed in Jackson Heights. Order by 2:00pm
          ET · $15 under $100 · FREE at $100+.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/flower-bouquets" className="btn-brand">
            Shop NYC Bouquets
          </Link>
          <p className="text-sm text-porcelain/70">
            Orders open {site.ordersStartDate}
          </p>
        </div>
      </div>
    </section>
  );
}
