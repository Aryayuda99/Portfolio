import type { CreativeFlowCategory } from '../types/portfolio';

export const CREATIVE_FLOW_CATEGORIES: CreativeFlowCategory[] = [
  {
    id: 'web-dev',
    label: 'Web Development',
    projects: [
      {
        id: 'simkom-web',
        title: 'SIMKOM',
        fullTitle:
          'Sistem Informasi Manajemen Kegiatan Organisasi Mahasiswa (SIMKOM)',
        subtitle:
          'Portal web pengelolaan administrasi, data kegiatan, dan informasi organisasi mahasiswa.',
        description:
          'Sistem informasi berbasis web untuk mempermudah pengelolaan kegiatan organisasi mahasiswa, mulai dari administrasi, pendataan kegiatan, hingga penyajian informasi organisasi secara terstruktur dan transparan.',
        date: '03/2026',
        role: 'Project Manager',
        deliverables: [
          'Aplikasi web manajemen administrasi dan pendataan kegiatan organisasi',
          'Portal autentikasi dan dashboard pengelolaan informasi organisasi mahasiswa',
          'Alur pendataan kegiatan yang terstruktur, efisien, dan transparan',
        ],
        techStack: ['Laravel 12', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
        imageSrc: '/images/simkom.jpg',
        mediaTitle: 'Aplikasi Web SIMKOM',
        aspectClass: 'landscape',
        visitUrl: '',
      },
      {
        id: 'anis-collection',
        title: "Ani's Collection",
        fullTitle: "Website Katalog Digital Ani's Collection",
        subtitle:
          'Website katalog digital untuk menampilkan 3.000+ produk kerajinan khas Bali.',
        description:
          "Pengembangan antarmuka frontend website katalog digital yang modern dan responsif untuk menampilkan lebih dari 3.000 koleksi produk kerajinan dan souvenir khas Bali agar mudah dijelajahi pelanggan.",
        date: '03/2026',
        role: 'Frontend Web Developer',
        deliverables: [
          "Antarmuka katalog produk responsif untuk 3.000+ koleksi kerajinan Ani's Collection",
          'Struktur navigasi, kategori, dan pencarian produk yang cepat serta mudah digunakan',
          'Tampilan visual etalase digital yang optimal di desktop maupun perangkat mobile',
        ],
        techStack: ['React', 'JavaScript', 'HTML5', 'CSS3'],
        imageSrc: "/images/ani's%20collection.jpg",
        mediaTitle: "Website Katalog Ani's Collection",
        aspectClass: 'landscape',
        visitUrl: '',
      },
      {
        id: 'bali-sunaran-web',
        title: 'Bali Sunaran',
        fullTitle: 'Website Profil Usaha Bali Sunaran',
        subtitle:
          'Website profil usaha dan informasi layanan jasa kuras limbah Bali Sunaran.',
        description:
          'Website profil usaha dan layanan jasa kuras limbah Bali Sunaran yang informatif dan responsif untuk mempermudah calon pelanggan mengenal layanan, area operasional, serta memperluas jangkauan pemasaran digital.',
        date: '03/2026',
        role: 'Frontend Web Developer',
        deliverables: [
          'Website profil perusahaan & layanan digital Bali Sunaran yang informatif',
          'Penyajian detail layanan, area layanan, dan tombol kontak langsung (WhatsApp)',
          'Tata letak antarmuka responsif dan ringan di berbagai ukuran layar',
        ],
        techStack: ['React', 'JavaScript', 'HTML5', 'CSS3'],
        imageSrc: '/images/bali%20sunaran.jpg',
        mediaTitle: 'Website Bali Sunaran',
        aspectClass: 'landscape',
        visitUrl: '',
      },
      {
        id: 'sipkbs-web',
        title: 'SIPKBS',
        fullTitle:
          'Sistem Informasi Pengelolaan Keuangan Bali Sunaran (SIPKBS)',
        subtitle:
          'Sistem web pencatatan kas, transaksi, dan laporan keuangan usaha Bali Sunaran.',
        description:
          'Sistem informasi keuangan berbasis web yang terstruktur lengkap dengan autentikasi pengguna, pencatatan transaksi kas masuk/keluar, dan rekap laporan keuangan operasional.',
        date: '11/2026',
        role: 'Project Manager',
        deliverables: [
          'Aplikasi web manajemen transaksi & laporan keuangan (SIPKBS)',
          'Modul pencatatan pemasukan, pengeluaran, serta rekap laporan kas terstruktur',
          'Skema database relasional MySQL untuk pencatatan kas dan kategori biaya',
        ],
        techStack: ['Laravel 12', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
        imageSrc: '/images/sipkbs.jpg',
        mediaTitle: 'Aplikasi Keuangan SIPKBS',
        aspectClass: 'landscape',
        visitUrl: '',
      },
    ],
  },
  {
    id: 'ui-ux',
    label: 'UI/UX Design',
    projects: [
      {
        id: 'uiux-bali-sunaran',
        title: 'Bali Sunaran',
        fullTitle: 'Desain UI/UX Website Bali Sunaran',
        subtitle:
          'Desain web landing page, informasi layanan, dan alur pemesanan jasa.',
        description:
          'Perancangan antarmuka (UI) dan pengalaman pengguna (UX) untuk website profil bisnis Bali Sunaran dengan hierarki informasi yang jelas dan alur pemesanan jasa yang mudah dipahami pelanggan.',
        role: 'UI/UX Designer',
        deliverables: [
          'Desain landing page profil usaha dan katalog layanan jasa Bali Sunaran',
          'Alur informasi area layanan dan call-to-action pemesanan yang jelas',
          'Komponen antarmuka responsif dan prototipe interaktif di Figma',
        ],
        techStack: ['Figma', 'UI Design', 'UX Flow', 'Prototyping'],
        imageSrc: '/images/uiux%20bali%20sunaran.jpg',
        mediaTitle: 'UI/UX Website Bali Sunaran',
        aspectClass: 'square',
        visitUrl: '',
      },
      {
        id: 'uiux-mindflow',
        title: 'MindFlow',
        fullTitle: 'Desain Aplikasi Mobile MindFlow',
        subtitle:
          'Desain aplikasi mobile untuk tracking goals, streak, dan afirmasi harian.',
        description:
          'Konsep desain aplikasi mobile untuk mendukung produktivitas dan kebiasaan positif harian melalui pelacakan target (goal tracking), pemantauan streak konsistensi, serta kartu afirmasi harian.',
        role: 'UI/UX Designer',
        deliverables: [
          'Desain antarmuka mobile untuk pencatatan target harian dan progres streak',
          'Tampilan kartu afirmasi harian dengan gaya visual yang tenang dan fokus',
          'Sistem desain komponen konsisten serta prototipe alur interaksi pengguna',
        ],
        techStack: ['Figma', 'Mobile UI', 'UX Design', 'Prototyping'],
        imageSrc: '/images/uiux%20mindflow.jpg',
        mediaTitle: 'UI/UX Aplikasi MindFlow',
        aspectClass: 'square',
        visitUrl: '',
      },
      {
        id: 'uiux-valubin',
        title: 'Valubin',
        fullTitle: 'Desain Aplikasi Daur Ulang Pintar Valubin',
        subtitle:
          'Desain aplikasi daur ulang pintar berbasis scan QR, gamifikasi, dan reward.',
        description:
          'Desain aplikasi mobile daur ulang pintar yang mendorong kebiasaan pengelolaan sampah berkelanjutan melalui pemindaian QR, pelacakan kontribusi, elemen gamifikasi, dan penukaran poin reward.',
        role: 'UI/UX Designer',
        deliverables: [
          'Alur UX pemindaian QR setor sampah hingga pencatatan poin otomatis',
          'Sistem gamifikasi leaderboard, badge kontribusi, dan penukaran reward',
          'Prototipe aplikasi mobile yang sederhana dan mudah diikuti pengguna baru',
        ],
        techStack: ['Figma', 'Mobile UI', 'Gamification UX', 'Prototyping'],
        imageSrc: '/images/uiux%20valubin.jpg',
        mediaTitle: 'UI/UX Aplikasi Valubin',
        aspectClass: 'square',
        visitUrl: '',
      },
    ],
  },
  {
    id: 'graphic-design',
    label: 'Graphic Design',
    projects: [
      {
        id: 'dsign-logo',
        title: 'D-SIGN',
        fullTitle: 'Identitas Visual & Logo D-SIGN',
        subtitle: 'Desain logo dan identitas visual untuk brand kreatif D-SIGN.',
        description:
          'Perancangan logo dan identitas visual untuk brand kreatif D-SIGN dengan pendekatan bentuk geometris yang tegas, modern, dan mudah dikenali di berbagai media digital maupun cetak.',
        role: 'Graphic Designer',
        deliverables: [
          'Desain logo utama dengan konstruksi geometris yang bersih dan berkarakter',
          'Variasi penerapan warna dan kontras untuk media terang maupun gelap',
          'Panduan visual dasar agar identitas brand tetap konsisten di berbagai media',
        ],
        techStack: ['Figma', 'Logo Design', 'Brand Identity', 'Visual System'],
        imageSrc: '/images/dsign.png',
        mediaTitle: 'Logo & Identitas D-SIGN',
        aspectClass: 'square',
        visitUrl: '',
      },
    ],
  },
  {
    id: 'data-analytics',
    label: 'Data Analytics',
    projects: [],
  },
  {
    id: 'system-analysis',
    label: 'System Analysis',
    projects: [
      {
        id: 'dppl-simkom',
        title: 'DPPL SIMKOM',
        fullTitle: 'Dokumen Perancangan Perangkat Lunak (DPPL) SIMKOM',
        subtitle:
          'Dokumen perancangan arsitektur, database, dan antarmuka sistem SIMKOM.',
        description:
          'Dokumen Perancangan Perangkat Lunak (DPPL) sistem SIMKOM yang memetakan arsitektur aplikasi, perancangan basis data relasional (ERD), diagram alur proses, serta rancangan antarmuka sebagai acuan implementasi.',
        date: '03/2026',
        role: 'Project Manager',
        deliverables: [
          'Perancangan arsitektur sistem dan struktur modul aplikasi SIMKOM',
          'Skema basis data relasional (ERD) beserta kamus data entitas utama',
          'Rancangan mockup antarmuka dan diagram alur proses antar fitur',
        ],
        techStack: ['UML', 'ERD', 'System Architecture', 'Database Design'],
        imageSrc: '/images/dppl%20simkom.png',
        mediaTitle: 'Dokumen DPPL SIMKOM',
        aspectClass: 'portrait',
        visitUrl: '',
      },
      {
        id: 'skpl-simkom',
        title: 'SKPL SIMKOM',
        fullTitle: 'Spesifikasi Kebutuhan Perangkat Lunak (SKPL) SIMKOM',
        subtitle:
          'Dokumen spesifikasi kebutuhan fungsional dan non-fungsional sistem SIMKOM.',
        description:
          'Dokumen Spesifikasi Kebutuhan Perangkat Lunak (SKPL) yang mendefinisikan secara rinci kebutuhan fungsional, kebutuhan non-fungsional, aktor sistem, pemodelan use case, serta batasan operasional SIMKOM.',
        date: '03/2026',
        role: 'Project Manager',
        deliverables: [
          'Pemetaan kebutuhan fungsional dan non-fungsional sistem SIMKOM',
          'Diagram use case, definisi aktor, serta skenario interaksi pengguna',
          'Spesifikasi batasan sistem sesuai standar rekayasa perangkat lunak',
        ],
        techStack: ['SRS / SKPL', 'Use Case', 'Requirement Analysis', 'UML'],
        imageSrc: '/images/skpl%20simkom.png',
        mediaTitle: 'Dokumen SKPL SIMKOM',
        aspectClass: 'portrait',
        visitUrl: '',
      },
      {
        id: 'pdhupl-simkom',
        title: 'PDHUPL SIMKOM',
        fullTitle: 'Dokumen Pengujian Perangkat Lunak (PDHUPL) SIMKOM',
        subtitle:
          'Dokumen perencanaan skenario dan hasil uji kelayakan sistem SIMKOM.',
        description:
          'Perencanaan, Deskripsi, dan Hasil Uji Perangkat Lunak (PDHUPL) untuk memverifikasi dan memvalidasi seluruh fitur SIMKOM melalui skenario pengujian terstruktur dan evaluasi hasil uji kelayakan.',
        date: '03/2026',
        role: 'Project Manager',
        deliverables: [
          'Penyusunan rencana pengujian dan daftar test case tiap modul fitur',
          'Eksekusi pengujian black-box untuk skenario valid dan penanganan error',
          'Dokumentasi hasil verifikasi dan evaluasi kelayakan rilis sistem',
        ],
        techStack: ['Black-Box Testing', 'Test Case', 'QA Documentation'],
        imageSrc: '/images/pdhupl%20simkom.png',
        mediaTitle: 'Dokumen PDHUPL SIMKOM',
        aspectClass: 'portrait',
        visitUrl: '',
      },
      {
        id: 'srs-simrs',
        title: 'SRS SIMRS',
        fullTitle:
          'Software Requirements Specification (SRS) Sistem Manajemen Rumah Sakit',
        subtitle:
          'Dokumen analisis kebutuhan dan integrasi unit sistem manajemen rumah sakit.',
        description:
          'Dokumen spesifikasi kebutuhan serta arsitektur sistem informasi rumah sakit terpadu yang menghubungkan modul pendaftaran pasien, rekam medis, rawat inap, farmasi, laboratorium, hingga keuangan.',
        date: '10/2025',
        role: 'Project Manager',
        deliverables: [
          'Dokumen Software Requirements Specification (SRS) SIMRS terintegrasi',
          'Alur integrasi data lintas unit (Pendaftaran, Rekam Medis, Rawat Inap)',
          'Rancangan hak akses berbasis peran untuk tenaga medis dan administrasi',
        ],
        techStack: ['SRS', 'System Integration', 'UML', 'RBAC Analysis'],
        imageSrc: '/images/SRS%20SIMRS.png',
        mediaTitle: 'Dokumen SRS SIMRS',
        aspectClass: 'portrait',
        visitUrl: '',
      },
    ],
  },
];
