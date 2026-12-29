import { TagList } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";
import type { Project } from "@/content/types";
import { ProjectCover } from "./project-cover";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="group grid items-center gap-6 py-10 first:pt-0 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-8 md:py-14 lg:gap-14">
      <ProjectCover image={project.image} cover={project.cover} />

      <div>
        <ul className="micro flex flex-wrap gap-x-4 gap-y-1 text-gray-500">
          <li>{project.type}</li>
          <li>{project.role}</li>
          <li>{project.year}</li>
        </ul>
        <h2 className="mt-4 text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] text-balance">
          {project.title}
        </h2>
        <p className="mt-3 font-medium">{project.result}</p>
        <p className="mt-2 text-gray-500">{project.description}</p>

        <div className="mt-5">
          <TagList tags={project.tags} />
        </div>

        <p className="mt-5">
          <TextLink
            href={project.href}
            label="View project"
            context={project.title}
            placeholder="[Add project link]"
          />
        </p>
      </div>
    </article>
  );
}
