import { ExperienceSection } from "@/components/experience-section";
import { FeaturedProjects } from "@/components/featured-projects";
import { Hero } from "@/components/hero";
import { getShareMetadata, siteDescription, siteTitle } from "@/lib/site-metadata";

export const metadata = getShareMetadata({ title: siteTitle, description: siteDescription, path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <ExperienceSection />
    </>
  );
}
