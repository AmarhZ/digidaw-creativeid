import Link from "next/link";
import { setMessageStatus } from "@/lib/actions/admin";
import type { Message } from "@/lib/content";
import { createClient, hasSupabase } from "@/lib/supabase/server";

const FILTERS = [
  { v: "", l: "Semua" },
  { v: "new", l: "Belum dibaca" },
  { v: "replied", l: "Sudah dibalas" },
  { v: "archived", l: "Arsip" },
];

export default async function Inbox({ searchParams }: { searchParams: Promise<{ id?: string; s?: string }> }) {
  const { id, s } = await searchParams;
  let list: Message[] = [];
  if (hasSupabase) {
    const supabase = await createClient();
    let q = supabase.from("messages").select("*").order("created_at", { ascending: false }).limit(100);
    q = s ? q.eq("status", s) : q.neq("status", "archived");
    list = ((await q).data ?? []) as Message[];

    const open = list.find((m) => m.id === id);
    if (open && open.status === "new") {
      await supabase.from("messages").update({ status: "read" }).eq("id", open.id);
      open.status = "read";
    }
  }
  const cur = list.find((m) => m.id === id) ?? list[0];
  const wa = cur?.phone ? `https://wa.me/${cur.phone.replace(/\D/g, "")}` : null;

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <h1 className="h h1">Pesan Masuk</h1>
        <span style={{ color: "var(--muted)" }}>Pesan dari formulir konsultasi gratis di website.</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {FILTERS.map((f) => <Link key={f.v} href={f.v ? `/admin/pesan?s=${f.v}` : "/admin/pesan"} className={`chip${(s ?? "") === f.v ? " on" : ""}`}>{f.l}</Link>)}
      </div>
      {list.length === 0 ? (
        <div className="acard"><p style={{ color: "var(--muted)" }}>Belum ada pesan.</p></div>
      ) : (
        <div className="inbox">
          <div className="inbox-list">
            {list.map((m) => (
              <Link key={m.id} href={`/admin/pesan?${s ? `s=${s}&` : ""}id=${m.id}`} className={`inbox-item${cur?.id === m.id ? " cur" : ""}`}>
                <span className={`dot${m.status === "new" ? "" : " read"}`} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <span style={{ fontWeight: m.status === "new" ? 600 : 500 }}>{m.name}</span>
                    <span style={{ fontSize: 13, color: "var(--muted)" }}>{new Date(m.created_at).toLocaleDateString("id-ID")}</span>
                  </div>
                  <div style={{ fontSize: 14, color: "var(--muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.message}</div>
                </div>
              </Link>
            ))}
          </div>
          {cur && (
            <div className="acard" style={{ flex: "2 1 420px", minWidth: 0, padding: 32, gap: 24 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <h2 style={{ fontSize: 26 }}>{cur.name}</h2>
                  <span style={{ fontSize: 14, color: "var(--muted)" }}>{[cur.company, cur.email, cur.phone].filter(Boolean).join(" · ")}</span>
                </div>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{new Date(cur.created_at).toLocaleString("id-ID")}</span>
              </div>
              <div style={{ borderTop: "1px solid #e4e4df", paddingTop: 24, fontSize: 16, lineHeight: 1.7, color: "var(--body)", whiteSpace: "pre-wrap" }}>{cur.message}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a href={`mailto:${cur.email}`} className="btn btn-dark">Balas lewat Email</a>
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-out">Balas lewat WhatsApp</a>}
                <form action={setMessageStatus}><input type="hidden" name="id" value={cur.id} /><input type="hidden" name="status" value="replied" /><button className="btn btn-out" type="submit">Tandai sudah dibalas</button></form>
                <form action={setMessageStatus}><input type="hidden" name="id" value={cur.id} /><input type="hidden" name="status" value={cur.status === "archived" ? "read" : "archived"} /><button className="btn btn-out" type="submit">{cur.status === "archived" ? "Keluarkan dari arsip" : "Arsipkan"}</button></form>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
