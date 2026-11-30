# Ramón Vielma — Portfolio

Personal portfolio built with Next.js App Router, TypeScript and Tailwind CSS. The home page and project case studies are generated at build time. The interface is available in English and Spanish via next-intl. English is the default at `/`; Spanish is available at `/es`.

## Local development

Use Node.js 22.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run typecheck` and `npm run build` before deploying.

## Content and theme

- `src/content/portfolio.ts` contains the shared profile, section IDs, project slugs and assets.
- `src/messages/en.json` and `src/messages/es.json` contain localized copy. Keep the keys in sync. Locale routing and the default language are configured in `src/i18n/routing.ts`.
- `src/components/` contains the shared site components and home page sections.
- `src/app/globals.css` defines the light and dark design tokens used by Tailwind. The site initially follows the operating system preference. The theme button stores the visitor’s choice.
- `public/images/` contains conceptual artwork from the approved design. Replace a project image and its description in the content file when a published case has real screenshots.

## Résumé

To enable the download, put an approved public PDF at `public/ramon-vielma-cv.pdf` before building, or set `RESUME_URL` to the HTTPS URL of a public PDF in `.env.local` or Vercel. The URL takes precedence. Without either, the CV link opens a page with an option to request it by email.

## Vercel

Import the repository into Vercel with the **Next.js** framework preset and Node.js **22.x**. Use this directory as the root and keep the default install and build commands. No environment variables are required. Set `RESUME_URL` before deployment if the PDF is hosted elsewhere.

## Social previews

Open Graph and X cards use compact 1200 × 630 JPEGs at `public/images/portfolio-share-en.jpg` and `public/images/portfolio-share.jpg`. The `/social-preview/en` and `/social-preview/es` routes render the source PNGs from the translations and the blueprint artwork. Export those PNGs as optimized JPEGs at the same dimensions when the design or copy changes. Vercel provides the site URL when system environment variables are enabled. Set `SITE_URL` to the full origin (for example, `https://www.example.com`) to use a specific public domain.
