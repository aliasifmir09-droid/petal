"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger index for cascading reveals */
  delay?: 0 | 1 | 2 | 3 | 4;
  /** softer rise for precious sections */
  variant?: "rise" | "fade" | "soft";
};

/**
 * Scroll-triggered reveal — precious, not flashy.
 * Disabled automatically when prefers-reduced-motion is set.
 */
export function MotionReveal({
  children,
  className = "",
  delay = 0,
  variant = "rise",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-inview");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-inview");
          observer.unobserve(el);
        }
      },
      { threshold: 0.01, rootMargin: "24px 0px -32px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`motion-reveal motion-reveal--${variant} motion-delay-${delay} ${className}`}
    >
      {children}
    </div>
  );
}
