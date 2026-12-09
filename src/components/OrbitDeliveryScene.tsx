"use client";

import Image from "next/image";

/**
 * Story beat: same Petalswift astronaut exits an orbit station
 * with flowers in hand, heading to deliver for NYC customers.
 * CSS-only motion — no WebGL.
 */
export function OrbitDeliveryScene() {
  return (
    <div
      className="orbit-delivery"
      role="img"
      aria-label="Petalswift astronaut exiting an orbit station with a flower bouquet to deliver to customers"
    >
      <div className="orbit-delivery__sky" aria-hidden>
        <span className="orbit-delivery__star orbit-delivery__star--a" />
        <span className="orbit-delivery__star orbit-delivery__star--b" />
        <span className="orbit-delivery__star orbit-delivery__star--c" />
        <span className="orbit-delivery__star orbit-delivery__star--d" />
        <span className="orbit-delivery__star orbit-delivery__star--e" />
        <div className="orbit-delivery__earth" />
      </div>

      <div className="orbit-delivery__station" aria-hidden>
        <svg
          className="orbit-delivery__station-body"
          viewBox="0 0 220 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse
            cx="48"
            cy="78"
            rx="34"
            ry="42"
            fill="#E8EEF6"
            stroke="#0071DC"
            strokeWidth="3"
          />
          <rect
            x="48"
            y="48"
            width="88"
            height="60"
            rx="10"
            fill="#F7FAFD"
            stroke="#0071DC"
            strokeWidth="3"
          />
          <rect
            x="128"
            y="56"
            width="52"
            height="44"
            rx="8"
            fill="#D7E6F8"
            stroke="#0071DC"
            strokeWidth="2.5"
          />
          <circle cx="48" cy="78" r="16" fill="#B7D4F5" stroke="#0071DC" strokeWidth="2" />
          <rect x="66" y="62" width="18" height="10" rx="2" fill="#FFC220" />
          <rect x="90" y="62" width="18" height="10" rx="2" fill="#FFC220" />
          <rect x="114" y="62" width="14" height="10" rx="2" fill="#66A8F0" />
          <path
            d="M176 70h18c6 0 10 4 10 9s-4 9-10 9h-18"
            stroke="#0071DC"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="198" cy="79" r="5" fill="#FFC220" />
          <rect x="34" y="118" width="12" height="26" rx="3" fill="#0071DC" opacity="0.55" />
          <rect x="54" y="118" width="12" height="26" rx="3" fill="#0071DC" opacity="0.55" />
        </svg>
        <div className="orbit-delivery__hatch">
          <span className="orbit-delivery__hatch-door" />
          <span className="orbit-delivery__hatch-glow" />
        </div>
        <p className="orbit-delivery__station-label">Orbit station</p>
      </div>

      <div className="orbit-delivery__runner">
        <div className="orbit-delivery__astronaut astronaut-mascot--hero">
          <div className="orbit-delivery__trail" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <Image
            src="/mascots/astronaut-flower.png"
            alt=""
            width={864}
            height={1152}
            priority
            className="orbit-delivery__astronaut-img"
            sizes="(max-width: 768px) 55vw, 220px"
          />
          <span className="orbit-delivery__bouquet-glow" aria-hidden />
        </div>
      </div>

      <div className="orbit-delivery__destination" aria-hidden>
        <div className="orbit-delivery__city">
          <span className="orbit-delivery__building orbit-delivery__building--a" />
          <span className="orbit-delivery__building orbit-delivery__building--b" />
          <span className="orbit-delivery__building orbit-delivery__building--c" />
          <span className="orbit-delivery__door" />
        </div>
        <p className="orbit-delivery__customer">Customer door</p>
        <span className="orbit-delivery__arrive-petal orbit-delivery__arrive-petal--a" />
        <span className="orbit-delivery__arrive-petal orbit-delivery__arrive-petal--b" />
        <span className="orbit-delivery__arrive-petal orbit-delivery__arrive-petal--c" />
      </div>

      <p className="orbit-delivery__caption">
        From orbit station → bouquet in hand → your door
      </p>
    </div>
  );
}
