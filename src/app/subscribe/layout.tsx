import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Autoship Without Subscription — Same Rates NYC",
  description:
    "Schedule flower delivery up to 30 days ahead. Weekly or monthly autoship at the same $15 / FREE $100+ rates — no membership, skip anytime.",
  alternates: { canonical: "/subscribe" },
  keywords: [
    "flower autoship without subscription",
    "schedule flower delivery NYC",
    "flower delivery calendar",
    "gift reminders NYC flowers",
  ],
};

export default function SubscribeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
