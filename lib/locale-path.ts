import type { Locale } from "@/content/i18n";

// The URL decides the language: English at /…, Amharic at /am/….
export const LOCALE_HEADER = "x-sc-locale";

const PUBLIC_PATH = /^\/(?:$|(?:packages|projects|partners|team|blog|careers|start-a-project|privacy|services)(?:\/|$))/;

/** Public marketing paths are the only ones that have an Amharic address. */
export function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATH.test(pathname);
}

/** `/packages` → `/am/packages` for Amharic. Other links are returned unchanged. */
export function localePath(href: string, locale: Locale): string {
  if (locale !== "am" || !href.startsWith("/")) return href;
  const end = href.search(/[?#]/);
  const pathname = end === -1 ? href : href.slice(0, end);
  if (!isPublicPath(pathname)) return href;
  return `/am${pathname === "/" ? "" : pathname}${end === -1 ? "" : href.slice(end)}`;
}

/** `/am/packages` → `/packages`. */
export function stripLocale(pathname: string): string {
  return pathname === "/am" || pathname.startsWith("/am/") ? pathname.slice(3) || "/" : pathname;
}
