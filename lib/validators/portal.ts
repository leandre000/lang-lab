import { z } from "zod";

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2, "Name is required.").max(120),
  phone: z.string().trim().max(40).optional().default(""),
  university: z.string().trim().max(160).optional().default(""),
  faculty: z.string().trim().max(160).optional().default(""),
  year: z.string().trim().max(60).optional().default(""),
  notifyEmail: z.boolean().default(true),
});

export const aiAnalyzeSchema = z.object({
  title: z.string().trim().min(2, "Please give this section a title.").max(180),
  text: z
    .string()
    .trim()
    .min(40, "Please paste or upload at least 40 characters of your paper.")
    .max(24_000, "Maximum section length is 24,000 characters."),
  consentConfirmed: z.literal(true, {
    message: "Please confirm that your text may be processed by our AI provider.",
  }),
});

export const aiChallengeSchema = z.object({
  reviewId: z.string().uuid(),
  mode: z.enum(["challenge", "example", "stronger"]).default("challenge"),
  message: z
    .string()
    .trim()
    .min(2, "Please write a response or question.")
    .max(3000),
});

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;
export type AiAnalyzeInput = z.infer<typeof aiAnalyzeSchema>;
export type AiChallengeInput = z.infer<typeof aiChallengeSchema>;
