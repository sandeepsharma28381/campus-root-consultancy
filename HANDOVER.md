# HANDOVER.md — Campus Root Consultancy

Operational guide for running, deploying, backing up, administering, and transferring the **Campus Root Consultancy** website and lead management system.

---

## 1. Local Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment template:
   ```bash
   cp .env.example .env.local
   ```
3. Fill `.env.local` with your Supabase project credentials, transactional email key (`RESEND_API_KEY` + verified `EMAIL_FROM`), `RATE_LIMIT_SALT`, and optional GA4/GSC values.
4. Start development server:
   ```bash
   npm run dev
   ```
5. Quality checks:
   ```bash
   npm run typecheck
   npm run lint
   npm run test:validation
   npm run build
   ```

---

## 2. Database Setup (Supabase PostgreSQL + RLS)

1. Create a Supabase project (select **Mumbai `ap-south-1`** region for India latency and data residency alignment).
2. In **Supabase → SQL Editor**, execute these files **in order**:
   - `supabase/migrations/0001_initial_schema.sql`
   - `supabase/migrations/0002_rls_policies.sql`
   - `supabase/migrations/0003_functions_triggers.sql`
   - `supabase/seed.sql`
3. Verify **Authentication → Providers → Email**: disable **Allow new users to sign up** so no public sign-ups are permitted.
4. Create the **first Admin user**:
   - In **Supabase → Authentication → Users → Add user** (email + strong password, auto-confirm email).
   - Copy the generated user UUID and run in SQL Editor:
     ```sql
     insert into public.profiles (id, full_name, email, role, is_active)
     values ('<USER-UUID>', 'Your Full Name', 'your-email@domain.com', 'admin', true);
     ```

### Running the RLS Isolation Test
Create two temporary Counsellor test accounts (`TEST_COUNSELLOR_A_*`, `TEST_COUNSELLOR_B_*`) in `.env.local`, then run:
```bash
npm run test:rls
```
It asserts that:
- `anon` reads `0` leads.
- Counsellor A reads their own assigned lead (`1` row).
- Counsellor A receives `0` rows when querying Counsellor B's lead.
- Counsellor A cannot update Counsellor B's lead or reassign their own lead.
- Counsellor A reads `0` rows from `data_requests`.
Delete the two test accounts after verification.

---

## 3. Transactional Email & Spam Protection

- Default provider: **Resend** (`src/lib/email/provider.ts`). Swap adapters in that file if moving to Brevo/SMTP/SES.
- Verify your sending domain (SPF, DKIM, DMARC) in Resend before switching `EMAIL_FROM` to your domain address.
- **Safety guarantee:** Every valid enquiry is written to `public.leads` **before** calling Resend. If email delivery fails, the lead is still stored safely with `email_notification_status = 'failed'`, surfaced in `/admin`, and retryable via **Retry Email**.
- Spam protection layers:
  1. Hidden honeypot field (`website`)
  2. Minimum render-to-submit timing check (`ENQUIRY_MIN_SUBMIT_MS`)
  3. PostgreSQL-backed rate limiter (`public.check_rate_limit`)

---

## 4. Using the Admin Dashboard (`/admin`)

- **Roles:**
  - **Admin:** Full access — all leads, counsellor assignment, CSV export, CMS, Reports, User Management, Data Requests, Email Retry.
  - **Counsellor:** Sees and updates **only** assigned leads, follow-ups, admissions, and activity logs (enforced by database Row Level Security, not only UI).
- **Parental Consent Workflow:** Under-18 leads appear with badge **"Parental consent to be verified"**. Verify with the parent/guardian before proceeding and click **Mark Verified** on the lead detail page.
- **CMS:**
  - Courses and Institutions appear publicly **only** when both `is_verified` and `is_published` are enabled.
  - Fees display publicly **only** when `fees_verified = true`.
  - The 6 seeded Student Corner articles remain **unpublished drafts** until completed and published.
  - `/refund-policy` and its footer link remain **hidden (404)** unless enabled in **CMS → Site Settings**.

---

## 5. Deployment, SSL & Backups

### Recommended Hosting (Vercel + Supabase)
1. Push repository to a private GitHub repo owned by Campus Root Consultancy.
2. Import project in **Vercel**, add all environment variables from `.env.example` (never expose `SUPABASE_SERVICE_ROLE_KEY` as `NEXT_PUBLIC_*`).
3. Add your custom domain in Vercel and point DNS (`A` / `CNAME` records). Vercel provisions and renews **SSL/TLS automatically**.
4. Update `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com` and redeploy.
5. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

### Backups
- **Database:** Enable Supabase automated daily backups (or schedule a weekly `pg_dump` encrypted backup stored in private cloud storage owned by the consultancy).
- **Code:** Protected GitHub repository with version tags per release.
- **Media:** Back up `/public/logo/` and `/public/images/` alongside the repository.

---

## 6. Legal & Compliance Checklist Before Go-Live
- Complete all remaining items in `CONTENT_TODO.md`.
- Have a qualified legal advisor review `/privacy-policy`, `/terms`, `/disclaimer`, and (if enabled) `/refund-policy`.
- Add your real official logo file to `public/logo/`.
- Test analytics consent banner: confirm GA4 **does not load** before clicking Accept and **never loads** after flagging a visitor as under 18.

---

## 7. Account Transfer Checklist (Ownership Handover)

To transfer full ownership to **Campus Root Consultancy's own accounts**:
1. **Domain Registrar:** Initiate registrar transfer (or update registrant email & 2FA) to the consultancy's official account; verify DNS records and SSL stay active.
2. **GitHub / Source Code:** Transfer repository ownership to the consultancy's GitHub organization/account; confirm branch protection and remove contractor access.
3. **Hosting (Vercel):** Transfer the Vercel project to the consultancy's Vercel team/account; confirm billing and env vars.
4. **Database (Supabase):** Invite the consultancy's email as **Owner** in Supabase Organization → Transfer project to their organization; rotate `SUPABASE_SERVICE_ROLE_KEY` and update hosting env vars; remove contractor access.
5. **Transactional Email (Resend):** Create account under the consultancy's email, verify DNS domain (SPF/DKIM/DMARC), generate a new `RESEND_API_KEY`, update hosting env vars, and delete the old key.
6. **Analytics & Search Console:** Add the consultancy's Google account as Owner/Admin on GA4 and Google Search Console.
7. **Secrets Rotation:** Rotate `RATE_LIMIT_SALT`, temporary staff passwords, and API keys after transfer completes.
