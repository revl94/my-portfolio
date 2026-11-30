import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { profile, sections } from "@/content/portfolio";
import { SocialLinks } from "./social-links";

export function Hero() {
  const t = useTranslations("Home");
  const profileCopy = useTranslations("Profile");

  return (
    <section
      aria-labelledby="intro-title"
      className="grid items-center gap-8 border-b border-rule py-8 sm:py-10 lg:grid-cols-[1.55fr_1fr] lg:gap-8 lg:py-7 xl:gap-12"
    >
      <div>
        <h1 id="intro-title" className="editorial-heading text-[clamp(3.7rem,9vw,7.4rem)]">
          {profile.name}
        </h1>
        <p className="mt-3 max-w-[35ch] text-[clamp(1.33rem,2.65vw,2.5rem)] leading-tight font-semibold tracking-[-0.035em]">
          {profileCopy("role")}
        </p>
        <p className="mt-5 max-w-[52ch] text-[clamp(1rem,1.65vw,1.5rem)] leading-snug">
          {profileCopy("description")}
        </p>
        <p className="mt-2 text-[clamp(1rem,1.45vw,1.25rem)] leading-snug text-muted">{profileCopy("availability")}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-x-8">
          <a href={`#${sections.projects.id}`} className="primary-action min-h-12 px-5 text-base sm:px-6">
            {t("viewProjects")} <ArrowRight size={20} aria-hidden="true" />
          </a>
          <a href={`#${sections.contact.id}`} className="inline-link text-base">
            {t("letsTalk")}
          </a>
        </div>
        <div className="mt-5">
          <SocialLinks />
        </div>
      </div>
      <Image
        src="/images/architecture.webp"
        alt=""
        width={543}
        height={410}
        preload
        unoptimized
        className="h-auto w-full max-w-[543px] justify-self-center mix-blend-darken lg:justify-self-end dark:mix-blend-screen dark:invert dark:hue-rotate-180 dark:saturate-75"
      />
    </section>
  );
}
