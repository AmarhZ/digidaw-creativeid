// Tampil seketika saat pindah menu, sementara data halaman tujuan dimuat.
export default function Loading() {
  return (
    <>
      <div className="admin-busy" aria-hidden="true" />
      <div role="status" aria-label="Memuat halaman" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="skel" style={{ height: 34, width: 240 }} />
          <div className="skel" style={{ height: 16, width: 360, maxWidth: "100%" }} />
        </div>
        <div className="grid g4" style={{ gap: 20 }}>
          {[0, 1, 2, 3].map((i) => <div key={i} className="skel" style={{ height: 110, borderRadius: 12 }} />)}
        </div>
        <div className="skel" style={{ height: 280, borderRadius: 12 }} />
      </div>
    </>
  );
}
