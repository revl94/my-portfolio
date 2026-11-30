import { Download, Mail } from "lucide-react";
import type { Metadata } from "next";
import { profile } from "@/content/portfolio";
import { getResumeLink } from "@/lib/resume";
import { getShareMetadata } from "@/lib/site-metadata";

const description = `Currículum de ${profile.name}.`;

export const metadata: Metadata = {
  title: "CV",
  description,
  ...getShareMetadata({ title: `CV | ${profile.name}`, description, path: "/resume" }),
};

export default function ResumePage() {
  const resume = getResumeLink();
  const isAvailable = resume.href !== "/resume";

  return (
    <section className="mx-auto max-w-3xl py-12 sm:py-20">
      <h1 className="editorial-heading text-[clamp(3.25rem,7vw,5rem)]">Currículum</h1>
      <p className="mt-4 max-w-prose text-lg text-muted">
        {isAvailable
          ? `Consulta el CV de ${profile.name} en PDF.`
          : "La versión pública del CV aún no está disponible. Puedes pedírmela por correo."}
      </p>
      {isAvailable ? (
        <a href={resume.href} download={resume.download || undefined} className="primary-action mt-6">
          <Download size={18} aria-hidden="true" /> Descargar CV
        </a>
      ) : (
        <a href={`mailto:${profile.email}?subject=Solicitud%20de%20CV`} className="primary-action mt-6">
          <Mail size={18} aria-hidden="true" /> Solicitar CV
        </a>
      )}
    </section>
  );
}
