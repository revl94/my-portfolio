import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { requireLocale } from "@/i18n/locale";
import { notFound } from "next/navigation";
import { ProjectImage } from "@/components/project-image";
import { StoreIcon } from "@/components/store-icon";
import { profile, projects, sections } from "@/content/portfolio";
import { getShareMetadata } from "@/lib/site-metadata";

type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

function getProject(slug: string) {
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { locale: routeLocale, slug: routeSlug } = await params;
  const locale = requireLocale(routeLocale);
  const project = getProject(routeSlug);
  const t = await getTranslations({ locale, namespace: "Projects" });
  const summary = t(`${project.slug}.summary`);
  return {
    title: project.name,
    description: summary,
    ...await getShareMetadata({
      locale,
      title: `${project.name} | ${profile.name}`,
      description: summary,
      path: `/projects/${project.slug}`,
      type: "article",
    }),
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale: routeLocale, slug: routeSlug } = await params;
  const locale = requireLocale(routeLocale);
  setRequestLocale(locale);
  const project = getProject(routeSlug);
  const t = await getTranslations("Project");
  const cases = await getTranslations("Projects");
  const { slug } = project;
  const isPrivate = "access" in project && project.access === "private";

  return (
    <article className="mx-auto max-w-5xl py-8 sm:py-11">
      <Link href={`/#${sections.projects.id}`} className="inline-link">
        <ArrowLeft size={18} aria-hidden="true" /> {t("backToProjects")}
      </Link>
      <header className="my-5 sm:my-7">
        <h1 className="editorial-heading text-[clamp(3.2rem,9vw,6rem)] wrap-break-word">{project.name}</h1>
        <p className="mt-3 text-lg text-muted sm:text-xl">{cases(`${slug}.summary`)}</p>
      </header>
      <figure>
        <ProjectImage image={{ src: project.image, alt: cases(`${slug}.imageAlt`) }} sizes="(min-width: 1120px) 1024px, 92vw" preload />
        {isPrivate && (
          <figcaption className="mt-2 text-sm text-muted">{t("privateProjectNote")}</figcaption>
        )}
      </figure>
      <div className="mt-8 grid gap-7 border-t border-rule pt-7 md:grid-cols-[1fr_minmax(12rem,0.36fr)] md:gap-10">
        <div className="space-y-6">
          <section aria-labelledby="overview-title">
            <h2 id="overview-title" className="editorial-heading text-4xl">{t("overview")}</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">{cases(`${slug}.overview`)}</p>
            {"links" in project && (
              <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                {project.links.map((link) => {
                  const store = "store" in link ? link.store : undefined;

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={store
                        ? "inline-flex min-h-11 items-center gap-2 rounded-sm border border-outline bg-surface px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent motion-reduce:transition-none"
                        : "inline-link"}
                    >
                      {store && <StoreIcon store={store} />}
                      {t(link.label)}
                      <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" />
                    </a>
                  );
                })}
                {"linkNote" in project && (
                  <p className="text-sm text-muted">{cases(`${project.slug}.${project.linkNote}`)}</p>
                )}
              </div>
            )}
            {"dashboard" in project && (
              <figure className="mt-5">
                <Image
                  {...project.dashboard}
                  alt={cases(`${project.slug}.dashboardAlt`)}
                  sizes="(min-width: 1120px) 740px, (min-width: 768px) 68vw, 92vw"
                  className="h-auto w-full rounded-sm border border-outline"
                />
                <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 text-sm text-muted">
                  <span>{cases(`${project.slug}.dashboardCaption`)}</span>
                  <a href={project.dashboard.src} className="inline-link">{t("viewFullImage")}</a>
                </figcaption>
              </figure>
            )}
          </section>
          <section aria-labelledby="contribution-title">
            <h2 id="contribution-title" className="editorial-heading text-4xl">{t("contribution")}</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">{cases(`${slug}.contribution`)}</p>
          </section>
        </div>
        <section aria-labelledby="technologies-title">
          <h2 id="technologies-title" className="editorial-heading text-4xl">{t("technologies")}</h2>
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
