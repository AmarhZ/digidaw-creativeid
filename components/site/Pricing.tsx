import Link from "next/link";
import { getPricing, localPlan, type PageContent } from "@/lib/content/shared";
import { getDict, href, type Lang } from "@/lib/i18n";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/site/Parts";

/** Bagian paket harga. Tidak tampil bila dimatikan di admin atau belum ada paket. */
export function Pricing({ page, lang }: { page: PageContent; lang: Lang }) {
  const pricing = getPricing(page);
  const plans = pricing.plans.filter((p) => p.name.trim());
  if (!pricing.enabled || !plans.length) return null;
  const t = getDict(lang).services;
  const note = lang === "en" ? pricing.noteEn || pricing.note : pricing.note;
  return (
    <section id="paket" className="sec sec-sand">
      <div className="wrap stack" style={{ gap: 40 }}>
        <SectionHead eyebrow={t.priceEy} title={t.priceTitle}>
          <p className="lead">{t.priceLead}</p>
        </SectionHead>
        <div className="plans">
          {plans.map((raw, i) => {
            const p = localPlan(raw, lang);
            return (
              <Reveal key={`${raw.name}-${i}`} variant="up" delay={i * 110} className={`plan${raw.popular ? " plan-hot" : ""}`}>
                {raw.popular && <span className="plan-badge">{t.popular}</span>}
                <h3 className="h plan-name">{p.name}</h3>
                <p className="plan-desc">{p.desc}</p>
                <div className="plan-price">
                  {p.from && <span className="plan-from">{p.from}</span>}
                  <strong>{p.price}</strong>
                </div>
                <ul className="plan-list">
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <Link href={`${href(lang, "/kontak")}#form`} className={`btn ${raw.popular ? "btn-gold" : "btn-dark"}`}>{t.choose}</Link>
              </Reveal>
            );
          })}
        </div>
        {note && <p className="plan-note">{note}</p>}
      </div>
    </section>
  );
}
