// content/capabilities.ts — examples of custom (quote-only) work we take on.
// Shown on the App Development block. "Anything we can handle" is the point —
// this is a sample, not a fixed menu.

import type { Locale } from "@/content/i18n";

export const capabilities = [
  "Database management systems",
  "Custom automation",
  "AI integration & automation",
  "Landing websites",
  "Internal tools & dashboards",
  "...and whatever your business needs",
] as const;

export const capabilitiesAm = [
  "የዳታቤዝ አስተዳደር ስርዓቶች",
  "ብጁ አውቶሜሽን",
  "የAI ውህደት እና አውቶሜሽን",
  "ማረፊያ ድረ-ገጾች",
  "ውስጣዊ መሳሪያዎች እና ዳሽቦርዶች",
  "...እና ንግድዎ የሚፈልገው ማንኛውም ነገር",
] as const;

export function getCapabilities(locale: Locale): readonly string[] {
  return locale === "am" ? capabilitiesAm : capabilities;
}
