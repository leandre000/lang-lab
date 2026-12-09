"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left pointer-events-none bg-gradient-to-r from-[#117A73] via-[#19948B] to-[#F0A63C]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
