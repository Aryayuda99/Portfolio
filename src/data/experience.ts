import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'sipkbs',
    date: '11/2025',
    role: 'Project Manager',
    projectName: 'Sistem Informasi Pengelolaan Keuangan Bali Sunaran (SIPKBS)',
    description:
      'Mengembangkan sistem informasi berbasis web untuk membantu digitalisasi pengelolaan keuangan Bali Sunaran, sebuah usaha jasa kuras limbah. Proyek ini berfokus pada pengelolaan transaksi, pencatatan pendapatan dan pengeluaran, serta penyajian laporan keuangan secara terstruktur.',
    teamCount: '3 Member',
    techStack: ['Laravel 12', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    outputs: {
      summary:
        'Sistem informasi keuangan berbasis web yang terstruktur lengkap dengan autentikasi pengguna, pencatatan transaksi kas masuk/keluar, dan rekap laporan keuangan operasional.',
      deliverables: [
        'Aplikasi web manajemen transaksi & laporan keuangan (SIPKBS)',
        'Modul pencatatan pemasukan, pengeluaran, serta rekap laporan kas terstruktur',
        'Skema database relasional MySQL untuk pencatatan kas dan kategori biaya',
      ],
      media: [
        {
          title: 'Aplikasi Keuangan SIPKBS',
          caption: 'Halaman autentikasi & dashboard sistem pengelolaan keuangan usaha',
          imageSrc: '/images/sipkbs.png',
          aspectClass: 'landscape',
        },
      ],
    },
  },
  {
    id: 'anis-collection',
    date: '08/2025',
    role: 'Frontend Web Developer',
    projectName: "Ani's Collection & Bali Sunaran",
    description:
      "Pengembangan antarmuka frontend untuk dua platform web bisnis: Ani's Collection, website katalog digital untuk menampilkan sekitar 3.000 koleksi produk kerajinan dan souvenir khas Bali, serta Bali Sunaran, website profil layanan jasa yang informatif dan responsif untuk mempermudah pelanggan mengenal layanan serta memperluas jangkauan pemasaran secara digital.",
    teamCount: '2 Member',
    techStack: ['JavaScript', 'React'],
    outputs: {
      summary:
        "Dua website antarmuka modern dan responsif untuk kebutuhan bisnis digital: katalog ribuan produk kerajinan Ani's Collection dan profil layanan usaha Bali Sunaran.",
      deliverables: [
        "Antarmuka katalog produk responsif untuk 3.000+ koleksi kerajinan Ani's Collection",
        'Website profil perusahaan & layanan digital Bali Sunaran yang informatif dan mudah diakses',
        'Struktur navigasi, pencarian produk, dan tampilan visual yang optimal di berbagai perangkat',
      ],
      media: [
        {
          title: "Website Katalog Ani's Collection",
          caption: 'Tampilan hero & katalog digital Authentic Balinese Handicrafts',
          imageSrc: "/images/ani's%20collection.png",
          aspectClass: 'landscape',
        },
        {
          title: 'Website Bali Sunaran',
          caption: 'Tampilan profil layanan digital usaha Bali Sunaran',
          imageSrc: '/images/bali%20sunaran.png',
          aspectClass: 'landscape',
        },
      ],
    },
  },
  {
    id: 'simkom',
    date: '06/2025',
    role: 'Project Manager',
    projectName:
      'Sistem Informasi Manajemen Kegiatan Organisasi Mahasiswa (SIMKOM)',
    description:
      'Mengembangkan sistem informasi yang dirancang untuk mempermudah pengelolaan kegiatan organisasi mahasiswa, mulai dari administrasi, pendataan kegiatan, hingga pengelolaan informasi organisasi. Sistem ini bertujuan untuk meningkatkan efisiensi, keteraturan, dan transparansi dalam proses pengelolaan kegiatan organisasi mahasiswa.',
    teamCount: '6 Member',
    techStack: ['Laravel 12', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    outputs: {
      summary:
        'Paket lengkap aplikasi web SIMKOM beserta dokumentasi rekayasa perangkat lunak standar akademik (SKPL, DPPL, dan PDHUPL).',
      deliverables: [
        'Aplikasi web manajemen administrasi dan pendataan kegiatan organisasi',
        'Dokumen Spesifikasi Kebutuhan Perangkat Lunak (SKPL)',
        'Dokumen Perancangan Perangkat Lunak (DPPL) & Pengujian (PDHUPL)',
      ],
      media: [
        {
          title: 'Aplikasi Web SIMKOM',
          caption: 'Portal masuk & sistem manajemen kegiatan organisasi mahasiswa',
          imageSrc: '/images/simkom.png',
          aspectClass: 'landscape',
        },
        {
          title: 'Dokumen SKPL SIMKOM',
          caption: 'Spesifikasi Kebutuhan Perangkat Lunak',
          imageSrc: '/images/skpl%20simkom.png',
          aspectClass: 'portrait',
        },
        {
          title: 'Dokumen DPPL SIMKOM',
          caption: 'Dokumen Perancangan Perangkat Lunak',
          imageSrc: '/images/dppl%20simkom.png',
          aspectClass: 'portrait',
        },
        {
          title: 'Dokumen PDHUPL SIMKOM',
          caption: 'Perencanaan & Dokumen Pengujian Perangkat Lunak',
          imageSrc: '/images/pdhupl%20simkom.png',
          aspectClass: 'portrait',
        },
      ],
    },
  },
  {
    id: 'simrs',
    date: '02/2025',
    role: 'Project Manager',
    projectName: 'Sistem Informasi Manajemen Rumah Sakit (SIMRS)',
    description:
      'Pengembangan sistem informasi manajemen rumah sakit yang terintegrasi guna meningkatkan efisiensi pengelolaan data dan operasional rumah sakit. Sistem dirancang untuk menghubungkan berbagai unit pelayanan, mulai dari pendaftaran pasien, rekam medis, pengelolaan tenaga medis, ketersediaan ruang rawat inap, farmasi, laboratorium, hingga keuangan dalam satu sistem terpusat. Dengan adanya integrasi tersebut, proses pengelolaan informasi diharapkan menjadi lebih efektif, akurat, dan mudah diakses oleh pihak yang berwenang.',
    teamCount: '5 Member',
    techStack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    outputs: {
      summary:
        'Dokumen spesifikasi kebutuhan serta arsitektur sistem informasi rumah sakit terpadu yang menghubungkan modul pendaftaran, rekam medis, rawat inap, farmasi, laboratorium, dan keuangan.',
      deliverables: [
        'Dokumen Software Requirements Specification (SRS) SIMRS',
        'Alur integrasi data lintas unit pelayanan (Pendaftaran, Rekam Medis, Rawat Inap)',
        'Modul pengelolaan farmasi, laboratorium, dan administrasi keuangan terpusat',
        'Rancangan hak akses berbasis peran untuk tenaga medis dan pihak berwenang',
      ],
      media: [
        {
          title: 'Dokumen SRS SIMRS',
          caption:
            'Software Requirements Specification Sistem Informasi Manajemen Rumah Sakit',
          imageSrc: '/images/SRS%20SIMRS.png',
          aspectClass: 'portrait',
        },
      ],
    },
  },
];
