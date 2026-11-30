import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource-variable/manrope/wght.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/content/portfolio";
import { requireLocale } from "@/i18n/locale";
import { routing, type LocalePageProps } from "@/i18n/routing";
import { getProfileMetadata, siteUrl } from "@/lib/site-metadata";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const { title, description } = await getProfileMetadata(locale);

  return {
    metadataBase: siteUrl,
    title: {
      default: title,
      template: `%s | ${profile.name}`,
    },
    description,
  };
}

export default async function LocaleLayout({ children, params }: LocalePageProps & { children: ReactNode }) {
  const locale = requireLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("Navigation");

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider locale={locale} messages={null}>
          <ThemeProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-canvas focus:p-3"
            >
              {t("skipToContent")}
            </a>
            <SiteHeader />
            <main id="main-content" className="page-shell flex-1">
              {children}
            </main>
            <SiteFooter />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
