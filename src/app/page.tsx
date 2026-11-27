import type { Metadata } from "next";
import Link from "next/link";

import { SpiritVideo } from "@/components/spirit-video";
import { buttonVariants } from "@/components/ui/button";
import { org } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Empower the Spirit of a Woman",
  },
  description:
    "Transforming the lives of incarcerated women through community empowerment, mentorship, advocacy, and practical help in Los Angeles County.",
};

export default function HomePage() {
  return (
    <>
      <section className="hero-wash border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#9a5a28] uppercase">
              Empower · Transform · Restore
            </p>
            <h1 className="mt-3 max-w-xl text-4xl leading-[1.05] text-balance sm:text-6xl">
              Empower the Spirit of a Woman
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-pretty text-muted-foreground">
              We are dedicated to transforming the lives of incarcerated women
              through community empowerment, transformative programs, and
              advocacy. {org.founder} meets them one to one, leads motivational
              groups in transitional housing, and asks local businesses how
              their work can serve the ladies inside and out.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/mentorship"
                className={buttonVariants({
                  className: "h-12 px-5 text-base",
                })}
              >
                Ask for mentorship
              </Link>
              <Link
                href="/partners"
                className={buttonVariants({
                  variant: "outline",
                  className: "h-12 bg-card px-5 text-base",
                })}
              >
                I have a business
              </Link>
            </div>
          </div>
          <SpiritVideo />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-[#9a5a28] uppercase">
          Our mission
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl sm:text-4xl">
          Tools and support for a change that lasts.
        </h2>
        <div className="mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
          {[
            [
              "Community service",
              "Structured ways for incarcerated women to give something back to their communities, and a clear door for people who want to show up beside them.",
              "/volunteer",
              "Meet the ladies",
            ],
            [
              "Empowerment programs",
              "One-to-one mentorship and motivational groups at transitional housing. Skill-building and personal growth, aimed at the life after release.",
              "/mentorship",
              "See the programs",
            ],
            [
              "Advocacy and storytelling",
              "Charmaine takes the work into rooms full of business owners. She learns what they do, then asks how that can serve a woman who is still inside or just home.",
              "/partners",
              "Bring your business",
            ],
          ].map(([title, body, href, label]) => (
            <article key={title} className="flex flex-col bg-background p-5">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{body}</p>
              <Link
                href={href}
                className="mt-4 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {label}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Who this is for
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl">
            A woman is more than the worst day of her life.
          </h2>
        </div>
        <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {[
            [
              "If you are inside",
              "Ask for a mentor. If you cannot send a letter yourself, ask someone you trust to mail one.",
              "/mentorship",
              "Request mentorship",
            ],
            [
              "If you live in a transitional house",
              "The groups happen where you live. Ask staff when Charmaine is coming, or send a note.",
              "/mentorship",
              "See the groups",
            ],
            [
              "If you just got out",
              "Seven Los Angeles County programs for a bed, a job, or a case manager. Call them yourself.",
              "/resources",
              "Open the list",
            ],
            [
              "If you run a business",
              "Tell her what you already do. She will look for a way it can serve a woman inside or out.",
              "/partners",
              "Tell her what you do",
            ],
            [
              "If you can show up",
              "Volunteers come to meet the women. A facility has to clear you. Come back more than once.",
              "/volunteer",
              "Volunteer",
            ],
            [
              "If you can give",
              "A check in the mail covers journals, bus fare, and the cost of getting to the visits.",
              "/donate",
              "Give",
            ],
          ].map(([title, body, href, label]) => (
            <article key={title} className="flex flex-col bg-background p-5">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                {body}
              </p>
              <Link href={href} className="mt-4 text-sm font-medium text-primary underline-offset-4 hover:underline">
                {label}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#2a160e] bg-[#37180c] text-[#fbf6ee]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#e2813f] uppercase">
              From Charmaine
            </p>
            <blockquote className="mt-4 font-display text-3xl leading-snug sm:text-4xl">
              “You are the captain of your ship, and don&apos;t let anyone block
              your path.”
            </blockquote>
            <p className="mt-4 text-sm text-[#fbf6ee]/80">
              She said that to young women entering this work. The same line is
              what she offers the women she sits with.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href="/about"
              className={buttonVariants({
                variant: "secondary",
                className: "h-12 px-5 text-base",
              })}
            >
              Read her story
            </Link>
            <Link
              href="/resources"
              className="inline-flex h-12 items-center justify-center border border-[#e2813f]/70 px-5 text-base text-[#fbf6ee]"
            >
              Find a bed or a job
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
