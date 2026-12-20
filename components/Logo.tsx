import Image from "next/image";
import Link from "next/link";

export function Logo({ inverted = false, sub = "CREATIVE ID" }: { inverted?: boolean; sub?: string }) {
  return (
    <Link href="/" className="brand">
      <span className={`brand-mark${inverted ? " inv" : ""}`}>
        <Image src="/owl.png" alt="" width={42} height={47} priority />
      </span>
      <span className="brand-t">
        <b>DIGIDAW</b>
        <span style={inverted ? { color: "#b8b8b1" } : undefined}>{sub}</span>
      </span>
    </Link>
  );
}
