import { z } from "zod";

export const applicationUpdateSchema = z.object({
  applicationId: z.string().uuid(),
  status: z.enum(["new", "in_review", "accepted", "waitlisted", "rejected"]).optional(),
  assignedTo: z.string().uuid().nullable().optional(),
  note: z.string().trim().max(2000).optional(),
  sendEmail: z.boolean().optional().default(false),
});

export const inviteToPortalSchema = z.object({
  applicationId: z.string().uuid().optional(),
  email: z.string().trim().email(),
  fullName: z.string().trim().min(2).max(120),
  role: z.enum(["student", "companion", "university", "researcher", "funder", "admin"]),
});

export const userRoleUpdateSchema = z.object({
  userId: z.string().uuid(),
  role: z.enum(["student", "companion", "university", "researcher", "funder", "admin"]).optional(),
  status: z.enum(["active", "suspended"]).optional(),
});

export const postUpsertSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(3).max(180),
  slug: z.string().trim().min(3).max(180),
  summary: z.string().trim().min(10).max(400),
  body: z.string().trim().min(10).max(20_000),
  imageUrl: z.string().trim().max(500).nullable().optional(),
  published: z.boolean(),
});

export const cohortMemberUpsertSchema = z.object({
  id: z.string().uuid().optional(),
  cohortId: z.string().uuid().nullable().optional(),
  displayName: z.string().trim().min(2).max(120),
  faculty: z.string().trim().min(2).max(120),
  university: z.string().trim().min(2).max(160),
  quote: z.string().trim().min(5).max(320),
  published: z.boolean(),
});

export const sessionCreateSchema = z.object({
  cohortId: z.string().uuid(),
  companionId: z.string().uuid().nullable().optional(),
  startsAt: z.string().min(10),
  mode: z.enum(["remote", "in_person"]),
  locationOrLink: z.string().trim().min(2).max(300),
  notes: z.string().trim().max(1000).optional().default(""),
});

export const siteSettingsUpdateSchema = z.object({
  aiEnabled: z.boolean().optional(),
  announcementActive: z.boolean().optional(),
  announcementText: z.string().trim().max(300).optional(),
  orgName: z.string().trim().min(2).max(120).optional(),
  contactEmail: z.string().trim().email().optional(),
  teamInboxEmail: z.string().trim().email().optional(),
});
