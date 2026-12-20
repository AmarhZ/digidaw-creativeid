import { createClient } from "@supabase/supabase-js";

export const hasPublicSupabase = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

/** Klien tanpa sesi login: hanya melihat data publik (aturan RLS tetap berlaku). */
export function publicClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      // fetch dengan cache data Next.js: dipakai ulang sampai 5 menit atau sampai tag "content" dibersihkan
      fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 300, tags: ["content"] } }),
    },
  });
}
