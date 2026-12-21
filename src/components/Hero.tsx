import { useState } from 'react';
import { AtSign, ChevronDown, LayoutPanelLeft } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';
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
      return <GitHubIcon className="h-[19px] w-[19px]" />;
    case 'linkedin':
      return <LinkedInIcon className="h-[19px] w-[19px]" />;
    case 'medium':
      return <MediumIcon className="h-[19px] w-[19px]" />;
    case 'hackerrank':
      return <HackerRankIcon className="h-[19px] w-[19px]" />;
  }
}

export function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-5 py-20 sm:px-8"
    >
      {/* Ambient radial lighting inspired by Nadhir.dev */}
      <div
        aria-hidden="true"
        className="hero-ambient pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-[760px] animate-fade-up">
        {/* Top Row: Circular 3D Avatar + Two-line Bold Greeting */}
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-full bg-brand-500/25 blur-xl dark:bg-brand-500/30"
            />
            <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-brand-300/40 bg-gradient-to-br from-[#3f2e73] to-[#1f163b] shadow-2xl ring-4 ring-brand-500/15 sm:h-32 sm:w-32">
              {!avatarFailed ? (
                <img
                  src={PROFILE.avatarPath}
                  alt={`${PROFILE.fullName} — 3D avatar portrait`}
                  onError={() => setAvatarFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <span className="text-3xl font-extrabold tracking-tight text-brand-200">
                  PR
                </span>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-zinc-950 sm:text-[54px] dark:text-white">
              <span className="inline-flex flex-wrap items-center gap-x-2.5">
                <span>Hey, I&apos;m</span>
                <span className="text-brand-gradient">{PROFILE.firstName}</span>
                <SparkleIcon className="inline-block h-9 w-9 animate-sparkle-pulse sm:h-11 sm:w-11" />
              </span>
              <span className="mt-1 block">
                <span>A </span>
                <span className="text-brand-gradient">{PROFILE.role}</span>
              </span>
            </h1>
          </div>
        </div>

        {/* Concise Bio Summary */}
        <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[18px] sm:leading-[1.65] dark:text-zinc-300/90">
          A{' '}
          <strong className="font-semibold text-zinc-950 dark:text-white">
            frontend-focused engineer
          </strong>{' '}
          with 2+ years of{' '}
          <strong className="font-semibold text-zinc-950 dark:text-white">
            full-stack
          </strong>{' '}
          experience. Crafting clean, responsive web apps with React, TypeScript &amp;
          Tailwind CSS.
        </p>

        {/* CTA Buttons + Vertical Divider + Monochrome Social Row */}
        <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 rounded-lg border border-zinc-300 bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:bg-zinc-900 dark:border-white/15 dark:bg-[#0d0d14]/90 dark:text-zinc-100 dark:hover:border-brand-400/60 dark:hover:bg-[#141422] dark:hover:shadow-[0_0_24px_-6px_rgba(139,115,232,0.5)]"
          >
            <AtSign className="h-4 w-4 text-zinc-300" />
            <span>Contact Me</span>
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:bg-zinc-50 dark:border-white/15 dark:bg-[#0d0d14]/90 dark:text-zinc-100 dark:hover:border-brand-400/60 dark:hover:bg-[#141422] dark:hover:shadow-[0_0_24px_-6px_rgba(139,115,232,0.5)]"
          >
            <LayoutPanelLeft className="h-4 w-4 text-zinc-500 dark:text-zinc-300" />
            <span>View Projects</span>
          </a>

          <span
            aria-hidden="true"
            className="mx-1 hidden h-5 w-px bg-zinc-300 sm:inline-block dark:bg-white/20"
          />

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (${social.handle})`}
                title={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-600 transition-all hover:-translate-y-0.5 hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
              >
                {renderSocialIcon(social.id)}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Scroll Hint */}
      <a
        href="#skills"
        aria-label="Scroll to capabilities and skills"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-zinc-400 transition-colors hover:text-brand-400 dark:text-zinc-600 dark:hover:text-brand-300"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
