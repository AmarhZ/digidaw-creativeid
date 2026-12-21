import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, localPage } from "@/lib/content";
import { getDict, isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site/seo";
import { CtaBand, PageHero, SectionHead } from "@/components/site/Parts";
import { Reveal } from "@/components/motion/Reveal";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta(lang, "/tentang", getDict(lang).meta.about);
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const raw = await getPage("about");
  const page = localPage(raw, "about", lang);
  const team = raw.team ?? [];
  const { expertise: EXPERTISE, why: WHY } = t.list;
  return (
    <>
      <PageHero eyebrow={t.about.ey} title={page.heroTitle} subtitle={page.heroSubtitle} />

      <section className="sec">
        <div className="wrap row" style={{ gap: 56 }}>
          <Reveal variant="left" className="stack" style={{ flex: "1 1 460px" }}>
            <span className="ey">{t.about.whoEy}</span>
            <h2 className="h h2">{t.about.whoTitle}</h2>
            <p className="lead">{t.about.whoText}</p>
            {(lang === "en" ? page.story : raw.story) && <p className="lead">{lang === "en" ? page.story : raw.story}</p>}
          </Reveal>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap stack" style={{ gap: 48 }}>
          <SectionHead eyebrow={t.about.whyEy} title={t.about.whyTitle} />
          <div className="grid g4">
            {WHY.map((w, i) => (
              <Reveal key={w.t} delay={i * 90} className="card stack" style={{ gap: 14 }}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h" style={{ fontSize: 22, fontWeight: 600 }}>{w.t}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--body)" }}>{w.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-dark">
        <div className="wrap row" style={{ alignItems: "flex-start", gap: 64 }}>
          <Reveal variant="left" className="stack" style={{ flex: "1 1 400px" }}>
            <span className="ey">{t.about.specEy}</span>
            <h2 className="h h2">{t.about.specTitle}</h2>
            <p className="lead">{t.about.specLead}</p>
          </Reveal>
          <div className="grid g2" style={{ flex: "1 1 520px", gap: 16 }}>
            {EXPERTISE.map((e, i) => (
              <Reveal key={e} variant="zoom" delay={i * 80} className="spec">{e}</Reveal>
            ))}
          </div>
        </div>
      </section>

      {team.length > 0 && (
        <section className="sec">
          <div className="wrap stack" style={{ gap: 48 }}>
            <SectionHead eyebrow={t.about.teamEy} title={t.about.teamTitle} />
            <div className="grid g4">
              {team.map((m, i) => (
                <Reveal key={m.name} variant="zoom" delay={i * 90} className="stack member" style={{ gap: 14 }}>
                  <div className="ph r11">
                    {m.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={m.image_url} alt={m.name} loading="lazy" />
                    ) : (
                      m.name.slice(0, 1)
                    )}
                  </div>
                  <div className="stack" style={{ gap: 4 }}>
                    <span className="h" style={{ fontSize: 20, fontWeight: 600 }}>{m.name}</span>
                    <span style={{ fontSize: 14, color: "var(--muted)" }}>{m.role}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={t.about.cta} label={t.nav.cta} lang={lang} />
    </>
  );
}
