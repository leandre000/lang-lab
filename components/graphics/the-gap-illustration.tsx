"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial illustration for the "Why we exist" (#why) section.
 * Hand-built inline SVG: a manuscript page composition with a glowing thread,
 * stacked pages, and simulated lines of academic text.
 * All brand-on-paper palette — no external images.
 */
export function TheGapIllustration() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto max-w-[480px] lg:max-w-none">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[28px]"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(61,186,138,0.12) 0%, rgba(0,112,192,0.07) 50%, transparent 75%)",
        }}
      />

      <svg
        viewBox="0 0 480 400"
        fill="none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Background page — deepest shadow layer */}
        <rect
          x="52"
          y="44"
          width="320"
          height="300"
          rx="14"
          fill="#E6E1D6"
          opacity="0.5"
        />

        {/* Middle page */}
        <rect
          x="38"
          y="34"
          width="320"
          height="300"
          rx="14"
          fill="#F0EDE6"
        />

        {/* Front page — main sheet */}
        <rect
          x="24"
          y="24"
          width="320"
          height="300"
          rx="14"
          fill="#FAF8F3"
        />

        {/* Front page border */}
        <rect
          x="24.5"
          y="24.5"
          width="319"
          height="299"
          rx="13.5"
          stroke="#E6E1D6"
          strokeWidth="1"
        />

        {/* Gradient header stripe on front page */}
        <defs>
          <linearGradient id="gapPageGrad" x1="24" y1="24" x2="344" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3DBA8A" />
            <stop offset="45%" stopColor="#00A88F" />
            <stop offset="75%" stopColor="#0085A8" />
            <stop offset="100%" stopColor="#0070C0" />
          </linearGradient>
          <linearGradient id="gapThreadGrad" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3DBA8A" />
            <stop offset="100%" stopColor="#0070C0" />
          </linearGradient>
          <clipPath id="pageFrontClip">
            <rect x="24" y="24" width="320" height="300" rx="14" />
          </clipPath>
        </defs>

        <rect
          x="24"
          y="24"
          width="320"
          height="8"
          fill="url(#gapPageGrad)"
          clipPath="url(#pageFrontClip)"
        />

        {/* Simulated text lines on front page */}
        {/* Title line — wider, darker */}
        <motion.rect
          x="48"
          y="52"
          width="210"
          height="10"
          rx="5"
          fill="#0B2239"
          opacity="0.75"
          initial={{ scaleX: prefersReducedMotion ? 1 : 0, originX: "0" }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          style={{ transformOrigin: "48px center" }}
        />
        {/* Sub-title line */}
        <motion.rect
          x="48"
          y="68"
          width="145"
          height="8"
          rx="4"
          fill="#0085A8"
          opacity="0.55"
          initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          style={{ transformOrigin: "48px center" }}
        />

        {/* Body text lines */}
        {[
          { x: 48, y: 96, w: 258 },
          { x: 48, y: 110, w: 240 },
          { x: 48, y: 124, w: 265 },
          { x: 48, y: 138, w: 220 },
          { x: 48, y: 152, w: 255 },
          { x: 48, y: 166, w: 198 },
          { x: 48, y: 192, w: 258 },
          { x: 48, y: 206, w: 245 },
          { x: 48, y: 220, w: 262 },
          { x: 48, y: 234, w: 180 },
          { x: 48, y: 258, w: 254 },
          { x: 48, y: 272, w: 230 },
          { x: 48, y: 286, w: 212 },
        ].map((line, i) => (
          <motion.rect
            key={i}
            x={line.x}
            y={line.y}
            width={line.w}
            height="6"
            rx="3"
            fill="#0B2239"
            opacity="0.1"
            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.25 + i * 0.03, ease: EASE }}
            style={{ transformOrigin: `${line.x}px center` }}
          />
        ))}

        {/* APA citation-style highlight block */}
        <motion.rect
          x="48"
          y="186"
          width="264"
          height="62"
          rx="6"
          fill="#3DBA8A"
          opacity="0.07"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.07 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        />
        <motion.rect
          x="48"
          y="186"
          width="3"
          height="62"
          rx="1.5"
          fill="#3DBA8A"
          opacity="0.7"
          initial={{ scaleY: prefersReducedMotion ? 1 : 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.5, ease: EASE }}
          style={{ transformOrigin: "center top" }}
        />

        {/* Thread annotation — vertical connecting line on right side of page */}
        <motion.line
          x1="312"
          y1="52"
          x2="312"
          y2="296"
          stroke="url(#gapThreadGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 5"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.65 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        />

        {/* Thread nodes */}
        {[
          { cy: 70, color: "#3DBA8A", label: "Claim" },
          { cy: 152, color: "#00A88F", label: "Evidence" },
          { cy: 220, color: "#0085A8", label: "Reasoning" },
          { cy: 290, color: "#0070C0", label: "Conclusion" },
        ].map((node, i) => (
          <motion.g
            key={node.label}
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.1, ease: EASE }}
            style={{ transformOrigin: `312px ${node.cy}px` }}
          >
            <circle cx="312" cy={node.cy} r="10" fill={node.color} opacity="0.15" />
            <circle cx="312" cy={node.cy} r="5" fill={node.color} />
            <circle cx="312" cy={node.cy} r="5" fill="#FAF8F3" fillOpacity="0.35" />
          </motion.g>
        ))}

        {/* Label tags for nodes */}
        {[
          { cx: 312, cy: 70, label: "Claim", color: "#3DBA8A" },
          { cx: 312, cy: 152, label: "Evidence", color: "#00A88F" },
          { cx: 312, cy: 220, label: "Reasoning", color: "#0085A8" },
          { cx: 312, cy: 290, label: "Conclusion", color: "#0070C0" },
        ].map((tag, i) => (
          <motion.g
            key={tag.label}
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.6 + i * 0.1, ease: EASE }}
          >
            <rect
              x="324"
              y={tag.cy - 10}
              width={tag.label.length * 7.2 + 12}
              height="20"
              rx="10"
              fill={tag.color}
              opacity="0.14"
            />
            <text
              x="330"
              y={tag.cy + 4.5}
              fontSize="9"
              fontFamily="Inter, system-ui, sans-serif"
              fontWeight="600"
              fill={tag.color}
              letterSpacing="0.04em"
            >
              {tag.label}
            </text>
          </motion.g>
        ))}

        {/* Corner accent dots mimicking a journal notation */}
        <circle cx="40" cy="40" r="3.5" fill="#3DBA8A" opacity="0.4" />
        <circle cx="332" cy="40" r="3.5" fill="#0070C0" opacity="0.4" />
      </svg>
    </div>
  );
}

