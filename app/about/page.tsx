import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Savoria",
  description:
    "The story behind Savoria: a thirty-two seat hearth restaurant on Atlantic Avenue, and the chef who built it.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="halftone relative bg-campari px-6 pb-16 pt-36 text-paper md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-poster text-base tracking-[0.3em] text-paper/80">
            LA STORIA
          </p>
          <h1 className="mt-3 font-poster text-6xl md:text-7xl">
            ABOUT SAVORIA
          </h1>
          <p className="mt-3 font-script text-3xl text-mustard">
            a small room, a big fire
          </p>
        </div>
      </section>

      <section className="bg-paper px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2">
          <div>
            <h2 className="font-poster text-3xl text-ink">THE ROOM</h2>
            <p className="mt-4 font-body leading-relaxed text-ink/80">
              Savoria opened in 2019 inside a converted machine shop on
              Atlantic Avenue. The previous tenant left behind a brick
              chimney running the height of the building — the whole
              restaurant got built around it. Thirty-two seats, one hearth,
              an open kitchen close enough that you can hear the fire from
              every table.
            </p>
            <p className="mt-4 font-body leading-relaxed text-ink/80">
              We kept the room plain on purpose: plaster walls, church
              pews salvaged from upstate, a zinc bar top that&rsquo;s
              already taking on a patina. Nothing distracts from the
              hearth, which is the point.
            </p>
          </div>
          <div>
            <h2 className="font-poster text-3xl text-ink">THE CHEF</h2>
            <p className="mt-4 font-body leading-relaxed text-ink/80">
              Renata Cole spent six years cooking in small kitchens across
              Liguria and Puglia before coming back to Brooklyn — first at
              a handful of well-known wood-fired spots, then on her own.
              Savoria is built on what she learned cooking with people who
              ran their whole menu off a single fire: fewer dishes, no
              shortcuts, nothing on the menu she wouldn&rsquo;t cook at
              home.
            </p>
            <p className="mt-4 font-body leading-relaxed text-ink/80">
              She&rsquo;s usually at the hearth herself most nights the
              restaurant is open, which is part of why the menu stays
              short — there&rsquo;s only one person standing at the fire.
            </p>
          </div>
        </div>
      </section>

      <section className="halftone bg-cobalt px-6 py-20 text-center text-paper md:px-10">
        <p className="font-script text-4xl text-mustard">grazie mille</p>
        <p className="mx-auto mt-4 max-w-md font-body text-paper/90">
          We&rsquo;re a small team and a small room — thank you for making
          space for us in your neighborhood.
        </p>
      </section>
    </main>
  );
}
