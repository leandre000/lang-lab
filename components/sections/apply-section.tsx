"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/config";
import { applySchema, type ApplyFormValues } from "@/lib/validators/apply";

const EASE = [0.22, 1, 0.36, 1] as const;

const STEP_FIELDS: Record<number, Array<keyof ApplyFormValues>> = {
  1: ["fullName", "email", "phone"],
  2: ["university", "faculty", "yearOfStudy"],
  3: ["thesisTopic", "helpWith", "consent"],
};

const STEP_LABELS = ["About you", "Your university", "Your thesis"] as const;

type HelpFocus = ApplyFormValues["helpWith"];

export function ApplySection() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const {
    register,
    control,
    trigger,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplyFormValues>({
    resolver: zodResolver(applySchema),
    mode: "onTouched",
  });

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[step] as (keyof ApplyFormValues)[]);
    if (valid && step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep((prev) => (prev - 1) as 1 | 2 | 3);
  };

  const onSubmit = async (values: ApplyFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/apply", {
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
          payload?.error ?? "We could not submit your application right now. Please try again.";
        setServerError(message);
        toast.error(message);
        return;
      }

      setSubmitted(true);
      toast.success("Application received! Check your inbox for confirmation.");
    } catch {
      const message = "Network error. Please check your connection and try again.";
      setServerError(message);
      toast.error(message);
    }
  };

  return (
    <section
      id="apply"
      className="section-pad relative overflow-hidden bg-[#0B2239] text-[#FAF8F3]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[#00A88F]/14 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3DBA8A]">
              {siteConfig.apply.eyebrow}
            </p>
            <h2 className="section-headline font-display mt-4 font-semibold text-[#FAF8F3]">
              {siteConfig.apply.headlineBefore}{" "}
              <span className="italic brand-gradient-text pr-1">
                {siteConfig.apply.headlineEmphasis}
              </span>{" "}
              {siteConfig.apply.headlineAfter}
            </h2>
            <p className="mt-5 max-w-[46ch] text-base leading-[1.65] text-[#FAF8F3]/75 sm:text-lg">
              {siteConfig.apply.subtitle}
            </p>

            <div className="mt-8 rounded-[20px] border border-white/12 bg-white/5 p-6">
              <p className="text-sm font-semibold text-[#FAF8F3]">Before you apply</p>
              <ul className="mt-3 space-y-2 text-sm leading-[1.6] text-[#FAF8F3]/75">
                <li>• Takes about 3 minutes to complete.</li>
                <li>• We read every application personally.</li>
                <li>• {siteConfig.trustLine}.</li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[20px] border border-[#E6E1D6] bg-[#FAF8F3] p-6 text-[#0B2239] shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#3DBA8A]/15">
                    <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9" aria-hidden="true">
                      <motion.path
                        d="M10 21L17 28L30 13"
                        stroke="#00A88F"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, ease: EASE }}
                      />
                    </svg>
                  </div>
                  <h3 className="font-display mt-6 text-3xl font-semibold text-[#0B2239]">
                    Application received
                  </h3>
                  <p className="mx-auto mt-3 max-w-[44ch] text-[15px] leading-[1.65] text-[#5B6B7B]">
                    Thank you for applying to {siteConfig.orgName}. We sent a confirmation to your
                    email and will follow up with next steps soon.
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    className="mt-8"
                    onClick={() => {
                      reset();
                      setStep(1);
                      setSubmitted(false);
                    }}
                  >
                    Submit another application
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  {/* Progress */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#5B6B7B]">
                      <span>
                        Step {step} of 3 — {STEP_LABELS[step - 1]}
                      </span>
                      <span>{Math.round((step / 3) * 100)}%</span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E6E1D6]">
                      <motion.div
                        className="brand-gradient-bg h-full rounded-full"
                        initial={false}
                        animate={{ width: `${(step / 3) * 100}%` }}
                        transition={{ duration: 0.45, ease: EASE }}
                      />
                    </div>
                  </div>

                  {/* Honeypot */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="apply-website">Website</label>
                    <input
                      id="apply-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("website")}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -12 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="space-y-5"
                      >
                        <Field id="fullName" label="Full name" error={errors.fullName?.message}>
                          <Input
                            id="fullName"
                            placeholder="e.g. Aline Uwase"
                            autoComplete="name"
                            aria-invalid={Boolean(errors.fullName)}
                            {...register("fullName")}
                          />
                        </Field>
                        <Field id="email" label="Email address" error={errors.email?.message}>
                          <Input
                            id="email"
                            type="email"
                            placeholder="you@university.ac.rw"
                            autoComplete="email"
                            aria-invalid={Boolean(errors.email)}
                            {...register("email")}
                          />
                        </Field>
                        <Field id="phone" label="Phone / WhatsApp number" error={errors.phone?.message}>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+250 78..."
                            autoComplete="tel"
                            aria-invalid={Boolean(errors.phone)}
                            {...register("phone")}
                          />
                        </Field>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -12 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="space-y-5"
                      >
                        <Field id="university" label="University" error={errors.university?.message}>
                          <Input
                            id="university"
                            placeholder="e.g. University of Rwanda"
                            aria-invalid={Boolean(errors.university)}
                            {...register("university")}
                          />
                        </Field>
                        <Field id="faculty" label="Faculty / Department" error={errors.faculty?.message}>
                          <Input
                            id="faculty"
                            placeholder="e.g. Economics / Civil Engineering"
                            aria-invalid={Boolean(errors.faculty)}
                            {...register("faculty")}
                          />
                        </Field>
                        <Field id="yearOfStudy" label="Year of study" error={errors.yearOfStudy?.message}>
                          <Input
                            id="yearOfStudy"
                            placeholder="e.g. Year 4 / Final year"
                            aria-invalid={Boolean(errors.yearOfStudy)}
                            {...register("yearOfStudy")}
                          />
                        </Field>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -12 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="space-y-5"
                      >
                        <Field
                          id="thesisTopic"
                          label="Thesis topic (1–2 sentences)"
                          error={errors.thesisTopic?.message}
                        >
                          <Textarea
                            id="thesisTopic"
                            placeholder="Briefly describe the question or topic you are researching..."
                            aria-invalid={Boolean(errors.thesisTopic)}
                            {...register("thesisTopic")}
                          />
                        </Field>

                        <Field
                          id="helpWith"
                          label="What do you want help with most?"
                          error={errors.helpWith?.message}
                        >
                          <Controller
                            control={control}
                            name="helpWith"
                            render={({ field }) => (
                              <Select
                                value={field.value ?? ""}
                                onValueChange={(val) => {
                                  if (val) field.onChange(val as HelpFocus);
                                }}
                              >
                                <SelectTrigger
                                  id="helpWith"
                                  aria-invalid={Boolean(errors.helpWith)}
                                >
                                  <SelectValue placeholder="Choose your main focus" />
                                </SelectTrigger>
                                <SelectContent>
                                  {siteConfig.apply.helpOptions.map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                      {option.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                        </Field>

                        <div>
                          <label className="flex cursor-pointer items-start gap-3 rounded-[14px] border border-[#E6E1D6] bg-white p-4">
                            <input
                              type="checkbox"
                              className="mt-1 h-5 w-5 shrink-0 rounded border-[#E6E1D6] accent-[#00A88F] cursor-pointer"
                              {...register("consent")}
                            />
                            <span className="text-sm leading-[1.55] text-[#0B2239]">
                              I agree that {siteConfig.orgName} may contact me by email or WhatsApp
                              regarding my cohort application.
                            </span>
                          </label>
                          {errors.consent?.message && (
                            <p role="alert" className="mt-1.5 text-sm text-[#B42318]">
                              {errors.consent.message}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {serverError && (
                    <div
                      role="alert"
                      aria-live="polite"
                      className="mt-5 rounded-[14px] border border-[#F04438]/30 bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E6E1D6] pt-6">
                    {step > 1 ? (
                      <Button type="button" variant="ghost" onClick={handleBack}>
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Back</span>
                      </Button>
                    ) : (
                      <span />
                    )}

                    {step < 3 ? (
                      <Button type="button" variant="primary" onClick={handleNext}>
                        <span>Continue</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    ) : (
                      <Button type="submit" variant="primary" disabled={isSubmitting}>
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit application</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-[#0B2239]">
        {label}
      </label>
      {children}
      <div aria-live="polite">
        {error && (
          <p role="alert" className="mt-1.5 text-sm text-[#B42318]">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
