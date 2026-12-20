import Link from "next/link";
import { Logo } from "./Logo";
import type { Settings } from "@/lib/content";

export function SiteFooter({ settings }: { settings: Settings }) {
  const socials = [
    { label: "Instagram", url: settings.instagram },
    { label: "LinkedIn", url: settings.linkedin },
    { label: "YouTube", url: settings.youtube },
  ].filter((s) => s.url);
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-cols">
          <div style={{ flex: "1 1 340px" }}>
            <Logo inverted />
            <p style={{ lineHeight: 1.7, maxWidth: 380 }}>
              {settings.tagline}. Jasa pembuatan website dan software untuk bisnis yang ingin tumbuh.
            </p>
          </div>
          <div>
            <b>Kontak</b>
            {settings.address && <span>{settings.address}</span>}
            {settings.phone && <span>{settings.phone}</span>}
            {settings.email && <span>{settings.email}</span>}
            {settings.hours && <span>{settings.hours}</span>}
            {!settings.address && !settings.phone && !settings.email && <span>Segera hadir</span>}
          </div>
          <div style={{ flex: "1 1 140px" }}>
            <b>Menu</b>
            <Link href="/tentang">Tentang</Link>
            <Link href="/layanan">Layanan</Link>
            <Link href="/karya">Karya</Link>
            <Link href="/kontak">Kontak</Link>
          </div>
          {socials.length > 0 && (
            <div style={{ flex: "1 1 140px" }}>
              <b>Ikuti kami</b>
              {socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="copy">
          Hak cipta &copy; {new Date().getFullYear()} {settings.name}. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}
