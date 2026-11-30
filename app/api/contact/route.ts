import { render } from "@react-email/render";
import { NextResponse } from "next/server";
import { PartnerAcknowledgementEmail } from "@/components/emails/partner-acknowledgement";
import { TeamPartnerContactEmail } from "@/components/emails/team-partner-contact";
import { siteConfig } from "@/lib/config";
import { checkRateLimit, getClientIp } from "@/lib/email/rate-limit";
import { getEmailConfig } from "@/lib/email/resend";
import { contactSchema } from "@/lib/validators/contact";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many messages sent recently. Please wait a few minutes and try again." },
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

    if ("website" in body && typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const parsed = contactSchema.safeParse(body);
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
    const emailConfig = getEmailConfig();
    if (!emailConfig) {
      if (process.env.NODE_ENV === "development") {
        console.info("[contact] Development preview (Resend env vars not set):", {
          name: data.name,
          organisation: data.organisation,
          email: data.email,
        });
        return NextResponse.json({ ok: true, devPreview: true });
      }

      console.error("[contact] Missing RESEND_API_KEY, EMAIL_FROM, or TEAM_INBOX_EMAIL");
      return NextResponse.json(
        { error: "Our contact inbox is temporarily unavailable. Please email us directly." },
        { status: 500 }
      );
    }

    const [teamHtml, ackHtml] = await Promise.all([
      render(TeamPartnerContactEmail({ data })),
      render(
        PartnerAcknowledgementEmail({
          name: data.name,
          organisation: data.organisation,
        })
      ),
    ]);

    const [teamResult, ackResult] = await Promise.all([
      emailConfig.resend.emails.send({
        from: `${siteConfig.orgName} <${emailConfig.from}>`,
        to: emailConfig.teamInbox,
        replyTo: data.email,
        subject: `Partner inquiry: ${data.name} (${data.organisation})`,
        html: teamHtml,
      }),
      emailConfig.resend.emails.send({
        from: `${siteConfig.orgName} <${emailConfig.from}>`,
        to: data.email,
        subject: `Thank you for contacting ${siteConfig.orgName}`,
        html: ackHtml,
      }),
    ]);

    if (teamResult.error) {
      console.error("[contact] Resend team notification error:", teamResult.error);
      return NextResponse.json(
        { error: "We could not deliver your message right now. Please try again." },
        { status: 502 }
      );
    }

    if (ackResult.error) {
      const isSandboxRestriction =
        ackResult.error.statusCode === 403 &&
        emailConfig.from.endsWith("@resend.dev");
      if (isSandboxRestriction) {
        console.warn(
          "[contact] Partner acknowledgement skipped in Resend sandbox mode (verify a domain at resend.com/domains to enable external recipients)."
        );
      } else {
        console.error("[contact] Resend acknowledgement error:", ackResult.error);
        return NextResponse.json(
          { error: "We could not deliver your message right now. Please try again." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Something went wrong while sending your message. Please try again." },
      { status: 500 }
    );
  }
}
