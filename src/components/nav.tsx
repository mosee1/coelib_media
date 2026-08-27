import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export function Nav({
  brand = "CoELIB · Media",
  links,
}: {
  brand?: string;
  links: { label: string; to: string }[];
}) {
  const [open, setOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("coelib-theme");
      if (saved === "light") document.documentElement.classList.add("light");
      setLightMode(saved === "light");
    } catch {
      // Storage may be unavailable; keep the in-memory theme usable.
    }
  }, []);

  const toggleTheme = () => {
    const next = !lightMode;
    document.documentElement.classList.toggle("light", next);
    try {
      window.localStorage.setItem("coelib-theme", next ? "light" : "dark");
    } catch {
      // Storage may be blocked by the browser.
    }
    setLightMode(next);
  };
  return (
    <header className="sticky top-0 z-40 border-b border-coelib-rule/80 bg-coelib-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-lg tracking-tight text-coelib-accent">
          {brand}
        </Link>
        <nav
          className="hidden gap-8 eyebrow text-xs uppercase text-coelib-muted sm:flex"
          aria-label="Primary navigation"
        >
          {links.map((l) => (
            <a key={l.label} href={l.to} className="transition hover:text-coelib-blue">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded border border-coelib-rule px-3 py-2 text-xs uppercase text-coelib-muted transition hover:border-coelib-fg hover:text-coelib-fg"
            aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
          >
            {lightMode ? "☾ Dark" : "☼ Light"}
          </button>
          <button
            type="button"
            className="rounded border border-coelib-rule px-3 py-2 text-xs uppercase sm:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="border-t border-coelib-rule px-6 py-4 sm:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 eyebrow text-xs uppercase text-coelib-muted">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.to}
                onClick={() => setOpen(false)}
                className="transition hover:text-coelib-blue"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
