import type { TechStackId } from '../../types/portfolio';

interface TechStackIconProps {
  id: TechStackId;
  className?: string;
}

/**
 * Crisp inline vector logos for the core technologies in the Tech Stack marquee and page.
 */
export function TechStackIcon({ id, className = 'h-5 w-5 shrink-0' }: TechStackIconProps) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#EF652A" d="M12 3.5v17l6-1.5L19.4 3.5H12z" />
          <path
            fill="#FFFFFF"
            d="M12 10.2H8.9l-.2-2.3H12V5.7H6.3l.6 6.8H12v-2.3zm0 5.9l-2.6-.7-.2-1.9H6.9l.3 3.7 4.8 1.3v-2.4z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.2v2.3h2.8l-.3 2.9-2.5.7v2.4l4.7-1.3.6-7H12zm0-4.5v2.2h5.5l.2-2.2H12z"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.5v17l6-1.5L19.4 3.5H12z" />
          <path
            fill="#FFFFFF"
            d="M12 10.2H7l.2 2.2H12v-2.2zm0-4.5H6.5l.2 2.2H12V5.7zm0 10.4l-2.6-.7-.2-1.9H6.9l.3 3.7 4.8 1.3v-2.4z"
          />
          <path
            fill="#EBEBEB"
            d="M14.9 12.4l-.3 3-2.6.7v2.4l4.7-1.3.6-7H12v2.2h2.9zM12 5.7v2.2h5.3l-.2 2.3H12v2.2h4.9l.4-4.5.2-2.2H12z"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#1E1E1E"
            d="M12.6 17.6c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.4.6.8.6.4 0 .7-.2.7-.9v-4.9h1.4v4.9zm5.7.2c0 1.3-.9 2-2.4 2-1.2 0-2-.5-2.5-1.3l1.2-.7c.3.5.7.8 1.3.8.6 0 .9-.3.9-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.2c1.3.5 1.9 1.1 1.9 2.3z"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <g fill="none" stroke="#38BDF8" strokeWidth="1.35">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="#00758F"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
            d="M19.5 17.5c-1.8-.3-3.2-1.1-4.1-2.5-.6-1-.8-2.1-.6-3.2.2-1.1.4-2.1-.1-3.1-.7-1.4-2.1-2.4-3.7-2.8-1.4-.4-2.9-.2-4.2.5-.6.3-1.2.7-1.8.4-.4-.2-.7-.7-.4-1.2.4-.7 1.3-1 2.1-1 2.7-.1 5.3.7 7.4 2.5 1.1.9 1.9 2.1 2.4 3.5.3.8.5 1.6 1 2.3.5.8 1.3 1.4 2.2 1.7m-11-6.5c.6.8 1.5 1.2 2.4 1.3m2.2 5.4c-.6.6-1.4 1.1-2.2 1.3"
          />
          <circle cx="8.3" cy="6.4" r="0.7" fill="#00758F" />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#F24E1E" d="M8.5 2.5H12v6.3H8.5a3.15 3.15 0 1 1 0-6.3z" />
          <path fill="#FF7262" d="M12 2.5h3.5a3.15 3.15 0 1 1 0 6.3H12V2.5z" />
          <path fill="#A259FF" d="M8.5 8.8H12v6.3H8.5a3.15 3.15 0 1 1 0-6.3z" />
          <circle cx="15.15" cy="11.95" r="3.15" fill="#1ABCFE" />
          <path
            fill="#0ACF83"
            d="M8.5 15.1H12v3.15a3.15 3.15 0 1 1-3.5-3.15z"
          />
        </svg>
      );

    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="#FF2D20"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M3.5 5.2l3.8-1.9 3.8 1.9v7.8l5.1-2.5v-4.2l3.8-1.9 3.5 1.7v4.4l-3.5 1.8v4.3l-8.9 4.5-7.6-3.8V5.2zm0 0l3.8 1.9 3.8-1.9M7.3 7.1v8l3.8-1.9m5.1-6.9l3.8 1.9 3.5-1.8m-3.5 1.8v4.3m0 0l-5.1 2.5-3.8-1.9m8.9-.6v4.3l-5.1 2.5m-3.8-6.8l3.8 1.9m-7.6 1.9l3.8-1.9"
          />
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.5" ry="6" fill="#777BB4" />
          <text
            x="12"
            y="14.3"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );
  }
}
