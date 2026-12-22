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
    <footer className="border-t border-white/[0.07] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <a href="#home" className="inline-flex items-center gap-2 text-sm font-semibold">
            <BrandLogo className="h-4 w-4" />
            <span className="text-brand-gradient">{PROFILE.brand}</span>
          </a>
          <span className="text-zinc-700">/</span>
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {renderFooterIcon(social.id)}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
