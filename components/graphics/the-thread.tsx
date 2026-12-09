"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Large, faint Thread SVG + soft radial glows behind the dark Navy Hero.
 */
export function HeroThreadBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -top-32 -right-24 h-[520px] w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(17,122,115,0.28) 0%, rgba(17,122,115,0.06) 50%, transparent 72%)",
        }}
      />
      <div
        className="absolute -bottom-32 -left-24 h-[460px] w-[460px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(240,166,60,0.14) 0%, rgba(240,166,60,0.02) 50%, transparent 72%)",
        }}
      />

      <svg
        viewBox="0 0 1440 620"
        fill="none"
        className="absolute inset-x-0 top-10 mx-auto w-[1240px] max-w-none opacity-[0.22]"
      >
        <path
          d="M 80 460 C 290 460, 320 200, 540 200 C 740 200, 770 400, 970 340 C 1140 288, 1180 150, 1360 150"
          stroke="#117A73"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="7 7"
        />
        {[
          { cx: 80, cy: 460 },
          { cx: 540, cy: 200 },
          { cx: 970, cy: 340 },
          { cx: 1360, cy: 150 },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.cx} cy={pt.cy} r="16" fill="#117A73" opacity="0.2" />
            <circle cx={pt.cx} cy={pt.cy} r="7" fill="#17202A" stroke="#117A73" strokeWidth="2.5" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Scroll-driven 4-node Thread (Claim -> Evidence -> Reasoning -> Conclusion)
 * lighting up in Teal (#117A73) as the user scrolls in "What we do".
 */
export function TheThreadScroll({
  nodes,
}: {
  nodes: readonly { id: string; title: string }[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 65%"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto mt-14 rounded-[20px] border border-[#E4E2DB] bg-white px-6 py-8 shadow-[0_6px_24px_rgba(23,32,42,0.04)] sm:px-10 sm:py-10"
    >
      <div className="mb-6 flex items-center justify-between">
        <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          THE ARGUMENT THREAD
        </span>
        <span className="text-xs text-[#5B6670]">Every step defended</span>
      </div>

      <div className="relative">
        {/* Horizontal SVG path for md+ */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 40"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none hidden h-10 w-full md:block"
        >
          <path d="M 40 20 L 860 20" stroke="#E4E2DB" strokeWidth="3" strokeLinecap="round" />
          {prefersReducedMotion ? (
            <path d="M 40 20 L 860 20" stroke="#117A73" strokeWidth="3" strokeLinecap="round" />
          ) : (
            <motion.path
              d="M 40 20 L 860 20"
              stroke="#117A73"
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          )}
        </svg>

        <ol className="grid gap-4 md:-mt-7 md:grid-cols-4 md:gap-6">
          {nodes.map((node, index) => (
            <li key={node.id} className="flex items-center gap-3 md:flex-col md:items-start md:gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#117A73] bg-[#E3F1F0] font-mono-label text-xs font-bold text-[#0E655F]">
                0{index + 1}
              </span>
              <span className="font-display text-lg font-semibold text-[#17202A]">
                {node.title}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
