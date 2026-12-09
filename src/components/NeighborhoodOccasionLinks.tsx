import Link from "next/link";

const occasions = [
  { href: "/occasions/birthday", label: "Birthday" },
  { href: "/occasions/anniversary", label: "Anniversary" },
  { href: "/occasions/romance", label: "Romance" },
  { href: "/occasions/sympathy", label: "Sympathy" },
  { href: "/occasions/congratulations", label: "Congratulations" },
  { href: "/mothers-day", label: "Mother’s Day" },
] as const;

/** Compact occasion links for neighborhood ranking pages. */
export function NeighborhoodOccasionLinks({
  placeName,
}: {
  placeName: string;
}) {
  return (
    <section className="site-shell pb-14">
      <h2 className="font-display text-3xl tracking-[-0.03em] text-ink">
        Shop occasions for {placeName}
      </h2>
      <p className="mt-3 max-w-2xl text-sm text-ink-soft">
        Pick an occasion, then confirm the ZIP and delivery window before you
        pay.
      </p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {occasions.map((o) => (
          <li key={o.href}>
            <Link
              href={o.href}
              className="inline-flex border border-line px-4 py-2 text-sm font-semibold text-ink hover:border-leaf hover:text-leaf"
            >
              {o.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/arrangements"
            className="inline-flex px-4 py-2 text-sm font-semibold text-leaf hover:underline"
          >
            All arrangements →
          </Link>
        </li>
      </ul>
    </section>
  );
}
