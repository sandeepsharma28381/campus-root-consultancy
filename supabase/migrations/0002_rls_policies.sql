-- =============================================================================
-- Campus Root Consultancy — 0002_rls_policies.sql
-- Strict Row Level Security enforcing:
--   - Public (anon): only published (and verified for courses/institutions) content
--   - Counsellor: ONLY assigned leads and their child records; read-only CMS
--   - Admin: full operational access
-- =============================================================================

-- Helper functions (SECURITY DEFINER with pinned search_path)
create or replace function public.is_active_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_active = true
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and is_active = true
  );
$$;

create or replace function public.can_access_lead(p_lead_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.leads l
    where l.id = p_lead_id
      and (
        public.is_admin()
        or (public.is_active_staff() and l.assigned_to = auth.uid())
      )
  );
$$;

-- Enable RLS on EVERY table
alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.course_categories enable row level security;
alter table public.courses enable row level security;
alter table public.institutions enable row level security;
alter table public.course_institutions enable row level security;
alter table public.blog_posts enable row level security;
alter table public.faqs enable row level security;
alter table public.team_members enable row level security;
alter table public.leads enable row level security;
alter table public.lead_activities enable row level security;
alter table public.follow_ups enable row level security;
alter table public.admissions enable row level security;
alter table public.data_requests enable row level security;
alter table public.rate_limits enable row level security;

-- -----------------------------------------------------------------------------
-- profiles
-- -----------------------------------------------------------------------------
create policy "Users can view own profile"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

create policy "Admins can insert profiles"
  on public.profiles for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update profiles"
  on public.profiles for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete profiles"
  on public.profiles for delete
  to authenticated
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- site_settings
-- -----------------------------------------------------------------------------
create policy "Public can read public site settings"
  on public.site_settings for select
  to anon, authenticated
  using (is_public = true or public.is_admin());

create policy "Admins manage site settings"
  on public.site_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- course_categories
-- -----------------------------------------------------------------------------
create policy "Public can read course categories"
  on public.course_categories for select
  to anon, authenticated
  using (true);

create policy "Admins manage course categories"
  on public.course_categories for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- courses (ONLY published AND verified records visible publicly)
-- -----------------------------------------------------------------------------
create policy "Public reads published verified courses"
  on public.courses for select
  to anon
  using (is_published = true and is_verified = true);

create policy "Staff reads courses"
  on public.courses for select
  to authenticated
  using ((is_published = true and is_verified = true) or public.is_active_staff());

create policy "Admins manage courses"
  on public.courses for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- institutions (ONLY published AND verified records visible publicly)
-- -----------------------------------------------------------------------------
create policy "Public reads published verified institutions"
  on public.institutions for select
  to anon
  using (is_published = true and is_verified = true);

create policy "Staff reads institutions"
  on public.institutions for select
  to authenticated
  using ((is_published = true and is_verified = true) or public.is_active_staff());

create policy "Admins manage institutions"
  on public.institutions for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- course_institutions
-- -----------------------------------------------------------------------------
create policy "Public reads verified course institution links"
  on public.course_institutions for select
  to anon
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id and c.is_published = true and c.is_verified = true
    )
    and exists (
      select 1 from public.institutions i
      where i.id = institution_id and i.is_published = true and i.is_verified = true
    )
  );

create policy "Staff reads course institution links"
  on public.course_institutions for select
  to authenticated
  using (public.is_active_staff());

create policy "Admins manage course institution links"
  on public.course_institutions for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- blog_posts (Student Corner)
-- -----------------------------------------------------------------------------
create policy "Public reads published posts"
  on public.blog_posts for select
  to anon
  using (is_published = true);

create policy "Staff reads posts"
  on public.blog_posts for select
  to authenticated
  using (is_published = true or public.is_active_staff());

create policy "Admins manage posts"
  on public.blog_posts for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- faqs
-- -----------------------------------------------------------------------------
create policy "Public reads published faqs"
  on public.faqs for select
  to anon
  using (is_published = true);

create policy "Staff reads faqs"
  on public.faqs for select
  to authenticated
  using (is_published = true or public.is_active_staff());

create policy "Admins manage faqs"
  on public.faqs for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- team_members
-- -----------------------------------------------------------------------------
create policy "Public reads published team members"
  on public.team_members for select
  to anon
  using (is_published = true);

create policy "Staff reads team members"
  on public.team_members for select
  to authenticated
  using (is_published = true or public.is_active_staff());

create policy "Admins manage team members"
  on public.team_members for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- leads (NO anon access — submissions happen via validated server API route)
-- Counsellors can ONLY see and update leads assigned to them!
-- -----------------------------------------------------------------------------
create policy "Admins full access to leads"
  on public.leads for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Counsellors read own assigned leads"
  on public.leads for select
  to authenticated
  using (public.is_active_staff() and assigned_to = auth.uid());

create policy "Counsellors update own assigned leads"
  on public.leads for update
  to authenticated
  using (public.is_active_staff() and assigned_to = auth.uid())
  with check (public.is_active_staff() and assigned_to = auth.uid());

-- -----------------------------------------------------------------------------
-- lead_activities (append-only for counsellors on own leads)
-- -----------------------------------------------------------------------------
create policy "Admins manage lead activities"
  on public.lead_activities for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Counsellors read activities for own leads"
  on public.lead_activities for select
  to authenticated
  using (public.can_access_lead(lead_id));

create policy "Counsellors insert activities for own leads"
  on public.lead_activities for insert
  to authenticated
  with check (public.can_access_lead(lead_id) and actor_id = auth.uid());

-- -----------------------------------------------------------------------------
-- follow_ups
-- -----------------------------------------------------------------------------
create policy "Admins manage follow ups"
  on public.follow_ups for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Counsellors read follow ups for own leads"
  on public.follow_ups for select
  to authenticated
  using (public.can_access_lead(lead_id));

create policy "Counsellors insert follow ups for own leads"
  on public.follow_ups for insert
  to authenticated
  with check (public.can_access_lead(lead_id));

create policy "Counsellors update follow ups for own leads"
  on public.follow_ups for update
  to authenticated
  using (public.can_access_lead(lead_id))
  with check (public.can_access_lead(lead_id));

-- -----------------------------------------------------------------------------
-- admissions
-- -----------------------------------------------------------------------------
create policy "Admins manage admissions"
  on public.admissions for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Counsellors read admissions for own leads"
  on public.admissions for select
  to authenticated
  using (public.can_access_lead(lead_id));

create policy "Counsellors insert admissions for own leads"
  on public.admissions for insert
  to authenticated
  with check (public.can_access_lead(lead_id));

create policy "Counsellors update admissions for own leads"
  on public.admissions for update
  to authenticated
  using (public.can_access_lead(lead_id))
  with check (public.can_access_lead(lead_id));

-- -----------------------------------------------------------------------------
-- data_requests (Admin only — submitted via server API route)
-- -----------------------------------------------------------------------------
create policy "Admins manage data requests"
  on public.data_requests for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- rate_limits (NO public/authenticated access; RPC uses service_role only)
-- -----------------------------------------------------------------------------
-- Intentionally zero policies for anon/authenticated.
