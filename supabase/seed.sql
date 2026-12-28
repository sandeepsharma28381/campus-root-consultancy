-- =============================================================================
-- Campus Root Consultancy — seed.sql
-- Zero-fabrication seed:
--   - Course categories (UG, PG, Diploma, Professional, Online & Distance)
--   - 13 named UG/PG programme shells (unverified facts clearly placeholdered,
--     fees left empty and fees_verified = false)
--   - 6 UNPUBLISHED Student Corner draft outlines
--   - Site settings (refund policy OFF, story empty, team hidden)
--   - Institutions table starts STRICTLY EMPTY
--   - Team Members table starts STRICTLY EMPTY
-- =============================================================================

-- Site settings
insert into public.site_settings (key, value, is_public, description)
values
  ('refund_policy_enabled', '{"enabled": false}'::jsonb, true, 'Controls visibility of /refund-policy page and footer link.'),
  ('about_story', '{"text": "", "is_published": false}'::jsonb, true, 'About Us story copy; hidden on public site until populated and published.'),
  ('team_section_enabled', '{"enabled": false}'::jsonb, true, 'Controls visibility of Team section on About Us page.'),
  ('office_hours', '{"text": ""}'::jsonb, true, 'Confirmed counselling office hours (optional).')
on conflict (key) do nothing;

-- Course categories
insert into public.course_categories (slug, name, description, display_order)
values
  ('ug', 'Undergraduate (UG)', 'Bachelor-level degree programmes after Class 12.', 1),
  ('pg', 'Postgraduate (PG)', 'Master-level degree programmes after graduation.', 2),
  ('diploma', 'Diploma Programmes', 'Focused diploma pathways for skill-building and academic progression.', 3),
  ('professional', 'Professional Courses', 'Career-oriented professional qualifications across regulated and applied disciplines.', 4),
  ('online-distance', 'Online & Distance Learning', 'Flexible study pathways designed for working learners and remote students.', 5)
on conflict (slug) do nothing;

-- Core UG & PG course shells (fees_verified = false; no fabricated fees or universities)
-- Note: is_published = false until verified in Admin CMS. The public /courses page
-- renders static programme category & overview shells marked "To be confirmed with institution"
-- whenever the database is not yet connected or populated with verified records.
with cat as (
  select slug, id from public.course_categories
)
insert into public.courses (
  category_id, slug, name, short_code, overview, duration, eligibility,
  admission_process, study_modes, fees_display, fees_verified, is_verified,
  is_published, display_order
)
select
  cat.id, v.slug, v.name, v.short_code, v.overview,
  'To be confirmed with institution',
  'To be confirmed with institution',
  'Explore programme fit → Check eligibility with the chosen institution → Prepare documents → Submit application directly to the institution.',
  array['Regular', 'Online', 'Distance']::text[],
  null,
  false,
  false,
  false,
  v.display_order
from (values
  ('ug', 'ba', 'Bachelor of Arts (BA)', 'BA', 'Foundational undergraduate degree covering humanities, languages, and social sciences. Exact specialisations vary by institution.', 1),
  ('ug', 'bba', 'Bachelor of Business Administration (BBA)', 'BBA', 'Undergraduate management programme introducing business fundamentals, finance, marketing, and organisational studies.', 2),
  ('ug', 'bca', 'Bachelor of Computer Applications (BCA)', 'BCA', 'Undergraduate computing degree focused on programming, databases, web technologies, and software fundamentals.', 3),
  ('ug', 'bcom', 'Bachelor of Commerce (B.Com)', 'B.Com', 'Undergraduate commerce degree covering accounting, taxation, economics, and business law.', 4),
  ('ug', 'bsc', 'Bachelor of Science (B.Sc)', 'B.Sc', 'Undergraduate science programme available across pure and applied science streams depending on the institution.', 5),
  ('ug', 'btech', 'Bachelor of Technology (B.Tech)', 'B.Tech', 'Undergraduate engineering and technology degree across branches offered by recognised institutions.', 6),
  ('ug', 'bed', 'Bachelor of Education (B.Ed)', 'B.Ed', 'Professional undergraduate degree for aspiring teachers. Eligibility and regulatory norms must be confirmed with the institution.', 7),
  ('pg', 'ma', 'Master of Arts (MA)', 'MA', 'Postgraduate degree enabling deeper study in humanities, languages, and social science disciplines.', 1),
  ('pg', 'mba', 'Master of Business Administration (MBA)', 'MBA', 'Postgraduate management degree focused on leadership, strategy, operations, finance, and marketing.', 2),
  ('pg', 'mca', 'Master of Computer Applications (MCA)', 'MCA', 'Postgraduate computing programme focused on advanced software development, systems, and IT management.', 3),
  ('pg', 'mcom', 'Master of Commerce (M.Com)', 'M.Com', 'Postgraduate commerce programme deepening knowledge of accounting, finance, economics, and business analysis.', 4),
  ('pg', 'msc', 'Master of Science (M.Sc)', 'M.Sc', 'Postgraduate science programme offering specialisation in selected scientific disciplines.', 5),
  ('pg', 'mtech', 'Master of Technology (M.Tech)', 'M.Tech', 'Postgraduate engineering programme for advanced technical specialisation and research.', 6)
) as v(cat_slug, slug, name, short_code, overview, display_order)
join cat on cat.slug = v.cat_slug
on conflict (slug) do nothing;

