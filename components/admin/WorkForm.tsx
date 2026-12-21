import Link from "next/link";
import { saveWork } from "@/lib/actions/admin";
import { CATEGORIES, type Work } from "@/lib/content";

export function WorkForm({ work }: { work?: Work }) {
  return (
    <form action={saveWork} className="acard" style={{ maxWidth: 760 }}>
      {work && <input type="hidden" name="id" value={work.id} />}
      {work?.image_url && <input type="hidden" name="image_url" value={work.image_url} />}
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="title">Judul karya</label>
        <input className="in" id="title" name="title" defaultValue={work?.title} required maxLength={160} />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        <div className="f">
          <label htmlFor="category">Kategori</label>
          <select className="in" id="category" name="category" defaultValue={work?.category ?? "website"}>
            {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        <div className="f">
          <label htmlFor="status">Status</label>
          <select className="in" id="status" name="status" defaultValue={work?.status ?? "draft"}>
            <option value="draft">Draf</option>
            <option value="published">Terbit</option>
          </select>
        </div>
        <div className="f">
          <label htmlFor="sort_order">Urutan (kecil tampil dulu)</label>
          <input className="in" id="sort_order" name="sort_order" type="number" defaultValue={work?.sort_order ?? 0} />
        </div>
      </div>
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="description">Deskripsi singkat</label>
        <textarea className="in" id="description" name="description" rows={4} defaultValue={work?.description} maxLength={1000} />
      </div>
      <fieldset style={{ border: "1px solid var(--line)", borderRadius: 10, padding: 16, display: "flex", flexDirection: "column", gap: 14, margin: 0 }}>
        <legend style={{ padding: "0 8px", fontWeight: 600 }}>English version (opsional)</legend>
        <div className="f" style={{ flex: "none" }}>
          <label htmlFor="title_en">Title</label>
          <input className="in" id="title_en" name="title_en" defaultValue={work?.title_en ?? ""} maxLength={160} />
        </div>
        <div className="f" style={{ flex: "none" }}>
          <label htmlFor="description_en">Short description</label>
          <textarea className="in" id="description_en" name="description_en" rows={3} defaultValue={work?.description_en ?? ""} maxLength={1000} />
        </div>
        <div className="f" style={{ flex: "none" }}>
          <label htmlFor="body_en">Project story</label>
          <textarea className="in" id="body_en" name="body_en" rows={6} defaultValue={work?.body_en ?? ""} maxLength={8000} />
        </div>
        <span style={{ color: "var(--muted)", fontSize: 13 }}>Kosong = memakai teks Indonesia.</span>
      </fieldset>
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="link_url">Tautan proyek (opsional)</label>
        <input className="in" id="link_url" name="link_url" type="url" placeholder="https://" defaultValue={work?.link_url ?? ""} />
      </div>
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="image">Gambar (maks. 5 MB)</label>
        {work?.image_url && (
          <div className="ph r169" style={{ maxWidth: 320 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={work.image_url} alt="Gambar saat ini" />
          </div>
        )}
        <input className="in" id="image" name="image" type="file" accept="image/*" style={{ padding: 10 }} />
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        <button className="btn btn-dark" type="submit">Simpan</button>
        <Link href="/admin/karya" className="btn btn-out">Batal</Link>
      </div>
    </form>
  );
}
