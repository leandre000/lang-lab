# RCIL — Research Companionship and Intelligence Lab

**Developing and enriching universities from within.**

One Next.js App Router application with three integrated surfaces:
1. **Public Site** (`/`, `/about`, `/privacy`, `/terms`)
2. **User Portal** (`/portal`, `/portal/ai`, `/portal/sessions`, `/portal/applications`, `/portal/profile`, `/portal/feedback`, `/portal/impact`)
3. **Admin Portal** (`/admin`, `/admin/applications`, `/admin/users`, `/admin/cohorts`, `/admin/content`, `/admin/inbox`, `/admin/ai-usage`, `/admin/settings`, `/admin/audit-log`)

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your credentials.

3. Run database migrations in Supabase:
   - Open your Supabase project → **SQL Editor**
   - Paste and run [`supabase/migrations/0001_rcil_schema.sql`](supabase/migrations/0001_rcil_schema.sql)

4. Seed demo data and create the first admin user:
   ```bash
   npx tsx supabase/seed/seed.ts
   ```
   This uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env.local` and also creates demo student, companion, and funder accounts.

5. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production URL (e.g. `https://rcil.rw`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-only) |
| `ANTHROPIC_API_KEY` | Anthropic API key for `/portal/ai` |
| `ANTHROPIC_MODEL` | Optional model override (default `claude-3-5-sonnet-latest`) |
| `RESEND_API_KEY` | Resend API key |
| `EMAIL_FROM` | Verified sender address in Resend |
| `TEAM_INBOX_EMAIL` | RCIL team inbox receiving submissions |
| `ADMIN_EMAIL` | Email for the initial seeded admin |
| `ADMIN_PASSWORD` | Password for the initial seeded admin |
| `CRON_SECRET` | Secret for `/api/cron/session-reminders` |

## Editing Content

- Exact public copy lives in [`lib/content.ts`](lib/content.ts).
- Org name, contact email, social links, and team members live in [`lib/config.ts`](lib/config.ts).
- News stories and Ambassadors to Ripple cards are editable live from `/admin/content` and `/admin/cohorts`.

## Verifying Resend Domain (SPF/DKIM)

1. In [Resend](https://resend.com), go to **Domains → Add Domain**.
2. Add the provided SPF (`TXT`) and DKIM (`TXT`/`CNAME`) DNS records to your DNS provider.
3. Update `EMAIL_FROM` in Vercel to an address on that domain.

## Deploying to Vercel

1. Import this repository into Vercel (**Add New → Project**).
2. Add all environment variables from `.env.example` under **Settings → Environment Variables**.
3. Deploy and attach your custom domain.
4. In Supabase **Authentication → URL Configuration**, add your production domain and `https://your-domain.com/auth/callback` to **Redirect URLs**.
