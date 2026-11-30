import { ArrowDown, ArrowRight } from "lucide-react";
import { HandUnderline } from "@/components/graphics/annotations";
import { HeroThreadBackdrop } from "@/components/graphics/the-thread";
import { Magnetic } from "@/components/motion/magnetic";
import { SplitText } from "@/components/motion/split-text";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-36"
    >
      <HeroThreadBackdrop />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E6E1D6] bg-white/85 px-4 py-1.5 text-xs font-medium tracking-wide text-[#0B2239] shadow-xs backdrop-blur-xs sm:text-sm">
            <span className="brand-gradient-bg h-2 w-2 rounded-full" aria-hidden="true" />
            <span>{siteConfig.shortName}</span>
          </div>

          <SplitText
            as="h1"
            before={siteConfig.hero.headlineBefore}
            emphasis={siteConfig.hero.headlineEmphasis}
            after={siteConfig.hero.headlineAfter}
            className="hero-headline font-semibold text-[#0B2239]"
          />

          <p className="mt-7 max-w-[60ch] text-lg leading-[1.65] text-[#5B6B7B] sm:text-xl">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Button asChild size="lg" variant="primary">
                <a href="#apply">
                  <span>{siteConfig.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </Magnetic>

            <Button asChild size="lg" variant="ghost">
              <a href="#approach">
                <span>{siteConfig.hero.secondaryCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="mt-8 inline-block">
            <p className="text-sm font-medium text-[#5B6B7B]">
              {siteConfig.trustLine}
            </p>
            <HandUnderline className="mt-1 max-w-[220px]" color="#3DBA8A" mode="auto" delay={1.1} />
          </div>
        </div>
      </div>
    </section>
  );
}
