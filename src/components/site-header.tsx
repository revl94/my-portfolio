import { Download } from "lucide-react";
import Link from "next/link";
import { profile, sections } from "@/content/portfolio";
import { getResumeLink } from "@/lib/resume";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const resume = getResumeLink();

  return (
    <header className="page-shell grid grid-cols-[1fr_auto] items-center border-b border-rule py-2 sm:gap-x-4 lg:flex lg:min-h-16 lg:gap-4">
      <Link href="/" className="editorial-heading justify-self-start text-[clamp(1.5rem,4vw,2rem)] whitespace-nowrap lg:mr-auto">
        {profile.name}
      </Link>
      <nav
        aria-label="Navegación principal"
        className="col-span-2 order-last flex items-center gap-x-5 overflow-x-auto md:gap-x-8 lg:order-0 lg:overflow-visible"
      >
        {Object.values(sections).map(({ id, label }) => (
          <Link key={id} href={`/#${id}`} className="inline-flex min-h-11 items-center text-sm font-semibold hover:text-accent sm:text-base">
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2 sm:gap-3">
        <a href={resume.href} download={resume.download || undefined} className="primary-action px-2.5 whitespace-nowrap sm:px-4">
          Descargar CV
          <Download size={17} aria-hidden="true" />
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
