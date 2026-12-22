"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { CATEGORIES, DEFAULT_SETTINGS, HOME_SECTIONS, PRICING_SLOTS, slugify, type PageKey, type Pricing, type PricingPlan } from "@/lib/content";
import { createClient, hasSupabase, requireAdmin } from "@/lib/supabase/server";

const str = (fd: FormData, k: string, max = 2000) => String(fd.get(k) ?? "").trim().slice(0, max);
const refresh = () => {
  updateTag("content"); // cache data Supabase untuk halaman publik
  revalidatePath("/", "layout"); // halaman statis dibuat ulang
};

async function uploadImage(supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"], file: File, folder: string) {
  if (!file.type.startsWith("image/")) throw new Error("Berkas harus berupa gambar.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Ukuran gambar maksimal 5 MB.");
  const ext = (file.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "jpg";
  const path = `${folder}/${randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type });
  if (error) throw new Error(error.message);
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}


/* ---------- autentikasi ---------- */

export async function login(_prev: { error?: string } | null, fd: FormData) {
  if (!hasSupabase) return { error: "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY, lalu jalankan ulang." };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: str(fd, "email", 200).toLowerCase(),
    password: String(fd.get("password") ?? ""),
  });
  if (error) {
    const code = (error as { code?: string }).code ?? "";
    if (code === "invalid_credentials") return { error: "Email atau kata sandi salah. Pastikan akunnya ada di proyek Supabase yang sama dengan isi .env." };
    if (code === "email_not_confirmed") return { error: "Akun belum dikonfirmasi. Di Supabase > Authentication > Users, kolom Confirmed harus terisi." };
    // penyebab lain (kunci API salah, proyek dijeda, jaringan): tampilkan apa adanya agar mudah dilacak
    return { error: `Gagal masuk (${code || error.status || "error"}): ${error.message}` };
  }
  redirect("/admin");
}

export async function logout() {
  if (hasSupabase) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

/* ---------- halaman ---------- */

const PAGE_KEYS: PageKey[] = ["home", "about", "services", "works", "contact"];

export async function savePage(fd: FormData) {
  const { supabase } = await requireAdmin();
  const key = str(fd, "key", 20) as PageKey;
  if (!PAGE_KEYS.includes(key)) throw new Error("Halaman tidak dikenal.");

  const { data: existing } = await supabase.from("page_content").select("data").eq("key", key).maybeSingle();
  const next: Record<string, unknown> = {
    ...(existing?.data ?? {}),
    heroTitle: str(fd, "heroTitle", 200),
    heroSubtitle: str(fd, "heroSubtitle", 600),
  };
  // terjemahan Inggris (opsional, kosong = teks bawaan Inggris)
  next.en = {
    heroTitle: str(fd, "en_heroTitle", 200),
    heroSubtitle: str(fd, "en_heroSubtitle", 600),
    ...(key === "home" ? { cta1: str(fd, "en_cta1", 60), cta2: str(fd, "en_cta2", 60) } : {}),
    ...(key === "about" ? { story: str(fd, "en_story", 2000) } : {}),
  };
  if (key === "home") {
    next.cta1 = str(fd, "cta1", 60);
    next.cta2 = str(fd, "cta2", 60);
    next.sections = Object.fromEntries(HOME_SECTIONS.map((s) => [s.key, fd.get(`sec_${s.key}`) === "on"]));
    next.clients = fd.getAll("clients").map((v) => String(v).trim().slice(0, 80)).filter(Boolean);
    const q = fd.getAll("t_quote"), n = fd.getAll("t_name"), r = fd.getAll("t_role");
    next.testimonials = q
      .map((_, i) => ({ quote: String(q[i]).trim().slice(0, 500), name: String(n[i] ?? "").trim().slice(0, 80), role: String(r[i] ?? "").trim().slice(0, 120) }))
      .filter((t) => t.quote && t.name);
  }
  if (key === "services") {
    const lines = (k: string) => str(fd, k, 1500).split(/\r?\n/).map((v) => v.trim().slice(0, 120)).filter(Boolean).slice(0, 10);
    const hot = Number.parseInt(str(fd, "pr_popular", 3), 10);
    const plans: PricingPlan[] = [];
    for (let i = 0; i < PRICING_SLOTS; i++) {
      const name = str(fd, `pr_name_${i}`, 40);
      if (!name) continue;
      plans.push({
        name,
        from: str(fd, `pr_from_${i}`, 40),
        price: str(fd, `pr_price_${i}`, 40),
        desc: str(fd, `pr_desc_${i}`, 160),
        features: lines(`pr_features_${i}`),
        popular: hot === i,
        en: {
          name: str(fd, `pr_en_name_${i}`, 40),
          from: str(fd, `pr_en_from_${i}`, 40),
          price: str(fd, `pr_en_price_${i}`, 40),
          desc: str(fd, `pr_en_desc_${i}`, 160),
          features: lines(`pr_en_features_${i}`),
        },
      });
    }
    const pricing: Pricing = { enabled: fd.get("pr_enabled") === "on", note: str(fd, "pr_note", 300), noteEn: str(fd, "pr_note_en", 300), plans };
    next.pricing = pricing;
  }
  if (key === "about") {
    next.story = str(fd, "story", 2000);
    const names = fd.getAll("m_name"), roles = fd.getAll("m_role"), urls = fd.getAll("m_image_url"), files = fd.getAll("m_image");
    const team: { name: string; role: string; image_url?: string }[] = [];
    for (let i = 0; i < names.length; i++) {
      const name = String(names[i]).trim().slice(0, 80);
      if (!name) continue;
      let image_url = String(urls[i] ?? "").trim() || undefined;
      const f = files[i];
      if (f instanceof File && f.size > 0) image_url = await uploadImage(supabase, f, "team");
      team.push({ name, role: String(roles[i] ?? "").trim().slice(0, 80), image_url });
    }
    next.team = team;
  }

  const { error } = await supabase.from("page_content").upsert({ key, data: next, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
  refresh();
  redirect(`/admin/halaman?p=${key}&saved=1`);
}

/* ---------- pengaturan situs ---------- */

export async function saveSettings(fd: FormData) {
  const { supabase } = await requireAdmin();
  const data = Object.fromEntries(
    (Object.keys(DEFAULT_SETTINGS) as (keyof typeof DEFAULT_SETTINGS)[]).map((k) => [k, str(fd, k, k === "metaDescription" ? 400 : 300)]),
  );
  const { error } = await supabase.from("site_settings").upsert({ id: 1, data, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
  refresh();
  redirect("/admin/pengaturan?saved=1");
}

/* ---------- karya ---------- */

export async function saveWork(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id", 60);
  const category = str(fd, "category", 20);
  if (!CATEGORIES.some((c) => c.value === category)) throw new Error("Kategori tidak valid.");
  const title = str(fd, "title", 160);
  if (!title) throw new Error("Judul wajib diisi.");

  let image_url: string | null = str(fd, "image_url", 600) || null;
  const file = fd.get("image");
  if (file instanceof File && file.size > 0) image_url = await uploadImage(supabase, file, "works");

  // galeri: pertahankan yang dicentang, tambah unggahan baru (maks. 8)
  const gallery: string[] = fd.getAll("keep_gallery").map(String).filter((u) => /^https?:\/\//.test(u));
  for (const f of fd.getAll("gallery")) {
    if (f instanceof File && f.size > 0 && gallery.length < 8) gallery.push(await uploadImage(supabase, f, "works"));
  }

  // slug unik untuk alamat /karya/<slug>
  const base = slugify(str(fd, "slug", 80) || title) || "karya";
  let slug = base;
  for (let i = 2; i < 50; i++) {
    const { data: dup } = await supabase.from("works").select("id").eq("slug", slug).neq("id", id || "00000000-0000-0000-0000-000000000000").maybeSingle();
    if (!dup) break;
    slug = `${base}-${i}`;
  }

  const row = {
    title,
    category,
    slug,
    client: str(fd, "client", 160) || null,
    tech: str(fd, "tech", 300) || null,
    result: str(fd, "result", 300) || null,
    body: str(fd, "body", 8000) || null,
    title_en: str(fd, "title_en", 160) || null,
    description_en: str(fd, "description_en", 1000) || null,
    body_en: str(fd, "body_en", 8000) || null,
    gallery,
    description: str(fd, "description", 1000),
    link_url: str(fd, "link_url", 400) || null,
    image_url,
    status: fd.get("status") === "published" ? "published" : "draft",
    sort_order: Number.parseInt(str(fd, "sort_order", 6), 10) || 0,
    updated_at: new Date().toISOString(),
  };
  const { error } = id ? await supabase.from("works").update(row).eq("id", id) : await supabase.from("works").insert(row);
  if (error) throw new Error(error.message);
  refresh();
  redirect("/admin/karya");
}

export async function deleteWork(fd: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("works").delete().eq("id", str(fd, "id", 60));
  refresh();
  redirect("/admin/karya");
}

export async function toggleWork(fd: FormData) {
  const { supabase } = await requireAdmin();
  const status = str(fd, "status", 12) === "published" ? "draft" : "published";
  await supabase.from("works").update({ status, updated_at: new Date().toISOString() }).eq("id", str(fd, "id", 60));
  refresh();
  redirect("/admin/karya");
}

/* ---------- pesan ---------- */

export async function setMessageStatus(fd: FormData) {
  const { supabase } = await requireAdmin();
  const status = str(fd, "status", 12);
  if (!["new", "read", "replied", "archived"].includes(status)) throw new Error("Status tidak valid.");
  const id = str(fd, "id", 60);
  await supabase.from("messages").update({ status }).eq("id", id);
  revalidatePath("/admin", "layout");
  redirect(`/admin/pesan?id=${id}`);
}
