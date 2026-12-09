import { z } from "zod";

const honeypotField = z.string().max(0).optional();

export const companionFormSchema = z.object({
  formType: z.literal("companion"),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().min(7, "Please enter a valid phone or WhatsApp number.").max(40),
  organisation: z.string().trim().min(2, "Please enter your university or employer.").max(160),
  field: z.string().trim().min(2, "Please enter your field of study or work.").max(160),
  motivation: z
    .string()
    .trim()
    .min(20, "Please tell us why you want to be a companion (at least 20 characters).")
    .max(1500),
  availability: z.string().trim().min(3, "Please share your weekly availability.").max(200),
  consent: z.literal(true, { message: "Please confirm we may contact you." }),
  website: honeypotField,
});

export const universityFormSchema = z.object({
  formType: z.literal("university"),
  institution: z.string().trim().min(2, "Please enter your institution name.").max(160),
  contactPerson: z.string().trim().min(2, "Please enter the contact person's name.").max(120),
  role: z.string().trim().min(2, "Please enter your role at the institution.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(40),
  faculties: z.string().trim().min(2, "Please list the faculties of interest.").max(400),
  message: z.string().trim().min(10, "Please share a short message.").max(1500),
  consent: z.literal(true, { message: "Please confirm we may contact you." }),
  website: honeypotField,
});

export const researchFormSchema = z.object({
  formType: z.literal("research"),
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  organisation: z.string().trim().min(2, "Please enter your organisation.").max(160),
  researchInterest: z.string().trim().min(5, "Please describe your research interest.").max(400),
  message: z.string().trim().min(10, "Please share a short note.").max(1500),
  website: honeypotField,
});

export const dataRequestFormSchema = z.object({
  formType: z.literal("data_request"),
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  organisation: z.string().trim().min(2, "Please enter your organisation.").max(160),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  dataNeeded: z.string().trim().min(10, "Please describe the issue, region, or data you need.").max(1000),
  intendedUse: z.string().trim().min(10, "Please describe how you intend to use the data.").max(1000),
  website: honeypotField,
});

export const pledgeFormSchema = z.object({
  formType: z.literal("pledge"),
  fundTarget: z.enum(["cohort", "companion", "model", "laptop"]),
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  amount: z.coerce.number().positive("Please enter an amount greater than 0.").max(1_000_000_000),
  currency: z.enum(["RWF", "USD"]),
  message: z.string().trim().max(1000).optional().default(""),
  website: honeypotField,
});

export const feedbackFormSchema = z.object({
  formType: z.literal("feedback"),
  fromRole: z.enum(["student", "professor", "funder", "partner", "other"]),
  message: z.string().trim().min(8, "Please share your feedback (at least 8 characters).").max(2000),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160)
    .optional()
    .or(z.literal("")),
  website: honeypotField,
});

export const studentFormSchema = z.object({
  formType: z.literal("student"),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().min(7, "Please enter a valid phone or WhatsApp number.").max(40),
  university: z.string().trim().min(2, "Please enter your university.").max(160),
  faculty: z.string().trim().min(2, "Please enter your faculty or department.").max(160),
  yearOfStudy: z.string().trim().min(1, "Please enter your year of study.").max(60),
  thesisTopic: z
    .string()
    .trim()
    .min(15, "Please describe your thesis topic in 1–2 sentences.")
    .max(800),
  helpWith: z.enum([
    "building-an-argument",
    "using-evidence",
    "citing-sources",
    "structuring-chapters",
    "other",
  ]),
  consent: z.literal(true, { message: "Please confirm we may contact you." }),
  website: honeypotField,
});

export const publicFormSubmissionSchema = z.discriminatedUnion("formType", [
  companionFormSchema,
  universityFormSchema,
  researchFormSchema,
  dataRequestFormSchema,
  pledgeFormSchema,
  feedbackFormSchema,
  studentFormSchema,
]);

export type PublicFormSubmission = z.infer<typeof publicFormSubmissionSchema>;
