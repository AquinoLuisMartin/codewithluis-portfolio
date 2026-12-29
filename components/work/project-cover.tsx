import Image from "next/image";
import { MediaFrame } from "@/components/ui/media-frame";
import type { Project } from "@/content/types";
import { projectArt } from "./project-art";

export function ProjectCover({ image, cover }: Pick<Project, "image" | "cover">) {
  const Art = projectArt[cover];

  return (
    <MediaFrame className="aspect-[16/11]">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 72rem) 40rem, (min-width: 48rem) 55vw, 100vw"
          className="object-cover"
        />
      ) : (
        <svg aria-hidden viewBox="0 0 640 440" fill="none" className="size-full">
          <Art />
        </svg>
      )}
    </MediaFrame>
  );
}
