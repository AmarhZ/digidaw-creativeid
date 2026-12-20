import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Melindungi /admin: hanya pengguna yang sudah login yang boleh masuk.
export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const isLogin = request.nextUrl.pathname === "/admin/login";

  if (!url || !key) {
    // Tanpa konfigurasi Supabase, admin tidak bisa dipakai.
    return isLogin ? NextResponse.next() : NextResponse.redirect(new URL("/admin/login", request.url));
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(list) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // getClaims memeriksa tanda tangan token secara lokal, jauh lebih cepat daripada getUser
  // (yang selalu menghubungi server Supabase). Aksi yang mengubah data tetap memakai getUser.
  const { data } = await supabase.auth.getClaims();
  const authed = Boolean(data?.claims);
  if (!authed && !isLogin) return NextResponse.redirect(new URL("/admin/login", request.url));
  if (authed && isLogin) return NextResponse.redirect(new URL("/admin", request.url));
  return response;
}

export const config = { matcher: ["/admin/:path*"] };
