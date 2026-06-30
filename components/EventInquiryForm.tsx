"use client";

import { useState } from "react";

export default function EventInquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      eventDate: form.get("eventDate"),
      guestCount: form.get("guestCount"),
      message: form.get("message"),
    };

    try {
      const res = await fetch("/api/inquiries", {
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
      setStatus("done");
    } catch {
      setError(
        "Couldn't reach the kitchen. Check your connection and try again."
      );
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="border-4 border-ink bg-paper px-7 py-10 text-center sm:px-9">
        <p className="font-script text-4xl text-campari">Grazie!</p>
        <p className="mt-3 font-body text-ink/80">
          Inquiry {confirmation} received — we&rsquo;ll follow up within two
          business days to talk dates and menus.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-5 border-4 border-ink bg-paper px-7 py-8 sm:grid-cols-2 sm:px-9 sm:py-10"
    >
      <label className="flex flex-col gap-1 sm:col-span-1">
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

      <label className="flex flex-col gap-1 sm:col-span-1">
        <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
          EMAIL
        </span>
        <input
          required
          type="email"
          name="email"
          className="border-b-2 border-ink/40 bg-transparent py-1.5 font-body text-ink outline-none focus:border-terracotta"
          placeholder="you@email.com"
        />
      </label>

      <label className="flex flex-col gap-1 sm:col-span-1">
        <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
          EVENT DATE
        </span>
        <input
          type="date"
          name="eventDate"
          className="border-b-2 border-ink/40 bg-transparent py-1.5 font-body text-ink outline-none focus:border-terracotta"
        />
      </label>

      <label className="flex flex-col gap-1 sm:col-span-1">
        <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
          GUEST COUNT
        </span>
        <input
          required
          type="number"
          name="guestCount"
          min={1}
          className="border-b-2 border-ink/40 bg-transparent py-1.5 font-body text-ink outline-none focus:border-terracotta"
          placeholder="e.g. 24"
        />
      </label>

      <label className="flex flex-col gap-1 sm:col-span-2">
        <span className="font-poster text-xs tracking-[0.2em] text-ink/70">
          TELL US ABOUT THE EVENT
        </span>
        <textarea
          name="message"
          rows={4}
          className="border-2 border-ink/40 bg-transparent p-3 font-body text-ink outline-none focus:border-terracotta"
          placeholder="Occasion, time of day, anything we should know"
        />
      </label>

      {status === "error" && error && (
        <p role="alert" className="sm:col-span-2 font-body text-sm text-campari">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="press sm:col-span-2 mt-1 border-2 border-ink bg-ink px-6 py-3 font-poster text-lg tracking-wide text-paper disabled:opacity-60"
      >
        {status === "loading" ? "SENDING…" : "SEND INQUIRY"}
      </button>
    </form>
  );
}
