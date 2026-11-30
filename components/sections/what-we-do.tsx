import { Check, ShieldCheck, X } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/config";

export function WhatWeDo() {
  return (
    <section className="section-pad border-t border-[#E6E1D6]/70">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085A8]">
            {siteConfig.whatWeDo.eyebrow}
          </p>
          <h2 className="section-headline font-display mt-4 max-w-3xl font-semibold text-[#0B2239]">
            {siteConfig.whatWeDo.headlineBefore}{" "}
            <span className="italic brand-gradient-text pr-1">
              {siteConfig.whatWeDo.headlineEmphasis}
            </span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* What we do */}
          <Reveal delay={0.05}>
            <div className="card-surface h-full border-[#3DBA8A]/35 p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="brand-gradient-bg flex h-9 w-9 items-center justify-center rounded-full text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#0B2239]">
                  {siteConfig.whatWeDo.doTitle}
                </h3>
              </div>

              <ul className="mt-7 space-y-4">
                {siteConfig.whatWeDo.doItems.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3DBA8A]/15 text-[#0085A8]"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[15px] leading-[1.65] text-[#0B2239] sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* What we don't */}
          <Reveal delay={0.12}>
            <div className="card-surface h-full bg-[#FAF8F3]/80 p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E1D6] bg-white text-[#5B6B7B]">
                  <X className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#0B2239]">
                  {siteConfig.whatWeDo.dontTitle}
                </h3>
              </div>

              <ul className="mt-7 space-y-4">
                {siteConfig.whatWeDo.dontItems.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E6E1D6] bg-white text-[#5B6B7B]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[15px] leading-[1.65] text-[#5B6B7B] sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* AI Integrity Note */}
        <Reveal delay={0.18}>
          <div className="mt-6 flex flex-col gap-3 rounded-[20px] border border-[#E6E1D6] bg-white px-7 py-6 sm:flex-row sm:items-center sm:gap-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF8F3] text-[#0085A8] border border-[#E6E1D6]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#0B2239]">
                {siteConfig.whatWeDo.aiNoteTitle}
              </p>
              <p className="text-[15px] leading-[1.6] text-[#5B6B7B]">
                {siteConfig.whatWeDo.aiNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
