import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  organisation: z
    .string()
    .trim()
    .min(2, "Please enter your university or organisation.")
    .max(160, "Organisation name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short note about how you would like to collaborate.")
    .max(2000, "Message is too long (max 2000 characters)."),
  /** Honeypot field — must stay empty for real users. */
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
