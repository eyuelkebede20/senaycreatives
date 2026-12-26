import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { CallToAction } from "@/components/sections/cta";
import { SocialLinks } from "@/components/ui/social-icons";
import { coreTeam, extendedTeam, localizeMember, type Member } from "@/content/team";
import { getDict, getLocale } from "@/lib/i18n";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/team",
    en: {
      title: "Team",
      description: "The people who design, build, and grow your project at SenayCreatives — a senior team in Addis Ababa.",
    },
    am: {
      title: "ቡድናችን",
      description: "በአዲስ አበባ ፕሮጀክትዎን የሚነድፉ፣ የሚገነቡ እና የሚያሳድጉ ሰዎች።",
    },
  });
}

export default async function TeamPage() {
  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  return (
    <main className="flex-1">
      <Section className="pb-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading as="h1"
            eyebrow={t.teamPage.eyebrow}
            title={t.teamPage.title}
            intro={t.teamPage.intro}
          />
          <Button href="/careers" variant="outline">
            {t.teamPage.hiringBtn}
          </Button>
        </div>

        {/* Core team — featured cards */}
        <div className="mt-16 grid gap-12 sm:grid-cols-2 md:grid-cols-3">
          {coreTeam.map((member) => (
            <MemberCard key={member.name} member={localizeMember(member, locale)} featured />
          ))}
        </div>
      </Section>

      {/* Extended team — compact, maps over a (potentially long) array */}
      {extendedTeam.length > 0 && (
        <Section className="pt-16">
          <SectionHeading eyebrow={t.teamPage.widerEyebrow} title={t.teamPage.widerTitle} />
          <div className="mt-12 grid gap-10 sm:grid-cols-2 md:grid-cols-3">
            {extendedTeam.map((member) => (
              <MemberCard key={member.name} member={localizeMember(member, locale)} />
            ))}
          </div>
        </Section>
      )}

      <CallToAction />
    </main>
  );
}

function MemberCard({ member, featured }: { member: Member; featured?: boolean }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Avatar member={member} featured={featured} />
      <h2 className={`mt-5 font-display font-semibold ${featured ? "text-xl" : "text-lg"}`}>
        {member.link ? (
          <a href={member.link} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand">
            {member.name}
          </a>
        ) : (
          member.name
        )}
      </h2>
      <p className="mt-1 text-sm font-medium text-brand">{member.role}</p>
      {member.bio && <p className="mt-3 text-sm text-ink-soft max-w-sm">{member.bio}</p>}
      <SocialLinks socials={member.socials} className="mt-4 justify-center" />
    </div>
  );
}

function Avatar({ member, featured }: { member: Member; featured?: boolean }) {
  const showPhoto = member.photo && !member.placeholder;
  const wrapper = `grid place-items-center overflow-hidden rounded-full bg-paper-dim shrink-0 ${
    featured ? "size-40" : "size-32"
  }`;

  if (showPhoto) {
    return (
      <div className={wrapper}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={member.photo} alt={member.name} className="size-full object-cover" />
      </div>
    );
  }
  return (
    <div className={wrapper}>
      <PersonIcon />
    </div>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-14 text-line" fill="currentColor">
      <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-5 0-9 2.5-9 6v2h18v-2c0-3.5-4-6-9-6Z" />
    </svg>
  );
}
