"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function TiltCard({
  children,
  className,
  spotlightColor = "rgba(0, 168, 143, 0.09)",
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (0.5 - py) * 7, // max ~3.5-4deg
      rotateY: (px - 0.5) * 7,
    });
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={{
        rotateX: prefersReducedMotion ? 0 : tilt.rotateX,
        rotateY: prefersReducedMotion ? 0 : tilt.rotateY,
      }}
      transition={{ type: "spring", stiffness: 240, damping: 24 }}
      style={{ transformPerspective: 900 }}
      className={cn("relative overflow-hidden", className)}
    >
      {spotlight.active && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, ${spotlightColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
