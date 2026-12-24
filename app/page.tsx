import Link from "next/link";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import WorkArt from "@/components/WorkArt";
import Footer from "@/components/Footer";
import {
  profile,
  works,
  expertise,
  process,
  experience,
  education,
  certifications,
  internships,
  academicProjects,
  symposiums,
  skills,
  languages,
  values,
  interests,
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
            <span className="eyebrow">{profile.titles.join(" · ")}</span>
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
                Installation · Testing · Commissioning · Motor control · Embedded systems ·
                Solar PV · Single-line diagrams · Earthing & lightning protection · SAT · As-built handover ·{" "}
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
            <div><strong>8</strong><span>research & academic projects</span></div>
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
              <Reveal as="article" key={w.slug} className="work" delay={(i % 2) * 120}>
                <Link href={`/work/${w.slug}`} className="work__link">
                  <div className="work__media">
                    <WorkArt kind={w.art} />
                    <span className="work__tag">{w.category}</span>
                    <span className="work__open" aria-hidden>View project ↗</span>
                  </div>
                  <div className="work__body">
                    <div className="work__row">
                      <h3>{w.title}</h3>
                      <span className="work__year">{w.period}</span>
                    </div>
                    <p className="work__client">{w.client}</p>
                    <p className="work__summary">{w.highlights[0]}.</p>
                  </div>
                </Link>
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
                {x.detail && <span className="timeline__detail">{x.detail}</span>}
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

          <Reveal className="sub">
            <span className="label">Internships & industrial visits</span>
            <ul className="rows">
              {internships.map((x) => (
                <li key={x.org + x.period}>
                  <span className="rows__main">{x.org}</span>
                  <span className="rows__detail">{x.detail}</span>
                  <span className="rows__period">{x.period}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* ── Research & academic projects ───────────── */}
        <section id="research" className="section container">
          <div className="section__head">
            <Reveal className="label">{pad(6)} — Research</Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Academic <em>projects</em>
            </Reveal>
          </div>

          <ol className="projects">
            {academicProjects.map((p, i) => (
              <Reveal as="li" key={p.title} className="projects__row" delay={i * 40}>
                <span className="projects__num">{pad(i + 1)}</span>
                <span className="projects__title">{p.title}</span>
                <span className="projects__place">{p.place}</span>
                <span className="projects__period">{p.period}</span>
              </Reveal>
            ))}
          </ol>

          <Reveal className="sub">
            <span className="label">Symposiums & short courses</span>
            <ul className="certs certs--cols">
              {symposiums.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </Reveal>
        </section>

        {/* ── Skills ─────────────────────────────────── */}
        <section id="skills" className="section container">
          <div className="section__head">
            <Reveal className="label">{pad(7)} — Skills</Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              The <em>toolkit</em>
            </Reveal>
          </div>

          <div className="cards cards--compact">
            {skills.technical.map((s, i) => (
              <Reveal key={s.title} className="card" delay={i * 80}>
                <span className="card__num">{pad(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </div>

          <div className="toolkit">
            <Reveal className="toolkit__col">
              <span className="label">Software</span>
              <ul className="tags">
                {skills.software.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </Reveal>
            <Reveal className="toolkit__col" delay={100}>
              <span className="label">Ways of working</span>
              <ul className="tags tags--plain">
                {skills.soft.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </Reveal>
            <Reveal className="toolkit__col" delay={200}>
              <span className="label">Languages</span>
              <ul className="langs">
                {languages.map((l) => (
                  <li key={l.name}><span>{l.name}</span><span className="muted">{l.level}</span></li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ── Beyond engineering ─────────────────────── */}
        <section className="section container beyond">
          <Reveal className="label">{pad(8)} — Beyond engineering</Reveal>
          <div className="beyond__grid">
            <Reveal as="p" className="beyond__text" delay={80}>
              {interests.body}
            </Reveal>
            <Reveal className="beyond__side" delay={160}>
              <ul className="certs">
                {values.map((v) => <li key={v}>{v}</li>)}
              </ul>
              <div className="beyond__links">
                {interests.links.map((l) => (
                  <a key={l.href} href={l.href} className="link-arrow" target="_blank" rel="noopener">
                    {l.label} · {l.handle}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Contact CTA ────────────────────────────── */}
        <section id="contact" className="cta container">
          <Reveal className="label">{pad(9)} — Contact</Reveal>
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

      <Footer />
    </>
  );
}
