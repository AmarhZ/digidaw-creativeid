-- Migrasi 003: kolom terjemahan Inggris untuk karya.
-- Pengaturan dan isi halaman memakai kolom JSON, jadi tidak perlu perubahan tabel.
-- Aman dijalankan berulang kali. Jalankan di Supabase > SQL Editor > New query > Run.
alter table public.works add column if not exists title_en text;
alter table public.works add column if not exists description_en text;
alter table public.works add column if not exists body_en text;
