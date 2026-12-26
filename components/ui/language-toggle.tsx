"use client";

import { useTransition } from "react";
import { setLocale } from "@/app/actions/locale";
import { locales, localeNames, type Locale } from "@/content/i18n";
import { localePath, stripLocale } from "@/lib/locale-path";
import { cn } from "@/lib/utils";

/** EN / አማ switch. Saves the choice, then loads the same page at its address in that language. */
export function LanguageToggle({ current }: { current: Locale }) {
  const [pending, startTransition] = useTransition();

  function pick(l: Locale) {
    if (l === current) return;
    startTransition(async () => {
      await setLocale(l);
      const { pathname, search, hash } = window.location;
      window.location.assign(localePath(stripLocale(pathname), l) + search + hash);
    });
  }

  return (
    <div className="inline-flex items-center rounded-full border border-line p-0.5 text-xs" role="group" aria-label="Language">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => pick(l)}
          disabled={pending}
          aria-pressed={l === current}
          className={cn(
            "rounded-full px-2 py-1 font-medium transition-colors disabled:opacity-60",
            l === current ? "bg-ink text-paper" : "text-ink-soft hover:text-ink",
          )}
        >
          {localeNames[l]}
        </button>
      ))}
    </div>
  );
}
