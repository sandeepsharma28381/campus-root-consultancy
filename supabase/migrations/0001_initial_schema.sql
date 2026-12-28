-- =============================================================================
-- Campus Root Consultancy — 0001_initial_schema.sql
-- PostgreSQL schema for Supabase (extensible for future student portal,
-- appointments calendar, and partner portal — none built yet).
-- =============================================================================

-- Enable pgcrypto for gen_random_uuid()
create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- Enums
-- -----------------------------------------------------------------------------
create type public.user_role as enum ('admin', 'counsellor');

create type public.lead_status as enum (
  'new',
  'contacted',
  'interested',
  'follow_up',
  'application',
  'admitted',
  'not_interested'
);

create type public.parental_consent_status as enum (
  'not_applicable',
  'pending_verification',
  'verified'
);

create type public.request_type as enum (
  'enquiry',
  'counselling',
  'appointment'
);

create type public.email_status as enum (
  'pending',
  'sent',
  'failed'
);

create type public.application_stage as enum (
  'preparing',
  'submitted',
  'under_review',
  'offer_received',
  'enrolled',
  'rejected',
  'withdrawn'
);

create type public.content_type as enum (
  'blog',
  'update',
  'scholarship'
);

create type public.lead_activity_type as enum (
  'created',
  'status_change',
  'assignment',
  'follow_up',
  'note',
  'admission_update',
  'consent_verification',
  'email_status'
);

create type public.data_request_type as enum (
  'correction',
  'deletion'
);

create type public.data_request_status as enum (
  'received',
  'verifying',
  'completed',
  'declined'
);

-- -----------------------------------------------------------------------------
-- Profiles (extends auth.users — no public sign-up)
-- -----------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role public.user_role not null default 'counsellor',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_profiles_role_active on public.profiles (role, is_active);

-- -----------------------------------------------------------------------------
-- Site settings (feature flags & editable org copy)
-- -----------------------------------------------------------------------------
create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  description text,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id) on delete set null
);

-- -----------------------------------------------------------------------------
-- Course categories & courses
-- -----------------------------------------------------------------------------
create table public.course_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.course_categories(id) on delete restrict,
  slug text not null unique,
  name text not null,
  short_code text,
  overview text,
  duration text,
  eligibility text,
  admission_process text,
  study_modes text[] not null default '{}'::text[],
  fees_display text,
  fees_verified boolean not null default false,
  fees_last_verified_at date,
  is_verified boolean not null default false,
  is_published boolean not null default false,
  display_order integer not null default 0,
  seo_title text,
  seo_description text,
  created_by uuid references public.profiles(id) on delete set null,
  verified_by uuid references public.profiles(id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint chk_course_fees_verified check (
    (fees_verified = false) or (fees_display is not null and btrim(fees_display) <> '')
  )
);

create index idx_courses_category on public.courses (category_id);
create index idx_courses_published_verified on public.courses (is_published, is_verified);

-- -----------------------------------------------------------------------------
-- Institutions (Universities & Colleges — starts empty)
-- -----------------------------------------------------------------------------
create table public.institutions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  state text not null,
  city text not null,
  address text,
  overview text,
  eligibility_summary text,
  study_modes text[] not null default '{}'::text[],
  official_website text,
  admission_contact text,
  fees_display text,
  fees_verified boolean not null default false,
  is_verified boolean not null default false,
  is_published boolean not null default false,
  last_verified_at date,
  -- Extensible slot for future partner portal (unused today)
  partner_ref text,
  seo_title text,
  seo_description text,
  created_by uuid references public.profiles(id) on delete set null,
  verified_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint chk_institution_fees_verified check (
    (fees_verified = false) or (fees_display is not null and btrim(fees_display) <> '')
  )
);

create index idx_institutions_state on public.institutions (state);
create index idx_institutions_published_verified on public.institutions (is_published, is_verified);

-- -----------------------------------------------------------------------------
-- Course <-> Institution mapping
-- -----------------------------------------------------------------------------
create table public.course_institutions (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  institution_id uuid not null references public.institutions(id) on delete cascade,
  duration text,
  eligibility text,
  study_modes text[] not null default '{}'::text[],
  fees_display text,
  fees_verified boolean not null default false,
  last_verified_at date,
  created_at timestamptz not null default now(),
  unique (course_id, institution_id)
);

create index idx_course_institutions_course on public.course_institutions (course_id);
create index idx_course_institutions_institution on public.course_institutions (institution_id);

-- -----------------------------------------------------------------------------
-- Student Corner content (blog, updates, scholarships)
-- -----------------------------------------------------------------------------
create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  content_type public.content_type not null default 'blog',
  excerpt text,
  body_md text,
  outline_notes text,
  author_label text not null default 'Campus Root Consultancy',
  cover_image_url text,
  cover_image_alt text,
  is_published boolean not null default false,
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_blog_posts_published_type on public.blog_posts (is_published, content_type, published_at desc);

-- -----------------------------------------------------------------------------
-- FAQs
-- -----------------------------------------------------------------------------
create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text not null default 'General',
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_faqs_published_order on public.faqs (is_published, display_order);

