import { Download, Mail } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { profile } from "@/content/portfolio";
import { requireLocale } from "@/i18n/locale";
import type { LocalePageProps } from "@/i18n/routing";
import { getResumeLink } from "@/lib/resume";
import { getShareMetadata } from "@/lib/site-metadata";

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Resume" });
  const title = t("title");
  const description = t("description", { name: profile.name });

  return {
    title,
    description,
    ...await getShareMetadata({ locale, title: `${title} | ${profile.name}`, description, path: "/resume" }),
  };
}

export default async function ResumePage({ params }: LocalePageProps) {
  const locale = requireLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("Resume");
  const resume = getResumeLink();
  const isAvailable = resume.href !== "/resume";

  return (
    <section className="mx-auto max-w-3xl py-12 sm:py-20">
      <h1 className="editorial-heading text-[clamp(3.25rem,7vw,5rem)]">{t("title")}</h1>
      <p className="mt-4 max-w-prose text-lg text-muted">
        {isAvailable ? t("available", { name: profile.name }) : t("unavailable")}
      </p>
      {isAvailable ? (
        <a href={resume.href} download={resume.download || undefined} className="primary-action mt-6">
          <Download size={18} aria-hidden="true" /> {t("download")}
        </a>
      ) : (
        <a href={`mailto:${profile.email}?subject=${encodeURIComponent(t("subject"))}`} className="primary-action mt-6">
          <Mail size={18} aria-hidden="true" /> {t("request")}
        </a>
      )}
    </section>
  );
}
