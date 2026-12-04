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
  heroName: string;
  heroDescription: string;
  ctaLabel: string;
  ctaTarget: string;
  secondaryCtaLabel: string;
  secondaryCtaTarget: string;
  portraitSrc: string;
  portraitAlt: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  email: string;
  contactTitle: string;
  contactSubtitle: string;
  socials: SocialLinkItem[];
}

export interface CreativeFlowCardData {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  rotateDeg: number;
  offsetY: number;
  imageSrc: string;
  imageAlt: string;
}

export type TechStackId =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'react'
  | 'mysql'
  | 'figma'
  | 'laravel'
  | 'php';

export interface TechStackItem {
  id: TechStackId;
  name: string;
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
