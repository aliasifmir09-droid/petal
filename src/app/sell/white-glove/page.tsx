import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { floristPayoutRules } from "@/lib/checkout-delivery";
import {
  FOUNDING_FREE_ORDER_CREDITS,
  FOUNDING_PARTNER_SLOTS,
  foundingInvites,
  foundingPerkCopy,
  foundingSlotsRemaining,
} from "@/lib/founding-partners";
import { PLATFORM_COMMISSION_PERCENT, boroughLabel } from "@/lib/sellers";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "White-Glove Florist Onboarding | Petalswift Founding Partners",
  },
  description:
    "Petalswift white-glove setup for the first 20 NYC florist partners: we pre-build your profile, send a magic invite link, and waive commission on your first orders.",
  alternates: { canonical: "/sell/white-glove" },
};

const steps = [
  {
    title: "1. We pre-build your profile",
    body: "Ops pulls shop name, address, hours, and best arrangement photos from your public website or Instagram before we reach out—so you are not staring at a blank form.",
  },
  {
    title: "2. You get a magic invite link",
    body: "When you say yes, we send one link. You verify details, confirm delivery ZIP codes, and connect PayPal or bank for payouts. That is the whole onboarding.",
  },
  {
    title: "3. Early-partner perk",
    body: foundingPerkCopy(FOUNDING_FREE_ORDER_CREDITS),
  },
];

export default function WhiteGlovePage() {
  const remaining = foundingSlotsRemaining();

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sell on Petalswift", path: "/sell" },
          { name: "White-glove setup", path: "/sell/white-glove" },
        ])}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-leaf">
          Founding florists · {FOUNDING_PARTNER_SLOTS} slots
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          White-glove setup for busy shop owners.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          Busy florists rarely finish long online applications. For the first{" "}
          {FOUNDING_PARTNER_SLOTS} NYC partner shops, Petalswift runs concierge
          onboarding: we draft the profile, you confirm on a magic link, and you
          get featured placement plus {FOUNDING_FREE_ORDER_CREDITS} orders at 0%
          commission.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`tel:${site.phone}`}
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            Call for white-glove · {site.phoneDisplay}
          </a>
          <Link
            href="/sell/apply"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Standard application
          </Link>
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          Pre-built invite drafts ready: {foundingInvites.length}. Reserved /
          open slots after those: {remaining}.
        </p>
      </section>

      <section className="site-shell grid gap-6 pb-16 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.title} className="border border-line bg-porcelain/70 p-6">
            <h2 className="font-display text-2xl text-ink">{step.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{step.body}</p>
          </article>
        ))}
      </section>

      <section className="border-y border-line bg-canvas">
        <div className="site-shell py-14">
          <h2 className="font-display text-3xl text-ink md:text-4xl">
            Founding slot board
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-ink-soft md:text-base">
            Slots 1–2 are already live on the marketplace (featured on borough
            pages). Remaining drafts are ops templates—magic links stay private
            and noindex. Contact details on draft invites use{" "}
            <code className="text-ink">.example</code> placeholders until a real
            florist claims.
          </p>
          <ul className="mt-8 divide-y divide-line border border-line bg-porcelain">
            {foundingInvites.map((invite) => {
              const live = invite.slot <= 2;
              return (
                <li
                  key={invite.token}
                  className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-semibold text-ink">
                      #{invite.slot} · {invite.shopName}
                    </p>
                    <p className="text-sm text-ink-soft">
                      {boroughLabel(invite.borough)} · {invite.neighborhood} ·{" "}
                      {invite.suggestedZips.length} ZIP drafts
                    </p>
                  </div>
                  <p className="text-xs uppercase tracking-[0.14em] text-ink-soft">
                    {live ? "Live partner · featured" : "Ops draft · private link"}
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">
            After founding credits: standard {PLATFORM_COMMISSION_PERCENT}%
            marketplace fee (you keep 75%–80%). House atelier stays at 0%.
          </p>
        </div>
      </section>

      <section className="site-shell py-16">
        <h2 className="font-display max-w-3xl text-3xl text-ink md:text-4xl">
          {floristPayoutRules.title}
        </h2>
        <ul className="mt-6 max-w-3xl space-y-3 text-sm leading-relaxed text-ink-soft md:text-base">
          {floristPayoutRules.points.map((point) => (
            <li key={point} className="border-t border-line pt-3">
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className="site-shell py-16 md:py-20">
        <h2 className="font-display max-w-3xl text-4xl text-ink md:text-5xl">
          Want in as a founding partner?
        </h2>
        <p className="mt-5 max-w-2xl text-ink-soft">
          Call or email with your Instagram or website. We draft the profile,
          then send your magic claim link.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`tel:${site.phone}`} className="btn-spark">
            {site.phoneDisplay}
          </a>
          <Link href="/contact" className="btn-brand">
            Contact ops
          </Link>
        </div>
      </section>
    </div>
  );
}
