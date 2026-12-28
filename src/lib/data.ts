import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  COURSE_CATEGORIES,
  STATIC_COURSES,
  type StaticCourse,
} from "@/lib/content";
import type {
  BlogPost,
  FaqItem,
  Institution,
  TeamMember,
} from "@/types/database";

export interface PublicCourseView {
  slug: string;
  categorySlug: string;
  categoryName: string;
  name: string;
  shortCode: string | null;
  overview: string;
  duration: string;
  eligibility: string;
  admissionProcess: string;
  studyModes: string[];
  feesDisplay: string | null;
  feesVerified: boolean;
  feesLastVerifiedAt: string | null;
  isVerified: boolean;
  linkedInstitutions: Pick<Institution, "slug" | "name" | "city" | "state">[];
}

export async function getPublicCourses(): Promise<PublicCourseView[]> {
  const categoryBySlug = new Map(COURSE_CATEGORIES.map((c) => [c.slug, c.name]));

  // Attempt to load verified & published records from Supabase when connected.
  try {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data: categories } = await supabase
        .from("course_categories")
        .select("id, slug, name");

      const { data: rows } = await supabase
        .from("courses")
        .select("*")
        .eq("is_published", true)
        .eq("is_verified", true)
        .order("display_order", { ascending: true });

      if (rows && rows.length > 0 && categories) {
        const catById = new Map(categories.map((c) => [c.id, c]));
        return rows.map((row) => {
          const cat = catById.get(row.category_id);
          return {
            slug: row.slug,
            categorySlug: cat?.slug ?? "ug",
            categoryName: cat?.name ?? "Programme",
            name: row.name,
            shortCode: row.short_code,
            overview: row.overview ?? "",
            duration: row.duration ?? "To be confirmed with institution",
            eligibility: row.eligibility ?? "To be confirmed with institution",
            admissionProcess:
              row.admission_process ??
              "Confirm the official admission process directly with the institution.",
            studyModes: Array.isArray(row.study_modes) ? row.study_modes : [],
            feesDisplay: row.fees_verified ? row.fees_display : null,
            feesVerified: Boolean(row.fees_verified),
            feesLastVerifiedAt: row.fees_last_verified_at,
            isVerified: true,
            linkedInstitutions: [],
          };
        });
      }
    }
  } catch {
    // Fall back to clearly labelled unverified overview shells below.
  }

  return STATIC_COURSES.map((course: StaticCourse) => ({
    slug: course.slug,
    categorySlug: course.categorySlug,
    categoryName: categoryBySlug.get(course.categorySlug) ?? "Programme",
    name: course.name,
    shortCode: course.shortCode,
    overview: course.overview,
    duration: course.duration,
    eligibility: course.eligibility,
    admissionProcess: course.admissionProcess,
    studyModes: course.studyModes,
    feesDisplay: null,
    feesVerified: false,
    feesLastVerifiedAt: null,
    isVerified: false,
    linkedInstitutions: [],
  }));
}

export async function getPublicCourseBySlug(
  slug: string
): Promise<PublicCourseView | null> {
  const courses = await getPublicCourses();
  const base = courses.find((c) => c.slug === slug);
  if (!base) return null;

  try {
    const supabase = await createSupabaseServerClient();
    if (supabase && base.isVerified) {
      const { data: courseRow } = await supabase
        .from("courses")
        .select("id")
        .eq("slug", slug)
        .eq("is_published", true)
        .eq("is_verified", true)
        .maybeSingle();

      if (courseRow) {
        const { data: links } = await supabase
          .from("course_institutions")
          .select("institutions(slug, name, city, state, is_published, is_verified)")
          .eq("course_id", courseRow.id);

        if (links) {
          const linked = links
            .map((item) => {
              const raw = (item as { institutions?: unknown }).institutions;
              const inst = Array.isArray(raw) ? raw[0] : raw;
              return inst as (Institution & { is_published: boolean; is_verified: boolean }) | null;
            })
            .filter(
              (inst): inst is Institution =>
                Boolean(inst && inst.is_published && inst.is_verified)
            )
            .map((inst) => ({
              slug: inst.slug,
              name: inst.name,
              city: inst.city,
              state: inst.state,
            }));

          return { ...base, linkedInstitutions: linked };
        }
      }
    }
  } catch {
    // Keep empty linkedInstitutions safely.
  }

  return base;
}

export interface InstitutionFilters {
  q?: string;
  state?: string;
  mode?: string;
  course?: string;
}

export async function getPublicInstitutions(
  filters: InstitutionFilters = {}
): Promise<Institution[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];

    let query = supabase
      .from("institutions")
      .select("*")
      .eq("is_published", true)
      .eq("is_verified", true)
      .order("name", { ascending: true });

    if (filters.state) {
      query = query.eq("state", filters.state);
    }
    if (filters.mode) {
      query = query.contains("study_modes", [filters.mode]);
    }

    const { data, error } = await query;
    if (error || !data) return [];

    let results = data as Institution[];

    if (filters.q) {
      const needle = filters.q.toLowerCase().trim();
      results = results.filter(
        (inst) =>
          inst.name.toLowerCase().includes(needle) ||
          inst.city.toLowerCase().includes(needle) ||
          inst.state.toLowerCase().includes(needle)
      );
    }

    if (filters.course) {
      const { data: courseRow } = await supabase
        .from("courses")
        .select("id")
        .eq("slug", filters.course)
        .eq("is_published", true)
        .eq("is_verified", true)
        .maybeSingle();

      if (!courseRow) return [];

      const { data: links } = await supabase
        .from("course_institutions")
        .select("institution_id")
        .eq("course_id", courseRow.id);

      const allowedIds = new Set((links ?? []).map((l) => l.institution_id));
      results = results.filter((inst) => allowedIds.has(inst.id));
    }

    return results;
  } catch {
    return [];
  }
}

export async function getPublicInstitutionBySlug(
  slug: string
): Promise<{
  institution: Institution;
  courses: Array<{ slug: string; name: string; short_code: string | null }>;
} | null> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;

    const { data: institution } = await supabase
      .from("institutions")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .eq("is_verified", true)
      .maybeSingle();

    if (!institution) return null;

    const { data: links } = await supabase
      .from("course_institutions")
      .select("courses(slug, name, short_code, is_published, is_verified)")
      .eq("institution_id", institution.id);

    const courses = (links ?? [])
      .map((item) => {
        const raw = (item as { courses?: unknown }).courses;
        const c = Array.isArray(raw) ? raw[0] : raw;
        return c as {
          slug: string;
          name: string;
          short_code: string | null;
          is_published: boolean;
          is_verified: boolean;
        } | null;
      })
      .filter((c): c is NonNullable<typeof c> => Boolean(c && c.is_published && c.is_verified))
      .map(({ slug: s, name, short_code }) => ({ slug: s, name, short_code }));

    return { institution: institution as Institution, courses };
  } catch {
    return null;
  }
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false, nullsFirst: false });

    if (error || !data) return [];
    return data as BlogPost[];
  } catch {
    return [];
  }
}

export async function getPublishedPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;

    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    return (data as BlogPost) ?? null;
  } catch {
    return null;
  }
}

export async function getPublishedFaqs(): Promise<FaqItem[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("faqs")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error || !data) return [];
    return data as FaqItem[];
  } catch {
    return [];
  }
}

export async function getPublishedTeamMembers(): Promise<TeamMember[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("team_members")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error || !data) return [];
    return data as TeamMember[];
  } catch {
    return [];
  }
}
