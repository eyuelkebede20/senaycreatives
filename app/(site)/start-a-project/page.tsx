import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { IntakeForm } from "@/components/sections/intake-form";
import { getDict, getLocale } from "@/lib/i18n";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/start-a-project",
    en: {
      title: "Start a project",
      description: "Tell SenayCreatives what you're trying to do — pick a package or request a custom quote. We'll come back with a plan.",
    },
    am: {
      title: "ፕሮጀክት ይጀምሩ",
      description: "ጥቅል ይምረጡ ወይም ዋጋ ይጠይቁ፤ ስለ ስራዎ ይንገሩን።",
    },
  });
}

export default async function StartAProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; tier?: string }>;
}) {
  const [{ service, tier }, locale, t] = await Promise.all([searchParams, getLocale(), getDict()]);

  return (
    <main className="flex-1">
      <Container className="max-w-2xl py-16 sm:py-24">
        <p className="font-display text-xs font-semibold tracking-widest text-brand uppercase">
          {t.startProjectPage.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-balance sm:text-5xl">
          {t.startProjectPage.title}
        </h1>
        <p className="mt-4 text-lg text-ink-soft">{t.startProjectPage.intro}</p>
        <div className="mt-10">
          <IntakeForm defaultService={service} defaultTier={tier} locale={locale} />
        </div>
      </Container>
    </main>
  );
}
