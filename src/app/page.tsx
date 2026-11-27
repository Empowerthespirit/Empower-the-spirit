import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PhotoSlot } from "@/components/photo-slot";
import { SpiritVideo } from "@/components/spirit-video";

export const metadata: Metadata = {
  title: {
    absolute: "Empower the Spirit of a Woman",
  },
  description:
    "Transforming the lives of incarcerated women through community empowerment, mentorship, advocacy, and practical help in Los Angeles County.",
};

const marquee = "Empower  •  Transform  •  Restore  •  ".repeat(4);

const impact = [
  [
    "Community service",
    "Structured ways for incarcerated women to give something back to their communities, and a clear door for people who want to show up beside them.",
    "/volunteer",
    "Meet the ladies",
    "Photo of a visit",
  ],
  [
    "Empowerment programs",
    "One-to-one mentorship and motivational groups at transitional housing. Skill-building and personal growth, aimed at the life after release.",
    "/mentorship",
    "See the programs",
    "Photo of a group",
  ],
  [
    "Advocacy and storytelling",
    "Charmaine takes the work into rooms full of business owners. She learns what they do, then asks how that can serve a woman who is still inside or just home.",
    "/partners",
    "Bring your business",
    "Photo of a gathering",
  ],
] as const;

export default function HomePage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 pt-8 md:px-6 md:pt-12">
          <h1 className="poster text-[clamp(2.7rem,8.6vw,6.5rem)] text-[#3a1e1e]">
            Empower the Spirit of a Woman
          </h1>
        </div>
        <div
          className="ticker mt-6 border-y border-[#e65c4f]/25 py-2.5"
          aria-hidden="true"
        >
          <div className="ticker-track">
            <span>{marquee}</span>
            <span>{marquee}</span>
          </div>
        </div>
        <p className="sr-only">Empower, transform, restore.</p>
        <div className="relative h-52 w-full overflow-hidden bg-[#cfc6b4] sm:h-64 md:h-80">
          <Image
            src="/assets/hero-home.jpg"
            alt="Women seated together, looking ahead"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_40%]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <h2 className="text-4xl uppercase tracking-[0.04em] sm:text-5xl">
          Our care model
        </h2>
        <Image
          src="/assets/care-model.jpg"
          alt="A woman standing by a fence"
          width={1376}
          height={768}
          priority
          className="mt-6 h-auto w-full"
        />
        <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
          <Image
            src="/assets/charmaine.jpg"
            alt="Charmaine Holland"
            width={1024}
            height={1026}
            className="h-auto w-full"
          />
          <figure>
            <Image
              src="/assets/books.jpg"
              alt="Walking in Your Purpose and Walking with Grace, by Charmaine Holland"
              width={1284}
              height={1393}
              className="h-auto w-full"
            />
            <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
              Walking in Your Purpose and Walking with Grace.{" "}
              <Link href="/about" className="text-link">
                Read her story
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex rounded-full bg-[#3a1e1e] px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#fdfcf0] uppercase">
            Our mission
          </p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-pretty">
            We are dedicated to transforming the lives of incarcerated women,
            through community empowerment, transformative programs, and
            advocacy. Our mission is to provide the tools and support necessary
            for lasting change and community service.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-8">
            <Link href="/mentorship" className="text-link text-base">
              Ask for mentorship
            </Link>
            <Link href="/partners" className="text-link text-base">
              I have a business
            </Link>
          </div>
        </div>
        <SpiritVideo />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <h2 className="text-4xl sm:text-5xl">Transformative impact</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {impact.map(([title, body, href, label, photo]) => (
            <article key={title} className="flex flex-col">
              <PhotoSlot
                label={photo}
                className="aspect-[4/3] rounded-[1.4rem]"
              />
              <h3 className="mt-4 text-2xl">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                {body}
              </p>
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
        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="border-y border-[#3a1e1e] bg-[#3a1e1e] text-[#fdfcf0]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#e65c4f] uppercase">
              From Charmaine
            </p>
            <blockquote className="mt-4 text-3xl leading-snug font-semibold sm:text-4xl">
              “You are the captain of your ship, and don&apos;t let anyone block
              your path.”
            </blockquote>
          </div>
          <div className="flex flex-col gap-4">
            <Link href="/about" className="text-link text-base text-[#fdfcf0]">
              Read her story
            </Link>
            <Link href="/resources" className="text-link text-base text-[#fdfcf0]">
              Find a bed or a job
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
