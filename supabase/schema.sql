-- DIGIDAW Creative ID - skema database Supabase
-- Jalankan seluruh isi file ini di Supabase > SQL Editor.

create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.page_content (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.works (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('website','web-app','mobile-app','software')),
  description text not null default '',
  image_url text,
  link_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text check (char_length(phone) <= 40),
  company text check (char_length(company) <= 160),
  message text not null check (char_length(message) between 1 and 5000),
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  created_at timestamptz not null default now()
);

insert into public.site_settings (id, data) values (1, '{}') on conflict do nothing;

-- Row Level Security
alter table public.site_settings enable row level security;
alter table public.page_content enable row level security;
alter table public.works enable row level security;
alter table public.messages enable row level security;

-- Pengunjung boleh membaca pengaturan, isi halaman, dan karya yang terbit
create policy "settings dibaca publik" on public.site_settings for select using (true);
create policy "konten dibaca publik" on public.page_content for select using (true);
create policy "karya terbit dibaca publik" on public.works for select
  using (status = 'published' or auth.role() = 'authenticated');

-- Pengunjung boleh mengirim pesan, tetapi tidak boleh membacanya
create policy "pesan dikirim publik" on public.messages for insert
  to anon, authenticated with check (status = 'new');

-- Admin (pengguna yang sudah login) boleh mengelola semuanya
create policy "admin kelola settings" on public.site_settings for all to authenticated using (true) with check (true);
create policy "admin kelola konten" on public.page_content for all to authenticated using (true) with check (true);
create policy "admin kelola karya" on public.works for all to authenticated using (true) with check (true);
create policy "admin kelola pesan" on public.messages for all to authenticated using (true) with check (true);

-- Penyimpanan gambar
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict do nothing;
create policy "media dibaca publik" on storage.objects for select using (bucket_id = 'media');
create policy "admin unggah media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "admin ubah media" on storage.objects for update to authenticated using (bucket_id = 'media');
create policy "admin hapus media" on storage.objects for delete to authenticated using (bucket_id = 'media');
