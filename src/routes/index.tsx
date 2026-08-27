import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Nav } from "../components/nav";
import { Footer } from "../components/footer";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const NAV_LINKS = [
  { label: "Services", to: "#services" },
  { label: "Showreel", to: "#reel" },
  { label: "Clients", to: "#clients" },
  { label: "Contact", to: "/contact-us" },
  { label: "CoELIB TV", to: "/tv" },
  { label: "About us", to: "/about-us" },
];

const SERVICES = [
  {
    n: "01",
    tag: "Broadcast",
    title: "CoELIB TV",
    copy: "The Perfect Alternative — original shows, live studio and on-demand programming.",
    cta: "Watch channel →",
    href: "/tv",
    image: "/images/coeliv tv.jpg",
  },
  {
    n: "02",
    tag: "Cinema",
    title: "Feature Film",
    copy: "End-to-end feature film production — direction, cinematography, post.",
    cta: "Start a project →",
    href: "mailto:media@coelib.org?subject=Inquiry%3A%20Feature%20Film",
    image: "/images/feature film.jpg",
  },
  {
    n: "03",
    tag: "Long-form",
    title: "Documentaries",
    copy: "Field-driven storytelling on food, energy, education and development.",
    cta: "Commission →",
    href: "mailto:media@coelib.org?subject=Inquiry%3A%20Documentaries",
    image: "/images/Documentaries.jpg",
  },
  {
    n: "04",
    tag: "Broadcast",
    title: "Live Event Coverage",
    copy: "Multi-cam live streams, graduations, conferences and summits.",
    cta: "Book crew →",
    href: "mailto:media@coelib.org?subject=Inquiry%3A%20Live%20Event%20Coverage",
    image: "/images/live event coverage.jpg",
  },
  {
    n: "05",
    tag: "Audio",
    title: "Sound Production",
    copy: "Music, voice-over, mixing and mastering in a treated studio.",
    cta: "Book studio →",
    href: "mailto:media@coelib.org?subject=Inquiry%3A%20Sound%20Production",
    image: "/images/sound production.jpg",
  },
  {
    n: "06",
    tag: "Contact",
    title: "Call Center Services",
    copy: "Outbound and inbound campaigns with trained multilingual agents.",
    cta: "Start campaign →",
    href: "mailto:media@coelib.org?subject=Inquiry%3A%20Call%20Center%20Services",
    image: "/images/call center Services.jpeg",
  },
  {
    n: "07",
    tag: "Identity",
    title: "Merchandise Branding",
    copy: "Brand design and merchandise — from print to fabricated collateral.",
    cta: "Get a quote →",
    href: "mailto:media@coelib.org?subject=Inquiry%3A%20Merchandise%20Branding",
    image: "/images/Merchandise branding.png",
  },
  {
    n: "08",
    tag: "Academy",
    title: "Short Courses",
    copy: "Hands-on training in media production, journalism and post.",
    cta: "Enroll →",
    href: "mailto:media@coelib.org?subject=Inquiry%3A%20Short%20Courses",
    image: "/images/short courses in media.jpg",
  },
];

// Only the videoId is needed for embeds — no more external hrefs
const SHOWREEL = [
  {
    tag: "#02 · Feature · 16:24",
    title: "Seeds of Change — Film",
    category: "Film",
    videoId: "PjRqSKAWaMM",
  },
  {
    tag: "#03 · Doc · 9:51",
    title: "Documentary in Kibra",
    category: "Documentary",
    videoId: "1XenFWCu_tU",
  },
  {
    tag: "#04 · Doc · WUR",
    title: "Feeding Cities — Kibera, Kenya",
    category: "Documentary",
    videoId: "2MYOUZdjKVs",
  },
];

