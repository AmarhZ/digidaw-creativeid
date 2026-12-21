"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#0a0a0a", color: "#fff", textAlign: "center" }}>
      <div style={{ maxWidth: 520, display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <h1 style={{ fontSize: 32, margin: 0 }}>Terjadi kendala.</h1>
        <p style={{ color: "#c9c9c3", margin: 0 }}>Halaman gagal dimuat. Silakan coba lagi sebentar lagi.</p>
        <button type="button" onClick={reset} style={{ background: "#ffc21a", color: "#0a0a0a", border: 0, padding: "14px 28px", fontWeight: 700, borderRadius: 6, cursor: "pointer" }}>Coba lagi</button>
      </div>
    </main>
  );
}
