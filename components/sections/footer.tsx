import { Mail } from "lucide-react";
import { siteConfig } from "@/lib/config";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden border-t border-[#E6E1D6] bg-[#FAF8F3] pt-16 pb-8 sm:pt-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-xl font-semibold text-[#0B2239]"
            >
              <span aria-hidden="true" className="brand-gradient-bg h-3 w-3 rounded-full" />
              <span>{siteConfig.orgName}</span>
            </a>
            <p className="mt-3 max-w-[36ch] text-[15px] leading-[1.65] text-[#5B6B7B]">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#5B6B7B]">
              {siteConfig.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B6B7B]">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-sweep inline-block py-1 text-[15px] text-[#0B2239]/85 hover:text-[#0B2239]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B6B7B]">
              Connect
            </p>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-4 inline-flex items-center gap-2 text-[15px] font-medium text-[#0B2239] hover:text-[#0085A8] min-h-11"
            >
              <Mail className="h-4 w-4 text-[#00A88F]" aria-hidden="true" />
              <span>{siteConfig.contactEmail}</span>
            </a>

            <div className="mt-3 flex items-center gap-3">
              {siteConfig.socials.map((social) => {
                const Icon = social.name === "Instagram" ? InstagramIcon : LinkedinIcon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E1D6] bg-white text-[#0B2239] transition-colors hover:border-[#00A88F] hover:text-[#0085A8]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#E6E1D6] pt-6 text-xs text-[#5B6B7B] sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.orgName}. All rights reserved.
          </p>
          <p>{siteConfig.trustLine}</p>
        </div>

        {/* Closing wordmark flourish */}
        <div aria-hidden="true" className="mt-10 select-none overflow-hidden text-center">
          <p className="font-display brand-gradient-text text-[clamp(3.2rem,12vw,9.5rem)] font-semibold leading-none tracking-tight opacity-[0.14]">
            {siteConfig.orgName}
          </p>
        </div>
      </div>
    </footer>
  );
}
