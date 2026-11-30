import { useTranslations } from "next-intl";
import { education } from "@/content/portfolio";

export function EducationSection() {
  const t = useTranslations("Education");

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="grid gap-6 border-t border-rule py-7 sm:py-9 lg:grid-cols-[1fr_2fr] lg:gap-8"
    >
      <h2 id="education-title" className="editorial-heading text-[clamp(2.75rem,5vw,4rem)]">
        {t("title")}
      </h2>
      <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[minmax(7.5rem,0.35fr)_1fr]">
        <p className="text-sm font-semibold text-muted">{education.period}</p>
        <div>
          <h3 className="text-lg font-bold">{t("degree")}</h3>
          <p className="mt-1 text-base font-semibold">{education.institution}</p>
          <dl className="mt-4 max-w-[65ch]">
            <dt className="text-sm font-semibold">{t("thesisLabel")}</dt>
            <dd className="mt-1 text-base leading-relaxed text-muted">{t("thesisTitle")}</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
