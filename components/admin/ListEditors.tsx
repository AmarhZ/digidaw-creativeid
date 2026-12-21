"use client";

import { useRef, useState } from "react";

type Row<T> = T & { _id: number };

function useRows<T extends object>(initial: T[], empty: T) {
  const next = useRef(initial.length);
  const [rows, setRows] = useState<Row<T>[]>(() => initial.map((r, i) => ({ ...r, _id: i })));
  return {
    rows,
    add: () => setRows((r) => [...r, { ...empty, _id: next.current++ }]),
    remove: (id: number) => setRows((r) => r.filter((x) => x._id !== id)),
  };
}

function Shell({ title, hint, onAdd, addLabel, children, empty }: { title: string; hint: string; onAdd: () => void; addLabel: string; children: React.ReactNode; empty: boolean }) {
  return (
    <div className="acard">
      <h2>{title}</h2>
      <p style={{ fontSize: 14, color: "var(--muted)", marginTop: -8 }}>{hint}</p>
      {empty && <p style={{ color: "var(--muted)" }}>Belum ada data.</p>}
      {children}
      <div><button type="button" className="btn btn-out" onClick={onAdd}>{addLabel}</button></div>
    </div>
  );
}

const Del = ({ onClick, label }: { onClick: () => void; label: string }) => (
  <button type="button" className="lnk" onClick={onClick} aria-label={label} style={{ margin: 0, alignSelf: "flex-start" }}>Hapus</button>
);

export function ClientsEditor({ initial }: { initial: string[] }) {
  const { rows, add, remove } = useRows(initial.map((name) => ({ name })), { name: "" });
  return (
    <Shell title="Klien" hint="Nama klien yang tampil di beranda. Bagian ini disembunyikan bila kosong." onAdd={add} addLabel="+ Tambah klien" empty={rows.length === 0}>
      {rows.map((r, i) => (
        <div key={r._id} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <label htmlFor={`c${r._id}`} style={{ position: "absolute", left: -9999 }}>Klien {i + 1}</label>
          <input className="in" id={`c${r._id}`} name="clients" defaultValue={r.name} maxLength={80} placeholder="Nama klien" />
          <Del onClick={() => remove(r._id)} label={`Hapus klien ${i + 1}`} />
        </div>
      ))}
    </Shell>
  );
}

export function TestimonialsEditor({ initial }: { initial: { quote: string; name: string; role: string }[] }) {
  const { rows, add, remove } = useRows(initial, { quote: "", name: "", role: "" });
  return (
    <Shell title="Testimoni" hint="Aktifkan bagian Testimoni di atas agar tampil di beranda." onAdd={add} addLabel="+ Tambah testimoni" empty={rows.length === 0}>
      {rows.map((r, i) => (
        <div key={r._id} style={{ border: "1px solid var(--line)", borderRadius: 10, padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="f" style={{ flex: "none" }}>
            <label htmlFor={`tq${r._id}`}>Testimoni {i + 1}</label>
            <textarea className="in" id={`tq${r._id}`} name="t_quote" rows={3} defaultValue={r.quote} maxLength={500} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <div className="f"><label htmlFor={`tn${r._id}`}>Nama</label><input className="in" id={`tn${r._id}`} name="t_name" defaultValue={r.name} maxLength={80} /></div>
            <div className="f"><label htmlFor={`tr${r._id}`}>Jabatan, perusahaan</label><input className="in" id={`tr${r._id}`} name="t_role" defaultValue={r.role} maxLength={120} /></div>
          </div>
          <Del onClick={() => remove(r._id)} label={`Hapus testimoni ${i + 1}`} />
        </div>
      ))}
    </Shell>
  );
}

export function TeamEditor({ initial }: { initial: { name: string; role: string; image_url?: string }[] }) {
  const { rows, add, remove } = useRows(
    initial.map((m) => ({ name: m.name, role: m.role, image_url: m.image_url ?? "" })),
    { name: "", role: "", image_url: "" },
  );
  return (
    <Shell title="Tim Kami" hint="Anggota tim yang tampil di halaman Tentang. Bagian ini disembunyikan bila kosong." onAdd={add} addLabel="+ Tambah anggota" empty={rows.length === 0}>
      {rows.map((r, i) => (
        <div key={r._id} style={{ border: "1px solid var(--line)", borderRadius: 10, padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          <input type="hidden" name="m_image_url" defaultValue={r.image_url} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <div className="f"><label htmlFor={`mn${r._id}`}>Nama</label><input className="in" id={`mn${r._id}`} name="m_name" defaultValue={r.name} maxLength={80} /></div>
            <div className="f"><label htmlFor={`mr${r._id}`}>Jabatan</label><input className="in" id={`mr${r._id}`} name="m_role" defaultValue={r.role} maxLength={80} /></div>
          </div>
          <div className="f" style={{ flex: "none" }}>
            <label htmlFor={`mi${r._id}`}>Foto (maks. 5 MB){r.image_url ? ", kosongkan untuk mempertahankan foto saat ini" : ""}</label>
            <input className="in" id={`mi${r._id}`} name="m_image" type="file" accept="image/*" style={{ padding: 10 }} />
          </div>
          <Del onClick={() => remove(r._id)} label={`Hapus anggota ${i + 1}`} />
        </div>
      ))}
    </Shell>
  );
}
