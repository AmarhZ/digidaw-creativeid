import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { Reveal } from "@/components/motion/Reveal";
import type { Settings } from "@/lib/content";
import { getDict, href, type Lang } from "@/lib/i18n";

export function SiteFooter({ settings, lang = "id" }: { settings: Settings; lang?: Lang }) {
  const t = getDict(lang);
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
            <Logo inverted lang={lang} />
            <p style={{ lineHeight: 1.7, maxWidth: 380 }}>
              {settings.tagline}. {t.footer.blurb}
            </p>
          </Reveal>
          <Reveal immediate delay={120}>
            <b>{t.footer.contact}</b>
            {settings.address && <span>{settings.address}</span>}
            {settings.phone && <span>{settings.phone}</span>}
            {settings.email && <span>{settings.email}</span>}
            {settings.hours && <span>{settings.hours}</span>}
            {!settings.address && !settings.phone && !settings.email && <span>{t.footer.soon}</span>}
          </Reveal>
          <Reveal immediate delay={240} style={{ flex: "1 1 140px" }}>
            <b>{t.footer.menu}</b>
            <Link href={href(lang, "/tentang")}>{t.nav.about}</Link>
            <Link href={href(lang, "/layanan")}>{t.nav.services}</Link>
            <Link href={href(lang, "/karya")}>{t.nav.works}</Link>
            <Link href={href(lang, "/kontak")}>{t.nav.contact}</Link>
          </Reveal>
          {socials.length > 0 && (
            <Reveal immediate delay={360} style={{ flex: "1 1 140px" }}>
              <b>{t.footer.follow}</b>
              {socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </Reveal>
          )}
        </div>
        <Reveal immediate variant="fade" delay={480} className="copy">
          {t.footer.rights(new Date().getFullYear(), settings.name)}
        </Reveal>
      </div>
    </footer>
  );
}
