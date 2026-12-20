import Link from "next/link";
import { CATEGORIES, getPage, getPublishedWorks } from "@/lib/content";
import { CtaBand, PageHero, WorkCard } from "@/components/Parts";
import { Reveal } from "@/components/Reveal";

export const metadata = { title: "Karya | DIGIDAW Creative ID" };

export default async function WorksPage({ searchParams }: { searchParams: Promise<{ k?: string }> }) {
  const { k } = await searchParams;
  const [page, works] = await Promise.all([getPage("works"), getPublishedWorks()]);
  const active = CATEGORIES.find((c) => c.value === k)?.value;
  const groups = CATEGORIES.filter((c) => !active || c.value === active)
    .map((c) => ({ ...c, items: works.filter((w) => w.category === c.value) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero eyebrow="Karya Kami" title={page.heroTitle} subtitle={page.heroSubtitle} />
      <section className="sec-sand" style={{ borderBottom: "1px solid #e4e4df" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 24, paddingBottom: 24 }}>
          <Link href="/karya" className={`chip${!active ? " on" : ""}`}>Semua</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.value} href={`/karya?k=${c.value}`} className={`chip${active === c.value ? " on" : ""}`}>{c.label}</Link>
          ))}
        </div>
      </section>

      {groups.length === 0 ? (
        <section className="sec"><div className="wrap"><p className="lead">Belum ada karya yang ditampilkan.</p></div></section>
      ) : (
        groups.map((g, i) => (
          <section key={g.value} className="sec" style={{ paddingTop: i === 0 ? 80 : 40, paddingBottom: 40 }}>
            <div className="wrap stack" style={{ gap: 32 }}>
              <Reveal className="stack" style={{ gap: 10, maxWidth: 680, borderTop: i === 0 ? undefined : "1px solid var(--line)", paddingTop: i === 0 ? 0 : 40 }}>
                <h2 className="h" style={{ fontSize: "clamp(26px, 4vw, 36px)" }}>{g.label}</h2>
                <p className="lead" style={{ fontSize: 17 }}>{g.desc}</p>
              </Reveal>
              <div className="grid g2" style={{ gap: 32 }}>
                {g.items.map((w, i) => <WorkCard key={w.id} work={w} ratio="r169" delay={(i % 2) * 90} />)}
              </div>
            </div>
          </section>
        ))
      )}
      <div style={{ height: 56 }} />
      <CtaBand title="Ingin proyek Anda tampil di sini?" label="Mulai Proyek" />
    </>
  );
}
