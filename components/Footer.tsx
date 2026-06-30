export default function Footer() {
  return (
    <footer id="visit" className="bg-ink px-6 py-16 text-paper md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        <div>
          <p className="font-script text-4xl text-mustard">Savoria</p>
          <p className="mt-3 max-w-xs font-body text-paper/80">
            412 Atlantic Avenue
            <br />
            Brooklyn, NY 11217
          </p>
        </div>

        <div>
          <p className="font-poster text-sm tracking-[0.25em] text-terracotta">
            HOURS
          </p>
          <dl className="mt-3 space-y-1.5 font-type text-sm text-paper/85">
            <div className="flex justify-between gap-6">
              <dt>TUE&ndash;THU</dt>
              <dd>5:30&ndash;10PM</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt>FRI&ndash;SAT</dt>
              <dd>5:30&ndash;11PM</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt>SUN</dt>
              <dd>5&ndash;9PM</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt>MON</dt>
              <dd>CLOSED</dd>
            </div>
          </dl>
        </div>

        <div>
          <p className="font-poster text-sm tracking-[0.25em] text-terracotta">
            CONTACT
          </p>
          <div className="mt-3 space-y-1.5 font-body text-paper/85">
            <p>(718) 555-0132</p>
            <p>hello@savoria-bk.com</p>
            <div className="flex gap-4 pt-2 font-poster text-sm tracking-wide">
              <a href="#" className="hover:text-mustard">
                INSTAGRAM
              </a>
              <a href="#" className="hover:text-mustard">
                RESY
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t-2 border-paper/20 pt-6">
        <p className="font-type text-xs tracking-[0.2em] text-paper/50">
          © {new Date().getFullYear()} SAVORIA. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
