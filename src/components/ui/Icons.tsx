/* Ícones SVG do site, num lugar só. Todos são decorativos (aria-hidden). */
import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const stroke = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 16 16" {...stroke} strokeWidth="1.8" aria-hidden="true" {...p}><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" /></svg>
);

export const GitHub = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
  </svg>
);

export const Trophy = (p: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true" {...p}>
    <path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978m7-7.318v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16" />
    <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm0 0H4.5a1 1 0 0 1 0-5H6" />
  </svg>
);

export const ShieldCheck = (p: P) => (
  <svg viewBox="0 0 16 16" {...stroke} strokeWidth="2" aria-hidden="true" {...p}>
    <path d="M8 1.5 13.5 4v4c0 3.2-2.4 5.6-5.5 6.5C4.9 13.6 2.5 11.2 2.5 8V4z" /><path d="m5.6 8 1.7 1.7 3.2-3.4" />
  </svg>
);

export const ChevronLeft = (p: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true" {...p}><path d="m15 18-6-6 6-6" /></svg>
);

export const ChevronRight = (p: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true" {...p}><path d="m9 18 6-6-6-6" /></svg>
);

export const Close = (p: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true" {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);

export const Mail = (p: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true" {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);

export const LogoStar = (p: P) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffe680" /><stop offset=".45" stopColor="#f9d215" /><stop offset="1" stopColor="#b57d0c" />
      </linearGradient>
    </defs>
    <path d="M16 2.5l3.9 8.5 9.3 1-7 6.4 2 9.2L16 22.9l-8.2 4.7 2-9.2-7-6.4 9.3-1z" fill="url(#logo-g)" />
  </svg>
);

export const ArrowUp = (p: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true" {...p}><path d="M12 19V5M5 12l7-7 7 7" /></svg>
);
