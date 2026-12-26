import Link from "@/components/ui/link";
import { Spark } from "@/components/ui/wordmark";
import { getServiceMeta } from "@/content/pricing";
import { getCapabilities } from "@/content/capabilities";
import { getDict, getLocale } from "@/lib/i18n";

// Custom app development is deliberately quote-only — never show a fixed price.
export async function AppDevCard() {
  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  const meta = getServiceMeta("appDevelopment", locale);
  const capabilities = getCapabilities(locale);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-ink p-8 text-paper sm:p-12">
      <Spark aria-hidden className="pointer-events-none absolute -top-8 -right-8 size-56 text-paper/[0.05]" />
      <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-display text-xs font-semibold tracking-widest text-brand uppercase">
            {t.appDevCard.eyebrow}
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{meta.name}</h3>
          <p className="mt-3 max-w-md text-paper/70">{meta.tagline}</p>
          <p className="mt-4 max-w-md text-sm text-paper/60">{t.appDevCard.body}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {capabilities.map((c) => (
              <li
                key={c}
                className="rounded-full border border-paper/15 px-3 py-1 text-xs text-paper/70"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:justify-self-end">
          <div className="rounded-2xl bg-paper/5 p-6">
            <p className="font-display text-2xl font-semibold">{t.appDevCard.quoteOnly}</p>
            <p className="mt-1 text-sm text-paper/60">{t.appDevCard.pricedAfter}</p>
            <Link
              href="/start-a-project?service=appDevelopment"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-paper px-6 text-sm font-medium text-ink transition-colors hover:bg-brand hover:text-paper"
            >
              {t.appDevCard.cta}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
