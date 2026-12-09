import { RcilFooter } from "@/components/sections/rcil-footer";
import { RcilNavbar } from "@/components/sections/rcil-navbar";
import { siteConfig } from "@/lib/config";

export default function TermsPage() {
  return (
    <>
      <RcilNavbar isHome={false} />
      <main id="main-content" className="relative z-10 pt-28 pb-24">
        <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6 text-[#17202A]">
          <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
            TERMS OF USE (DRAFT — FOR TEAM REVIEW)
          </p>
          <h1 className="section-headline font-display font-bold">
            Terms of Use for {siteConfig.orgShort}
          </h1>
          <p className="leading-[1.7] text-[#5B6670]">
            {siteConfig.orgName} ({siteConfig.orgShort}) provides research companionship and an AI second-reader platform to help university students strengthen their own arguments.
          </p>
          <h2 className="font-display text-2xl font-semibold">Academic Integrity</h2>
          <p className="leading-[1.7] text-[#5B6670]">
            Students retain full authorship and responsibility for their theses and research papers. RCIL companions and the Companion AI do not write papers on a student’s behalf.
          </p>
          <h2 className="font-display text-2xl font-semibold">Contact</h2>
          <p className="leading-[1.7] text-[#5B6670]">
            Questions regarding these terms may be directed to {siteConfig.contactEmail}.
          </p>
        </article>
      </main>
      <RcilFooter />
    </>
  );
}
