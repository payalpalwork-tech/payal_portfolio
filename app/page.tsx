import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import WorkArt from "@/components/WorkArt";
import {
  profile,
  works,
  expertise,
  process,
  experience,
  education,
  certifications,
} from "@/lib/content";

const pad = (n: number) => `/${String(n).padStart(2, "0")}`;

export default function Home() {
  return (
    <>
      <Nav />

      <main id="top">
        {/* ── Hero ───────────────────────────────────── */}
        <section className="hero container">
          <div className="hero__meta">
            <span className="eyebrow">{profile.role}</span>
            <span className="eyebrow">
              <span className="pulse" aria-hidden /> {profile.location}
            </span>
          </div>

          <h1 className="hero__title">
            <span className="line"><span>Payal</span></span>
            <span className="line"><span><em>Pal</em></span></span>
          </h1>

          <div className="hero__foot">
            <p className="hero__intro">{profile.intro}</p>
            <div className="hero__actions">
              <a href="#contact" className="btn">Get in touch</a>
              <a href={profile.cv} className="link-arrow" target="_blank" rel="noopener">
                Download CV
              </a>
            </div>
          </div>
        </section>

        {/* ── Marquee ────────────────────────────────── */}
        <div className="marquee" aria-hidden>
          <div className="marquee__track">
            {[0, 1].map((k) => (
              <span key={k}>
                Installation · Testing · Commissioning · Design review · Single-line diagrams ·
                Earthing & lightning protection · MTO & BOQ · SAT · As-built handover ·{" "}
              </span>
            ))}
          </div>
        </div>

        {/* ── About ──────────────────────────────────── */}
        <section id="about" className="section container about">
          <Reveal className="label">{pad(1)} — About</Reveal>
          <Reveal as="p" className="statement" delay={80}>
            {profile.statement}
          </Reveal>
          <Reveal className="stats" delay={160}>
            <div><strong>3</strong><span>offshore wellhead platforms</span></div>
            <div><strong>2018</strong><span>engineering since</span></div>
            <div><strong>MSc</strong><span>University of Nottingham</span></div>
          </Reveal>
        </section>

        {/* ── Selected work ──────────────────────────── */}
        <section id="work" className="section container">
          <div className="section__head">
            <Reveal className="label">{pad(2)} — Selected work</Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Projects from <em>platform</em> to <em>PCB</em>
            </Reveal>
          </div>

          <div className="works">
            {works.map((w, i) => (
              <Reveal as="article" key={w.title} className="work" delay={(i % 2) * 120}>
                <div className="work__media">
                  <WorkArt kind={w.art} />
                  <span className="work__tag">{w.category}</span>
                </div>
                <div className="work__body">
                  <div className="work__row">
                    <h3>{w.title}</h3>
                    <span className="work__year">{w.year}</span>
                  </div>
                  <p className="work__client">{w.client}</p>
                  <p className="work__summary">{w.summary}</p>
                  <ul className="work__points">
                    {w.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Expertise ──────────────────────────────── */}
        <section id="expertise" className="section container">
          <div className="section__head">
            <Reveal className="label">{pad(3)} — Expertise</Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              What I <em>bring</em> to a project
            </Reveal>
          </div>

          <div className="cards">
            {expertise.map((e, i) => (
              <Reveal key={e.title} className="card" delay={i * 90}>
                <span className="card__num">{pad(i + 1)}</span>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
                <ul>
                  {e.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Process (dark) ─────────────────────────── */}
        <section className="dark">
          <div className="section container">
            <div className="section__head">
              <Reveal className="label">{pad(4)} — Process</Reveal>
              <Reveal as="h2" className="h2" delay={80}>
                How I <em>work</em>
              </Reveal>
            </div>
            <ol className="steps">
              {process.map((s, i) => (
                <Reveal as="li" key={s.title} className="step" delay={i * 110}>
                  <span className="step__num">{pad(i + 1)}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Experience & education ─────────────────── */}
        <section id="experience" className="section container">
          <div className="section__head">
            <Reveal className="label">{pad(5)} — Experience</Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Where I&apos;ve <em>worked</em>
            </Reveal>
          </div>

          <ul className="timeline">
            {experience.map((x, i) => (
              <Reveal as="li" key={x.role + x.org} className="timeline__row" delay={i * 50}>
                <span className="timeline__period">{x.period}</span>
                <span className="timeline__role">{x.role}</span>
                <span className="timeline__org">{x.org}</span>
              </Reveal>
            ))}
          </ul>

          <div className="edu">
            <Reveal className="edu__col">
              <span className="label">Education</span>
              {education.map((e) => (
                <div key={e.degree} className="edu__item">
                  <h3>{e.degree}</h3>
                  <p>{e.school} · {e.period}</p>
                  <p className="muted">{e.note}</p>
                </div>
              ))}
            </Reveal>
            <Reveal className="edu__col" delay={120}>
              <span className="label">Training & certifications</span>
              <ul className="certs">
                {certifications.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ── Contact CTA ────────────────────────────── */}
        <section id="contact" className="cta container">
          <Reveal className="label">{pad(6)} — Contact</Reveal>
          <Reveal as="h2" className="cta__title" delay={80}>
            Let&apos;s build something <em>that lasts.</em>
          </Reveal>
          <Reveal className="cta__actions" delay={160}>
            <a href={`mailto:${profile.email}`} className="cta__mail">{profile.email}</a>
            <div className="cta__links">
              <a href={profile.linkedin} className="link-arrow" target="_blank" rel="noopener">LinkedIn</a>
              <a href={profile.cv} className="link-arrow" target="_blank" rel="noopener">Download CV</a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer container">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location} · {profile.status}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
