function Sunburst() {
  const rays = Array.from({ length: 24 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 600 600"
      className="animate-spin-slow absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 text-mustard"
      aria-hidden="true"
    >
      {rays.map((i) => {
        const angle = (360 / rays.length) * i;
        return (
          <polygon
            key={i}
            points="300,300 312,40 288,40"
            fill="currentColor"
            opacity={i % 2 === 0 ? 0.9 : 0.55}
            transform={`rotate(${angle} 300 300)`}
          />
        );
      })}
      <circle cx="300" cy="300" r="120" fill="currentColor" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="halftone relative flex min-h-[100svh] items-center overflow-hidden bg-cobalt text-paper"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <Sunburst />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-cobalt/55" />

      <div className="relative mx-auto max-w-5xl px-6 pt-28 text-center md:px-10 md:pt-20">
        <p className="font-poster text-base tracking-[0.3em] text-mustard">
          ATLANTIC AVENUE — BROOKLYN
        </p>
        <h1 className="mt-4 font-poster text-[4.2rem] leading-[0.92] text-paper sm:text-[6rem] md:text-[8rem]">
          SOMETHING
          <br />
          OVER THE FIRE
        </h1>
        <p className="mt-2 font-script text-5xl text-mustard sm:text-6xl">
          tonight, perhaps?
        </p>
        <p className="mx-auto mt-7 max-w-md font-body text-lg leading-relaxed text-paper/90">
          A thirty-two seat trattoria built around one wood-fired hearth.
          The menu changes with what the fire and the market give us.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#reserve"
            className="press border-2 border-ink bg-terracotta px-7 py-3 font-poster text-xl tracking-wide text-paper"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="press border-2 border-ink bg-paper px-7 py-3 font-poster text-xl tracking-wide text-ink"
          >
            View the Menu
          </a>
        </div>
      </div>
    </section>
  );
}
