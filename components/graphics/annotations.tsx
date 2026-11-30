"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Animated underline — use `mode="auto"` for above-fold (animates on mount), `mode="scroll"` for below-fold. */
export function HandUnderline({
  className,
  color = "#F5A300",
  mode = "scroll",
  delay = 0.2,
}: {
  className?: string;
  color?: string;
  mode?: "auto" | "scroll";
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const initial = { pathLength: prefersReducedMotion ? 1 : 0, opacity: prefersReducedMotion ? 1 : 0 };
  const target = { pathLength: 1, opacity: 1 };
  const transition = { duration: 0.85, delay, ease: EASE };

  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none w-full h-3", className)}
      preserveAspectRatio="none"
    >
      {mode === "auto" ? (
        <motion.path
          d="M3 10.5C52 4.5 142 2.5 217 8.5"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          initial={initial}
          animate={target}
          transition={transition}
        />
      ) : (
        <motion.path
          d="M3 10.5C52 4.5 142 2.5 217 8.5"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          initial={initial}
          whileInView={target}
          viewport={{ once: true, amount: 0.6 }}
          transition={transition}
        />
      )}
    </svg>
  );
}

export function HandCircle({
  className,
  color = "#3DBA8A",
}: {
  className?: string;
  color?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 180 68"
      fill="none"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+24px)]",
        className
      )}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M22 14C64 2 152 4 169 28C184 49 125 65 65 62C14 59 -3 38 15 21C27 10 56 8 88 8"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: prefersReducedMotion ? 0.85 : 0 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, delay: 0.25, ease: EASE }}
      />
    </svg>
  );
}
