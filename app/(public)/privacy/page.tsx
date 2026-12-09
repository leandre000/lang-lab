import { RcilFooter } from "@/components/sections/rcil-footer";
import { RcilNavbar } from "@/components/sections/rcil-navbar";
import { siteConfig } from "@/lib/config";

export default function PrivacyPage() {
  return (
    <>
      <RcilNavbar isHome={false} />
      <main id="main-content" className="relative z-10 pt-28 pb-24">
        <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6 text-[#17202A]">
          <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
            PRIVACY POLICY (DRAFT — FOR TEAM LEGAL REVIEW)
          </p>
          <h1 className="section-headline font-display font-bold">
            How {siteConfig.orgShort} handles your data and student papers
          </h1>
          <p className="text-sm rounded-[14px] border border-[#F5D799] bg-[#FEF6E6] p-4 text-[#8C5200]">
            Notice to RCIL team: This policy is placeholder text referencing Rwanda’s Law No 058/2021 of 13/10/2021 relating to the protection of personal data and privacy. Please have legal counsel review before full public launch.
          </p>
          <p className="leading-[1.7] text-[#5B6670]">
            RCIL collects only the personal information needed to review cohort applications, coordinate university companionship sessions, and respond to partnership, data-request, and feedback submissions.
          </p>
          <h2 className="font-display text-2xl font-semibold">Student Papers &amp; AI Processing</h2>
          <p className="leading-[1.7] text-[#5B6670]">
            Papers uploaded to the Companion AI platform are stored in private, access-controlled storage and processed via our AI provider solely to generate argument feedback for the submitting student. Students may delete their uploaded documents at any time from their portal.
          </p>
          <h2 className="font-display text-2xl font-semibold">Your Rights under Rwanda Law No 058/2021</h2>
          <p className="leading-[1.7] text-[#5B6670]">
            You have the right to request access, correction, or deletion of your personal data at any time by contacting {siteConfig.contactEmail} or deleting your account from your portal profile.
          </p>
        </article>
      </main>
      <RcilFooter />
    </>
  );
}
