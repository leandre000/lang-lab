import { RcilFooter } from "@/components/sections/rcil-footer";
import { RcilNavbar } from "@/components/sections/rcil-navbar";
import { siteConfig } from "@/lib/config";
import { rcilContent } from "@/lib/content";

export default function AboutPage() {
  return (
    <>
      <RcilNavbar isHome={false} />
      <main id="main-content" className="relative z-10 pt-28 pb-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
              ABOUT US
            </p>
            <h1 className="hero-headline font-display mt-3 font-bold text-[#17202A]">
              {siteConfig.tagline}
            </h1>
            <p className="mt-6 text-lg leading-[1.65] text-[#5B6670]">{rcilContent.hero.sub}</p>
          </div>

          <section className="mt-16 rounded-[20px] border border-[#E4E2DB] bg-white p-8 sm:p-12">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
              {rcilContent.believe.eyebrow}
            </p>
            <h2 className="section-headline font-display mt-3 font-semibold text-[#17202A]">
              {rcilContent.believe.h2}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <p className="text-base leading-[1.65] text-[#5B6670]">{rcilContent.believe.p1}</p>
              <p className="text-base leading-[1.65] text-[#5B6670]">{rcilContent.believe.p2}</p>
            </div>
          </section>

          <section className="mt-16">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
              OUR TEAM
            </p>
            <h2 className="section-headline font-display mt-3 font-semibold text-[#17202A]">
              The team behind {siteConfig.orgShort}
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {siteConfig.team.map((member) => (
                <div
                  key={member.name}
                  className="card-surface flex items-center gap-4 p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div
                    aria-hidden="true"
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${member.gradient} font-display text-lg font-bold text-white`}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#17202A]">
                      {member.name}
                    </h3>
                    <p className="text-sm text-[#5B6670]">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <RcilFooter />
    </>
  );
}
