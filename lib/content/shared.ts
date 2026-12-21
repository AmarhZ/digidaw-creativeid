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
  slug: string | null;
  title_en: string | null;
  description_en: string | null;
  body_en: string | null;
  client: string | null;
  tech: string | null;
  result: string | null;
  body: string | null;
  gallery: string[] | null;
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
  whatsapp: string;
  whatsappMessage: string;
  whatsappMessageEn: string;
  email: string;
  hours: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  metaTitle: string;
  metaDescription: string;
  metaTitleEn: string;
  metaDescriptionEn: string;
};

export const DEFAULT_SETTINGS: Settings = {
  name: "DIGIDAW CREATIVE ID",
  tagline: "Digital Development and Web",
  address: "",
  phone: "",
  whatsapp: "",
  whatsappMessage: "Halo DIGIDAW, saya ingin konsultasi mengenai pembuatan website/software.",
  whatsappMessageEn: "Hello DIGIDAW, I would like to consult about a website/software project.",
  email: "",
  hours: "",
  instagram: "",
  linkedin: "",
  youtube: "",
  metaTitle: "DIGIDAW Creative ID | Jasa Website dan Software",
  metaDescription:
    "DIGIDAW Creative ID menyediakan jasa pembuatan website, aplikasi web, aplikasi mobile, dan software kustom untuk bisnis Anda.",
  metaTitleEn: "DIGIDAW Creative ID | Website and Software Development",
  metaDescriptionEn:
    "DIGIDAW Creative ID builds websites, web apps, mobile apps, and custom software for your business.",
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
  /** terjemahan Inggris (opsional); bila kosong dipakai teks bawaan Inggris */
  en?: { heroTitle?: string; heroSubtitle?: string; cta1?: string; cta2?: string; story?: string };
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

export const DEFAULT_PAGES_EN: Record<PageKey, { heroTitle: string; heroSubtitle: string; cta1?: string; cta2?: string }> = {
  home: {
    heroTitle: "Websites & Software for Every Business",
    heroSubtitle:
      "We help your business reach its target audience with websites, web apps, and custom software that are fast, clean, and ready to grow. We make the process as easy as possible.",
    cta1: "Start a Consultation",
    cta2: "See Our Works",
  },
  about: { heroTitle: "Get to Know DIGIDAW Creative ID", heroSubtitle: "A website and software team that listens first, then works with care." },
  services: { heroTitle: "Digital solutions for every business need.", heroSubtitle: "We are creative in every project, including in making the most of your budget and time." },
  works: { heroTitle: "Projects we have delivered.", heroSubtitle: "A collection of works across many kinds of jobs, from websites to custom software." },
  contact: { heroTitle: "Let's talk about your project.", heroSubtitle: "The initial consultation is free and with no obligation. We will reply as soon as possible." },
};

export const PAGE_LABELS: Record<PageKey, string> = {
  home: "Beranda",
  about: "Tentang",
  services: "Layanan",
  works: "Karya",
  contact: "Kontak",
};

export function categoryLabel(c: string, lang: "id" | "en" = "id") {
  if (lang === "en") return EN_CATEGORY[c] ?? c;
  return CATEGORIES.find((x) => x.value === c)?.label ?? c;
}
const EN_CATEGORY: Record<string, string> = { website: "Website", "web-app": "Web App", "mobile-app": "Mobile App", software: "Custom Software" };

/** Teks halaman sesuai bahasa. Bahasa Inggris: isian admin, atau teks bawaan Inggris. */
export function localPage(page: PageContent, key: PageKey, lang: "id" | "en") {
  if (lang === "id") return { heroTitle: page.heroTitle, heroSubtitle: page.heroSubtitle, cta1: page.cta1, cta2: page.cta2, story: page.story };
  const d = DEFAULT_PAGES_EN[key];
  return {
    heroTitle: page.en?.heroTitle || d.heroTitle,
    heroSubtitle: page.en?.heroSubtitle || d.heroSubtitle,
    cta1: page.en?.cta1 || d.cta1,
    cta2: page.en?.cta2 || d.cta2,
    story: page.en?.story || "",
  };
}

/** Judul, deskripsi, dan cerita karya sesuai bahasa (Inggris jatuh ke Indonesia bila kosong). */
export function localWork(w: Work, lang: "id" | "en") {
  if (lang === "id") return { title: w.title, description: w.description, body: w.body ?? "" };
  return { title: w.title_en || w.title, description: w.description_en || w.description, body: w.body_en || w.body || "" };
}

export function slugify(v: string): string {
  return v
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function workHref(w: Pick<Work, "slug" | "id">): string {
  return `/karya/${w.slug || w.id}`;
}
