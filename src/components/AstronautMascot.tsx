"use client";

import Image from "next/image";
import Link from "next/link";

type Props = {
  /** Large hero presence vs small floating attractor */
  variant?: "hero" | "float";
  href?: string;
  className?: string;
};

/**
 * HD astronaut-with-bouquet mascot — CSS motion only (fast, no WebGL).
 * Attracts without blocking checkout CTAs.
 */
export function AstronautMascot({
  variant = "hero",
  href = "/arrangements",
  className = "",
}: Props) {
  const isFloat = variant === "float";

  const visual = (
    <div
      className={`astronaut-mascot relative ${
        isFloat ? "astronaut-mascot--float" : "astronaut-mascot--hero"
      } ${className}`}
    >
      <div className="astronaut-mascot__orbit" aria-hidden>
        <span className="astronaut-mascot__petal astronaut-mascot__petal--a" />
        <span className="astronaut-mascot__petal astronaut-mascot__petal--b" />
        <span className="astronaut-mascot__petal astronaut-mascot__petal--c" />
      </div>
      <div className="astronaut-mascot__figure">
        <Image
          src="/mascots/astronaut-flower.png"
          alt="Petalswift astronaut delivering a fresh flower bouquet"
          width={864}
          height={1152}
          priority={!isFloat}
          className="h-full w-full object-contain object-bottom"
          sizes={
            isFloat
              ? "(max-width: 768px) 140px, 180px"
              : "(max-width: 768px) 70vw, 420px"
          }
        />
      </div>
      {!isFloat ? (
        <p className="astronaut-mascot__caption">
          Fresh stems · same-day NYC
        </p>
      ) : null}
    </div>
  );

  if (isFloat) {
    return (
      <Link
        href={href}
        className="astronaut-mascot-float-link"
        aria-label="Shop Petalswift flower arrangements"
      >
        {visual}
      </Link>
    );
  }

  return visual;
}
