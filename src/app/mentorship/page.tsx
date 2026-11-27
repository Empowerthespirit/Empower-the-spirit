import type { Metadata } from "next";

import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Mentorship",
  description:
    "One-to-one mentorship and motivational group sessions for women inside and in transitional housing.",
};

export default function MentorshipPage() {
  return (
    <>
      <PageHeader
        kicker="Empowerment programs"
        title="A chair, and someone who comes back."
        lede="One-to-one mentorship, and motivational groups held at transitional housing. The aim is skill, steadiness, and a life after release. Charmaine Holland is a chaplain. You can pray with her. You can also just talk."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:px-6 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div className="space-y-10">
          <section>
            <h2 className="text-3xl">One to one</h2>
            <p className="mt-3 text-base leading-7">
              A private conversation, kept on a schedule you and Charmaine can
              both keep. It is for a woman who is inside a jail or prison, living
              in transitional housing, or in the first stretch after release.
            </p>
            <p className="mt-3 text-base leading-7">
              Some of the hour is what happened before the sentence. Some of it
              is the practical next thing: an ID, a letter to a child, a job
              you can tell the truth about, a plan for the day you walk out.
              She has spent decades in finance and in ministry. She will talk
              about money plainly, and she will talk about faith if you want
              that.
            </p>
          </section>
          <section>
            <h2 className="text-3xl">Groups at the house</h2>
            <p className="mt-3 text-base leading-7">
              The motivational groups meet at transitional housing, not at an
              office downtown. The house sets the time. If you live there, ask
              staff when she is coming.
            </p>
            <p className="mt-3 text-base leading-7">
              It is a circle. Worth, the story you tell about yourself, and one
              practical step for the week. When the room needs a voice she does
              not have, she brings a therapist, an author, or another speaker.
            </p>
          </section>
          <section className="border border-border bg-[#f0e2d0] p-5">
            <h2 className="text-2xl">If you cannot send this yourself</h2>
            <p className="mt-2 text-base leading-7">
              Ask a counselor, a chaplain at the facility, or someone in your
              family to mail the note. Put your first name on it and where you
              are. Charmaine reads the mail at the Santa Ana address.
            </p>
          </section>
        </div>
        <InquiryForm kind="mentorship" />
      </div>
    </>
  );
}
