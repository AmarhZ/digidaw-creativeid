import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageIn } from "@/components/site/PageIn";
import { LangSync } from "@/components/site/LangSync";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { BackToTop } from "@/components/site/BackToTop";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { getSettings } from "@/lib/content";
import { getDict, isLang, LANGS } from "@/lib/i18n";
import { pageMeta } from "@/lib/site/seo";

// Halaman publik dibuat statis dan disegarkan otomatis (ISR); admin membersihkan cache saat menyimpan.
export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const s = await getSettings();
  return pageMeta(lang, "/", lang === "en" ? s.metaTitleEn : s.metaTitle, lang === "en" ? s.metaDescriptionEn : s.metaDescription);
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const settings = await getSettings();
  return (
    <>
      <LangSync lang={getDict(lang).htmlLang} />
      <SiteHeader lang={lang} />
      <main>
        <PageIn>{children}</PageIn>
      </main>
      <SiteFooter settings={settings} lang={lang} />
      <BackToTop lang={lang} />
      <WhatsAppButton settings={settings} lang={lang} />
    </>
  );
}
