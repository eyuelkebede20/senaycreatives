import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { CallToAction } from "@/components/sections/cta";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { projects, localizeProject } from "@/content/projects";
import { getDict, getLocale } from "@/lib/i18n";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const raw = projects.find((p) => p.slug === slug);
  if (!raw) return { title: "Project not found" };
  const project = localizeProject(raw, await getLocale());
  return {
    title: project.title,
    description: project.problem,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · SenayCreatives`,
      description: project.problem,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const raw = projects.find((p) => p.slug === slug);
  if (!raw) notFound();

  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  const project = localizeProject(raw, locale);

  const steps = [
    { label: t.projectDetail.problem, body: project.problem },
    { label: t.projectDetail.whatWeDid, body: project.solution },
    { label: t.projectDetail.result, body: project.result },
  ];

  return (
    <main className="flex-1">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />
      <Container className="py-16 sm:py-24">
        <Link href="/projects" className="text-sm font-medium text-brand hover:text-brand-ink">
          {t.projectDetail.allProjects}
        </Link>

        <p className="mt-8 font-display text-xs font-semibold tracking-widest text-brand uppercase">
          {project.client} · {project.year}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-balance sm:text-5xl">
          {project.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-paper-dim px-3 py-1 text-xs font-medium text-ink-soft">
            {project.service}
          </span>
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-paper-dim px-3 py-1 text-xs text-ink-soft">
              {tag}
            </span>
          ))}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-xs font-medium text-brand hover:text-brand-ink"
            >
              {t.projectDetail.visitSite}
            </a>
          )}
        </div>

        {/* Project Cover Image */}
        <div className="mt-10 aspect-[16/7] w-full overflow-hidden rounded-2xl bg-paper-dim">
          {project.cover ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={project.cover} alt={project.title} className="size-full object-cover object-top" />
          ) : (
            <div className="size-full" aria-hidden />
          )}
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          {steps.map((step) => (
            <section key={step.label}>
              <h2 className="font-display text-sm font-semibold tracking-widest text-muted uppercase">
                {step.label}
              </h2>
              <p className="mt-3 text-ink-soft text-pretty">{step.body}</p>
            </section>
          ))}
        </div>
      </Container>

      <CallToAction />
    </main>
  );
}
