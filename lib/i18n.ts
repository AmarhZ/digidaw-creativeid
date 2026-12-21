/** Dua bahasa: Indonesia (default, tanpa awalan) dan Inggris (/en). */
export type Lang = "id" | "en";
export const LANGS: Lang[] = ["id", "en"];
export const isLang = (v: string): v is Lang => v === "id" || v === "en";

/** Alamat internal sesuai bahasa. href("en", "/karya") -> /en/karya ; href("id", "/") -> / */
export function href(lang: Lang, path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (lang === "id") return p;
  return p === "/" ? "/en" : `/en${p}`;
}

/** Pisahkan bahasa dari alamat yang tampil di browser. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  if (pathname === "/en" || pathname.startsWith("/en/")) return { lang: "en", path: pathname.slice(3) || "/" };
  return { lang: "id", path: pathname || "/" };
}

const id = {
  htmlLang: "id",
  locale: "id_ID",
  nav: {
    home: "Beranda", about: "Tentang", services: "Layanan", works: "Karya", contact: "Kontak",
    cta: "Konsultasi Gratis", open: "Buka menu", close: "Tutup menu", label: "Navigasi utama",
    switchTo: "Switch to English", switchShort: "EN",
  },
  footer: {
    blurb: "Jasa pembuatan website dan software untuk bisnis yang ingin tumbuh.",
    contact: "Kontak", menu: "Menu", follow: "Ikuti kami", soon: "Segera hadir",
    rights: (y: number, name: string) => `Hak cipta © ${y} ${name}. Semua hak dilindungi.`,
  },
  common: { backTop: "Kembali ke atas", whatsapp: "Chat WhatsApp", noImage: "Tanpa gambar", all: "Semua" },
  cats: {
    website: { label: "Website", desc: "Company profile, toko online, dan landing page." },
    "web-app": { label: "Web App", desc: "Sistem informasi, dashboard, dan platform berbasis web." },
    "mobile-app": { label: "Mobile App", desc: "Aplikasi Android dan iOS." },
    software: { label: "Software Kustom", desc: "Software yang dibuat khusus untuk proses bisnis tertentu." },
  } as Record<string, { label: string; desc: string }>,
  home: {
    heroAlt: "Logo burung hantu DIGIDAW",
    worksEy: "Karya Pilihan", worksTitle: "Proyek yang membawa klien kami ke dunia digital.", allWorks: "Lihat Semua Karya", noWorks: "Karya pilihan kami akan segera tampil di sini.",
    servicesEy: "Layanan Kami", servicesTitle: "Kreatif di setiap proyek, hemat di anggaran dan waktu.", learn: "Pelajari →",
    expEy: "Keahlian Kami", expTitle: "Dedikasi besar melahirkan keahlian yang matang.", expLead: "Dari desain hingga peluncuran, satu tim menangani seluruh siklus proyek Anda.",
    clientsEy: "Klien Kami", clientsTitle: "Dipercaya berbagai bidang usaha.",
    testiEy: "Testimoni", testiTitle: "Kata mereka yang sudah bekerja sama dengan kami.",
    consultEy: "Konsultasi Gratis", consultTitle: "Ayo mulai langkah pertama bisnis digital Anda.",
    consultLead: "Konsultasi awal gratis dan tanpa kewajiban. Kami bantu Anda memahami detail dan kebutuhan proyek berikutnya, lalu merencanakannya dengan mudah.",
  },
  about: {
    title: "Tentang Kami", ey: "Tentang Kami",
    whoEy: "Siapa Kami", whoTitle: "Cerdas seperti burung hantu, tajam dalam eksekusi.",
    whoText: "DIGIDAW (Digital Development and Web) Creative ID bergerak di bidang jasa pembuatan website dan software. Kami membantu bisnis terhubung dengan target audiensnya melalui solusi digital yang tepat sasaran.",
    whyEy: "Mengapa Memilih Kami", whyTitle: "Alasan bisnis percaya pada kami.",
    specEy: "Spesialisasi Kami", specTitle: "Fokus pada hal yang kami kuasai.", specLead: "Dari desain hingga peluncuran, satu tim menangani seluruh siklus proyek.",
    teamEy: "Tim Kami", teamTitle: "Orang-orang di balik DIGIDAW.", cta: "Punya ide proyek? Mari bicarakan.",
  },
  services: {
    title: "Layanan", ey: "Layanan Kami", discuss: "Diskusikan Proyek",
    cta: "Belum yakin layanan mana yang cocok?", ctaLabel: "Konsultasi Gratis",
    faqEy: "Pertanyaan Umum", faqTitle: "Hal yang sering ditanyakan.",
    faq: [
      { q: "Berapa lama pembuatan sebuah website?", a: "Company profile biasanya 2 sampai 4 minggu. Toko online dan aplikasi kustom lebih lama, tergantung fitur. Kami berikan perkiraan waktu yang jelas setelah konsultasi." },
      { q: "Berapa biaya yang dibutuhkan?", a: "Biaya mengikuti cakupan proyek. Kami menyusun penawaran tertulis setelah memahami kebutuhan Anda, sehingga tidak ada biaya tersembunyi." },
      { q: "Apakah website bisa saya kelola sendiri?", a: "Bisa. Kami menyediakan panel admin sederhana untuk mengubah teks, gambar, dan karya, plus pelatihan singkat saat serah terima." },
      { q: "Apakah ada dukungan setelah website diluncurkan?", a: "Ada. Kami menawarkan paket pemeliharaan untuk hosting, keamanan, pembaruan, dan bantuan teknis." },
      { q: "Bagaimana cara memulai?", a: "Kirim pesan lewat formulir atau WhatsApp. Konsultasi awal gratis dan tanpa kewajiban." },
    ],
  },
  works: {
    title: "Karya", ey: "Karya Kami", none: "Belum ada karya yang ditampilkan.",
    ctaTitle: "Ingin proyek Anda tampil di sini?", ctaLabel: "Mulai Proyek",
    detail: "Lihat rincian →",
    back: "← Semua Karya", about: "Tentang proyek", soon: "Rincian proyek akan segera ditambahkan.",
    client: "Klien", category: "Kategori", result: "Hasil", tech: "Teknologi", visit: "Kunjungi proyek ↗", gallery: "Galeri",
    prev: "← Sebelumnya", next: "Berikutnya →", related: "Karya lainnya", notFound: "Karya tidak ditemukan",
    ctaDetail: "Punya proyek serupa? Mari diskusikan.", ctaDetailLabel: "Konsultasi Gratis", galleryAlt: "gambar",
  },
  contact: {
    title: "Kontak", ey: "Kontak", address: "Alamat", phone: "Telepon", email: "Email", hours: "Jam Kerja",
    empty: "Informasi kontak akan segera tersedia. Silakan kirim pesan lewat formulir.", formTitle: "Kirim pesan",
  },
  form: {
    name: "Nama", email: "Email Kerja", phone: "Telepon / WhatsApp", company: "Perusahaan", message: "Pesan",
    send: "Kirim Pesan", sending: "Mengirim...", ok: "Terima kasih! Pesan Anda sudah kami terima dan akan segera kami balas.", hp: "Jangan diisi",
    eRequired: "Nama dan pesan wajib diisi.", eEmail: "Format email belum benar.", eOff: "Formulir belum aktif. Hubungkan Supabase terlebih dahulu.",
    eFast: "Mohon periksa kembali isian Anda, lalu kirim lagi.", eRate: "Terlalu banyak pesan dalam waktu singkat. Silakan coba lagi nanti atau hubungi kami lewat WhatsApp.",
    eFail: "Pesan gagal dikirim. Silakan coba lagi.",
  },
  notFound: { ey: "Error 404", title: "Halaman yang Anda cari tidak ditemukan.", text: "Tautan mungkin sudah berubah atau halamannya telah dihapus. Mari kembali ke jalur yang benar.", home: "Ke Beranda", works: "Lihat Karya", meta: "Halaman tidak ditemukan" },
  meta: {
    about: "Tentang Kami | DIGIDAW Creative ID", services: "Layanan | DIGIDAW Creative ID", works: "Karya | DIGIDAW Creative ID", contact: "Kontak | DIGIDAW Creative ID",
  },
  list: {
    homeServices: [
      { icon: "web", title: "Pembuatan Website", text: "Company profile, toko online, hingga landing page yang responsif, cepat, dan ramah SEO." },
      { icon: "code", title: "Software Kustom", text: "Sistem informasi, dashboard, dan aplikasi web yang dibangun sesuai alur kerja bisnis Anda." },
      { icon: "design", title: "UI/UX Design", text: "Riset pengguna, wireframe, hingga desain antarmuka yang enak dilihat dan mudah dipakai." },
      { icon: "tool", title: "Pemeliharaan dan Dukungan", text: "Hosting, keamanan, pembaruan, dan bantuan teknis berkelanjutan setelah proyek rilis." },
    ],
    services: [
      { id: "website", title: "Website Development", text: "Website company profile, toko online, hingga landing page kampanye. Responsif di semua perangkat, cepat dibuka, dan ramah mesin pencari.", points: ["Company profile dan portofolio", "Toko online (e-commerce)", "Landing page dan microsite", "Sistem manajemen konten (CMS)"] },
      { id: "webapp", title: "Web App Development", text: "Aplikasi berbasis web yang dibangun sesuai alur kerja bisnis Anda, dari sistem internal hingga platform untuk pelanggan.", points: ["Sistem informasi dan dashboard", "Manajemen data dan laporan", "Integrasi dengan sistem lain", "Hak akses pengguna"] },
      { id: "mobile", title: "Mobile App Development", text: "Aplikasi Android dan iOS yang ramah pengguna, untuk membantu startup maupun perusahaan menghadirkan pengalaman mobile yang lebih baik.", points: ["Aplikasi Android dan iOS", "Desain antarmuka mobile", "Notifikasi dan integrasi API", "Perawatan dan pembaruan"] },
    ],
    expertise: ["UI/UX Design", "Website Responsif", "Sistem CMS", "Toko Online", "Aplikasi Web Kustom", "Aplikasi Mobile"],
    process: [
      { t: "Konsultasi", d: "Kami mendengarkan tujuan, kebutuhan, dan anggaran Anda." },
      { t: "Desain", d: "Wireframe dan tampilan visual yang Anda setujui sebelum pengembangan." },
      { t: "Pengembangan", d: "Pembangunan bertahap dengan laporan progres yang jelas." },
      { t: "Peluncuran dan Dukungan", d: "Rilis, pelatihan singkat, dan perawatan berkelanjutan." },
    ],
    why: [
      { t: "Mendengarkan Dulu", d: "Kami memahami tujuan dan kebutuhan Anda sebelum menulis satu baris kode." },
      { t: "Desain Kreatif", d: "Tampilan yang menarik dan konsisten dengan identitas merek Anda." },
      { t: "Sesuai Anggaran", d: "Hasil terbaik dari anggaran dan waktu yang Anda miliki." },
      { t: "Dukungan Berkelanjutan", d: "Kami tetap mendampingi setelah proyek selesai dan diluncurkan." },
    ],
  },
};

export type Dict = typeof id;

const en: Dict = {
  htmlLang: "en",
  locale: "en_US",
  nav: {
    home: "Home", about: "About", services: "Services", works: "Works", contact: "Contact",
    cta: "Free Consultation", open: "Open menu", close: "Close menu", label: "Main navigation",
    switchTo: "Ganti ke Bahasa Indonesia", switchShort: "ID",
  },
  footer: {
    blurb: "Website and software development for businesses that want to grow.",
    contact: "Contact", menu: "Menu", follow: "Follow us", soon: "Coming soon",
    rights: (y, name) => `Copyright © ${y} ${name}. All rights reserved.`,
  },
  common: { backTop: "Back to top", whatsapp: "Chat on WhatsApp", noImage: "No image", all: "All" },
  cats: {
    website: { label: "Website", desc: "Company profiles, online stores, and landing pages." },
    "web-app": { label: "Web App", desc: "Information systems, dashboards, and web-based platforms." },
    "mobile-app": { label: "Mobile App", desc: "Android and iOS applications." },
    software: { label: "Custom Software", desc: "Software built specifically for your business processes." },
  },
  home: {
    heroAlt: "DIGIDAW owl logo",
    worksEy: "Featured Works", worksTitle: "Projects that brought our clients into the digital world.", allWorks: "View All Works", noWorks: "Our featured works will appear here soon.",
    servicesEy: "Our Services", servicesTitle: "Creative in every project, careful with budget and time.", learn: "Learn more →",
    expEy: "Our Expertise", expTitle: "Great dedication builds mature expertise.", expLead: "From design to launch, one team handles your project's entire lifecycle.",
    clientsEy: "Our Clients", clientsTitle: "Trusted across many industries.",
    testiEy: "Testimonials", testiTitle: "What people who worked with us say.",
    consultEy: "Free Consultation", consultTitle: "Let's take the first step of your digital business.",
    consultLead: "The initial consultation is free and with no obligation. We help you understand the details and needs of your project, then plan it with ease.",
  },
  about: {
    title: "About Us", ey: "About Us",
    whoEy: "Who We Are", whoTitle: "Wise as an owl, sharp in execution.",
    whoText: "DIGIDAW (Digital Development and Web) Creative ID builds websites and software. We help businesses reach their target audience through well-aimed digital solutions.",
    whyEy: "Why Choose Us", whyTitle: "Why businesses trust us.",
    specEy: "Our Specialty", specTitle: "Focused on what we do best.", specLead: "From design to launch, one team handles the whole project lifecycle.",
    teamEy: "Meet Our Team", teamTitle: "The people behind DIGIDAW.", cta: "Have a project idea? Let's talk.",
  },
  services: {
    title: "Services", ey: "Our Services", discuss: "Discuss Your Project",
    cta: "Not sure which service fits?", ctaLabel: "Free Consultation",
    faqEy: "FAQ", faqTitle: "Frequently asked questions.",
    faq: [
      { q: "How long does it take to build a website?", a: "A company profile usually takes 2 to 4 weeks. Online stores and custom applications take longer depending on features. We give you a clear estimate after the consultation." },
      { q: "How much does it cost?", a: "Cost follows the project scope. We prepare a written quote once we understand your needs, so there are no hidden fees." },
      { q: "Can I manage the website myself?", a: "Yes. We provide a simple admin panel to edit text, images, and works, plus a short training session at handover." },
      { q: "Is there support after launch?", a: "Yes. We offer maintenance plans covering hosting, security, updates, and technical help." },
      { q: "How do I get started?", a: "Send us a message through the form or WhatsApp. The first consultation is free and with no obligation." },
    ],
  },
  works: {
    title: "Works", ey: "Our Works", none: "No works to show yet.",
    ctaTitle: "Want your project featured here?", ctaLabel: "Start a Project",
    detail: "View details →",
    back: "← All Works", about: "About the project", soon: "Project details will be added soon.",
    client: "Client", category: "Category", result: "Result", tech: "Technology", visit: "Visit project ↗", gallery: "Gallery",
    prev: "← Previous", next: "Next →", related: "More works", notFound: "Work not found",
    ctaDetail: "Have a similar project? Let's talk.", ctaDetailLabel: "Free Consultation", galleryAlt: "image",
  },
  contact: {
    title: "Contact", ey: "Contact", address: "Address", phone: "Phone", email: "Email", hours: "Working Hours",
    empty: "Contact details will be available soon. Please send us a message using the form.", formTitle: "Send a message",
  },
  form: {
    name: "Name", email: "Work Email", phone: "Phone / WhatsApp", company: "Company", message: "Message",
    send: "Send Message", sending: "Sending...", ok: "Thank you! We have received your message and will reply soon.", hp: "Leave empty",
    eRequired: "Name and message are required.", eEmail: "The email format is not valid.", eOff: "The form is not active yet. Connect Supabase first.",
    eFast: "Please review your entries and send again.", eRate: "Too many messages in a short time. Please try again later or contact us via WhatsApp.",
    eFail: "Message could not be sent. Please try again.",
  },
  notFound: { ey: "Error 404", title: "The page you are looking for was not found.", text: "The link may have changed or the page was removed. Let's get you back on track.", home: "Go Home", works: "View Works", meta: "Page not found" },
  meta: {
    about: "About Us | DIGIDAW Creative ID", services: "Services | DIGIDAW Creative ID", works: "Works | DIGIDAW Creative ID", contact: "Contact | DIGIDAW Creative ID",
  },
  list: {
    homeServices: [
      { icon: "web", title: "Website Development", text: "Company profiles, online stores, and landing pages that are responsive, fast, and SEO-friendly." },
      { icon: "code", title: "Custom Software", text: "Information systems, dashboards, and web apps built around your business workflow." },
      { icon: "design", title: "UI/UX Design", text: "User research, wireframes, and interface design that looks good and is easy to use." },
      { icon: "tool", title: "Maintenance and Support", text: "Hosting, security, updates, and ongoing technical help after your project goes live." },
    ],
    services: [
      { id: "website", title: "Website Development", text: "Company profile sites, online stores, and campaign landing pages. Responsive on every device, fast to load, and search-engine friendly.", points: ["Company profile and portfolio", "Online store (e-commerce)", "Landing pages and microsites", "Content management system (CMS)"] },
      { id: "webapp", title: "Web App Development", text: "Web-based applications built around your business workflow, from internal systems to customer-facing platforms.", points: ["Information systems and dashboards", "Data management and reports", "Integration with other systems", "User access control"] },
      { id: "mobile", title: "Mobile App Development", text: "User-friendly Android and iOS apps that help startups and companies deliver a better mobile experience.", points: ["Android and iOS apps", "Mobile interface design", "Notifications and API integration", "Maintenance and updates"] },
    ],
    expertise: ["UI/UX Design", "Responsive Websites", "CMS Systems", "Online Stores", "Custom Web Apps", "Mobile Apps"],
    process: [
      { t: "Consultation", d: "We listen to your goals, needs, and budget." },
      { t: "Design", d: "Wireframes and visual designs you approve before development." },
      { t: "Development", d: "Step-by-step building with clear progress reports." },
      { t: "Launch and Support", d: "Release, a short training session, and ongoing maintenance." },
    ],
    why: [
      { t: "We Listen First", d: "We understand your goals and needs before writing a single line of code." },
      { t: "Creative Design", d: "An attractive look that stays consistent with your brand identity." },
      { t: "On Budget", d: "The best result from the budget and time you have." },
      { t: "Ongoing Support", d: "We stay with you after the project is finished and launched." },
    ],
  },
};

export const DICT: Record<Lang, Dict> = { id, en };
export const getDict = (lang: Lang): Dict => DICT[lang];
