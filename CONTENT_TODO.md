# CONTENT_TODO.md — Campus Root Consultancy

Living tracker for missing facts, assets, legal reviews, and unpublished drafts.
**Policy:** No fake testimonials, student counts, success rates, awards, team members, universities, fees, rankings, or partnerships are published anywhere on the site.

## 1. Brand & Visual Assets
- [x] **Official logo file** — Placed untouched at `public/logo/logo.jpg` and wired into Header, Footer, Hero visual card, and Admin login.
- [ ] **Hero image / campus guidance photo** — Optional real photo for `public/images/hero-guidance.jpg` (landscape, min 1600×1000 px, alt text ready). Currently shows a clearly labelled placeholder panel.
- [ ] **About / Office photo** — Optional real photo of Shastripuram, Agra office or counselling session (with written permission if students appear) for `public/images/about-office.jpg`.
- [ ] **Service / Career guidance imagery** — Optional photos for `/services` and `/career-guidance` if desired.
- [ ] **Favicon / Apple touch icon** — Derive from the official logo once provided.

## 2. About Us & Team (Hidden Until Filled)
- [ ] **Our Story** — Genuine founder/organisation story to enter in Admin → CMS → Settings (`about_story`). Section remains hidden until populated.
- [ ] **Team Members** — Real names, designations, bios, and photos (with permission). Add via Admin CMS; section stays hidden until published records exist.
- [ ] **Office hours & map pin** — Confirm exact counselling hours and Google Maps embed URL / coordinates for Shastripuram, Agra – 282007.

## 3. Courses & Programmes (Verify Before Removing Placeholders)
The 13 core UG/PG programmes plus Diploma, Professional, and Online & Distance Learning categories are structured in the database seed. Before marking any field verified:
- [ ] Verify typical duration, eligibility criteria, admission process, and study modes for:
  - UG: `BA`, `BBA`, `BCA`, `B.Com`, `B.Sc`, `B.Tech`, `B.Ed`
  - PG: `MA`, `MBA`, `MCA`, `M.Com`, `M.Sc`, `M.Tech`
  - Other: Diploma, Professional Courses, Online & Distance Learning
- [ ] **Fees** — Enter institution-specific fees **only** when verified from an official brochure or website, and tick `fees_verified` with the verification date.

## 4. Universities & Colleges Directory & Partner Strip
- [ ] Keep written authorisation / official website links on file for the 16 partner names currently shown in the sliding top marquee strip (`src/lib/constants.ts`), and add official SVG/PNG crests only if permission-cleared.
- [ ] Add verified institutions via Admin → CMS → Institutions.
- [ ] Confirm for each institution: exact official name, city/state, study modes, eligibility summary, official website URL, official admission contact, verified fees (optional), and `last_verified_at`.
- [ ] Mark both `is_verified` and `is_published` only after manual verification.

## 5. Student Corner (6 Unpublished Draft Outlines)
Draft outlines will be seeded as **unpublished** in `blog_posts`. Complete, fact-check, and publish via Admin → CMS → Posts:
- [ ] Best courses after Class 12 Commerce
- [ ] Career options after BBA
- [ ] MBA admission guide
- [ ] How to choose a university
- [ ] Online vs distance education
- [ ] Scholarship guidance
- [ ] Add verified FAQs and current admission updates/scholarship notices.

## 6. Legal & Compliance Review
All policy pages are clearly marked **"Draft – requires legal review"**:
- [ ] Review `/privacy-policy` with a qualified legal advisor (DPDP Act 2023 readiness, parental consent verification workflow, retention period, grievance contact).
- [ ] Review `/terms` with a qualified legal advisor.
- [ ] Review `/disclaimer` (confirm wording around independent guidance and institution admission authority).
- [ ] Decide whether to enable `/refund-policy` (currently hidden & returns 404 unless toggled on in Admin → CMS → Settings).

## 7. Operational Setup & Accounts (Needed Before Go-Live)
- [ ] Create Supabase project and run migrations (`supabase/migrations/*.sql`) + seed (`supabase/seed.sql`).
- [ ] Create initial Admin account in Supabase Auth + matching `profiles` row with `role = 'admin'`.
- [ ] Configure transactional email sender domain & API key (`RESEND_API_KEY`, verified `EMAIL_FROM`).
- [ ] Configure Google Analytics 4 Measurement ID (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) — loads only after consent and never for under-18 users.
- [ ] Verify domain in Google Search Console (`NEXT_PUBLIC_GSC_VERIFICATION`).
- [ ] Configure custom domain + SSL on hosting platform (e.g., Vercel) and verify automated database backups.
- [ ] Confirm social media profile URLs (if any) before adding links to the footer.
- [ ] Collect written consent before adding any student testimonials or photographs in the future.
