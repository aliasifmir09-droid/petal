/**
 * Promise Truth Layer — single ZIP → fee → cutoff → coverage answer.
 * Citywide NYC rates; never invent LA as live.
 */

import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_CUTOFF_LOCAL,
  STANDARD_DELIVER_BY,
  STANDARD_DELIVERY_FEE,
  RUSH_CUTOFF_LOCAL,
  RUSH_UPGRADE_FEE,
} from "@/lib/checkout-delivery";
import { deliveryZipGroups } from "@/lib/delivery-zips";
import { lookupLaZip } from "@/lib/los-angeles";
import { deliveryFeeForBorough } from "@/lib/ops";
import { site } from "@/lib/site";

export type PromiseStatus = "nyc" | "la-soon" | "out" | "incomplete";

export type DeliveryPromise = {
  zip: string;
  status: PromiseStatus;
  place: string | null;
  boroughSlug: string | null;
  fee: number | null;
  feeLabel: string;
  sameDayWindow: string | null;
  cutoff: string | null;
  rushCutoff: string | null;
  deliverBy: string | null;
  freeAt: number;
  message: string;
  canSchedule: boolean;
  canSameDay: boolean;
};

const nycZipIndex = (() => {
  const map = new Map<string, { borough: string; slug: string }>();
  for (const group of deliveryZipGroups) {
    for (const zip of group.zips) {
      map.set(zip, { borough: group.borough, slug: group.slug });
    }
  }
  return map;
})();

function guessBorough(zip: string) {
  if (zip.startsWith("100") || zip.startsWith("101") || zip.startsWith("102")) {
    return { borough: "Manhattan", slug: "manhattan" };
  }
  if (zip.startsWith("112")) return { borough: "Brooklyn", slug: "brooklyn" };
  if (zip.startsWith("111") || zip.startsWith("113") || zip.startsWith("114")) {
    return { borough: "Queens", slug: "queens" };
  }
  if (zip.startsWith("104")) return { borough: "The Bronx", slug: "bronx" };
  if (zip.startsWith("103")) {
    return { borough: "Staten Island", slug: "staten-island" };
  }
  return null;
}

export function cleanZip(input: string) {
  return input.replace(/\D/g, "").slice(0, 5);
}

export function resolveDeliveryPromise(rawZip: string): DeliveryPromise {
  const zip = cleanZip(rawZip);
  if (zip.length < 5) {
    return {
      zip,
      status: "incomplete",
      place: null,
      boroughSlug: null,
      fee: null,
      feeLabel: "",
      sameDayWindow: null,
      cutoff: null,
      rushCutoff: null,
      deliverBy: null,
      freeAt: FREE_DELIVERY_THRESHOLD,
      message: "Enter a 5-digit ZIP for an instant fee and cutoff.",
      canSchedule: false,
      canSameDay: false,
    };
  }

  const listed = nycZipIndex.get(zip);
  const guessed = guessBorough(zip);
  const place = listed ?? guessed;

  if (place) {
    const zone = deliveryFeeForBorough(place.slug);
    return {
      zip,
      status: "nyc",
      place: `${place.borough}, New York City`,
      boroughSlug: place.slug,
      fee: STANDARD_DELIVERY_FEE,
      feeLabel: `$${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD} · FREE at $${FREE_DELIVERY_THRESHOLD}+`,
      sameDayWindow: zone?.sameDayWindow ?? "Hand delivery by 7:00pm",
      cutoff: site.orderCutoff,
      rushCutoff: site.rushCutoff,
      deliverBy: site.deliveryBy,
      freeAt: FREE_DELIVERY_THRESHOLD,
      message: listed
        ? `Yes — same-day in ${place.borough} when ordered by ${site.orderCutoff}.`
        : `Likely covered in ${place.borough}. Confirm at checkout — citywide $${STANDARD_DELIVERY_FEE} / FREE $${FREE_DELIVERY_THRESHOLD}+.`,
      canSchedule: true,
      canSameDay: true,
    };
  }

  const la = lookupLaZip(zip);
  if (la) {
    return {
      zip,
      status: "la-soon",
      place: `${la.label}, Los Angeles`,
      boroughSlug: null,
      fee: null,
      feeLabel: "Coming soon",
      sameDayWindow: null,
      cutoff: null,
      rushCutoff: null,
      deliverBy: null,
      freeAt: FREE_DELIVERY_THRESHOLD,
      message: `${zip} is on the City of LA map — not orderable yet.`,
      canSchedule: false,
      canSameDay: false,
    };
  }

  return {
    zip,
    status: "out",
    place: null,
    boroughSlug: null,
    fee: null,
    feeLabel: "",
    sameDayWindow: null,
    cutoff: null,
    rushCutoff: null,
    deliverBy: null,
    freeAt: FREE_DELIVERY_THRESHOLD,
    message: "Outside New York City delivery for now.",
    canSchedule: false,
    canSameDay: false,
  };
}

export function promiseHeadline(promise: DeliveryPromise) {
  if (promise.status === "nyc") {
    return `Deliverable · ${promise.feeLabel}`;
  }
  if (promise.status === "la-soon") return "Los Angeles — coming soon";
  if (promise.status === "out") return "Not in range";
  return "Check your ZIP";
}

export const PROMISE_CUTOFF_COPY = {
  standard: STANDARD_CUTOFF_LOCAL,
  deliverBy: STANDARD_DELIVER_BY,
  rush: RUSH_CUTOFF_LOCAL,
  rushFee: RUSH_UPGRADE_FEE,
} as const;
