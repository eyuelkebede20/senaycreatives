import type { Metadata } from "next";
import { site } from "@/lib/site";
import { getLocale } from "@/lib/i18n";
import { localePath } from "@/lib/locale-path";
import { OG_ALT, OG_SIZE } from "@/components/seo/og-image";

type Text = { title: string; description: string };

/**
 * Per-page metadata in the current language, with hreflang links between the two
 * addresses. Next.js merges metadata shallowly: a page that sets its own
 * `openGraph` drops the root's image and site name, so set the full object here.
 * Leave out `am` for pages that have no Amharic text.
 */
export async function pageMetadata({
  path,
  en,
  am,
  type = "website",
  image,
}: {
  path: string;
  en: Text;
  am?: Text;
  type?: "website" | "article";
  image?: string | null;
}): Promise<Metadata> {
  const locale = am ? await getLocale() : "en";
  const { title, description } = locale === "am" && am ? am : en;
  // The home title already carries the brand name.
  const fullTitle = path === "/" ? title : `${title} · ${site.name}`;
  const url = localePath(path, locale);
  const images = image ? [{ url: image, alt: title }] : [{ url: "/opengraph-image", alt: OG_ALT, ...OG_SIZE }];
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...(am ? { languages: { en: path, am: localePath(path, "am"), "x-default": path } } : {}),
    },
    openGraph: { type, siteName: site.name, locale: locale === "am" ? "am_ET" : "en_US", title: fullTitle, description, url, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
