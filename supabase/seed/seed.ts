/**
 * Seed script for RCIL demo data & first admin account.
 * Run with: npx tsx supabase/seed/seed.ts
 * Requires NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_EMAIL, ADMIN_PASSWORD in .env.local
 */
import { createClient } from "@supabase/supabase-js";
import * as fs from "node:fs";
import * as path from "node:path";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
    }
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const adminEmail = process.env.ADMIN_EMAIL ?? "admin@rcil.rw";
const adminPassword = process.env.ADMIN_PASSWORD ?? "RcilAdmin2026!";

if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function ensureUser(email: string, password: string, fullName: string, role: string) {
  const { data: listData } = await supabase.auth.admin.listUsers();
  const existing = listData?.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
  if (existing) {
    await supabase
      .from("profiles")
      .upsert({ id: existing.id, email: email.toLowerCase(), full_name: fullName, role });
    return existing.id;
  }

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName, role },
  });
  if (error || !data.user) {
    throw new Error(`Failed creating user ${email}: ${error?.message}`);
  }
  await supabase
    .from("profiles")
    .upsert({ id: data.user.id, email: email.toLowerCase(), full_name: fullName, role });
  return data.user.id;
}

async function main() {
  console.log("Seeding RCIL demo database...");

  const adminId = await ensureUser(adminEmail, adminPassword, "RCIL Admin", "admin");
  const companionId = await ensureUser(
    "companion@rcil.rw",
    "RcilDemo2026!",
    "Bienvenue N.",
    "companion"
  );
  const studentId = await ensureUser(
    "student@rcil.rw",
    "RcilDemo2026!",
    "Aline Uwase",
    "student"
  );
  await ensureUser("funder@rcil.rw", "RcilDemo2026!", "Kigali Education Fund", "funder");

  // Update student profile details
  await supabase
    .from("profiles")
    .update({ university: "University of Rwanda", faculty: "Economics", year: "Year 4" })
    .eq("id", studentId);

  // Cohort
  const { data: existingCohorts } = await supabase.from("cohorts").select("id").limit(1);
  let cohortId = existingCohorts?.[0]?.id as string | undefined;

  if (!cohortId) {
    const { data: inserted } = await supabase
      .from("cohorts")
      .insert({
        name: "Cohort 1 — Kigali",
        university: "University of Rwanda",
        faculty: "Economics & Engineering",
        status: "active",
        start_date: "2026-10-15",
      })
      .select("id")
      .single();
    cohortId = inserted?.id;
  }

  // Ambassadors to Ripple (4 published cohort_members)
  const { count: memberCount } = await supabase
    .from("cohort_members")
    .select("*", { count: "exact", head: true });

  if ((memberCount ?? 0) === 0 && cohortId) {
    await supabase.from("cohort_members").insert([
      {
        cohort_id: cohortId,
        profile_id: studentId,
        display_name: "Aline Uwase",
        faculty: "Economics",
        university: "University of Rwanda",
        quote: "Studying how smallholder irrigation cooperatives hold together across dry seasons.",
        published: true,
      },
      {
        cohort_id: cohortId,
        display_name: "Eric Habimana",
        faculty: "Civil Engineering",
        university: "University of Rwanda",
        quote: "Testing rural road drainage durability using district maintenance records.",
        published: true,
      },
      {
        cohort_id: cohortId,
        display_name: "Claudine Mukamana",
        faculty: "Public Health",
        university: "University of Rwanda",
        quote: "Comparing community health worker reporting workflows across three districts.",
        published: true,
      },
      {
        cohort_id: cohortId,
        display_name: "Patrick Niyonzima",
        faculty: "Education",
        university: "University of Rwanda",
        quote: "Examining how structured peer reading groups shape secondary school writing.",
        published: true,
      },
    ]);
  }

  // Sessions
  if (cohortId) {
    const { count: sessionCount } = await supabase
      .from("sessions")
      .select("*", { count: "exact", head: true });
    if ((sessionCount ?? 0) === 0) {
      const nextWeek = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
      const nextRemote = new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString();
      await supabase.from("sessions").insert([
        {
          cohort_id: cohortId,
          companion_id: companionId,
          starts_at: nextWeek,
          mode: "in_person",
          location_or_link: "UR Nyarugenge Campus, Room B14",
          notes: "Claim-to-evidence alignment check for Chapter 2.",
        },
        {
          cohort_id: cohortId,
          companion_id: companionId,
          starts_at: nextRemote,
          mode: "remote",
          location_or_link: "https://meet.google.com/rcil-cohort-1",
          notes: "Citation accuracy and source comparison workshop.",
        },
      ]);
    }
  }

  // News posts (3 published)
  const { count: postCount } = await supabase
    .from("posts")
    .select("*", { count: "exact", head: true });
  if ((postCount ?? 0) === 0) {
    await supabase.from("posts").insert([
      {
        title: "Welcoming our first cohort of university companions in Kigali",
        slug: "welcoming-first-cohort-companions-kigali",
        summary:
          "Trained fellows begin twice-weekly research companionship sessions alongside final-year students.",
        body: "Our first cohort of companions has started meeting with university students twice a week to strengthen how claims, evidence, and reasoning are built from the ground up.",
        published: true,
        published_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        title: "Launching the Companion AI second-reader workspace",
        slug: "launching-companion-ai-second-reader",
        summary:
          "Students can now upload a draft section to receive structured argument flags and counter-questions.",
        body: "Designed to challenge thinking rather than replace it, the Companion AI highlights unsupported claims and prompts students to defend their reasoning with data.",
        published: true,
        published_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        title: "Preparing Travel to Transform fieldwork protocols",
        slug: "preparing-travel-to-transform-fieldwork",
        summary:
          "Field verification standards ensure every dataset collected by students can be trusted by decision makers.",
        body: "Before any field observation leaves a district, companions and student researchers cross-check collection logs and source definitions together.",
        published: true,
        published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ]);
  }

  // Demo applications across types
  const { count: appCount } = await supabase
    .from("applications")
    .select("*", { count: "exact", head: true });
  if ((appCount ?? 0) === 0) {
    await supabase.from("applications").insert([
      {
        type: "student",
        applicant_id: studentId,
        applicant_email: "student@rcil.rw",
        status: "accepted",
        assigned_to: adminId,
        payload: {
          fullName: "Aline Uwase",
          email: "student@rcil.rw",
          phone: "+250 788 111 222",
          university: "University of Rwanda",
          faculty: "Economics",
          yearOfStudy: "Year 4",
          thesisTopic: "Smallholder irrigation cooperative resilience in Eastern Province.",
          helpWith: "building-an-argument",
          consent: true,
        },
      },
      {
        type: "companion",
        applicant_email: "eric.fellow@example.org",
        status: "in_review",
        payload: {
          fullName: "Eric Mugisha",
          email: "eric.fellow@example.org",
          phone: "+250 788 333 444",
          organisation: "University of Rwanda",
          field: "Development Economics",
          motivation: "Helping final-year students move from summary to rigorous argument.",
          availability: "Tuesday & Thursday afternoons",
          consent: true,
        },
      },
      {
        type: "university",
        applicant_email: "dean.research@example.ac.rw",
        status: "new",
        payload: {
          institution: "Kigali Institute of Science",
          contactPerson: "Dr. Diane Mukasine",
          role: "Dean of Research",
          email: "dean.research@example.ac.rw",
          phone: "+250 788 555 666",
          faculties: "Engineering, Public Policy",
          message: "Interested in piloting companions for 40 final-year students.",
          consent: true,
        },
      },
      {
        type: "pledge",
        applicant_email: "sponsor@example.org",
        status: "new",
        payload: {
          fundTarget: "laptop",
          name: "Grace Kamanzi",
          email: "sponsor@example.org",
          amount: 450,
          currency: "USD",
          message: "Supporting one student laptop for Cohort 1.",
        },
      },
    ]);
  }

  console.log("RCIL seed complete! Admin:", adminEmail);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
