/** Kamus bahasa Indonesia (bahasa utama). Struktur ini menjadi tipe Dict untuk bahasa lain. */
export const id = {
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
    priceEy: "Paket Harga", priceTitle: "Pilih paket yang sesuai, ubah kapan saja.", priceLead: "Titik awal yang transparan. Cakupan akhir kita sesuaikan dengan kebutuhan Anda.",
    popular: "Paling diminati", choose: "Pilih Paket",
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
