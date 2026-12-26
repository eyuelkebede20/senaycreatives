import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Section, SectionHeading } from "@/components/ui/section";
import { ProjectCard } from "@/components/sections/project-card";
import { CallToAction } from "@/components/sections/cta";
import { projects, localizeProject } from "@/content/projects";
import { getDict, getLocale } from "@/lib/i18n";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/projects",
    en: {
      title: "Projects",
      description: "Case studies from SenayCreatives — websites, a database management system, and custom automation with AI integration. Problem, solution, result.",
    },
    am: {
      title: "ስራዎቻችን",
      description: "SenayCreatives ለደንበኞቹ የሰራቸው ስራዎች፦ ችግሩ፣ መፍትሄው እና ውጤቱ።",
    },
  });
}

export default async function ProjectsPage() {
  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  return (
    <main className="flex-1">
      <Section className="pb-0">
        <SectionHeading as="h1"
          eyebrow={t.projectsPage.eyebrow}
          title={t.projectsPage.title}
          intro={t.projectsPage.intro}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={localizeProject(project, locale)} labels={t.projectCard} />
          ))}
        </div>
      </Section>
      <CallToAction />
    </main>
  );
}
