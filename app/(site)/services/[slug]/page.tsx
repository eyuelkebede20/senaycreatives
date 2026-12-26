import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { CallToAction } from "@/components/sections/cta";
import { ProjectCard } from "@/components/sections/project-card";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { serviceLabels, servicePages } from "@/content/service-pages";
import { pricing, getServiceMeta, getTierFeatures, type ProductizedServiceKey } from "@/content/pricing";
import { projects, localizeProject } from "@/content/projects";
import { getDict, getLocale } from "@/lib/i18n";
import { localePath } from "@/lib/locale-path";
import { pageMetadata } from "@/lib/seo";
import { formatETB } from "@/lib/utils";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePages.find((p) => p.slug === slug);
  if (!page) return { title: "Service not found" };
  return pageMetadata({ path: `/services/${page.slug}`, en: page.en, am: page.am });
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = servicePages.find((p) => p.slug === slug);
  if (!page) notFound();

  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  const copy = page[locale];
  const labels = serviceLabels[locale];
  const related = projects.filter((p) => page.projects.includes(p.slug));

  return (
    <main className="flex-1">
      <ServiceJsonLd services={[{ name: copy.title, description: copy.description }]} />
      <BreadcrumbJsonLd
        items={[
          { name: "SenayCreatives", path: localePath("/", locale) },
          { name: copy.name, path: localePath(`/services/${page.slug}`, locale) },
        ]}
      />
      <Container className="max-w-3xl py-16 sm:py-24">
        <p className="font-display text-xs font-semibold tracking-widest text-brand uppercase">{labels.eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-balance sm:text-5xl">{copy.title}</h1>
        <p className="mt-6 text-lg text-ink-soft">{copy.intro}</p>
        <Button href="/start-a-project" className="mt-8">
          {t.ctaStart}
        </Button>

        <h2 className="mt-16 font-display text-2xl font-semibold">{labels.included}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
          {copy.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <h2 className="mt-16 font-display text-2xl font-semibold">{labels.prices}</h2>
        {page.pricingKeys.length === 0 && <p className="mt-4 text-ink-soft">{labels.quote}</p>}
        {page.pricingKeys.map((key) => {
          const service = key as ProductizedServiceKey;
          const plan = pricing[service];
          const suffix = plan.billing === "monthly" ? labels.monthly : labels.oneTime;
          return (
            <div key={key} className="mt-6">
              <h3 className="font-display text-lg font-semibold">{getServiceMeta(key, locale).name}</h3>
              <dl className="mt-3 divide-y divide-line rounded-2xl border border-line">
                {(["basic", "premium", "platinum"] as const).map((tier) => (
                  <div key={tier} className="p-4">
                    <dt className="font-medium">
                      {t.pricingTabs.tiers[tier]}: {formatETB(plan[tier].price)}{" "}
                      <span className="text-sm text-muted">{suffix}</span>
                    </dt>
                    <dd className="mt-1 text-sm text-ink-soft">{getTierFeatures(service, tier, locale).join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
        <Link href="/packages" className="mt-4 inline-block text-sm font-medium text-brand hover:text-brand-ink">
          {labels.allPackages}
        </Link>

        {related.length > 0 && (
          <>
            <h2 className="mt-16 font-display text-2xl font-semibold">{labels.work}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((project) => (
                <ProjectCard key={project.slug} project={localizeProject(project, locale)} labels={t.projectCard} />
              ))}
            </div>
          </>
        )}

        <h2 className="mt-16 font-display text-2xl font-semibold">{labels.faq}</h2>
        {copy.faqs.map((faq) => (
          <div key={faq.q} className="mt-6">
            <h3 className="font-medium">{faq.q}</h3>
            <p className="mt-1 text-ink-soft">{faq.a}</p>
          </div>
        ))}
      </Container>
      <CallToAction />
    </main>
  );
}
