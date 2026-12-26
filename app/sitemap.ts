import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { projects } from "@/content/projects";
import { servicePages } from "@/content/service-pages";
import { publishedSlugs } from "@/lib/blog";
import { localePath } from "@/lib/locale-path";

// Static routes, services, case studies and published blog posts, in both languages.
// Dynamic so it isn't generated at build (no DB needed then); guarded below too.
export const dynamic = "force-dynamic";

type Entry = MetadataRoute.Sitemap[number];

/** The English and Amharic addresses of one page, linked to each other. */
function bilingual(path: string, extra: Omit<Entry, "url" | "alternates">): Entry[] {
  const url = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`;
  const languages = { en: url(path), am: url(localePath(path, "am")) };
  return [languages.en, languages.am].map((address) => ({ url: address, alternates: { languages }, ...extra }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ["/", "/packages", "/projects", "/partners", "/team", "/blog", "/careers", "/start-a-project", "/privacy"];

  const entries = [
    ...routes.flatMap((path) => bilingual(path, { changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 })),
    ...servicePages.flatMap((s) => bilingual(`/services/${s.slug}`, { changeFrequency: "monthly", priority: 0.8 })),
    ...projects.flatMap((p) => bilingual(`/projects/${p.slug}`, { changeFrequency: "yearly", priority: 0.6 })),
  ];

  // Blog posts — guarded so a DB hiccup can't break the sitemap.
  try {
    for (const { slug, updatedAt } of await publishedSlugs()) {
      // Posts are listed once; a translated post links its Amharic version from the page.
      entries.push({ url: `${SITE_URL}/blog/${slug}`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.6 });
    }
  } catch {
    // DB unavailable — ship the rest of the sitemap.
  }

  return entries;
}
