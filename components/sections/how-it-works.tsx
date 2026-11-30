import { TheThreadInteractive } from "@/components/graphics/the-thread";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/config";

export function HowItWorks() {
  return (
    <section id="approach" className="section-pad border-t border-[#E6E1D6]/70">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085A8]">
            {siteConfig.howItWorks.eyebrow}
          </p>
          <h2 className="section-headline font-display mt-4 font-semibold text-[#0B2239]">
            {siteConfig.howItWorks.headlineBefore}{" "}
            <span className="italic brand-gradient-text pr-1">
              {siteConfig.howItWorks.headlineEmphasis}
            </span>{" "}
            {siteConfig.howItWorks.headlineAfter}
          </h2>
          <p className="mx-auto mt-5 max-w-[58ch] text-base leading-[1.65] text-[#5B6B7B] sm:text-lg">
            {siteConfig.howItWorks.intro}
          </p>
        </Reveal>

        <div className="mt-14 sm:mt-16">
          <TheThreadInteractive nodes={siteConfig.howItWorks.nodes} />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {siteConfig.howItWorks.steps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.08}>
              <div className="card-surface h-full p-7">
                <span className="font-display text-sm font-semibold tracking-wider text-[#00A88F]">
                  STEP {item.step}
                </span>
                <h3 className="font-display mt-3 text-xl font-semibold text-[#0B2239]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#5B6B7B]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
