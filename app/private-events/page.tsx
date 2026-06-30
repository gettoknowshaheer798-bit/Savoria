import type { Metadata } from "next";
import EventInquiryForm from "@/components/EventInquiryForm";

export const metadata: Metadata = {
  title: "Private Events — Savoria",
  description:
    "Book the Savoria dining room or hearth-side counter for a private event, up to 32 guests.",
};

const details = [
  { label: "Full room buyout", value: "Up to 32 guests" },
  { label: "Hearth-side counter", value: "Up to 8 guests" },
  { label: "Minimum notice", value: "2 weeks" },
  { label: "Typical timing", value: "Mon evenings, or Tue–Sun before 5:30pm" },
];

export default function PrivateEventsPage() {
  return (
    <main>
      <section className="halftone relative bg-cobalt px-6 pb-16 pt-36 text-paper md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-poster text-base tracking-[0.3em] text-paper/80">
            EVENTI PRIVATI
          </p>
          <h1 className="mt-3 font-poster text-6xl md:text-7xl">
            PRIVATE EVENTS
          </h1>
          <p className="mt-3 font-script text-3xl text-mustard">
            the whole hearth, just for you
          </p>
          <p className="mx-auto mt-6 max-w-lg font-body text-paper/90">
            We take the room off the books for birthdays, rehearsal dinners,
            and the kind of office party that ends with everyone still
            talking at midnight. Fixed or family-style menus, built around
            what&rsquo;s good that week.
          </p>
        </div>
      </section>

      <section className="bg-paper px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl">
          <dl className="grid grid-cols-1 gap-px overflow-hidden border-4 border-ink sm:grid-cols-4">
            {details.map((item) => (
              <div key={item.label} className="bg-terracotta px-5 py-6 text-paper">
                <dt className="font-poster text-xs tracking-[0.2em] text-paper/80">
                  {item.label.toUpperCase()}
                </dt>
                <dd className="mt-2 font-body text-lg">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-paper px-6 pb-28 md:px-10">
        <div className="mx-auto max-w-2xl">
          <div className="mb-10 text-center">
            <p className="font-poster text-base tracking-[0.3em] text-terracotta">
              CHECK AVAILABILITY
            </p>
            <h2 className="mt-3 font-poster text-5xl text-ink">
              SEND AN INQUIRY
            </h2>
          </div>
          <EventInquiryForm />
        </div>
      </section>
    </main>
  );
}
