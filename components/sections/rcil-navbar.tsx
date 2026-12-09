"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/config";
import { rcilContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function RcilNavbar({
  onDonateClick,
  isHome = true,
}: {
  onDonateClick?: () => void;
  isHome?: boolean;
}) {
  const [scrolled, setScrolled] = useState(!isHome);
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-[#E4E2DB] bg-[#FAF9F5]/92 text-[#17202A] backdrop-blur-md shadow-[0_4px_20px_rgba(23,32,42,0.05)]"
          : "border-b border-transparent bg-transparent text-[#FAF9F5]"
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 min-h-11">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#117A73] font-display text-sm font-bold text-white"
          >
            R
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight">{siteConfig.orgShort}</span>
            <span
              className={cn(
                "hidden text-[10px] tracking-wide sm:block",
                scrolled ? "text-[#5B6670]" : "text-[#FAF9F5]/70"
              )}
            >
              {siteConfig.orgName}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {rcilContent.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "link-sweep py-2 text-sm font-medium transition-colors",
                scrolled ? "text-[#17202A]/85 hover:text-[#17202A]" : "text-[#FAF9F5]/85 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/sign-in"
            className={cn(
              "px-3 py-2 text-sm font-medium transition-colors min-h-11 inline-flex items-center",
              scrolled ? "text-[#17202A] hover:text-[#117A73]" : "text-[#FAF9F5] hover:text-[#F0A63C]"
            )}
          >
            {rcilContent.nav.signInLabel}
          </Link>
          {onDonateClick ? (
            <Button size="sm" variant="amber" onClick={onDonateClick}>
              {rcilContent.nav.donateLabel}
            </Button>
          ) : (
            <Button asChild size="sm" variant="amber">
              <Link href="/#support">{rcilContent.nav.donateLabel}</Link>
            </Button>
          )}
        </div>

        {/* Mobile Sheet */}
        <div className="lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-full border cursor-pointer",
                  scrolled
                    ? "border-[#E4E2DB] bg-white text-[#17202A]"
                    : "border-white/20 bg-white/10 text-white"
                )}
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>{siteConfig.orgShort}</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1.5">
                {rcilContent.nav.links.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 16 }}
                    animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                    transition={{
                      duration: 0.3,
                      delay: prefersReducedMotion ? 0 : 0.04 + index * 0.04,
                      ease: EASE,
                    }}
                  >
                    <SheetClose asChild>
                      <Link
                        href={link.href}
                        className="flex min-h-11 items-center rounded-[12px] px-3 font-display text-xl font-medium text-[#17202A] hover:bg-white"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto space-y-3 pt-6">
                <SheetClose asChild>
                  <Button asChild variant="ghost" className="w-full">
                    <Link href="/sign-in">{rcilContent.nav.signInLabel}</Link>
                  </Button>
                </SheetClose>
                {onDonateClick ? (
                  <Button
                    variant="amber"
                    className="w-full"
                    onClick={() => {
                      setOpen(false);
                      onDonateClick();
                    }}
                  >
                    {rcilContent.nav.donateLabel}
                  </Button>
                ) : (
                  <SheetClose asChild>
                    <Button asChild variant="amber" className="w-full">
                      <Link href="/#support">{rcilContent.nav.donateLabel}</Link>
                    </Button>
                  </SheetClose>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
