"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/site/Logo";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

import { getDict, href, splitPath, type Lang } from "@/lib/i18n";

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const raw = usePathname();
  const path = splitPath(raw || "/").path;
  const other: Lang = lang === "id" ? "en" : "id";
  const LINKS = [
    { href: "/", label: t.nav.home },
    { href: "/tentang", label: t.nav.about },
    { href: "/layanan", label: t.nav.services },
    { href: "/karya", label: t.nav.works },
    { href: "/kontak", label: t.nav.contact },
  ];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // menu seluler tertutup dengan tombol Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // transparan hanya di puncak halaman dan saat menu seluler tertutup
  const solid = scrolled || open;

  return (
    <>
    <ScrollProgress />
    <header className={`site-head${scrolled ? " scrolled" : ""}${solid ? "" : " top"}`}>
      <div className="wrap">
        <Logo inverted={!solid} lang={lang} />
        <button
          type="button"
          className="burger"
          aria-label={open ? t.nav.close : t.nav.open}
          aria-expanded={open}
          aria-controls="menu-utama"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav id="menu-utama" className={`nav${open ? " open" : ""}`} aria-label={t.nav.label} onClick={() => setOpen(false)}>
          {LINKS.map((l) => (
            <Link key={l.href} href={href(lang, l.href)} className={path === l.href || (l.href !== "/" && path.startsWith(l.href + "/")) ? "act" : undefined} aria-current={path === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href={`${href(lang, "/kontak")}#form`} className="btn btn-dark">
            {t.nav.cta}
          </Link>
          <Link href={href(other, path)} className="lang-sw" hrefLang={other} lang={other} aria-label={t.nav.switchTo}>
            {t.nav.switchShort}
          </Link>
        </nav>
      </div>
    </header>
    </>
  );
}
