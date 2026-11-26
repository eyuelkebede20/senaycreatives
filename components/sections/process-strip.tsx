import { Section, SectionHeading } from "@/components/ui/section";
import { getProcess } from "@/content/pricing";
import { getDict, getLocale } from "@/lib/i18n";

export async function ProcessStrip() {
  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  const items = getProcess(locale);
  return (
    <Section className="bg-paper-dim">
      <SectionHeading eyebrow={t.processStrip.eyebrow} title={t.processStrip.title} />
      <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item, i) => (
          <li key={item.step}>
            <span className="font-display text-sm font-semibold text-brand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 font-display text-lg font-semibold">{item.step}</h3>
            <p className="mt-1 text-sm text-ink-soft">{item.blurb}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
