import Image from "next/image";
import { useTranslations } from "next-intl";

type ProjectImageProps = {
  image: { src: string; alt: string };
  sizes: string;
  preload?: boolean;
};

export function ProjectImage({ image, sizes, preload }: ProjectImageProps) {
  const t = useTranslations("Project");

  return (
    <div className="relative aspect-[2.45] overflow-hidden bg-surface">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover object-bottom"
      />
      <span className="absolute top-2 left-2 bg-canvas px-2 py-1 text-xs font-semibold text-ink">
        {t("conceptPreview")}
      </span>
    </div>
  );
}
