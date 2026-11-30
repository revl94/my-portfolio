# Ramón Vielma — Portfolio

Personal portfolio built with Next.js App Router, TypeScript and Tailwind CSS. The home page and project case studies are generated at build time. The interface is in Spanish.

## Local development

Use Node.js 22.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run typecheck` and `npm run build` before deploying.

## Content and theme

- `src/content/portfolio.ts` contains the profile, section links, projects and experience.
- `src/components/` contains the shared site components and home page sections.
- `src/app/globals.css` defines the light and dark design tokens used by Tailwind. The site initially follows the operating system preference. The theme button stores the visitor’s choice.
- `public/images/` contains conceptual artwork from the approved design. Replace a project image and its description in the content file when a published case has real screenshots.

## Résumé

To enable the download, put an approved public PDF at `public/ramon-vielma-cv.pdf` before building, or set `RESUME_URL` to the HTTPS URL of a public PDF in `.env.local` or Vercel. The URL takes precedence. Without either, the CV link opens a page with an option to request it by email.

## Vercel

Import the repository into Vercel with the **Next.js** framework preset and Node.js **22.x**. Use this directory as the root and keep the default install and build commands. No environment variables are required. Set `RESUME_URL` before deployment if the PDF is hosted elsewhere.

## Social previews

Open Graph and X cards use the compact 1200 × 630 JPEG at `public/images/portfolio-share.jpg`. The `/social-preview` route renders the source PNG from the portfolio profile and the blueprint artwork. Export it as an optimized JPEG at the same dimensions whenever the design or profile changes. Vercel provides the site URL when system environment variables are enabled. Set `SITE_URL` to the full origin (for example, `https://www.example.com`) to use a specific public domain.
