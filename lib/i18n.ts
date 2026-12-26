import "server-only";
import { cookies, headers } from "next/headers";
import { LOCALE_HEADER } from "@/lib/locale-path";
import { dict, defaultLocale, locales, type Locale } from "@/content/i18n";

export const LOCALE_COOKIE = "sc_locale";

/** Detect browser preferred locale from Accept-Language header when no cookie is set. */
function detectFromHeader(acceptLanguage: string | null): Locale | null {
  if (!acceptLanguage) return null;
  for (const part of acceptLanguage.split(",")) {
    const lang = part.trim().split(";")[0]?.toLowerCase() ?? "";
    if (lang === "am" || lang.startsWith("am-")) return "am";
    if (lang === "en" || lang.startsWith("en-")) return "en";
  }
  return null;
}

/** Current UI locale from cookie, falling back to browser Accept-Language, then English. */
export async function getLocale(): Promise<Locale> {
  // Public pages: the proxy sets this from the URL (/am/… or not).
  const fromUrl = (await headers()).get(LOCALE_HEADER);
  if (fromUrl === "am" || fromUrl === "en") return fromUrl;
  const v = (await cookies()).get(LOCALE_COOKIE)?.value;
  if ((locales as readonly string[]).includes(v ?? "")) return v as Locale;
  const headerLang = detectFromHeader((await headers()).get("accept-language"));
  return headerLang ?? defaultLocale;
}

/** The translation dictionary for the current locale. */
export async function getDict() {
  return dict[await getLocale()];
}
