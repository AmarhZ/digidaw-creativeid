# Panduan Deploy: DIGIDAW Creative ID

Urutan: Supabase, lalu GitHub, lalu Vercel, lalu domain. Semuanya bisa dimulai dengan paket gratis.

## 1. Siapkan Supabase
1. Buat akun dan proyek baru di https://supabase.com. Catat kata sandi database.
2. Buka **SQL Editor**, tempel seluruh isi `supabase/schema.sql`, lalu **Run**.
3. Buka **Authentication > Users > Add user**. Isi email dan kata sandi admin, centang auto confirm.
4. Buka **Authentication > Sign In / Providers** dan matikan **Allow new users to sign up**. Tanpa ini, orang asing bisa mendaftar dan ikut menjadi admin.
5. Buka **Project Settings > API**. Salin **Project URL** dan **anon public key**.

## 2. Coba di komputer
```bash
cp .env.example .env.local     # isi URL dan anon key dari langkah 1
npm install
npm run dev
```
Buka http://localhost:3000/admin, masuk dengan akun admin, isi **Pengaturan Situs**, lalu tambahkan satu karya untuk menguji unggah gambar. Kirim juga satu pesan dari halaman Kontak dan pastikan muncul di **Pesan Masuk**.

## 3. Kirim kode ke GitHub
Buat repositori kosong (private) di GitHub, lalu:
```bash
git init
git add .
git commit -m "DIGIDAW Creative ID"
git branch -M main
git remote add origin https://github.com/NAMA-ANDA/digidaw.git
git push -u origin main
```
Berkas `.env.local` sudah masuk `.gitignore`, jadi kunci tidak ikut terunggah.

## 4. Deploy di Vercel
1. Masuk ke https://vercel.com dengan akun GitHub, klik **Add New > Project**, pilih repositori tadi.
2. Framework otomatis terdeteksi sebagai Next.js. Biarkan pengaturan build bawaan.
3. Di **Environment Variables**, tambahkan dua variabel yang sama dengan `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Klik **Deploy**. Setelah selesai, Anda mendapat alamat `https://nama-proyek.vercel.app`.
5. Kembali ke Supabase, buka **Authentication > URL Configuration**. Isi **Site URL** dengan alamat Vercel tadi.

Setiap `git push` ke `main` akan men-deploy ulang otomatis.

## 5. Pasang domain sendiri
1. Vercel: **Settings > Domains > Add**, ketik domain Anda (misalnya `digidaw.id`).
2. Vercel menampilkan data DNS. Masukkan ke pengelola domain Anda:
   - domain utama: record **A** ke `76.76.21.21`
   - `www`: record **CNAME** ke `cname.vercel-dns.com`
   Nilai ini bisa berubah, jadi pakai yang tertera di halaman Vercel Anda.
3. Tunggu propagasi (biasanya beberapa menit sampai beberapa jam). HTTPS aktif otomatis.
4. Ganti **Site URL** di Supabase dengan domain baru.

## 6. Daftar periksa setelah online
- [ ] Buka `/admin`, pastikan harus login dulu.
- [ ] Kirim pesan dari formulir dan pastikan muncul di admin.
- [ ] Isi alamat, telepon, email, dan media sosial di Pengaturan Situs.
- [ ] Isi judul dan deskripsi SEO di Pengaturan Situs.
- [ ] Tambahkan karya, klien, testimoni, dan tim, lalu cek tampilannya di ponsel.
- [ ] Cek halaman di ponsel asli, bukan hanya di komputer.

## Catatan
- **Proyek Supabase gratis dapat dijeda** bila lama tidak dipakai. Bila website tiba-tiba kosong, buka dashboard Supabase dan aktifkan kembali.
- **Cadangan data:** unduh cadangan berkala dari dashboard Supabase bila data sudah penting.
- **Notifikasi email untuk pesan baru belum ada.** Pesan hanya tampil di admin, jadi cek berkala. Notifikasi email bisa ditambahkan nanti.
- **Kunci anon aman dipublikasikan.** Keamanan data dijaga oleh aturan akses (RLS) di `schema.sql`. Jangan pernah menaruh kunci `service_role` di Vercel atau di kode.
