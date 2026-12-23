import { ArrowDownRight, ArrowUpRight, Code2, Megaphone, BarChart2 } from "lucide-react";
import psicologia from "./assets/psicologia.png";
import salong from "./assets/salong.png";
import snussidan from "./assets/snussidan.png";
import primanordic from"./assets/primanordic.png";

const projects = [
  {
    number: "01",
    title: "Psicólogo General Sanitario",
    type: "Webbutveckling + SEO",
    result: "Komplett webbprojekt för en legitimerad klinisk psykolog i Madrid. Sökordsanalys, on-page och teknisk SEO för att bygga organisk synlighet från noll. Tvåspråkig, GDPR-anpassad och integrerad med Cal.com för bokning.",
    liveUrl: "https://aaapsicologia.com",
    codeUrl: "https://github.com/linneanore",
    imgSrc: psicologia,
    imgAlt: "Psicólogo General Sanitario webbplats",
  },

      {
    number: "02",
    title: "Snussidan",
    type: "E-handel + Frontend",
    result: "Praktikprojekt på Prima Nordic Solutions: en webbshop i drift. Jag arbetade med produktbilder, copywriting, frontendkod, API-hantering och responsivitet.",
    liveUrl: "https://snussidan.se/",
    imgSrc: snussidan, 
    imgAlt: "Startsidan på webbshoppen Snussidan",
    imgPosition: "object-left-top",
  },

{
  number: "03",
  title: "Prima Nordic",
  type: "Webbdesign + Frontend",
  result: "Under praktiken på Prima Nordic tog jag fram den grafiska designen för webbyråns hemsida i Figma, där layout och visuellt uttryck fick ta form innan någon kod skrevs. Därefter påbörjade jag uppbyggnaden av sidan.",
  liveUrl: "https://primasolution.se/sv",
  imgSrc: primanordic,
  imgAlt: "Startsidan på webbyrån Prima Nordics hemsida",
},

  {
    number: "04",
    title: "Salon Booking Admin",
    type: "Fullstack App",
    result: "Fullstack adminpanel för salonger med kalender, bokningshantering och kundregister. Byggd med React, TypeScript och Supabase för att visa ett komplett flöde från frontend till API.",
    codeUrl: "https://github.com/linneanore/salon-booking-admin",
    imgSrc: salong,
    imgAlt: "Salon Booking Admin",
    imgPosition: "object-left-top",
  },
];

