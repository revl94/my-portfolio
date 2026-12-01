import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { projects, sections } from "@/content/portfolio";
import { ProjectCarousel } from "./project-carousel";
import { ProjectImage } from "./project-image";

export function FeaturedProjects() {
  const t = useTranslations("Home");
  const cases = useTranslations("Projects");

  return (
    <section id={sections.projects.id} aria-labelledby="projects-title" className="py-6 sm:py-8">
      <ProjectCarousel
        heading={(
          <h2 id="projects-title" className="editorial-heading text-[clamp(2.75rem,5vw,4rem)]">
            {t("featuredProjects")}
          </h2>
        )}
        previousLabel={t("previousProject")}
        nextLabel={t("nextProject")}
      >
        {projects.map((project) => {
          const href = `/projects/${project.slug}`;
          const caseLabel = t("viewNamedCase", { name: project.name });

          return (
            <article
              key={project.slug}
              className="flex min-w-0 shrink-0 basis-[86%] flex-col items-start sm:basis-[calc((100%-1.75rem)/2)] lg:basis-[calc((100%-5.25rem)/4)] xl:basis-[calc((100%-6rem)/4)]"
            >
              <Link href={href} aria-label={caseLabel} className="block w-full hover:outline-2 hover:-outline-offset-2 hover:outline-accent focus-visible:-outline-offset-2">
                <ProjectImage
                  image={{ src: project.image, alt: cases(`${project.slug}.imageAlt`) }}
                  sizes="(min-width: 1536px) 340px, (min-width: 1024px) 23vw, (min-width: 640px) 46vw, 80vw"
                />
              </Link>
              <h3 className="mt-2 text-[clamp(1.45rem,2.25vw,1.95rem)] leading-tight font-semibold tracking-[-0.035em]">
                {project.name}
              </h3>
              <p className="mt-1 mb-1 text-base leading-snug text-muted">{cases(`${project.slug}.summary`)}</p>
              <Link
                href={href}
                aria-label={caseLabel}
                className="inline-link mt-auto focus-visible:outline-offset-0"
              >
                {t("viewCase")} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </ProjectCarousel>
    </section>
  );
}
