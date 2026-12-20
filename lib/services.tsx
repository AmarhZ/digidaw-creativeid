import type { ReactNode } from "react";

const S = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "#FFC21A", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ICONS: Record<string, ReactNode> = {
  web: (<svg {...S}><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18M8 21h8M12 18v3" /></svg>),
  code: (<svg {...S}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>),
  mobile: (<svg {...S}><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg>),
  design: (<svg {...S}><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>),
  tool: (<svg {...S}><path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-2.6-.6-.6-2.6 2.6-2.2z" /></svg>),
  pin: (<svg {...S}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>),
  phone: (<svg {...S}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>),
  mail: (<svg {...S}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>),
  clock: (<svg {...S}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>),
};

export const HOME_SERVICES = [
  { icon: "web", title: "Pembuatan Website", text: "Company profile, toko online, hingga landing page yang responsif, cepat, dan ramah SEO." },
  { icon: "code", title: "Software Kustom", text: "Sistem informasi, dashboard, dan aplikasi web yang dibangun sesuai alur kerja bisnis Anda." },
  { icon: "design", title: "UI/UX Design", text: "Riset pengguna, wireframe, hingga desain antarmuka yang enak dilihat dan mudah dipakai." },
  { icon: "tool", title: "Pemeliharaan dan Dukungan", text: "Hosting, keamanan, pembaruan, dan bantuan teknis berkelanjutan setelah proyek rilis." },
];

export const SERVICES = [
  {
    id: "website",
    title: "Website Development",
    text: "Website company profile, toko online, hingga landing page kampanye. Responsif di semua perangkat, cepat dibuka, dan ramah mesin pencari.",
    points: ["Company profile dan portofolio", "Toko online (e-commerce)", "Landing page dan microsite", "Sistem manajemen konten (CMS)"],
  },
  {
    id: "webapp",
    title: "Web App Development",
    text: "Aplikasi berbasis web yang dibangun sesuai alur kerja bisnis Anda, dari sistem internal hingga platform untuk pelanggan.",
    points: ["Sistem informasi dan dashboard", "Manajemen data dan laporan", "Integrasi dengan sistem lain", "Hak akses pengguna"],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    text: "Aplikasi Android dan iOS yang ramah pengguna, untuk membantu startup maupun perusahaan menghadirkan pengalaman mobile yang lebih baik.",
    points: ["Aplikasi Android dan iOS", "Desain antarmuka mobile", "Notifikasi dan integrasi API", "Perawatan dan pembaruan"],
  },
];

export const EXPERTISE = ["UI/UX Design", "Website Responsif", "Sistem CMS", "Toko Online", "Aplikasi Web Kustom", "Aplikasi Mobile"];

export const PROCESS = [
  { t: "Konsultasi", d: "Kami mendengarkan tujuan, kebutuhan, dan anggaran Anda." },
  { t: "Desain", d: "Wireframe dan tampilan visual yang Anda setujui sebelum pengembangan." },
  { t: "Pengembangan", d: "Pembangunan bertahap dengan laporan progres yang jelas." },
  { t: "Peluncuran dan Dukungan", d: "Rilis, pelatihan singkat, dan perawatan berkelanjutan." },
];

export const WHY = [
  { t: "Mendengarkan Dulu", d: "Kami memahami tujuan dan kebutuhan Anda sebelum menulis satu baris kode." },
  { t: "Desain Kreatif", d: "Tampilan yang menarik dan konsisten dengan identitas merek Anda." },
  { t: "Sesuai Anggaran", d: "Hasil terbaik dari anggaran dan waktu yang Anda miliki." },
  { t: "Dukungan Berkelanjutan", d: "Kami tetap mendampingi setelah proyek selesai dan diluncurkan." },
];
