# DIGIDAW Creative ID

Website perusahaan + panel admin. Next.js (App Router), TypeScript, Supabase.

## Menjalankan
1. `npm install`
2. Buat proyek di https://supabase.com, lalu jalankan isi `supabase/schema.sql` di SQL Editor.
3. Supabase > Authentication > Users > Add user: buat akun admin (email + kata sandi).
   Supabase > Authentication > Sign In / Providers: matikan "Allow new users to sign up".
4. Salin `.env.example` menjadi `.env.local`, isi URL dan anon key (Project Settings > API).
5. `npm run dev`, buka http://localhost:3000 dan http://localhost:3000/admin

Tanpa `.env.local`, website tetap tampil dengan teks bawaan, tetapi formulir dan admin tidak aktif.

## Struktur
- `app/(site)`: Beranda, Tentang, Layanan, Karya, Kontak
- `app/admin`: login, dasbor, halaman, karya, pesan, pengaturan
- `proxy.ts`: melindungi /admin
- `lib/actions/admin.ts`: semua aksi admin (setiap aksi memeriksa login, dan RLS Supabase memeriksa ulang)
- `supabase/schema.sql`: tabel, kebijakan RLS, bucket gambar

## Performa
- Halaman publik dibuat statis (ISR) dan disegarkan tiap 5 menit. Saat admin menyimpan, cache dibersihkan otomatis sehingga perubahan langsung tampil. Bila data diubah langsung di dashboard Supabase, perubahan muncul dalam maksimal 5 menit.
- Font dihosting sendiri (paket `@fontsource`), logo dioptimalkan lewat `next/image`.
- Isi `NEXT_PUBLIC_SITE_URL` (misalnya `https://digidaw.id`) agar sitemap dan metadata memakai domain Anda.

## Fitur tambahan
- Tombol WhatsApp melayang (diatur di Admin, Pengaturan Situs).
- Halaman rincian karya `/karya/[slug]`, masuk ke sitemap otomatis.
- Gambar pratinjau (Open Graph) otomatis, halaman 404 dan error khusus.
- Pembatas formulir kontak di database (jalankan `supabase/migrations/002_detail_karya_dan_pembatas.sql`).
- Animasi muncul memakai pengecekan posisi (bukan hanya IntersectionObserver) agar tidak ada elemen yang tertinggal tersembunyi.
- Dua bahasa: Indonesia di `/`, Inggris di `/en` (kamus di `lib/i18n/id.ts` dan `lib/i18n/en.ts`, pengalih di menu atas, hreflang dan sitemap otomatis). Terjemahan konten diisi di admin; jalankan `supabase/migrations/003_bahasa_inggris.sql`.
- Kembali ke atas dengan cincin progres, FAQ di halaman Layanan, efek kilau tombol.

## Struktur proyek
```
app/
  layout.tsx, not-found.tsx, error.tsx, robots.ts, sitemap.ts, opengraph-image.tsx
  styles/            CSS dipecah per tema; index.css mengatur urutan (urutan = kaskade, jangan diubah sembarangan)
    base.css           warna, tipografi, tata letak umum
    site.css           header, hero, kartu, formulir, footer
    admin.css          panel admin
    motion.css         keadaan awal animasi masuk, hover, hero
    responsive.css     titik henti responsif, navbar transparan, kerangka pemuatan
    motion-pages.css   animasi halaman, bar progres, footer
    features.css       WhatsApp, rincian karya, kembali ke atas, FAQ
  (site)/[lang]/     halaman publik (lang = id atau en; id tanpa awalan lewat proxy.ts)
  admin/             login dan panel admin (dilindungi proxy.ts)
components/
  site/              header, footer, kartu karya, formulir, tombol WhatsApp, kembali ke atas
  motion/            Reveal (animasi masuk) dan ScrollProgress
  admin/             navigasi dan formulir admin
lib/
  actions/           server action: admin.ts (butuh login) dan public.ts (formulir kontak)
  content/           index.ts (pengambilan data, cache), shared.ts (tipe, nilai bawaan, helper bahasa)
  i18n/              index.ts (helper), id.ts dan en.ts (kamus; kunci harus sama, dicek TypeScript)
  site/              seo.ts (metadata, hreflang) dan url.ts (alamat situs)
  supabase/          klien publik (tanpa cookie) dan klien server (admin)
  icons.tsx          ikon layanan
scripts/clean-stale.mjs   membersihkan berkas lama bila zip menimpa folder lama
supabase/            schema.sql dan migrations/
proxy.ts             rewrite bahasa dan perlindungan /admin
```

## Animasi
- **Muncul saat scroll** (`components/motion/Reveal.tsx`): IntersectionObserver memicu Web Animations API (opacity dan transform dijalankan compositor, tanpa timer atau kelas sisa). Ada jaring pengaman pengecekan posisi agar tidak ada elemen yang tertinggal tersembunyi.
- **Bar progres scroll**: CSS murni (`animation-timeline: scroll()`), dengan cadangan JavaScript untuk browser lama.
- **Kembali ke atas**: diperbarui langsung ke DOM tanpa merender ulang React.
- Semua animasi mati bila pengguna memilih "kurangi gerakan" di sistemnya.

## Fitur tambahan

- `lib/site/notify.ts`: notifikasi email lewat Resend (lihat DEPLOY.md bagian 10).
- `components/site/Pricing.tsx`, `components/admin/PricingEditor.tsx`: paket harga, data di `page_content.services.pricing` (JSON).
- `components/site/Mockup.tsx`: bingkai browser/ponsel untuk gambar karya, gaya di `app/styles/features.css`.

- Tekstur latar: bagian `features.css` paling bawah ("tekstur latar"). Putih bertitik, krem berkisi, gelap bertitik redup dengan cahaya emas di hero, pita emas bergaris diagonal. Untuk menghapusnya, hapus blok itu.
