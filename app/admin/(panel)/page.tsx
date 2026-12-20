import Link from "next/link";
import { createClient, hasSupabase } from "@/lib/supabase/server";
import type { Message } from "@/lib/content";

export default async function DashboardPage() {
  if (!hasSupabase) return <NoSupabase />;
  const supabase = await createClient();
  const count = async (table: string, col?: string, val?: string) => {
    let q = supabase.from(table).select("id", { count: "exact", head: true });
    if (col && val) q = q.eq(col, val);
    return (await q).count ?? 0;
  };
  const [unread, works, published, { data: recent }, { count: pages }] = await Promise.all([
    count("messages", "status", "new"),
    count("works"),
    count("works", "status", "published"),
    supabase.from("messages").select("*").order("created_at", { ascending: false }).limit(4),
    supabase.from("page_content").select("key", { count: "exact", head: true }),
  ]);
  const msgs = (recent ?? []) as Message[];

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <h1 className="h h1">Dasbor</h1>
        <span style={{ color: "var(--muted)" }}>Ringkasan website DIGIDAW Creative ID.</span>
      </div>
      <div className="grid g4" style={{ gap: 20 }}>
        <div className="acard stat"><span>Pesan baru</span><b>{unread}</b></div>
        <div className="acard stat"><span>Total karya</span><b>{works}</b></div>
        <div className="acard stat"><span>Karya terbit</span><b>{published}</b></div>
        <div className="acard stat"><span>Halaman diubah</span><b>{pages ?? 0}/5</b></div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-start" }}>
        <div className="acard" style={{ flex: "2 1 480px", minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2>Pesan terbaru</h2>
            <Link href="/admin/pesan" className="lnk" style={{ margin: 0 }}>Lihat semua</Link>
          </div>
          {msgs.length === 0 && <p style={{ color: "var(--muted)" }}>Belum ada pesan masuk.</p>}
          {msgs.map((m) => (
            <Link key={m.id} href={`/admin/pesan?id=${m.id}`} style={{ display: "flex", gap: 16, alignItems: "center", padding: "14px 0", borderTop: "1px solid #e4e4df" }}>
              <span className={`dot${m.status === "new" ? "" : " read"}`} style={{ marginTop: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600 }}>{m.name}</div>
                <div style={{ fontSize: 14, color: "var(--muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.message}</div>
              </div>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>{new Date(m.created_at).toLocaleDateString("id-ID")}</span>
            </Link>
          ))}
        </div>
        <div className="acard" style={{ flex: "1 1 260px", minWidth: 0 }}>
          <h2>Aksi cepat</h2>
          <Link href="/admin/karya/baru" className="btn btn-out" style={{ justifyContent: "flex-start" }}>+ Tambah karya baru</Link>
          <Link href="/admin/halaman" className="btn btn-out" style={{ justifyContent: "flex-start" }}>Ubah teks beranda</Link>
          <Link href="/admin/pengaturan" className="btn btn-out" style={{ justifyContent: "flex-start" }}>Perbarui info kontak</Link>
        </div>
      </div>
    </>
  );
}

function NoSupabase() {
  return (
    <div className="acard">
      <h2>Supabase belum terhubung</h2>
      <p>Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local.</p>
    </div>
  );
}
