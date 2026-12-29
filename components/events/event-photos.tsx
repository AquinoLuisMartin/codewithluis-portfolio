import Image from "next/image";
import { MediaFrame } from "@/components/ui/media-frame";
import type { Photo } from "@/content/types";

type EventPhotosProps = {
  photos: Photo[];
  /** Loads the first photo right away. Use for the card at the top. */
  eager?: boolean;
};

export function EventPhotos({ photos, eager = false }: EventPhotosProps) {
  return (
    <div className="grid gap-3 sm:max-md:grid-cols-2">
      {photos.map(({ src, alt, shape }, index) => (
        <div
          key={src}
          className={`group ${photos.length === 1 ? "sm:max-md:col-span-2" : ""}`}
        >
          <MediaFrame
            className={
              shape === "square"
                ? "aspect-square max-w-sm md:max-w-none"
                : "aspect-[16/10]"
            }
          >
            <Image
              src={src}
              alt={alt}
              fill
              loading={eager && index === 0 ? "eager" : "lazy"}
              sizes="(min-width: 64rem) 22rem, (min-width: 48rem) 18rem, 100vw"
              className="object-cover"
            />
          </MediaFrame>
        </div>
      ))}
    </div>
  );
}
