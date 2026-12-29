import { Tag } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";
import type { Certification } from "@/content/types";

export function CertificationCard({ cert }: { cert: Certification }) {
  return (
    <article className="card flex h-full flex-col justify-between gap-6 p-5 transition-[translate,box-shadow] duration-[420ms] ease-settle hover:-translate-y-0.5 hover:shadow-lift">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Tag>{cert.issuer}</Tag>
          <span className="micro shrink-0 text-gray-500">{cert.date}</span>
        </div>

        <h2 className="mt-5 text-[1.05rem] leading-snug font-semibold tracking-[-0.02em] text-balance">
          {cert.title}
        </h2>

        {cert.credentialId && (
          <p className="mt-2 font-mono text-[12px] break-all text-gray-500">
            ID: {cert.credentialId}
          </p>
        )}
      </div>

      <p>
        <TextLink
          href={cert.href}
          label="View credential"
          context={cert.title}
          placeholder="[Add credential link]"
        />
      </p>
    </article>
  );
}
