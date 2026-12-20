import Link from "next/link";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import type { Settings } from "@/lib/content";

export function SiteFooter({ settings }: { settings: Settings }) {
  const socials = [
    { label: "Instagram", url: settings.instagram },
    { label: "LinkedIn", url: settings.linkedin },
    { label: "YouTube", url: settings.youtube },
  ].filter((s) => s.url);
  return (
    <footer className="site-foot">
      <Reveal variant="line" immediate className="foot-line" />
      <div className="wrap">
        <div className="foot-cols">
          <Reveal immediate style={{ flex: "1 1 340px" }}>
            <Logo inverted />
            <p style={{ lineHeight: 1.7, maxWidth: 380 }}>
              {settings.tagline}. Jasa pembuatan website dan software untuk bisnis yang ingin tumbuh.
            </p>
          </Reveal>
          <Reveal immediate delay={120}>
            <b>Kontak</b>
            {settings.address && <span>{settings.address}</span>}
            {settings.phone && <span>{settings.phone}</span>}
            {settings.email && <span>{settings.email}</span>}
            {settings.hours && <span>{settings.hours}</span>}
            {!settings.address && !settings.phone && !settings.email && <span>Segera hadir</span>}
          </Reveal>
          <Reveal immediate delay={240} style={{ flex: "1 1 140px" }}>
            <b>Menu</b>
            <Link href="/tentang">Tentang</Link>
            <Link href="/layanan">Layanan</Link>
            <Link href="/karya">Karya</Link>
            <Link href="/kontak">Kontak</Link>
          </Reveal>
          {socials.length > 0 && (
            <Reveal immediate delay={360} style={{ flex: "1 1 140px" }}>
              <b>Ikuti kami</b>
              {socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </Reveal>
          )}
        </div>
        <Reveal immediate variant="fade" delay={480} className="copy">
          Hak cipta &copy; {new Date().getFullYear()} {settings.name}. Semua hak dilindungi.
        </Reveal>
      </div>
    </footer>
  );
}
