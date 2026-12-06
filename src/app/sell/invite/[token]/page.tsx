import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { MagicInviteClaimForm } from "@/components/MagicInviteClaimForm";
import {
  FOUNDING_PARTNER_SLOTS,
  foundingPerkCopy,
  getFoundingInvite,
  foundingInvites,
} from "@/lib/founding-partners";
import { boroughLabel } from "@/lib/sellers";
import { breadcrumbSchema } from "@/lib/structured-data";

type Props = {
  params: Promise<{ token: string }>;
};

export function generateStaticParams() {
  return foundingInvites.map((invite) => ({ token: invite.token }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token } = await params;
  const invite = getFoundingInvite(token);
  if (!invite) return { title: "Invite", robots: { index: false, follow: false } };
  return {
    title: `Claim ${invite.shopName} · Founding Partner Invite`,
    description: `White-glove Petalswift invite for ${invite.shopName}. Verify your pre-built profile, ZIPs, and payouts.`,
    robots: { index: false, follow: false },
    alternates: { canonical: `/sell/invite/${invite.token}` },
  };
}

export default async function MagicInvitePage({ params }: Props) {
  const { token } = await params;
  const invite = getFoundingInvite(token);
  if (!invite) notFound();

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sell on Petalswift", path: "/sell" },
          { name: "White-glove invite", path: `/sell/invite/${invite.token}` },
        ])}
      />

      <section className="site-shell grid gap-10 pb-20 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-leaf">
            White-glove setup · founding {invite.slot}/{FOUNDING_PARTNER_SLOTS}
          </p>
          <h1 className="font-display mt-4 text-5xl tracking-[-0.035em] text-ink md:text-6xl">
            Your shop profile is already drafted.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-ink-soft md:text-lg">
            Busy florists should not fill long forms. Petalswift pre-built{" "}
            <strong className="text-ink">{invite.shopName}</strong>, then sent
            this single magic link. Verify, confirm delivery ZIPs, connect
            payouts—done. Placeholder{" "}
            <code className="text-ink">.example</code> contacts must be replaced
            with your real email and phone before claiming.
          </p>

          <div className="relative mt-8 min-h-[220px] overflow-hidden rounded-xl bg-mist/30">
            <Image
              src={invite.image}
              alt={invite.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>

          <dl className="mt-8 grid gap-4 border border-line bg-porcelain/70 p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-ink-soft/70">Borough</dt>
              <dd className="mt-1 font-semibold text-ink">
                {boroughLabel(invite.borough)} · {invite.neighborhood}
              </dd>
            </div>
            <div>
              <dt className="text-ink-soft/70">Hours (draft)</dt>
              <dd className="mt-1 text-ink">{invite.hours}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-ink-soft/70">Early-partner perk</dt>
              <dd className="mt-1 text-ink">{foundingPerkCopy(invite.freeOrderCredits)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-ink-soft/70">Profile sourced from</dt>
              <dd className="mt-1 text-ink-soft">{invite.sourcedFrom}</dd>
            </div>
          </dl>

          <p className="mt-6 text-sm text-ink-soft">
            Wrong shop?{" "}
            <Link href="/sell/apply" className="font-semibold text-leaf hover:underline">
              Use the standard application
            </Link>{" "}
            or{" "}
            <Link href="/sell/white-glove" className="font-semibold text-leaf hover:underline">
              read how white-glove works
            </Link>
            .
          </p>
        </div>

        <MagicInviteClaimForm invite={invite} />
      </section>
    </div>
  );
}