-- 6 UNPUBLISHED Student Corner draft outlines
insert into public.blog_posts (
  slug, title, content_type, excerpt, body_md, outline_notes, is_published
)
values
  (
    'best-courses-after-class-12-commerce',
    'Best courses after Class 12 Commerce',
    'blog',
    'Draft outline comparing undergraduate pathways for Class 12 Commerce students.',
    null,
    E'1. Understanding interests, strengths, and maths/non-maths options\n2. Overview of B.Com, BBA, BA Economics, and professional pathways\n3. Questions to check before selecting an institution\n4. Regular vs online/distance modes\n5. Next steps: speak with a counsellor (no guarantees implied)',
    false
  ),
  (
    'career-options-after-bba',
    'Career options after BBA',
    'blog',
    'Draft outline covering higher-education and entry-level directions after BBA.',
    null,
    E'1. Postgraduate study pathways (e.g., MBA, M.Com, specialised diplomas)\n2. Skill areas commonly explored alongside graduation\n3. Comparing entrance requirements and study modes\n4. How to evaluate long-term academic goals\n5. Disclaimer: outcomes depend on individual effort and employers/institutions',
    false
  ),
  (
    'mba-admission-guide',
    'MBA admission guide',
    'blog',
    'Draft outline explaining the general stages of applying to an MBA programme.',
    null,
    E'1. Typical eligibility factors to verify with each institution\n2. Entrance tests vs merit-based processes (verify per university)\n3. Document checklist template\n4. Evaluating curriculum, mode, accreditation, and verified fee structure\n5. Timeline planning and disclaimer',
    false
  ),
  (
    'how-to-choose-a-university',
    'How to choose a university',
    'blog',
    'Draft outline of practical criteria students and parents should check.',
    null,
    E'1. Verify official recognition and regulatory status directly on government portals\n2. Match course curriculum and study mode with goals\n3. Confirm total verified fees, refund rules, and hidden costs\n4. Review location, support services, and official admission contact\n5. Compare shortlisted institutions calmly before deciding',
    false
  ),
  (
    'online-vs-distance-education',
    'Online vs distance education',
    'blog',
    'Draft outline explaining key differences between online and distance learning.',
    null,
    E'1. How delivery formats typically differ (live/recorded online vs self-paced study material)\n2. Assessment and examination considerations\n3. Checking official programme approval status\n4. Deciding based on schedule, internet access, and learning preference\n5. Disclaimer: confirm exact format directly with the university',
    false
  ),
  (
    'scholarship-guidance',
    'Scholarship guidance',
    'scholarship',
    'Draft outline on researching and preparing for official scholarship applications.',
    null,
    E'1. Where to look for verified government and institutional scholarships\n2. Careful reading of eligibility rules and deadlines\n3. Commonly requested documents checklist\n4. Avoiding scams and unofficial promises\n5. Disclaimer: scholarship decisions rest solely with awarding bodies',
    false
  )
on conflict (slug) do nothing;
