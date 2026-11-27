import type { Metadata } from "next";

import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/page-header";
import { PhotoSlot } from "@/components/photo-slot";

export const metadata: Metadata = {
  title: "For businesses",
  description:
    "Charmaine Holland meets business owners at events and looks for ways their work can serve incarcerated women and women coming home.",
};

const ways = [
  {
    title: "While she is still inside",
    photo: "Photo from a group",
    points: [
      "A skill workshop the facility will actually allow.",
      "Journals, books, hygiene, or clothing that meet the facility's rules.",
      "The cost of a group session at a transitional house.",
      "Professional advice arranged with the facility: a résumé, benefits, parenting, a trade.",
    ],
  },
  {
    title: "When she is out",
    photo: "Photo from a workplace",
    points: [
      "A real interview, a paid training day, or a job.",
      "A ride to that interview.",
      "Interview clothes, a haircut, printed résumés, or tax help.",
      "A service you already sell, offered to a woman starting over.",
    ],
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        kicker="Advocacy"
        title="Bring what you already do."
        lede="Advocacy, for this work, starts in the room. Charmaine goes to events, listens to what a business actually does, and looks for a way that work can serve women who are incarcerated and women who are home."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:px-6 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div className="space-y-8">
          <p className="text-base leading-7">
            If you met her at a mixer, a church, a chamber breakfast, or a
            resource fair, this is the follow-up. Tell her the work. She will
            tell you whether it fits a woman inside, a woman in a transitional
            house, or a woman who needs a first yes from an employer.
          </p>
          {ways.map((way) => (
            <section
              key={way.title}
              className="grid items-start gap-4 sm:grid-cols-[minmax(0,1fr)_9.5rem]"
            >
              <div>
                <h2 className="text-3xl">{way.title}</h2>
                <ul className="mt-3 space-y-2 text-base leading-7">
                  {way.points.map((point) => (
                    <li key={point} className="border-l-2 border-primary pl-3">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <PhotoSlot
                label={way.photo}
                className="aspect-[4/5] rounded-[1.4rem]"
              />
            </section>
          ))}
          <section className="border border-border bg-[#f0e2d0] p-5">
            <h2 className="text-2xl">What she will not trade</h2>
            <p className="mt-2 text-base leading-7">
              No photos of the women for your marketing. No tour of their
              files. No one-time drop-in that treats them as an audience. If
              the help is real, she will help you do it in a way the facility
              and the women can live with.
            </p>
          </section>
        </div>
        <InquiryForm kind="partner" />
      </div>
    </>
  );
}
