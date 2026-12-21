"use client";

import { useState } from "react";
import { WorkCard } from "@/components/site/Parts";
import { Reveal } from "@/components/motion/Reveal";
import { getDict, type Lang } from "@/lib/i18n";
import type { Category, Work } from "@/lib/content/shared";

type Group = { value: Category; label: string; desc: string; items: Work[] };

/** Filter kategori berjalan di browser, jadi pindah kategori instan dan halaman tetap statis. */
export function WorksBrowser({ groups, lang }: { groups: Group[]; lang: Lang }) {
  const t = getDict(lang);
  const [active, setActive] = useState<Category | null>(null);
  const shown = groups.filter((g) => g.items.length > 0 && (!active || g.value === active));

  return (
    <>
      <section className="sec-sand" style={{ borderBottom: "1px solid #e4e4df" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 24, paddingBottom: 24 }}>
          <button type="button" className={`chip${!active ? " on" : ""}`} aria-pressed={!active} onClick={() => setActive(null)}>{t.common.all}</button>
          {groups.map((c) => (
            <button key={c.value} type="button" className={`chip${active === c.value ? " on" : ""}`} aria-pressed={active === c.value} onClick={() => setActive(c.value)}>
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {shown.length === 0 ? (
        <section className="sec"><div className="wrap"><p className="lead">{t.works.none}</p></div></section>
      ) : (
        shown.map((g, i) => (
          <section key={g.value} className="sec" style={{ paddingTop: i === 0 ? 80 : 40, paddingBottom: 40 }}>
            <div className="wrap stack" style={{ gap: 32 }}>
              <Reveal className="stack" style={{ gap: 10, maxWidth: 680, borderTop: i === 0 ? undefined : "1px solid var(--line)", paddingTop: i === 0 ? 0 : 40 }}>
                <h2 className="h" style={{ fontSize: "clamp(26px, 4vw, 36px)" }}>{g.label}</h2>
                <p className="lead" style={{ fontSize: 17 }}>{g.desc}</p>
              </Reveal>
              <div className="grid g2" style={{ gap: 32 }}>
                {g.items.map((w, n) => <WorkCard key={w.id} work={w} ratio="r169" delay={(n % 2) * 90} lang={lang} />)}
              </div>
            </div>
          </section>
        ))
      )}
    </>
  );
}
