import { saveSettings } from "@/lib/actions/admin";
import { getSettings } from "@/lib/content";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [sp, s] = await Promise.all([searchParams, getSettings()]);
  const field = (name: keyof typeof s, label: string, type = "text", ph = "") => (
    <div className="f">
      <label htmlFor={name}>{label}</label>
      <input className="in" id={name} name={name} type={type} defaultValue={s[name]} placeholder={ph} />
    </div>
  );
  return (
    <form action={saveSettings} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <h1 className="h h1">Pengaturan Situs</h1>
          <span style={{ color: "var(--muted)" }}>Identitas, kontak, media sosial, dan SEO website.</span>
        </div>
        <button className="btn btn-dark" type="submit">Simpan Perubahan</button>
      </div>
      {sp.saved && <p className="msg-ok" role="status">Pengaturan tersimpan.</p>}

      <div className="acard">
        <h2>Identitas</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>{field("name", "Nama perusahaan")}{field("tagline", "Tagline")}</div>
      </div>
      <div className="acard">
        <h2>Informasi Kontak</h2>
        <div style={{ display: "flex" }}>{field("address", "Alamat")}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {field("phone", "Telepon", "tel")}{field("email", "Email", "email")}{field("hours", "Jam kerja")}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {field("whatsapp", "Nomor WhatsApp (tombol melayang)", "tel", "08123456789")}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {field("whatsappMessage", "Pesan awal WhatsApp (Indonesia)")}{field("whatsappMessageEn", "WhatsApp opening message (English)")}
        </div>
        <span style={{ color: "var(--muted)", fontSize: 14 }}>Kosongkan nomor bila tidak ingin menampilkan tombol WhatsApp.</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "stretch" }}>
        <div className="acard" style={{ flex: "1 1 360px", minWidth: 0 }}>
          <h2>Media Sosial</h2>
          <div style={{ display: "flex" }}>{field("instagram", "Instagram", "url", "https://")}</div>
          <div style={{ display: "flex" }}>{field("linkedin", "LinkedIn", "url", "https://")}</div>
          <div style={{ display: "flex" }}>{field("youtube", "YouTube", "url", "https://")}</div>
        </div>
        <div className="acard" style={{ flex: "1 1 360px", minWidth: 0 }}>
          <h2>SEO</h2>
          <div style={{ display: "flex" }}>{field("metaTitle", "Judul meta")}</div>
          <div className="f" style={{ flex: "none" }}>
            <label htmlFor="metaDescription">Deskripsi meta</label>
            <textarea className="in" id="metaDescription" name="metaDescription" rows={4} defaultValue={s.metaDescription} maxLength={400} />
          </div>
          <div style={{ display: "flex" }}>{field("metaTitleEn", "Meta title (English)")}</div>
          <div className="f" style={{ flex: "none" }}>
            <label htmlFor="metaDescriptionEn">Meta description (English)</label>
            <textarea className="in" id="metaDescriptionEn" name="metaDescriptionEn" rows={4} defaultValue={s.metaDescriptionEn} maxLength={400} />
          </div>
        </div>
      </div>
    </form>
  );
}
