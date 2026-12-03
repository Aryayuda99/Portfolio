import type { OrbConfig, ProfileData } from '../types/portfolio';

export const PROFILE_DATA: ProfileData = {
  monogram: 'AY',
  fullName: 'I Gede Arya Yuda Dharma',
  shortName: 'Arya Yuda',
  roleLabel: 'Student',
  greeting: 'Halo, Saya I Gede Arya Yuda Dharma',
  headlineLines: ['Membangun', 'Pengalaman', 'Digital Masa', 'Depan.'],
  ctaLabel: 'Lihat Portofolio',
  ctaTarget: '#about',
  portraitSrc: '/images/hero-portrait.png',
  portraitAlt: 'I Gede Arya Yuda Dharma',
  aboutTitle: 'Tentang Arya Yuda.',
  aboutBio:
    'Seorang pengembang yang percaya bahwa teknologi adalah jembatan antara imajinasi dan realitas. Dengan fokus pada presisi antarmuka dan integrasi logika cerdas, saya membangun sistem digital yang fungsional.',
  email: 'aryayuda.dev@gmail.com',
  contactTitle: 'contact me',
  contactSubtitle:
    'Terbuka untuk kolaborasi, diskusi proyek digital, atau peluang baru.',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com',
      displayValue: 'github.com/aryayuda',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      displayValue: 'linkedin.com/in/aryayuda',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://instagram.com',
      displayValue: '@aryayuda',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:aryayuda.dev@gmail.com',
      displayValue: 'aryayuda.dev@gmail.com',
    },
  ],
};

/**
 * 8 abstract orbs surrounding the "Tentang Arya Yuda." section.
 * Coordinates map closely to the reference design composition and
 * converge into 1 central orb before spreading outward on scroll.
 */
export const ABOUT_ORBS: OrbConfig[] = [
  {
    id: 'orb-top-left',
    sizeClass: 'w-28 h-28 md:w-36 md:h-36 lg:w-44 lg:h-44',
    desktopPosClass: 'top-[4%] left-[4%] md:left-[10%]',
    initialOffset: { x: 340, y: 180 },
    depth: 0.9,
  },
  {
    id: 'orb-top-center',
    sizeClass: 'w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20',
    desktopPosClass: 'top-[14%] left-[42%] md:left-[44%]',
    initialOffset: { x: 40, y: 140 },
    depth: 1.15,
    hideOnMobile: true,
  },
  {
    id: 'orb-top-right',
    sizeClass: 'w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32',
    desktopPosClass: 'top-[4%] right-[5%] md:right-[15%]',
    initialOffset: { x: -320, y: 180 },
    depth: 0.85,
  },
  {
    id: 'orb-mid-left',
    sizeClass: 'w-14 h-14 md:w-20 md:h-20 lg:w-24 lg:h-24',
    desktopPosClass: 'top-[48%] left-[2%] md:left-[7%]',
    initialOffset: { x: 380, y: 0 },
    depth: 1.05,
  },
  {
    id: 'orb-mid-right',
    sizeClass: 'w-16 h-16 md:w-24 md:h-24 lg:w-28 lg:h-28',
    desktopPosClass: 'top-[50%] right-[2%] md:right-[4%]',
    initialOffset: { x: -390, y: -10 },
    depth: 1.0,
  },
  {
    id: 'orb-bottom-left',
    sizeClass: 'w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20',
    desktopPosClass: 'bottom-[10%] left-[8%] md:left-[16%]',
    initialOffset: { x: 280, y: -170 },
    depth: 1.2,
  },
  {
    id: 'orb-bottom-center-right',
    sizeClass: 'w-11 h-11 md:w-16 md:h-16 lg:w-18 lg:h-18',
    desktopPosClass: 'bottom-[14%] left-[56%] md:left-[59%]',
    initialOffset: { x: -90, y: -150 },
    depth: 1.1,
    hideOnMobile: true,
  },
  {
    id: 'orb-bottom-right',
    sizeClass: 'w-16 h-16 md:w-24 md:h-24 lg:w-28 lg:h-28',
    desktopPosClass: 'bottom-[5%] right-[6%] md:right-[10%]',
    initialOffset: { x: -340, y: -190 },
    depth: 0.95,
  },
];
