import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Events } from "@/components/events";
import { Hero } from "@/components/hero";
import { LogoMark } from "@/components/logo-mark";
import { ProjectRow } from "@/components/project-row";
import { SectionLabel } from "@/components/section-label";
import { SectionLink } from "@/components/section-link";
import { SiteNav } from "@/components/site-nav";
import { Stack } from "@/components/stack";
import { site } from "@/content/site";

export default function Home() {
  return (
    <div id="top">
      <SectionLink
        to="main"
        className="sr-only z-50 rounded-lg bg-ink px-4 py-2 text-[13px] text-background focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </SectionLink>

      <SiteNav handle={site.handle} />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero site={site} />

        <section
          id="work"
          aria-labelledby="work-title"
          className="container-page py-14"
        >
          <SectionLabel id="work-title" number="01">
            selected work
          </SectionLabel>
          <div className="mt-2 divide-y divide-gray-200">
            {site.projects.map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
          </div>
        </section>

        <About bio={site.bio} stats={site.stats} />
        <Stack stack={site.stack} />
        <Events events={site.events} />
        <Certifications certifications={site.certifications} />
        <Contact
          closing={site.closing}
          email={site.email}
          socials={site.socials}
        />
      </main>

      <footer className="border-t border-gray-200">
        <div className="container-page micro flex items-center justify-between gap-4 py-6 text-gray-500">
          <span className="flex items-center gap-3">
            <LogoMark className="h-5 w-auto text-ink" />
            © {site.handle}
          </span>
          <SectionLink
            to="top"
            className="transition-colors duration-200 hover:text-ink"
          >
            Back to top ↑
          </SectionLink>
        </div>
      </footer>
    </div>
  );
}
