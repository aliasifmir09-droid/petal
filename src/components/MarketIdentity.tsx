import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import {
  laNeighborhoodPath,
  laNeighborhoods,
  losAngeles,
} from "@/lib/los-angeles";
import { neighborhoodPath, neighborhoods } from "@/lib/neighborhoods";
import { site } from "@/lib/site";

const newYorkCityOrder = [
  "midtown",
  "upper-east-side",
  "soho",
  "west-village",
  "financial-district",
  "astoria",
  "long-island-city",
  "williamsburg",
  "dumbo",
  "park-slope",
  "brooklyn-heights",
  "chelsea",
  "harlem",
] as const;

function listLabel(slug: string, name: string) {
  if (slug === "upper-east-side") return "the Upper East Side";
  if (slug === "upper-west-side") return "the Upper West Side";
  if (slug === "west-village") return "the West Village";
  if (slug === "financial-district") return "the Financial District";
  return name;
}

function LinkedPlaces({
  places,
}: {
  places: { key: string; href: string; label: string }[];
}) {
  return (
    <>
      {places.map((place, index) => {
        const separator =
          index === places.length - 1
            ? ""
            : index === places.length - 2
              ? ", and "
              : ", ";
        return (
          <span key={place.key}>
            <Link href={place.href} className="font-semibold text-leaf hover:underline">
              {place.label}
            </Link>
            {separator}
          </span>
        );
      })}
    </>
  );
}

/** Crawlable city facts on every page. The city is New York City, not New York. */
export function MarketIdentity() {
  const newYorkCity = newYorkCityOrder
    .map((slug) => neighborhoods.find((n) => n.slug === slug))
    .filter((n) => n !== undefined)
    .map((place) => ({
      key: place.slug,
      href: neighborhoodPath(place),
      label: listLabel(place.slug, place.name),
    }));

  const losAngelesPlaces = laNeighborhoods.map((place) => ({
    key: place.slug,
    href: laNeighborhoodPath(place),
    label: place.listLabel,
  }));

  return (
    <section className="border-t border-line bg-canvas">
      <div className="site-shell grid gap-10 py-12 lg:grid-cols-3 lg:py-14">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
            New York City Neighborhood Delivery
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
            We deliver flowers across New York City, including Queens, Brooklyn,
            Manhattan, the Bronx, and Staten Island. Same-day delivery when
            ordered by {site.orderCutoff} in <LinkedPlaces places={newYorkCity} />.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
            Los Angeles Neighborhood Delivery
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
            City of Los Angeles coverage maps are live; same-day fulfillment
            requires a signed local partner. When that partner is live, order by{" "}
            {losAngeles.orderCutoff} in <LinkedPlaces places={losAngelesPlaces} />.
            Beverly Hills and Santa Monica are not included.{" "}
            {site.marketStatus.nationwide}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
            About {site.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
            {site.name} is a New York City and Los Angeles florist brand of{" "}
            {site.legalName}. Orders open {site.ordersStartDate}. Office:{" "}
            {site.address.streetAddress}, {site.address.addressLocality},{" "}
            {site.address.addressRegion} {site.address.postalCode}. Los Angeles
            same-day is fulfilled locally in the City of Los Angeles—not shipped
            overnight from Queens. Phone:{" "}
            <a className="font-semibold text-leaf hover:underline" href={`tel:${site.phone}`}>
              {site.phoneDisplay}
            </a>
            . Email: <ContactEmail className="font-semibold text-leaf hover:underline" />.
            Nationwide delivery is not available yet.
          </p>
          <p className="mt-4 text-sm leading-relaxed">
            <Link
              href="/same-day-flower-delivery-nyc"
              className="font-semibold text-leaf hover:underline"
            >
              Same-day NYC
            </Link>
            {" · "}
            <Link href="/flower-delivery-nyc" className="font-semibold text-leaf hover:underline">
              Flower delivery NYC
            </Link>
            {" · "}
            <Link href="/mothers-day" className="font-semibold text-leaf hover:underline">
              Mother&apos;s Day
            </Link>
            {" · "}
            <Link
              href="/flower-delivery-brooklyn-ny"
              className="font-semibold text-leaf hover:underline"
            >
              Brooklyn
            </Link>
            {" · "}
            <Link
              href="/flower-delivery-manhattan-ny"
              className="font-semibold text-leaf hover:underline"
            >
              Manhattan
            </Link>
            {" · "}
            <Link href="/florist-queens-ny" className="font-semibold text-leaf hover:underline">
              Queens florist
            </Link>
            {" · "}
            <Link href="/flower-bouquets" className="font-semibold text-leaf hover:underline">
              Bouquets
            </Link>
            {" · "}
            <Link href="/nyc" className="font-semibold text-leaf hover:underline">
              NYC guides
            </Link>
            {" · "}
            <Link href="/los-angeles" className="font-semibold text-leaf hover:underline">
              Los Angeles
            </Link>
            {" · "}
            <Link
              href="/same-day-flower-delivery-los-angeles"
              className="font-semibold text-leaf hover:underline"
            >
              LA same-day
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
