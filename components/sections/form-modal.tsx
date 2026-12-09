"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  companionFormSchema,
  dataRequestFormSchema,
  feedbackFormSchema,
  pledgeFormSchema,
  researchFormSchema,
  studentFormSchema,
  universityFormSchema,
  type PublicFormSubmission,
} from "@/lib/validators/forms";

export type ActiveModal =
  | { type: "companion" }
  | { type: "university" }
  | { type: "research" }
  | { type: "data_request" }
  | { type: "pledge"; target: "cohort" | "companion" | "model" | "laptop" }
  | { type: "feedback" }
  | { type: "student" }
  | null;

const EASE = [0.22, 1, 0.36, 1] as const;

const TITLES: Record<NonNullable<ActiveModal>["type"], { title: string; desc: string }> = {
  companion: {
    title: "Be a companion",
    desc: "Apply to be trained as a fellow and sit with students through their research.",
  },
  university: {
    title: "Register your university",
    desc: "Bring companions and our AI platform to your institution.",
  },
  research: {
    title: "Research with us",
    desc: "Collaborate on research and Travel to Transform field data.",
  },
  data_request: {
    title: "Buy data from Travel to Transform",
    desc: "Tell us what issue, region, or dataset your team needs.",
  },
  pledge: {
    title: "Support the work",
    desc: "Record your pledge intent. Our team will follow up personally with transfer details.",
  },
  feedback: {
    title: "Give us feedback",
    desc: "Your feedback goes straight to the RCIL team building this model.",
  },
  student: {
    title: "Apply as a student",
    desc: "Join an RCIL cohort at your university.",
  },
};

