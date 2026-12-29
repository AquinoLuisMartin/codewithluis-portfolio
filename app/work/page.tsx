import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { ProjectRow } from "@/components/work/project-row";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: pages.work.label,
  description: pages.work.description,
};

export default function WorkPage() {
  return (
    <PageShell page={pages.work}>
      <div className="divide-y divide-gray-200">
        {site.projects.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </div>
    </PageShell>
  );
}
