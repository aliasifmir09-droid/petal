/**
 * Membership-free delivery plan:
 * - Advance schedule up to 30 days
 * - Optional repeat cadence at the SAME public rates (autoship without subscription)
 * - Structured handoff for NYC buildings
 */

import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from "@/lib/checkout-delivery";
import { site } from "@/lib/site";

export const SCHEDULE_HORIZON_DAYS = 30;

export type TimingMode = "same-day" | "scheduled";

/** Repeat without membership — same $15 / free $100+ every send. */
export type RepeatCadence =
  | "once"
  | "weekly"
  | "biweekly"
  | "monthly"
  | "yearly";

export type HandoffPlan = {
  recipientName: string;
  recipientPhone: string;
  accessType: "doorman" | "buzzer" | "office" | "hotel" | "stoop" | "other";
  accessNotes: string;
  leaveWith: string;
};

export type DeliveryPlan = {
  zip: string;
  timing: TimingMode;
  /** ISO date YYYY-MM-DD when scheduled; empty for same-day. */
  date: string;
  windowPreference: "standard" | "express";
  cadence: RepeatCadence;
  skipNext: boolean;
  handoff: HandoffPlan;
  reminderEmail: string;
};

export const defaultHandoff = (): HandoffPlan => ({
  recipientName: "",
  recipientPhone: "",
  accessType: "doorman",
  accessNotes: "",
  leaveWith: "",
});

export const defaultDeliveryPlan = (): DeliveryPlan => ({
  zip: "",
  timing: "same-day",
  date: "",
  windowPreference: "standard",
  cadence: "once",
  skipNext: false,
  handoff: defaultHandoff(),
  reminderEmail: "",
});

export const cadenceOptions: {
  id: RepeatCadence;
  label: string;
  hint: string;
}[] = [
  {
    id: "once",
    label: "One send",
    hint: "No repeat. Same rates if you reorder later.",
  },
  {
    id: "weekly",
    label: "Weekly autoship",
    hint: "Same public rates. Skip or cancel anytime — no membership.",
  },
  {
    id: "biweekly",
    label: "Every 2 weeks",
    hint: "Fresh flowers on a cadence. Same $15 / free $100+.",
  },
  {
    id: "monthly",
    label: "Monthly",
    hint: "Lobby or home standing order feel — without a club fee.",
  },
  {
    id: "yearly",
    label: "Yearly gift reminder",
    hint: "We nudge you before the date. You approve — same checkout rates.",
  },
];

export const accessTypeOptions: {
  id: HandoffPlan["accessType"];
  label: string;
}[] = [
  { id: "doorman", label: "Doorman / concierge" },
  { id: "buzzer", label: "Buzzer / walk-up" },
  { id: "office", label: "Office desk" },
  { id: "hotel", label: "Hotel lobby" },
  { id: "stoop", label: "Stoop / porch" },
  { id: "other", label: "Other" },
];

/** Local calendar date YYYY-MM-DD (no UTC shift). */
export function toLocalIsoDate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayLocalIso() {
  return toLocalIsoDate(new Date());
}

export function maxScheduleIso(horizonDays = SCHEDULE_HORIZON_DAYS) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + horizonDays);
  return toLocalIsoDate(d);
}

export function scheduleDateOptions(horizonDays = SCHEDULE_HORIZON_DAYS) {
  const options: { value: string; label: string; isToday: boolean }[] = [];
  const start = new Date();
  start.setHours(12, 0, 0, 0);
  for (let i = 0; i <= horizonDays; i += 1) {
    const day = new Date(start);
    day.setDate(start.getDate() + i);
    const value = toLocalIsoDate(day);
    const label = day.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    options.push({ value, label, isToday: i === 0 });
  }
  return options;
}

export function cadenceLabel(cadence: RepeatCadence) {
  return cadenceOptions.find((option) => option.id === cadence)?.label ?? cadence;
}

export function formatDeliveryPlanSummary(plan: DeliveryPlan) {
  const lines: string[] = [
    "— Delivery OS —",
    `ZIP: ${plan.zip || "(not set)"}`,
    `Timing: ${plan.timing === "same-day" ? "Same-day" : `Scheduled ${plan.date}`}`,
    `Window: ${plan.windowPreference === "express" ? "Express / Evening Rush" : "Standard same-day window"}`,
    `Repeat: ${cadenceLabel(plan.cadence)}${plan.skipNext ? " (skip next)" : ""}`,
    `Rates: $${STANDARD_DELIVERY_FEE} under $${FREE_DELIVERY_THRESHOLD} · FREE at $${FREE_DELIVERY_THRESHOLD}+ (no membership)`,
    `Recipient: ${plan.handoff.recipientName || "(not set)"}`,
    `Recipient phone: ${plan.handoff.recipientPhone || "(not set)"}`,
    `Access: ${plan.handoff.accessType}`,
    `Access notes: ${plan.handoff.accessNotes || "(none)"}`,
    `Leave with: ${plan.handoff.leaveWith || "(none)"}`,
    `Reminder email: ${plan.reminderEmail || "(same as order email)"}`,
    `Orders open: ${site.ordersStartDate}`,
  ];
  return lines.join("\n");
}

export const DELIVERY_PLAN_STORAGE_KEY = "petalswift-delivery-plan-v1";
export const REPEAT_PLANS_STORAGE_KEY = "petalswift-repeat-plans-v1";

export type SavedRepeatPlan = {
  id: string;
  createdAt: string;
  label: string;
  plan: DeliveryPlan;
  arrangementNote: string;
};
