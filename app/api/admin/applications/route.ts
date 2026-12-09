import { NextResponse } from "next/server";
import { PortalInviteEmail } from "@/components/emails/portal-invite";
import { StatusUpdateEmail } from "@/components/emails/status-update";
import { siteConfig } from "@/lib/config";
import { sendBrandedEmail } from "@/lib/email/send";
import { logAudit, requireAdminApi } from "@/lib/supabase/admin-api";
import { applicationUpdateSchema, inviteToPortalSchema } from "@/lib/validators/admin";

export async function GET(request: Request) {
  const guard = await requireAdminApi();
  if ("error" in guard) return guard.error;

  const { searchParams } = new URL(request.url);
  if (searchParams.get("format") === "csv") {
    const { data: rows } = await guard.admin
      .from("applications")
      .select("id, type, applicant_email, status, payload, created_at")
      .order("created_at", { ascending: false });

    const header = ["id", "type", "email", "status", "created_at", "payload"];
    const lines = [
      header.join(","),
      ...(rows ?? []).map((r) =>
        [
          r.id,
          r.type,
          r.applicant_email,
          r.status,
          r.created_at,
          JSON.stringify(r.payload ?? {}).replace(/"/g, '""'),
        ]
          .map((v) => `"${v}"`)
          .join(",")
      ),
    ];

    return new Response(lines.join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="rcil-applications.csv"',
      },
    });
  }

  const { data } = await guard.admin
    .from("applications")
    .select("*, application_notes(id, body, created_at, profiles(full_name))")
    .order("created_at", { ascending: false });

  return NextResponse.json({ applications: data ?? [] });
}

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if ("error" in guard) return guard.error;

  const body = await request.json().catch(() => null);
  const parsed = applicationUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid data" }, { status: 400 });
  }

  const { applicationId, status, assignedTo, note, sendEmail } = parsed.data;

  const { data: existing } = await guard.admin
    .from("applications")
    .select("id, type, applicant_email, payload, status")
    .eq("id", applicationId)
    .single();

  if (!existing) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  const updates: Record<string, unknown> = {};
  if (status) updates.status = status;
  if (assignedTo !== undefined) updates.assigned_to = assignedTo;

  if (Object.keys(updates).length > 0) {
    await guard.admin.from("applications").update(updates).eq("id", applicationId);
    await logAudit(guard.actorId, "application.update", "applications", applicationId, updates);
  }

  if (note && note.trim().length > 0) {
    await guard.admin.from("application_notes").insert({
      application_id: applicationId,
      author_id: guard.actorId,
      body: note.trim(),
    });
    await logAudit(guard.actorId, "application.note", "applications", applicationId);
  }

  if (sendEmail && status && (status === "accepted" || status === "waitlisted" || status === "rejected")) {
    const payloadObj = (existing.payload ?? {}) as Record<string, unknown>;
    const fullName = String(
      payloadObj.fullName ?? payloadObj.contactPerson ?? payloadObj.name ?? existing.applicant_email
    );
    await sendBrandedEmail({
      to: existing.applicant_email,
      subject: `Update on your ${siteConfig.orgShort} application`,
      react: StatusUpdateEmail({
        fullName,
        status,
        applicationType: existing.type,
      }),
      isExternalRecipient: true,
    });
  }

  return NextResponse.json({ ok: true });
}

export async function POST(request: Request) {
  const guard = await requireAdminApi();
  if ("error" in guard) return guard.error;

  const body = await request.json().catch(() => null);
  const parsed = inviteToPortalSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid invite" }, { status: 400 });
  }

  const { applicationId, email, fullName, role } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  const { data: linkData, error: linkErr } = await guard.admin.auth.admin.generateLink({
    type: "magiclink",
    email: normalizedEmail,
    options: {
      data: { full_name: fullName, role },
      redirectTo: `${siteConfig.siteUrl}/auth/callback?next=/portal`,
    },
  });

  if (linkErr) {
    return NextResponse.json({ error: linkErr.message }, { status: 500 });
  }

  if (linkData.user) {
    await guard.admin.from("profiles").upsert({
      id: linkData.user.id,
      email: normalizedEmail,
      full_name: fullName,
      role,
    });
  }

  if (applicationId) {
    await guard.admin
      .from("applications")
      .update({ status: "accepted", applicant_id: linkData.user?.id ?? null })
      .eq("id", applicationId);
  }

  const signInUrl = linkData.properties?.action_link ?? `${siteConfig.siteUrl}/sign-in`;
  await sendBrandedEmail({
    to: normalizedEmail,
    subject: `Your ${siteConfig.orgShort} Portal invitation`,
    react: PortalInviteEmail({ fullName, role, signInUrl }),
    isExternalRecipient: true,
  });

  await logAudit(guard.actorId, "portal.invite", "profiles", normalizedEmail, { role });
  return NextResponse.json({ ok: true });
}
