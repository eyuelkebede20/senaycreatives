"use client";

import { createContext, useContext } from "react";
import NextLink from "next/link";
import { localePath } from "@/lib/locale-path";
import type { Locale } from "@/content/i18n";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

/** next/link that keeps Amharic visitors (and crawlers) on /am addresses. */
export default function Link({ href, ...props }: React.ComponentProps<typeof NextLink>) {
  const locale = useContext(LocaleContext);
  return <NextLink {...props} href={typeof href === "string" ? localePath(href, locale) : href} />;
}
