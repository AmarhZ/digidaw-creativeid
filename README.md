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
- `lib/admin-actions.ts`: semua aksi admin (setiap aksi memeriksa login, dan RLS Supabase memeriksa ulang)
- `supabase/schema.sql`: tabel, kebijakan RLS, bucket gambar

## Performa
- Halaman publik dibuat statis (ISR) dan disegarkan tiap 5 menit. Saat admin menyimpan, cache dibersihkan otomatis sehingga perubahan langsung tampil. Bila data diubah langsung di dashboard Supabase, perubahan muncul dalam maksimal 5 menit.
- Font dihosting sendiri (paket `@fontsource`), logo dioptimalkan lewat `next/image`.
- Isi `NEXT_PUBLIC_SITE_URL` (misalnya `https://digidaw.id`) agar sitemap dan metadata memakai domain Anda.
