"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#dvoriste", label: "Dvorište" },
  { href: "#jelovnik", label: "Jelovnik" },
  { href: "#prica", label: "Priča" },
  { href: "#galerija", label: "Galerija" },
  { href: "#kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textColor = scrolled ? "var(--foreground)" : "var(--background)";

  return (
    <>
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(251, 243, 228, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 1px 0 var(--surface-line)" : "none",
        padding: scrolled ? "0.9rem 0" : "1.6rem 0",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#" className="font-display text-2xl tracking-tight transition-colors duration-500" style={{ color: textColor }}>
          Teatro <em className="italic" style={{ color: "var(--ember)" }}>Konoba</em>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.84rem] tracking-wide transition-colors duration-500 hover:text-[var(--ember)]"
              style={{ color: scrolled ? "var(--muted-foreground)" : "rgba(251, 243, 228, 0.85)" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#kontakt"
            className="rounded-full border px-5 py-2.5 text-[0.78rem] uppercase tracking-[0.12em] transition-all duration-300 hover:bg-[var(--ember)] hover:text-[var(--background)] hover:border-[var(--ember)]"
            style={{ borderColor: "var(--button-ghost-border)", color: scrolled ? "var(--ember)" : "var(--background)" }}
          >
            Rezerviraj stol
          </a>
        </nav>

        <button
          aria-label="Izbornik"
          className="md:hidden z-50 text-2xl transition-colors duration-500"
          style={{ color: open ? "var(--foreground)" : textColor }}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>

      <nav
        className={`md:hidden fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ background: "var(--background)" }}
      >
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display text-2xl"
            style={{ color: "var(--foreground)" }}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#kontakt"
          onClick={() => setOpen(false)}
          className="rounded-full px-6 py-3 text-sm uppercase tracking-[0.12em]"
          style={{ background: "var(--ember)", color: "var(--background)" }}
        >
          Rezerviraj stol
        </a>
      </nav>
    </>
  );
}
