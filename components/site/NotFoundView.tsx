"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { getDict, href, splitPath } from "@/lib/i18n";
import type { Settings } from "@/lib/content/shared";

/** Halaman 404 yang mengikuti bahasa alamat yang dibuka (/en/... = Inggris). */
export function NotFoundView({ settings }: { settings: Settings }) {
  const { lang } = splitPath(usePathname() || "/");
  const t = getDict(lang);
  return (
    <>
      <SiteHeader lang={lang} />
      <main>
        <section className="hero hero-page" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
          <div className="wrap stack">
            <span className="ey">{t.notFound.ey}</span>
            <h1 className="h h1" style={{ maxWidth: 760 }}>{t.notFound.title}</h1>
            <p className="lead" style={{ maxWidth: 560, fontSize: 19 }}>{t.notFound.text}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 8 }}>
              <Link href={href(lang, "/")} className="btn btn-gold">{t.notFound.home}</Link>
              <Link href={href(lang, "/karya")} className="btn btn-line">{t.notFound.works}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} lang={lang} />
    </>
  );
}
