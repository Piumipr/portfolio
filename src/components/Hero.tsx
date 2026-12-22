import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';
import HeroBackdrop3D from './HeroBackdrop3D';
import {
  GitHubIcon,
  HackerRankIcon,
  LinkedInIcon,
  MediumIcon,
  SparkleIcon,
} from './Icons';

function renderSocialIcon(id: SocialLink['id']) {
  switch (id) {
    case 'github':
      return <GitHubIcon className="h-[18px] w-[18px]" />;
    case 'linkedin':
      return <LinkedInIcon className="h-[18px] w-[18px]" />;
    case 'medium':
      return <MediumIcon className="h-[18px] w-[18px]" />;
    case 'hackerrank':
      return <HackerRankIcon className="h-[18px] w-[18px]" />;
  }
}

export function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-5 py-16 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="hero-ambient pointer-events-none absolute inset-0"
      />

      <HeroBackdrop3D />

      <div className="relative z-10 mx-auto w-full max-w-5xl animate-fade-up">
        <div className="max-w-[660px]">
        {/* Avatar + Two-line Headline */}
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-7">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#241b42] shadow-[0_14px_36px_-12px_rgba(0,0,0,0.9)] sm:h-[116px] sm:w-[116px]">
            {!avatarFailed ? (
              <img
                src={PROFILE.avatarPath}
                alt={PROFILE.fullName}
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-2xl font-bold text-brand-200">PR</span>
            )}
          </div>

          <div>
            <p className="mb-2 font-mono text-xs tracking-wide text-zinc-400">
              {PROFILE.location}
            </p>
            <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[44px] md:text-[52px]">
              <span className="flex items-center gap-2.5 sm:whitespace-nowrap">
                <span>Hey, I&apos;m</span>
                <span className="text-brand-gradient">{PROFILE.firstName}</span>
                <SparkleIcon className="h-8 w-8 shrink-0 sm:h-10 sm:w-10" />
              </span>
              <span className="mt-1.5 block sm:whitespace-nowrap">
                <span>A </span>
                <span className="text-brand-gradient">{PROFILE.role}</span>
              </span>
            </h1>
          </div>
        </div>

        {/* Crisp, direct summary */}
        <p className="mt-7 max-w-[600px] text-[16px] leading-[1.7] text-zinc-300/90 sm:text-[17px]">
          <strong className="font-semibold text-white">Full-stack developer</strong> with
          2+ years of experience delivering enterprise and web applications using React,
          TypeScript, Tailwind CSS, and Laravel.
        </p>

        {/* Clear Primary / Secondary CTA Hierarchy + Socials */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#contact" className="btn-primary px-5 py-2.5 text-sm">
            <Mail className="h-4 w-4" />
            <span>Contact Me</span>
          </a>

          <a href="#projects" className="btn-secondary px-5 py-2.5 text-sm">
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4 text-zinc-400" />
          </a>

          <span aria-hidden="true" className="mx-1.5 hidden h-5 w-px bg-white/15 sm:block" />

          <div className="flex items-center gap-1">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.07] hover:text-white"
              >
                {renderSocialIcon(social.id)}
              </a>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
