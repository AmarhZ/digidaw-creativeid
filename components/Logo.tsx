import Link from "next/link";

export function Logo({ inverted = false, sub = "CREATIVE ID" }: { inverted?: boolean; sub?: string }) {
  return (
    <Link href="/" className="brand" aria-label="DIGIDAW Creative ID, beranda">
      <span className={`brand-mark${inverted ? " inv" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/owl.png" alt="" />
      </span>
      <span className="brand-t">
        <b>DIGIDAW</b>
        <span style={inverted ? { color: "#b8b8b1" } : undefined}>{sub}</span>
      </span>
    </Link>
  );
}
