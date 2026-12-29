import type { Metadata } from "next";
import Link from "next/link";
import { primaryPill } from "@/components/ui/pill";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="container-page flex flex-1 flex-col items-start justify-center py-28">
      <p className="micro text-gray-500">404</p>
      <h1 className="mt-4 font-pixel text-[clamp(2rem,8vw,3rem)] leading-none text-balance">
        page not found
      </h1>
      <p className="mt-4 text-gray-500">
        This page doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className={`${primaryPill} mt-8`}>
        Back to home
      </Link>
    </div>
  );
}
