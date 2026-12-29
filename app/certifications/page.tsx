import type { Metadata } from "next";
import { CertificationCard } from "@/components/certifications/certification-card";
import { PageShell } from "@/components/layout/page-shell";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: pages.certifications.label,
  description: pages.certifications.description,
};

export default function CertificationsPage() {
  return (
    <PageShell page={pages.certifications}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {site.certifications.map((cert) => (
          <li key={`${cert.issuer}-${cert.title}`}>
            <CertificationCard cert={cert} />
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
