import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageHeader } from "@/components/page-header";
import { org } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Charmaine Holland, chaplain and executive director, mentors incarcerated women through Empower the Spirit of a Woman.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About"
        title={`${org.founder} keeps her appointments.`}
        lede="She is a chaplain, a former chief financial officer, and the executive director of Empower the Spirit of a Woman. The mentorship is the work. The books, the design, and the years on Skid Row are how she learned to look a woman in the face and stay."
      />
      <article className="mx-auto max-w-5xl px-4 py-12 md:px-6">
        <Image
          src="/assets/charmaine.jpg"
          alt="Charmaine Holland"
          width={1024}
          height={1026}
          priority
          className="mx-auto h-auto w-full max-w-md"
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="space-y-5 text-lg leading-8">
          <p>
            Charmaine&apos;s public story starts as a teen mother. She credits
            her two sons with giving her a purpose, and she has seven
            grandchildren. She built a career in finance, including work as a
            CFO and years of consulting business owners, before she turned that
            steadiness toward women in jail and prison.
          </p>
          <p>
            What she saw inside was childhood trauma with nowhere to go, and a
            release date with no plan. Empower the Spirit of a Woman is her
            answer: mentorship that takes the trauma seriously, and practical
            help so a woman can picture a life on the other side of the gate.
            She brings therapists, authors, and speakers when a group needs
            them.
          </p>
          </div>
          <div className="mt-5 grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_16rem]">
            <div className="space-y-5 text-lg leading-8">
              <p>
                She has spent more than twenty years feeding people on Skid Row.
                She has worked with survivors of human trafficking, and with
                families who have someone inside, including through Essie Justice
                Group. She has been recognized for that service, for the mentorship,
                and for public speaking. She is also a writer and a fashion
                designer. She treats self-expression as part of getting a life
                back, not as a hobby on the side.
              </p>
              <p>
                The values she names are transparency, honesty, and integrity. She
                tells young women: never take it personally, you are the captain of
                your ship, and don&apos;t let anyone block your path. She also says,
                plainly, that God is bigger than the situation in front of you.
                You do not have to share her faith to take the chair.
              </p>
            </div>
            <figure>
              <Image
                src="/assets/books.jpg"
                alt="Walking in Your Purpose and Walking with Grace, by Charmaine Holland"
                width={1284}
                height={1393}
                className="h-auto w-full"
              />
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Walking in Your Purpose and Walking with Grace.
              </figcaption>
            </figure>
          </div>

        <figure className="mt-10 border-y border-border py-8">
          <blockquote className="font-display text-3xl leading-snug">
            “No matter what you&apos;re going through, God has something much
            greater for you.”
          </blockquote>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Charmaine Holland, in a published interview about the work she does.
          </figcaption>
        </figure>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ["The visits", "One-to-one mentorship, inside and in the houses.", "/mentorship"],
            ["The businesses", "She networks so a company can become a service.", "/partners"],
            ["The list", "Seven places in L.A. County for a bed or a job.", "/resources"],
          ].map(([title, body, href]) => (
            <Link key={href} href={href} className="border border-border bg-card p-4 hover:bg-accent">
              <p className="font-display text-xl">{title}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/donate" className="text-link text-base">
            Support the visits
          </Link>
        </div>
        </div>
      </article>
    </>
  );
}
