import Link from "next/link";

import { mailLines, nav, org, social } from "@/lib/site";
import { SocialIcon } from "@/components/social-icon";

export function SiteFooter() {
  return (
    <footer className="border-t border-border text-foreground">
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
            Make checks payable to {org.fullName}. Write EIN {org.ein} on the
            memo line. Gifts may be deductible. Ask a tax preparer before you
            count on a deduction.
          </p>
        </div>
      </div>
      <div className="border-t border-border/80 px-4 py-6 md:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            Follow
          </p>
          <ul className="flex items-center gap-3">
            {social.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex size-10 items-center justify-center rounded-full border border-border text-foreground hover:border-[#e65c4f] hover:text-[#e65c4f]"
                >
                  <SocialIcon name={item.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div id="privacy" className="border-t border-border/80 bg-[#f0e2d0] px-4 py-8 md:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            Privacy
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-6">
            Notes written on Mentorship, Businesses, Volunteer, and Donate stay
            in this browser. This site does not email them, save them, or send
            them to anyone. A note can include where a woman is, a facility
            name, and a phone number. Write only what Charmaine needs in order
            to answer. Copy the note, then clear it from the screen. Mail it,
            or hand it to her. Leaving the page clears it too. This site does
            not ask you to sign in, and it does not sell what you type.
          </p>
        </div>
      </div>
    </footer>
  );
}
