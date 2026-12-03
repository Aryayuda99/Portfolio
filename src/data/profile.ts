import type { ProfileData } from '../types/portfolio';

export const PROFILE_DATA: ProfileData = {
  monogram: 'AY',
  fullName: 'I Gede Arya Yuda Dharma',
  shortName: 'Arya Yuda',
  roleLabel: 'Developer & Student',
  greeting: 'Halo, Saya',
  heroName: 'Arya Yuda Dharma',
  heroDescription:
    'Mengeksplorasi Ide, Mengembangkan Kreativitas, dan Menciptakan Solusi melalui Teknologi dan Desain.',
  ctaLabel: 'Lihat Portofolio',
  ctaTarget: '#about',
  secondaryCtaLabel: 'Kontak Saya',
  secondaryCtaTarget: '#contact',
  portraitSrc: '/images/hero-portrait.png',
  portraitAlt: 'I Gede Arya Yuda Dharma',
  aboutTitle: 'Tentang Saya',
  aboutParagraphs: [
    'Saya adalah seseorang yang memiliki rasa ingin tahu tinggi dan senang mencoba hal-hal baru, terutama dalam dunia teknologi dan kreativitas.',
    'Saya menikmati proses mengeksplorasi ide, merancang pengalaman digital, mengembangkan aplikasi, hingga menganalisis bagaimana sebuah sistem dapat bekerja lebih baik.',
  ],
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
