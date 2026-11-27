import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { ResourceBoard } from "@/components/resource-board";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Seven Los Angeles County resources for shelter, jobs, and reentry help for women coming out of incarceration.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        kicker="For the ladies"
        title="Seven doors in Los Angeles County."
        lede="If you are out, or about to get out, start here. These programs are not run by Empower the Spirit. They are places we checked so you do not have to hunt alone. Call them yourself. If a number does not pick up, try again in the morning."
      />
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="mb-6 border border-[#37180c] bg-[#37180c] p-5 text-[#fbf6ee]">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#e2813f] uppercase">
            Need a bed tonight
          </p>
          <p className="mt-2 text-2xl leading-snug font-display">
            Dial 2-1-1, or call (800) 339-6993.
          </p>
          <p className="mt-2 text-base leading-7 text-[#fbf6ee]/85">
            211 LA answers all day and night. Say you need a shelter in Los
            Angeles County. If you are in danger, call 911.
          </p>
        </div>
        <p className="mb-6 max-w-2xl text-base leading-7">
          If you are still inside, ask someone you trust to open this page, or
          ask Charmaine at group. Bring ID if you have it. If you do not have
          ID, say that on the call. Several of these programs help with papers.
        </p>
        <ResourceBoard resources={resources} />
        <p className="mt-8 max-w-2xl text-sm leading-6 text-muted-foreground">
          Empower the Spirit cannot reserve a bed or a job at these
          organizations. Rules, hours, and openings change. The details on this
          page were checked in November 2026 against each program&apos;s own
          site or the county&apos;s page.
        </p>
      </div>
    </>
  );
}
