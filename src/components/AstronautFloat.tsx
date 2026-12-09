"use client";

import { useEffect, useState } from "react";
import { AstronautMascot } from "@/components/AstronautMascot";

/**
 * Site-wide floating astronaut attractor.
 * Hides while a hero/companion astronaut is on screen so people never see two at once.
 */
export function AstronautFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sync = () => {
      const others = document.querySelectorAll(
        ".astronaut-mascot--hero, .astronaut-mascot--companion",
      );
      let blocked = false;
      others.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const visibleHeight =
          Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
        if (visibleHeight > Math.min(rect.height * 0.28, vh * 0.18)) {
          blocked = true;
        }
      });
      setVisible(!blocked);
    };

    sync();
    const observer = new IntersectionObserver(sync, {
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    });
    document
      .querySelectorAll(".astronaut-mascot--hero, .astronaut-mascot--companion")
      .forEach((el) => observer.observe(el));

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <div
      className={`astronaut-site-float${visible ? " is-visible" : ""}`}
      aria-hidden={!visible}
    >
      <AstronautMascot variant="float" href="/arrangements" />
    </div>
  );
}
