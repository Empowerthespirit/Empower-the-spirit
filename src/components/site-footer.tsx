import Link from "next/link";

import { mailLines, nav, org } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#f0e2d0] text-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-6">
        <div>
          <p className="font-display text-2xl">{org.fullName}</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
            Mentorship for women who are incarcerated, living in transitional
            housing, or finding their footing back in Los Angeles County.{" "}
            {org.founder} is {org.role.toLowerCase()}.
          </p>
          <address className="mt-4 text-sm leading-6 not-italic">
            {mailLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
            That address takes mail. It is not a shelter, and it is not where
            the groups meet. Do not go there looking for a bed.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            On this site
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/donate" className="underline-offset-4 hover:underline">
                Donate
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            Gifts
          </p>
          <p className="mt-3 text-sm leading-6">
            EIN {org.ein}. The IRS lists {org.legalName} as a private
            foundation. Gifts may be deductible. Private-foundation rules differ
            from gifts to a public charity, so ask a tax preparer before you
            rely on a deduction.
          </p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Make checks payable to {org.legalName}, the legal name on the IRS
            record.
          </p>
        </div>
      </div>
      <div className="border-t border-border/80 px-4 py-4 text-center text-xs text-muted-foreground md:px-6">
        Resource phones and addresses were checked in November 2026. Call
        before you go. Programs change their rules.
      </div>
    </footer>
  );
}
