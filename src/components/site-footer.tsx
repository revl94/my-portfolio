import { ArrowUpRight, Mail } from "lucide-react";
import { profile, sections } from "@/content/portfolio";

export function SiteFooter() {
  return (
    <footer id={sections.contact.id} className="page-shell border-t border-rule">
      <div className="grid gap-4 py-6 md:grid-cols-[1fr_auto] md:items-center md:gap-8 md:py-8">
        <div>
          <h2 className="editorial-heading text-4xl sm:text-5xl">Hablemos</h2>
          <p className="mt-2 text-base text-muted">{profile.availability}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7">
          <a href={`mailto:${profile.email}`} className="primary-action">
            <Mail size={18} aria-hidden="true" />
            Escríbeme
          </a>
          <a href={profile.linkedin} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold hover:text-accent">
            LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={profile.github} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold hover:text-accent">
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <p className="border-t border-outline py-3 text-sm text-muted">© {profile.name}</p>
    </footer>
  );
}
