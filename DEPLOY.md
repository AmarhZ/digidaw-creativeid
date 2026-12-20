# Panduan Pemasangan hingga Deploy ke Vercel: DIGIDAW Creative ID

Urutan: siapkan komputer, Supabase, jalankan lokal, GitHub, Vercel, domain. Semuanya bisa memakai paket gratis.

## 0. Yang perlu disiapkan
- **Node.js versi 20.9 atau lebih baru.** Cek dengan `node -v`. Unduh dari https://nodejs.org (pilih LTS).
- **Akun** di https://supabase.com, https://github.com, dan https://vercel.com.
- **Git** terpasang (`git --version`). Unduh dari https://git-scm.com bila belum ada.
- Berkas `digidaw-creative-id.zip` yang sudah diekstrak.

## 1. Pasang proyek di komputer
```bash
cd digidaw
npm install
```
Jalankan `npm install` lagi setiap kali Anda mengganti berkas dengan versi baru. Versi terbaru menambah paket font. Tanpa `npm install`, muncul error `Can't resolve '@fontsource-variable/inter/wght.css'`.

## 2. Siapkan Supabase
1. **Buat proyek.** Klik **New project**, beri nama, isi kata sandi database (simpan), pilih region terdekat (misalnya Singapore), lalu tunggu beberapa menit sampai siap.
2. **Buat tabel.** Buka **SQL Editor**, klik **New query**, tempel seluruh isi `supabase/schema.sql`, lalu **Run**. Hasilnya harus "Success". Cek di **Table Editor**: ada tabel `site_settings`, `page_content`, `works`, `messages`. Cek di **Storage**: ada bucket `media`.
3. **Buat akun admin.** Buka **Authentication**, **Users**, **Add user**, **Create new user**. Isi email dan kata sandi kuat, **centang Auto Confirm User**, lalu **Create user**.
4. **Matikan pendaftaran bebas.** Buka **Authentication**, **Sign In / Providers**, lalu matikan **Allow new users to sign up**. Tanpa ini, orang asing bisa mendaftar dan otomatis menjadi admin.
5. **Salin kunci.** Buka **Project Settings**, **API** (atau **API Keys**). Salin **Project URL** (`https://xxxx.supabase.co`) dan kunci **anon public** (atau **publishable**). Jangan pakai kunci `service_role`.

## 3. Jalankan di komputer
```bash
cp .env.example .env.local
```
(Windows: salin berkas `.env.example` dan beri nama `.env.local`.) Isi:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=kunci-anon-anda
NEXT_PUBLIC_SITE_URL=
```
`NEXT_PUBLIC_SITE_URL` boleh kosong saat lokal. Lalu:
```bash
npm run dev
```
Buka http://localhost:3000 untuk website dan http://localhost:3000/admin/login untuk admin. Setelah mengubah `.env.local`, hentikan server (Ctrl+C) dan jalankan lagi.

**Uji dulu sebelum deploy:**
- Masuk ke admin dengan akun tadi.
- Isi **Pengaturan Situs** (alamat, telepon, email) lalu simpan, dan lihat hasilnya di website.
- Tambah satu karya dengan gambar dan statusnya **Terbit**.
- Kirim pesan dari halaman Kontak dan pastikan muncul di **Pesan Masuk**.

## 4. Kirim kode ke GitHub
1. Buat repositori baru di GitHub (pilih **Private**, jangan centang README).
2. Di folder proyek:
```bash
git init
git add .
git commit -m "DIGIDAW Creative ID"
git branch -M main
git remote add origin https://github.com/NAMA-ANDA/digidaw.git
git push -u origin main
```
`.env.local` sudah masuk `.gitignore`, jadi kunci tidak ikut terunggah. Bila diminta login saat `git push`, pakai GitHub Desktop atau Personal Access Token (Settings, Developer settings).

## 5. Deploy di Vercel
1. Masuk ke Vercel dengan akun GitHub, klik **Add New**, **Project**, lalu **Import** repositori tadi.
2. Framework otomatis terdeteksi **Next.js**. Biarkan pengaturan build bawaan.
3. Buka **Environment Variables**, tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (isi alamat website, misalnya `https://digidaw.id`; bila belum ada domain, isi setelah deploy pertama)
4. Klik **Deploy**. Setelah selesai Anda mendapat alamat `https://nama-proyek.vercel.app`.
5. **Penting:** variabel `NEXT_PUBLIC_...` ditanam saat build. Bila Anda mengubah atau menambahnya, buka **Deployments**, klik titik tiga pada deploy terakhir, lalu **Redeploy**.
6. Di Supabase, buka **Authentication**, **URL Configuration**, lalu isi **Site URL** dengan alamat Vercel (atau domain Anda).

