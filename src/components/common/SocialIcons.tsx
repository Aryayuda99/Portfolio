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

export function WhatsAppGlyph({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#E7F8EE" />
      <path
        d="M18 7.5C12.2 7.5 7.5 12.1 7.5 17.8C7.5 19.8 8.1 21.7 9.1 23.3L8 28.1L13 27C14.5 27.8 16.2 28.2 18 28.2C23.8 28.2 28.5 23.6 28.5 17.9C28.5 12.1 23.8 7.5 18 7.5Z"
        fill="#25D366"
      />
      <path
        d="M23.2 20.7C22.9 20.6 21.5 19.9 21.2 19.8C20.9 19.7 20.7 19.6 20.5 19.9C20.3 20.2 19.8 20.8 19.6 21C19.4 21.2 19.3 21.2 19 21.1C18.7 21 17.8 20.7 16.7 19.7C15.9 19 15.3 18.1 15.1 17.8C14.9 17.5 15.1 17.3 15.2 17.2C15.4 17 15.5 16.8 15.7 16.6C15.8 16.4 15.9 16.3 16 16.1C16.1 15.9 16 15.7 15.9 15.6C15.8 15.4 15.3 14.1 15.1 13.5C14.9 13 14.6 13 14.5 13H14C13.8 13 13.5 13.1 13.3 13.4C13 13.7 12.3 14.4 12.3 15.8C12.3 17.2 13.3 18.5 13.5 18.7C13.7 18.9 15.5 21.8 18.3 23C19 23.3 19.5 23.5 19.9 23.6C20.6 23.8 21.2 23.8 21.7 23.7C22.2 23.6 23.3 23 23.6 22.4C23.8 21.8 23.8 21.2 23.7 21.1C23.6 20.9 23.4 20.8 23.2 20.7Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
