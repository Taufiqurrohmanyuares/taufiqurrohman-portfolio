export type Project = { title: string; category: string; tags: string[]; desc: string; overview: string; problem: string; impact: string; image: string; fit: "cover" | "contain"; demo: string; repo: string };

export const projects: Project[] = [
  {
    "title": "CuciGo",
    "category": "Web",
    "tags": [
      "NEXT.JS",
      "TYPESCRIPT",
      "TAILWIND CSS",
      "LARAVEL",
      "MYSQL",
      "WEBSOCKET"
    ],
    "desc": "Platform manajemen operasional dan pelacakan laundry modern dengan kasir POS, struk QR termal, mode kurir, dan portal pelanggan real-time.",
    "overview": "Pengembangan aplikasi web full-stack CuciGo menggunakan Next.js (App Router, TypeScript, Tailwind CSS) dan Laravel 12 REST API dengan MySQL serta pembaruan real-time melalui Laravel Reverb & Laravel Echo. Sistem ini mencakup landing page publik dengan kalkulator tarif dan pelacakan nota/QR tanpa login, dashboard operasional 5 tahap, kasir POS dengan pembayaran Tunai/QRIS/Saldo Deposit, cetak struk termal 80mm + kirim WhatsApp, mode kurir mobile-first, hingga portal pelanggan.",
    "problem": "Pengelolaan outlet laundry yang masih manual menyulitkan pemantauan progres cucian antar-jemput, rawan salah hitung tagihan maupun keterlambatan pesanan, serta membuat pelanggan harus terus menanyakan status cucian secara manual.",
    "impact": "Mendigitalisasi seluruh alur operasional laundry dari penjemputan hingga pengantaran secara terintegrasi dan real-time, mempercepat transaksi kasir dengan struk QR dan notifikasi WhatsApp, serta memberi transparansi penuh bagi pelanggan untuk melacak status cucian kapan saja tanpa perlu login.",
    "image": "/images/projects/cucigo.jpg",
    "fit": "cover",
    "demo": "",
    "repo": "https://github.com/Taufiqurrohmanyuares/CuciGO.git"
  },
  {
    "title": "PanenLog",
    "category": "Web",
    "tags": [
      "NEXT.JS",
      "SUPABASE",
      "GOOGLE OAUTH",
      "WEB APP"
    ],
    "desc": "Aplikasi web untuk mencatat berat tiap karung hasil panen, dengan jumlah, rata-rata, dan laporan yang dihitung otomatis.",
    "overview": "Pengembangan aplikasi web PanenLog menggunakan Next.js dan Supabase. Pengguna mencatat berat karung per lahan dan per panen, lalu mengunduh laporan dalam format PDF, Excel, dan CSV atau membagikannya lewat WhatsApp. Login tersedia lewat email maupun akun Google, dan catatan dapat dicadangkan serta dipulihkan. Tampilan dirancang responsif untuk ponsel, tablet, dan komputer.",
    "problem": "Pencatatan hasil panen secara manual di buku mudah salah hitung, sulit dicari kembali, dan sering hilang. Petani juga butuh ringkasan total berat yang cepat dibagikan kepada pembeli atau keluarga.",
    "impact": "Pencatatan karung menjadi cepat dan rapi, karena total dan rata-rata dihitung sendiri serta berat yang janggal diberi peringatan sebelum disimpan. Data tersimpan di akun dan bisa dibuka dari perangkat mana pun, dengan laporan siap unduh atau kirim.",
    "image": "/images/projects/panenlog.jpg",
    "fit": "cover",
    "demo": "https://panenlog.vercel.app",
    "repo": "https://github.com/Taufiqurrohmanyuares/PanenLog"
  },
  {
    "title": "E-Posyandu",
    "category": "Web",
    "tags": [
      "WEB APP",
      "HEALTHCARE",
      "NEXT.JS",
      "TYPESCRIPT",
      "SUPABASE",
      "TAILWIND CSS"
    ],
    "desc": "Sistem informasi manajemen Posyandu berbasis web untuk pencatatan tumbuh kembang anak, riwayat imunisasi, dan pemantauan status gizi secara digital.",
    "overview": "Pengembangan aplikasi web Posyanduku (E-Posyandu) dengan arsitektur Full-Stack Next.js, TypeScript, Tailwind CSS, dan Supabase (PostgreSQL). Sistem ini memfasilitasi pengelolaan data kader, wali, anak, master imunisasi, pencatatan pemeriksaan antropometri berkala, ekspor laporan ke Excel, serta portal publik bagi orang tua untuk memantau grafik pertumbuhan anak tanpa perlu login.",
    "problem": "Pencatatan administrasi Posyandu yang masih dilakukan secara manual pada buku register menyulitkan kader dalam melacak riwayat imunisasi, merekap laporan berkala, serta membatasi akses orang tua untuk memantau grafik perkembangan balita secara mandiri.",
    "impact": "Mendigitalisasi alur pencatatan kesehatan ibu dan anak secara terpusat, mempercepat penyusunan serta ekspor laporan kader ke format Excel, dan memudahkan orang tua memantau riwayat vaksinasi serta grafik pertumbuhan anak melalui fitur pencarian publik.",
    "image": "/images/projects/posyanduku.webp",
    "fit": "contain",
    "demo": "https://posyanduku-alpha.vercel.app/",
    "repo": "https://github.com/Taufiqurrohmanyuares/posyanduku.git"
  },
  {
    "title": "WarungPOS",
    "category": "Web",
    "tags": [
      "NEXT.JS",
      "LARAVEL",
      "TYPESCRIPT",
      "SUPABASE",
      "TAILWIND CSS",
      "GEMINI AI",
      "WEB APP"
    ],
    "desc": "Aplikasi kasir POS, manajemen stok, dan pembukuan harian untuk warung dan UMKM yang dilengkapi insight keuangan bertenaga Gemini AI.",
    "overview": "Pengembangan aplikasi web full-stack WarungPOS (sebelumnya Warung Keuangan) menggunakan Next.js, Laravel, TypeScript, Tailwind CSS, dan Supabase (PostgreSQL + RLS & MFA). Dilengkapi fitur kasir POS dengan pemindai barcode, metode pembayaran Tunai & QRIS, struk digital, manajemen produk & stok dengan kompresi foto otomatis, pencatatan kasbon/utang pelanggan, rekap tutup kasir harian, ekspor laporan ke Excel/CSV, grafik arus kas, kustomisasi tema warna, serta ringkasan analisis keuangan bulanan berbasis Gemini AI.",
    "problem": "Pemilik warung dan UMKM yang masih mencatat penjualan, stok barang, serta kasbon secara manual rentan mengalami selisih kas, kesulitan memantau produk terlaris maupun sisa stok, dan membutuhkan waktu lama saat merekap laporan keuangan harian maupun bulanan.",
    "impact": "Mempercepat proses transaksi kasir lewat scan barcode dan pemotongan stok otomatis, menjaga keamanan data antar toko dengan Supabase RLS dan MFA, serta membantu pemilik usaha mengambil keputusan bisnis lebih cepat berkat rekap tutup kasir, ekspor Excel, dan ringkasan tren keuangan dari Gemini AI.",
    "image": "/images/projects/warungpos.png",
    "fit": "cover",
    "demo": "https://warung-keuangan.vercel.app/",
    "repo": "https://github.com/Taufiqurrohmanyuares/warung-keuangan.git"
  },
  {
  "title": "Kebun Aksara",
  "category": "Web",
  "tags": [
    "NEXT.JS",
    "TAILWIND CSS",
    "TYPESCRIPT",
    "DJANGO",
    "DJANGO REST FRAMEWORK",
    "MYSQL"
  ],
  "desc": "Platform Edukasi Literasi & Numerasi Anak",
  "overview": "Platform web edukasi interaktif yang dirancang untuk membantu anak usia 4–8 tahun belajar membaca dan berhitung secara mandiri melalui 4 dunia permainan berpanduan suara Bahasa Indonesia, dilengkapi dashboard pemantauan terpisah untuk Orang Tua, Guru PAUD/TK, dan Admin Kurikulum.",
  "problem": "Anak usia prasekolah hingga kelas awal sering kesulitan belajar mandiri lewat media digital karena antarmuka yang terlalu rumit, minim panduan suara Bahasa Indonesia, serta materi latihan yang belum menyesuaikan tingkat pemahaman saat anak mengalami kesulitan.",
  "impact": "Menghadirkan pengalaman belajar literasi dan numerasi yang ramah anak dengan logika kuis adaptif (Mode Ajari Kiko) yang otomatis menyederhanakan soal saat anak salah menjawab, sekaligus menjaga keamanan akses melalui kunci PIN Orang Tua dan pembagian hak akses berbasis peran.",
  "image": "/images/projects/kebun-aksara.jpg",
  "fit": "cover",
  "demo": "",
  "repo": "https://github.com/Taufiqurrohmanyuares/kebun-aksara.git"
  },
  {
    "title": "Porsi",
    "category": "Web",
    "tags": [
      "NEXT.JS",
      "SUPABASE",
      "TAILWIND CSS",
      "AI",
      "WEB APP"
    ],
    "desc": "Aplikasi split-bill cerdas berbasis web untuk membagi tagihan patungan dengan adil, cepat, dan presisi.",
    "overview": "Platform web interaktif yang dirancang untuk mempermudah perhitungan pembagian tagihan bersama teman atau kolega. Dilengkapi fitur ekstraksi struk otomatis bertenaga AI Vision dan kalkulator proporsional untuk mendistribusikan harga item, pajak, biaya layanan, serta diskon secara akurat tanpa perlu menginstal aplikasi tambahan.",
    "problem": "Menghitung patungan secara manual seringkali memicu kebingungan dan memakan waktu, terutama saat harus membagi beban pajak, service charge, dan diskon secara proporsional yang berisiko tidak adil atau merugikan salah satu pihak (nombok).",
    "impact": "Menghadirkan pengalaman berbagi tagihan yang transparan dan 100% adil, menghilangkan rasa canggung saat menagih pembayaran, serta menghemat waktu perhitungan berkat otomatisasi AI dan rekonsiliasi sisa pembulatan rupiah.",
    "image": "/images/projects/porsi.webp",
    "fit": "cover",
    "demo": "https://porsi-eta.vercel.app/",
    "repo": "https://github.com/Taufiqurrohmanyuares/porsi.git"
  },
  {
    "title": "NgajiOnline.id",
    "category": "Web",
    "tags": [
      "WEB APP",
      "EDUCATION",
      "PYTHON",
      "DJANGO",
      "JAVASCRIPT"
    ],
    "desc": "Platform pembelajaran membaca Al-Qur’an secara daring (online) yang fleksibel dan mudah diakses.",
    "overview": "Pengembangan sistem informasi pendidikan Ngajionline.id yang dirancang untuk memfasilitasi kegiatan belajar mengaji secara jarak jauh, mempertemukan pengajar (ustaz/ustazah) dan santri dalam satu platform digital.",
    "problem": "Keterbatasan waktu, jarak, dan akses untuk menemukan pengajar mengaji yang kompeten seringkali menjadi hambatan utama bagi masyarakat urban untuk belajar Al-Qur’an secara rutin.",
    "impact": "Menyediakan alternatif pembelajaran agama yang lebih mudah diakses, memiliki jadwal yang fleksibel, dan dapat menjangkau lebih banyak santri tanpa terhalang batasan lokasi geografis.",
    "image": "/images/projects/ngajionline.webp",
    "fit": "contain",
    "demo": "#",
    "repo": "https://github.com/Taufiqurrohmanyuares/Ngajionline.id.git"
  },
  {
    "title": "Klasterisasi Wilayah Produksi Padi Karawang",
    "category": "Data/AI",
    "tags": [
      "PYTHON",
      "K-MEANS",
      "AHC",
      "FOLIUM",
      "GEOJSON"
    ],
    "desc": "Studi komparasi algoritma K-Means dan Agglomerative Hierarchical Clustering (AHC) untuk dasar pemberian subsidi pertanian.",
    "overview": "Penelitian skripsi yang membandingkan kinerja algoritma K-Means dan AHC dalam klasterisasi wilayah produksi padi di Kabupaten Karawang berdasarkan variabel luas panen dan jumlah produksi periode 2023-2025. Hasil klasterisasi kemudian divisualisasikan ke dalam bentuk Choropleth Map menggunakan Folium dan GeoJSON.",
    "problem": "Kondisi produksi padi yang tidak merata antar kecamatan menyebabkan kebijakan distribusi subsidi dan sarana pertanian berpotensi tidak tepat sasaran apabila diseragamkan tanpa menganalisis karakteristik masing-masing wilayah terlebih dahulu.",
    "impact": "Berhasil membuktikan bahwa metode AHC (Average Linkage) lebih optimal dari K-Means. Pemetaan wilayah menjadi klaster tinggi dan rendah ini dapat dijadikan dasar rekomendasi objektif bagi pemerintah daerah dalam mendistribusikan subsidi pupuk dan benih.",
    "image": "/images/projects/skripsi-padi.webp",
    "fit": "cover",
    "demo": "https://colab.research.google.com/drive/1K4wboqbFGTmDBvvd840GdyQpT6psVW47?usp=sharing",
    "repo": "https://github.com/Taufiqurrohmanyuares/skripsi-klasterisasi-wilayah-produksi-padi-di-karawang"
  },
];
