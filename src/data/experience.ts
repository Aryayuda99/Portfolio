import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'Stellar Global Corp',
    employmentType: 'FULL TIME',
    period: '2022 - SEKARANG',
    location: 'Singapore (Remote)',
    role: 'Lead UI/UX Architect',
    summaryQuote:
      'Memimpin tim desain dalam merumuskan arsitektur visual untuk ekosistem perbankan digital skala internasional.',
    achievements: [
      'Meningkatkan efisiensi pengembangan sebesar 40% melalui implementasi Design System terpadu.',
      'Berhasil merilis versi 3.0 aplikasi mobile dengan retensi pengguna meningkat 25%.',
      'Mengoptimalkan alur onboarding pengguna lintas platform hingga memangkas drop-off rate sebesar 18%.',
    ],
    techStack: ['Figma', 'React', 'TypeScript', 'Design System'],
    logoMonogram: 'SG',
  },
  {
    id: 'exp-2',
    company: 'Karya Digital Studio',
    employmentType: 'PROJECT / FREELANCE',
    period: '2021 - 2022',
    location: 'Indonesia (Hybrid)',
    role: 'Frontend & Product Developer',
    summaryQuote:
      'Merancang dan membangun antarmuka aplikasi web interaktif serta sistem dashboard analitik untuk berbagai mitra bisnis.',
    achievements: [
      'Mengembangkan antarmuka web modular berbasis React & Tailwind CSS dengan skor performa Lighthouse 95+.',
      'Merancang prototype interaktif dan dokumentasi komponen reusable untuk mempercepat serah terima ke tim engineering.',
      'Mengintegrasikan visualisasi data real-time ke dalam dashboard monitoring operasional.',
    ],
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'GSAP'],
    logoMonogram: 'KD',
  },
];
