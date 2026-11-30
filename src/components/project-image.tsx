import Image from "next/image";

type ProjectImageProps = {
  image: { src: string; alt: string };
  sizes: string;
  preload?: boolean;
};

export function ProjectImage({ image, sizes, preload }: ProjectImageProps) {
  return (
    <div className="relative aspect-[2.05] overflow-hidden bg-surface">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
      />
    </div>
  );
}
