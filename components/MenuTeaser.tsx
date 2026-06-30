import Link from "next/link";

const highlights = [
  {
    name: "Whole branzino",
    note: "salsa verde, charred lemon",
    price: "38",
  },
  {
    name: "Smoked tomato cavatelli",
    note: "ricotta salata, basil",
    price: "26",
  },
  {
    name: "Dry-aged ribeye, two ways",
    note: "embers and coals, bone jus",
    price: "58",
  },
];

export default function MenuTeaser() {
  return (
    <section className="bg-paper px-6 py-28 md:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-poster text-base tracking-[0.3em] text-terracotta">
          FROM TONIGHT&rsquo;S FIRE
        </p>
        <h2 className="mt-3 font-poster text-6xl text-ink md:text-7xl">
          SIGNATURE PLATES
        </h2>
        <p className="mt-3 font-script text-3xl text-campari">
          a small taste of what&rsquo;s cooking
        </p>

        <ul className="mx-auto mt-12 max-w-xl divide-y-2 divide-ink/15 border-y-2 border-ink/15 text-left">
          {highlights.map((dish) => (
            <li
              key={dish.name}
              className="flex items-start justify-between gap-4 py-5"
            >
              <div>
                <p className="font-body text-lg text-ink">{dish.name}</p>
                <p className="font-body text-sm italic text-ink/60">
                  {dish.note}
                </p>
              </div>
              <span className="font-type text-sm text-ink">{dish.price}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/menu"
          className="press mt-10 inline-block border-2 border-ink bg-ink px-7 py-3 font-poster text-lg tracking-wide text-paper"
        >
          SEE THE FULL MENU
        </Link>
      </div>
    </section>
  );
}
