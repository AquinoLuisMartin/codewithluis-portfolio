/**
 * Every page besides home, in reading order. The navigation, page headers,
 * "next page" links and metadata are all built from this list.
 */

export type SitePage = {
  href: string;
  /** Short name used in the navigation and the browser tab. */
  label: string;
  /** Large heading at the top of the page. */
  title: string;
  /** Intro under the heading, also used as the search description. */
  description: string;
};

export const pages = {
  work: {
    href: "/work",
    label: "Work",
    title: "selected work",
    description:
      "Web and mobile apps built for public offices, schools and student organizations.",
  },
  about: {
    href: "/about",
    label: "About",
    title: "about",
    description: "Who I am, what I study and where I'm heading.",
  },
  stack: {
    href: "/stack",
    label: "Stack",
    title: "stack",
    description: "The languages, frameworks and platforms I build with.",
  },
  events: {
    href: "/events",
    label: "Events",
    title: "events",
    description: "Meet-ups, community gatherings and talks I've taken part in.",
  },
  certifications: {
    href: "/certifications",
    label: "Certifications",
    title: "certifications",
    description: "Training and credentials from Cisco, AWS and Salesforce.",
  },
  contact: {
    href: "/contact",
    label: "Contact",
    title: "let's build something.",
    description: "Reach me by email, GitHub or LinkedIn.",
  },
} satisfies Record<string, SitePage>;

export const pageList: SitePage[] = Object.values(pages);
