-- =============================================================================
-- Campus Root Consultancy — 0003_functions_triggers.sql
-- Triggers for timestamps, reference codes, counsellor guardrails, and
-- persistent rate limiting RPC.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- updated_at trigger helper
-- -----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

create trigger trg_courses_updated_at
  before update on public.courses
  for each row execute function public.handle_updated_at();

create trigger trg_institutions_updated_at
  before update on public.institutions
  for each row execute function public.handle_updated_at();

create trigger trg_blog_posts_updated_at
  before update on public.blog_posts
  for each row execute function public.handle_updated_at();

create trigger trg_faqs_updated_at
  before update on public.faqs
  for each row execute function public.handle_updated_at();

create trigger trg_team_members_updated_at
  before update on public.team_members
  for each row execute function public.handle_updated_at();

create trigger trg_leads_updated_at
  before update on public.leads
  for each row execute function public.handle_updated_at();

create trigger trg_admissions_updated_at
  before update on public.admissions
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- Auto-generate human-readable lead reference code if blank (e.g. CRC-2026-0001)
-- -----------------------------------------------------------------------------
create or replace function public.generate_lead_reference_code()
returns trigger
language plpgsql
as $$
declare
  seq_num bigint;
begin
  if new.reference_code is null or btrim(new.reference_code) = '' then
    seq_num := nextval('public.lead_ref_seq');
    new.reference_code := 'CRC-' || to_char(now(), 'YYYY') || '-' || lpad(seq_num::text, 4, '0');
  end if;
  return new;
end;
$$;

create trigger trg_leads_reference_code
  before insert on public.leads
  for each row execute function public.generate_lead_reference_code();

-- -----------------------------------------------------------------------------
-- Enforce minor parental consent status on insert
-- -----------------------------------------------------------------------------
create or replace function public.enforce_lead_minor_status()
returns trigger
language plpgsql
as $$
begin
  if new.is_minor then
    new.parental_consent_status := coalesce(new.parental_consent_status, 'pending_verification');
    if new.parental_consent_status = 'not_applicable' then
      new.parental_consent_status := 'pending_verification';
    end if;
  else
    new.parental_consent_status := 'not_applicable';
    new.guardian_name := null;
    new.guardian_mobile := null;
    new.guardian_consent := false;
    new.guardian_consent_at := null;
  end if;
  return new;
end;
$$;

create trigger trg_leads_minor_status
  before insert on public.leads
  for each row execute function public.enforce_lead_minor_status();

-- -----------------------------------------------------------------------------
-- Prevent counsellors from reassigning leads or altering consent audit fields
-- -----------------------------------------------------------------------------
create or replace function public.guard_lead_counsellor_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Service role / SQL editor (auth.uid() is null) and admins may update all fields
  if auth.uid() is null or public.is_admin() then
    return new;
  end if;

  if new.assigned_to is distinct from old.assigned_to then
    raise exception 'Only admins can reassign leads';
  end if;

  if new.privacy_consent is distinct from old.privacy_consent
     or new.privacy_consent_at is distinct from old.privacy_consent_at
     or new.reference_code is distinct from old.reference_code
     or new.email_notification_status is distinct from old.email_notification_status
     or new.is_minor is distinct from old.is_minor then
    raise exception 'Counsellors cannot alter audit or consent metadata';
  end if;

  return new;
end;
$$;

create trigger trg_leads_guard_counsellor_update
  before update on public.leads
  for each row execute function public.guard_lead_counsellor_update();

-- -----------------------------------------------------------------------------
-- Persistent rate limiting RPC (callable by service_role only)
-- -----------------------------------------------------------------------------
create or replace function public.check_rate_limit(
  p_key text,
  p_max_requests integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_bucket timestamptz;
  v_count integer;
begin
  v_bucket := to_timestamp(
    floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds
  );

  insert into public.rate_limits (key, window_start, count)
  values (p_key, v_bucket, 1)
  on conflict (key, window_start)
  do update set count = public.rate_limits.count + 1
  returning count into v_count;

  -- Opportunistic cleanup of old windows (> 24 hours)
  delete from public.rate_limits
  where window_start < now() - interval '24 hours';

  return v_count <= p_max_requests;
end;
$$;

revoke all on function public.check_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.check_rate_limit(text, integer, integer) to service_role;
