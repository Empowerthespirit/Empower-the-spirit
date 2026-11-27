import type { Metadata } from "next";

import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/page-header";
import { mailLines, org } from "@/lib/site";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Mail a gift to Empower the Spirit of a Woman. Gifts cover mentorship visits, group materials, and practical help for women coming home.",
};

const examples = [
  ["$40", "A set of journals for one group at a transitional house."],
  ["$75", "A week of bus fare for a woman going to interviews."],
  ["$150", "Materials and travel for a month of one-to-one visits."],
];

export default function DonatePage() {
  return (
    <>
      <PageHeader
        kicker="Donate"
        title="A check she can use the same month."
        lede="There is no card form on this site. Mail a check, or hand a gift to Charmaine at an event. The money pays for the unglamorous parts of mentorship: the drive, the journals, a bus pass, interview clothes when a business partner cannot cover them."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:px-6 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div className="space-y-8">
          <section>
            <h2 className="text-3xl">What a gift covers</h2>
            <ul className="mt-4 grid gap-3">
              {examples.map(([amount, text]) => (
                <li key={amount} className="border border-border bg-card p-4">
                  <p className="font-display text-2xl text-primary">{amount}</p>
                  <p className="mt-1 text-base leading-7">{text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Those are examples of what a gift can carry. They are not a menu,
              and choosing one here does not charge you.
            </p>
          </section>
          <section className="border border-border bg-[#f0e2d0] p-5">
            <h2 className="text-2xl">Mail the check</h2>
            <p className="mt-2 text-base leading-7">
              Make it payable to <strong>{org.legalName}</strong>. That is the
              legal name on the IRS record. Write EIN {org.ein} on the memo
              line. Do not send cash.
            </p>
            <address className="mt-3 text-base leading-7 not-italic">
              {mailLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </section>
          <section>
            <h2 className="text-2xl">About the deduction</h2>
            <p className="mt-2 text-base leading-7">
              The IRS granted tax-exempt status in January 2023 and lists{" "}
              {org.legalName} as a private foundation, EIN {org.ein}.
              Contributions are deductible. The limits for a private foundation
              are different from gifts to a public charity. Ask your tax
              preparer before you count on a deduction.
            </p>
          </section>
        </div>
        <InquiryForm kind="gift" />
      </div>
    </>
  );
}
