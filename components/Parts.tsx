import Link from "next/link";
import type { ReactNode } from "react";
import { categoryLabel, type Work } from "@/lib/shared";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <section className="hero hero-page">
      <div className="wrap stack">
        <span className="ey">{eyebrow}</span>
        <h1 className="h h1" style={{ maxWidth: 860 }}>{title}</h1>
        <p className="lead" style={{ maxWidth: 680, fontSize: 19 }}>{subtitle}</p>
      </div>
    </section>
  );
}

export function CtaBand({ title, label = "Hubungi Kami" }: { title: string; label?: string }) {
  return (
    <section className="cta">
      <Reveal className="wrap">
        <h2 className="h" style={{ fontSize: "clamp(26px, 4vw, 36px)", maxWidth: 640 }}>{title}</h2>
        <Link href="/kontak#form" className="btn btn-dark">{label}</Link>
      </Reveal>
    </section>
  );
}

export function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <Reveal className="stack" style={{ gap: 16, maxWidth: 680 }}>
      <span className="ey">{eyebrow}</span>
      <h2 className="h h2">{title}</h2>
      {children}
    </Reveal>
  );
}

export function WorkCard({ work, ratio = "r43", delay = 0 }: { work: Work; ratio?: string; delay?: number }) {
  const body = (
    <>
      <div className={`ph ${ratio}`}>
        {work.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={work.image_url} alt={work.title} loading="lazy" />
        ) : (
          "Tanpa gambar"
        )}
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <span className="tag">{categoryLabel(work.category)}</span>
        <span className="h" style={{ fontSize: 22, fontWeight: 600 }}>{work.title}</span>
        {work.description && <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--body)" }}>{work.description}</p>}
      </div>
    </>
  );
  const style = { display: "flex", flexDirection: "column", gap: 16 } as const;
  return (
    <Reveal variant="zoom" delay={delay} className="work">
      {work.link_url ? (
        <a href={work.link_url} target="_blank" rel="noopener noreferrer" style={style}>{body}</a>
      ) : (
        <div style={style}>{body}</div>
      )}
    </Reveal>
  );
}
