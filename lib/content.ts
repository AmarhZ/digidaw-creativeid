import { createClient, hasSupabase } from "@/lib/supabase/server";

export type Category = "website" | "web-app" | "mobile-app" | "software";

export const CATEGORIES: { value: Category; label: string; desc: string }[] = [
  { value: "website", label: "Website", desc: "Company profile, toko online, dan landing page." },
  { value: "web-app", label: "Web App", desc: "Sistem informasi, dashboard, dan platform berbasis web." },
  { value: "mobile-app", label: "Mobile App", desc: "Aplikasi Android dan iOS." },
  { value: "software", label: "Software Kustom", desc: "Software yang dibuat khusus untuk proses bisnis tertentu." },
];

export type Work = {
  id: string;
  title: string;
  category: Category;
  description: string;
  image_url: string | null;
  link_url: string | null;
  status: "draft" | "published";
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  created_at: string;
};

export type Settings = {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  metaTitle: string;
  metaDescription: string;
};

export const DEFAULT_SETTINGS: Settings = {
  name: "DIGIDAW CREATIVE ID",
  tagline: "Digital Development and Web",
  address: "",
  phone: "",
  email: "",
  hours: "",
  instagram: "",
  linkedin: "",
  youtube: "",
  metaTitle: "DIGIDAW Creative ID | Jasa Website dan Software",
  metaDescription:
    "DIGIDAW Creative ID menyediakan jasa pembuatan website, aplikasi web, aplikasi mobile, dan software kustom untuk bisnis Anda.",
};

export type PageKey = "home" | "about" | "services" | "works" | "contact";

export type PageContent = {
  heroTitle: string;
  heroSubtitle: string;
  cta1?: string;
  cta2?: string;
  sections?: Record<string, boolean>;
  clients?: string[];
  testimonials?: { quote: string; name: string; role: string }[];
  story?: string;
  team?: { name: string; role: string; image_url?: string }[];
};

export const HOME_SECTIONS: { key: string; label: string }[] = [
  { key: "works", label: "Karya Pilihan" },
  { key: "services", label: "Layanan" },
  { key: "expertise", label: "Keahlian dan Proses" },
  { key: "clients", label: "Klien" },
  { key: "testimonials", label: "Testimoni" },
  { key: "consultation", label: "Konsultasi Gratis" },
];

export const DEFAULT_PAGES: Record<PageKey, PageContent> = {
  home: {
    heroTitle: "Website & Software untuk Semua Bisnis",
    heroSubtitle:
      "Kami membantu bisnis Anda terhubung dengan target audiens lewat website, aplikasi web, dan software kustom yang cepat, rapi, dan siap berkembang. Prosesnya kami buat semudah mungkin.",
    cta1: "Mulai Konsultasi",
    cta2: "Lihat Karya Kami",
    sections: Object.fromEntries(HOME_SECTIONS.map((s) => [s.key, s.key !== "testimonials"])),
  },
  about: {
    heroTitle: "Mengenal DIGIDAW Creative ID",
    heroSubtitle: "Tim pengembang website dan software yang mendengarkan dulu, lalu bekerja dengan rapi.",
  },
  services: {
    heroTitle: "Solusi digital untuk setiap kebutuhan bisnis.",
    heroSubtitle: "Kami kreatif di setiap proyek, termasuk dalam memaksimalkan anggaran dan waktu Anda.",
  },
  works: {
    heroTitle: "Proyek yang sudah kami kerjakan.",
    heroSubtitle: "Kumpulan karya di berbagai jenis pekerjaan, dari website hingga software kustom.",
  },
  contact: {
    heroTitle: "Mari bicarakan proyek Anda.",
    heroSubtitle: "Konsultasi awal gratis dan tanpa kewajiban. Kami akan membalas secepatnya.",
  },
};

export const PAGE_LABELS: Record<PageKey, string> = {
  home: "Beranda",
  about: "Tentang",
  services: "Layanan",
  works: "Karya",
  contact: "Kontak",
};

export async function getSettings(): Promise<Settings> {
  if (!hasSupabase) return DEFAULT_SETTINGS;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("site_settings").select("data").eq("id", 1).maybeSingle();
    return { ...DEFAULT_SETTINGS, ...(data?.data ?? {}) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getPage(key: PageKey): Promise<PageContent> {
  const fallback = DEFAULT_PAGES[key];
  if (!hasSupabase) return fallback;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("page_content").select("data").eq("key", key).maybeSingle();
    const merged = { ...fallback, ...(data?.data ?? {}) };
    if (fallback.sections) merged.sections = { ...fallback.sections, ...(data?.data?.sections ?? {}) };
    return merged;
  } catch {
    return fallback;
  }
}

/** Karya untuk halaman publik (RLS hanya mengizinkan yang terbit). */
export async function getPublishedWorks(limit?: number): Promise<Work[]> {
  if (!hasSupabase) return [];
  try {
    const supabase = await createClient();
    let q = supabase
      .from("works")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (limit) q = q.limit(limit);
    const { data } = await q;
    return (data ?? []) as Work[];
  } catch {
    return [];
  }
}

export function categoryLabel(c: string) {
  return CATEGORIES.find((x) => x.value === c)?.label ?? c;
}