const CLIENTS: { name: string; file: string; context?: string }[] = [
  {
    name: "European Union",
    context: "Development partner",
    file: "05eb13f1-931f-4088-aa6b-b34cef1da594/client-eu-flag.jpg",
  },
  {
    name: "CESAAM",
    context: "Research & innovation",
    file: "1b7adfe2-28f4-4522-a8d3-ca9d2c07f340/client-cesaam.png",
  },
  {
    name: "EU",
    context: "Development partner",
    file: "df736a5a-8d89-47a5-89c6-6355bc884258/client-eu.png",
  },
  { name: "3R Kenya", file: "505710cf-103b-495f-b4c2-4f3770fec64c/client-3r.png" },
  { name: "Legal Law", file: "74397778-907a-4b86-94ba-d37ebf274540/client-legal.png" },
  { name: "Utalii", file: "91d3ac74-b833-4346-80cd-3ed91d1c3096/client-utalii.png" },
  { name: "TV Channels", file: "d02a0af7-93ba-432d-8153-d9a0e2694247/client-tvch.png" },
  { name: "YEP", file: "748331f8-27e7-4009-b850-84afd64fb532/client-yep.jpg" },
  { name: "WUR", file: "290b7497-01a3-4478-8968-f3c7f009b29b/client-wur.jpg" },
  { name: "QPoint", file: "cbc4b63d-adbb-446b-960b-130707c1957c/client-qpoint.png" },
  { name: "Maji Milele", file: "67113dc9-ba6b-48f3-a437-816efca6635b/client-majimilele.png" },
  { name: "UNDP", file: "6a329d57-3210-4ea0-b209-69df8826f327/client-undp.png" },
  { name: "RUFORUM", file: "28b08226-f6c0-42e3-91bc-a200c593a537/client-ruforum.png" },
  { name: "CoELIB", file: "87212681-fb96-4e5f-a5cb-f877c82a9e6c/client-coelib.png" },
  { name: "CDI", file: "924df761-5a5e-487e-b4ab-f36d28e7a955/client-cdi.jpg" },
  { name: "Amkeni", file: "78a13554-ce80-422b-88fc-b059638b82c1/client-amkeni.png" },
];

const CLIENT_ASSET_BASE = "https://coelib.lovable.app/__l5e/assets-v1/";

const TICKER_ITEMS = [
  "Broadcast",
  "Film",
  "Documentary",
  "Live Streaming",
  "Sound",
  "Voice-Over",
  "Call Center",
  "Merchandise",
  "Short Courses",
  "The Perfect Choice",
];

