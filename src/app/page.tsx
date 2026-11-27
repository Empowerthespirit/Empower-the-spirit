import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  DoorClosed,
  Gift,
  HandHeart,
  Home,
  Sunrise,
} from "lucide-react";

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
        <div className="hero-shift mx-auto max-w-6xl px-4 pt-8 md:px-6 md:pt-12">
          <h1 className="poster text-[clamp(4.05rem,12.9vw,9.75rem)] text-[#3a1e1e]">
            <span>Empower the Spirit of a Woman</span>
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
        <h2 className="text-4xl uppercase tracking-[0.04em] sm:text-5xl">
          Transformative impact
        </h2>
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
        <h2 className="text-4xl uppercase tracking-[0.04em] sm:text-5xl">
          Our care model
        </h2>
        <Image
          src="/assets/care-model.jpg"
          alt="A woman standing by a fence"
          width={1376}
          height={768}
          className="mt-6 h-auto w-1/2"
        />
        <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: DoorClosed,
              title: "If you are inside",
              body: "Ask for a mentor. If you cannot send a letter yourself, ask someone you trust to mail one.",
              href: "/mentorship",
              label: "Request mentorship",
            },
            {
              icon: Home,
              title: "If you live in a transitional house",
              body: "The groups happen where you live. Ask staff when Charmaine is coming, or send a note.",
              href: "/mentorship",
              label: "See the groups",
            },
            {
              icon: Sunrise,
              title: "If you just got out",
              body: "Seven Los Angeles County programs for a bed, a job, or a case manager. Call them yourself.",
              href: "/resources",
              label: "Open the list",
            },
            {
              icon: Briefcase,
              title: "If you run a business",
              body: "Tell her what you already do. She will look for a way it can serve a woman inside or out.",
              href: "/partners",
              label: "Tell her what you do",
            },
            {
              icon: HandHeart,
              title: "If you can show up",
              body: "Volunteers come to meet the women. A facility has to clear you. Come back more than once.",
              href: "/volunteer",
              label: "Volunteer",
            },
            {
              icon: Gift,
              title: "If you can give",
              body: "A check in the mail covers journals, bus fare, and the cost of getting to the visits.",
              href: "/donate",
              label: "Give",
            },
          ].map((card) => (
            <article key={card.title} className="flex flex-col bg-background p-5">
              <card.icon className="size-7 text-[#e2813f]" aria-hidden />
              <h3 className="mt-3 text-2xl">{card.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                {card.body}
              </p>
              <Link
                href={card.href}
                className="mt-4 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {card.label}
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
