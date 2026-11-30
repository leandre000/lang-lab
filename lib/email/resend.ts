import { Resend } from "resend";

export interface EmailConfig {
  resend: Resend;
  from: string;
  teamInbox: string;
}

export function getEmailConfig(): EmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const teamInbox = process.env.TEAM_INBOX_EMAIL;

  if (!apiKey || !from || !teamInbox) {
    return null;
  }

  return {
    resend: new Resend(apiKey),
    from,
    teamInbox,
  };
}
