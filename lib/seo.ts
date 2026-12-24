import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OG_ALT, OG_SIZE } from "@/components/seo/og-image";

/**
 * Per-page metadata. Next.js merges metadata shallowly: a page that sets its own
 * `openGraph` drops the root's image and site name, so set the full object here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string | null;
}): Metadata {
  const fullTitle = `${title} · ${site.name}`;
  const images = image ? [{ url: image, alt: title }] : [{ url: "/opengraph-image", alt: OG_ALT, ...OG_SIZE }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: site.name, locale: "en_US", title: fullTitle, description, url: path, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
