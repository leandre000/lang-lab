"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="brand-gradient-bg fixed top-0 left-0 right-0 z-50 h-[3px] origin-left pointer-events-none"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