function HomePage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [videoFilter, setVideoFilter] = useState("All");

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  return (
    <div className="min-h-screen bg-coelib-bg text-coelib-fg">
      <Nav links={NAV_LINKS} />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pt-24">
        <p className="eyebrow text-xs uppercase text-coelib-accent">
          Vol. 07 — Broadcast · Film · Sound · Story
        </p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] sm:text-7xl">
          …the <em className="italic text-coelib-accent">Perfect</em> Choice.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-coelib-muted">
          CoELIB Media provides creative and trusted media services that transform lives and
          influence national and global development — from broadcast television to feature film,
          sound and story.
        </p>

        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
          <a
            href="/tv"
            className="rounded-full bg-coelib-accent px-6 py-3 text-coelib-bg transition hover:brightness-110"
          >
            Watch CoELIB TV →
          </a>
          <a
            href="#reel"
            className="rounded-full border border-coelib-rule px-6 py-3 transition hover:border-coelib-fg"
          >
            The Showreel
          </a>
          <a
            href="#services"
            className="rounded-full border border-coelib-rule px-6 py-3 transition hover:border-coelib-fg"
          >
            Eight services →
          </a>
        </div>

        <div className="mt-6 inline-flex items-center gap-2 eyebrow text-xs uppercase text-coelib-muted">
          <span className="tally h-2 w-2 rounded-full bg-coelib-accent" /> On Air · Season 02 —
          <a href="/tv" className="ml-1 text-coelib-accent hover:underline">
            Watch schedule →
          </a>
        </div>

        <dl className="coelib-card mt-16 grid max-w-lg grid-cols-3 gap-8 rounded-2xl p-6">
          {[
            ["12+", "Years"],
            ["40+", "Clients"],
            ["9", "Countries"],
          ].map(([n, label]) => (
            <div key={label}>
              <dt className="font-display text-4xl">{n}</dt>
              <dd className="eyebrow mt-1 text-xs uppercase text-coelib-blue">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Ticker */}
      <div className="overflow-hidden border-y border-coelib-rule bg-coelib-elevated py-4">
        <div className="flex animate-[scroll_30s_linear_infinite] gap-6 whitespace-nowrap eyebrow text-sm uppercase text-coelib-muted">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-6">
              {item} <span className="text-coelib-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-24">
        <p className="eyebrow text-xs uppercase text-coelib-accent">§ 01 — Capabilities</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl sm:text-5xl">
          Eight rooms. <em className="italic text-coelib-accent">One studio.</em>
        </h2>
        <p className="mt-4 max-w-xl text-coelib-muted">
          From the newsroom to the sound booth, the edit suite to the contact floor — every service
          under one roof at Egerton.
        </p>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-coelib-rule bg-coelib-rule sm:grid-cols-2">
          {SERVICES.map((s) => (
            <a
              key={s.n}
              href={s.href}
              className="group flex flex-col justify-between gap-6 bg-coelib-bg p-8 transition hover:bg-coelib-elevated"
            >
              <div className="overflow-hidden">
                <img
                  src={s.image}
                  alt=""
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="flex items-start justify-between">
                <span className="eyebrow text-xs text-coelib-muted">
                  {s.n} · {s.tag}
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm text-coelib-muted">{s.copy}</p>
              </div>
              <span className="text-sm font-medium text-coelib-accent opacity-0 transition group-hover:opacity-100">
                {s.cta}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Showreel */}
      <section id="reel" className="border-t border-coelib-rule bg-coelib-elevated">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="eyebrow text-xs uppercase text-coelib-accent">§ 02 — Selected Work</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-5xl">
              The <em className="italic text-coelib-accent">Showreel.</em>
            </h2>
            <a
              href="https://www.youtube.com/channel/UCxdlpFzSNU6VGHwp4fV9ZSA"
              className="text-sm font-medium text-coelib-accent"
            >
              Subscribe · CoELIB-Egerton →
            </a>
          </div>

          <div className="mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-coelib-rule">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/YIDeOXI8i18"
              title="CoELIB Media Showreel"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter selected work">
            {["All", "Film", "Documentary", "Live", "Sound"].map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setVideoFilter(filter)}
                className={`rounded-full border px-4 py-2 text-xs uppercase transition ${videoFilter === filter ? "border-coelib-accent text-coelib-accent" : "border-coelib-rule text-coelib-muted hover:border-coelib-fg"}`}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {SHOWREEL.filter((item) => videoFilter === "All" || item.category === videoFilter).map(
              (item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveVideo(item.videoId)}
                  className="group rounded-xl border border-coelib-rule p-5 text-left transition hover:border-coelib-fg"
                >
                  <p className="eyebrow text-xs text-coelib-muted">{item.tag}</p>
                  <p className="mt-2 font-display text-lg">{item.title}</p>
                  <span className="mt-3 inline-block text-sm font-medium text-coelib-accent opacity-0 transition group-hover:opacity-100">
                    ▶ Play here →
                  </span>
                </button>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="mx-auto max-w-3xl px-6 py-24">
        <p className="eyebrow text-xs uppercase text-coelib-accent">§ 03 — Manifesto</p>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl">
          Media that <em className="italic text-coelib-accent">moves</em> a country.
        </h2>
        <p className="mt-6 text-coelib-muted">
          We are a full-service media house born inside Egerton University — trained in journalism,
          cinema and sound, and trusted by the EU, UNDP, Wageningen University, RUFORUM and a
          growing roster of global partners.
        </p>
        <p className="mt-4 text-coelib-muted">
          Every project runs through one studio and one team. That is why our films look consistent,
          our streams stay up, and our clients come back. Broadcast quality — with a public-service
          soul.
        </p>
      </section>

      {/* Clients */}
      <section id="clients" className="border-t border-coelib-rule">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="eyebrow text-xs uppercase text-coelib-accent">§ 04 — Trusted by</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            Happy <em className="italic text-coelib-accent">clients.</em>
          </h2>

          <div className="mt-10 grid grid-cols-3 items-center gap-8 opacity-80 sm:grid-cols-4 md:grid-cols-6">
            {CLIENTS.map((c) => (
              <figure key={c.name} className="text-center">
                <div className="overflow-hidden">
                  <img
                    src={`${CLIENT_ASSET_BASE}${c.file}`}
                    alt={c.name}
                    className="mx-auto h-10 w-auto object-contain transition duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-2 text-[10px] uppercase tracking-wide text-coelib-muted">
                  {c.context ?? "Selected partner"}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-coelib-rule bg-coelib-elevated">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="eyebrow text-xs uppercase text-coelib-accent">§ 05 — Start a project</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl sm:text-5xl">
            Let&apos;s make <em className="italic text-coelib-accent">something worth</em> watching.
          </h2>

          <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
            <a
              href="mailto:media@coelib.org"
              className="rounded-full bg-coelib-accent px-6 py-3 text-coelib-bg transition hover:brightness-110"
            >
              media@coelib.org →
            </a>
            <a
              href="tel:+254711082443"
              className="rounded-full border border-coelib-rule px-6 py-3 transition hover:border-coelib-fg"
            >
              +254 711 082 443
            </a>
          </div>

          <div className="mt-10 text-sm text-coelib-muted">
            <p className="eyebrow text-xs uppercase text-coelib-fg">Address</p>
            <p className="mt-2">
              P.O. Box 536, 20116
              <br />
              Egerton University, Njoro
              <br />
              Kenya
            </p>
          </div>
        </div>
      </section>

      <Footer />

      {/* Inline video modal — plays onsite instead of redirecting to YouTube */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label="CoELIB Media video player"
        >
          <div
            className="aspect-video w-full max-w-3xl overflow-hidden rounded-2xl border border-coelib-rule"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              title="CoELIB Media video"
              loading="lazy"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            className="absolute right-6 top-6 rounded-full border border-coelib-rule px-4 py-2 text-sm text-coelib-fg hover:border-coelib-fg"
          >
            Close ✕
          </button>
        </div>
      )}
    </div>
  );
}
