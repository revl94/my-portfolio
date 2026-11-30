import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { profile } from "@/content/portfolio";
import type { Locale } from "@/i18n/routing";
import { previewSize } from "@/lib/site-metadata";

export async function renderSocialPreview(locale: Locale) {
  const [artwork, sansFont, editorialFont, copy, navigation] = await Promise.all([
    readFile(join(process.cwd(), "src/app/social-preview/architecture.png")),
    readFile(join(process.cwd(), "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf")),
    readFile(join(process.cwd(), "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff")),
    getTranslations({ locale, namespace: "Profile" }),
    getTranslations({ locale, namespace: "Navigation" }),
  ]);
  const artworkUrl = `data:image/png;base64,${artwork.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "48px 64px",
          position: "relative",
          backgroundColor: "#f8f5ef",
          color: "#17171d",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", color: "#123bd6", fontSize: 26, gap: 14 }}>
          <div style={{ width: 30, height: 3, backgroundColor: "#123bd6" }} />
          {navigation("portfolio")}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 25,
            fontFamily: "Instrument Serif",
            fontSize: 100,
            lineHeight: 1,
          }}
        >
          {profile.name}
        </div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 32, letterSpacing: -1 }}>{copy("role")}</div>
        <div style={{ display: "flex", marginTop: 22, fontSize: 25, color: "#535467", width: 520 }}>
          {copy("description")}
        </div>
        <img
          src={artworkUrl}
          alt=""
          width={448}
          height={338}
          style={{ position: "absolute", top: 146, right: 56 }}
        />
        <div style={{ position: "absolute", left: 64, right: 64, bottom: 48, height: 1, backgroundColor: "#a2a0aa" }} />
      </div>
    ),
    {
      ...previewSize,
      fonts: [
        { name: "Geist", data: sansFont, weight: 400 },
        { name: "Instrument Serif", data: editorialFont, weight: 400 },
      ],
    },
  );
}
