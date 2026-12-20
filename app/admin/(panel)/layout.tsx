import Link from "next/link";
import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { AdminNav } from "@/components/AdminNav";
import { logout } from "@/lib/admin-actions";
import { createClient, hasSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin | DIGIDAW", robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  let unread = 0;
  if (hasSupabase) {
    const supabase = await createClient();
    const { count } = await supabase.from("messages").select("id", { count: "exact", head: true }).eq("status", "new");
    unread = count ?? 0;
  }
  return (
    <div className="adm">
      <aside className="adm-side">
        <div style={{ padding: "0 8px" }}><Logo inverted sub="ADMIN PANEL" /></div>
        <AdminNav unread={unread} />
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
          <Link href="/" target="_blank" className="btn btn-line" style={{ minHeight: 44 }}>Lihat Website</Link>
          <form action={logout}><button className="btn btn-line" type="submit" style={{ minHeight: 44, width: "100%" }}>Keluar</button></form>
        </div>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
