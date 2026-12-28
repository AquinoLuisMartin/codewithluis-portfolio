import type { Project } from "@/content/site";
import { ProjectCover } from "./project-cover";
import { Arrow, SmartLink } from "./smart-link";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="group/project grid items-center gap-8 py-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:py-14 lg:gap-14">
      <ProjectCover project={project} />

      <div>
        <ul className="micro flex flex-wrap gap-x-4 gap-y-1 text-gray-500">
          <li>{project.type}</li>
          <li>{project.role}</li>
          <li>{project.year}</li>
        </ul>
        <h3 className="mt-4 text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] text-balance">
          {project.title}
        </h3>
        <p className="mt-3 font-medium">{project.result}</p>
        <p className="mt-2 text-gray-500">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag, index) => (
            <li
              key={index}
              className="micro rounded-full border border-gray-300 px-2.5 py-0.5 text-[10px] text-gray-500"
            >
              {tag}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[13px]">
          <SmartLink
            href={project.href}
            className="group/link inline-flex items-center gap-1.5"
            inactiveClassName="text-gray-500"
          >
            {project.href ? (
              <>
                <span className="underline decoration-ink/25 underline-offset-2 transition-colors duration-200 group-hover/link:decoration-ink">
                  View project
                </span>
                <span className="sr-only">: {project.title}</span>
                <Arrow />
              </>
            ) : (
              "[Add project link]"
            )}
          </SmartLink>
        </p>
      </div>
    </article>
  );
}
