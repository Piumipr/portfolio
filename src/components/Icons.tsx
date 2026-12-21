import type { SVGProps } from 'react';

export function BrandLogo({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brand-logo-grad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c4b5fd" />
          <stop offset="0.55" stopColor="#8b73e8" />
          <stop offset="1" stopColor="#5b3eb8" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14" fill="url(#brand-logo-grad)" />
      <path
        d="M11 22V10.5C11 9.95 11.45 9.5 12 9.5H17.2C19.85 9.5 21.5 11.1 21.5 13.6C21.5 16.1 19.85 17.7 17.2 17.7H14.1V22H11ZM14.1 15.1H16.85C17.85 15.1 18.45 14.55 18.45 13.6C18.45 12.65 17.85 12.1 16.85 12.1H14.1V15.1Z"
        fill="#07070c"
      />
    </svg>
  );
}

export function SparkleIcon({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sparkle-main" x1="18" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fde047" />
          <stop offset="0.5" stopColor="#fb923c" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="sparkle-sub" x1="6" y1="6" x2="20" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fef08a" />
          <stop offset="1" stopColor="#fb923c" />
        </linearGradient>
      </defs>
      <path
        d="M28.5 8.5C29.4 16.8 32.2 19.6 40.5 20.5C32.2 21.4 29.4 24.2 28.5 32.5C27.6 24.2 24.8 21.4 16.5 20.5C24.8 19.6 27.6 16.8 28.5 8.5Z"
        fill="url(#sparkle-main)"
      />
      <path
        d="M14.5 25C15 29.2 16.4 30.6 20.5 31.1C16.4 31.6 15 33 14.5 37.2C14 33 12.6 31.6 8.5 31.1C12.6 30.6 14 29.2 14.5 25Z"
        fill="url(#sparkle-sub)"
      />
      <path
        d="M12.5 9C12.9 12 13.9 13 16.9 13.4C13.9 13.8 12.9 14.8 12.5 17.8C12.1 14.8 11.1 13.8 8.1 13.4C11.1 13 12.1 12 12.5 9Z"
        fill="url(#sparkle-sub)"
      />
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function MediumIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  );
}

export function HackerRankIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 1.5L2.75 6.85v10.3L12 22.5l9.25-5.35V6.85L12 1.5zm4.1 15.1h-1.85v-3.85h-4.5v3.85H7.9V7.4h1.85v3.65h4.5V7.4h1.85v9.2z" />
    </svg>
  );
}
