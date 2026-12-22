import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, localPage } from "@/lib/content";
import { getDict, href, isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site/seo";
import { CtaBand, PageHero, SectionHead } from "@/components/site/Parts";
import { Reveal } from "@/components/motion/Reveal";
import { Pricing } from "@/components/site/Pricing";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta(lang, "/layanan", getDict(lang).meta.services);
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const rawPage = await getPage("services");
  const page = localPage(rawPage, "services", lang);
  const SERVICES = t.list.services;
  return (
    <>
      <PageHero eyebrow={t.services.ey} title={page.heroTitle} subtitle={page.heroSubtitle} />
      {SERVICES.map((s, i) => (
        <section key={s.id} id={s.id} className={`sec${i % 2 === 1 ? " sec-sand" : ""}`}>
          <div className="wrap row" style={{ gap: 56, flexDirection: i % 2 === 1 ? "row-reverse" : "row" }}>
            <Reveal variant={i % 2 === 0 ? "left" : "right"} className="stack" style={{ flex: "1 1 460px" }}>
              <span style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 20, borderBottom: "4px solid var(--gold)", width: 44, paddingBottom: 4 }}>{String(i + 1).padStart(2, "0")}</span>
              <h2 className="h h2">{s.title}</h2>
              <p className="lead">{s.text}</p>
              <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, lineHeight: 1.5, color: "var(--body)" }}>
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <Link href={`${href(lang, "/kontak")}#form`} className="btn btn-dark" style={{ alignSelf: "flex-start", marginTop: 8 }}>{t.services.discuss}</Link>
            </Reveal>
            <Reveal variant="zoom" delay={150} style={{ flex: "1 1 400px" }}>
              <div className="ph r43" style={{ background: i % 2 ? "#cfcec6" : "#dad9d2", fontFamily: "var(--display)", fontSize: 28, fontWeight: 700 }}>{s.title}</div>
            </Reveal>
          </div>
        </section>
      ))}

      <Pricing page={rawPage} lang={lang} />

      <section className="sec">
        <div className="wrap stack" style={{ gap: 40 }}>
          <SectionHead eyebrow={t.services.faqEy} title={t.services.faqTitle} />
          <Reveal className="faq">
            {t.services.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="ans">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title={t.services.cta} label={t.services.ctaLabel} lang={lang} />
    </>
  );
}
