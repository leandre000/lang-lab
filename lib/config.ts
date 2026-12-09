export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  gradient: string;
}

export const siteConfig = {
  orgShort: "RCIL",
  orgName: "Research Companionship and Intelligence Lab",
  tagline: "Developing and enriching universities from within.",
  contactEmail: "hello@rcil.rw",
  location: "Kigali, Rwanda",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rcil.rw",

  socials: [
    { name: "LinkedIn", href: "https://linkedin.com/company/rcil-rw" },
    { name: "Instagram", href: "https://instagram.com/rcil.rw" },
    { name: "X", href: "https://x.com/rcil_rw" },
  ],

  team: [
    {
      name: "Bienvenue",
      initials: "BI",
      role: "Co-founder & Research Companion",
      gradient: "from-[#117A73] to-[#17202A]",
    },
    {
      name: "Morgane",
      initials: "MO",
      role: "Co-founder & Learning Design",
      gradient: "from-[#0E655F] to-[#117A73]",
    },
    {
      name: "Beni",
      initials: "BE",
      role: "Academic Companion",
      gradient: "from-[#17202A] to-[#117A73]",
    },
    {
      name: "Divine",
      initials: "DI",
      role: "University Partnerships & Outreach",
      gradient: "from-[#117A73] to-[#F0A63C]",
    },
    {
      name: "Jean Pierre",
      initials: "JP",
      role: "Research & Field Data Companion",
      gradient: "from-[#0E655F] to-[#17202A]",
    },
    {
      name: "Dorcas",
      initials: "DO",
      role: "Cohort Operations",
      gradient: "from-[#17202A] to-[#0E655F]",
    },
  ] satisfies TeamMember[],
} as const;
