import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("Errors");

  return (
    <section className="mx-auto max-w-3xl py-12 sm:py-20">
      <h1 className="editorial-heading text-[clamp(3rem,6.5vw,5rem)]">{t("notFound")}</h1>
      <Link href="/" className="inline-link mt-4">{t("backHome")}</Link>
    </section>
  );
}
