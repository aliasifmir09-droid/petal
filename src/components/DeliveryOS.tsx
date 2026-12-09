"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  accessTypeOptions,
  cadenceOptions,
  defaultDeliveryPlan,
  DELIVERY_PLAN_STORAGE_KEY,
  formatDeliveryPlanSummary,
  maxScheduleIso,
  scheduleDateOptions,
  todayLocalIso,
  type DeliveryPlan,
  type RepeatCadence,
  type TimingMode,
} from "@/lib/delivery-plan";
import {
  cleanZip,
  promiseHeadline,
  resolveDeliveryPromise,
} from "@/lib/promise-truth";
import { FREE_DELIVERY_THRESHOLD, STANDARD_DELIVERY_FEE } from "@/lib/checkout-delivery";
import { site } from "@/lib/site";

type Props = {
  value?: DeliveryPlan;
  onChange?: (plan: DeliveryPlan) => void;
  /** Compact for cart sidebar */
  compact?: boolean;
  persist?: boolean;
};

function loadPlan(): DeliveryPlan {
  if (typeof window === "undefined") return defaultDeliveryPlan();
  try {
    const raw = localStorage.getItem(DELIVERY_PLAN_STORAGE_KEY);
    if (!raw) return defaultDeliveryPlan();
    const parsed = JSON.parse(raw) as Partial<DeliveryPlan>;
    return {
      ...defaultDeliveryPlan(),
      ...parsed,
      handoff: {
        ...defaultDeliveryPlan().handoff,
        ...(parsed.handoff ?? {}),
      },
    };
  } catch {
    return defaultDeliveryPlan();
  }
}

