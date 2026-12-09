"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";

type Props = {
  /** Large hero presence, sticky float attractor, or section companion */
  variant?: "hero" | "float" | "companion";
  href?: string;
  className?: string;
};

/**
 * Layered astronaut puppet — body + bouquet arm move separately (CSS/pointer).
 * Lusion-inspired presence without WebGL or a cartoon space station.
 */
export function AstronautMascot({
  variant = "hero",
  href = "/arrangements",
  className = "",
}: Props) {
  const isFloat = variant === "float";
  const isCompanion = variant === "companion";
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || isFloat) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const clamp = (value: number, min: number, max: number) =>
      Math.min(max, Math.max(min, value));

    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.55, 0.55);
      const y = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.55, 0.55);
      root.style.setProperty("--look-x", `${(x * 7).toFixed(2)}deg`);
      root.style.setProperty("--look-y", `${(y * -4).toFixed(2)}deg`);
      root.style.setProperty("--arm-x", `${(x * 9).toFixed(2)}deg`);
      root.style.setProperty("--arm-y", `${(y * 5).toFixed(2)}deg`);
    };

    const onLeave = () => {
      root.style.setProperty("--look-x", "0deg");
      root.style.setProperty("--look-y", "0deg");
      root.style.setProperty("--arm-x", "0deg");
      root.style.setProperty("--arm-y", "0deg");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [isFloat]);

  const visual = (
    <div
      ref={rootRef}
      className={`astronaut-mascot astronaut-puppet relative ${
        isFloat
          ? "astronaut-mascot--float"
          : isCompanion
            ? "astronaut-mascot--companion"
            : "astronaut-mascot--hero"
      } ${className}`}
      style={
        {
          "--look-x": "0deg",
          "--look-y": "0deg",
          "--arm-x": "0deg",
          "--arm-y": "0deg",
        } as CSSProperties
      }
    >
      <div className="astronaut-mascot__aura" aria-hidden />
      <div className="astronaut-mascot__shadow" aria-hidden />
      <div className="astronaut-mascot__stickers" aria-hidden>
        <span className="astronaut-sticker astronaut-sticker--petal" />
        <span className="astronaut-sticker astronaut-sticker--spark" />
        <span className="astronaut-sticker astronaut-sticker--leaf" />
        <span className="astronaut-sticker astronaut-sticker--dot" />
        <span className="astronaut-sticker astronaut-sticker--bloom" />
      </div>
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
          <div className="astronaut-puppet__torso">
            <Image
              src="/mascots/astronaut-body.png"
              alt="Petalswift astronaut delivering a fresh flower bouquet"
              width={864}
              height={1152}
              priority={!isFloat && !isCompanion}
              className="astronaut-puppet__body"
              sizes={
                isFloat
                  ? "(max-width: 768px) 112px, 168px"
                  : isCompanion
                    ? "(max-width: 768px) 140px, 220px"
                    : "(max-width: 768px) 70vw, 420px"
              }
            />
            <div className="astronaut-puppet__arm" aria-hidden>
              <Image
                src="/mascots/astronaut-arm.png"
                alt=""
                width={1024}
                height={1024}
                className="astronaut-puppet__arm-img"
                sizes={
                  isFloat
                    ? "90px"
                    : isCompanion
                      ? "140px"
                      : "(max-width: 768px) 40vw, 220px"
                }
              />
            </div>
          </div>
        </div>
      </div>

      {!isFloat && !isCompanion ? (
        <p className="astronaut-mascot__caption">
          Bouquet in hand · same-day NYC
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
