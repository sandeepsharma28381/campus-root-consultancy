-- =============================================================================
-- Campus Root Consultancy — 0004_grants.sql
-- Explicit table & sequence grants for newer Supabase projects where default
-- public schema grants are restricted. Row Level Security (0002_rls_policies.sql)
-- still strictly enforces who can read or write every row.
-- =============================================================================

grant usage on schema public to anon, authenticated, service_role;

-- Service role (server-side API routes only)
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

-- Public (anon): read-only; RLS further filters to published & verified rows only
grant select on public.site_settings,
  public.course_categories,
  public.courses,
  public.institutions,
  public.course_institutions,
  public.blog_posts,
  public.faqs,
  public.team_members
to anon;

-- Staff (authenticated): RLS further enforces Admin vs Counsellor (assigned leads only)
grant select, insert, update, delete on public.profiles,
  public.site_settings,
  public.course_categories,
  public.courses,
  public.institutions,
  public.course_institutions,
  public.blog_posts,
  public.faqs,
  public.team_members,
  public.leads,
  public.lead_activities,
  public.follow_ups,
  public.admissions,
  public.data_requests
to authenticated;

grant usage, select on sequence public.lead_ref_seq to service_role, authenticated;
