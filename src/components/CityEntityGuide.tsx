import Link from "next/link";
import type { CityDeliveryFaq, LocalPlace } from "@/lib/local-entities";
import { site } from "@/lib/site";

type CityEntityGuideProps = {
  cityLabel: string;
  cutoff: string;
  neighborhoods: string[];
  neighborhoodHref?: string;
  hospitals: LocalPlace[];
  campuses: LocalPlace[];
  faqs: CityDeliveryFaq[];
  secondaryLinks?: { href: string; label: string }[];
  /** When true, do not present the city as orderable. */
  comingSoon?: boolean;
};

export function CityEntityGuide({
  cityLabel,
  cutoff,
  neighborhoods,
  neighborhoodHref,
  hospitals,
  campuses,
  faqs,
  secondaryLinks = [],
  comingSoon = false,
}: CityEntityGuideProps) {
  const servedHospitals = hospitals.filter(
    (h) => !/not served|outside/i.test(h.area) && !/outside/i.test(h.note ?? ""),
  );
  const scopeNotes = hospitals.filter(
    (h) => /not served|outside/i.test(h.area) || /outside/i.test(h.note ?? ""),
  );

  return (
    <div className="space-y-16">
      <section className="site-shell border border-line bg-porcelain/70 px-6 py-8 md:px-10">
        <p className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft/75">
          {comingSoon ? `Coming soon · ${cityLabel}` : `Same-day rules · ${cityLabel}`}
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink md:text-lg">
          {comingSoon ? (
            <>
              {site.comingSoonLa} {site.laFulfillment} Planned cutoff when live:{" "}
              <strong>{cutoff}</strong>. Call{" "}
              <a href={`tel:${site.phone}`} className="font-semibold text-leaf hover:underline">
                {site.phoneDisplay}
              </a>{" "}
              or use the contact form to join the launch list.
            </>
          ) : (
            <>
              Order by <strong>{cutoff}</strong> for same-day delivery. Orders open{" "}
              {site.ordersStartDate}. Fees publish after ZIP entry—before you pay.
              Call{" "}
              <a href={`tel:${site.phone}`} className="font-semibold text-leaf hover:underline">
                {site.phoneDisplay}
              </a>{" "}
              for hospital desks, hotels, and timed lobby handoffs.
            </>
          )}
        </p>
        {secondaryLinks.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {secondaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex border border-ink/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-leaf hover:text-leaf"
              >
                {link.label}
              </Link>
            ))}
          </div>
        ) : null}
      </section>

      <section className="site-shell">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
              Neighborhoods we deliver
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-ink-soft md:text-base">
              Core {cityLabel} coverage for same-day and next-day windows. Full
              lists live on borough and area pages.
            </p>
          </div>
          {neighborhoodHref ? (
            <Link
              href={neighborhoodHref}
              className="text-sm font-semibold text-leaf underline-offset-4 hover:underline"
            >
              See all areas
            </Link>
          ) : null}
        </div>
        <ul className="mt-8 flex flex-wrap gap-2">
          {neighborhoods.map((name) => (
            <li
              key={name}
              className="border border-line bg-canvas/50 px-3 py-2 text-sm text-ink"
            >
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section className="site-shell grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
            Hospitals &amp; care desks
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
            Lobby and front-desk handoffs when hospital policy allows. Most ICUs
            do not accept flowers—confirm before you order.
          </p>
          <ul className="mt-6 space-y-4">
            {servedHospitals.map((place) => (
              <li key={place.name} className="border-t border-line pt-4">
                <p className="font-semibold text-ink">{place.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{place.area}</p>
                {place.note ? (
                  <p className="mt-1 text-sm text-ink-soft/90">{place.note}</p>
                ) : null}
              </li>
            ))}
          </ul>
          {scopeNotes.length > 0 ? (
            <div className="mt-6 border border-line bg-canvas/40 p-4 text-sm text-ink-soft">
              <p className="font-semibold text-ink">Scope notes</p>
              <ul className="mt-2 space-y-2">
                {scopeNotes.map((place) => (
                  <li key={place.name}>
                    {place.name}: {place.note ?? place.area}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div>
          <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
            Campuses &amp; student gifts
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
            Dorm, lobby, and office handoffs for graduations, parents&apos;
            weekends, and congratulations sends.
          </p>
          <ul className="mt-6 space-y-4">
            {campuses.map((place) => (
              <li key={place.name} className="border-t border-line pt-4">
                <p className="font-semibold text-ink">{place.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{place.area}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell pb-8">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          {cityLabel} flower delivery FAQ
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {faqs.map((faq) => (
            <article key={faq.question} className="border border-line bg-porcelain/60 p-6">
              <h3 className="font-display text-xl tracking-[-0.02em] text-ink">
                {faq.question}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
