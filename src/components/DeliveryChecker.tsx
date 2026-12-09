"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  cleanZip,
  promiseHeadline,
  resolveDeliveryPromise,
} from "@/lib/promise-truth";
import { boroughs, site } from "@/lib/site";

export function DeliveryChecker({ compact = false }: { compact?: boolean }) {
  const [zip, setZip] = useState("");
  const [touched, setTouched] = useState(false);

  const promise = useMemo(() => resolveDeliveryPromise(zip), [zip]);

  return (
    <div
      className={
        compact
          ? "border border-line bg-porcelain/70 p-4"
          : "border border-line bg-porcelain/80 p-6 md:p-8"
      }
    >
      <p className="text-[0.7rem] uppercase tracking-[0.2em] text-ink-soft/75">
        Promise truth
      </p>
      <h3 className="font-display mt-2 text-2xl tracking-[-0.03em] text-ink md:text-3xl">
        Can we reach them — and at what fee?
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Instant ZIP → fee → cutoff. Same public rates for one-time or autoship.
        No membership. {site.comingSoonLa}
      </p>
      <form
        className="mt-5 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          setTouched(true);
        }}
      >
        <label className="sr-only" htmlFor="delivery-zip">
          ZIP code
        </label>
        <input
          id="delivery-zip"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={5}
          placeholder="e.g. 11372"
          value={zip}
          onChange={(e) => {
            setZip(cleanZip(e.target.value));
            setTouched(false);
          }}
          className="w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-leaf sm:max-w-[180px]"
        />
        <button
          type="submit"
          className="bg-leaf px-5 py-3 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
        >
          Check delivery
        </button>
      </form>

      {touched && promise.status !== "incomplete" ? (
        <div className="mt-4 space-y-1 text-sm leading-relaxed">
          <p
            className={
              promise.status === "nyc" ? "font-semibold text-leaf" : "text-ink-soft"
            }
          >
            {promiseHeadline(promise)}
          </p>
          <p className="text-ink-soft">{promise.message}</p>
          {promise.status === "nyc" ? (
            <p className="text-ink-soft">
              {promise.place} · Fee {promise.feeLabel} · Cutoff {promise.cutoff} ·
              Arrive by {promise.deliverBy}.{" "}
              <Link href="/cart" className="font-semibold text-leaf hover:underline">
                Schedule in cart
              </Link>{" "}
              or{" "}
              <Link
                href="/subscribe"
                className="font-semibold text-leaf hover:underline"
              >
                set autoship without a subscription
              </Link>
              .
            </p>
          ) : null}
          {promise.status === "la-soon" ? (
            <p>
              <Link href="/contact" className="font-semibold text-leaf hover:underline">
                Join the LA launch list
              </Link>
              .
            </p>
          ) : null}
          {promise.status === "out" ? (
            <p className="text-ink-soft">
              We serve {boroughs.map((b) => b.name).join(", ")}.
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
