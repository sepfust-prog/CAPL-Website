import Image from "next/image";
import type { ImageAsset } from "@/types/content";

export function Gallery({ images }: { images: ImageAsset[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {images.map((image) => (
        <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded border border-forest-900/10 dark:border-white/10">
          <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-500 hover:scale-105" />
        </div>
      ))}
    </div>
  );
}
