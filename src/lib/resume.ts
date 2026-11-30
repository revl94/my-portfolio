import { existsSync } from "node:fs";
import { join } from "node:path";

const publicFile = "/ramon-vielma-cv.pdf";

function getExternalResumeUrl() {
  if (!process.env.RESUME_URL) return null;

  try {
    const url = new URL(process.env.RESUME_URL);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export function getResumeLink() {
  const externalUrl = getExternalResumeUrl();
  if (externalUrl) return { href: externalUrl, download: false };

  if (existsSync(join(process.cwd(), "public", publicFile.slice(1)))) {
    return { href: publicFile, download: true };
  }

  return { href: "/resume", download: false };
}
