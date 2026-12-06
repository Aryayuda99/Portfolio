import type { CreativeFlowCategory } from '../types/portfolio';

export const CREATIVE_FLOW_CATEGORIES: CreativeFlowCategory[] = [
  {
    id: 'web-dev',
    label: 'Web Development',
    projects: [
      {
        id: 'simkom-web',
        title: 'SIMKOM',
        subtitle:
          'Portal web pengelolaan administrasi, data kegiatan, dan informasi organisasi mahasiswa.',
        imageSrc: '/images/simkom.png',
        aspectClass: 'landscape',
      },
      {
        id: 'anis-collection',
        title: "Ani's Collection",
        subtitle:
          'Website katalog digital untuk menampilkan 3.000+ produk kerajinan khas Bali.',
        imageSrc: "/images/ani's%20collection.png",
        aspectClass: 'landscape',
      },
      {
        id: 'bali-sunaran-web',
        title: 'Bali Sunaran',
        subtitle:
          'Website profil usaha dan informasi layanan jasa kuras limbah Bali Sunaran.',
        imageSrc: '/images/bali%20sunaran.png',
        aspectClass: 'landscape',
      },
      {
        id: 'sipkbs-web',
        title: 'SIPKBS',
        subtitle:
          'Sistem web pencatatan kas, transaksi, dan laporan keuangan usaha Bali Sunaran.',
        imageSrc: '/images/sipkbs.png',
        aspectClass: 'landscape',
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
        subtitle:
          'Desain web landing page, informasi layanan, dan alur pemesanan jasa.',
        imageSrc: '/images/uiux%20bali%20sunaran.png',
        aspectClass: 'square',
      },
      {
        id: 'uiux-mindflow',
        title: 'MindFlow',
        subtitle:
          'Desain aplikasi mobile untuk tracking goals, streak, dan afirmasi harian.',
        imageSrc: '/images/uiux%20mindflow.png',
        aspectClass: 'square',
      },
      {
        id: 'uiux-valubin',
        title: 'Valubin',
        subtitle:
          'Desain aplikasi daur ulang pintar berbasis scan QR, gamifikasi, dan reward.',
        imageSrc: '/images/uiux%20valubin.png',
        aspectClass: 'square',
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
        subtitle: 'Desain logo dan identitas visual untuk brand kreatif D-SIGN.',
        imageSrc: '/images/dsign.png',
        aspectClass: 'square',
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
        subtitle:
          'Dokumen perancangan arsitektur, database, dan antarmuka sistem SIMKOM.',
        imageSrc: '/images/dppl%20simkom.png',
        aspectClass: 'portrait',
      },
      {
        id: 'skpl-simkom',
        title: 'SKPL SIMKOM',
        subtitle:
          'Dokumen spesifikasi kebutuhan fungsional dan non-fungsional sistem SIMKOM.',
        imageSrc: '/images/skpl%20simkom.png',
        aspectClass: 'portrait',
      },
      {
        id: 'pdhupl-simkom',
        title: 'PDHUPL SIMKOM',
        subtitle:
          'Dokumen perencanaan skenario dan hasil uji kelayakan sistem SIMKOM.',
        imageSrc: '/images/pdhupl%20simkom.png',
        aspectClass: 'portrait',
      },
      {
        id: 'srs-simrs',
        title: 'SRS SIMRS',
        subtitle:
          'Dokumen analisis kebutuhan dan integrasi unit sistem manajemen rumah sakit.',
        imageSrc: '/images/SRS%20SIMRS.png',
        aspectClass: 'portrait',
      },
    ],
  },
];
