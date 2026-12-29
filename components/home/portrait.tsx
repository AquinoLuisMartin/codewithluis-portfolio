import Image from "next/image";
import type { Photo } from "@/content/types";

/**
 * Frameless portrait that dissolves into the page. Expects a cutout photo
 * with a transparent background.
 */
export function Portrait({ photo }: { photo: Photo }) {
  return (
    <div className="relative aspect-[652/596] w-full">
      {/* Soft light behind the head, so dark hair stays visible on a dark page */}
      <div
        aria-hidden
        className="glow pointer-events-none absolute -inset-x-[22%] -top-[32%] bottom-0 hidden dark:block"
      />
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        loading="eager"
        sizes="(min-width: 80rem) 28rem, (min-width: 48rem) 24rem, 100vw"
        className="fade-bottom object-contain object-bottom"
      />
    </div>
  );
}
