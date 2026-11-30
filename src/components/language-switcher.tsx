"use client";

import { useLocale } from "next-intl";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const languageNames = { en: "English", es: "Español" } satisfies Record<Locale, string>;

export function LanguageSwitcher({ label }: { label: string }) {
  const currentLocale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="flex shrink-0 items-center">
      {routing.locales.map((locale) => (
        <a
          key={locale}
          href={getPathname({ locale, href: pathname })}
          lang={locale}
          hrefLang={locale}
          aria-label={languageNames[locale]}
          title={languageNames[locale]}
          aria-current={currentLocale === locale ? "true" : undefined}
          className="inline-flex min-h-11 min-w-8 items-center justify-center px-1.5 text-xs font-bold uppercase decoration-2 underline-offset-4 hover:text-accent aria-current:text-accent aria-current:underline"
          onClick={(event) => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            const { search, hash } = window.location;
            if (search || hash) {
              event.preventDefault();
              window.location.assign(`${event.currentTarget.href}${search}${hash}`);
            }
          }}
        >
          {locale}
        </a>
      ))}
    </nav>
  );
}
