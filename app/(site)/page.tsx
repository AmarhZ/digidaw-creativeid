import Image from "next/image";
import Link from "next/link";
import { getPage, getPublishedWorks } from "@/lib/content";
import { EXPERTISE, HOME_SERVICES, ICONS, PROCESS } from "@/lib/services";
import { ContactForm } from "@/components/ContactForm";
import { SectionHead, WorkCard } from "@/components/Parts";
import { Reveal } from "@/components/Reveal";

export default async function HomePage() {
  const [page, works] = await Promise.all([getPage("home"), getPublishedWorks(4)]);
  const on = (k: string) => page.sections?.[k] !== false;
  const clients = page.clients ?? [];
  const testimonials = page.testimonials ?? [];

  return (
    <>
      <section className="hero">
        <div className="wrap row" style={{ gap: 48 }}>
          <div className="stack" style={{ flex: "1 1 520px", gap: 28 }}>
            <span className="ey">Digital Development and Web</span>
            <h1 className="h h1" style={{ fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1.05 }}>{page.heroTitle}</h1>
            <p className="lead" style={{ fontSize: 19, maxWidth: 560 }}>{page.heroSubtitle}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 8 }}>
              <Link href="/kontak#form" className="btn btn-gold" style={{ minHeight: 54 }}>{page.cta1}</Link>
              <Link href="/karya" className="btn btn-line" style={{ minHeight: 54 }}>{page.cta2}</Link>
            </div>
          </div>
          <div className="art">
            <Image src="/owl.png" alt="Logo burung hantu DIGIDAW" width={380} height={425} priority sizes="(max-width: 860px) 240px, 340px" />
          </div>
        </div>
      </section>

      {on("works") && (
        <section className="sec sec-sand" id="karya">
          <div className="wrap stack" style={{ gap: 48 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
              <SectionHead eyebrow="Karya Pilihan" title="Proyek yang membawa klien kami ke dunia digital." />
              <Link href="/karya" className="more" style={{ borderBottom: "2px solid var(--ink)", paddingBottom: 4 }}>Lihat Semua Karya</Link>
            </div>
            {works.length > 0 ? (
              <div className="grid g4">{works.map((w, i) => <WorkCard key={w.id} work={w} delay={i * 90} />)}</div>
            ) : (
              <p className="lead">Karya pilihan kami akan segera tampil di sini.</p>
            )}
          </div>
        </section>
      )}

      {on("services") && (
        <section className="sec" id="layanan">
          <div className="wrap stack" style={{ gap: 48 }}>
            <SectionHead eyebrow="Layanan Kami" title="Kreatif di setiap proyek, hemat di anggaran dan waktu." />
            <div className="grid g4">
              {HOME_SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={i * 90} className="card stack" style={{ gap: 16 }}>
                  <div className="ico">{ICONS[s.icon]}</div>
                  <h3 className="h" style={{ fontSize: 24, fontWeight: 600 }}>{s.title}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--body)" }}>{s.text}</p>
                  <Link href="/layanan" className="more">Pelajari &rarr;</Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {on("expertise") && (
        <section className="sec sec-dark" id="proses">
          <div className="wrap row" style={{ alignItems: "flex-start", gap: 64 }}>
            <Reveal variant="left" className="stack" style={{ flex: "1 1 440px", gap: 28 }}>
              <span className="ey">Keahlian Kami</span>
              <h2 className="h h2">Dedikasi besar melahirkan keahlian yang matang.</h2>
              <p className="lead">Dari desain hingga peluncuran, satu tim menangani seluruh siklus proyek Anda.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {EXPERTISE.map((e, i) => <Reveal key={e} variant="zoom" delay={150 + i * 70} className="pill">{e}</Reveal>)}
              </div>
            </Reveal>
            <div className="steps" style={{ flex: "1 1 480px" }}>
              {PROCESS.map((p, i) => (
                <Reveal key={p.t} variant="right" delay={i * 130}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <div className="stack" style={{ gap: 8 }}>
                    <h3 className="h" style={{ fontSize: 24, fontWeight: 600 }}>{p.t}</h3>
                    <p style={{ color: "#b8b8b1", lineHeight: 1.6 }}>{p.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {on("clients") && clients.length > 0 && (
        <section className="sec sec-sand">
          <div className="wrap stack" style={{ gap: 40 }}>
            <SectionHead eyebrow="Klien Kami" title="Dipercaya berbagai bidang usaha." />
            <div className="grid g6">
              {clients.map((c, i) => (
                <Reveal key={c} variant="zoom" delay={i * 60} className="card" style={{ padding: 16, textAlign: "center", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 80 }}>{c}</Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {on("testimonials") && testimonials.length > 0 && (
        <section className="sec">
          <div className="wrap stack" style={{ gap: 48 }}>
            <SectionHead eyebrow="Testimoni" title="Kata mereka yang sudah bekerja sama dengan kami." />
            <div className="grid g3">
              {testimonials.map((t, i) => (
                <Reveal key={i} delay={i * 90} className="card">
                  <figure className="stack" style={{ gap: 24 }}>
                    <blockquote style={{ fontSize: 18, lineHeight: 1.65 }}>{t.quote}</blockquote>
                    <figcaption style={{ fontSize: 14, color: "var(--muted)" }}><strong style={{ color: "var(--ink)" }}>{t.name}</strong><br />{t.role}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {on("consultation") && (
        <section className="sec sec-sand" id="kontak">
          <div className="wrap row" style={{ alignItems: "flex-start", gap: 64 }}>
            <Reveal variant="left" className="stack" style={{ flex: "1 1 400px", gap: 24 }}>
              <span className="ey">Konsultasi Gratis</span>
              <h2 className="h h2">Ayo mulai langkah pertama bisnis digital Anda.</h2>
              <p className="lead">Konsultasi awal gratis dan tanpa kewajiban. Kami bantu Anda memahami detail dan kebutuhan proyek berikutnya, lalu merencanakannya dengan mudah.</p>
            </Reveal>
            <Reveal variant="right" delay={120} style={{ flex: "1 1 480px" }}><ContactForm /></Reveal>
          </div>
        </section>
      )}
    </>
  );
}
