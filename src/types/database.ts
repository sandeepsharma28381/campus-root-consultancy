export type UserRole = "admin" | "counsellor";

export type LeadStatus =
  | "new"
  | "contacted"
  | "interested"
  | "follow_up"
  | "application"
  | "admitted"
  | "not_interested";

export type ParentalConsentStatus =
  | "not_applicable"
  | "pending_verification"
  | "verified";

export type RequestType = "enquiry" | "counselling" | "appointment";
export type EmailStatus = "pending" | "sent" | "failed";
export type ApplicationStage =
  | "preparing"
  | "submitted"
  | "under_review"
  | "offer_received"
  | "enrolled"
  | "rejected"
  | "withdrawn";
export type ContentType = "blog" | "update" | "scholarship";
export type LeadActivityType =
  | "created"
  | "status_change"
  | "assignment"
  | "follow_up"
  | "note"
  | "admission_update"
  | "consent_verification"
  | "email_status";
export type DataRequestType = "correction" | "deletion";
export type DataRequestStatus = "received" | "verifying" | "completed" | "declined";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CourseCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  display_order: number;
}

export interface Course {
  id: string;
  category_id: string;
  slug: string;
  name: string;
  short_code: string | null;
  overview: string | null;
  duration: string | null;
  eligibility: string | null;
  admission_process: string | null;
  study_modes: string[];
  fees_display: string | null;
  fees_verified: boolean;
  fees_last_verified_at: string | null;
  is_verified: boolean;
  is_published: boolean;
  display_order: number;
  seo_title: string | null;
  seo_description: string | null;
  verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Institution {
  id: string;
  slug: string;
  name: string;
  state: string;
  city: string;
  address: string | null;
  overview: string | null;
  eligibility_summary: string | null;
  study_modes: string[];
  official_website: string | null;
  admission_contact: string | null;
  fees_display: string | null;
  fees_verified: boolean;
  is_verified: boolean;
  is_published: boolean;
  last_verified_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  content_type: ContentType;
  excerpt: string | null;
  body_md: string | null;
  outline_notes: string | null;
  author_label: string;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  is_published: boolean;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  display_order: number;
  is_published: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role_title: string;
  bio: string | null;
  photo_url: string | null;
  display_order: number;
  is_published: boolean;
}

export interface Lead {
  id: string;
  reference_code: string;
  student_name: string;
  mobile: string;
  email: string;
  state: string;
  city: string;
  current_qualification: string;
  interested_course: string;
  preferred_study_mode: string;
  preferred_institution: string | null;
  message: string | null;
  is_minor: boolean;
  guardian_name: string | null;
  guardian_mobile: string | null;
  guardian_consent: boolean;
  guardian_consent_at: string | null;
  parental_consent_status: ParentalConsentStatus;
  parental_consent_verified_by: string | null;
  parental_consent_verified_at: string | null;
  privacy_consent: boolean;
  privacy_consent_at: string;
  privacy_policy_version: string;
  source_page: string;
  source_channel: string;
  request_type: RequestType;
  preferred_contact_window: string | null;
  status: LeadStatus;
  assigned_to: string | null;
  next_follow_up_at: string | null;
  email_notification_status: EmailStatus;
  email_notification_error: string | null;
  email_sent_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface LeadActivity {
  id: string;
  lead_id: string;
  actor_id: string | null;
  activity_type: LeadActivityType;
  summary: string;
  details: Record<string, unknown>;
  created_at: string;
}

export interface FollowUp {
  id: string;
  lead_id: string;
  created_by: string | null;
  assigned_to: string | null;
  scheduled_for: string;
  remarks: string | null;
  outcome: string | null;
  completed_at: string | null;
  created_at: string;
}

export interface Admission {
  id: string;
  lead_id: string;
  institution_id: string | null;
  institution_name_text: string;
  course_name: string;
  application_stage: ApplicationStage;
  pending_documents: string[];
  outcome: string | null;
  outcome_date: string | null;
  notes: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface DataRequest {
  id: string;
  reference_code: string;
  request_type: DataRequestType;
  requester_name: string;
  requester_email: string;
  requester_mobile: string;
  details: string;
  privacy_consent: boolean;
  status: DataRequestStatus;
  handled_by: string | null;
  resolution_notes: string | null;
  created_at: string;
  resolved_at: string | null;
}
