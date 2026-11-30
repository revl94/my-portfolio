import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { profile } from "@/content/portfolio";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const siteUrl = new URL(
  process.env.SITE_URL || (deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000"),
);

export const previewSize = { width: 1200, height: 630 };

const socialImages = {
  en: "/images/portfolio-share-en.jpg",
  es: "/images/portfolio-share.jpg",
} satisfies Record<Locale, string>;

const openGraphLocales = {
  en: "en_US",
  es: "es_VE",
} satisfies Record<Locale, string>;

export async function getProfileMetadata(locale: Locale) {
  const t = await getTranslations({ locale, namespace: "Profile" });
  return {
    title: `${profile.name} | ${t("role")}`,
    description: `${t("description")} ${t("availability")}`,
  };
}

type PageMetadata = {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

export async function getShareMetadata({ locale, title, description, path, type = "website" }: PageMetadata): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const canonical = getPathname({ locale, href: path });
  const languagePaths = Object.fromEntries(
    routing.locales.map((language) => [language, getPathname({ locale: language, href: path })]),
  );
  const url = new URL(socialImages[locale], siteUrl);
  const alt = t("imageAlt", { name: profile.name });

  return {
    alternates: {
      canonical,
      languages: { ...languagePaths, "x-default": languagePaths[routing.defaultLocale] },
    },
    openGraph: {
      title,
      description,
      type,
      locale: openGraphLocales[locale],
      alternateLocale: routing.locales.filter((language) => language !== locale).map((language) => openGraphLocales[language]),
      siteName: t("siteName", { name: profile.name }),
      url: canonical,
      images: [{
        ...previewSize,
        type: "image/jpeg",
        url,
        alt,
        secureUrl: url.protocol === "https:" ? url : undefined,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url, alt }],
    },
  };
}
