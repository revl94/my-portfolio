import { setRequestLocale } from "next-intl/server";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { FeaturedProjects } from "@/components/featured-projects";
import { Hero } from "@/components/hero";
import { requireLocale } from "@/i18n/locale";
import type { LocalePageProps } from "@/i18n/routing";
import { getProfileMetadata, getShareMetadata } from "@/lib/site-metadata";

export async function generateMetadata({ params }: LocalePageProps) {
  const locale = requireLocale((await params).locale);
  const profileMetadata = await getProfileMetadata(locale);
  return getShareMetadata({ ...profileMetadata, locale, path: "/" });
}

export default async function HomePage({ params }: LocalePageProps) {
  const locale = requireLocale((await params).locale);
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <FeaturedProjects />
      <ExperienceSection />
      <EducationSection />
    </>
  );
}
