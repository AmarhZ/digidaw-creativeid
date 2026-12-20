import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export const hasSupabase = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export async function createClient() {
  const store = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return store.getAll();
        },
        setAll(list) {
          try {
            list.forEach(({ name, value, options }) => store.set(name, value, options));
          } catch {
            // dipanggil dari Server Component: sesi disegarkan oleh proxy
          }
        },
      },
    },
  );
}

/** Pastikan pemanggil sudah login sebagai admin. Dipakai di setiap server action. */
export async function requireAdmin() {
  if (!hasSupabase) throw new Error("Supabase belum dikonfigurasi.");
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Tidak berwenang.");
  return { supabase, user: data.user };
}