export default function App() {
  return (
    <main className="overflow-hidden" style={{ background: "var(--background)", color: "var(--foreground)" }}>

      {/* NAV */}
      <header style={{ borderBottom: "1px solid var(--border)" }} className="flex h-20 items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-display text-2xl" style={{ fontFamily: "'DM Serif Display', serif" }}>
          Linnea Nore
        </a>
        <nav className="flex items-center gap-5 text-xs font-semibold uppercase md:gap-9">
          <a className="hidden transition-opacity hover:opacity-50 sm:block" href="#work">Projekt</a>
          <a className="hidden transition-opacity hover:opacity-50 sm:block" href="#about">Om mig</a>
          <a
            className="pill-link"
            href="mailto:nore.linnea@hotmail.com"
            style={{ background: "var(--foreground)", color: "var(--background)" }}
          >
            Hör av dig <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="top"
        className="grid min-h-[calc(100vh-5rem)] grid-cols-1 lg:grid-cols-[1.05fr_.95fr]"
        style={{ background: "var(--lilac)" }}
      >
        <div className="flex flex-col justify-between px-5 py-14 md:px-10 md:py-16 lg:py-20">
          <p className="section-label">Digital marknadsförare × frontendutvecklare</p>
          <div className="my-16 max-w-3xl lg:my-8">
            <h1
              className="leading-[.85]"
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "clamp(4.4rem, 9vw, 9.5rem)",
              }}
            >
              Från idé till <br />publicering.
            </h1>
            <p className="mt-9 max-w-xl text-lg leading-relaxed md:text-2xl">
              Jag kombinerar grafisk produktion, copywriting och webbutveckling för att leverera innehåll som är genomarbetat och redo att publiceras.
            </p>
          </div>
          <a
            className="flex w-fit items-center gap-3 pb-2 text-sm font-bold uppercase"
            href="#work"
            style={{ borderBottom: "1px solid var(--foreground)" }}
          >
            Se utvalt arbete <ArrowDownRight size={18} />
          </a>
        </div>
        <div className="relative min-h-[68vh] overflow-hidden lg:min-h-0" style={{ background: "var(--coral)" }}>
          <img
            src="https://images.unsplash.com/photo-1547658719-da2b51169166?w=912&auto=format&fit=crop&q=80"
            width={912}
            height={1104}
            alt="Kreativ yrkesperson som arbetar vid en laptop"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute bottom-5 right-5 rounded-full px-5 py-3 text-xs font-bold uppercase"
            style={{ background: "var(--sun)" }}
          >
            Tillgänglig för projekt
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section
        id="about"
        className="grid lg:grid-cols-2"
        style={{ background: "var(--paper)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
      >
        <div className="p-5 md:p-10 lg:border-r" style={{ borderColor: "var(--border)" }}>
          <p className="section-label">Mitt arbetssätt</p>
          <h2
            className="mt-20 max-w-xl leading-none md:mt-36"
            style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            Strategi först.<br />
            <span style={{ fontStyle: "italic" }}>Alltid mänsklig.</span>
          </h2>
          <p className="mt-8 max-w-md leading-relaxed" style={{ color: "var(--muted-foreground)", fontSize: "1rem" }}>
  Med strategin som grund och människan i fokus tar jag idéer hela vägen till färdig leverans. Jag är noggrann i detaljerna, driven i genomförandet och följer upp resultatet.
</p>
        </div>
        <div className="grid divide-y" style={{ borderColor: "var(--border)" }}>
          <article className="p-6 md:p-10">
            <Megaphone strokeWidth={1.4} size={34} />
            <h3 className="mt-10" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.875rem" }}>
              Grafiskt innehåll
            </h3>
            <p className="mt-4 max-w-lg leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
              Bilder och material för webb och sociala medier, i verktyg som Figma, Canva och InDesign. Just nu utvecklar jag mig inom banners och produktblad.
            </p>
          </article>
          <article className="p-6 md:p-10">
            <Code2 strokeWidth={1.4} size={34} />
            <h3 className="mt-10" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.875rem" }}>
              Webb och e-handel
            </h3>
            <p className="mt-4 max-w-lg leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
             Från produktbild och text till teknisk SEO och WordPress. Jag bygger en digital närvaro som rankar, konverterar och håller över tid.
            </p>
          </article>
          <article className="p-6 md:p-10">
            <BarChart2 strokeWidth={1.4} size={34} />
            <h3 className="mt-10" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.875rem" }}>
              Marknadsföring och data
            </h3>
            <p className="mt-4 max-w-lg leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
              Kampanjer i Meta Ads, Google Ads och LinkedIn, uppföljda med Google Analytics. Nu vill jag växa inom innehåll för sociala medier och tränar genom egna konceptprojekt.
            </p>
          </article>
        </div>
      </section>

{/* TECH STACK */}
<section className="grid grid-cols-2 md:grid-cols-4" style={{ background: "var(--lilac)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
  {[
    { title: "Frontend", items: ["React", "TypeScript", "Tailwind", "HTML & CSS"] },
    { title: "Marketing", items: ["SEO", "Google Analytics", "Meta Ads", "Google Ads", "Wordpress"] },
    { title: "Design & innehåll", items: ["Figma", "Photoshop", "Canva", "Lighthouse", "InDesign", "Copywriting"] },
    { title: "Backend", items: ["Supabase", "Node.js", "API-integrationer", "Git"] },
  ].map((col) => (
    <div key={col.title} className="px-8 py-14" style={{ borderRight: "1px solid var(--border)" }}>
      <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "2rem", marginBottom: "1.5rem" }}>{col.title}</h3>
      <ul className="space-y-3">
        {col.items.map((item) => (
          <li key={item} style={{ fontSize: "0.85rem", fontWeight: 400, color: "var(--muted-foreground)", letterSpacing: "0.02em" }}>{item}</li>
        ))}
      </ul>
    </div>
  ))}
</section>

      {/* WORK */}
      <section id="work" className="px-5 py-20 md:px-10 md:py-28" style={{ background: "var(--background)" }}>
        <div className="mb-14 flex items-end justify-between pb-6" style={{ borderBottom: "1px solid var(--border)" }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(3rem, 8vw, 6rem)" }}>
            Utvalt arbete
          </h2>
          <span className="hidden text-xs font-bold uppercase md:block">2024 — 2026</span>
        </div>
        <div className="space-y-20 md:space-y-28">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`grid items-end gap-6 lg:grid-cols-12 ${index % 2 ? "lg:[&_.project-image]:order-2" : ""}`}
            >
              <div className="project-image group overflow-hidden lg:col-span-8">
                <img
                  src={project.imgSrc}
                  loading="lazy"
                  width={1408}
                  height={960}
                  alt={project.imgAlt}
                  className={`aspect-[1.47] w-full object-cover ${project.imgPosition || ''} transition-transform duration-700 group-hover:scale-[1.025]`}
                />
              </div>
              <div className="lg:col-span-4 lg:p-5">
                <span className="text-xs font-bold">/{project.number}</span>
                <h3
                  className="mt-8 leading-none"
                  style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
                >
                  {project.title}
                </h3>
                <p className="mt-5 text-sm uppercase">{project.type}</p>
                <div
                  className="mt-10 flex items-center justify-between pt-4 text-sm"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <span>{project.result}</span>
                  <div className="flex gap-3">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-bold uppercase hover:opacity-50 transition-opacity">
                        Live <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.codeUrl && (
                      <a href={project.codeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-bold uppercase hover:opacity-50 transition-opacity">
                        Kod <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer className="px-5 py-16 md:px-10 md:py-24" style={{ background: "var(--foreground)", color: "var(--background)" }}>
        <div className="flex flex-col justify-between gap-16 md:flex-row md:items-end">
          <div>
            <p className="section-label" style={{ color: "white" }}>Har du ett projekt i tankarna?</p>
            <h2
              className="mt-7 leading-[.85]"
              style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
            >
              Låt oss göra<br />
              <span style={{ fontStyle: "italic", color: "var(--coral)" }}>det verklighet.</span>
            </h2>
          </div>
          <a
            className="pill-link shrink-0"
            href="mailto:nore.linnea@hotmail.com"
            style={{ background: "var(--coral)", color: "var(--foreground)" }}
          >
            Starta en konversation <ArrowUpRight size={17} />
          </a>
        </div>
        <div
          className="mt-24 flex flex-wrap justify-between gap-5 pt-5 text-xs uppercase"
          style={{ borderTop: "1px solid oklch(0.98 0.01 85 / 25%)", color: "white" }}
        >
          <span>Digital marknadsföring & utveckling</span>
          <a
            href="https://www.linkedin.com/in/linneanore/"
            target="_blank"
            rel="noreferrer"
            className="transition-opacity hover:opacity-100"
            style={{ color: "white" }}
          >
            LinkedIn
          </a>
          <span>© 2026</span>
        </div>
      </footer>

    </main>
  );
}