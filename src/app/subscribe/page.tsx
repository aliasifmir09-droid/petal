"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { DeliveryOS } from "@/components/DeliveryOS";
import { postInquiry } from "@/lib/post-inquiry";
import {
  cadenceLabel,
  defaultDeliveryPlan,
  DELIVERY_PLAN_STORAGE_KEY,
  formatDeliveryPlanSummary,
  REPEAT_PLANS_STORAGE_KEY,
  type DeliveryPlan,
  type SavedRepeatPlan,
} from "@/lib/delivery-plan";
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from "@/lib/checkout-delivery";
import { site } from "@/lib/site";

function loadSavedPlans(): SavedRepeatPlan[] {
  try {
    const raw = localStorage.getItem(REPEAT_PLANS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function SubscribePage() {
  const [plan, setPlan] = useState<DeliveryPlan>(defaultDeliveryPlan);
  const [saved, setSaved] = useState<SavedRepeatPlan[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [arrangementNote, setArrangementNote] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DELIVERY_PLAN_STORAGE_KEY);
      if (raw) setPlan({ ...defaultDeliveryPlan(), ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
    setSaved(loadSavedPlans());
    setReady(true);
  }, []);

  const summary = useMemo(() => formatDeliveryPlanSummary(plan), [plan]);

  function persistSaved(next: SavedRepeatPlan[]) {
    setSaved(next);
    localStorage.setItem(REPEAT_PLANS_STORAGE_KEY, JSON.stringify(next));
  }

  function saveLocalPlan() {
    const row: SavedRepeatPlan = {
      id: `plan-${Date.now()}`,
      createdAt: new Date().toISOString(),
      label: `${cadenceLabel(plan.cadence)} · ${plan.zip || "ZIP TBD"}`,
      plan,
      arrangementNote: arrangementNote.trim(),
    };
    persistSaved([row, ...saved].slice(0, 12));
  }

  async function activatePlan(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setStatus("error");
      setError("Add your name and email to activate the plan.");
      return;
    }
    setStatus("sending");
    saveLocalPlan();
    const result = await postInquiry({
      kind: "order",
      name: name.trim(),
      email: email.trim(),
      subject: `Autoship without subscription — ${cadenceLabel(plan.cadence)}`,
      message: [
        "Membership-free repeat / gift plan request",
        `Arrangement note: ${arrangementNote.trim() || "(choose in shop later)"}`,
        "",
        summary,
        "",
        "Brand rule: same public delivery rates — no club fee, no member-only discount.",
      ].join("\n"),
    });
    if (!result.ok) {
      setStatus("error");
      setError(result.error);
      return;
    }
    setStatus("sent");
  }

  return (
    <div className="pt-8 md:pt-10">
      <section className="site-shell pb-10">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-leaf">
          Anti-subscription · same rates
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Autoship without a subscription.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          Schedule up to 30 days ahead. Repeat weekly, biweekly, monthly, or
          yearly — at the same ${STANDARD_DELIVERY_FEE} / FREE $
          {FREE_DELIVERY_THRESHOLD}+ rates as a one-off. Skip anytime. No club
          fee. No member-only delivery. Orders open {site.ordersStartDate}.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/cart" className="btn-spark">
            Build a cart send
          </Link>
          <Link
            href="/arrangements"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink hover:border-leaf hover:text-leaf"
          >
            Shop arrangements
          </Link>
        </div>
      </section>

      <section className="site-shell grid gap-10 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {ready ? <DeliveryOS value={plan} onChange={setPlan} /> : null}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-line bg-porcelain/90 p-6">
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-ink-soft/75">
              Activate plan
            </p>
            <h2 className="font-display mt-2 text-3xl tracking-[-0.03em] text-ink">
              Same rates. Your cadence.
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>· No membership price lock</li>
              <li>· Pre-delivery photo on every hand delivery</li>
              <li>· Skip next or cancel anytime — no penalties</li>
            </ul>

            {status === "sent" ? (
              <p className="mt-6 text-sm text-leaf" role="status">
                Plan request sent. We confirm by email when orders open{" "}
                {site.ordersStartDate}. Your plan is also saved in this browser.
              </p>
            ) : (
              <form onSubmit={activatePlan} className="mt-6 space-y-3">
                <label className="block text-sm text-ink-soft">
                  Name
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-leaf"
                  />
                </label>
                <label className="block text-sm text-ink-soft">
                  Email
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-leaf"
                  />
                </label>
                <label className="block text-sm text-ink-soft">
                  Arrangement preference
                  <textarea
                    rows={3}
                    value={arrangementNote}
                    onChange={(e) => setArrangementNote(e.target.value)}
                    className="mt-1.5 w-full border border-ink/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-leaf"
                    placeholder="e.g. Signature garden roses, lily-free, Classic size"
                  />
                </label>
                {status === "error" ? (
                  <p className="text-sm text-red-700" role="alert">
                    {error}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-spark w-full disabled:opacity-60"
                >
                  {status === "sending"
                    ? "Sending…"
                    : "Activate membership-free plan"}
                </button>
                <button
                  type="button"
                  onClick={saveLocalPlan}
                  className="w-full border border-ink/15 px-4 py-2.5 text-sm text-ink hover:border-leaf"
                >
                  Save plan in this browser only
                </button>
              </form>
            )}
          </div>

          <div className="rounded-xl border border-line bg-canvas/50 p-5">
            <h3 className="font-display text-2xl text-ink">Saved plans</h3>
            {saved.length === 0 ? (
              <p className="mt-2 text-sm text-ink-soft">
                No saved plans yet. Activate or save above.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {saved.map((row) => (
                  <li
                    key={row.id}
                    className="border border-line bg-porcelain/80 px-3 py-3 text-sm"
                  >
                    <p className="font-semibold text-ink">{row.label}</p>
                    <p className="mt-1 text-xs text-ink-soft">
                      {row.plan.timing === "scheduled"
                        ? row.plan.date
                        : "Same-day window"}{" "}
                      · {row.plan.handoff.accessType}
                      {row.plan.handoff.recipientName
                        ? ` · ${row.plan.handoff.recipientName}`
                        : ""}
                    </p>
                    {row.arrangementNote ? (
                      <p className="mt-1 text-xs text-ink-soft">
                        {row.arrangementNote}
                      </p>
                    ) : null}
                    <button
                      type="button"
                      className="mt-2 text-xs font-semibold text-leaf hover:underline"
                      onClick={() => setPlan(row.plan)}
                    >
                      Load into editor
                    </button>
                    <button
                      type="button"
                      className="ml-3 mt-2 text-xs text-ink-soft hover:underline"
                      onClick={() =>
                        persistSaved(saved.filter((item) => item.id !== row.id))
                      }
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
