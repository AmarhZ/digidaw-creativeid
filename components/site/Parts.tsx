import Link from "next/link";
import type { ReactNode } from "react";
import Image from "next/image";
import { categoryLabel, localWork, workHref, type Work } from "@/lib/content/shared";
import { getDict, href, type Lang } from "@/lib/i18n";
import { Reveal } from "@/components/motion/Reveal";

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

export function CtaBand({ title, label, lang = "id" }: { title: string; label?: string; lang?: Lang }) {
  return (
    <section className="cta">
      <Reveal className="wrap">
        <h2 className="h" style={{ fontSize: "clamp(26px, 4vw, 36px)", maxWidth: 640 }}>{title}</h2>
        <Link href={`${href(lang, "/kontak")}#form`} className="btn btn-dark">{label ?? (lang === "en" ? "Contact Us" : "Hubungi Kami")}</Link>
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

export function WorkCard({ work, ratio = "r43", delay = 0, lang = "id" }: { work: Work; ratio?: string; delay?: number; lang?: Lang }) {
  const t = getDict(lang);
  const lw = localWork(work, lang);
  const body = (
    <>
      <div className={`ph ${ratio}`}>
        {work.image_url ? (
          <Image src={work.image_url} alt={lw.title} width={800} height={600} sizes="(max-width: 860px) 100vw, 50vw" />
        ) : (
          t.common.noImage
        )}
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <span className="tag">{categoryLabel(work.category, lang)}</span>
        <span className="h" style={{ fontSize: 22, fontWeight: 600 }}>{lw.title}</span>
        {lw.description && <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--body)" }}>{lw.description}</p>}
      </div>
    </>
  );
  const style = { display: "flex", flexDirection: "column", gap: 16 } as const;
  return (
    <Reveal variant="zoom" delay={delay} className="work">
      <Link href={href(lang, workHref(work))} style={style}>{body}</Link>
    </Reveal>
  );
}