export function DeliveryOS({
  value,
  onChange,
  compact = false,
  persist = true,
}: Props) {
  const [plan, setPlan] = useState<DeliveryPlan>(value ?? defaultDeliveryPlan());
  const [ready, setReady] = useState(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const controlled = value !== undefined;

  useEffect(() => {
    if (controlled) {
      setPlan(value);
      setReady(true);
      return;
    }
    setPlan(loadPlan());
    setReady(true);
  }, [controlled, value]);

  useEffect(() => {
    if (!ready) return;
    onChangeRef.current?.(plan);
    if (persist) {
      localStorage.setItem(DELIVERY_PLAN_STORAGE_KEY, JSON.stringify(plan));
    }
  }, [plan, ready, persist]);

  const promise = useMemo(
    () => resolveDeliveryPromise(plan.zip),
    [plan.zip],
  );
  const dates = useMemo(() => scheduleDateOptions(), []);

  function patch(partial: Partial<DeliveryPlan>) {
    setPlan((prev) => ({ ...prev, ...partial }));
  }

  function patchHandoff(partial: Partial<DeliveryPlan["handoff"]>) {
    setPlan((prev) => ({
      ...prev,
      handoff: { ...prev.handoff, ...partial },
    }));
  }

  const promiseTone =
    promise.status === "nyc"
      ? "border-leaf/30 bg-leaf/5"
      : promise.status === "la-soon"
        ? "border-petal/40 bg-petal/10"
        : promise.status === "out"
          ? "border-red-200 bg-red-50"
          : "border-line bg-porcelain/80";

  return (
    <div className={`delivery-os ${compact ? "space-y-4" : "space-y-6"}`}>
      <div className={`rounded-xl border p-4 md:p-5 ${promiseTone}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/80">
              Promise truth
            </p>
            <h3 className="font-display mt-1 text-2xl tracking-[-0.03em] text-ink">
              {promiseHeadline(promise)}
            </h3>
            <p className="mt-1 text-sm text-ink-soft">{promise.message}</p>
          </div>
          <div className="rounded-lg bg-porcelain/90 px-3 py-2 text-right text-xs text-ink-soft">
            <p className="font-semibold text-ink">No membership</p>
            <p>
              ${STANDARD_DELIVERY_FEE} / FREE ${FREE_DELIVERY_THRESHOLD}+
            </p>
          </div>
        </div>

        <label className="mt-4 flex max-w-[220px] flex-col gap-1.5 text-sm text-ink-soft">
          Delivery ZIP
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={5}
            value={plan.zip}
            onChange={(e) => patch({ zip: cleanZip(e.target.value) })}
            placeholder="e.g. 10011"
            className="w-full border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-leaf"
          />
        </label>

        {promise.status === "nyc" ? (
          <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-ink-soft">Cutoff</dt>
              <dd className="font-semibold text-ink">{promise.cutoff}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Arrive by</dt>
              <dd className="font-semibold text-ink">{promise.deliverBy}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Express until</dt>
              <dd className="font-semibold text-ink">{promise.rushCutoff}</dd>
            </div>
          </dl>
        ) : null}
        {promise.status === "la-soon" ? (
          <p className="mt-3 text-sm">
            <Link href="/contact" className="font-semibold text-leaf hover:underline">
              Join LA launch list
            </Link>
          </p>
        ) : null}
      </div>

      <div className="rounded-xl border border-line bg-porcelain/90 p-4 md:p-5">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/80">
          When
        </p>
        <h3 className="font-display mt-1 text-xl tracking-[-0.03em] text-ink">
          Same-day or schedule up to 30 days
        </h3>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {(
            [
              {
                id: "same-day" as TimingMode,
                title: "Same-day",
                body: `Order by ${site.orderCutoff}`,
              },
              {
                id: "scheduled" as TimingMode,
                title: "Pick a date",
                body: "Up to 30 days ahead",
              },
            ] as const
          ).map((option) => {
            const active = plan.timing === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() =>
                  patch({
                    timing: option.id,
                    date:
                      option.id === "scheduled"
                        ? plan.date || todayLocalIso()
                        : "",
                  })
                }
                className={`rounded-lg border px-4 py-3 text-left transition ${
                  active
                    ? "border-leaf bg-leaf/10 ring-1 ring-leaf/30"
                    : "border-line hover:border-ink/25"
                }`}
              >
                <span className="block text-sm font-semibold text-ink">
                  {option.title}
                </span>
                <span className="mt-0.5 block text-xs text-ink-soft">
                  {option.body}
                </span>
              </button>
            );
          })}
        </div>

        {plan.timing === "scheduled" ? (
          <label className="mt-4 block text-sm text-ink-soft">
            Delivery date
            <select
              value={plan.date || todayLocalIso()}
              onChange={(e) => patch({ date: e.target.value, timing: "scheduled" })}
              className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf"
            >
              {dates.map((day) => (
                <option key={day.value} value={day.value}>
                  {day.label}
                  {day.isToday ? " (today)" : ""}
                </option>
              ))}
            </select>
            <span className="mt-1 block text-xs text-ink-soft">
              Horizon through {maxScheduleIso()}. Same rates as same-day.
            </span>
          </label>
        ) : null}

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => patch({ windowPreference: "standard" })}
            className={`rounded-lg border px-4 py-3 text-left text-sm transition ${
              plan.windowPreference === "standard"
                ? "border-leaf bg-leaf/10"
                : "border-line"
            }`}
          >
            <span className="font-semibold text-ink">Standard window</span>
            <span className="mt-0.5 block text-xs text-ink-soft">
              By {site.deliveryBy}
            </span>
          </button>
          <button
            type="button"
            onClick={() => patch({ windowPreference: "express" })}
            className={`rounded-lg border px-4 py-3 text-left text-sm transition ${
              plan.windowPreference === "express"
                ? "border-leaf bg-leaf/10"
                : "border-line"
            }`}
          >
            <span className="font-semibold text-ink">Express / Evening</span>
            <span className="mt-0.5 block text-xs text-ink-soft">
              +$20 until {site.rushCutoff}
            </span>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-porcelain/90 p-4 md:p-5">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/80">
          Building handoff
        </p>
        <h3 className="font-display mt-1 text-xl tracking-[-0.03em] text-ink">
          First-attempt access
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block text-sm text-ink-soft sm:col-span-1">
            Recipient name
            <input
              value={plan.handoff.recipientName}
              onChange={(e) => patchHandoff({ recipientName: e.target.value })}
              className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf"
              placeholder="As listed at the desk"
            />
          </label>
          <label className="block text-sm text-ink-soft">
            Recipient mobile
            <input
              value={plan.handoff.recipientPhone}
              onChange={(e) => patchHandoff({ recipientPhone: e.target.value })}
              className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf"
              placeholder="For SMS photo + door"
              inputMode="tel"
            />
          </label>
          <label className="block text-sm text-ink-soft sm:col-span-2">
            Access type
            <select
              value={plan.handoff.accessType}
              onChange={(e) =>
                patchHandoff({
                  accessType: e.target.value as DeliveryPlan["handoff"]["accessType"],
                })
              }
              className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf"
            >
              {accessTypeOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-ink-soft sm:col-span-2">
            Buzzer, suite, desk, or lobby notes
            <textarea
              rows={compact ? 2 : 3}
              value={plan.handoff.accessNotes}
              onChange={(e) => patchHandoff({ accessNotes: e.target.value })}
              className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf"
              placeholder="e.g. Apt 4B · buzzer #12 · leave with doorman if out"
            />
          </label>
          <label className="block text-sm text-ink-soft sm:col-span-2">
            If nobody answers, leave with
            <input
              value={plan.handoff.leaveWith}
              onChange={(e) => patchHandoff({ leaveWith: e.target.value })}
              className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf"
              placeholder="Doorman / neighbor / hold for remake"
            />
          </label>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-gradient-to-br from-porcelain to-canvas-deep/40 p-4 md:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/80">
              Autoship without subscription
            </p>
            <h3 className="font-display mt-1 text-xl tracking-[-0.03em] text-ink">
              Repeat at the same public rates
            </h3>
            <p className="mt-1 max-w-xl text-sm text-ink-soft">
              No club fee. No member discount. Skip or cancel anytime. Every
              send uses ${STANDARD_DELIVERY_FEE} under ${FREE_DELIVERY_THRESHOLD}{" "}
              or FREE at ${FREE_DELIVERY_THRESHOLD}+.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-2">
          {cadenceOptions.map((option) => {
            const active = plan.cadence === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => patch({ cadence: option.id as RepeatCadence })}
                className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left transition ${
                  active
                    ? "border-leaf bg-leaf/10 ring-1 ring-leaf/25"
                    : "border-line hover:border-ink/20"
                }`}
              >
                <span>
                  <span className="block text-sm font-semibold text-ink">
                    {option.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-soft">
                    {option.hint}
                  </span>
                </span>
                {active ? (
                  <span className="shrink-0 rounded-full bg-leaf px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-porcelain">
                    Selected
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {plan.cadence !== "once" ? (
          <label className="mt-4 flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={plan.skipNext}
              onChange={(e) => patch({ skipNext: e.target.checked })}
              className="size-4 accent-[var(--leaf)]"
            />
            Skip the next send (keep the cadence)
          </label>
        ) : null}

        <label className="mt-3 block text-sm text-ink-soft">
          Reminder email (optional)
          <input
            type="email"
            value={plan.reminderEmail}
            onChange={(e) => patch({ reminderEmail: e.target.value })}
            className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf"
            placeholder="Defaults to your order email"
          />
        </label>
      </div>
    </div>
  );
}

export function deliveryPlanMessageBlock(plan: DeliveryPlan) {
  return formatDeliveryPlanSummary(plan);
}