Setiap `git push` ke `main` men-deploy ulang otomatis.

## 6. Pasang domain sendiri
1. Vercel: **Settings**, **Domains**, **Add**, ketik domain Anda.
2. Masukkan data DNS yang ditampilkan Vercel ke pengelola domain Anda (biasanya record **A** ke `76.76.21.21` untuk domain utama dan **CNAME** ke `cname.vercel-dns.com` untuk `www`). Pakai nilai yang tertera di halaman Vercel Anda, karena bisa berubah.
3. Tunggu beberapa menit sampai beberapa jam. HTTPS aktif otomatis.
4. Ganti `NEXT_PUBLIC_SITE_URL` di Vercel dan **Site URL** di Supabase dengan domain baru, lalu **Redeploy**.

## 7. Daftar periksa setelah online
- [ ] `/admin` meminta login.
- [ ] Kirim pesan dari formulir dan pastikan muncul di admin.
- [ ] Alamat, telepon, email, media sosial, dan SEO sudah diisi di **Pengaturan Situs**.
- [ ] Karya, klien, testimoni, dan tim sudah diisi. Bagian Klien dan Tim tersembunyi bila kosong, dan Testimoni harus dinyalakan di **Halaman, Beranda**.
- [ ] Buka `/robots.txt` dan `/sitemap.xml`.
- [ ] Cek di ponsel asli, lalu jalankan https://pagespeed.web.dev.

## 8. Mengelola akun admin
- **Tambah admin:** ulangi langkah 2.3.
- **Ganti kata sandi:** jangan pakai email pemulihan, karena website belum punya halaman untuk mengisinya. Jalankan di **SQL Editor**:
```sql
update auth.users
set encrypted_password = crypt('KATA-SANDI-BARU', gen_salt('bf')), updated_at = now()
where email = 'email-admin@contoh.com';
```
- Semua akun di daftar Users adalah admin penuh. Buat hanya untuk orang tepercaya.

## 9. Pemecahan masalah
| Gejala | Penyebab dan solusi |
|---|---|
| `Can't resolve '@fontsource-variable/...'` | Jalankan `npm install`. Bila masih, hapus `node_modules` dan `.next`, lalu `npm install`. |
| Login: "Email atau kata sandi salah" | Cek kolom **Confirmed at** di Users (harus terisi), pastikan akun ada di proyek Supabase yang sama dengan isi `.env`, atau buat ulang akun dengan **Auto Confirm User**. |
| Login: "Gagal masuk (...)" | Baca pesannya. Biasanya kunci API salah atau proyek Supabase dijeda. |
| Pesan "Supabase belum dikonfigurasi" | `.env.local` kosong atau salah, atau server belum dijalankan ulang. Di Vercel, variabel belum diisi atau belum Redeploy. |
| Formulir kontak gagal | `schema.sql` belum dijalankan, atau tabel `messages` belum ada. |
| Unggah gambar gagal | Bucket `media` atau kebijakannya belum ada. Jalankan ulang bagian storage di `schema.sql`. Ukuran maksimal 5 MB. |
| Perubahan tidak tampil | Lewat admin langsung tampil. Bila data diubah langsung di dashboard Supabase, tunggu maksimal 5 menit. |
| Website kosong tiba-tiba | Proyek Supabase gratis dijeda bila lama tidak dipakai. Aktifkan lagi dari dashboard. |
| Build Vercel gagal | Buka log build di Vercel. Pastikan `package.json` dan `package-lock.json` ikut di-push. |

## Catatan keamanan
- Kunci **anon** aman berada di browser. Keamanan data dijaga aturan akses (RLS) di `schema.sql`.
- **Jangan pernah** memasukkan kunci `service_role` ke Vercel atau kode.
- Notifikasi email untuk pesan baru belum ada, jadi cek menu **Pesan Masuk** secara berkala.
