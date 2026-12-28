/**
 * All editable portfolio content lives here.
 *
 * Anything in [brackets] is a placeholder. Links without an `href` render as
 * inactive text, so fill them in when you have a real URL.
 */

export type SiteLink = {
  label: string;
  href?: string;
};

export type CoverArt = "interface" | "orbit" | "signal";

export type Project = {
  title: string;
  type: string;
  role: string;
  year: string;
  result: string;
  description: string;
  tags: string[];
  href?: string;
  /** Path inside /public, e.g. "/projects/one.png". Replaces the cover art. */
  image?: string;
  imageAlt?: string;
  cover: CoverArt;
};

export type EventSession = {
  speaker: string;
  title: string;
  summary?: string;
};

export type EventItem = {
  title: string;
  /** Optional subtitle or session theme, e.g. from the event poster. */
  topic?: string;
  type: string;
  role: string;
  date: string;
  /** Optional start/end time, e.g. "9:30 AM - 12:30 PM". */
  time?: string;
  location: string;
  description: string;
  /** Optional guest speaker sessions shown before the write-up. */
  sessions?: EventSession[];
  /** Personal recap paragraphs displayed in the event write-up section. */
  writeup?: string[];
  tags?: string[];
  /** Single poster or photo inside /public, e.g. "/events/event.avif". */
  image?: string;
  imageAlt?: string;
  /** Optional multiple photos (e.g. landscape event shots) rendered as a gallery. */
  images?: { src: string; alt: string }[];
  /** Highlights the event at the top of the section with the featured template. */
  featured?: boolean;
  href?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  href?: string;
};

export type SiteContent = {
  handle: string;
  description: string;
  greeting: string;
  headline: string;
  pitch: string;
  facts: string[];
  /** e.g. "you@example.com" */
  email?: string;
  socials: SiteLink[];
  resume: { caption: string; href?: string };
  projects: Project[];
  bio: string[];
  stats: { value: string; label: string }[];
  stack: { group: string; items: string[] }[];
  events: EventItem[];
  certifications: Certification[];
  closing: string;
};

