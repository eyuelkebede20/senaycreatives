import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "@/components/ui/link";
import { Section, SectionHeading } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { ApplicationForm } from "@/components/sections/application-form";
import { roles, localizeRole } from "@/content/roles";
import { getDict, getLocale } from "@/lib/i18n";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/careers",
    en: {
      title: "Hiring Now",
      description: "Open roles at SenayCreatives. Send your CV and portfolio — we're a small, senior team that ships.",
    },
    am: {
      title: "ክፍት የስራ ቦታዎች",
      description: "በSenayCreatives ያሉ ክፍት የስራ ቦታዎች። CV እና ፖርትፎሊዮዎን ይላኩ።",
    },
  });
}

const openRoles = roles.filter((r) => r.open);

export default async function CareersPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const [{ role: requestedRole }, locale, t] = await Promise.all([searchParams, getLocale(), getDict()]);
  return (
    <main className="flex-1">
      <Section className="pb-0">
        <SectionHeading as="h1"
          eyebrow={t.careersPage.eyebrow}
          title={t.careersPage.title}
          intro={t.careersPage.intro}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {openRoles.map((rawRole) => {
            const role = localizeRole(rawRole, locale);
            return (
              <article key={role.slug} className="flex flex-col rounded-2xl border border-line bg-paper p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-xl font-semibold">{role.title}</h2>
                  <span className="rounded-full bg-paper-dim px-2.5 py-0.5 text-xs text-ink-soft">{role.type}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{role.location}</p>
                <p className="mt-3 text-sm text-ink-soft">{role.summary}</p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <RoleList title={t.careersPage.youll} items={role.responsibilities} />
                  <RoleList title={t.careersPage.youHave} items={role.requirements} />
                </div>

                <Link
                  href={`/careers?role=${encodeURIComponent(rawRole.slug)}#apply`}
                  className="mt-6 text-sm font-medium text-brand hover:text-brand-ink"
                >
                  {t.careersPage.applyRole}
                </Link>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="apply">
        <Container className="max-w-2xl px-0">
          <SectionHeading
            eyebrow={t.careersPage.applyEyebrow}
            title={t.careersPage.applyTitle}
            intro={t.careersPage.applyIntro}
          />
          <div className="mt-10">
            <ApplicationForm locale={locale} defaultRoleSlug={requestedRole} />
          </div>
        </Container>
      </Section>
    </main>
  );
}

function RoleList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold tracking-widest text-muted uppercase">{title}</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden className="text-brand">
              ·
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
