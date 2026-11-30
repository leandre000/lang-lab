"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ThreadNode } from "@/lib/config";
import { cn } from "@/lib/utils";

/**
 * Large, faint SVG of The Thread + soft radial gradient glows
 * behind the Hero content (pure CSS/SVG for zero main-thread cost).
 */
export function HeroThreadBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Soft radial gradient glows (no expensive CSS blur filter) */}
      <div
        className="absolute -top-36 -right-32 h-[520px] w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(61,186,138,0.14) 0%, rgba(0,168,143,0.05) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute top-1/4 -left-40 h-[480px] w-[480px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,112,192,0.11) 0%, rgba(0,133,168,0.04) 45%, transparent 72%)",
        }}
      />

      {/* Large faint Hero Thread SVG */}
      <svg
        viewBox="0 0 1440 640"
        fill="none"
        className="absolute inset-x-0 top-12 mx-auto w-[1240px] max-w-none opacity-[0.22]"
      >
        <defs>
          <linearGradient id="heroThreadGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3DBA8A" />
            <stop offset="33%" stopColor="#00A88F" />
            <stop offset="66%" stopColor="#0085A8" />
            <stop offset="100%" stopColor="#0070C0" />
          </linearGradient>
        </defs>

        <path
          d="M 110 470 C 310 470, 320 220, 520 220 C 710 220, 740 420, 930 370 C 1100 325, 1140 165, 1330 165"
          stroke="url(#heroThreadGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="8 8"
        />

        {[
          { cx: 110, cy: 470, r: 8 },
          { cx: 520, cy: 220, r: 8 },
          { cx: 930, cy: 370, r: 8 },
          { cx: 1330, cy: 165, r: 9 },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.cx} cy={pt.cy} r={pt.r + 10} fill="url(#heroThreadGrad)" opacity="0.16" />
            <circle cx={pt.cx} cy={pt.cy} r={pt.r} fill="#FAF8F3" stroke="url(#heroThreadGrad)" strokeWidth="3" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Scroll-driven 4-node Thread SVG (Claim -> Evidence -> Reasoning -> Conclusion)
 * with plain-language explanation beside each node.
 */
export function TheThreadInteractive({ nodes }: { nodes: readonly ThreadNode[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const nodeThresholds = [0.05, 0.32, 0.62, 0.88] as const;

  return (
    <div ref={containerRef} className="relative mx-auto max-w-4xl">
      {/* Vertical SVG spine on left/center */}
      <div className="relative pl-14 sm:pl-20">
        <svg
          aria-hidden="true"
          viewBox="0 0 40 600"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-4 bottom-4 left-4 h-[calc(100%-32px)] w-8 sm:left-6"
        >
          <defs>
            <linearGradient id="threadSpineGrad" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3DBA8A" />
              <stop offset="35%" stopColor="#00A88F" />
              <stop offset="70%" stopColor="#0085A8" />
              <stop offset="100%" stopColor="#0070C0" />
            </linearGradient>
          </defs>
          {/* Base track */}
          <path
            d="M 20 8 C 28 140, 12 240, 20 320 C 28 400, 12 500, 20 592"
            stroke="#E6E1D6"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Scroll-driven animated thread */}
          {prefersReducedMotion ? (
            <path
              d="M 20 8 C 28 140, 12 240, 20 320 C 28 400, 12 500, 20 592"
              stroke="url(#threadSpineGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ) : (
            <motion.path
              d="M 20 8 C 28 140, 12 240, 20 320 C 28 400, 12 500, 20 592"
              stroke="url(#threadSpineGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          )}
        </svg>

        <ol className="space-y-8 sm:space-y-10">
          {nodes.map((node, index) => (
            <ThreadNodeRow
              key={node.id}
              node={node}
              index={index}
              scrollYProgress={scrollYProgress}
              threshold={nodeThresholds[index] ?? 0.5}
              prefersReducedMotion={Boolean(prefersReducedMotion)}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}

function ThreadNodeRow({
  node,
  index,
  scrollYProgress,
  threshold,
  prefersReducedMotion,
}: {
  node: ThreadNode;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  threshold: number;
  prefersReducedMotion: boolean;
}) {
  const scale = useTransform(
    scrollYProgress,
    [Math.max(0, threshold - 0.14), threshold],
    prefersReducedMotion ? [1, 1] : [0.97, 1]
  );

  const nodeColors = ["#3DBA8A", "#00A88F", "#0085A8", "#0070C0"];
  const color = nodeColors[index] ?? "#00A88F";

  return (
    <motion.li
      style={{ scale }}
      className="relative flex flex-col gap-2 rounded-[20px] border border-[#E6E1D6] bg-white p-6 shadow-[0_4px_20px_rgba(11,34,57,0.04)] sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-7"
    >
      {/* Illuminated node dot aligned with spine */}
      <span
        aria-hidden="true"
        className="absolute -left-[46px] top-8 flex h-7 w-7 items-center justify-center rounded-full border-2 bg-[#FAF8F3] shadow-xs sm:-left-[62px]"
        style={{ borderColor: color }}
      >
        <span
          className="h-3 w-3 rounded-full"
          style={{ backgroundColor: color }}
        />
      </span>

      <div className="flex items-center gap-3 sm:w-48 sm:shrink-0">
        <span
          className={cn(
            "inline-flex h-8 w-8 items-center justify-center rounded-full border bg-[#FAF8F3] text-xs font-semibold text-[#0B2239]"
          )}
          style={{ borderColor: color }}
        >
          0{index + 1}
        </span>
        <h3 className="font-display text-2xl font-semibold text-[#0B2239]">
          {node.title}
        </h3>
      </div>

      <p className="max-w-[52ch] text-[15px] leading-[1.65] text-[#5B6B7B] sm:text-base">
        {node.summary}
      </p>
    </motion.li>
  );
}
