"use client";

import { useState } from "react";

export default function Reservation() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [tableNumber, setTableNumber] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [party, setParty] = useState("2");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      date: form.get("date"),
      time: form.get("time"),
      phone: form.get("contact"),
      partySize: party,
    };

    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Try again.");
        setStatus("error");
        return;
      }

      setConfirmation(data.id);
      setTableNumber(data.tableNumber ?? null);
      setStatus("done");
    } catch {
      setError("Couldn't reach the kitchen. Check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <section
      id="reserve"
      className="halftone relative overflow-hidden bg-mustard px-6 py-28 md:px-10"
    >
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="font-poster text-base tracking-[0.3em] text-ink">
          BOOK A TABLE
        </p>
        <h2 className="mt-3 font-poster text-6xl text-ink md:text-7xl">
          BIGLIETTO D&rsquo;INGRESSO
        </h2>
        <p className="mt-2 font-script text-3xl text-campari">
          admit one party to the hearth
        </p>
      </div>

      <div className="relative mx-auto mt-14 max-w-2xl">
        <div className="flex flex-col border-4 border-ink shadow-[8px_8px_0_#2B2420] sm:flex-row">
          <div className="relative flex-1 bg-paper px-7 py-8 sm:px-9 sm:py-10">
            <div className="flex items-baseline justify-between">
              <span className="font-script text-3xl text-ink">Savoria</span>
              <span className="font-type text-xs tracking-[0.2em] text-ink/60">
                {confirmation ? `NO. ${confirmation}` : "NO. ———"}
              </span>
            </div>

            {status !== "done" ? (
              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-2 gap-4">
                <label className="col-span-2 flex flex-col gap-1">
                  <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
                    NAME
                  </span>
                  <input
                    required
                    type="text"
                    name="name"
                    className="border-b-2 border-ink/40 bg-transparent py-1.5 font-body text-ink outline-none focus:border-terracotta"
                    placeholder="Your name"
                  />
                </label>

                <label className="col-span-2 flex flex-col gap-1">
                  <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
                    EMAIL
                  </span>
                  <input
                    type="email"
                    name="email"
                    className="border-b-2 border-ink/40 bg-transparent py-1.5 font-body text-ink outline-none focus:border-terracotta"
                    placeholder="you@email.com"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
                    CONTACT
                  </span>
                  <input
                    required
                    type="text"
                    name="contact"
                    className="border-b-2 border-ink/40 bg-transparent py-1.5 font-body text-ink outline-none focus:border-terracotta"
                    placeholder="555-555-5555"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
                    DATE
                  </span>
                  <input
                    required
                    type="date"
                    name="date"
                    className="border-b-2 border-ink/40 bg-transparent py-1.5 font-body text-ink outline-none focus:border-terracotta"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
                    TIME
                  </span>
                  <input
                    required
                    type="time"
                    name="time"
                    className="border-b-2 border-ink/40 bg-transparent py-1.5 font-body text-ink outline-none focus:border-terracotta"
                  />
                </label>

                <label className="col-span-2 flex flex-col gap-1">
                  <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
                    PARTY SIZE
                  </span>
                  <select
                    value={party}
                    onChange={(e) => setParty(e.target.value)}
                    className="border-b-2 border-ink/40 bg-transparent py-1.5 font-body text-ink outline-none focus:border-terracotta"
                  >
                    {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </label>

                {status === "error" && error && (
                  <p
                    role="alert"
                    className="col-span-2 -mt-1 font-body text-sm text-campari"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="press col-span-2 mt-2 border-2 border-ink bg-ink px-6 py-3 font-poster text-lg tracking-wide text-paper disabled:opacity-60"
                >
                  {status === "loading" ? "BOOKING…" : "CONFIRM RESERVATION"}
                </button>
              </form>
            ) : (
              <div className="relative mt-6 flex flex-col items-start gap-2 py-4">
                <div className="stamp absolute right-2 top-2 flex h-20 w-20 items-center justify-center rounded-full border-4 border-campari text-center font-poster text-[10px] leading-tight tracking-wide text-campari">
                  CONFIRMED
                </div>
                <p className="font-script text-3xl text-ink">Table held.</p>
                <p className="font-body text-ink/80">
                  Confirmation {confirmation} — we&rsquo;ll text a reminder
                  shortly. See you by the fire for {party}{" "}
                  {party === "1" ? "guest" : "guests"}.
                </p>
              </div>
            )}
          </div>

          <div
            className="relative hidden w-0 border-l-4 border-dashed border-ink sm:block"
            aria-hidden="true"
          >
            <span className="absolute -left-[10px] -top-[10px] h-5 w-5 rounded-full bg-mustard" />
            <span className="absolute -bottom-[10px] -left-[10px] h-5 w-5 rounded-full bg-mustard" />
          </div>
          <div
            className="block h-0 w-full border-t-4 border-dashed border-ink sm:hidden"
            aria-hidden="true"
          />

          <div className="flex flex-row items-center justify-between bg-terracotta px-6 py-4 text-paper sm:w-36 sm:flex-col sm:items-center sm:justify-center sm:gap-3 sm:py-10">
            <span className="font-type text-xs tracking-[0.2em] [writing-mode:vertical-rl]">
              TABLE FOR {party}
            </span>
            <span className="font-poster text-2xl">
              {tableNumber ? `N.${tableNumber}` : "N.—"}
            </span>
          </div>
        </div>
      </div>

      <p className="relative mx-auto mt-8 max-w-md text-center font-body text-ink/80">
        For parties larger than eight, call us directly at (718) 555-0132.
      </p>
    </section>
  );
}