import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl py-12 sm:py-20">
      <h1 className="editorial-heading text-[clamp(3rem,6.5vw,5rem)]">Página no encontrada</h1>
      <Link href="/" className="inline-link mt-4">Volver al inicio</Link>
    </section>
  );
}
