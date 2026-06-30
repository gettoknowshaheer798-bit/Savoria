type Dish = {
  name: string;
  note: string;
  price: string;
};

type Course = {
  label: string;
  italian: string;
  bg: string;
  dishes: Dish[];
};

const courses: Course[] = [
  {
    label: "To start",
    italian: "Antipasti",
    bg: "bg-terracotta",
    dishes: [
      { name: "Hearth bread, cultured butter", note: "whipped lardo, sea salt", price: "9" },
      { name: "Charred octopus", note: "white beans, chili oil, lemon", price: "21" },
    ],
  },
  {
    label: "First plates",
    italian: "Primi",
    bg: "bg-cobalt",
    dishes: [
      { name: "Smoked tomato cavatelli", note: "ricotta salata, basil", price: "26" },
      { name: "Saffron risotto", note: "bone marrow, gremolata", price: "29" },
    ],
  },
  {
    label: "From the fire",
    italian: "Secondi",
    bg: "bg-campari",
    dishes: [
      { name: "Whole branzino", note: "salsa verde, charred lemon", price: "38" },
      { name: "Dry-aged ribeye, two ways", note: "embers and coals, bone jus", price: "58" },
    ],
  },
  {
    label: "To finish",
    italian: "Dolci",
    bg: "bg-mustard",
    dishes: [
      { name: "Olive oil cake", note: "burnt honey, crème fraîche", price: "12" },
      { name: "Affogato", note: "espresso, hazelnut gelato", price: "10" },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-paper px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="font-poster text-base tracking-[0.3em] text-terracotta">
            A TASTE OF THE ROOM
          </p>
          <h2 className="mt-3 font-poster text-6xl text-ink md:text-7xl">
            TONIGHT&rsquo;S MENU
          </h2>
          <p className="mt-3 font-script text-3xl text-campari">
            served in the order it&rsquo;s listed
          </p>
        </div>

        <div className="grid gap-px overflow-hidden border-4 border-ink sm:grid-cols-2">
          {courses.map((course) => (
            <div
              key={course.italian}
              className={`halftone relative ${course.bg} px-7 py-8 text-paper sm:px-9 sm:py-10`}
            >
              <div className="mb-5 flex items-baseline justify-between border-b-2 border-paper/40 pb-3">
                <h3 className="font-script text-4xl text-paper">
                  {course.italian}
                </h3>
                <span className="font-poster text-sm tracking-[0.2em] text-paper/80">
                  {course.label.toUpperCase()}
                </span>
              </div>
              <ul className="space-y-5">
                {course.dishes.map((dish) => (
                  <li key={dish.name} className="flex items-start gap-4">
                    <div className="flex-1">
                      <p className="font-body text-lg text-paper">{dish.name}</p>
                      <p className="mt-0.5 font-body text-sm italic text-paper/75">
                        {dish.note}
                      </p>
                    </div>
                    <span className="font-type text-sm text-paper">
                      {dish.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
