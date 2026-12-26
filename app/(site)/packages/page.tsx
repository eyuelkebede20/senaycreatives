import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Section, SectionHeading } from "@/components/ui/section";
import { PricingTabs } from "@/components/sections/pricing-tabs";
import { AppDevCard } from "@/components/sections/app-dev-card";
import { PricingComparison } from "@/components/sections/pricing-comparison";
import { ProcessStrip } from "@/components/sections/process-strip";
import { MaintenanceAddons } from "@/components/sections/maintenance-addons";
import { Faq } from "@/components/sections/faq";
import { CallToAction } from "@/components/sections/cta";
import { ServiceJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/content/pricing";
import { getDict, getLocale } from "@/lib/i18n";

const SERVICES = [
  { name: "Landing page design & development", description: "High-converting one-page sites with custom design, copy, and analytics." },
  { name: "Business website development", description: "Multi-page websites with CMS, blog, SEO, and Amharic/English options." },
  { name: "Full digitalization", description: "Website, domain email, payments (Telebirr/Chapa), brand kit, and training." },
  { name: "Digital marketing", description: "Full-funnel social, content, and ad campaign management with reporting." },
  { name: "Custom app development", description: "Bespoke web apps and automation with AI integration, scoped by quote." },
];

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/packages",
    en: {
      title: "Packages & Pricing",
      description: "Tiered packages for landing pages, websites, full digitalization, and marketing — plus custom app development by quote. ETB pricing, one-time and monthly clearly labelled.",
    },
    am: {
      title: "ጥቅሎች እና ዋጋዎች",
      description: "ለማረፊያ ገጾች፣ ድረ-ገጾች፣ ሙሉ ዲጂታላይዜሽን እና ዲጂታል ማርኬቲንግ የተዘጋጁ ጥቅሎች በኢትዮጵያ ብር፤ ብጁ አፕ ልማት በግምት።",
    },
  });
}

export default async function PackagesPage() {
  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  return (
    <main className="flex-1">
      <ServiceJsonLd services={SERVICES} />
      <FaqJsonLd items={faqs} />
      {/* Header + tiered pricing */}
      <Section className="pb-0">
        <SectionHeading as="h1"
          eyebrow={t.packagesPage.eyebrow}
          title={t.packagesPage.title}
          intro={t.packagesPage.intro}
        />
        <div className="mt-12">
          <PricingTabs locale={locale} />
        </div>
      </Section>

      {/* Quote-only app development */}
      <Section className="pt-12">
        <AppDevCard />
      </Section>

      <PricingComparison />
      <ProcessStrip />
      <MaintenanceAddons />
      <Faq />
      <CallToAction />
    </main>
  );
}
