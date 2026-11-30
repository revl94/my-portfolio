import { Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getResumeLink } from "@/lib/resume";
import { LanguageSwitcher } from "./language-switcher";
import { SectionNavigation } from "./section-navigation";
import { ThemeToggle } from "./theme-toggle";

const resumeClassName = "primary-action px-2.5 whitespace-nowrap sm:px-4";

export function SiteHeader() {
  const resume = getResumeLink();
  const t = useTranslations("Navigation");
  const resumeLabel = useTranslations("Resume")("download");
  const resumeContent = <>{resumeLabel}<Download size={17} aria-hidden="true" /></>;

  return (
    <header className="sticky top-0 z-40 bg-canvas">
      <div className="page-shell grid grid-cols-[1fr_auto] items-center border-b border-rule py-2 sm:gap-x-4 lg:flex lg:min-h-16 lg:gap-4">
        <Link href="/" className="editorial-heading justify-self-start text-[clamp(1.5rem,4vw,2rem)] whitespace-nowrap lg:mr-auto">
          {t("portfolio")}
        </Link>
        <div className="col-span-2 order-last flex min-w-0 items-center justify-between gap-1 sm:gap-4 lg:order-0">
          <SectionNavigation
            label={t("label")}
            labels={{ projects: t("projects"), experience: t("experience"), contact: t("contact") }}
          />
          <LanguageSwitcher label={t("language")} />
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {resume.href === "/resume" ? (
            <Link href="/resume" className={resumeClassName}>{resumeContent}</Link>
          ) : (
            <a href={resume.href} download={resume.download || undefined} className={resumeClassName}>{resumeContent}</a>
          )}
          <ThemeToggle label={t("darkMode")} title={t("toggleTheme")} />
        </div>
      </div>
    </header>
  );
}
