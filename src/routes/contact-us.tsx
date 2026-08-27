import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "../components/nav";
import { Footer } from "../components/footer";

export const Route = createFileRoute("/contact-us")({ component: ContactPage });

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about-us" },
  { label: "CoELIB TV", to: "/tv" },
];

function ContactPage() {
  return (
    <div className="min-h-screen bg-coelib-bg text-coelib-fg">
      <Nav links={NAV_LINKS} />
      <main className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <p className="eyebrow text-xs uppercase text-coelib-accent">§ Contact us</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] sm:text-7xl">
          Let&apos;s make something <em className="italic text-coelib-accent">worth watching.</em>
        </h1>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <section>
            <h2 className="font-display text-3xl">Get in touch.</h2>
            <div className="mt-8 space-y-8 text-coelib-muted">
              <div>
                <p className="eyebrow text-xs uppercase text-coelib-accent">Address</p>
                <p className="mt-2">
                  536, 20116
                  <br />
                  Egerton University, Njoro
                </p>
              </div>
              <div>
                <p className="eyebrow text-xs uppercase text-coelib-accent">Contacts</p>
                <p className="mt-2">
                  <a
                    className="text-coelib-fg hover:text-coelib-accent"
                    href="mailto:media@coelib.org"
                  >
                    media@coelib.org
                  </a>
                  <br />
                  <a className="text-coelib-fg hover:text-coelib-accent" href="tel:+254711082443">
                    +254 711 082 443/4
                  </a>
                </p>
              </div>
            </div>
          </section>
          <section className="coelib-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-3xl">Send feedback.</h2>
            <p className="mt-3 text-sm text-coelib-muted">
              Please send us your ideas and suggestions. Any feedback is appreciated.
            </p>
            <form
              action="mailto:media@coelib.org"
              method="post"
              encType="text/plain"
              className="mt-6 space-y-4"
            >
              <label className="block text-sm">
                <span className="mb-2 block text-coelib-muted">Your name</span>
                <input
                  name="name"
                  required
                  className="w-full rounded-lg border border-coelib-rule bg-coelib-bg px-4 py-3 text-coelib-fg"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-2 block text-coelib-muted">Email address</span>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-coelib-rule bg-coelib-bg px-4 py-3 text-coelib-fg"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-2 block text-coelib-muted">Your feedback</span>
                <textarea
                  name="feedback"
                  required
                  rows={5}
                  className="w-full resize-y rounded-lg border border-coelib-rule bg-coelib-bg px-4 py-3 text-coelib-fg"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-coelib-accent px-6 py-3 text-sm font-medium text-coelib-bg transition hover:brightness-110"
              >
                Send feedback →
              </button>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
