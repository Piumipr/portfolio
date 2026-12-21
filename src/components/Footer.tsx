import { PROFILE, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';
import {
  BrandLogo,
  GitHubIcon,
  HackerRankIcon,
  LinkedInIcon,
  MediumIcon,
} from './Icons';

function renderFooterIcon(id: SocialLink['id']) {
  switch (id) {
    case 'github':
      return <GitHubIcon className="h-4 w-4" />;
    case 'linkedin':
      return <LinkedInIcon className="h-4 w-4" />;
    case 'medium':
      return <MediumIcon className="h-4 w-4" />;
    case 'hackerrank':
      return <HackerRankIcon className="h-4 w-4" />;
  }
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/70 px-5 py-10 sm:px-8 dark:border-white/[0.06]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sm font-bold tracking-tight"
          >
            <BrandLogo className="h-4 w-4" />
            <span className="text-brand-gradient">{PROFILE.brand}</span>
          </a>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Built with React, TypeScript &amp; Tailwind CSS · Based in {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
              >
                {renderFooterIcon(social.id)}
              </a>
            ))}
          </div>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            © {new Date().getFullYear()} {PROFILE.fullName}
          </span>
        </div>
      </div>
    </footer>
  );
}
