import Link from "next/link";
import { savePage } from "@/lib/admin-actions";
import { ClientsEditor, TeamEditor, TestimonialsEditor } from "@/components/ListEditors";
import { HOME_SECTIONS, PAGE_LABELS, getPage, type PageKey } from "@/lib/content";

export default async function EditPages({ searchParams }: { searchParams: Promise<{ p?: string; saved?: string }> }) {
  const sp = await searchParams;
  const key = (Object.keys(PAGE_LABELS).includes(sp.p ?? "") ? sp.p : "home") as PageKey;
  const page = await getPage(key);
  const url = key === "home" ? "/" : `/${{ about: "tentang", services: "layanan", works: "karya", contact: "kontak" }[key]}`;

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <h1 className="h h1">Edit Halaman</h1>
          <span style={{ color: "var(--muted)" }}>Ubah teks dan bagian yang tampil di website.</span>
        </div>
        <Link href={url} target="_blank" className="btn btn-out">Lihat halaman</Link>
      </div>
      {sp.saved && <p className="msg-ok" role="status">Perubahan tersimpan dan sudah tampil di website.</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-start" }}>
        <div className="acard" style={{ flex: "0 1 220px", minWidth: 180, padding: 16, gap: 4 }}>
          <span className="tag" style={{ padding: "4px 14px 8px" }}>Halaman</span>
          {(Object.keys(PAGE_LABELS) as PageKey[]).map((k) => (
            <Link key={k} href={`/admin/halaman?p=${k}`} style={{ padding: "12px 14px", borderRadius: 8, fontWeight: k === key ? 600 : 500, background: k === key ? "var(--sand)" : undefined, borderLeft: k === key ? "4px solid var(--gold)" : "4px solid transparent" }}>
              {PAGE_LABELS[k]}
            </Link>
          ))}
        </div>

        <form action={savePage} key={key} style={{ flex: "1 1 440px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <input type="hidden" name="key" value={key} />
          <div className="acard">
            <h2>Bagian Hero: {PAGE_LABELS[key]}</h2>
            <div className="f" style={{ flex: "none" }}>
              <label htmlFor="heroTitle">Judul utama</label>
              <input className="in" id="heroTitle" name="heroTitle" defaultValue={page.heroTitle} maxLength={200} required />
            </div>
            <div className="f" style={{ flex: "none" }}>
              <label htmlFor="heroSubtitle">Subjudul</label>
              <textarea className="in" id="heroSubtitle" name="heroSubtitle" rows={3} defaultValue={page.heroSubtitle} maxLength={600} />
            </div>
            {key === "home" && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                <div className="f"><label htmlFor="cta1">Teks tombol utama</label><input className="in" id="cta1" name="cta1" defaultValue={page.cta1} maxLength={60} /></div>
                <div className="f"><label htmlFor="cta2">Teks tombol kedua</label><input className="in" id="cta2" name="cta2" defaultValue={page.cta2} maxLength={60} /></div>
              </div>
            )}
            {key === "about" && (
              <div className="f" style={{ flex: "none" }}>
                <label htmlFor="story">Cerita perusahaan (opsional)</label>
                <textarea className="in" id="story" name="story" rows={4} defaultValue={page.story ?? ""} maxLength={2000} />
              </div>
            )}
          </div>

          {key === "home" && (
            <div className="acard" style={{ gap: 0 }}>
              <h2 style={{ marginBottom: 10 }}>Bagian yang ditampilkan</h2>
              {HOME_SECTIONS.map((s) => (
                <label key={s.key} className="sw" htmlFor={`sec_${s.key}`}>
                  <span>{s.label}</span>
                  <input type="checkbox" id={`sec_${s.key}`} name={`sec_${s.key}`} defaultChecked={page.sections?.[s.key] !== false} />
                </label>
              ))}
            </div>
          )}

          {key === "home" && (
            <>
              <ClientsEditor initial={page.clients ?? []} />
              <TestimonialsEditor initial={page.testimonials ?? []} />
            </>
          )}
          {key === "about" && <TeamEditor initial={page.team ?? []} />}

          <div><button className="btn btn-dark" type="submit">Simpan dan Terbitkan</button></div>
        </form>
      </div>
    </>
  );
}