-- -----------------------------------------------------------------------------
-- Team Members (starts empty; hidden on About page until populated)
-- -----------------------------------------------------------------------------
create table public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role_title text not null,
  bio text,
  photo_url text,
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- Leads (student enquiries)
-- -----------------------------------------------------------------------------
create sequence if not exists public.lead_ref_seq start 1;

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  student_name text not null,
  mobile text not null,
  email text not null,
  state text not null,
  city text not null,
  current_qualification text not null,
  interested_course text not null,
  preferred_study_mode text not null,
  preferred_institution text,
  message text,

  -- Under-18 / parental consent tracking
  is_minor boolean not null default false,
  guardian_name text,
  guardian_mobile text,
  guardian_consent boolean not null default false,
  guardian_consent_at timestamptz,
  parental_consent_status public.parental_consent_status not null default 'not_applicable',
  parental_consent_verified_by uuid references public.profiles(id) on delete set null,
  parental_consent_verified_at timestamptz,

  -- Privacy consent metadata
  privacy_consent boolean not null default false,
  privacy_consent_at timestamptz not null,
  privacy_policy_version text not null default 'draft-v1',

  -- Source & pipeline
  source_page text not null default '/apply',
  source_channel text not null default 'website_form',
  request_type public.request_type not null default 'enquiry',
  preferred_contact_window text,
  status public.lead_status not null default 'new',
  assigned_to uuid references public.profiles(id) on delete set null,
  next_follow_up_at timestamptz,

  -- Email notification audit (failed email NEVER loses the lead)
  email_notification_status public.email_status not null default 'pending',
  email_notification_error text,
  email_sent_at timestamptz,

  -- Extensible slots for future student login / partner portal (not used yet)
  student_user_id uuid,
  partner_ref text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint chk_lead_mobile_in check (mobile ~ '^[6-9][0-9]{9}$'),
  constraint chk_lead_privacy_consent check (privacy_consent = true),
  constraint chk_lead_minor_guardian check (
    (is_minor = false)
    or (
      guardian_name is not null
      and btrim(guardian_name) <> ''
      and guardian_mobile ~ '^[6-9][0-9]{9}$'
      and guardian_consent = true
      and guardian_consent_at is not null
    )
  )
);

create index idx_leads_status on public.leads (status);
create index idx_leads_assigned_to on public.leads (assigned_to);
create index idx_leads_created_at on public.leads (created_at desc);
create index idx_leads_follow_up on public.leads (next_follow_up_at) where next_follow_up_at is not null;
create index idx_leads_parental_status on public.leads (parental_consent_status) where is_minor = true;
create index idx_leads_email_status on public.leads (email_notification_status) where email_notification_status = 'failed';

-- -----------------------------------------------------------------------------
-- Lead Activity History (append-only audit trail)
-- -----------------------------------------------------------------------------
create table public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  activity_type public.lead_activity_type not null,
  summary text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_lead_activities_lead_created on public.lead_activities (lead_id, created_at desc);

-- -----------------------------------------------------------------------------
-- Follow-ups
-- -----------------------------------------------------------------------------
create table public.follow_ups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  created_by uuid references public.profiles(id) on delete set null,
  assigned_to uuid references public.profiles(id) on delete set null,
  scheduled_for timestamptz not null,
  remarks text,
  outcome text,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_follow_ups_lead on public.follow_ups (lead_id);
create index idx_follow_ups_scheduled_open on public.follow_ups (scheduled_for) where completed_at is null;
create index idx_follow_ups_assigned on public.follow_ups (assigned_to) where completed_at is null;

-- -----------------------------------------------------------------------------
-- Admissions Tracking
-- -----------------------------------------------------------------------------
create table public.admissions (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  institution_id uuid references public.institutions(id) on delete set null,
  institution_name_text text not null,
  course_name text not null,
  application_stage public.application_stage not null default 'preparing',
  pending_documents jsonb not null default '[]'::jsonb,
  outcome text,
  outcome_date date,
  notes text,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_admissions_lead on public.admissions (lead_id);
create index idx_admissions_stage on public.admissions (application_stage);

-- -----------------------------------------------------------------------------
-- Data Requests (Correction / Deletion — privacy compliance)
-- -----------------------------------------------------------------------------
create table public.data_requests (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  request_type public.data_request_type not null,
  requester_name text not null,
  requester_email text not null,
  requester_mobile text not null,
  details text not null,
  privacy_consent boolean not null default false,
  status public.data_request_status not null default 'received',
  handled_by uuid references public.profiles(id) on delete set null,
  resolution_notes text,
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  constraint chk_data_request_consent check (privacy_consent = true)
);

create index idx_data_requests_status on public.data_requests (status, created_at desc);

-- -----------------------------------------------------------------------------
-- Persistent Rate Limits (server RPC only)
-- -----------------------------------------------------------------------------
create table public.rate_limits (
  key text not null,
  window_start timestamptz not null,
  count integer not null default 1,
  primary key (key, window_start)
);

create index idx_rate_limits_window on public.rate_limits (window_start);