export const site: SiteContent = {
  handle: "codewithluis",
  description:
    "Luis Martin Aquino is a full-stack developer and BS Information Technology student in Bulacan, Philippines.",

  greeting: "Hi, I'm Luis Martin Aquino",
  headline: "i'm a full-stack developer.",
  pitch:
    "I'm an IT student building web and mobile apps for public offices, schools and student organizations.",
  facts: ["BSIT student", "Full-stack, cloud and AI", "Bulacan, Philippines"],

  email: "luismartinaquino1@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/AquinoLuisMartin" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/luis-martin-aquino-38354a329/",
    },
  ],
  resume: {
    caption: "[Add a PDF to /public]",
    href: undefined, // e.g. "/resume.pdf"
  },

  projects: [
    {
      title: "eLINGAP",
      type: "Web app",
      role: "Project manager, full-stack developer",
      year: "2026",
      result: "Capstone project, successfully defended in December 2026.",
      description:
        "A staff portal for the Office of the Senior Citizens Affairs in Santa Maria, Bulacan. It brings senior citizen records, ID issuance, benefit payouts and SMS notifications into one workspace. Built with a team of four.",
      tags: ["Laravel", "Livewire", "PostgreSQL", "Tailwind CSS"],
      href: "https://github.com/AquinoLuisMartin/eLINGAP",
      cover: "interface",
    },
    {
      title: "Verifi",
      type: "Mobile app",
      role: "Developer, team Hexadevs",
      year: "2026",
      result: "Financial transparency for student organizations at PUP Sta. Maria.",
      description:
        "Officers submit financial reports from their phones and track each one through approval. SHA-256 hashes reveal whether a document has been changed, and a Gemini-powered assistant answers questions about the records.",
      tags: ["Flutter", "Node.js", "SQLite", "Gemini"],
      href: "https://github.com/AquinoLuisMartin/Verifi",
      cover: "orbit",
    },
    {
      title: "PIMS",
      type: "Web app",
      role: "Solo developer",
      year: "2026",
      result: "Student records that can always be restored.",
      description:
        "A MERN app for managing student records behind a secure login. Deleting a record only deactivates it, so staff can search for it and bring it back later.",
      tags: ["React", "Express", "MongoDB", "JWT"],
      href: "https://github.com/AquinoLuisMartin/pims-project-smartbridge",
      cover: "signal",
    },
  ],

  bio: [
    "I'm a BS Information Technology student at the Polytechnic University of the Philippines, Sta. Maria campus. I like taking a project from the database to the interface, and I led the team behind our capstone, eLINGAP.",
    "Outside class I study cloud computing, cybersecurity and AI agents, with training from Cisco, AWS and Salesforce. I'm working toward cloud engineering and agentic AI development.",
  ],
  stats: [
    { value: "2027", label: "Expected graduation" },
    { value: "130", label: "Commits to eLINGAP" },
    { value: "13", label: "Public GitHub repos" },
    { value: "7", label: "Cisco certificates" },
  ],

  stack: [
    {
      group: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Flutter"],
    },
    {
      group: "Backend",
      items: ["Laravel", "Livewire", "Node.js", "Express", "Python"],
    },
    {
      group: "Data, cloud and AI",
      items: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Amazon ECS",
        "Model Context Protocol",
      ],
    },
  ],

  /*
   * Template for adding another event:
   * {
   *   title: "Event Title",
   *   topic: "Optional session or theme",
   *   type: "Meet-up / Hackathon / Talk / Workshop",
   *   role: "Attendee / Speaker / Organizer",
   *   date: "Day, Month DD, YYYY",
   *   time: "9:30 AM - 12:30 PM",
   *   location: "Venue, City",
   *   description: "One or two sentences summarizing the event.",
   *   writeup: [
   *     "First paragraph of your recap and key takeaways.",
   *     "Optional second paragraph with highlights or next steps.",
   *   ],
   *   tags: ["Topic", "Community"],
   *   image: "/events/event-slug.avif",
   *   imageAlt: "Short description of the event photo or poster.",
   *   featured: true, // Optional: pin to the featured showcase
   *   href: "https://example.com/recap", // Optional external link
   * },
   */
  events: [
    {
      title: "AI Unwrapped: Agents, Data & Intelligence",
      topic: "A Year-End Gathering for the AI Community",
      type: "Community gathering",
      role: "Attendee",
      date: "10 December 2026",
      time: "1:00 PM – 5:00 PM",
      location: "Microsoft Makati Office",
      description:
        "Whether you're building AI solutions today or simply want to understand where agents, data and enterprise AI are heading, this is a chance to learn from the community, exchange ideas and meet fellow AI practitioners.",
      sessions: [
        {
          speaker: "Cyrus Mante",
          title: "Building Secure AI Gateways in Azure",
          summary:
            "Explore how to securely expose, manage and govern AI services through enterprise-ready gateways.",
        },
        {
          speaker: "Mark Estopace",
          title: "Agentic Workflows: Autonomy with Guardrails",
          summary:
            "See how AI agents can operate with greater autonomy while maintaining the controls and guardrails organisations need.",
        },
        {
          speaker: "Pio Balistoy",
          title: "Data Security for AI Agents & APIs",
          summary:
            "Understand the security considerations behind giving AI agents and APIs access to enterprise data.",
        },
        {
          speaker: "Tony Cua",
          title: "Make Data Make Sense: From Data to Business Knowledge",
          summary:
            "Discover how Microsoft Fabric IQ Ontologies can turn disconnected business data into structured, meaningful knowledge.",
        },
        {
          speaker: "Ziggy Zulueta",
          title:
            "One Question, One Answer: Build a 360° Business Agent with Foundry and Microsoft IQ",
          summary:
            "See how Microsoft Foundry and Microsoft IQ can bring different sources of business knowledge together so users can ask one question and get one connected answer.",
        },
      ],
      writeup: [
        "[Add your event write-up here — what drew you to this year-end gathering, key takeaways from the sessions, and what stood out most.]",
      ],
      tags: ["AI Agents", "Data Security", "Azure", "Microsoft Foundry"],
      images: [
        {
          src: "/events/ai-unwrapped-2026.jpg",
          alt: "Group photo of AI Unwrapped: Agents, Data & Intelligence attendees gathered in front of the Microsoft sign.",
        },
      ],
      featured: true,
    },
    {
      title: "AI Pilipinas Meetup #33: Claude Code Masterclass",
      topic: "Hosted by AI Pilipinas",
      type: "Meet-up",
      role: "Attendee",
      date: "Saturday, July 18, 2026",
      time: "1:30 PM - 4:30 PM",
      location: "iACADEMY, Makati City, Metro Manila",
      description:
        "A hands-on Claude Code masterclass hosted by AI Pilipinas at iACADEMY, covering how engineers build in production with AI.",
      writeup: [
        "[Add your event write-up here — what drew you to this masterclass, key takeaways on Claude Code workflows, and what stood out most.]",
        "[Optional second paragraph — favorite moments, people you connected with, or how you plan to apply what you learned.]",
      ],
      tags: ["Claude Code", "AI Engineering", "Meet-up"],
      images: [
        {
          src: "/events/ai-pilipinas-meetup-33-group.jpg",
          alt: "Group photo of AI Pilipinas Meetup #33 attendees at iACADEMY Makati.",
        },
        {
          src: "/events/ai-pilipinas-meetup-33-talk.jpg",
          alt: "Speaker presenting 'From idea to production. How engineers build in production with AI.' at AI Pilipinas Meetup #33.",
        },
      ],
      featured: true,
    },
    {
      title: "FuseSpark Meet-up Philippines",
      topic: "AI Workflow: The New Speed of Building",
      type: "Meet-up",
      role: "Attendee",
      date: "Saturday, July 11, 2026",
      time: "9:30 AM - 12:30 PM",
      location:
        "Zero-Ten Park Manila Makati (formerly The Company), Makati City, Metro Manila",
      description:
        "A UX, PM and tech meet-up exploring AI workflows and how teams build faster, hosted with UXPH at Zero-Ten Park Manila Makati.",
      writeup: [
        "[Add your event write-up here — what drew you to this meet-up, key takeaways from the speakers, and what stood out most.]",
        "[Optional second paragraph — favorite moments, people you connected with, or how you plan to apply what you learned.]",
      ],
      tags: ["AI Workflow", "UX", "Product Management", "Tech"],
      image: "/events/fusespark-meetup-philippines.avif",
      imageAlt:
        "FuseSpark Meet-up Philippines poster: AI Workflow — The New Speed of Building, July 11 at Zero-Ten Park, Makati, featuring Aldrich Tan, Naveen Kumar, Richard Parayno, and John Soriano.",
      featured: true,
    },
    {
      title: "eLINGAP Capstone Defense",
      type: "Defense",
      role: "Project manager, presenter",
      date: "Dec 2026",
      location: "PUP Sta. Maria",
      description:
        "Final defense of our staff portal for the Office of the Senior Citizens Affairs in Santa Maria, Bulacan, presented with our team of four.",
    },
  ],

  certifications: [
    {
      title: "[Cisco certificate title]",
      issuer: "Cisco",
      date: "[Year]",
    },
    {
      title: "[AWS certificate title]",
      issuer: "AWS",
      date: "[Year]",
    },
    {
      title: "[Salesforce certificate title]",
      issuer: "Salesforce",
      date: "[Year]",
    },
  ],

  closing: "let's build something.",
};
