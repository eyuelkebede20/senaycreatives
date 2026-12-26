import Link from "@/components/ui/link";
import { Section, SectionHeading } from "@/components/ui/section";
import { pricing, services, getServiceMeta, type ServiceKey } from "@/content/pricing";
import { servicePageFor } from "@/content/service-pages";
import { formatETB } from "@/lib/utils";
import { getDict, getLocale } from "@/lib/i18n";

const serviceKeys = Object.keys(services) as ServiceKey[];

export async function ServicesOverview() {
  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  const cards = serviceKeys.map((key) => {
    const meta = getServiceMeta(key, locale);
    if (key === "appDevelopment") {
      return { key, name: meta.name, tagline: meta.tagline, price: t.servicesOverview.quote, note: t.servicesOverview.scoped };
    }
    const from = pricing[key].basic.price;
    return {
      key,
      name: meta.name,
      tagline: meta.tagline,
      price: locale === "am" ? `${formatETB(from)} ${t.servicesOverview.from}` : `${t.servicesOverview.from} ${formatETB(from)}`,
      note: meta.billing === "monthly" ? t.servicesOverview.perMonth : t.servicesOverview.oneTime,
    };
  });

  return (
    <Section className="bg-paper-dim">
      <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} intro={t.services.intro} />
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.key}
            href={servicePageFor(card.key)}
            className="group flex flex-col bg-paper p-6 transition-colors hover:bg-paper-dim"
          >
            <h3 className="font-display text-xl font-semibold">{card.name}</h3>
            <p className="mt-2 flex-1 text-sm text-ink-soft">{card.tagline}</p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-lg font-semibold text-ink">{card.price}</span>
              <span className="text-xs text-muted">{card.note}</span>
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand">
              {t.services.see}
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
