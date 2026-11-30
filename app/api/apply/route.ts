import { render } from "@react-email/render";
import { NextResponse } from "next/server";
import { ApplicantConfirmationEmail } from "@/components/emails/applicant-confirmation";
import { TeamApplicationEmail } from "@/components/emails/team-application";
import { siteConfig } from "@/lib/config";
import { checkRateLimit, getClientIp } from "@/lib/email/rate-limit";
import { getEmailConfig } from "@/lib/email/resend";
import { applySchema } from "@/lib/validators/apply";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`apply:${ip}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: "Too many applications submitted from this network. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    // Honeypot check: silently succeed so bots don't retry
    if ("website" in body && typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const parsed = applySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message ?? "Please check your form details and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const helpOption = siteConfig.apply.helpOptions.find((o) => o.value === data.helpWith);
    const helpLabel = helpOption?.label ?? data.helpWith;

    const emailConfig = getEmailConfig();
    if (!emailConfig) {
      if (process.env.NODE_ENV === "development") {
        console.info("[apply] Development preview (Resend env vars not set):", {
          fullName: data.fullName,
          email: data.email,
          university: data.university,
          helpLabel,
        });
        return NextResponse.json({ ok: true, devPreview: true });
      }

      console.error("[apply] Missing RESEND_API_KEY, EMAIL_FROM, or TEAM_INBOX_EMAIL");
      return NextResponse.json(
        { error: "Our application inbox is temporarily unavailable. Please try again shortly." },
        { status: 500 }
      );
    }

    const [teamHtml, applicantHtml] = await Promise.all([
      render(TeamApplicationEmail({ data, helpLabel })),
      render(
        ApplicantConfirmationEmail({
          fullName: data.fullName,
          university: data.university,
        })
      ),
    ]);

    const [teamResult, applicantResult] = await Promise.all([
      emailConfig.resend.emails.send({
        from: `${siteConfig.orgName} <${emailConfig.from}>`,
        to: emailConfig.teamInbox,
        replyTo: data.email,
        subject: `New cohort application: ${data.fullName} (${data.university})`,
        html: teamHtml,
      }),
      emailConfig.resend.emails.send({
        from: `${siteConfig.orgName} <${emailConfig.from}>`,
        to: data.email,
        subject: `We received your ${siteConfig.orgName} application`,
        html: applicantHtml,
      }),
    ]);

    if (teamResult.error) {
      console.error("[apply] Resend team notification error:", teamResult.error);
      return NextResponse.json(
        { error: "We could not deliver your application right now. Please try again." },
        { status: 502 }
      );
    }

    if (applicantResult.error) {
      const isSandboxRestriction =
        applicantResult.error.statusCode === 403 &&
        emailConfig.from.endsWith("@resend.dev");
      if (isSandboxRestriction) {
        console.warn(
          "[apply] Applicant confirmation skipped in Resend sandbox mode (verify a domain at resend.com/domains to enable external recipients)."
        );
      } else {
        console.error("[apply] Resend applicant confirmation error:", applicantResult.error);
        return NextResponse.json(
          { error: "We could not send your confirmation email right now. Please try again." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[apply] Unexpected error:", err);
    return NextResponse.json(
      { error: "Something went wrong while submitting your application. Please try again." },
      { status: 500 }
    );
  }
}
