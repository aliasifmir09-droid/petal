"use client";

import Image from "next/image";
import Link from "next/link";

type Props = {
  /** Large hero presence, sticky float attractor, or section companion */
  variant?: "hero" | "float" | "companion";
  href?: string;
  className?: string;
};

/**
 * HD astronaut-with-bouquet mascot — richer CSS motion (no WebGL).
 * Attracts without blocking checkout CTAs.
 */
export function AstronautMascot({
  variant = "hero",
  href = "/arrangements",
  className = "",
}: Props) {
  const isFloat = variant === "float";
  const isCompanion = variant === "companion";

  const visual = (
    <div
      className={`astronaut-mascot relative ${
        isFloat
          ? "astronaut-mascot--float"
          : isCompanion
            ? "astronaut-mascot--companion"
            : "astronaut-mascot--hero"
      } ${className}`}
    >
      <div className="astronaut-mascot__aura" aria-hidden />
      <div className="astronaut-mascot__shadow" aria-hidden />
      <div className="astronaut-mascot__orbit" aria-hidden>
        <span className="astronaut-mascot__ring" />
        <span className="astronaut-mascot__petal astronaut-mascot__petal--a" />
        <span className="astronaut-mascot__petal astronaut-mascot__petal--b" />
        <span className="astronaut-mascot__petal astronaut-mascot__petal--c" />
        <span className="astronaut-mascot__petal astronaut-mascot__petal--d" />
        <span className="astronaut-mascot__petal astronaut-mascot__petal--e" />
        <span className="astronaut-mascot__spark astronaut-mascot__spark--a" />
        <span className="astronaut-mascot__spark astronaut-mascot__spark--b" />
        <span className="astronaut-mascot__spark astronaut-mascot__spark--c" />
      </div>
      <div className="astronaut-mascot__figure">
        <div className="astronaut-mascot__sway">
          <Image
            src="/mascots/astronaut-flower.png"
            alt="Petalswift astronaut delivering a fresh flower bouquet"
            width={864}
            height={1152}
            priority={!isFloat && !isCompanion}
            className="h-full w-full object-contain object-bottom"
            sizes={
              isFloat
                ? "(max-width: 768px) 112px, 168px"
                : isCompanion
                  ? "(max-width: 768px) 140px, 220px"
                  : "(max-width: 768px) 70vw, 420px"
            }
          />
        </div>
      </div>
      {!isFloat && !isCompanion ? (
        <p className="astronaut-mascot__caption">
          Fresh stems · same-day NYC
        </p>
      ) : null}
    </div>
  );

  if (isFloat || isCompanion) {
    return (
      <Link
        href={href}
        className={
          isFloat
            ? "astronaut-mascot-float-link"
            : "astronaut-mascot-companion-link"
        }
        aria-label="Shop Petalswift flower arrangements"
      >
        {visual}
      </Link>
    );
  }

  return visual;
}
