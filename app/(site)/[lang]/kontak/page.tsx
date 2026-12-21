import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, getSettings, localPage } from "@/lib/content";
import { getDict, isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site/seo";
import { ICONS } from "@/lib/icons";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/Parts";
import { Reveal } from "@/components/motion/Reveal";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta(lang, "/kontak", getDict(lang).meta.contact);
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const [raw, s] = await Promise.all([getPage("contact"), getSettings()]);
  const page = localPage(raw, "contact", lang);
  const items = [
    { icon: "pin", label: t.contact.address, value: s.address },
    { icon: "phone", label: t.contact.phone, value: s.phone },
    { icon: "mail", label: t.contact.email, value: s.email },
    { icon: "clock", label: t.contact.hours, value: s.hours },
  ].filter((i) => i.value);
  return (
    <>
      <PageHero eyebrow={t.contact.ey} title={page.heroTitle} subtitle={page.heroSubtitle} />
      <section className="sec sec-sand">
        <div className="wrap row" style={{ alignItems: "flex-start", gap: 56 }}>
          <div className="stack" style={{ flex: "1 1 380px" }}>
            {items.length === 0 && <p className="lead">{t.contact.empty}</p>}
            {items.map((i, n) => (
              <Reveal key={i.label} variant="left" delay={n * 90} className="card" style={{ display: "flex", gap: 18, alignItems: "flex-start", padding: 24 }}>
                <div className="ico" style={{ width: 48, height: 48, flex: "none" }}>{ICONS[i.icon]}</div>
                <div className="stack" style={{ gap: 4 }}>
                  <span style={{ fontWeight: 600 }}>{i.label}</span>
                  <span style={{ fontSize: 15, lineHeight: 1.6, color: "var(--body)" }}>{i.value}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal variant="right" delay={120} style={{ flex: "1 1 520px" }}><ContactForm title={t.contact.formTitle} lang={lang} /></Reveal>
        </div>
      </section>
    </>
  );
}
