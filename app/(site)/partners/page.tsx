import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Section, SectionHeading } from "@/components/ui/section";
import { CallToAction } from "@/components/sections/cta";
import { partners, publishedTestimonials, localizeTestimonial } from "@/content/partners";
import { getDict, getLocale } from "@/lib/i18n";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/partners",
    en: {
      title: "Partners",
      description: "Organisations SenayCreatives has worked with — including ACHC, Dialogue Ethiopia, and EthioNet Agency.",
    },
    am: {
      title: "አጋሮች",
      description: "ከSenayCreatives ጋር የሰሩ ድርጅቶች።",
    },
  });
}

export default async function PartnersPage() {
  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  return (
    <main className="flex-1">
      <Section className="pb-0">
        <SectionHeading as="h1"
          eyebrow={t.partnersPage.eyebrow}
          title={t.partnersPage.title}
          intro={t.partnersPage.intro}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => {
            const inner = (
              <>
                <span className="font-display text-xl font-semibold">{partner.name}</span>
                {partner.url && (
                  <span className="mt-2 text-sm text-brand">
                    {partner.url.replace(/^https?:\/\//, "")} ↗
                  </span>
                )}
              </>
            );
            const classes =
              "flex h-40 flex-col items-center justify-center rounded-2xl border border-line bg-paper text-center transition-colors hover:border-ink";
            return partner.url ? (
              <a key={partner.name} href={partner.url} target="_blank" rel="noopener noreferrer" className={classes}>
                {inner}
              </a>
            ) : (
              <div key={partner.name} className={classes}>
                {inner}
              </div>
            );
          })}
        </div>
      </Section>

      {publishedTestimonials.length > 0 && (
        <Section>
          <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {publishedTestimonials.map((item) => {
              const localized = localizeTestimonial(item, locale);
              return (
                <figure key={item.quote} className="rounded-2xl border border-line bg-paper-dim p-6">
                  <blockquote className="font-display text-xl leading-snug text-balance">
                    “{localized.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-muted">
                    {localized.author} — {localized.title}
                    {localized.placeholder && (
                      <span className="ml-2 text-[11px] tracking-wide uppercase">{t.testimonials.placeholder}</span>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </Section>
      )}

      <CallToAction />
    </main>
  );
}
