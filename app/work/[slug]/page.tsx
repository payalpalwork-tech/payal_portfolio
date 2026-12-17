import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import WorkArt from "@/components/WorkArt";
import Footer from "@/components/Footer";
import { works } from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) return {};
  return {
    title: `${work.title} — Payal Pal`,
    description: work.summary,
  };
}

export default async function WorkPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = works.findIndex((w) => w.slug === slug);
  if (index === -1) notFound();

  const work = works[index];
  const next = works[(index + 1) % works.length];
  const pad = (n: number) => `/${String(n).padStart(2, "0")}`;

  return (
    <>
      <Nav />
      <main className="case" id="top">
        <section className="container case__hero">
          <Reveal>
            <Link href="/#work" className="case__back">← All work</Link>
          </Reveal>
          <Reveal className="label" delay={60}>
            {pad(index + 1)} — {work.category}
          </Reveal>
          <Reveal as="h1" className="case__title" delay={120}>
            {work.title}
          </Reveal>

          <Reveal as="dl" className="case__meta" delay={200}>
            <div><dt>Client</dt><dd>{work.client}</dd></div>
            <div><dt>Organisation</dt><dd>{work.org}</dd></div>
            <div><dt>Role</dt><dd>{work.role}</dd></div>
            <div><dt>Period</dt><dd>{work.period}<br /><span className="muted">{work.location}</span></dd></div>
          </Reveal>
        </section>

        <Reveal className="container">
          <div className="case__media">
            <WorkArt kind={work.art} />
          </div>
        </Reveal>

        <section className="container case__body">
          <Reveal as="p" className="case__summary">{work.summary}</Reveal>

          <div className="case__sections">
            {work.sections.map((s, i) => (
              <Reveal key={s.heading} className="case__section" delay={i * 60}>
                <h2>
                  <span className="card__num">{pad(i + 1)}</span>
                  {s.heading}
                </h2>
                <ul>
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="case__tools">
            <span className="label">Tools & methods</span>
            <ul className="tags">
              {work.tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Reveal>

          {work.images && work.images.length > 0 && (
            <div className="gallery">
              {work.images.map((img) => (
                <Reveal as="figure" key={img.src} className="gallery__item">
                  <Image src={img.src} alt={img.caption} width={1200} height={900} sizes="(max-width: 820px) 100vw, 50vw" />
                  <figcaption>{img.caption}</figcaption>
                </Reveal>
              ))}
            </div>
          )}
        </section>

        <Link href={`/work/${next.slug}`} className="case__next">
          <div className="container">
            <span className="label">Next project</span>
            <span className="case__next-title">{next.title} <span aria-hidden>→</span></span>
          </div>
        </Link>
      </main>
      <Footer />
    </>
  );
}
