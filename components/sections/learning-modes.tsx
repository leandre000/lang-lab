import { Laptop, Users } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { siteConfig } from "@/lib/config";

export function LearningModes() {
  const icons = [Laptop, Users];

  return (
    <section className="section-pad border-t border-[#E6E1D6]/70">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085A8]">
            {siteConfig.learningModes.eyebrow}
          </p>
          <h2 className="section-headline font-display mt-4 max-w-3xl font-semibold text-[#0B2239]">
            {siteConfig.learningModes.headlineBefore}{" "}
            <span className="italic brand-gradient-text pr-1">
              {siteConfig.learningModes.headlineEmphasis}
            </span>{" "}
            {siteConfig.learningModes.headlineAfter}
          </h2>
          <p className="mt-4 max-w-[58ch] text-base leading-[1.65] text-[#5B6B7B] sm:text-lg">
            {siteConfig.learningModes.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {siteConfig.learningModes.modes.map((mode, idx) => {
            const Icon = icons[idx] ?? Laptop;
            return (
              <Reveal key={mode.title} delay={idx * 0.08}>
                <TiltCard className="card-surface h-full p-8 sm:p-10">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center rounded-full border border-[#E6E1D6] bg-[#FAF8F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0085A8]">
                      {mode.badge}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF8F3] text-[#0B2239] border border-[#E6E1D6]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-2xl font-semibold text-[#0B2239] sm:text-[28px]">
                    {mode.title}{" "}
                    <span className="font-sans text-base font-medium text-[#00A88F]">
                      ({mode.cadence.toLowerCase()})
                    </span>
                  </h3>

                  <p className="mt-3.5 max-w-[50ch] text-[15px] leading-[1.65] text-[#5B6B7B] sm:text-base">
                    {mode.description}
                  </p>

                  <p className="mt-6 border-t border-[#E6E1D6] pt-4 text-sm font-medium text-[#0B2239]">
                    {mode.scheduleNote}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
