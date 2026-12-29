export type SiteLink = {
  label: string;
  href?: string;
};

export type Photo = {
  /** Path inside /public, e.g. "/events/event.avif". */
  src: string;
  /** Describes the photo for screen readers. Required on purpose. */
  alt: string;
  /** Crop used for the frame. Defaults to "landscape". */
  shape?: "landscape" | "square";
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
  /** Replaces the cover art when set. */
  image?: Photo;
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
  /** Personal recap paragraphs displayed in the write-up section. */
  writeup?: string[];
  tags?: string[];
  /** Posters or photos. Shown on featured events only. */
  photos?: Photo[];
  /** Shows the event as a large card at the top of the page. */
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
  /** Shown on the home page. Use a cutout with a transparent background. */
  portrait: Photo;
  projects: Project[];
  bio: string[];
  stats: { value: string; label: string }[];
  stack: { group: string; items: string[] }[];
  events: EventItem[];
  certifications: Certification[];
};
