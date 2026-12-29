import { Hero } from "@/components/home/hero";
import { NextPageLink } from "@/components/layout/next-page-link";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero site={site} />
      <NextPageLink page={pages.work} />
    </>
  );
}
