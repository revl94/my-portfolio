import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { projects, sections } from "@/content/portfolio";
import { ProjectImage } from "./project-image";

export function FeaturedProjects() {
  const t = useTranslations("Home");
  const cases = useTranslations("Projects");

  return (
    <section id={sections.projects.id} aria-labelledby="projects-title" className="py-6 sm:py-8">
      <h2 id="projects-title" className="editorial-heading text-[clamp(2.75rem,5vw,4rem)]">
        {t("featuredProjects")}
      </h2>
      <div className="mt-5 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
        {projects.map((project) => (
          <article key={project.slug} className="flex flex-col items-start">
            <div className="w-full">
              <ProjectImage
                image={{ src: project.image, alt: cases(`${project.slug}.imageAlt`) }}
                sizes="(min-width: 1536px) 456px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 93vw"
              />
            </div>
            <h3 className="mt-2 text-[clamp(1.45rem,2.25vw,1.95rem)] leading-tight font-semibold tracking-[-0.035em]">
              {project.name}
            </h3>
            <p className="mt-1 mb-1 text-base leading-snug text-muted">{cases(`${project.slug}.summary`)}</p>
            <Link
              href={`/projects/${project.slug}`}
              aria-label={t("viewNamedCase", { name: project.name })}
              className="inline-link mt-auto"
            >
              {t("viewCase")} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
