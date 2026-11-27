import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 md:px-6">
      <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
        Missing page
      </p>
      <h1 className="mt-3 text-4xl">That page is not on this site.</h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        The mentorship, the business notes, the volunteer request, and the
        Los Angeles County resource list are all linked from the home page.
      </p>
      <Link
        href="/"
        className={buttonVariants({ className: "mt-6 h-11 px-4 text-base" })}
      >
        Back home
      </Link>
    </div>
  );
}