export function FormModal({
  active,
  onClose,
}: {
  active: ActiveModal;
  onClose: () => void;
}) {
  return (
    <Dialog open={Boolean(active)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {active && (
          <>
            <DialogHeader>
              <DialogTitle>{TITLES[active.type].title}</DialogTitle>
              <DialogDescription>{TITLES[active.type].desc}</DialogDescription>
            </DialogHeader>
            <DynamicFormBody key={active.type} active={active} onDone={onClose} />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function DynamicFormBody({
  active,
  onDone,
}: {
  active: NonNullable<ActiveModal>;
  onDone: () => void;
}) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const schemaMap = {
    companion: companionFormSchema,
    university: universityFormSchema,
    research: researchFormSchema,
    data_request: dataRequestFormSchema,
    pledge: pledgeFormSchema,
    feedback: feedbackFormSchema,
    student: studentFormSchema,
  };

  const isWizard = active.type === "companion" || active.type === "university" || active.type === "student";
  const maxSteps = isWizard ? 3 : 1;

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<Record<string, unknown>>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schemaMap[active.type] as any),
    mode: "onTouched",
    defaultValues: {
      formType: active.type,
      ...(active.type === "pledge" ? { fundTarget: active.target, currency: "USD" } : {}),
      ...(active.type === "feedback" ? { fromRole: "student" } : {}),
      website: "",
    },
  });

  const stepFields: Record<string, Record<number, string[]>> = {
    companion: {
      1: ["fullName", "email", "phone"],
      2: ["organisation", "field", "availability"],
      3: ["motivation", "consent"],
    },
    university: {
      1: ["institution", "contactPerson", "role"],
      2: ["email", "phone", "faculties"],
      3: ["message", "consent"],
    },
    student: {
      1: ["fullName", "email", "phone"],
      2: ["university", "faculty", "yearOfStudy"],
      3: ["thesisTopic", "helpWith", "consent"],
    },
  };

  const handleNext = async () => {
    const fields = stepFields[active.type]?.[step] ?? [];
    const ok = await trigger(fields);
    if (ok && step < maxSteps) setStep((s) => s + 1);
  };

  const onSubmit = async (values: Record<string, unknown>) => {
    setServerError(null);
    try {
      const payload: PublicFormSubmission = {
        ...values,
        formType: active.type,
      } as PublicFormSubmission;

      const res = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        const msg = json?.error ?? "Submission failed. Please try again.";
        setServerError(msg);
        toast.error(msg);
        return;
      }
      setSubmitted(true);
      toast.success("Submitted successfully!");
    } catch {
      const msg = "Network error. Please try again.";
      setServerError(msg);
      toast.error(msg);
    }
  };

  if (submitted) {
    return (
      <div className="py-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E3F1F0]">
          <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9" aria-hidden="true">
            <motion.path
              d="M10 21L17 28L30 13"
              stroke="#117A73"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: EASE }}
            />
          </svg>
        </div>
        <h3 className="font-display mt-5 text-2xl font-semibold text-[#17202A]">
          Thank you — received
        </h3>
        <p className="mx-auto mt-2 max-w-[40ch] text-sm leading-[1.6] text-[#5B6670]">
          Our team has received your submission and will follow up directly.
        </p>
        <Button type="button" className="mt-6" onClick={onDone}>
          Done
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
      {isWizard && (
        <div className="mb-4">
          <div className="flex justify-between font-mono-label text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5B6670]">
            <span>Step {step} of 3</span>
            <span>{Math.round((step / 3) * 100)}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E4E2DB]">
            <motion.div
              className="h-full rounded-full bg-[#117A73]"
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.35, ease: EASE }}
            />
          </div>
        </div>
      )}

      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -8 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="space-y-4"
        >
          {active.type === "companion" && step === 1 && (
            <>
              <FormField label="Full name" error={errors.fullName?.message as string}>
                <Input placeholder="Your full name" {...register("fullName")} />
              </FormField>
              <FormField label="Email" error={errors.email?.message as string}>
                <Input type="email" placeholder="you@example.org" {...register("email")} />
              </FormField>
              <FormField label="Phone / WhatsApp" error={errors.phone?.message as string}>
                <Input type="tel" placeholder="+250 78..." {...register("phone")} />
              </FormField>
            </>
          )}
          {active.type === "companion" && step === 2 && (
            <>
              <FormField label="University or employer" error={errors.organisation?.message as string}>
                <Input placeholder="e.g. University of Rwanda" {...register("organisation")} />
              </FormField>
              <FormField label="Field of study / expertise" error={errors.field?.message as string}>
                <Input placeholder="e.g. Economics, Engineering" {...register("field")} />
              </FormField>
              <FormField label="Availability (twice a week)" error={errors.availability?.message as string}>
                <Input placeholder="e.g. Tuesday & Thursday afternoons" {...register("availability")} />
              </FormField>
            </>
          )}
          {active.type === "companion" && step === 3 && (
            <>
              <FormField label="Why do you want to be a companion?" error={errors.motivation?.message as string}>
                <Textarea placeholder="Share your experience and motivation..." {...register("motivation")} />
              </FormField>
              <ConsentCheckbox register={register("consent")} error={errors.consent?.message as string} />
            </>
          )}

          {active.type === "university" && step === 1 && (
            <>
              <FormField label="Institution" error={errors.institution?.message as string}>
                <Input placeholder="University name" {...register("institution")} />
              </FormField>
              <FormField label="Contact person" error={errors.contactPerson?.message as string}>
                <Input placeholder="Full name" {...register("contactPerson")} />
              </FormField>
              <FormField label="Role" error={errors.role?.message as string}>
                <Input placeholder="e.g. Dean of Research, Lecturer" {...register("role")} />
              </FormField>
            </>
          )}
          {active.type === "university" && step === 2 && (
            <>
              <FormField label="Email" error={errors.email?.message as string}>
                <Input type="email" placeholder="name@university.ac.rw" {...register("email")} />
              </FormField>
              <FormField label="Phone" error={errors.phone?.message as string}>
                <Input type="tel" placeholder="+250 78..." {...register("phone")} />
              </FormField>
              <FormField label="Faculties of interest" error={errors.faculties?.message as string}>
                <Input placeholder="e.g. Social Sciences, Engineering" {...register("faculties")} />
              </FormField>
            </>
          )}
          {active.type === "university" && step === 3 && (
            <>
              <FormField label="Message" error={errors.message?.message as string}>
                <Textarea placeholder="Tell us about your students and goals..." {...register("message")} />
              </FormField>
              <ConsentCheckbox register={register("consent")} error={errors.consent?.message as string} />
            </>
          )}

          {active.type === "student" && step === 1 && (
            <>
              <FormField label="Full name" error={errors.fullName?.message as string}>
                <Input placeholder="Your full name" {...register("fullName")} />
              </FormField>
              <FormField label="Email" error={errors.email?.message as string}>
                <Input type="email" placeholder="you@university.ac.rw" {...register("email")} />
              </FormField>
              <FormField label="Phone / WhatsApp" error={errors.phone?.message as string}>
                <Input type="tel" placeholder="+250 78..." {...register("phone")} />
              </FormField>
            </>
          )}
          {active.type === "student" && step === 2 && (
            <>
              <FormField label="University" error={errors.university?.message as string}>
                <Input placeholder="e.g. University of Rwanda" {...register("university")} />
              </FormField>
              <FormField label="Faculty / Department" error={errors.faculty?.message as string}>
                <Input placeholder="e.g. Economics" {...register("faculty")} />
              </FormField>
              <FormField label="Year of study" error={errors.yearOfStudy?.message as string}>
                <Input placeholder="e.g. Year 4" {...register("yearOfStudy")} />
              </FormField>
            </>
          )}
          {active.type === "student" && step === 3 && (
            <>
              <FormField label="Thesis topic (1–2 sentences)" error={errors.thesisTopic?.message as string}>
                <Textarea placeholder="Describe your research question..." {...register("thesisTopic")} />
              </FormField>
              <FormField label="What do you want help with most?" error={errors.helpWith?.message as string}>
                <select
                  className="flex min-h-11 w-full rounded-[14px] border border-[#E4E2DB] bg-white px-4 py-2 text-[15px] text-[#17202A]"
                  {...register("helpWith")}
                >
                  <option value="building-an-argument">Building an argument</option>
                  <option value="using-evidence">Using evidence</option>
                  <option value="citing-sources">Citing sources</option>
                  <option value="structuring-chapters">Structuring chapters</option>
                  <option value="other">Other</option>
                </select>
              </FormField>
              <ConsentCheckbox register={register("consent")} error={errors.consent?.message as string} />
            </>
          )}

          {active.type === "research" && (
            <>
              <FormField label="Name" error={errors.name?.message as string}>
                <Input placeholder="Your name" {...register("name")} />
              </FormField>
              <FormField label="Email" error={errors.email?.message as string}>
                <Input type="email" placeholder="you@org.org" {...register("email")} />
              </FormField>
              <FormField label="Organisation" error={errors.organisation?.message as string}>
                <Input placeholder="University or research institute" {...register("organisation")} />
              </FormField>
              <FormField label="Research interest" error={errors.researchInterest?.message as string}>
                <Input placeholder="Topic or region" {...register("researchInterest")} />
              </FormField>
              <FormField label="Message" error={errors.message?.message as string}>
                <Textarea placeholder="How would you like to collaborate?" {...register("message")} />
              </FormField>
            </>
          )}

          {active.type === "data_request" && (
            <>
              <FormField label="Name" error={errors.name?.message as string}>
                <Input placeholder="Your name" {...register("name")} />
              </FormField>
              <FormField label="Organisation" error={errors.organisation?.message as string}>
                <Input placeholder="Organisation or institution" {...register("organisation")} />
              </FormField>
              <FormField label="Email" error={errors.email?.message as string}>
                <Input type="email" placeholder="you@org.org" {...register("email")} />
              </FormField>
              <FormField label="What issue / region / data do you need?" error={errors.dataNeeded?.message as string}>
                <Textarea placeholder="Describe the dataset or region..." {...register("dataNeeded")} />
              </FormField>
              <FormField label="Intended use" error={errors.intendedUse?.message as string}>
                <Textarea placeholder="How will this data inform your work?" {...register("intendedUse")} />
              </FormField>
            </>
          )}

          {active.type === "pledge" && (
            <>
              <FormField label="Supporting" error={errors.fundTarget?.message as string}>
                <select
                  className="flex min-h-11 w-full rounded-[14px] border border-[#E4E2DB] bg-white px-4 py-2 text-[15px] text-[#17202A]"
                  {...register("fundTarget")}
                >
                  <option value="cohort">Fund our cohort</option>
                  <option value="companion">Support ticket for a companion</option>
                  <option value="model">Fund our model</option>
                  <option value="laptop">Fund a laptop</option>
                </select>
              </FormField>
              <FormField label="Name" error={errors.name?.message as string}>
                <Input placeholder="Your full name" {...register("name")} />
              </FormField>
              <FormField label="Email" error={errors.email?.message as string}>
                <Input type="email" placeholder="you@example.org" {...register("email")} />
              </FormField>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <FormField label="Amount" error={errors.amount?.message as string}>
                    <Input type="number" min="1" placeholder="100" {...register("amount")} />
                  </FormField>
                </div>
                <div>
                  <FormField label="Currency" error={errors.currency?.message as string}>
                    <select
                      className="flex min-h-11 w-full rounded-[14px] border border-[#E4E2DB] bg-white px-3 py-2 text-[15px] text-[#17202A]"
                      {...register("currency")}
                    >
                      <option value="USD">USD</option>
                      <option value="RWF">RWF</option>
                    </select>
                  </FormField>
                </div>
              </div>
              <FormField label="Message (optional)" error={errors.message?.message as string}>
                <Textarea placeholder="Any note for our team..." {...register("message")} />
              </FormField>
            </>
          )}

          {active.type === "feedback" && (
            <>
              <FormField label="Who are you?" error={errors.fromRole?.message as string}>
                <select
                  className="flex min-h-11 w-full rounded-[14px] border border-[#E4E2DB] bg-white px-4 py-2 text-[15px] text-[#17202A]"
                  {...register("fromRole")}
                >
                  <option value="student">Student</option>
                  <option value="professor">Professor</option>
                  <option value="funder">Funder</option>
                  <option value="partner">Partner</option>
                  <option value="other">Other</option>
                </select>
              </FormField>
              <FormField label="Message" error={errors.message?.message as string}>
                <Textarea placeholder="Tell us what we should do better..." {...register("message")} />
              </FormField>
              <FormField label="Email (optional)" error={errors.email?.message as string}>
                <Input type="email" placeholder="Optional, if you want a reply" {...register("email")} />
              </FormField>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {serverError && (
        <div role="alert" aria-live="polite" className="rounded-[14px] border border-[#F2C2CB] bg-[#FDF0F2] px-4 py-3 text-sm text-[#9B1E35]">
          {serverError}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 border-t border-[#E4E2DB] pt-4">
        {isWizard && step > 1 ? (
          <Button type="button" variant="ghost" onClick={() => setStep((s) => s - 1)}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </Button>
        ) : (
          <span />
        )}

        {isWizard && step < maxSteps ? (
          <Button type="button" onClick={handleNext}>
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : (
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <span>Submit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
        )}
      </div>
    </form>
  );
}

function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-[#17202A]">{label}</label>
      {children}
      <div aria-live="polite">
        {error && (
          <p role="alert" className="mt-1 text-xs text-[#9B1E35]">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

function ConsentCheckbox({
  register,
  error,
}: {
  register: ReturnType<ReturnType<typeof useForm>["register"]>;
  error?: string;
}) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 rounded-[14px] border border-[#E4E2DB] bg-white p-3.5">
        <input type="checkbox" className="mt-1 h-4 w-4 accent-[#117A73]" {...register} />
        <span className="text-xs leading-[1.55] text-[#17202A]">
          I agree that RCIL may contact me regarding this submission in accordance with the privacy policy.
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-1 text-xs text-[#9B1E35]">
          {error}
        </p>
      )}
    </div>
  );
}
