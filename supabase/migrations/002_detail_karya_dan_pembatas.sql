-- Migrasi 002: halaman rincian karya + pembatas pengiriman formulir.
-- Aman dijalankan berulang kali. Jalankan di Supabase > SQL Editor > New query > Run.

-- 1) Kolom baru untuk rincian karya
alter table public.works add column if not exists slug text;
alter table public.works add column if not exists client text;
alter table public.works add column if not exists tech text;
alter table public.works add column if not exists result text;
alter table public.works add column if not exists body text;
alter table public.works add column if not exists gallery text[] not null default '{}';

-- isi slug untuk karya yang sudah ada (judul + 4 karakter id agar unik)
update public.works
set slug = coalesce(nullif(trim(both '-' from lower(regexp_replace(title, '[^a-zA-Z0-9]+', '-', 'g'))), ''), 'karya')
           || '-' || left(id::text, 4)
where slug is null or slug = '';

create unique index if not exists works_slug_key on public.works (slug);

-- 2) Pembatas pengiriman pesan
alter table public.messages add column if not exists ip_hash text;
create index if not exists messages_ip_created_idx on public.messages (ip_hash, created_at);
create index if not exists messages_email_created_idx on public.messages (email, created_at);

create or replace function public.limit_messages() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- maksimal 3 pesan per perangkat/IP dalam 10 menit
  if new.ip_hash is not null and (
    select count(*) from public.messages
    where ip_hash = new.ip_hash and created_at > now() - interval '10 minutes'
  ) >= 3 then
    raise exception 'rate_limit';
  end if;
  -- maksimal 3 pesan per email dalam 1 jam
  if (
    select count(*) from public.messages
    where lower(email) = lower(new.email) and created_at > now() - interval '1 hour'
  ) >= 3 then
    raise exception 'rate_limit';
  end if;
  -- batas banjir keseluruhan: 40 pesan per 10 menit
  if (
    select count(*) from public.messages where created_at > now() - interval '10 minutes'
  ) >= 40 then
    raise exception 'rate_limit';
  end if;
  return new;
end $$;

drop trigger if exists messages_limit on public.messages;
create trigger messages_limit before insert on public.messages
  for each row execute function public.limit_messages();
