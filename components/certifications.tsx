import type { SiteContent } from "@/content/site";
import { SectionLabel } from "./section-label";
import { Arrow, SmartLink } from "./smart-link";

export function Certifications({
  certifications,
}: Pick<SiteContent, "certifications">) {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="container-page py-14"
    >
      <div className="border-t border-gray-200 pt-14">
        <SectionLabel id="certifications-title" number="05">
          certifications
        </SectionLabel>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <li
              key={`${cert.title}-${index}`}
              className="flex flex-col justify-between gap-6 rounded-2xl border border-gray-200 bg-linear-to-b from-gray-50 to-background p-5 shadow-rest transition-[transform,box-shadow] duration-[420ms] ease-settle hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="micro rounded-full border border-gray-300 px-2.5 py-0.5 text-[10px] text-gray-500">
                    {cert.issuer}
                  </span>
                  <span className="micro shrink-0 text-gray-500">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-5 text-[1.05rem] leading-snug font-semibold tracking-[-0.02em] text-balance">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <p className="mt-2 font-mono text-[12px] text-gray-500">
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>

              <p className="text-[13px]">
                <SmartLink
                  href={cert.href}
                  className="group/link inline-flex items-center gap-1.5"
                  inactiveClassName="text-gray-500"
                >
                  {cert.href ? (
                    <>
                      <span className="underline decoration-ink/25 underline-offset-2 transition-colors duration-200 group-hover/link:decoration-ink">
                        View credential
                      </span>
                      <span className="sr-only">: {cert.title}</span>
                      <Arrow />
                    </>
                  ) : (
                    "[Add credential link]"
                  )}
                </SmartLink>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
