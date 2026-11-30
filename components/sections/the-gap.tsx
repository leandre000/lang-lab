import { HandCircle } from "@/components/graphics/annotations";
import { TheGapIllustration } from "@/components/graphics/the-gap-illustration";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { siteConfig } from "@/lib/config";

export function TheGap() {
  return (
    <section id="why" className="section-pad border-t border-[#E6E1D6]/70">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">

        {/* Two-column editorial header */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">

          {/* Left — editorial graphic */}
          <Reveal className="order-2 lg:order-1">
            <TheGapIllustration />
          </Reveal>

          {/* Right — text */}
          <Reveal delay={0.08} className="order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085A8]">
              {siteConfig.theGap.eyebrow}
            </p>
            <h2 className="section-headline font-display mt-4 font-semibold text-[#0B2239]">
              Many students submit to finish,{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="italic brand-gradient-text pr-1">not to understand</span>
                <HandCircle color="#F5A300" />
              </span>
              —because writing is rarely taught as thinking.
            </h2>

            <Reveal delay={0.14}>
              <figure className="mt-8 rounded-[20px] border border-[#E6E1D6] bg-white p-6 shadow-[0_8px_28px_rgba(11,34,57,0.04)]">
                <blockquote className="font-display text-xl leading-snug text-[#0B2239]">
                  &ldquo;{siteConfig.theGap.quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-sm font-medium text-[#5B6B7B]">
                  — {siteConfig.theGap.quote.attribution}
                </figcaption>
              </figure>
            </Reveal>
          </Reveal>
        </div>

        {/* Three cards below */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {siteConfig.theGap.cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.08}>
              <TiltCard className="card-surface h-full p-7 sm:p-8">
                <span className="inline-block rounded-full border border-[#E6E1D6] bg-[#FAF8F3] px-3 py-1 text-xs font-medium text-[#0085A8]">
                  {card.label}
                </span>
                <h3 className="font-display mt-5 text-2xl font-semibold text-[#0B2239]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#5B6B7B]">
                  {card.description}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
