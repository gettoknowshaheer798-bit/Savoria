import type { Metadata } from "next";
import Menu from "@/components/Menu";

export const metadata: Metadata = {
  title: "Menu — Savoria",
  description:
    "The full seasonal menu at Savoria: antipasti, primi, secondi, dolci, and a short wine and aperitivi list.",
};

const wines = [
  {
    name: "Vermentino, Sardegna",
    note: "crisp, citrus, sea breeze",
    price: "14 / 56",
  },
  {
    name: "Chianti Classico",
    note: "cherry, leather, dried herb",
    price: "16 / 64",
  },
  {
    name: "Negroni, classico",
    note: "gin, campari, sweet vermouth",
    price: "15",
  },
  {
    name: "Aperol Spritz",
    note: "aperol, prosecco, soda",
    price: "13",
  },
];

export default function MenuPage() {
  return (
    <main>
      <section className="halftone relative bg-terracotta px-6 pb-16 pt-36 text-paper md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-poster text-base tracking-[0.3em] text-paper/80">
            IL MENÙ
          </p>
          <h1 className="mt-3 font-poster text-6xl md:text-7xl">
            THE FULL MENU
          </h1>
          <p className="mt-3 font-script text-3xl text-mustard">
            printed fresh, changes with the season
          </p>
          <p className="mx-auto mt-6 max-w-lg font-body text-paper/90">
            Everything passes near the hearth before it reaches the table.
            What&rsquo;s below is this week&rsquo;s snapshot — call ahead if
            you&rsquo;re after something specific, since the list shifts
            with the market.
          </p>
        </div>
      </section>

      <Menu />

      <section className="bg-paper px-6 py-24 md:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <p className="font-poster text-base tracking-[0.3em] text-terracotta">
              FROM THE CELLAR &amp; BAR
            </p>
            <h2 className="mt-3 font-poster text-5xl text-ink">
              WINE &amp; APERITIVI
            </h2>
          </div>
          <ul className="divide-y-2 divide-ink/15 border-y-2 border-ink/15">
            {wines.map((wine) => (
              <li
                key={wine.name}
                className="flex items-start justify-between gap-4 py-5"
              >
                <div>
                  <p className="font-body text-lg text-ink">{wine.name}</p>
                  <p className="font-body text-sm italic text-ink/60">
                    {wine.note}
                  </p>
                </div>
                <span className="font-type text-sm text-ink">
                  {wine.price}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
