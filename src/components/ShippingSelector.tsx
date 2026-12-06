"use client";

import {
  FREE_DELIVERY_THRESHOLD,
  type DeliveryOptionId,
  defaultDeliveryOptionId,
  getCheckoutDeliveryOptions,
} from "@/lib/checkout-delivery";

type Props = {
  subtotal: number;
  selectedId: DeliveryOptionId;
  onChange: (id: DeliveryOptionId) => void;
};

export function ShippingSelector({ subtotal, selectedId, onChange }: Props) {
  const options = getCheckoutDeliveryOptions(subtotal);
  const freeUnlocked = subtotal >= FREE_DELIVERY_THRESHOLD;

  return (
    <fieldset className="space-y-3">
      <legend className="text-[0.7rem] uppercase tracking-[0.2em] text-ink-soft/75">
        Shipping step · delivery options
      </legend>
      {!freeUnlocked ? (
        <p className="text-xs text-ink-soft">
          Add ${(FREE_DELIVERY_THRESHOLD - subtotal).toFixed(0)} more for free
          same-day hand delivery.
        </p>
      ) : (
        <p className="text-xs font-semibold text-leaf">
          Free same-day hand delivery unlocked ($100+).
        </p>
      )}

      <div className="space-y-3">
        {options.map((option) => {
          const selected = selectedId === option.id;
          return (
            <label
              key={option.id}
              className={`block cursor-pointer border p-4 transition-colors ${
                !option.available
                  ? "cursor-not-allowed border-line bg-canvas/40 opacity-55"
                  : selected
                    ? "border-leaf bg-leaf/5"
                    : "border-line bg-white hover:border-leaf/50"
              }`}
            >
              <span className="flex items-start gap-3">
                <input
                  type="radio"
                  name="deliveryOption"
                  className="mt-1"
                  value={option.id}
                  checked={selected}
                  disabled={!option.available}
                  onChange={() => {
                    if (option.available) onChange(option.id);
                  }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-ink">
                    {option.title}
                  </span>
                  <span className="mt-1.5 block text-xs leading-relaxed text-ink-soft md:text-sm">
                    {option.description}
                  </span>
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Keep selection valid when cart subtotal crosses the $100 threshold. */
export function syncDeliverySelection(
  subtotal: number,
  current: DeliveryOptionId,
): DeliveryOptionId {
  const options = getCheckoutDeliveryOptions(subtotal);
  const stillOk = options.find((o) => o.id === current && o.available);
  if (stillOk) return current;
  return defaultDeliveryOptionId(subtotal);
}
