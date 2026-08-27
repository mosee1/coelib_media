import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "../components/nav";
import { Footer } from "../components/footer";

export const Route = createFileRoute("/about-us")({ component: AboutPage });

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "TV", to: "/tv" },
  { label: "Contact", to: "/contact-us" },
];

const CAPABILITIES = [
  ["01", "Video production", "Films, documentaries, television and digital stories."],
  ["02", "Audio production", "Voice-over, music, podcasts and broadcast sound."],
  ["03", "Events & live coverage", "Multi-camera coverage, streaming and public address."],
  ["04", "Communication campaigns", "Strategic, social and online marketing for impact."],
  ["05", "Photography & branding", "Corporate photography, design and merchandise."],
  ["06", "Training & mentorship", "Short courses, journalism mentorship and internships."],
];

const TEAM = [
  {
    name: "Victor Otieno",
    role: "Head of Department",
    image: "/images/victor-2-717x829.jpeg",
    bio: "Over the last 10 years, Victor has been in the forefront of ensuring that the department provides creative and trusted media services that transform lives and influence national and global development.",
  },
  {
    name: "Lucy Muhambe",
    role: "Legal & Gender Officer",
    image: "/images/lucy muhambe.jpg",
    bio: "Lucy creates an enabling environment by examining how social norms and power structures impact the lives and opportunities available to clients and creatives at CoELIB Media.",
  },
  {
    name: "Moses Irungu",
    role: "Audio-Visual Content Producer",
    image: "/images/moses irungu.jpeg",
    bio: "As a beneficiary of the MultiChoice Talent Factory, Irungu supports and develops new talent in the ever-changing creative film and TV industry while bringing authenticity and emotion to African stories.",
  },
  {
    name: "Kevin Kimani",
    role: "Creative Team",
    image: "/images/kevin kimani.jpg",
  },
  {
    name: "Roksana Gichia",
    role: "Communications & Media Engagement",
    image: "/images/roskana gichia.jpeg",
  },
  {
    name: "Wallace Abade",
    role: "Creative Team",
    image: "/images/wallace abade.jpeg",
  },
  {
    name: "Brill Okoth",
    role: "Creative Team",
    image: "/images/brill okoth.jpg",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-coelib-bg text-coelib-fg">
      <Nav links={NAV_LINKS} />
      <main>
        <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <p className="eyebrow text-xs uppercase text-coelib-accent">§ About CoELIB Media</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.05] sm:text-7xl">
            Amplifying voices. <em className="italic text-coelib-accent">Shaping narratives.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-coelib-muted">
            CoELIB Media is a dynamic media, communication and advocacy unit within the Centre of
            Excellence in Livestock Innovation and Business at Egerton University, Kenya. We deliver
            creative and trusted media services that transform lives and influence national and
            global development.
          </p>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow text-xs uppercase text-coelib-accent">Who we are</p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl">
                One studio. <em className="italic text-coelib-accent">Every medium.</em>
              </h2>
              <p className="mt-6 text-coelib-muted">
                Born as CoELIB&apos;s agri-journalism media arm in 2015, we have grown into a
                full-service production house for television, film, documentaries, events, audio,
                photography, digital campaigns and training.
              </p>
              <p className="mt-4 text-coelib-muted">
                Our team works from Egerton University in Njoro, connecting research and innovation
                with the people and stories that matter.
              </p>
            </div>
            <div className="coelib-card rounded-2xl p-6 sm:p-8">
              <p className="eyebrow text-xs uppercase text-coelib-accent">Our vision</p>
              <p className="mt-4 font-display text-2xl leading-relaxed">
                A thriving media sector that informs, empowers and is creative and trusted.
              </p>
              <p className="mt-8 eyebrow text-xs uppercase text-coelib-accent">Our purpose</p>
              <p className="mt-4 text-sm leading-relaxed text-coelib-muted">
                To amplify voices, advance impactful communication and create media that moves a
                country.
              </p>
            </div>
          </div>

          <div className="mt-20">
            <p className="eyebrow text-xs uppercase text-coelib-accent">What we do</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Creative, capable and <em className="italic text-coelib-accent">trusted.</em>
            </h2>
            <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-coelib-rule bg-coelib-rule sm:grid-cols-2 lg:grid-cols-3">
              {CAPABILITIES.map(([number, title, copy]) => (
                <div key={number} className="bg-coelib-bg p-6">
                  <p className="eyebrow text-xs text-coelib-accent">{number}</p>
                  <h3 className="mt-3 font-display text-xl">{title}</h3>
                  <p className="mt-2 text-sm text-coelib-muted">{copy}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <p className="eyebrow text-xs uppercase text-coelib-accent">
              The people behind the work
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Meet the <em className="italic text-coelib-accent">team.</em>
            </h2>
            <p className="mt-4 max-w-2xl text-coelib-muted">
              A cross-functional team of producers, storytellers, technical specialists and
              communicators bringing every production from idea to screen.
            </p>
            <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-coelib-rule bg-coelib-rule sm:grid-cols-2 lg:grid-cols-3">
              {TEAM.map((member) => (
                <article key={member.name} className="group overflow-hidden bg-coelib-bg">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    className="h-64 w-full object-cover object-top transition duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <h3 className="font-display text-xl">{member.name}</h3>
                    <p className="mt-2 eyebrow text-xs uppercase text-coelib-accent">
                      {member.role}
                    </p>
                    {member.bio && (
                      <p className="mt-4 text-sm leading-relaxed text-coelib-muted">{member.bio}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <dl className="mt-16 grid gap-8 border-y border-coelib-rule py-8 sm:grid-cols-3">
            <div>
              <dt className="font-display text-3xl">2015</dt>
              <dd className="eyebrow mt-1 text-xs uppercase text-coelib-muted">
                Media arm established
              </dd>
            </div>
            <div>
              <dt className="font-display text-3xl">Egerton · Njoro</dt>
              <dd className="eyebrow mt-1 text-xs uppercase text-coelib-muted">Home</dd>
            </div>
            <div>
              <dt className="font-display text-3xl">9 countries</dt>
              <dd className="eyebrow mt-1 text-xs uppercase text-coelib-muted">Production reach</dd>
            </div>
          </dl>

          <div className="mt-16">
            <h2 className="font-display text-3xl sm:text-4xl">Start a project with us.</h2>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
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
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
