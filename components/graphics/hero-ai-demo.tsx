"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Upload } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { rcilContent } from "@/lib/content";

export function HeroAiDemo() {
  const demo = rcilContent.hero.demoCard;
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(prefersReducedMotion ? 4 : 1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;

    const timer = window.setInterval(() => {
      setStep((prev) => (prev >= 4 ? 1 : prev + 1));
    }, 2200);

    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="rounded-[20px] border border-white/14 bg-[#1E2A36]/95 p-5 text-[#FAF9F5] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-6"
    >
      {/* Non-functional upload preview routing to /sign-up */}
      <Link
        href="/sign-up"
        className="group flex items-start gap-3.5 rounded-[16px] border border-dashed border-[#117A73]/70 bg-[#17202A]/80 p-4 transition-colors hover:border-[#F0A63C]"
      >
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#117A73]/25 text-[#49B9B0] group-hover:bg-[#F0A63C]/20 group-hover:text-[#F0A63C]">
          <Upload className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold text-[#FAF9F5]">{demo.uploadTitle}</p>
          <p className="mt-1 text-xs leading-[1.5] text-[#FAF9F5]/70">{demo.uploadSub}</p>
        </div>
      </Link>

      <p className="font-mono-label mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F0A63C]">
        {demo.exampleHeader}
      </p>

      <div className="mt-3 space-y-3">
        {/* Step 1: Student Claim */}
        <motion.div
          animate={{ opacity: step >= 1 ? 1 : 0.35 }}
          transition={{ duration: 0.35 }}
          className="rounded-[14px] border border-[#F5D799]/35 bg-[#FEF6E6]/10 p-3.5"
        >
          <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F0A63C]">
            {demo.studentLabel}
          </p>
          <p className="mt-1 text-sm font-medium text-[#FAF9F5]">“{demo.studentClaim}”</p>
        </motion.div>

        {/* Step 2: Research Data Chip */}
        <motion.div
          animate={{ opacity: step >= 2 ? 1 : 0.25, y: step >= 2 ? 0 : 4 }}
          transition={{ duration: 0.35 }}
          className="rounded-[14px] border border-[#A8D5D1]/35 bg-[#E3F1F0]/10 p-3.5"
        >
          <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5ED1C7]">
            {demo.dataLabel}
          </p>
          <p className="mt-1 text-xs leading-[1.55] text-[#FAF9F5]/85">{demo.studentData}</p>
        </motion.div>

        {/* Step 3: Companion AI Response */}
        <motion.div
          animate={{ opacity: step >= 3 ? 1 : 0.25, y: step >= 3 ? 0 : 4 }}
          transition={{ duration: 0.4 }}
          className="rounded-[14px] border border-[#BDD6EE]/35 bg-[#EDF4FB]/10 p-3.5"
        >
          <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8EC5F7]">
            {demo.aiLabel}
          </p>
          <p className="mt-1.5 text-xs leading-[1.55] text-[#FAF9F5]">{demo.aiFeedback1}</p>
          <p className="mt-2 text-xs leading-[1.55] text-[#FAF9F5]/85">{demo.aiFeedback2}</p>
          <p className="mt-2 text-xs text-[#5ED1C7]">
            {demo.whereToCheckLabel}{" "}
            <Link href="/sign-up" className="underline underline-offset-2 hover:text-[#F0A63C]">
              [{demo.whereToCheckLink}]
            </Link>
          </p>
        </motion.div>

        {/* Step 4: Challenge back */}
        <motion.div
          animate={
            step === 4 && !prefersReducedMotion
              ? { borderColor: ["rgba(240,166,60,0.4)", "rgba(240,166,60,0.95)", "rgba(240,166,60,0.4)"] }
              : { borderColor: "rgba(255,255,255,0.16)" }
          }
          transition={{ duration: 1.4, repeat: step === 4 ? Infinity : 0 }}
          className="rounded-[14px] border bg-[#17202A] p-3.5"
        >
          <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FAF9F5]/75">
            {demo.challengeLabel}
          </p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
            <Link
              href="/sign-up"
              className="flex-1 rounded-[10px] border border-white/15 bg-white/5 px-3 py-2 text-xs text-[#FAF9F5]/65 hover:border-[#117A73]"
            >
              {demo.challengePlaceholder}
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-full bg-[#117A73] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0E655F]"
            >
              {demo.challengeButton}
            </Link>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {demo.chips.map((chip) => (
              <Link
                key={chip}
                href="/sign-up"
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-[#FAF9F5]/80 hover:border-[#F0A63C] hover:text-[#F0A63C]"
              >
                {chip}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
