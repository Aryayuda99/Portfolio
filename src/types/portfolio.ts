export type SocialPlatform = 'github' | 'linkedin' | 'instagram' | 'email';

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  href: string;
  displayValue: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProfileData {
  monogram: string;
  fullName: string;
  shortName: string;
  roleLabel: string;
  greeting: string;
  headlineLines: string[];
  ctaLabel: string;
  ctaTarget: string;
  portraitSrc: string;
  portraitAlt: string;
  aboutTitle: string;
  aboutBio: string;
  email: string;
  contactTitle: string;
  contactSubtitle: string;
  socials: SocialLinkItem[];
}

export interface OrbConfig {
  id: string;
  sizeClass: string;
  desktopPosClass: string;
  /** Offset from section center in px for the converged-to-spread GSAP animation */
  initialOffset: { x: number; y: number };
  depth: number;
  hideOnMobile?: boolean;
}

export interface CreativeFlowCardData {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  rotateDeg: number;
  offsetY: number;
}

export interface TechStackItem {
  name: string;
  category?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  role: string;
  summaryQuote: string;
  achievements: string[];
  techStack: string[];
  logoMonogram: string;
}
