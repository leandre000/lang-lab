import { NextResponse } from "next/server";
import { ApplicantConfirmationEmail } from "@/components/emails/applicant-confirmation";
import { PledgeDataAcknowledgementEmail } from "@/components/emails/pledge-data-acknowledgement";
import { TeamApplicationEmail } from "@/components/emails/team-application";
import { getEmailConfig } from "@/lib/email/resend";
import { checkRateLimit, getClientIp } from "@/lib/email/rate-limit";
import { sendBrandedEmail } from "@/lib/email/send";
import { pledgePaymentsAdapter } from "@/lib/payments";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { publicFormSubmissionSchema, type PublicFormSubmission } from "@/lib/validators/forms";

const FORM_LABELS: Record<PublicFormSubmission["formType"], string> = {
  companion: "Companion Application",
  university: "University Registration",
  research: "Research Collaboration",
  data_request: "Travel to Transform Data Request",
  pledge: "Support & Pledge Intent",
  feedback: "Community Feedback",
  student: "Student Cohort Application",
};

function toDisplayFields(data: PublicFormSubmission): Array<{ label: string; value: string }> {
  return Object.entries(data)
    .filter(([k]) => k !== "formType" && k !== "website" && k !== "consent")
    .map(([key, val]) => ({
      label: key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()),
      value: String(val ?? ""),
    }));
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = await checkRateLimit(`forms:${ip}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many submissions from this network. Please wait a few minutes and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    if ("website" in body && typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const parsed = publicFormSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message ?? "Please check your details and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const formLabel = FORM_LABELS[data.formType];
    const admin = createAdminSupabase();

    if (data.formType === "feedback") {
      if (admin) {
        await admin.from("feedback").insert({
          from_role: data.fromRole,
          message: data.message,
          email: data.email || null,
          status: "new",
        });
      }
    } else {
      let paymentRef: string | undefined;
      if (data.formType === "pledge") {
        const intentResult = await pledgePaymentsAdapter.createIntent({
          fundTarget: data.fundTarget,
          name: data.name,
          email: data.email,
          amount: data.amount,
          currency: data.currency,
          message: data.message,
        });
        paymentRef = intentResult.reference;
      }

      const applicantEmail = data.email.toLowerCase();
      if (admin) {
        const { data: matchedProfile } = await admin
          .from("profiles")
          .select("id")
          .eq("email", applicantEmail)
          .maybeSingle();

        await admin.from("applications").insert({
          type: data.formType,
          applicant_id: matchedProfile?.id ?? null,
          applicant_email: applicantEmail,
          payload: paymentRef ? { ...data, paymentRef } : data,
          status: "new",
        });
      }
    }

    const emailConfig = getEmailConfig();
    const senderEmail = "email" in data && data.email ? data.email : undefined;
    const senderName =
      "fullName" in data
        ? data.fullName
        : "contactPerson" in data
          ? data.contactPerson
          : "name" in data
            ? data.name
            : "Friend";

    if (emailConfig) {
      await sendBrandedEmail({
        to: emailConfig.teamInbox,
        replyTo: senderEmail,
        subject: `[RCIL] New ${formLabel}`,
        react: TeamApplicationEmail({
          formLabel,
          fields: toDisplayFields(data),
        }),
      });

      if (senderEmail) {
        if (data.formType === "pledge" || data.formType === "data_request") {
          const summary =
            data.formType === "pledge"
              ? `${data.amount} ${data.currency} (${data.fundTarget})`
              : data.dataNeeded.slice(0, 80);
          await sendBrandedEmail({
            to: senderEmail,
            subject: `Thank you from RCIL`,
            react: PledgeDataAcknowledgementEmail({
              name: senderName,
              kind: data.formType,
              summary,
            }),
            isExternalRecipient: true,
          });
        } else if (data.formType !== "feedback") {
          await sendBrandedEmail({
            to: senderEmail,
            subject: `We received your RCIL ${formLabel}`,
            react: ApplicantConfirmationEmail({
              fullName: senderName,
              formLabel,
            }),
            isExternalRecipient: true,
          });
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[forms/submit] Unexpected error:", err);
    return NextResponse.json(
      { error: "Something went wrong while submitting. Please try again." },
      { status: 500 }
    );
  }
}
