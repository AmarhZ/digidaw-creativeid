import { CATEGORIES, getPage, getPublishedWorks } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/Parts";
import { WorksBrowser } from "@/components/WorksBrowser";

export const metadata = { title: "Karya | DIGIDAW Creative ID" };

export default async function WorksPage() {
  const [page, works] = await Promise.all([getPage("works"), getPublishedWorks()]);
  const groups = CATEGORIES.map((c) => ({ ...c, items: works.filter((w) => w.category === c.value) }));
  return (
    <>
      <PageHero eyebrow="Karya Kami" title={page.heroTitle} subtitle={page.heroSubtitle} />
      <WorksBrowser groups={groups} />
      <div style={{ height: 56 }} />
      <CtaBand title="Ingin proyek Anda tampil di sini?" label="Mulai Proyek" />
    </>
  );
}
