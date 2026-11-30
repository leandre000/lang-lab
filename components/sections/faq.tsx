import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/lib/config";

export function Faq() {
  return (
    <section id="faq" className="section-pad border-t border-[#E6E1D6]/70">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085A8]">
              {siteConfig.faq.eyebrow}
            </p>
            <h2 className="section-headline font-display mt-4 font-semibold text-[#0B2239]">
              {siteConfig.faq.headlineBefore}{" "}
              <span className="italic brand-gradient-text pr-1">
                {siteConfig.faq.headlineEmphasis}
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#5B6B7B]">
              Clear expectations before you apply. Still wondering about something? Write to us at{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-medium text-[#0B2239] underline decoration-[#00A88F] underline-offset-4"
              >
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <Accordion type="single" collapsible className="space-y-3.5">
              {siteConfig.faq.items.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
