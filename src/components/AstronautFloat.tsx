"use client";

import { AstronautMascot } from "@/components/AstronautMascot";

/**
 * Site-wide floating astronaut attractor — visible while browsing,
 * tucked so it does not cover primary CTAs.
 */
export function AstronautFloat() {
  return (
    <div className="astronaut-site-float" aria-hidden={false}>
      <AstronautMascot variant="float" href="/arrangements" />
    </div>
  );
}
