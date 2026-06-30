export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-paper px-6 py-28 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.4fr_0.6fr] md:gap-20">
        <div>
          <p className="font-poster text-base tracking-[0.3em] text-terracotta">
            PHILOSOPHY
          </p>
          <h2 className="mt-3 font-poster text-5xl leading-[0.95] text-ink md:text-6xl">
            THREE
            <br />
            INGREDIENTS
          </h2>
          <p className="mt-2 font-script text-4xl text-campari">
            held to a high standard
          </p>
        </div>
        <div className="border-l-4 border-ink pl-8 md:pl-12">
          <p className="font-body text-2xl italic leading-snug text-ink md:text-3xl">
            &ldquo;We&rsquo;d rather serve four dishes we&rsquo;ve made a
            hundred times than forty we&rsquo;re still learning.&rdquo;
          </p>
          <p className="mt-6 font-poster text-lg tracking-wide text-terracotta">
            RENATA COLE — CHEF &amp; OWNER
          </p>
          <p className="mt-8 max-w-xl font-body leading-relaxed text-ink/80">
            Every plate at Savoria passes within a few feet of the hearth —
            charred, smoked, or finished over embers. We buy whole animals,
            change the menu with the season, and keep the list short enough
            that nothing sits. It&rsquo;s a small room run the way we&rsquo;d
            cook at home, if home had a four-foot fireplace.
          </p>
        </div>
      </div>
    </section>
  );
}
