"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FOUNDING_FREE_ORDER_CREDITS,
  foundingPerkCopy,
  type FoundingInvite,
} from "@/lib/founding-partners";
import { SELLER_STORAGE_KEY, slugifyShopName, type SellerAccount } from "@/lib/sellers";
import { postInquiry } from "@/lib/post-inquiry";

type Props = {
  invite: FoundingInvite;
};

export function MagicInviteClaimForm({ invite }: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const form = new FormData(e.currentTarget);
    const shopName = String(form.get("shopName") || "").trim();
    const ownerName = String(form.get("ownerName") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const addressLine = String(form.get("addressLine") || "").trim();
    const hours = String(form.get("hours") || "").trim();
    const blurb = String(form.get("blurb") || "").trim();
    const deliveryZips = String(form.get("deliveryZips") || "")
      .split(/[\s,]+/)
      .map((z) => z.trim())
      .filter((z) => /^\d{5}$/.test(z));
    const payoutMethod = String(form.get("payoutMethod") || "unset") as
      | "paypal"
      | "bank"
      | "unset";
    const payoutHandle = String(form.get("payoutHandle") || "").trim();
    const confirm = form.get("confirm") === "on";

    if (!shopName || !ownerName || !email || !phone || !addressLine || !blurb) {
      setError("Please verify the required shop fields.");
      setSaving(false);
      return;
    }
    if (deliveryZips.length === 0) {
      setError("Confirm at least one 5-digit delivery ZIP.");
      setSaving(false);
      return;
    }
    if (payoutMethod === "unset" || !payoutHandle) {
      setError("Choose PayPal or bank and add your payout handle.");
      setSaving(false);
      return;
    }
    if (!confirm) {
      setError("Confirm the founding-partner terms to continue.");
      setSaving(false);
      return;
    }

    const account: SellerAccount = {
      shop: {
        slug: slugifyShopName(shopName) || invite.token.replace(/^ps-wg-/, ""),
        name: shopName,
        ownerName,
        email,
        phone,
        borough: invite.borough,
        neighborhood: invite.neighborhood,
        addressLine,
        blurb,
        specialties: invite.specialties,
        sameDay: invite.sameDay,
        status: "approved",
        commissionPercent: 0,
        joined: new Date().toISOString().slice(0, 10),
        image: invite.image,
        imageAlt: invite.imageAlt,
        foundingPartner: true,
        featured: true,
        freeOrderCredits: invite.freeOrderCredits || FOUNDING_FREE_ORDER_CREDITS,
        deliveryZips,
        hours: hours || invite.hours,
        payoutMethod,
        payoutHandle,
        inviteToken: invite.token,
      },
      listings: [],
    };

    try {
      localStorage.setItem(SELLER_STORAGE_KEY, JSON.stringify(account));
    } catch {
      setError("Could not save your shop claim in this browser.");
      setSaving(false);
      return;
    }

    const subject = `Founding partner claim: ${shopName} (slot ${invite.slot})`;
    const body = [
      `White-glove magic invite claimed`,
      ``,
      `Token: ${invite.token}`,
      `Slot: ${invite.slot} / 20`,
      `Shop: ${shopName}`,
      `Owner: ${ownerName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Borough: ${invite.borough}`,
      `Neighborhood: ${invite.neighborhood}`,
      `Address: ${addressLine}`,
      `Hours: ${hours || invite.hours}`,
      `Delivery ZIPs: ${deliveryZips.join(", ")}`,
      `Payout: ${payoutMethod} · ${payoutHandle}`,
      `Perk: ${foundingPerkCopy(account.shop.freeOrderCredits)}`,
      `Sourced from: ${invite.sourcedFrom}`,
    ].join("\n");

    await postInquiry({
      kind: "seller",
      name: ownerName,
      email,
      subject,
      message: body,
    });

    try {
      sessionStorage.setItem(
        "petalswift-seller-mailto",
        `Founding claim queued for ops · ${shopName}`,
      );
    } catch {
      /* ignore */
    }

    router.push("/sell/account");
  }

  const field =
    "mt-1.5 w-full border border-line bg-porcelain px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf";

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-line bg-porcelain p-6 md:p-8">
      <div>
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-leaf">
          Magic invite · slot {invite.slot} of 20
        </p>
        <h2 className="font-display mt-2 text-2xl text-ink">
          Verify your pre-built shop profile
        </h2>
        <p className="mt-2 text-sm text-ink-soft">
          We drafted this from {invite.sourcedFrom}. Edit anything that is wrong,
          confirm ZIPs, and connect payouts—then you are in.
        </p>
        <p className="mt-3 rounded-lg bg-petal/40 px-3 py-2 text-sm text-ink">
          {foundingPerkCopy(invite.freeOrderCredits)}
        </p>
      </div>

      <label className="block text-sm text-ink">
        Shop name
        <input className={field} name="shopName" defaultValue={invite.shopName} required />
      </label>
      <label className="block text-sm text-ink">
        Owner name
        <input className={field} name="ownerName" defaultValue={invite.ownerName} required />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-ink">
          Email
          <input
            className={field}
            name="email"
            type="email"
            defaultValue={invite.email}
            required
          />
        </label>
        <label className="block text-sm text-ink">
          Phone
          <input className={field} name="phone" defaultValue={invite.phone} required />
        </label>
      </div>
      <label className="block text-sm text-ink">
        Studio address
        <input
          className={field}
          name="addressLine"
          defaultValue={invite.addressLine}
          required
        />
      </label>
      <label className="block text-sm text-ink">
        Hours
        <input className={field} name="hours" defaultValue={invite.hours} />
      </label>
      <label className="block text-sm text-ink">
        Short shop blurb
        <textarea
          className={`${field} min-h-[96px]`}
          name="blurb"
          defaultValue={invite.blurb}
          required
        />
      </label>
      <label className="block text-sm text-ink">
        Delivery ZIP codes you cover
        <input
          className={field}
          name="deliveryZips"
          defaultValue={invite.suggestedZips.join(", ")}
          placeholder="11222, 11211, 11249"
          required
        />
        <span className="mt-1 block text-xs text-ink-soft">
          Comma-separated 5-digit ZIPs. Edit to match your courier range.
        </span>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-ink">
          Payout method
          <select className={field} name="payoutMethod" defaultValue="paypal" required>
            <option value="paypal">PayPal</option>
            <option value="bank">Bank transfer (ACH)</option>
          </select>
        </label>
        <label className="block text-sm text-ink">
          PayPal email or bank note
          <input
            className={field}
            name="payoutHandle"
            placeholder="payouts@yourshop.com"
            required
          />
        </label>
      </div>
      <label className="flex items-start gap-2 text-sm text-ink">
        <input type="checkbox" name="confirm" className="mt-1" />
        <span>
          I confirm these details are accurate and I want the founding-partner
          perk ({FOUNDING_FREE_ORDER_CREDITS} orders at 0% commission, then
          standard marketplace fee).
        </span>
      </label>

      {error ? <p className="text-sm text-rose-700">{error}</p> : null}

      <button
        type="submit"
        disabled={saving}
        className="btn-spark w-full disabled:opacity-60"
      >
        {saving ? "Claiming…" : "Claim shop & open dashboard"}
      </button>
    </form>
  );
}
