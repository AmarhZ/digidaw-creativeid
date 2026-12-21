import Image from "next/image";
import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";

export function Logo({ inverted = false, sub = "CREATIVE ID", lang = "id" }: { inverted?: boolean; sub?: string; lang?: Lang }) {
  return (
    <Link href={href(lang, "/")} className="brand">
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
