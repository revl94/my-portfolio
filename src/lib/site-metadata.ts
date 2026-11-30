import type { Metadata } from "next";
import { profile } from "@/content/portfolio";

const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const siteUrl = new URL(
  process.env.SITE_URL || (deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000"),
);
export const siteTitle = `${profile.name} | ${profile.role}`;
export const siteDescription = `${profile.description} ${profile.availability}`;

export const socialPreview = {
  url: "/images/portfolio-share.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `Portafolio de ${profile.name}, ingeniero de software full stack, con una ilustración de arquitectura web.`,
};

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

export function getShareMetadata({ title, description, path, type = "website" }: PageMetadata): Metadata {
  const imageUrl = new URL(socialPreview.url, siteUrl);

  return {
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type,
      locale: "es_VE",
      siteName: `Portafolio de ${profile.name}`,
      url: path,
      images: [{
        ...socialPreview,
        url: imageUrl,
        secureUrl: imageUrl.protocol === "https:" ? imageUrl : undefined,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: socialPreview.alt }],
    },
  };
}
