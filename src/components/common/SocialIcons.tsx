import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import type { SocialPlatform } from '../../types/portfolio';

interface SocialIconProps {
  platform: SocialPlatform;
  className?: string;
}

export function SocialIcon({
  platform,
  className = 'w-4 h-4',
}: SocialIconProps) {
  switch (platform) {
    case 'github':
      return <Github className={className} strokeWidth={1.9} />;
    case 'linkedin':
      return <Linkedin className={className} strokeWidth={1.9} />;
    case 'instagram':
      return <Instagram className={className} strokeWidth={1.9} />;
    case 'email':
      return <Mail className={className} strokeWidth={1.9} />;
  }
}

export function GmailGlyph({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="36" rx="6" fill="#F1EFEA" />
      <path d="M4 6L24 21L44 6" stroke="#D94B3D" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 6V30C4 31.6569 5.34315 33 7 33H10V13.5L4 9V6Z" fill="#C5221F" />
      <path d="M44 6V30C44 31.6569 42.6569 33 41 33H38V13.5L44 9V6Z" fill="#D94B3D" />
      <path d="M10 13.5L24 24L38 13.5V10L24 20.5L10 10V13.5Z" fill="#E6DED3" />
    </svg>
  );
}
