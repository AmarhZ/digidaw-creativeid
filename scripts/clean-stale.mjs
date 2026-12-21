// Menghapus berkas versi lama yang tertinggal bila zip baru diekstrak menimpa folder lama.
// Sejak dukungan dua bahasa, halaman publik ada di app/(site)/[lang]/. Salinan lama di app/(site)/
// membuat build gagal ("Export EXPERTISE doesn't exist ..."). Aman dijalankan berulang kali.
import { existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const site = join(process.cwd(), "app", "(site)");
if (existsSync(join(site, "[lang]"))) {
  for (const name of ["page.tsx", "layout.tsx", "tentang", "layanan", "karya", "kontak"]) {
    const p = join(site, name);
    if (existsSync(p)) {
      rmSync(p, { recursive: true, force: true });
      console.log(`[clean-stale] dihapus: app/(site)/${name}`);
    }
  }
}
