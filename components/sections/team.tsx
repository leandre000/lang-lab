import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/config";

export function Team() {
  return (
    <section id="team" className="section-pad border-t border-[#E6E1D6]/70">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085A8]">
            {siteConfig.team.eyebrow}
          </p>
          <h2 className="section-headline font-display mt-4 max-w-3xl font-semibold text-[#0B2239]">
            {siteConfig.team.headlineBefore}{" "}
            <span className="italic brand-gradient-text pr-1">
              {siteConfig.team.headlineEmphasis}
            </span>{" "}
            {siteConfig.team.headlineAfter}
          </h2>
          <p className="mt-4 max-w-[58ch] text-base leading-[1.65] text-[#5B6B7B] sm:text-lg">
            {siteConfig.team.subline}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.team.members.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 0.06}>
              <div className="card-surface group flex items-center gap-5 p-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_14px_32px_rgba(11,34,57,0.08)]">
                <div
                  aria-hidden="true"
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${member.gradient} font-display text-lg font-semibold text-white shadow-xs`}
                >
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold text-[#0B2239]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#5B6B7B]">{member.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
