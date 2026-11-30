"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig, useReducedMotion } from "motion/react";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let lenis: Lenis | null = null;
    let rafId = 0;

    const initLenis = () => {
      if (lenis) return;
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    window.addEventListener("wheel", initLenis, { once: true, passive: true });
    window.addEventListener("touchstart", initLenis, { once: true, passive: true });

    return () => {
      window.removeEventListener("wheel", initLenis);
      window.removeEventListener("touchstart", initLenis);
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [prefersReducedMotion]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
