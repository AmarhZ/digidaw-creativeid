// Menghapus berkas versi lama yang tertinggal bila zip baru diekstrak MENIMPA folder lama.
// Berkas lama yang bertabrakan dengan struktur baru dapat membuat build gagal atau memunculkan
// kembali bug lama. Skrip ini hanya menghapus berkas lama bila padanan barunya sudah ada.
// Dijalankan otomatis sebelum `npm run dev` dan `npm run build`. Aman diulang.
import { existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const has = (p) => existsSync(join(root, p));

// [berkas/folder lama, penanda bahwa versi baru sudah ada]
const STALE = [
  // halaman publik pindah ke app/(site)/[lang]/ (dua bahasa)
  ...["page.tsx", "layout.tsx", "template.tsx", "tentang", "layanan", "karya", "kontak"].map((n) => [`app/(site)/${n}`, "app/(site)/[lang]"]),
  // CSS dipecah ke app/styles/
  ["app/globals.css", "app/styles/index.css"],
  // komponen dikelompokkan: site / motion / admin
  ...["SiteHeader", "SiteFooter", "Parts", "WorksBrowser", "ContactForm", "WhatsAppButton", "BackToTop", "NotFoundView", "Logo", "LangSync", "PageIn"].map((n) => [`components/${n}.tsx`, `components/site/${n}.tsx`]),
  ...["Reveal", "ScrollProgress"].map((n) => [`components/${n}.tsx`, `components/motion/${n}.tsx`]),
  ...["AdminNav", "WorkForm", "ListEditors"].map((n) => [`components/${n}.tsx`, `components/admin/${n}.tsx`]),
  // lib dikelompokkan
  ["lib/admin-actions.ts", "lib/actions/admin.ts"],
  ["lib/public-actions.ts", "lib/actions/public.ts"],
  ["lib/content.ts", "lib/content/index.ts"],
  ["lib/shared.ts", "lib/content/shared.ts"],
  ["lib/services.tsx", "lib/icons.tsx"],
  ["lib/seo.ts", "lib/site/seo.ts"],
  ["lib/site-url.ts", "lib/site/url.ts"],
  ["lib/i18n.ts", "lib/i18n/index.ts"],
];

for (const [stale, marker] of STALE) {
  if (has(stale) && has(marker)) {
    rmSync(join(root, stale), { recursive: true, force: true });
    console.log(`[clean-stale] dihapus: ${stale}`);
  }
}
