import Link from "next/link";
import { deleteWork, toggleWork } from "@/lib/admin-actions";
import { CATEGORIES, categoryLabel, type Work } from "@/lib/content";
import { createClient, hasSupabase } from "@/lib/supabase/server";

export default async function WorksAdmin({ searchParams }: { searchParams: Promise<{ k?: string }> }) {
  const { k } = await searchParams;
  let works: Work[] = [];
  if (hasSupabase) {
    const supabase = await createClient();
    let q = supabase.from("works").select("*").order("sort_order").order("created_at", { ascending: false });
    if (CATEGORIES.some((c) => c.value === k)) q = q.eq("category", k!);
    works = ((await q).data ?? []) as Work[];
  }
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <h1 className="h h1">Kelola Karya</h1>
          <span style={{ color: "var(--muted)" }}>Tambah, ubah, dan atur karya yang tampil di website.</span>
        </div>
        <Link href="/admin/karya/baru" className="btn btn-gold">+ Tambah Karya</Link>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <Link href="/admin/karya" className={`chip${!k ? " on" : ""}`}>Semua</Link>
        {CATEGORIES.map((c) => <Link key={c.value} href={`/admin/karya?k=${c.value}`} className={`chip${k === c.value ? " on" : ""}`}>{c.label}</Link>)}
      </div>
      <div className="tbl-wrap">
        <table>
          <thead><tr><th>KARYA</th><th>KATEGORI</th><th>STATUS</th><th>DIPERBARUI</th><th>AKSI</th></tr></thead>
          <tbody>
            {works.length === 0 && <tr><td colSpan={5} style={{ color: "var(--muted)" }}>Belum ada karya. Klik &quot;Tambah Karya&quot; untuk memulai.</td></tr>}
            {works.map((w) => (
              <tr key={w.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div className="ph" style={{ width: 72, height: 48, flex: "none", borderRadius: 6, fontSize: 11 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {w.image_url ? <img src={w.image_url} alt="" /> : "Foto"}
                    </div>
                    <span style={{ fontWeight: 600 }}>{w.title}</span>
                  </div>
                </td>
                <td>{categoryLabel(w.category)}</td>
                <td><span className={w.status === "published" ? "ok" : "dr"}>{w.status === "published" ? "Terbit" : "Draf"}</span></td>
                <td>{new Date(w.updated_at).toLocaleDateString("id-ID")}</td>
                <td>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                    <Link href={`/admin/karya/${w.id}`} className="lnk">Ubah</Link>
                    <form action={toggleWork} style={{ display: "inline" }}>
                      <input type="hidden" name="id" value={w.id} /><input type="hidden" name="status" value={w.status} />
                      <button className="lnk" type="submit">{w.status === "published" ? "Jadikan draf" : "Terbitkan"}</button>
                    </form>
                    <form action={deleteWork} style={{ display: "inline" }}>
                      <input type="hidden" name="id" value={w.id} />
                      <button className="lnk" type="submit">Hapus</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
