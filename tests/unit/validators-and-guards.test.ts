import { describe, expect, it } from "vitest";
import { isAdminRole, isCompanionOrAdmin } from "@/lib/supabase/guards";
import { publicFormSubmissionSchema } from "@/lib/validators/forms";
import { aiAnalyzeSchema, aiChallengeSchema } from "@/lib/validators/portal";

describe("RCIL role guards", () => {
  it("allows only admin role for isAdminRole", () => {
    expect(isAdminRole("admin")).toBe(true);
    expect(isAdminRole("student")).toBe(false);
    expect(isAdminRole("companion")).toBe(false);
    expect(isAdminRole(null)).toBe(false);
  });

  it("allows companion and admin for isCompanionOrAdmin", () => {
    expect(isCompanionOrAdmin("companion")).toBe(true);
    expect(isCompanionOrAdmin("admin")).toBe(true);
    expect(isCompanionOrAdmin("student")).toBe(false);
  });
});

describe("Public form validators", () => {
  it("validates companion application", () => {
    const res = publicFormSubmissionSchema.safeParse({
      formType: "companion",
      fullName: "Aline Uwase",
      email: "aline@ur.ac.rw",
      phone: "+250788123456",
      organisation: "University of Rwanda",
      field: "Economics",
      motivation: "I want to help final-year students build rigorous arguments.",
      availability: "Tuesdays and Thursdays",
      consent: true,
      website: "",
    });
    expect(res.success).toBe(true);
  });

  it("rejects honeypot-filled submissions", () => {
    const res = publicFormSubmissionSchema.safeParse({
      formType: "feedback",
      fromRole: "student",
      message: "Great platform!",
      website: "https://spam.example.com",
    });
    expect(res.success).toBe(false);
  });

  it("validates pledge amount coercion", () => {
    const res = publicFormSubmissionSchema.safeParse({
      formType: "pledge",
      fundTarget: "laptop",
      name: "Grace Kamanzi",
      email: "grace@example.org",
      amount: "450",
      currency: "USD",
      message: "For Cohort 1",
    });
    expect(res.success).toBe(true);
  });
});

describe("Portal AI validators", () => {
  it("requires consent and minimum text length for analysis", () => {
    const fail = aiAnalyzeSchema.safeParse({
      title: "Draft",
      text: "Too short",
      consentConfirmed: true,
    });
    expect(fail.success).toBe(false);

    const pass = aiAnalyzeSchema.safeParse({
      title: "Chapter 2",
      text: "Strong monitoring systems lead to project success across rural road construction projects in Rwanda.",
      consentConfirmed: true,
    });
    expect(pass.success).toBe(true);
  });

  it("validates challenge payload", () => {
    const res = aiChallengeSchema.safeParse({
      reviewId: "550e8400-e29b-41d4-a716-446655440000",
      mode: "example",
      message: "Show me an example",
    });
    expect(res.success).toBe(true);
  });
});
