import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { rcilContent } from "@/lib/content";

export function RcilFooter({
  onAction,
}: {
  onAction?: (action: "companion" | "university" | "research" | "pledge") => void;
}) {
  return (
    <footer className="relative overflow-hidden border-t border-[#E4E2DB] bg-[#FAF9F5] pt-16 pb-8 text-[#17202A]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 font-display text-xl font-bold">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#117A73] text-sm text-white">
                R
              </span>
              <span>{siteConfig.orgShort}</span>
            </Link>
            <p className="mt-3 max-w-[38ch] text-[15px] leading-[1.65] text-[#5B6670]">
              {rcilContent.footer.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#5B6670]">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center gap-1.5 text-[#17202A] hover:text-[#117A73]"
              >
                <Mail className="h-4 w-4 text-[#117A73]" aria-hidden="true" />
                <span>{siteConfig.contactEmail}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#117A73]" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.12em] text-[#5B6670]">
              EXPLORE
            </p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {rcilContent.footer.exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="link-sweep inline-block py-0.5 text-[#17202A] hover:text-[#117A73]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.12em] text-[#5B6670]">
              GET INVOLVED
            </p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {rcilContent.footer.getInvolvedLinks.map((item) => (
                <li key={item.label}>
                  {onAction ? (
                    <button
                      type="button"
                      onClick={() => onAction(item.action)}
                      className="link-sweep inline-block py-0.5 text-left text-[#17202A] hover:text-[#117A73] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link href="/#get-involved" className="link-sweep inline-block py-0.5 text-[#17202A] hover:text-[#117A73]">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              {siteConfig.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#E4E2DB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#17202A] hover:border-[#117A73] hover:text-[#117A73]"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E4E2DB] pt-6 text-xs text-[#5B6670] sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.orgName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-[#17202A]">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#17202A]">
              Terms
            </Link>
          </div>
        </div>

        <div aria-hidden="true" className="mt-8 select-none overflow-hidden text-center">
          <p className="font-display brand-gradient-text text-[clamp(4rem,16vw,12rem)] font-bold leading-none tracking-tight opacity-[0.12]">
            {siteConfig.orgShort}
          </p>
        </div>
      </div>
    </footer>
  );
}
