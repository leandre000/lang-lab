import { render } from "@react-email/render";
import type { ReactElement } from "react";
import { siteConfig } from "@/lib/config";
import { getEmailConfig } from "./resend";

export interface SendEmailOptions {
  to: string;
  subject: string;
  react: ReactElement;
  replyTo?: string;
  isExternalRecipient?: boolean;
}

export async function sendBrandedEmail(
  options: SendEmailOptions
): Promise<{ ok: boolean; error?: string; skippedSandbox?: boolean }> {
  const emailConfig = getEmailConfig();
  if (!emailConfig) {
    if (process.env.NODE_ENV === "development") {
      console.info("[email] Dev preview (Resend env vars not set):", {
        to: options.to,
        subject: options.subject,
      });
      return { ok: true };
    }
    console.error("[email] Missing RESEND_API_KEY, EMAIL_FROM, or TEAM_INBOX_EMAIL");
    return { ok: false, error: "Email service is not configured." };
  }

  try {
    const html = await render(options.react);
    const { error } = await emailConfig.resend.emails.send({
      from: `${siteConfig.orgShort} <${emailConfig.from}>`,
      to: options.to,
      replyTo: options.replyTo,
      subject: options.subject,
      html,
    });

    if (error) {
      const isSandboxRestriction =
        options.isExternalRecipient &&
        error.statusCode === 403 &&
        emailConfig.from.endsWith("@resend.dev");

      if (isSandboxRestriction) {
        console.warn("[email] External confirmation skipped in Resend sandbox mode.");
        return { ok: true, skippedSandbox: true };
      }

      console.error("[email] Resend error:", error);
      return { ok: false, error: error.message };
    }

    return { ok: true };
  } catch (err) {
    console.error("[email] Unexpected send failure:", err);
    return { ok: false, error: "Failed to send email." };
  }
}
