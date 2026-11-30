import { Download } from "lucide-react";
import Link from "next/link";
import { getResumeLink } from "@/lib/resume";
import { SectionNavigation } from "./section-navigation";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const resume = getResumeLink();

  return (
    <header className="sticky top-0 z-40 bg-canvas">
      <div className="page-shell grid grid-cols-[1fr_auto] items-center border-b border-rule py-2 sm:gap-x-4 lg:flex lg:min-h-16 lg:gap-4">
        <Link href="/" className="editorial-heading justify-self-start text-[clamp(1.5rem,4vw,2rem)] whitespace-nowrap lg:mr-auto">
          Portafolio
        </Link>
        <SectionNavigation />
        <div className="flex items-center gap-2 sm:gap-3">
          <a href={resume.href} download={resume.download || undefined} className="primary-action px-2.5 whitespace-nowrap sm:px-4">
            Descargar CV
            <Download size={17} aria-hidden="true" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
