"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/config";
import { contactSchema, type ContactFormValues } from "@/lib/validators/contact";

export function Partners() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      organisation: "",
      email: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        const message =
          payload?.error ?? "Could not send your message right now. Please try again.";
        setServerError(message);
        toast.error(message);
        return;
      }

      setSent(true);
      toast.success("Thank you — your message has been sent.");
    } catch {
      const message = "Network error. Please try again.";
      setServerError(message);
      toast.error(message);
    }
  };

  return (
    <section className="section-pad border-t border-[#E6E1D6]/70">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 rounded-[20px] border border-[#E6E1D6] bg-white p-8 shadow-[0_8px_28px_rgba(11,34,57,0.04)] sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085A8]">
                {siteConfig.partners.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-2xl font-semibold leading-snug text-[#0B2239] sm:text-3xl">
                {siteConfig.partners.statement}
              </h2>
            </div>

            <Sheet
              open={open}
              onOpenChange={(next) => {
                setOpen(next);
                if (!next) {
                  setServerError(null);
                }
              }}
            >
              <SheetTrigger asChild>
                <Button variant="accent" size="lg" className="shrink-0">
                  <span>{siteConfig.partners.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </SheetTrigger>

              <SheetContent className="w-full sm:max-w-3xl overflow-y-auto p-0">
                <div className="grid min-h-full md:grid-cols-12">
                  {/* Left visual panel */}
                  <div className="relative flex flex-col justify-between bg-[#0B2239] p-7 text-[#FAF8F3] md:col-span-5 md:p-8">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#3DBA8A]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3DBA8A]" aria-hidden="true" />
                        <span>Partnerships</span>
                      </span>

                      {/* Custom inline SVG illustration — two threads meeting */}
                      <svg
                        viewBox="0 0 260 160"
                        fill="none"
                        aria-hidden="true"
                        className="mt-6 w-full h-auto"
                      >
                        <defs>
                          <linearGradient id="partnerThreadGrad" x1="0" y1="0" x2="260" y2="160" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#3DBA8A" />
                            <stop offset="50%" stopColor="#00A88F" />
                            <stop offset="100%" stopColor="#0070C0" />
                          </linearGradient>
                        </defs>
                        <rect x="12" y="16" width="236" height="128" rx="16" fill="#FAF8F3" fillOpacity="0.05" stroke="#FAF8F3" strokeOpacity="0.14" />
                        <path
                          d="M 34 112 C 74 112, 86 48, 130 80 C 174 112, 186 48, 226 48"
                          stroke="url(#partnerThreadGrad)"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 34 52 C 78 52, 92 104, 130 80 C 168 56, 184 112, 226 112"
                          stroke="#F5A300"
                          strokeWidth="2"
                          strokeDasharray="5 5"
                          strokeLinecap="round"
                          opacity="0.85"
                        />
                        <circle cx="34" cy="112" r="6" fill="#3DBA8A" />
                        <circle cx="34" cy="52" r="5" fill="#F5A300" />
                        <circle cx="130" cy="80" r="8" fill="#0B2239" stroke="#3DBA8A" strokeWidth="3" />
                        <circle cx="226" cy="48" r="6" fill="#0070C0" />
                        <circle cx="226" cy="112" r="5" fill="#F5A300" />
                      </svg>
                    </div>

                    <div className="mt-6 space-y-2.5 text-sm leading-[1.6] text-[#FAF8F3]/80">
                      <p className="font-display text-lg font-semibold text-[#FAF8F3]">
                        Developing universities from within.
                      </p>
                      <p>
                        We collaborate with faculties, lecturers, and mission-aligned funders to help students master academic argument.
                      </p>
                    </div>
                  </div>

                  {/* Right form column */}
                  <div className="p-6 sm:p-8 md:col-span-7">
                    <SheetHeader>
                      <SheetTitle>Partner with {siteConfig.orgName}</SheetTitle>
                      <SheetDescription>
                        Universities, educators, and funders—tell us how you would like to collaborate.
                      </SheetDescription>
                    </SheetHeader>

                {sent ? (
                  <div className="mt-10 rounded-[20px] border border-[#E6E1D6] bg-white p-6 text-center">
                    <CheckCircle2
                      className="mx-auto h-10 w-10 text-[#00A88F]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display mt-4 text-xl font-semibold text-[#0B2239]">
                      Message received
                    </h3>
                    <p className="mt-2 text-sm leading-[1.6] text-[#5B6B7B]">
                      Thank you for reaching out. We sent a short acknowledgement to your email and will reply personally soon.
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      className="mt-6"
                      onClick={() => {
                        reset();
                        setSent(false);
                      }}
                    >
                      Send another note
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="partner-website">Website</label>
                      <input
                        id="partner-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        {...register("website")}
                      />
                    </div>

                    <div>
                      <label htmlFor="partner-name" className="mb-1.5 block text-sm font-medium text-[#0B2239]">
                        Name
                      </label>
                      <Input
                        id="partner-name"
                        placeholder="Your full name"
                        {...register("name")}
                      />
                      {errors.name?.message && (
                        <p role="alert" className="mt-1 text-sm text-[#B42318]">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="partner-org" className="mb-1.5 block text-sm font-medium text-[#0B2239]">
                        University or organisation
                      </label>
                      <Input
                        id="partner-org"
                        placeholder="e.g. University of Rwanda"
                        {...register("organisation")}
                      />
                      {errors.organisation?.message && (
                        <p role="alert" className="mt-1 text-sm text-[#B42318]">
                          {errors.organisation.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="partner-email" className="mb-1.5 block text-sm font-medium text-[#0B2239]">
                        Email
                      </label>
                      <Input
                        id="partner-email"
                        type="email"
                        placeholder="name@organisation.org"
                        {...register("email")}
                      />
                      {errors.email?.message && (
                        <p role="alert" className="mt-1 text-sm text-[#B42318]">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="partner-message" className="mb-1.5 block text-sm font-medium text-[#0B2239]">
                        Message
                      </label>
                      <Textarea
                        id="partner-message"
                        placeholder="Share how you would like to work together..."
                        {...register("message")}
                      />
                      {errors.message?.message && (
                        <p role="alert" className="mt-1 text-sm text-[#B42318]">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        aria-live="polite"
                        className="rounded-[14px] border border-[#F04438]/30 bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]"
                      >
                        {serverError}
                      </div>
                    )}

                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send message</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
