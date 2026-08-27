export function Footer({ note }: { note?: string }) {
  return (
    <footer className="border-t border-coelib-rule/80 bg-coelib-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 text-sm text-coelib-muted">
        <div className="grid gap-8 border-b border-coelib-rule pb-8 sm:grid-cols-3">
          <div>
            <p className="eyebrow text-xs uppercase text-coelib-accent">Contact</p>
            <p className="mt-3">media@coelib.org</p>
            <p className="mt-1">+254 711 082 443/4</p>
          </div>
          <div>
            <p className="eyebrow text-xs uppercase text-coelib-accent">Address</p>
            <p className="mt-3">
              536, 20116
              <br />
              Egerton University, Njoro
            </p>
          </div>
          <div>
            <p className="eyebrow text-xs uppercase text-coelib-accent">Feedback</p>
            <p className="mt-3">Please send us your ideas and suggestions.</p>
            <a href="/contact-us" className="mt-2 inline-block text-coelib-accent hover:underline">
              Share feedback →
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p>© {new Date().getFullYear()} CoELIB Media · Egerton University</p>
          <p className="eyebrow text-xs uppercase text-coelib-blue">
            {note ?? "Broadcasting from Njoro, Kenya"}
          </p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-3 eyebrow text-xs uppercase"
        >
          <a href="/#services" className="transition hover:text-coelib-fg">
            Services
          </a>
          <a href="/#reel" className="transition hover:text-coelib-fg">
            Showreel
          </a>
          <a href="/#clients" className="transition hover:text-coelib-fg">
            Clients
          </a>
          <a href="/contact-us" className="transition hover:text-coelib-fg">
            Contact
          </a>
          <a href="/tv" className="transition hover:text-coelib-fg">
            CoELIB TV
          </a>
          <a href="/about-us" className="transition hover:text-coelib-fg">
            About us
          </a>
        </nav>
      </div>
    </footer>
  );
}
