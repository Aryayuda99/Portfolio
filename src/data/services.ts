import type { CreativeFlowCategory } from '../types/portfolio';

export const CREATIVE_FLOW_CATEGORIES: CreativeFlowCategory[] = [
  {
    id: 'web-dev',
    label: 'Web Development',
    projects: [
      {
        id: 'simkom-web',
        title: 'SIMKOM',
        subtitle: 'Sistem Informasi Manajemen Kegiatan Mahasiswa',
        imageSrc: '/images/simkom.png',
        aspectClass: 'landscape',
      },
      {
        id: 'anis-collection',
        title: "Ani's Collection",
        subtitle: 'Website Katalog Authentic Balinese Handicrafts',
        imageSrc: "/images/ani's%20collection.png",
        aspectClass: 'landscape',
      },
      {
        id: 'bali-sunaran-web',
        title: 'Bali Sunaran',
        subtitle: 'Company Profile & Layanan Bisnis Digital',
        imageSrc: '/images/bali%20sunaran.png',
        aspectClass: 'landscape',
      },
      {
        id: 'sipkbs-web',
        title: 'SIPKBS',
        subtitle: 'Sistem Informasi Pengelolaan Keuangan Usaha',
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
        subtitle: 'Desain Landing Page & Alur Layanan',
        imageSrc: '/images/uiux%20bali%20sunaran.png',
        aspectClass: 'portrait',
      },
      {
        id: 'uiux-mindflow',
        title: 'MindFlow',
        subtitle: 'Eksplorasi Mobile App Kesehatan Mental',
        imageSrc: '/images/uiux%20mindflow.png',
        aspectClass: 'square',
      },
      {
        id: 'uiux-valubin',
        title: 'Valubin',
        subtitle: 'Design System & Antarmuka Aplikasi Digital',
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
        subtitle: 'Identitas Visual & Desain Logo',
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
        subtitle: 'Dokumen Perancangan Perangkat Lunak',
        imageSrc: '/images/dppl%20simkom.png',
        aspectClass: 'portrait',
      },
      {
        id: 'skpl-simkom',
        title: 'SKPL SIMKOM',
        subtitle: 'Spesifikasi Kebutuhan Perangkat Lunak',
        imageSrc: '/images/skpl%20simkom.png',
        aspectClass: 'portrait',
      },
      {
        id: 'pdhupl-simkom',
        title: 'PDHUPL SIMKOM',
        subtitle: 'Perencanaan & Dokumen Pengujian Perangkat Lunak',
        imageSrc: '/images/pdhupl%20simkom.png',
        aspectClass: 'portrait',
      },
    ],
  },
];
