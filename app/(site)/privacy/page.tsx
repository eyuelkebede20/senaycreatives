import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { contact } from "@/content/contact";
import { getDict } from "@/lib/i18n";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/privacy",
    en: {
      title: "Privacy Policy",
      description: "How SenayCreatives collects, uses, and protects the information you share through this site.",
    },
    am: {
      title: "የግላዊነት ፖሊሲ",
      description: "SenayCreatives በዚህ ድረ-ገጽ የሚያጋሩትን መረጃ እንዴት እንደሚሰበስብ፣ እንደሚጠቀም እና እንደሚጠብቅ።",
    },
  });
}

export default async function PrivacyPage() {
  const t = await getDict();
  const p = t.privacyPage;

  return (
    <main className="flex-1">
      <Container className="max-w-2xl py-16 sm:py-24">
        <h1 className="font-display text-4xl font-semibold">{p.title}</h1>
        <p className="mt-2 text-sm text-muted">
          {p.updatedLabel} {p.updatedDate}
        </p>

        <div className="mt-10 space-y-8 text-ink-soft">
          <section>
            <h2 className="font-display text-xl font-semibold text-ink">{p.collectTitle}</h2>
            <p className="mt-3">{p.collectIntro}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>
                <strong>{p.collectItem1Title}</strong> {p.collectItem1Body}
              </li>
              <li>
                <strong>{p.collectItem2Title}</strong> {p.collectItem2Body}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">{p.useTitle}</h2>
            <p className="mt-3">{p.useBody}</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">{p.storedTitle}</h2>
            <p className="mt-3">{p.storedBody}</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">{p.analyticsTitle}</h2>
            <p className="mt-3">{p.analyticsBody}</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">{p.choicesTitle}</h2>
            <p className="mt-3">
              {p.choicesBefore}{" "}
              <a href={`mailto:${contact.email}`} className="text-brand hover:underline">
                {contact.email}
              </a>{" "}
              {p.choicesAfter}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">{p.contactTitle}</h2>
            <p className="mt-3">
              {p.contactBefore}{" "}
              <a href={`mailto:${contact.email}`} className="text-brand hover:underline">
                {contact.email}
              </a>
              {contact.phone ? (
                <>
                  {" "}
                  {p.contactOr}{" "}
                  <a href={contact.phoneHref} className="text-brand hover:underline">
                    {contact.phone}
                  </a>
                </>
              ) : null}
              . {contact.name}, {t.footer.location}.
            </p>
          </section>
        </div>
      </Container>
    </main>
  );
}
