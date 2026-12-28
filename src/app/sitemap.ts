import type { MetadataRoute } from "next";
import { getPublicEnv } from "@/lib/env";
import { STATIC_COURSES } from "@/lib/content";
import { getPublicInstitutions, getPublishedPosts } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { siteUrl } = getPublicEnv();
  const now = new Date();

  const staticRoutes = [
    "/",
    "/about",
    "/services",
    "/courses",
    "/universities",
    "/career-guidance",
    "/student-corner",
    "/apply",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/data-request",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "/" ? 1 : 0.7,
  }));

  const courseRoutes = STATIC_COURSES.map((course) => ({
    url: `${siteUrl}/courses/${course.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const [institutions, posts] = await Promise.all([
    getPublicInstitutions(),
    getPublishedPosts(),
  ]);

  const institutionRoutes = institutions.map((inst) => ({
    url: `${siteUrl}/universities/${inst.slug}`,
    lastModified: new Date(inst.updated_at),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const postRoutes = posts.map((post) => ({
    url: `${siteUrl}/student-corner/${post.slug}`,
    lastModified: new Date(post.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...courseRoutes, ...institutionRoutes, ...postRoutes];
}
