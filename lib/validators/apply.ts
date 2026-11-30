import { z } from "zod";

export const helpFocusValues = [
  "building-an-argument",
  "using-evidence",
  "citing-sources",
  "structuring-chapters",
  "other",
] as const;

export const applySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(40, "Phone number is too long."),
  university: z
    .string()
    .trim()
    .min(2, "Please enter your university name.")
    .max(160, "University name is too long."),
  faculty: z
    .string()
    .trim()
    .min(2, "Please enter your faculty or department.")
    .max(160, "Faculty/department is too long."),
  yearOfStudy: z
    .string()
    .trim()
    .min(1, "Please enter your year of study.")
    .max(60, "Year of study is too long."),
  thesisTopic: z
    .string()
    .trim()
    .min(15, "Please describe your thesis topic in 1–2 sentences (at least 15 characters).")
    .max(800, "Please keep your thesis topic under 800 characters."),
  helpWith: z.enum(helpFocusValues, {
    message: "Please select what you want help with most.",
  }),
  consent: z.literal(true, {
    message: "Please confirm that we may contact you regarding your application.",
  }),
  /** Honeypot field — must stay empty for real users. */
  website: z.string().max(0).optional(),
});

export type ApplyFormValues = z.infer<typeof applySchema>;
