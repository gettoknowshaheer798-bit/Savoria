"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/private-events", label: "Private Events" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape key
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Prevent body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-30 border-b-4 border-ink">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <Link href="/" className="font-script text-4xl leading-none text-ink">
            Savoria
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 font-poster text-lg tracking-wide text-ink md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`transition-colors hover:text-terracotta ${
                  pathname === link.href ? "text-terracotta" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#reserve"
              className="press border-2 border-ink bg-campari px-4 py-2 font-poster text-lg tracking-wide text-paper"
            >
              Reserve
            </Link>

            {/* Hamburger button — mobile only */}
            <button
              id="mobile-menu-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] border-2 border-ink bg-paper md:hidden"
            >
              {/* Three bars that morph into X */}
              <span
                className={`block h-0.5 w-5 bg-ink transition-transform duration-200 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-ink transition-opacity duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-ink transition-transform duration-200 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-label="Navigation menu"
        aria-modal="true"
        aria-hidden={!open}
        className={`fixed inset-0 z-20 flex flex-col bg-paper pt-24 transition-opacity duration-200 md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Decorative top stripe */}
        <div className="h-2 w-full bg-terracotta" />

        <nav className="flex flex-1 flex-col items-center justify-center gap-2 px-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`w-full border-b-2 border-ink/20 py-5 text-center font-poster text-4xl tracking-[0.1em] text-ink transition-colors hover:text-terracotta ${
                pathname === link.href ? "text-terracotta" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/#reserve"
            onClick={() => setOpen(false)}
            className="press mt-8 w-full border-2 border-ink bg-campari py-4 text-center font-poster text-2xl tracking-wide text-paper"
          >
            Reserve a Table
          </Link>
        </nav>

        <p className="pb-10 text-center font-type text-xs tracking-widest text-ink/50">
          SAVORIA · BROOKLYN · EST. MMXXI
        </p>
      </div>
    </>
  );
}
