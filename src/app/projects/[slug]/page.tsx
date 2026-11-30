import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectImage } from "@/components/project-image";
import { profile, projects, sections } from "@/content/portfolio";
import { getShareMetadata } from "@/lib/site-metadata";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params);
  return {
    title: project.name,
    description: project.summary,
    ...getShareMetadata({
      title: `${project.name} | ${profile.name}`,
      description: project.summary,
      path: `/projects/${project.slug}`,
      type: "article",
    }),
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);

  return (
    <article className="mx-auto max-w-5xl py-8 sm:py-11">
      <Link href={`/#${sections.projects.id}`} className="inline-link">
        <ArrowLeft size={18} aria-hidden="true" /> Volver a proyectos
      </Link>
      <header className="my-5 sm:my-7">
        <h1 className="editorial-heading text-[clamp(3.2rem,9vw,6rem)] wrap-break-word">{project.name}</h1>
        <p className="mt-3 text-lg text-muted sm:text-xl">{project.summary}</p>
      </header>
      <ProjectImage image={project.image} sizes="(min-width: 1120px) 1024px, 92vw" preload />
      <div className="mt-8 grid gap-7 border-t border-rule pt-7 md:grid-cols-[1fr_minmax(12rem,0.36fr)] md:gap-10">
        <div className="space-y-6">
          <section aria-labelledby="overview-title">
            <h2 id="overview-title" className="editorial-heading text-4xl">Contexto</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">{project.overview}</p>
          </section>
          <section aria-labelledby="contribution-title">
            <h2 id="contribution-title" className="editorial-heading text-4xl">Mi aporte</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">{project.contribution}</p>
          </section>
        </div>
        <section aria-labelledby="technologies-title">
          <h2 id="technologies-title" className="editorial-heading text-4xl">Tecnologías</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-sm border border-outline bg-surface px-2.5 py-1 text-sm font-semibold">
                {technology}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
