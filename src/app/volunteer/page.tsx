import type { Metadata } from "next";

import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Volunteer to meet women inside jail, prison, and transitional housing with Empower the Spirit.",
};

export default function VolunteerPage() {
  return (
    <>
      <PageHeader
        kicker="Community service"
        title="Come meet the ladies inside."
        lede="Community service here has two sides. The women take part in service that gives something back. People from outside come to meet them, listen, and return. Visits inside happen only after a facility clears you. Groups at transitional housing follow the house's rules."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:px-6 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div className="space-y-8">
          <section>
            <h2 className="text-3xl">What you would actually do</h2>
            <ul className="mt-3 space-y-3 text-base leading-7">
              <li className="border-l-2 border-primary pl-3">
                Sit in on a motivational group at a transitional house, and
                help with setup, not with a speech.
              </li>
              <li className="border-l-2 border-primary pl-3">
                Visit inside when a jail or prison has cleared you. That can
                take weeks. Charmaine will tell you what that site asks.
              </li>
              <li className="border-l-2 border-primary pl-3">
                Write letters, if a woman wants a correspondent and the
                facility allows it.
              </li>
            </ul>
          </section>
          <section>
            <h2 className="text-3xl">Before you raise your hand</h2>
            <p className="mt-3 text-base leading-7">
              A single visit is a hard way for someone to trust you. If you can
              come monthly, say so. Leave your phone in your pocket. The women
              did not agree to be content. Do not ask them to tell their case
              for your sake.
            </p>
            <p className="mt-3 text-base leading-7">
              You do not need a counseling license. You do need to be steady,
              on time, and willing to follow a rule you did not write.
            </p>
          </section>
        </div>
        <InquiryForm kind="volunteer" />
      </div>
    </>
  );
}
