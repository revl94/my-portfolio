import { hasLocale } from "next-intl";
import { routing, type LocalePageProps } from "@/i18n/routing";
import { renderSocialPreview } from "../render";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: LocalePageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return new Response(null, { status: 404 });
  return renderSocialPreview(locale);
}
