import { getPage } from "@/lib/content";
import { EXPERTISE, WHY } from "@/lib/services";
import { CtaBand, PageHero, SectionHead } from "@/components/Parts";
import { Reveal } from "@/components/Reveal";

export const metadata = { title: "Tentang Kami | DIGIDAW Creative ID" };

export default async function AboutPage() {
  const page = await getPage("about");
  const team = page.team ?? [];
  return (
    <>
      <PageHero eyebrow="Tentang Kami" title={page.heroTitle} subtitle={page.heroSubtitle} />

      <section className="sec">
        <div className="wrap row" style={{ gap: 56 }}>
          <Reveal variant="left" className="stack" style={{ flex: "1 1 460px" }}>
            <span className="ey">Siapa Kami</span>
            <h2 className="h h2">Cerdas seperti burung hantu, tajam dalam eksekusi.</h2>
            <p className="lead">
              DIGIDAW (Digital Development and Web) Creative ID bergerak di bidang jasa pembuatan website dan software. Kami membantu bisnis terhubung dengan target audiensnya melalui solusi digital yang tepat sasaran.
            </p>
            {page.story && <p className="lead">{page.story}</p>}
          </Reveal>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap stack" style={{ gap: 48 }}>
          <SectionHead eyebrow="Mengapa Memilih Kami" title="Alasan bisnis percaya pada kami." />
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
            <span className="ey">Spesialisasi Kami</span>
            <h2 className="h h2">Fokus pada hal yang kami kuasai.</h2>
            <p className="lead">Dari desain hingga peluncuran, satu tim menangani seluruh siklus proyek.</p>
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
            <SectionHead eyebrow="Tim Kami" title="Orang-orang di balik DIGIDAW." />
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

      <CtaBand title="Punya ide proyek? Mari bicarakan." />
    </>
  );
}
