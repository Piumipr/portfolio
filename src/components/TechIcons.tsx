import type { ReactNode } from 'react';

export type TechKey =
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'nextjs'
  | 'angular'
  | 'html5'
  | 'css3'
  | 'tailwind'
  | 'shadcn'
  | 'bootstrap'
  | 'kendo'
  | 'nodejs'
  | 'dotnet'
  | 'laravel'
  | 'php'
  | 'mysql'
  | 'mssql'
  | 'git'
  | 'github'
  | 'playwright'
  | 'selenium'
  | 'jest'
  | 'cypress'
  | 'vercel'
  | 'postman'
  | 'jira'
  | 'azure'
  | 'python'
  | 'java'
  | 'reactnative'
  | 'restapi'
  | 'vite';

interface TechIconProps {
  name: TechKey;
  className?: string;
}

const ICONS: Record<TechKey, (className: string) => ReactNode> = {
  react: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(60 12 12)"
        stroke="#61DAFB"
        strokeWidth="1.4"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(120 12 12)"
        stroke="#61DAFB"
        strokeWidth="1.4"
      />
    </svg>
  ),
  reactnative: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="#38BDF8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" stroke="#38BDF8" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="4"
        transform="rotate(60 12 12)"
        stroke="#38BDF8"
        strokeWidth="1.4"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="4"
        transform="rotate(120 12 12)"
        stroke="#38BDF8"
        strokeWidth="1.4"
      />
    </svg>
  ),
  typescript: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
      <path
        d="M6.5 11.2h5.2v1.6H9.9v6.2H8.1v-6.2H6.5v-1.6zm6.5 5.9c.6.4 1.4.6 2.2.6.9 0 1.4-.3 1.4-.9 0-.5-.4-.8-1.5-1.1-1.5-.4-2.4-1.1-2.4-2.3 0-1.4 1.1-2.3 2.9-2.3.9 0 1.7.2 2.2.5l-.5 1.5c-.5-.3-1.1-.4-1.7-.4-.8 0-1.2.3-1.2.8 0 .5.4.7 1.5 1.1 1.6.5 2.4 1.2 2.4 2.4 0 1.4-1.1 2.4-3.1 2.4-1 0-2-.3-2.6-.7l.4-1.6z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  javascript: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
      <path
        d="M11.6 11v5.6c0 1.7-.9 2.6-2.5 2.6-.9 0-1.6-.3-2.1-.7l.7-1.4c.4.3.8.5 1.3.5.6 0 .9-.3.9-1.1V11h1.7zm2.2 6.2c.6.4 1.4.6 2.2.6.9 0 1.4-.3 1.4-.9 0-.5-.4-.8-1.5-1.1-1.5-.4-2.4-1.1-2.4-2.3 0-1.4 1.1-2.3 2.9-2.3.9 0 1.7.2 2.2.5l-.5 1.5c-.5-.3-1.1-.4-1.7-.4-.8 0-1.2.3-1.2.8 0 .5.4.7 1.5 1.1 1.6.5 2.4 1.2 2.4 2.4 0 1.4-1.1 2.4-3.1 2.4-1 0-2-.3-2.6-.7l.4-1.6z"
        fill="#111827"
      />
    </svg>
  ),
  nextjs: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" className="text-zinc-900 dark:text-white" />
      <path
        d="M8.5 16.5V7.8l7.9 10.1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-white dark:text-zinc-950"
      />
      <path
        d="M15.5 7.8v5.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="text-white dark:text-zinc-950"
      />
    </svg>
  ),
  angular: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M12 2L3 5.3l1.4 12.1L12 22l7.6-4.6L21 5.3 12 2z" fill="#DD0031" />
      <path d="M12 2v20l7.6-4.6L21 5.3 12 2z" fill="#C3002F" />
      <path d="M12 5.4L6.8 17h2l1-2.6h4.4l1 2.6h2L12 5.4zm1.5 7.2h-3L12 9l1.5 3.6z" fill="#FFFFFF" />
    </svg>
  ),
  html5: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26" />
      <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#EF652A" />
      <path
        d="M7.5 7.2h9l-.3 2.2H9.8l.2 2.2h5.9l-.6 5.5L12 18.2l-3.3-1.1-.2-2.6h2.1l.1 1.2 1.3.4 1.3-.4.2-2.1H8.1L7.5 7.2z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  css3: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
      <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#33A9DC" />
      <path
        d="M7.6 7.2h8.8l-.8 9.7-3.6 1.2-3.6-1.2-.2-2.5h2.1l.1 1 1.6.5 1.6-.5.2-2.2H8.4l-.2-2.1h5.8l.2-1.8H7.8l-.2-2.1z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  tailwind: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path
        d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.7 7.1 14.6 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.7 13.1 9.6 12 7 12z"
        fill="#38BDF8"
      />
    </svg>
  ),
  shadcn: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="4"
        fill="currentColor"
        className="text-zinc-900 dark:text-zinc-100"
      />
      <path
        d="M16.5 11.5l-5 5M15.5 7.5l-8 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="text-white dark:text-zinc-950"
      />
    </svg>
  ),
  bootstrap: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#7952B3" />
      <path
        d="M8.5 7h4.2c1.8 0 2.9.9 2.9 2.3 0 1-.6 1.8-1.5 2v.1c1.2.2 1.9 1.1 1.9 2.4 0 1.7-1.3 2.7-3.3 2.7H8.5V7zm2 3.8h1.8c.9 0 1.4-.4 1.4-1.1s-.5-1.1-1.4-1.1h-1.8v2.2zm0 4.1h2c1 0 1.6-.4 1.6-1.2 0-.8-.6-1.2-1.6-1.2h-2v2.4z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  kendo: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#FF6358" />
      <path
        d="M8 6.5v11M16 6.5L10.5 12 16 17.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  nodejs: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z" fill="#3C873A" />
      <path
        d="M12 6.8l4.4 2.6v5.2L12 17.2l-4.4-2.6V9.4L12 6.8z"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
    </svg>
  ),
  dotnet: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#512BD4" />
      <path
        d="M6.8 15.2a1 1 0 100-2 1 1 0 000 2zM9.2 15V9.2h1.3l2.6 3.7V9.2h1.3V15h-1.3l-2.6-3.7V15H9.2zm6.4 0V9.2h2.2v1.1h-1.4v1.2h1.3v1.1h-1.3v1.3h1.5V15h-2.3z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  laravel: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path
        d="M4.5 6.5L9 4l4.5 2.5v5.2l3.8-2.2 2.7 1.6v5.2L12 20.5l-7.5-4.3V6.5z"
        stroke="#FF2D20"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M4.5 6.5L9 9l4.5-2.5M9 9v6.2l3 1.7 8-4.6" stroke="#FF2D20" strokeWidth="1.5" />
    </svg>
  ),
  php: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" />
      <path
        d="M6.2 14.5l.9-4.8h2c1.1 0 1.6.6 1.4 1.6-.2 1-.9 1.6-2 1.6H7.6l-.3 1.6H6.2zm1.7-2.6h.7c.5 0 .8-.2.9-.7.1-.4-.1-.6-.6-.6h-.7l-.3 1.3zm3.2 2.6l.9-4.8h1.1l-.3 1.7h1.3l.3-1.7h1.1l-.9 4.8h-1.1l.4-2h-1.3l-.4 2h-1.1zm4.6 0l.9-4.8h2c1.1 0 1.6.6 1.4 1.6-.2 1-.9 1.6-2 1.6h-.9l-.3 1.6h-1.1zm1.7-2.6h.7c.5 0 .8-.2.9-.7.1-.4-.1-.6-.6-.6h-.7l-.3 1.3z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  mysql: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#00758F" />
      <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" fill="#00758F" fillOpacity="0.22" stroke="#00758F" strokeWidth="1.6" />
      <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="#F29111" strokeWidth="1.6" />
    </svg>
  ),
  mssql: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#CC2927" />
      <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" fill="#CC2927" fillOpacity="0.18" stroke="#CC2927" strokeWidth="1.6" />
      <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="#CC2927" strokeWidth="1.6" />
    </svg>
  ),
  git: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="2.5"
        transform="rotate(45 12 12)"
        fill="#F05032"
      />
      <circle cx="10" cy="9.5" r="1.4" fill="#FFFFFF" />
      <circle cx="10" cy="15.5" r="1.4" fill="#FFFFFF" />
      <circle cx="15" cy="12.5" r="1.4" fill="#FFFFFF" />
      <path d="M10 10.9v3.2M11.2 10.2l2.6 1.6" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  ),
  github: (cls) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.48 2 12.02c0 4.42 2.87 8.18 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.35-3.37-1.35-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 015.01 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.02 10.02 0 0022 12.02C22 6.48 17.52 2 12 2z"
      />
    </svg>
  ),
  playwright: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M3.5 9.5c0-2.5 2-4.5 4.5-4.5h1.5c2 0 3.5 1.5 3.5 3.5v4c0 2.8-2.2 5-5 5S3.5 15.3 3.5 12.5v-3z" fill="#2EAD33" />
      <path d="M11 10.5c0-2 1.6-3.5 3.5-3.5H16c2.5 0 4.5 2 4.5 4.5v2.5c0 2.8-2.2 5-5 5S11 16.8 11 14v-3.5z" fill="#E2574C" />
      <circle cx="7.5" cy="10.5" r="0.9" fill="#FFFFFF" />
      <circle cx="15.5" cy="12" r="0.9" fill="#FFFFFF" />
    </svg>
  ),
  selenium: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#43B02A" />
      <path
        d="M7.5 13.5l2.8 2.8 6.2-6.8"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  jest: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M6 5h12l-2 9.5a4.5 4.5 0 01-4 3.5 4.5 4.5 0 01-4-3.5L6 5z" fill="#C21325" />
      <circle cx="7" cy="18.5" r="1.8" fill="#C21325" />
      <circle cx="12" cy="19.5" r="1.8" fill="#C21325" />
      <circle cx="17" cy="18.5" r="1.8" fill="#C21325" />
    </svg>
  ),
  cypress: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#1B1E2E" stroke="#69D3A7" strokeWidth="1.6" />
      <path
        d="M11 9.5a2.6 2.6 0 100 5M13.5 9.5l1.7 4.2 1.7-4.2M15.2 13.7l-.9 2.3"
        stroke="#69D3A7"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  vercel: (cls) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
      <path d="M12 3.5L21.5 20h-19L12 3.5z" />
    </svg>
  ),
  postman: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
      <path d="M8 14.5l7.5-6-2.5 8-2.2-2.2L8 14.5z" fill="#FFFFFF" />
    </svg>
  ),
  jira: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M11.6 3.5l7.8 7.8a1 1 0 010 1.4l-7.8 7.8-3.8-3.8 4.7-4.7-4.7-4.7 3.8-3.8z" fill="#2684FF" />
      <path d="M7.8 7.3L4 11.1a1 1 0 000 1.4l3.8 3.8 4.5-4.5-4.5-4.5z" fill="#0052CC" />
    </svg>
  ),
  azure: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M13.5 3.5L6 10.2 3 16.8h4.5L13.5 3.5z" fill="#0078D4" />
      <path d="M14.2 4.5l-3.7 11.3 6.2 1.7H21L14.2 4.5z" fill="#38BDF8" />
    </svg>
  ),
  python: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M11.8 3.5c-3 0-3.3 1.3-3.3 2.7v2h4.8v.8H7.2c-1.8 0-3.2 1.2-3.2 3.4 0 2.1 1.2 3.4 3.2 3.4h1.3v-2c0-1.6 1.3-2.9 3-2.9h4.6c1.4 0 2.4-1 2.4-2.4V6.2c0-1.4-1.3-2.7-3.4-2.7h-3.3z" fill="#3776AB" />
      <path d="M12.2 20.5c3 0 3.3-1.3 3.3-2.7v-2h-4.8V15h6.1c1.8 0 3.2-1.2 3.2-3.4 0-2.1-1.2-3.4-3.2-3.4h-1.3v2c0 1.6-1.3 2.9-3 2.9H7.9c-1.4 0-2.4 1-2.4 2.4v2.3c0 1.4 1.3 2.7 3.4 2.7h3.3z" fill="#FFD43B" />
      <circle cx="10" cy="6" r="0.8" fill="#FFFFFF" />
      <circle cx="14" cy="18" r="0.8" fill="#1F2937" />
    </svg>
  ),
  java: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M7 15.5c3 1 7.5 1 10 0M8 18c2.5.8 5.5.8 8 0" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12.5 5c1.5 1.8-2 3.2-.5 5.2M15 6.5c1 1.4-1.5 2.4-.2 4" stroke="#E76F00" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 12h8.5v2a3.5 3.5 0 01-3.5 3.5h-1.5A3.5 3.5 0 017 14v-2z" stroke="#5382A1" strokeWidth="1.5" />
    </svg>
  ),
  restapi: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path
        d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 6l-4 12"
        stroke="#A78BFA"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  vite: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
      <path d="M21 4.5L12.5 20.5a.6.6 0 01-1 0L3 4.5a.6.6 0 01.6-.9l8.4 1.5 8.4-1.5a.6.6 0 01.6.9z" fill="#646CFF" />
      <path d="M15.2 3L9.4 4.2l-.6 6.2 2.4-.6-.7 4.7 4.9-6.6-2.2.5L15.2 3z" fill="#FFD62E" />
    </svg>
  ),
};

export function TechIcon({ name, className = 'h-5 w-5' }: TechIconProps) {
  return <>{ICONS[name](className)}</>;
}
