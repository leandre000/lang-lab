# Language Lab Landing Website

A single-page, mission-led landing website for **Language Lab** (`[ORG_NAME]`), an education organisation in Rwanda helping university students learn to argue, use evidence, cite correctly, and defend their own thesis.

## Tech Stack

- **Framework**: Next.js (App Router, TypeScript strict)
- **Styling**: Tailwind CSS v4 with CSS design tokens (`app/globals.css`)
- **UI Primitives**: Restyled Radix/shadcn primitives (`components/ui/`)
- **Animation**: Motion (`motion/react`) + Lenis smooth scrolling (disabled under `prefers-reduced-motion`)
- **Forms & Validation**: `react-hook-form` + `zod` (shared schemas in `lib/validators/`)
- **Transactional Email**: Resend + React Email (`app/api/apply/route.ts` & `app/api/contact/route.ts`)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your environment variables:
   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

   > **Note on local development**: When `RESEND_API_KEY`, `EMAIL_FROM`, or `TEAM_INBOX_EMAIL` are not set in `development` mode, `/api/apply` and `/api/contact` log submissions to the server console and return a preview success response so you can test the full form flow locally.

## Environment Variables

| Variable | Description | Required |
| --- | --- | --- |
| `RESEND_API_KEY` | Your Resend API key (`re_...`) | Yes (prod) |
| `EMAIL_FROM` | Verified sender email (e.g., `hello@languagelab.rw`) | Yes (prod) |
| `TEAM_INBOX_EMAIL` | Team inbox receiving applications & partner inquiries | Yes (prod) |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g., `https://languagelab.rw`) | Yes |

## Editing Content

All copy, links, the organisation name (`orgName`), trust line, team members/roles, and FAQ items live in a single typed file:

- [`lib/config.ts`](lib/config.ts)

Update `siteConfig.orgName` or any section field there without touching UI components.

## Verifying Your Sending Domain in Resend

1. Sign in to [Resend](https://resend.com) and go to **Domains → Add Domain**.
2. Add your sending domain (e.g. `languagelab.rw`).
3. Add the provided **SPF** (`TXT`) and **DKIM** (`TXT`/`CNAME`) DNS records in your domain registrar or Cloudflare/Vercel DNS.
4. Once verified, set `EMAIL_FROM` to an address on that domain (e.g. `hello@languagelab.rw`).

### Optional Upgrade: Appending Submissions to Google Sheets

To also log applications to a Google Sheet, add a Google Service Account (`GOOGLE_SHEETS_CLIENT_EMAIL`, `GOOGLE_SHEETS_PRIVATE_KEY`, `GOOGLE_SHEET_ID`) and append a row inside `app/api/apply/route.ts` right after Zod validation succeeds (using `googleapis` or a lightweight signed JWT `fetch` to the Google Sheets v4 `spreadsheets.values.append` endpoint).

## Deploying to Vercel

1. Push this repository to GitHub (`https://github.com/leandre000/lang-lab`).
2. In [Vercel](https://vercel.com), click **Add New → Project** and import the repository.
3. Add the four environment variables from `.env.example` under **Settings → Environment Variables**.
4. Click **Deploy**.
5. Attach your custom domain under **Settings → Domains** and update `NEXT_PUBLIC_SITE_URL` to match.
