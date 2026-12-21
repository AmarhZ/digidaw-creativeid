"use client";

import { usePathname } from "next/navigation";

/**
 * Animasi masuk untuk isi halaman saja. Sengaja tidak membungkus header, footer, tombol WhatsApp,
 * dan tombol kembali ke atas: elemen "fixed" di dalam pembungkus ber-transform akan menempel pada
 * pembungkus itu (ikut tergulir) dan bukan pada layar.
 */
export function PageIn({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div key={path} className="page-in">
      {children}
    </div>
  );
}
