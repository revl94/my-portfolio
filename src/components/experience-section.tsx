import { useTranslations } from "next-intl";
import { experience, sections } from "@/content/portfolio";

export function ExperienceSection() {
  const t = useTranslations("Home");
  const roles = useTranslations("Experience");

  return (
    <section
      id={sections.experience.id}
      aria-labelledby="experience-title"
      className="grid gap-6 border-t border-rule py-7 sm:py-9 lg:grid-cols-[1fr_2fr] lg:gap-8"
    >
      <h2 id="experience-title" className="editorial-heading text-[clamp(2.75rem,5vw,4rem)]">
        {t("experience")}
      </h2>
      <ul className="divide-y divide-outline">
        {experience.map(({ company, id }) => (
          <li key={company} className="grid gap-x-6 gap-y-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[minmax(7.5rem,0.35fr)_1fr]">
            <p className="text-sm font-semibold text-muted">{roles(`${id}.period`)}</p>
            <div>
              <h3 className="text-lg font-bold">{company}</h3>
              <p className="mt-1 text-base font-semibold">{roles(`${id}.role`)}</p>
              <p className="mt-1 max-w-[65ch] text-base leading-relaxed text-muted">{roles(`${id}.description`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
