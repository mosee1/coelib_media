import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Nav } from "../components/nav";
import { Footer } from "../components/footer";

export const Route = createFileRoute("/tv")({
  component: TvPage,
});

const NAV_LINKS = [
  { label: "Shows", to: "#shows" },
  { label: "Season 02", to: "#season2" },
  { label: "About", to: "#about" },
  { label: "Contact", to: "/contact-us" },
];

// videoId replaces href — used for the inline player instead of linking out to YouTube
const SEASON_01 = [
  {
    n: "01",
    title: "News on Friday",
    host: "with Caleb Koyo",
    tag: "Newsroom",
    videoId: "BH412kp0hsQ",
    image: "/images/news on friday.jpg",
  },
  {
    n: "02",
    title: "Zungumza",
    host: "with Gabriel Kanja",
    tag: "Conversation",
    videoId: "Y-AgAN1RUjo",
    image: "/images/zungumza.jpg",
  },
  {
    n: "03",
    title: "International Local",
    host: "with Mayomi, Koyo & DJ Fiasco",
    tag: "Music",
    videoId: "K6lZFcPHH-s",
    image: "/images/International Local.jpeg",
  },
  {
    n: "04",
    title: "Kilimo Bora",
    host: "with Emily Mbai",
    tag: "Agri-tech",
    videoId: "r7zBjFriSbk",
    image: "/images/kilimo bora.jpeg",
  },
  {
    n: "05",
    title: "Biz Yako",
    host: "with Wakesho",
    tag: "Business",
    videoId: "DqSN4OAyuoI",
    image: "/images/biz yako.png",
  },
  {
    n: "06",
    title: "Campomanic",
    host: "with Mercy Okore",
    tag: "Campus life",
    videoId: "qBaDuuamShk",
    image: "/images/campomanic.jpeg",
  },
];

const CAST_ASSET_BASE = "https://coelib.lovable.app/__l5e/assets-v1/";

const SEASON_02_CAST = [
  {
    n: "01",
    name: "Gift Masaka",
    blurb: "Tech mind with an eye on the science that makes daily life work.",
    file: "d970ec89-f1bf-4453-a1ab-c79f4c1d4fa3/h-gift.jpeg",
  },
  {
    n: "02",
    name: "Bosire Keng'aya",
    blurb: "The face of mental stability. A survivor telling the truth of it.",
    file: "3ca7fcc6-5f30-4752-9178-70ec7bdc98f4/h-bosire.jpeg",
  },
  {
    n: "03",
    name: "Leakey Muiruri",
    blurb: "A prolific storyteller digging to the end-roots of humanity.",
    file: "84964a7c-b27f-49c9-acb0-531294936b97/h-leakey.jpeg",
  },
  {
    n: "04",
    name: "Rose Maina",
    blurb: "All about growth — the metamorphosis into a better self.",
    file: "b266878e-22de-488c-9ee9-8df625a382b5/h-rose.jpeg",
  },
  {
    n: "05",
    name: "Elah Magondu",
    blurb: "Practical, quick, and gifted with sound common sense.",
    file: "9d5b5af4-04c0-4aaa-b3a8-e6507b4ebd0b/h-elah.jpeg",
  },
  {
    n: "06",
    name: "Gloria Kennedy",
    blurb: "Extrovert. Cordial. Takes every opportunity to glitz.",
    file: "109980ae-4e86-421e-bf4c-a2c8b00c714d/h-gloria.jpeg",
  },
  {
    n: "07",
    name: "Cynety Kwamboka",
    blurb: "Literature-enthusiast. Lives to hear and tell a story.",
    file: "6aad072e-646f-4646-b2cc-8b71ee9cdd94/h-cynety.jpeg",
  },
  {
    n: "08",
    name: "Clinton Odhiambo",
    blurb: "Believes fun and laughter are the best medicine for society.",
    file: "072e0ac1-c216-4617-93d0-0efbf163d7db/h-clinton.jpeg",
  },
  {
    n: "09",
    name: "Ann Wambui",
    blurb: "Witty and tenacious. Values authenticity and servant leadership.",
    file: "67f5c689-cdb9-4a68-bc80-b9dd93ea04fe/h-ann.jpeg",
  },
];

const TICKER_ITEMS = [
  "On Air",
  "Season 02 — Now Casting",
  "The Perfect Alternative",
  "Original Programming",
  "Egerton University",
  "CoELIB Media",
];

