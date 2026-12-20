import { getPage, getSettings } from "@/lib/content";
import { ICONS } from "@/lib/services";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/Parts";
import { Reveal } from "@/components/Reveal";

export const metadata = { title: "Kontak | DIGIDAW Creative ID" };

export default async function ContactPage() {
  const [page, s] = await Promise.all([getPage("contact"), getSettings()]);
  const items = [
    { icon: "pin", label: "Alamat", value: s.address },
    { icon: "phone", label: "Telepon / WhatsApp", value: s.phone },
    { icon: "mail", label: "Email", value: s.email },
    { icon: "clock", label: "Jam Kerja", value: s.hours },
  ].filter((i) => i.value);
  return (
    <>
      <PageHero eyebrow="Kontak" title={page.heroTitle} subtitle={page.heroSubtitle} />
      <section className="sec sec-sand">
        <div className="wrap row" style={{ alignItems: "flex-start", gap: 56 }}>
          <div className="stack" style={{ flex: "1 1 380px" }}>
            {items.length === 0 && <p className="lead">Informasi kontak akan segera tersedia. Silakan kirim pesan lewat formulir.</p>}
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
          <Reveal variant="right" delay={120} style={{ flex: "1 1 520px" }}><ContactForm title="Kirim pesan" /></Reveal>
        </div>
      </section>
    </>
  );
}
