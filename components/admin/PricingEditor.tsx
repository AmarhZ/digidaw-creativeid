import { DEFAULT_PRICING, PRICING_SLOTS, getPricing, type PageContent } from "@/lib/content/shared";

/** Editor paket harga: tiga slot tetap. Slot dengan nama kosong tidak ditampilkan di website. */
export function PricingEditor({ page }: { page: PageContent }) {
  const pr = getPricing(page);
  const plans = Array.from({ length: PRICING_SLOTS }, (_, i) => pr.plans[i] ?? DEFAULT_PRICING.plans[i] ?? { name: "", from: "", price: "", desc: "", features: [] });
  const popular = plans.findIndex((p) => p.popular);
  const fld = (id: string, label: string, value: string, max = 120) => (
    <div className="f"><label htmlFor={id}>{label}</label><input className="in" id={id} name={id} defaultValue={value} maxLength={max} /></div>
  );
  return (
    <div className="acard">
      <h2>Paket Harga</h2>
      <label className="sw" htmlFor="pr_enabled">
        <span>Tampilkan bagian paket harga di halaman Layanan</span>
        <input type="checkbox" id="pr_enabled" name="pr_enabled" defaultChecked={pr.enabled} />
      </label>
      <span style={{ color: "var(--muted)", fontSize: 14 }}>
        {page.pricing ? "Kosongkan nama paket untuk menyembunyikannya." : "Isian di bawah hanyalah contoh. Sesuaikan nama dan harga sebelum mengaktifkan."} Satu baris fitur per baris. Kolom English boleh dikosongkan (memakai teks Indonesia).
      </span>
      {plans.map((p, i) => (
        <fieldset key={i} style={{ border: "1px solid var(--line)", borderRadius: 10, padding: 16, display: "flex", flexDirection: "column", gap: 14, margin: 0 }}>
          <legend style={{ padding: "0 8px", fontWeight: 700 }}>Paket {i + 1}</legend>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {fld(`pr_name_${i}`, "Nama paket", p.name, 40)}
            {fld(`pr_from_${i}`, "Label di atas harga", p.from, 40)}
            {fld(`pr_price_${i}`, "Harga", p.price, 40)}
          </div>
          {fld(`pr_desc_${i}`, "Deskripsi singkat", p.desc, 160)}
          <div className="f" style={{ flex: "none" }}>
            <label htmlFor={`pr_features_${i}`}>Fitur (satu per baris, maks. 10)</label>
            <textarea className="in" id={`pr_features_${i}`} name={`pr_features_${i}`} rows={6} defaultValue={p.features.join("\n")} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {fld(`pr_en_name_${i}`, "Name (English)", p.en?.name ?? "", 40)}
            {fld(`pr_en_from_${i}`, "Label above price (English)", p.en?.from ?? "", 40)}
            {fld(`pr_en_price_${i}`, "Price (English, optional)", p.en?.price ?? "", 40)}
          </div>
          {fld(`pr_en_desc_${i}`, "Short description (English)", p.en?.desc ?? "", 160)}
          <div className="f" style={{ flex: "none" }}>
            <label htmlFor={`pr_en_features_${i}`}>Features (English, one per line)</label>
            <textarea className="in" id={`pr_en_features_${i}`} name={`pr_en_features_${i}`} rows={5} defaultValue={(p.en?.features ?? []).join("\n")} />
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600 }}>
            <input type="radio" name="pr_popular" value={i} defaultChecked={popular === i} /> Tandai sebagai paling diminati
          </label>
        </fieldset>
      ))}
      <label style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600 }}>
        <input type="radio" name="pr_popular" value="-1" defaultChecked={popular < 0} /> Tanpa penanda paling diminati
      </label>
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="pr_note">Catatan di bawah paket</label>
        <input className="in" id="pr_note" name="pr_note" defaultValue={pr.note} maxLength={300} />
      </div>
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="pr_note_en">Note below plans (English)</label>
        <input className="in" id="pr_note_en" name="pr_note_en" defaultValue={pr.noteEn} maxLength={300} />
      </div>
    </div>
  );
}
