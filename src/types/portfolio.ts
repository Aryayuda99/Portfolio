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
  whatsapp: string;
  whatsappHref: string;
  contactTitle: string;
  contactSubtitle: string;
  socials: SocialLinkItem[];
}

export type CreativeFlowCategoryId =
  | 'web-dev'
  | 'ui-ux'
  | 'graphic-design'
  | 'data-analytics'
  | 'system-analysis';

export interface CreativeFlowProject {
  id: string;
  title: string;
  fullTitle?: string;
  subtitle: string;
  description: string;
  date?: string;
  role?: string;
  deliverables: string[];
  techStack: string[];
  imageSrc: string;
  mediaTitle?: string;
  aspectClass: 'landscape' | 'portrait' | 'square';
  visitUrl?: string;
  visitLabel?: string;
}

export interface CreativeFlowCategory {
  id: CreativeFlowCategoryId;
  label: string;
  projects: CreativeFlowProject[];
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

export interface ActivityOutputMedia {
  title: string;
  caption: string;
  imageSrc: string;
  aspectClass: 'landscape' | 'portrait' | 'square';
}

export interface ExperienceItem {
  id: string;
  date: string;
  role: string;
  projectName: string;
  description: string;
  teamCount: string;
  techStack: string[];
  outputs: {
    summary: string;
    deliverables: string[];
    media: ActivityOutputMedia[];
  };
}
