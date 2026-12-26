import React from 'react';

interface IconProps {
  className?: string;
}

export const CrownEmblem: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 23L6.5 9.5L12.5 15.5L16 6.5L19.5 15.5L25.5 9.5L28 23H4Z"
      fill="currentColor"
      fillOpacity="0.92"
    />
    <rect x="5" y="25" width="22" height="2.6" rx="1.3" fill="currentColor" />
    <circle cx="6.5" cy="7.2" r="1.5" fill="currentColor" />
    <circle cx="16" cy="4.3" r="1.7" fill="currentColor" />
    <circle cx="25.5" cy="7.2" r="1.5" fill="currentColor" />
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.007c0 1.766.461 3.49 1.337 5.012L2 22l5.121-1.343a9.97 9.97 0 0 0 4.906 1.292h.004c5.522 0 10.008-4.486 10.008-10.008A9.975 9.975 0 0 0 12.031 2Zm5.839 14.13c-.246.694-1.434 1.33-1.996 1.414-.511.076-1.158.108-1.87-.118-.432-.137-.987-.32-1.696-.626-2.984-1.288-4.933-4.295-5.082-4.494-.149-.198-1.214-1.615-1.214-3.08 0-1.466.768-2.186 1.04-2.484.273-.298.595-.372.793-.372.198 0 .397.002.57.01.183.009.428-.07.67.511.247.595.842 2.058.916 2.207.075.149.124.323.025.521-.099.199-.149.323-.297.496-.149.174-.313.388-.446.521-.149.149-.304.31-.13.608.173.298.77 1.27 1.653 2.058 1.136 1.013 2.094 1.327 2.391 1.476.298.149.471.124.645-.075.173-.198.743-.868.942-1.166.198-.297.396-.248.669-.149.273.1 1.735.819 2.032.968.298.149.496.223.57.347.075.124.075.719-.171 1.413Z" />
  </svg>
);

export const WhatsAppChannelIcon: React.FC<IconProps> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 8a3 3 0 0 1 0 6" />
    <path d="M20.6 5.5a6.5 6.5 0 0 1 0 11" />
    <path d="M3 10v2a2 2 0 0 0 2 2h2.4l4.8 3.4c.75.52 1.8-.01 1.8-.93V5.53c0-.92-1.05-1.45-1.8-.93L7.4 8H5a2 2 0 0 0-2 2Z" />
    <path d="M6.5 14l1.2 4.3a1.2 1.2 0 0 0 1.15.87h.65" />
  </svg>
);

export const TikTokIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104Z" />
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0Z" />
  </svg>
);

export const TacticalReticleIcon: React.FC<IconProps> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    <path d="M12 2v3.5M12 18.5V22M2 12h3.5M18.5 12H22" />
  </svg>
);
