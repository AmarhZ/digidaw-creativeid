import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/Parts";
import { Mockup } from "@/components/site/Mockup";
import { Reveal } from "@/components/motion/Reveal";
import { categoryLabel, getPublishedWorks, getWorkBySlug, localWork, workHref } from "@/lib/content";
import { getDict, href, isLang, LANGS } from "@/lib/i18n";
import { pageMeta } from "@/lib/site/seo";

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const works = await getPublishedWorks();
  return LANGS.flatMap((lang) => works.map((w) => ({ lang, slug: w.slug || w.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const found = await getWorkBySlug(slug);
  if (!found) return { title: `${getDict(lang).works.notFound} | DIGIDAW Creative ID` };
  const lw = localWork(found.work, lang);
  return pageMeta(lang, workHref(found.work), `${lw.title} | DIGIDAW Creative ID`, lw.description || undefined, found.work.image_url);
}

/** Teks polos -> paragraf dan daftar poin. Tidak ada HTML yang disisipkan. */
function Body({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="stack" style={{ gap: 18 }}>
      {blocks.map((b, i) => {
        const lines = b.split("\n").map((l) => l.trim()).filter(Boolean);
        if (lines.every((l) => /^[-*•]\s+/.test(l))) {
          return (
            <ul key={i} className="wk-list">
              {lines.map((l, n) => <li key={n}>{l.replace(/^[-*•]\s+/, "")}</li>)}
            </ul>
          );
        }
        return <p key={i} style={{ fontSize: 17, lineHeight: 1.75, color: "var(--body)", whiteSpace: "pre-line" }}>{b}</p>;
      })}
    </div>
  );
}

export default async function WorkDetail({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const found = await getWorkBySlug(slug);
  if (!found) notFound();
  const { work, prev, next } = found;
  const lw = localWork(work, lang);
  const lprev = prev ? localWork(prev, lang) : null;
  const lnext = next ? localWork(next, lang) : null;
  const tech = (work.tech ?? "").split(",").map((t) => t.trim()).filter(Boolean);
  const meta = [
    work.client && [t.works.client, work.client],
    [t.works.category, categoryLabel(work.category, lang)],
    work.result && [t.works.result, work.result],
  ].filter(Boolean) as [string, string][];

  return (
    <>
      <section className="hero hero-page">
        <div className="wrap stack">
          <Link href={href(lang, "/karya")} className="ey" style={{ textDecoration: "none" }}>{t.works.back}</Link>
          <h1 className="h h1" style={{ maxWidth: 860 }}>{lw.title}</h1>
          {lw.description && <p className="lead" style={{ maxWidth: 680, fontSize: 19 }}>{lw.description}</p>}
        </div>
      </section>

      <section className="sec">
        <div className="wrap stack" style={{ gap: 48 }}>
          {work.image_url && (
            <Reveal variant="zoom">
              <Mockup category={work.category} src={work.image_url} alt={lw.title} link={work.link_url} name={lw.title} ratio="r169" priority sizes="(max-width: 1200px) 100vw, 1140px" />
            </Reveal>
          )}

          <div className="wk-grid">
            <Reveal className="stack" style={{ gap: 18 }}>
              <h2 className="h h2">{t.works.about}</h2>
              {lw.body ? <Body text={lw.body} /> : <p className="lead">{t.works.soon}</p>}
            </Reveal>
            <Reveal className="wk-meta" delay={100}>
              {meta.map(([k, v]) => (
                <div key={k}><span className="wk-k">{k}</span><span className="wk-v">{v}</span></div>
              ))}
              {tech.length > 0 && (
                <div>
                  <span className="wk-k">{t.works.tech}</span>
                  <span className="wk-tags">{tech.map((t) => <span key={t} className="tag">{t}</span>)}</span>
                </div>
              )}
              {work.link_url && (
                <a href={work.link_url} target="_blank" rel="noopener noreferrer" className="btn btn-dark">{t.works.visit}</a>
              )}
            </Reveal>
          </div>

          {!!work.gallery?.length && (
            <div className="stack" style={{ gap: 20 }}>
              <Reveal><h2 className="h h2">{t.works.gallery}</h2></Reveal>
              <div className="grid g2" style={{ gap: 24 }}>
                {work.gallery.map((u, i) => (
                  <Reveal key={u} variant="zoom" delay={(i % 2) * 90}>
                    <div className="ph r169" style={{ position: "relative", padding: 0 }}>
                      <Image src={u} alt={`${lw.title} - ${t.works.galleryAlt} ${i + 1}`} fill sizes="(max-width: 860px) 100vw, 560px" />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {(prev || next) && (
            <nav className="wk-nav" aria-label={t.works.related}>
              {prev && lprev ? <Link href={href(lang, workHref(prev))}><span className="wk-k">{t.works.prev}</span><span className="wk-v">{lprev.title}</span></Link> : <span />}
              {next && lnext ? <Link href={href(lang, workHref(next))} style={{ textAlign: "right" }}><span className="wk-k">{t.works.next}</span><span className="wk-v">{lnext.title}</span></Link> : <span />}
            </nav>
          )}
        </div>
      </section>
      <CtaBand title={t.works.ctaDetail} label={t.works.ctaDetailLabel} lang={lang} />
    </>
  );
}
