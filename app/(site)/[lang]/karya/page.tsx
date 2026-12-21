import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getPage, getPublishedWorks, localPage } from "@/lib/content";
import { getDict, isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site/seo";
import { CtaBand, PageHero } from "@/components/site/Parts";
import { WorksBrowser } from "@/components/site/WorksBrowser";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta(lang, "/karya", getDict(lang).meta.works);
}

export default async function WorksPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const [raw, works] = await Promise.all([getPage("works"), getPublishedWorks()]);
  const page = localPage(raw, "works", lang);
  const groups = CATEGORIES.map((c) => ({ value: c.value, label: t.cats[c.value].label, desc: t.cats[c.value].desc, items: works.filter((w) => w.category === c.value) }));
  return (
    <>
      <PageHero eyebrow={t.works.ey} title={page.heroTitle} subtitle={page.heroSubtitle} />
      <WorksBrowser groups={groups} lang={lang} />
      <div style={{ height: 56 }} />
      <CtaBand title={t.works.ctaTitle} label={t.works.ctaLabel} lang={lang} />
    </>
  );
}