function TvPage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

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
      <Nav brand="CoELIB Media / TV" links={NAV_LINKS} />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pt-24">
        <div className="flex flex-wrap items-center gap-3 eyebrow text-xs uppercase text-coelib-muted">
          <span className="inline-flex items-center gap-2 text-coelib-accent">
            <span className="tally h-2 w-2 rounded-full bg-coelib-accent" /> On Air ·{" "}
          </span>
          <a href="https://www.youtube.com/@CoELIBTV" className="text-coelib-accent">
            Watch Live →
          </a>
        </div>

        <p className="mt-6 eyebrow text-xs uppercase text-coelib-muted">
          Est. 2018 · Broadcast · Egerton University · Vol. 02 / Issue 01
        </p>

        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] sm:text-7xl">
          The <em className="italic text-coelib-accent">perfect</em> alternative.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-coelib-muted">
          CoELIB TV is an online television channel promoting young talent and empowering the
          creative industry through original media — conversation, news, music, and stories from the
          next generation.
        </p>

        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
          <a
            href="#shows"
            className="rounded-full bg-coelib-accent px-6 py-3 text-coelib-bg transition hover:brightness-110"
          >
            Browse Season 01 ↗
          </a>
          <a
            href="#season2"
            className="rounded-full border border-coelib-rule px-6 py-3 transition hover:border-coelib-fg"
          >
            Meet Season 02 Cast
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl border border-coelib-rule bg-coelib-elevated p-5">
          <span className="eyebrow flex items-center gap-2 text-xs uppercase text-coelib-accent">
            Currently <span className="tally h-2 w-2 rounded-full bg-coelib-accent" /> Live
          </span>
          <div>
            <p className="font-display text-lg">News on Friday</p>
            <p className="text-sm text-coelib-muted">with Caleb Koyo · Ch. 001 · S01</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveVideo("BH412kp0hsQ")}
            className="ml-auto text-sm font-medium text-coelib-accent"
          >
            Tune in →
          </button>
        </div>

        <dl className="coelib-card mt-12 grid max-w-lg grid-cols-3 gap-8 rounded-2xl p-6">
          {[
            ["06", "Shows"],
            ["09", "Cast S2"],
            ["12", "Trainees"],
          ].map(([n, label]) => (
            <div key={label}>
              <dt className="font-display text-4xl">{n}</dt>
              <dd className="eyebrow mt-1 text-xs uppercase text-coelib-muted">{label}</dd>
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

      {/* Season 01 */}
      <section id="shows" className="mx-auto max-w-6xl px-6 py-24">
        <p className="eyebrow text-xs uppercase text-coelib-accent">Season 01 — The Archive</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl sm:text-5xl">
          All about <em className="italic text-coelib-accent">the first run.</em>
        </h2>
        <p className="mt-4 max-w-xl text-coelib-muted">
          Six original programs. One studio. A generation of young creatives proving what campus
          media can become.
        </p>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-coelib-rule bg-coelib-rule sm:grid-cols-2">
          {SEASON_01.map((s) => (
            <li key={s.n}>
              <button
                type="button"
                onClick={() => setActiveVideo(s.videoId)}
                className="group flex w-full items-center justify-between gap-4 bg-coelib-bg p-6 text-left transition hover:bg-coelib-elevated"
              >
                <div className="h-40 w-40 shrink-0 overflow-hidden rounded-lg sm:h-32 sm:w-48">
                  <img
                    src={s.image}
                    alt={`${s.title} programme`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <p className="eyebrow text-xs text-coelib-muted">
                    {s.n} · {s.tag}
                  </p>
                  <p className="mt-1 truncate font-display text-xl">{s.title}</p>
                  <p className="truncate text-sm text-coelib-muted">{s.host}</p>
                </div>
                <span className="text-coelib-accent opacity-0 transition group-hover:opacity-100">
                  Watch ▸
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      {/* Season 02 cast */}
      <section id="season2" className="border-t border-coelib-rule bg-coelib-elevated">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="eyebrow text-xs uppercase text-coelib-accent">
            Now Introducing — Season 02
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl sm:text-5xl">
            Meet the <em className="italic text-coelib-accent">class of 02.</em>
          </h2>
          <p className="mt-4 max-w-2xl text-coelib-muted">
            After weeks of shortlisting and interviewing potential creatives from the Egerton
            University community, CoELIB TV Season 02 comprises eight core creatives — a true
            representation of raw talent, enthusiasm and passion for film &amp; TV. Attached to
            them, twelve trainees begin their journey to prove they belong in the A-team.
          </p>

          <dl className="mt-8 grid max-w-md grid-cols-3 gap-8">
            {[
              ["08", "Core creatives"],
              ["12", "In training"],
              ["01", "A-team"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="font-display text-3xl">{n}</dt>
                <dd className="eyebrow mt-1 text-xs uppercase text-coelib-muted">{label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {SEASON_02_CAST.map((c) => (
              <div
                key={c.name}
                className="overflow-hidden rounded-2xl border border-coelib-rule bg-coelib-bg"
              >
                <img
                  src={`${CAST_ASSET_BASE}${c.file}`}
                  alt={c.name}
                  className="h-56 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-5">
                  <p className="eyebrow text-xs text-coelib-muted">
                    {c.n} / {SEASON_02_CAST.length}
                  </p>
                  <p className="mt-2 text-sm text-coelib-muted">{c.blurb}</p>
                  <p className="mt-3 font-display text-lg">{c.name}</p>
                  <p className="eyebrow text-xs uppercase text-coelib-accent">
                    Season 02 · Creative →
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio note */}
      <section id="about" className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="eyebrow text-xs uppercase text-coelib-accent">A note from the studio</p>
        <p className="mt-4 font-display text-2xl leading-relaxed sm:text-3xl">
          We are building the newsroom, the stage and the studio for a generation that refuses to
          wait its turn. Tune in.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium">
          <a
            href="https://www.youtube.com/@CoELIBTV"
            className="rounded-full bg-coelib-accent px-6 py-3 text-coelib-bg transition hover:brightness-110"
          >
            Subscribe · YouTube Channel →
          </a>
          <a
            href="/about-us"
            className="rounded-full border border-coelib-rule px-6 py-3 transition hover:border-coelib-fg"
          >
            Read · About CoELIB →
          </a>
        </div>
      </section>

      <Footer note="The perfect alternative · Egerton University" />

      {/* Inline video modal — plays onsite instead of redirecting to YouTube */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label="CoELIB TV video player"
        >
          <div
            className="aspect-video w-full max-w-3xl overflow-hidden rounded-2xl border border-coelib-rule"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              title="CoELIB TV episode"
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
