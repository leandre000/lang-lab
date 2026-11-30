"use client";

import { useEffect, useState } from "react";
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
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-[#E6E1D6]/90 bg-[#FAF8F3]/85 backdrop-blur-md shadow-[0_4px_20px_rgba(11,34,57,0.04)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#0B2239] flex items-center gap-2.5 min-h-11"
        >
          <span
            aria-hidden="true"
            className="brand-gradient-bg inline-block h-3 w-3 rounded-full"
          />
          <span>{siteConfig.orgName}</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-sweep text-[15px] font-medium text-[#0B2239]/85 transition-colors hover:text-[#0B2239] py-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Button asChild size="sm" variant="primary">
            <a href="#apply">Apply now</a>
          </Button>
        </div>

        {/* Mobile Sheet Menu */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E1D6] bg-white/80 text-[#0B2239] backdrop-blur-xs cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>{siteConfig.orgName}</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-2">
                {siteConfig.navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 18 }}
                    animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }}
                    transition={{
                      duration: 0.35,
                      delay: prefersReducedMotion ? 0 : 0.06 + index * 0.05,
                      ease: EASE,
                    }}
                  >
                    <SheetClose asChild>
                      <a
                        href={link.href}
                        className="flex min-h-12 items-center rounded-[14px] px-4 font-display text-2xl font-medium text-[#0B2239] transition-colors hover:bg-white"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto pt-8">
                <SheetClose asChild>
                  <Button asChild className="w-full" size="lg">
                    <a href="#apply">Apply now</a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
