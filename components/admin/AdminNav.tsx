"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin", label: "Dasbor" },
  { href: "/admin/halaman", label: "Halaman" },
  { href: "/admin/karya", label: "Karya" },
  { href: "/admin/pesan", label: "Pesan Masuk" },
  { href: "/admin/pengaturan", label: "Pengaturan Situs" },
];

export function AdminNav({ badge }: { badge: ReactNode }) {
  const path = usePathname();
  return (
    <nav className="adm-nav" aria-label="Menu admin">
      {ITEMS.map((i) => {
        const on = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} className={`nv${on ? " on" : ""}`} aria-current={on ? "page" : undefined}>
            <span>{i.label}</span>
            {i.href === "/admin/pesan" && badge}
          </Link>
        );
      })}
    </nav>
  );
}
