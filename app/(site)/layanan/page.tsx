import Link from "next/link";
import { getPage } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import { CtaBand, PageHero } from "@/components/Parts";
import { Reveal } from "@/components/Reveal";

export const metadata = { title: "Layanan | DIGIDAW Creative ID" };

export default async function ServicesPage() {
  const page = await getPage("services");
  return (
    <>
      <PageHero eyebrow="Layanan Kami" title={page.heroTitle} subtitle={page.heroSubtitle} />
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
              <Link href="/kontak#form" className="btn btn-dark" style={{ alignSelf: "flex-start", marginTop: 8 }}>Diskusikan Proyek</Link>
            </Reveal>
            <Reveal variant="zoom" delay={150} style={{ flex: "1 1 400px" }}>
              <div className="ph r43" style={{ background: i % 2 ? "#cfcec6" : "#dad9d2", fontFamily: "var(--display)", fontSize: 28, fontWeight: 700 }}>{s.title}</div>
            </Reveal>
          </div>
        </section>
      ))}
      <CtaBand title="Belum yakin layanan mana yang cocok?" label="Konsultasi Gratis" />
    </>
  );
}
