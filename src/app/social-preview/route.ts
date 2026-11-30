import { renderSocialPreview } from "./render";

export const dynamic = "force-static";

export function GET() {
  return renderSocialPreview("es");
}
